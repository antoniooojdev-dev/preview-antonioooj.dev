// Tickets: menú con tipos → formulario (modal) → canal privado con el equipo.
// Botones dentro del ticket: Reclamar (staff) y Cerrar (solo quien lo abrió, con el motivo).
// /resolucion (staff): resolución con «Confirmar lectura»; hasta confirmarla, el usuario no puede cerrar.
// Al cerrar: transcripción HTML al registro y por privado el enlace «Ver ticket».

import {
  ActionRowBuilder,
  AttachmentBuilder,
  ButtonStyle,
  ChannelType,
  MessageFlags,
  ModalBuilder,
  PermissionFlagsBits,
  parseEmoji,
  StringSelectMenuBuilder,
  TextInputBuilder,
  TextInputStyle,
} from "discord.js";
import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import config, { de } from "../config.js";
import { db, save } from "../lib/store.js";
import { discordTime } from "../lib/duration.js";
import { fail, ok } from "../lib/embeds.js";
import { log, sendLog } from "../lib/logger.js";
import { adjunto, box, btn, etiqueta, gallery, h1, h2, linkBtn, row, v2, withButton, withThumb } from "../lib/ui.js";
import { incrustarImagenes, transcriptHtml } from "../lib/transcript-html.js";
import { E } from "./sapd.js";

// Emojis: en los servidores con emojis propios (servidores.js → emojis) se usan esos en vez de los de
// Windows. Los títulos de los embeds no muestran emojis del servidor: ahí, en esos servidores, sin emoji.
const tieneEmojis = (guildId) => !!de(guildId).extra && E(guildId, "ticket") !== "";
const tituloLog = (guildId, emoji, texto) => (tieneEmojis(guildId) ? texto : `${emoji} ${texto}`);
/** Icono del tipo de ticket: el del servidor (icono) o el de Windows (emoji) */
const iconoTipo = (type) => type.icono ?? type.emoji;
const failG = (guildId, texto, titulo) => fail(texto, titulo, undefined, E(guildId, "fallido", "❌"));
const okG = (guildId, texto, titulo, pie) => ok(texto, titulo, pie, E(guildId, "aceptado", "✅"));

const pad = (n) => String(n).padStart(4, "0");

/** Tipos de ticket del servidor (los del plano en el de AJ; los suyos en un servidor extra) */
const tiposDe = (guildId) => de(guildId).ticketTypes;

/** Tipo de ticket en el idioma pedido (plan.js → ticketTypes[].en y fields[].en) */
const enIdioma = (type, lang) =>
  lang === "en" && type?.en ? { ...type, ...type.en, fields: type.fields.map((f) => ({ ...f, ...(f.en ?? {}) })) } : type;
const sufijo = (lang) => (lang === "en" ? ":en" : "");

/**
 * Mensaje del panel con el menú de tipos de ticket.
 * tipos/titulo/texto: para servidores con varios paneles (servidores.js → panelesTickets)
 */
export function panelMessage(guildId, { banner, lang = "es", tipos = null, titulo = "Soporte", texto = null, logo = null } = {}) {
  const todos = tiposDe(guildId);
  const claves = tipos?.filter((k) => todos[k]) ?? Object.keys(todos);
  const ticketTypes = Object.fromEntries(claves.map((k) => [k, enIdioma(todos[k], lang)]));
  const { nombre, tema, extra: esExtra, pieTickets } = de(guildId);
  if (lang === "en") {
    return v2(
      box([
        h1("Support"),
        "Each type opens a short form and, once sent, a __private__ channel with the team.",
        "---",
        Object.values(ticketTypes).map((t, i) => `**\`${String(i + 1).padStart(2, "0")}\`**  ${t.icono ?? t.emoji} **${t.label.toUpperCase()}**\n-# ${t.desc}`).join("\n"),
        "---",
        "-# **One ticket at a time**  ·  when closed, the conversation is sent by DM  ·  the team __never__ asks for payments or passwords outside a ticket",
      ], tema.color),
      row(
        new StringSelectMenuBuilder()
          .setCustomId("ticket:menu:en")
          .setPlaceholder("📩 Open a ticket…")
          .addOptions(Object.entries(ticketTypes).map(([value, t]) => ({ value, label: t.label, emoji: parseEmoji(t.icono ?? t.emoji), description: t.desc }))),
      ),
    );
  }
  // servidores extra: más aire (línea en blanco entre tipos y separadores grandes)
  const corte = esExtra ? "===" : "---";
  return v2(
    box([
      banner && gallery(banner),
      // logo: imagen pequeña arriba a la derecha (servidores.js → panelesTickets[].logo)
      ...(() => {
        const cabecera = [
          nombre && etiqueta(nombre),
          h1(titulo),
          texto ?? "Cada tipo abre un formulario corto y, al enviarlo, un canal __privado__ con el equipo.",
        ].filter(Boolean);
        return logo ? [withThumb(logo, ...cabecera)] : cabecera;
      })(),
      corte,
      Object.values(ticketTypes)
        .map((t, i) => `**\`${String(i + 1).padStart(2, "0")}\`**  ${t.icono ?? t.emoji} **${t.label.toLocaleUpperCase("es-ES")}**\n-# ${t.desc}`)
        .join(esExtra ? "\n\n" : "\n"),
      corte,
      `-# ${pieTickets ?? "**Un ticket a la vez**  ·  al cerrarlo, la conversación llega por privado  ·  el equipo __nunca__ pide pagos ni contraseñas fuera de un ticket"}`,
    ], tema.color),
    // el menú va debajo, fuera del recuadro (como el botón de las normas)
    row(
      new StringSelectMenuBuilder()
        .setCustomId("ticket:menu")
        // servidores extra: sin emoji de Windows
        .setPlaceholder(esExtra ? "Abrir un ticket…" : "📩 Abrir un ticket…")
        .addOptions(Object.entries(ticketTypes).map(([value, t]) => ({ value, label: t.label, emoji: parseEmoji(t.icono ?? t.emoji), description: t.desc }))),
    ),
  );
}

/** Respuesta del formulario como cita (> en cada línea) */
const cita = (v) => String(v).split("\n").map((l) => `> ${l}`).join("\n");

/** Logo del servidor extra para el ticket: la foto del bot en ese servidor (perfil.avatar) */
const iconoDe = (guild) => (de(guild.id).extra ? guild.members.me?.displayAvatarURL({ extension: "png", size: 256 }) : null);

/** Mensaje dentro del ticket en un servidor extra: cabecera con logo, datos, respuestas y encargados */
function ticketMessageExtra(t, type, { claimedName = null, icono = null } = {}) {
  const { tema, nombre } = de(t.guildId);
  const cabecera = [etiqueta(nombre ?? "Ticket", `Ticket **#${pad(t.number)}**`), h1(type.label), `-# ${iconoTipo(type)} ${type.desc ?? ""}`];
  const e = (n, d) => E(t.guildId, n, d);
  return v2(
    box([
      icono ? withThumb(icono, ...cabecera) : cabecera,
      "===",
      [
        `${e("solicitante", "👤")} **SOLICITANTE** · <@${t.ownerId}>`,
        `${e("abierto", "🕒")} **ABIERTO** · ${discordTime(t.openedAt, "f")} (${discordTime(t.openedAt)})`,
        `${e("estado", "📌")} **ESTADO** · ${claimedName ? `${e("atendido", "🙋")} Atendido por ${t.claimedBy ? `<@${t.claimedBy}>` : `**${claimedName}**`}` : `${e("pendiente", "⏳")} Pendiente de un encargado`}`,
      ].join("\n"),
      "---",
      t.answers.map((a, i) => `**\`${String(i + 1).padStart(2, "0")}\`  ${a.name.toLocaleUpperCase("es-ES")}**\n${cita(a.value)}`).join("\n\n"),
      "===",
      t.pings?.length && `-# ${e("encargados", "🔔")} Encargados: ${t.pings.map((r) => `<@&${r}>`).join(" ")}`,
      "-# Aquí se pueden añadir capturas, clips o cualquier detalle. El equipo responde lo antes posible.",
    ], tema.color),
    row(
      btn("ticket:claim", claimedName ? `Atendido por ${claimedName}`.slice(0, 80) : "Encargarme", {
        emoji: e("atendido", "🙋"),
        style: tema.ok,
        disabled: !!claimedName,
      }),
      btn("ticket:close", "Cerrar ticket", { emoji: e("cerrado", "🔒"), style: ButtonStyle.Danger }),
    ),
  );
}

/** Mensaje de bienvenida dentro del ticket (se reconstruye al reclamarlo) */
export function ticketMessage(t, type, { claimedName = null, icono = null } = {}) {
  const { tema, extra: esExtra } = de(t.guildId);
  if (esExtra) return ticketMessageExtra(t, type, { claimedName, icono });
  if (t.lang === "en") {
    type = enIdioma(type, "en");
    return v2(
      box([
        etiqueta(`${type.emoji} Ticket`, `**#${pad(t.number)}**`, discordTime(t.openedAt)),
        h1(type.label),
        `Hi <@${t.ownerId}> 👋 The team will answer **as soon as possible**; meanwhile, any screenshot or detail helps.`,
        "---",
        t.answers.map((a, i) => `**\`${String(i + 1).padStart(2, "0")}\`  ${a.name.toUpperCase()}**\n${a.value}`).join("\n\n"),
        "---",
        claimedName ? `-# 🙋 Handled by **${claimedName}**` : "-# ⏳ **Pending**: as soon as someone from the team claims it, it shows here",
      ], tema.color),
      row(
        btn("ticket:claim", claimedName ? `Handled by ${claimedName}`.slice(0, 80) : "Claim", { emoji: "🙋", style: tema.ok, disabled: !!claimedName }),
        btn("ticket:close", "Close", { emoji: "🔒", style: ButtonStyle.Danger }),
      ),
    );
  }
  return v2(
    box([
      etiqueta(`${type.emoji} Ticket`, `**#${pad(t.number)}**`, discordTime(t.openedAt)),
      h1(type.label),
      `Hola <@${t.ownerId}> 👋 El equipo responde **lo antes posible**; mientras, cualquier captura o detalle ayuda.`,
      "---",
      t.answers.map((a, i) => `**\`${String(i + 1).padStart(2, "0")}\`  ${a.name.toLocaleUpperCase("es-ES")}**\n${a.value}`).join("\n\n"),
      "---",
      claimedName ? `-# 🙋 Atendido por **${claimedName}**` : "-# ⏳ **Pendiente**: en cuanto alguien del equipo lo reclame, aparece aquí",
    ], tema.color),
    // botones debajo, fuera del recuadro
    row(
      btn("ticket:claim", claimedName ? `Atendido por ${claimedName}`.slice(0, 80) : "Reclamar", {
        emoji: "🙋",
        style: tema.ok,
        disabled: !!claimedName,
      }),
      btn("ticket:close", "Cerrar", { emoji: "🔒", style: ButtonStyle.Danger }),
    ),
  );
}

/** Encargados de un tipo de ticket (servidores extra: ticketTypes[].roles) */
const encargados = (guildId, typeKey) => tiposDe(guildId)[typeKey]?.roles ?? [];

/** Equipo general o encargado del tipo de ese ticket */
const isSupport = (member, ticket) =>
  [...de(member.guild.id).roles.supportTeam, ...encargados(member.guild.id, ticket?.type)].some((r) => member.roles.cache.has(r)) ||
  member.permissions.has(PermissionFlagsBits.ManageChannels);

/** Tickets abiertos del usuario; devuelve uno de ellos si ya ha llegado al máximo del servidor (servidores.js → maxTickets, 1 por defecto) */
function openTicketOf(guild, userId) {
  const abiertos = Object.entries(db.tickets).filter(([channelId, t]) => t.guildId === guild.id && t.ownerId === userId && guild.channels.cache.has(channelId));
  return abiertos.length >= (de(guild.id).maxTickets ?? 1) ? abiertos[0] : undefined;
}

// ── Router ───────────────────────────────────────────────────

export async function onSelect(interaction, action, lang) {
  if (action === "menu") return showForm(interaction, interaction.values[0], lang);
}

export async function onButton(interaction, action, arg, lang) {
  if (action === "quick") return showForm(interaction, arg, lang);
  if (action === "open") return showForm(interaction, "soporte"); // paneles antiguos
  if (action === "claim") return claim(interaction);
  if (action === "close") return askClose(interaction);
  if (action === "leido") return confirmarLectura(interaction, arg);
}

export async function onModal(interaction, action, arg, lang) {
  if (action === "create") return create(interaction, arg, lang);
  if (action === "close") return close(interaction);
}

// ── Abrir ────────────────────────────────────────────────────

/** Aviso de que ya tiene un ticket abierto */
const yaAbierto = (id, lang, guildId) =>
  (de(guildId).maxTickets ?? 1) > 1
    ? failG(guildId, `Solo se pueden tener **${de(guildId).maxTickets} tickets a la vez**, y ya los tienes abiertos (por ejemplo, <#${id}>).`, "Máximo de tickets abiertos")
    : lang === "en"
    ? failG(guildId, `You can only have **one ticket at a time**, and there is one open already: <#${id}>`, "Ticket already open")
    : failG(guildId, `Solo se puede tener **un ticket a la vez**, y ya hay uno abierto: <#${id}>`, "Ticket ya abierto");

async function showForm(interaction, typeKey, lang) {
  const type = enIdioma(tiposDe(interaction.guildId)[typeKey], lang);
  if (!type) return interaction.reply({ embeds: [failG(interaction.guildId, "Tipo de ticket desconocido.")], flags: MessageFlags.Ephemeral });

  const existing = openTicketOf(interaction.guild, interaction.user.id);
  if (existing) return interaction.reply({ embeds: [yaAbierto(existing[0], lang, interaction.guildId)], flags: MessageFlags.Ephemeral });

  const modal = new ModalBuilder().setCustomId(`ticket:create:${typeKey}${sufijo(lang)}`).setTitle(`${type.emoji} ${type.label}`.slice(0, 45));
  for (const f of type.fields.slice(0, 5)) {
    const input = new TextInputBuilder()
      .setCustomId(f.id)
      .setLabel(f.label)
      .setStyle(f.style === "paragraph" ? TextInputStyle.Paragraph : TextInputStyle.Short)
      .setMaxLength(f.max ?? 1000)
      .setRequired(f.required !== false);
    if (f.placeholder) input.setPlaceholder(f.placeholder);
    modal.addComponents(new ActionRowBuilder().addComponents(input));
  }
  return interaction.showModal(modal);
}

async function create(interaction, typeKey, lang) {
  const { guild, user } = interaction;
  const g = de(guild.id);
  const type = enIdioma(g.ticketTypes[typeKey], lang);
  if (!type) return interaction.reply({ embeds: [failG(interaction.guildId, "Tipo de ticket desconocido.")], flags: MessageFlags.Ephemeral });
  await interaction.deferReply({ flags: MessageFlags.Ephemeral });

  // doble envío del formulario
  const existing = openTicketOf(guild, user.id);
  if (existing) return interaction.editReply({ embeds: [yaAbierto(existing[0], lang, interaction.guildId)] });

  // cada servidor extra lleva su propia numeración
  const counter = g.extra ? `ticket:${guild.id}` : "ticket";
  const number = (db.counters[counter] = (db.counters[counter] ?? 0) + 1);
  const userPerms = [
    PermissionFlagsBits.ViewChannel,
    PermissionFlagsBits.SendMessages,
    PermissionFlagsBits.AttachFiles,
    PermissionFlagsBits.EmbedLinks,
    PermissionFlagsBits.ReadMessageHistory,
  ];
  const overwrites = [
    { id: guild.roles.everyone.id, deny: [PermissionFlagsBits.ViewChannel] },
    { id: user.id, allow: userPerms },
    {
      id: interaction.client.user.id,
      allow: [...userPerms, PermissionFlagsBits.ManageChannels, PermissionFlagsBits.ManageMessages],
    },
    ...[...new Set([...g.roles.supportTeam, ...(type.roles ?? [])])].map((id) => ({ id, allow: [...userPerms, PermissionFlagsBits.ManageMessages] })),
  ];

  const channel = await guild.channels.create({
    name: `${type.emoji}・${typeKey}-${pad(number)}`,
    type: ChannelType.GuildText,
    parent: g.channels.ticketCategory || null,
    topic: `${type.label} · ${user.tag} (${user.id})`,
    permissionOverwrites: overwrites,
  });

  const answers = type.fields.map((f) => ({
    name: f.label,
    value: (interaction.fields.getTextInputValue(f.id)?.trim() || "—").slice(0, 1000),
  }));
  // en el servidor de AJ todo avisa al rol DEVELOPER
  const pings = type.roles?.length
    ? type.roles
    : !g.extra && ["presupuesto", "partner"].includes(typeKey)
    ? g.roles.staff.slice(0, 1)
    : g.roles.support
      ? [g.roles.support]
      : [];

  const ticket = { guildId: guild.id, ownerId: user.id, number, type: typeKey, openedAt: Date.now(), answers, pings, ...(lang === "en" ? { lang } : {}) };
  db.tickets[channel.id] = ticket;
  save();

  await channel.send({
    ...ticketMessage(ticket, type, { icono: iconoDe(guild) }),
    // el resto del bot no menciona roles (index.js); aquí solo los del equipo
    allowedMentions: { users: [user.id], roles: pings },
  });

  await sendLog(
    guild,
    {
      title: tituloLog(guild.id, "🎫", "Ticket abierto"),
      color: g.tema.color,
      fields: [
        { name: "Tipo", value: `${iconoTipo(type)} ${type.label}`, inline: true },
        { name: "Usuario", value: `${user} (${user.id})`, inline: true },
        { name: "Canal", value: `${channel} (#${channel.name})`, inline: true },
      ],
    },
    [],
    "ticketLogs",
  );

  return interaction.editReply({
    embeds: [
      (lang === "en"
        ? okG(guild.id, `Your private channel with the team is open: ${channel}`, "Ticket opened", "You can add any screenshot or detail there")
        : okG(guild.id, `El canal privado con el equipo ya está abierto: ${channel}`, "Ticket abierto", "Allí se puede añadir cualquier captura o detalle")
      ).setColor(g.tema.color),
    ],
  });
}

// ── Reclamar ─────────────────────────────────────────────────

async function claim(interaction) {
  const ticket = db.tickets[interaction.channelId];
  if (!ticket) return interaction.reply({ embeds: [failG(interaction.guildId, "Este canal no es un ticket.")], flags: MessageFlags.Ephemeral });
  if (!isSupport(interaction.member, ticket)) {
    return interaction.reply({ embeds: [failG(interaction.guildId, "Solo el equipo puede reclamar tickets.")], flags: MessageFlags.Ephemeral });
  }
  if (ticket.claimedBy) {
    return interaction.reply({ embeds: [failG(interaction.guildId, `Ya lo atiende <@${ticket.claimedBy}>.`)], flags: MessageFlags.Ephemeral });
  }
  ticket.claimedBy = interaction.user.id;
  save();

  const tipos = tiposDe(interaction.guildId);
  const type = tipos[ticket.type] ?? tipos.otro ?? { label: "Ticket", emoji: "🎫" };
  const opts = { claimedName: interaction.member.displayName, icono: iconoDe(interaction.guild) };
  if (ticket.answers) await interaction.update({ ...ticketMessage(ticket, type, opts), allowedMentions: { parse: [] } });
  else await interaction.deferUpdate();
  // en los servidores extra basta con el estado del propio mensaje (sin aviso aparte)
  if (!de(interaction.guildId).extra) {
    await interaction.channel.send({ content: `-# ${E(interaction.guildId, "atendido", "🙋")} ${interaction.user} se encarga de este ticket.`, allowedMentions: { parse: [] } });
  }
}

// ── Cerrar ───────────────────────────────────────────────────

/** Quién puede cerrar: solo quien abrió el ticket y, si hay resolución, después de confirmar su lectura */
function puedeCerrar(interaction, ticket) {
  const en = ticket.lang === "en";
  if (ticket.ownerId !== interaction.user.id) {
    return en ? "Only the person who opened the ticket can close it." : "Solo quien abrió el ticket puede cerrarlo.";
  }
  if (ticket.resolucion && !ticket.resolucion.leido) {
    return en
      ? "Before closing, confirm you have read the resolution (**Confirm reading** button)."
      : "Antes de cerrar, confirma la lectura de la resolución (botón **Confirmar lectura**).";
  }
  return null;
}

async function askClose(interaction) {
  const ticket = db.tickets[interaction.channelId];
  if (!ticket) return interaction.reply({ embeds: [failG(interaction.guildId, "Este canal no es un ticket.")], flags: MessageFlags.Ephemeral });
  const no = puedeCerrar(interaction, ticket);
  if (no) return interaction.reply({ embeds: [failG(interaction.guildId, no)], flags: MessageFlags.Ephemeral });
  const en = ticket.lang === "en";
  const modal = new ModalBuilder()
    .setCustomId("ticket:close")
    .setTitle(en ? "Close ticket" : "Cerrar ticket")
    .addComponents(
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId("motivo")
          .setLabel(en ? "Why are you closing the ticket?" : "¿Por qué cierras el ticket?")
          .setStyle(TextInputStyle.Paragraph)
          .setRequired(true)
          .setMinLength(3)
          .setMaxLength(300)
          .setPlaceholder(en ? "E.g. It's solved, I no longer need it…" : "Ej. Ya está resuelto, ya no lo necesito…"),
      ),
    );
  return interaction.showModal(modal);
}

async function close(interaction) {
  const { channel, member, guild } = interaction;
  const ticket = db.tickets[channel.id];
  if (!ticket) return interaction.reply({ embeds: [failG(interaction.guildId, "Este ticket ya está cerrado.")], flags: MessageFlags.Ephemeral });
  const no = puedeCerrar(interaction, ticket);
  if (no) return interaction.reply({ embeds: [failG(interaction.guildId, no)], flags: MessageFlags.Ephemeral });

  const reason = interaction.fields.getTextInputValue("motivo")?.trim() || "Sin motivo";
  delete db.tickets[channel.id];
  save();

  await interaction.reply({ content: `-# ${E(interaction.guildId, "cerrado", "🔒")} Cerrado por ${member} · el canal se borrará en 5 segundos…`, allowedMentions: { parse: [] } });

  const type = tiposDe(guild.id)[ticket.type] ?? { label: "Ticket", emoji: "🎫" };
  const mensajes = await fetchMessages(channel);
  const g = de(guild.id);

  // servidores extra: transcripción en HTML y aviso por privado con su diseño
  if (g.extra) return closeExtra({ interaction, ticket, type, reason, mensajes, g });

  // transcripción en HTML: va adjunta y además se publica en la API de la web (antonioooj.dev/api/transcripcion/<clave>)
  const numero = pad(ticket.number);
  const nombreDe = async (id) =>
    id ? ((await guild.members.fetch(id).catch(() => null))?.displayName ?? (await interaction.client.users.fetch(id).catch(() => null))?.username ?? id) : null;
  const html = transcriptHtml(mensajes, {
    guild,
    channel,
    nombre: g.nombre ?? guild.name,
    logo: guild.iconURL({ extension: "png", size: 256 }),
    color: g.tema.color,
    tz: config.timezone,
    ticket,
    tipo: type,
    numero,
    asunto: asuntoDe(ticket),
    resolucion: resolucionLinea(ticket),
    abiertoPor: await nombreDe(ticket.ownerId),
    atendidoPor: await nombreDe(ticket.claimedBy),
    cerradoPor: member.displayName,
    incrustadas: await incrustarImagenes(mensajes),
  });
  const nombreArchivo = `ticket-${numero}-${ticket.type ?? "ticket"}.html`;
  const archivo = () => new AttachmentBuilder(Buffer.from(html, "utf8"), { name: nombreArchivo });
  const enlace = publicarTranscripcion(html);
  const summary = [
    { name: "Ticket", value: `${iconoTipo(type)} ${type.label} · #${numero}`, inline: true },
    { name: "Abierto por", value: `<@${ticket.ownerId}>`, inline: true },
    { name: "Cerrado por", value: member.toString(), inline: true },
    { name: "Atendido por", value: ticket.claimedBy ? `<@${ticket.claimedBy}>` : "—", inline: true },
    { name: "Abierto", value: discordTime(ticket.openedAt), inline: true },
    { name: "Motivo del cierre", value: reason.slice(0, 1024) },
    ...(ticket.resolucion ? [{ name: "Resolución", value: resolucionTexto(ticket.resolucion, true, guild.id).slice(0, 1024) }] : []),
    ...(enlace ? [{ name: "Transcripción", value: `${E(guild.id, "ver_ticket", "📄")} [Ver ticket](${enlace})` }] : []),
  ];

  await sendLog(guild, { title: tituloLog(guild.id, "🔒", "TICKET CERRADO"), color: config.colors.warning, fields: summary }, [archivo()], "ticketLogs");

  // copia para el usuario (si tiene los privados abiertos)
  const owner = await interaction.client.users.fetch(ticket.ownerId).catch(() => null);
  await owner
    ?.send({
      ...v2(
        box([
          etiqueta(`${iconoTipo(type)} Ticket`, `**#${numero}**`, guild.name),
          h1("Ticket cerrado"),
          `**${type.label}**`,
          "---",
          [
            `**MOTIVO DEL CIERRE** · ${reason}`,
            `**ATENDIDO POR** · ${ticket.claimedBy ? `<@${ticket.claimedBy}>` : "el equipo"}`,
            ticket.resolucion && `**RESOLUCIÓN** · ${resolucionTexto(ticket.resolucion, true, guild.id)}`,
          ].filter(Boolean).join("\n"),
          "---",
          enlace
            ? "-# **Ver ticket** abre la conversación completa en el navegador."
            : "-# La conversación completa va **adjunta en HTML**: se descarga y se abre con el navegador.",
          !enlace && adjunto(nombreArchivo),
        ], g.tema.color),
        ...(enlace ? [row(linkBtn("Ver ticket", enlace, E(guild.id, "ver_ticket", "📄")))] : []),
      ),
      files: enlace ? [] : [archivo()],
      allowedMentions: { parse: [] },
    })
    .catch(() => {});

  setTimeout(() => channel.delete("Ticket cerrado").catch(() => {}), 5000);
}

/** De qué trata el ticket: la respuesta «Asunto» del formulario o, si no la tiene, la primera */
const asuntoDe = (ticket) => {
  const a = ticket.answers?.find((x) => /^asunto$/i.test(x.name)) ?? ticket.answers?.[0];
  return (a?.value ?? "—").slice(0, 900);
};

// ── Resolución (/resolucion) ─────────────────────────────────

/** Estados de /resolucion */
export const ESTADOS = {
  aceptado: { emoji: "✅", label: "Aceptado" },
  rechazado: { emoji: "❌", label: "Rechazado" },
  sancion: { emoji: "⚠️", label: "Sanción" },
  pendiente: { emoji: "⏳", label: "Pendiente" },
  // /resolución-caso (SAPD): sin motivo
  resuelta: { emoji: "✅", label: "Resuelta", color: 0x22c55e },
  rechazada: { emoji: "❌", label: "Rechazada", color: 0xef4444 },
};

/** Emoji del servidor de cada estado (si lo tiene) */
const EMOJI_ESTADO = { aceptado: "aceptado", resuelta: "aceptado", rechazado: "fallido", rechazada: "fallido", sancion: "aviso", pendiente: "pendiente" };
const emojiEstado = (estado, guildId) => (guildId && EMOJI_ESTADO[estado] ? E(guildId, EMOJI_ESTADO[estado], ESTADOS[estado]?.emoji) : ESTADOS[estado]?.emoji);

/** «✅ Aceptado» (+ motivo en otra línea si se pide) */
export const resolucionTexto = (r, conMotivo = true, guildId = null) => {
  if (!r) return null;
  const e = ESTADOS[r.estado];
  const cabeza = e ? `${emojiEstado(r.estado, guildId)} **${e.label}**` : null;
  return [cabeza, conMotivo && r.texto].filter(Boolean).join("\n");
};

/** Resolución en una línea, para la transcripción */
const resolucionLinea = (t) => (t.resolucion ? [ESTADOS[t.resolucion.estado]?.label, t.resolucion.texto].filter(Boolean).join(" · ") : null);

/** Mensaje de la resolución en el canal: con «Confirmar lectura» hasta que el usuario la confirma */
function resolucionMensaje(ticket, guild) {
  const g = de(guild.id);
  const r = ticket.resolucion;
  const e = ESTADOS[r.estado] ?? ESTADOS.pendiente;
  const en = ticket.lang === "en";
  return v2(
    box([
      etiqueta(g.nombre ?? guild.name, `Ticket **#${pad(ticket.number)}**`),
      h2(r.actualizada ? "Resolución actualizada" : "Resolución"),
      "---",
      `**\`01\`  ESTADO**\n${emojiEstado(r.estado, guild.id) ?? e.emoji} **${e.label}**`,
      r.texto && `**\`02\`  MOTIVO**\n${r.texto}`,
      "---",
      `-# Por <@${r.por}> · ${discordTime(r.at, "f")}`,
      r.leido
        ? `-# ${E(guild.id, "aceptado", "✅")} Lectura confirmada por <@${ticket.ownerId}> · ${discordTime(r.leido)}`
        : `-# <@${ticket.ownerId}>, pulsa **Confirmar lectura**: hasta entonces no se puede cerrar el ticket.`,
    ], e.color ?? g.tema.color),
    row(
      btn(`ticket:leido:${r.at}`, r.leido ? (en ? "Reading confirmed" : "Lectura confirmada") : en ? "Confirm reading" : "Confirmar lectura", {
        emoji: r.leido ? E(guild.id, "aceptado", "✅") : E(guild.id, "confirmar_lectura", "📖"),
        style: r.leido ? ButtonStyle.Secondary : ButtonStyle.Primary,
        disabled: !!r.leido,
      }),
    ),
  );
}

/** Guarda la resolución del ticket y la publica en el canal, mencionando al usuario */
export async function resolucion(interaction, estado, texto, { permitido = false } = {}) {
  const ticket = db.tickets[interaction.channelId];
  if (!ticket) return interaction.reply({ embeds: [failG(interaction.guildId, "Este comando solo funciona **dentro de un ticket**.")], flags: MessageFlags.Ephemeral });
  if (!permitido && !isSupport(interaction.member, ticket)) {
    return interaction.reply({ embeds: [failG(interaction.guildId, "Solo el equipo puede escribir la resolución de un ticket.")], flags: MessageFlags.Ephemeral });
  }
  const limpio = String(texto ?? "").trim().slice(0, 1000);
  // cada resolución nueva hay que volver a confirmarla
  ticket.resolucion = {
    estado: ESTADOS[estado] ? estado : "pendiente",
    texto: limpio,
    por: interaction.user.id,
    at: Date.now(),
    leido: null,
    actualizada: !!ticket.resolucion,
  };
  save();

  await interaction.reply({ ...resolucionMensaje(ticket, interaction.guild), allowedMentions: { users: [ticket.ownerId] } });
}

/** Botón «Confirmar lectura»: solo quien abrió el ticket, y solo la resolución vigente */
async function confirmarLectura(interaction, at) {
  const ticket = db.tickets[interaction.channelId];
  const en = ticket?.lang === "en";
  if (!ticket?.resolucion) return interaction.reply({ embeds: [failG(interaction.guildId, "Este ticket no tiene resolución.")], flags: MessageFlags.Ephemeral });
  if (ticket.ownerId !== interaction.user.id) {
    return interaction.reply({
      embeds: [failG(interaction.guildId, en ? "Only the person who opened the ticket can confirm it." : "Solo quien abrió el ticket puede confirmar la lectura.")],
      flags: MessageFlags.Ephemeral,
    });
  }
  if (String(ticket.resolucion.at) !== String(at)) {
    return interaction.reply({
      embeds: [failG(interaction.guildId, en ? "This resolution was replaced: confirm the latest one." : "Esta resolución se ha sustituido: confirma la más reciente.")],
      flags: MessageFlags.Ephemeral,
    });
  }
  if (!ticket.resolucion.leido) {
    ticket.resolucion.leido = Date.now();
    save();
  }
  return interaction.update({ ...resolucionMensaje(ticket, interaction.guild), allowedMentions: { parse: [] } });
}

// Transcripciones en línea: se guardan en la carpeta que sirve la API de la web (misma VM) y se
// abren en /api/transcripcion/<clave>. La clave es larga y aleatoria: solo la abre quien tiene el enlace.
const TRANS_DIR = process.env.TRANSCRIPCIONES_DIR || "/opt/antonioooj/api/data/transcripciones";
const TRANS_URL = process.env.TRANSCRIPCIONES_URL || "https://antonioooj.dev/api/transcripcion/";

/** Guarda el HTML y devuelve su enlace público, o null si no hay carpeta (p. ej. en el PC) */
function publicarTranscripcion(html) {
  if (!existsSync(TRANS_DIR)) return null;
  try {
    const clave = randomBytes(24).toString("base64url");
    writeFileSync(join(TRANS_DIR, `${clave}.html`), html, "utf8");
    return TRANS_URL + clave;
  } catch (err) {
    log.warn("No se pudo guardar la transcripción en línea:", err.message);
    return null;
  }
}

/** Cierre en un servidor extra: transcripción HTML al registro y al privado, con el logo y el enlace a los tickets */
async function closeExtra({ interaction, ticket, type, reason, mensajes, g }) {
  const { channel, member, guild, client } = interaction;
  const numero = pad(ticket.number);
  const icono = iconoDe(guild);
  const nombreDe = async (id) =>
    id ? ((await guild.members.fetch(id).catch(() => null))?.displayName ?? (await client.users.fetch(id).catch(() => null))?.username ?? id) : null;
  const abiertoPor = await nombreDe(ticket.ownerId);
  const atendidoPor = await nombreDe(ticket.claimedBy);

  const html = transcriptHtml(mensajes, {
    guild,
    channel,
    nombre: g.nombre ?? guild.name,
    logo: icono,
    color: g.tema.color,
    tz: config.timezone,
    ticket,
    tipo: type,
    numero,
    asunto: asuntoDe(ticket),
    resolucion: resolucionLinea(ticket),
    abiertoPor,
    atendidoPor,
    cerradoPor: member.displayName,
    incrustadas: await incrustarImagenes(mensajes),
  });
  const nombreArchivo = `ticket-${numero}-${ticket.type ?? "ticket"}.html`;
  const archivo = () => new AttachmentBuilder(Buffer.from(html, "utf8"), { name: nombreArchivo });
  const enlace = publicarTranscripcion(html);

  await sendLog(
    guild,
    {
      title: tituloLog(guild.id, "🔒", "TICKET CERRADO"),
      color: g.tema.color,
      fields: [
        { name: "Ticket", value: `${iconoTipo(type)} ${type.label} · #${numero}`, inline: true },
        { name: "Abierto por", value: `<@${ticket.ownerId}>`, inline: true },
        { name: "Cerrado por", value: member.toString(), inline: true },
        { name: "Atendido por", value: ticket.claimedBy ? `<@${ticket.claimedBy}>` : "—", inline: true },
        { name: "Abierto", value: discordTime(ticket.openedAt), inline: true },
        { name: "Motivo del cierre", value: reason.slice(0, 1024) },
        ...(ticket.resolucion ? [{ name: "Resolución", value: resolucionTexto(ticket.resolucion, true, guild.id).slice(0, 1024) }] : []),
        ...(enlace ? [{ name: "Transcripción", value: `[Ver ticket](${enlace})` }] : []),
      ],
    },
    [archivo()],
    "ticketLogs",
  );

  // copia para el usuario (si tiene los privados abiertos)
  const panel = g.channels.abrir_ticket;
  const cabecera = [
    etiqueta(g.nombre ?? guild.name, `Ticket **#${numero}**`),
    h1("Ticket cerrado"),
    `${iconoTipo(type)} **${type.label}**`,
  ];
  const owner = await client.users.fetch(ticket.ownerId).catch(() => null);
  await owner
    ?.send({
      ...v2(
        box([
          icono ? withThumb(icono, ...cabecera) : cabecera,
          "===",
          // mismo formato que las normas: número en casilla, título en negrita y texto normal debajo.
          // «01 SERVIDOR» lleva a la derecha un botón con el nombre que abre el servidor de Discord.
          withButton(
            linkBtn(g.nombre ?? guild.name, `https://discord.com/channels/${guild.id}`),
            "**`01`  SERVIDOR**",
            "-# Pulsa el botón para volver al servidor",
          ),
          [
            ["Abierto", `${discordTime(ticket.openedAt, "f")} · ${discordTime(ticket.openedAt)}`],
            ["Atendido por", ticket.claimedBy ? `<@${ticket.claimedBy}>` : "El equipo"],
            ["Cerrado por", `<@${member.id}>`],
            ["Asunto", asuntoDe(ticket)],
            ["Motivo del cierre", reason],
            ["Resolución", resolucionTexto(ticket.resolucion, true, guild.id) ?? "Sin resolución escrita"],
          ]
            .map(([t, v], i) => `**\`${String(i + 2).padStart(2, "0")}\`  ${t.toLocaleUpperCase("es-ES")}**\n${v}`)
            .join("\n\n"),
          "===",
          enlace
            ? "-# **Ver ticket** abre la conversación completa en el navegador."
            : "-# La conversación completa va **adjunta en HTML**: se descarga y se abre con el navegador.",
          !enlace && adjunto(nombreArchivo),
        ], g.tema.color),
        row(
          ...(enlace ? [linkBtn("Ver ticket", enlace, E(guild.id, "ver_ticket", "📄"))] : []),
          ...(panel ? [linkBtn("Abrir otro ticket", `https://discord.com/channels/${guild.id}/${panel}`, E(guild.id, "abrir_ticket", "📩"))] : []),
        ),
      ),
      files: enlace ? [] : [archivo()],
      allowedMentions: { parse: [] },
    })
    .catch(() => {});

  setTimeout(() => channel.delete("Ticket cerrado").catch(() => {}), 5000);
}

/** Descarga hasta 1000 mensajes del canal, en orden cronológico */
async function fetchMessages(channel) {
  const messages = [];
  let before;
  while (messages.length < 1000) {
    const batch = await channel.messages.fetch({ limit: 100, before });
    if (!batch.size) break;
    messages.push(...batch.values());
    before = batch.last().id;
  }
  return messages.reverse();
}

