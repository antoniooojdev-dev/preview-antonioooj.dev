// Servidores donde está el bot, como servicio de pago: quién puede tenerlo, qué comandos tiene
// cada uno, sus pagos y si está en pausa. Todo se maneja desde /bot (solo el dueño, OWNER_ID).
//
// Seguridad:
//  · Nadie puede meter el bot «del tirón»: si entra en un servidor que no está autorizado, sale al
//    momento y queda anotado en el registro. Se autoriza desde /bot → «Autorizar servidor», que da el
//    enlace de invitación ya fijado a ese servidor.
//  · Al arrancar, los servidores en los que ya estaba se dan por autorizados (no se echa a nadie).
//  · /bot y todos sus botones, menús y formularios comprueban el ID del dueño y el servidor principal;
//    las respuestas son efímeras (solo las ve él) y cada cambio se apunta en el registro.
//
// db.clientes[guildId] = {
//   autorizado, alta, nota, por,          → autorizado a tener el bot (y desde cuándo)
//   comandos: [..] | undefined,           → comandos de ese servidor (si no, los de servidores.js)
//   pagadoHasta, pagos: [{ at, importe, meses, nota }],
//   suspendido                            → en pausa: el bot no atiende nada allí
// }

import {
  ButtonStyle,
  MessageFlags,
  ModalBuilder,
  PermissionsBitField,
  StringSelectMenuBuilder,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
} from "discord.js";
import config from "../config.js";
import { db, save } from "../lib/store.js";
import { discordTime } from "../lib/duration.js";
import { fail } from "../lib/embeds.js";
import { log, sendLog } from "../lib/logger.js";
import { loadServidor } from "../lib/servidor.js";
import { box, btn, etiqueta, h1, h2, linkBtn, row, v2Ephemeral, withThumb } from "../lib/ui.js";
import { configurarClientes, servidores } from "../servidores.js";
import { registros } from "../servidor/plan.js";

/** Único usuario que puede usar /bot */
export const OWNER_ID = process.env.BOT_OWNER_ID || "1541189136302604304";

/** Precio del servicio (igual que la web /servicios/discord) */
export const PLAN = { incluidos: 5, alta: 25, mensual: 10, margenDias: 5 };

/** Comandos que se pueden activar en el servidor de un cliente (los demás son solo del de AJ) */
export const CATALOGO = {
  ayuda: "Lista de comandos",
  creditos: "Quién ha hecho el bot",
  ping: "Latencia del bot",
  resolucion: "Resolución de tickets (staff)",
  limpiar: "Borrar mensajes (moderación)",
  advertir: "Advertir a un miembro (moderación)",
  advertencias: "Ver o limpiar advertencias",
  encuesta: "Encuestas con botones",
  sorteo: "Sorteos con botón",
  recordatorio: "Recordatorios por privado",
};

const MAIN = () => loadServidor().guildId;
db.clientes ??= {};

// servidores.js lee de aquí los comandos y la configuración mínima de los clientes sin ficha propia
configurarClientes({
  comandos: (guildId) => db.clientes[guildId]?.comandos ?? null,
  base: (guildId) =>
    db.clientes[guildId]?.autorizado && guildId !== MAIN()
      ? { nombre: null, modulos: [], channels: {}, roles: {}, ticketTypes: {}, comandos: db.clientes[guildId].comandos ?? [] }
      : null,
});

// ── consultas ─────────────────────────────────────────────────

/** Servidores propios (el principal y el de registros): ni pagos, ni pausa, ni se pueden sacar */
export const esPrincipal = (guildId) => guildId === MAIN() || guildId === registros.guildId;
const esRegistros = (guildId) => guildId === registros.guildId;
export const autorizado = (guildId) => esPrincipal(guildId) || !!servidores[guildId] || !!db.clientes[guildId]?.autorizado;
export const suspendido = (guildId) => !esPrincipal(guildId) && !!db.clientes[guildId]?.suspendido;
export const comandosDe = (guildId) => db.clientes[guildId]?.comandos ?? servidores[guildId]?.comandos ?? [];
const ficha = (guildId) => (db.clientes[guildId] ??= { autorizado: true, alta: Date.now(), pagos: [] });

/** Estado del pago: { icono, texto, clave: "al-dia" | "margen" | "impago" | "sin" } */
export function estadoPago(guildId) {
  if (esRegistros(guildId)) return { icono: "🗂️", texto: "Servidor de registros", clave: "principal" };
  if (esPrincipal(guildId)) return { icono: "👑", texto: "Servidor principal", clave: "principal" };
  const c = db.clientes[guildId];
  if (!c?.pagadoHasta) return { icono: "⚪", texto: "Sin pagos registrados", clave: "sin" };
  const ahora = Date.now();
  if (ahora <= c.pagadoHasta) return { icono: "✅", texto: `Pagado hasta ${discordTime(c.pagadoHasta, "D")}`, clave: "al-dia" };
  const limite = c.pagadoHasta + PLAN.margenDias * 86_400_000;
  if (ahora <= limite) return { icono: "⚠️", texto: `Vencido ${discordTime(c.pagadoHasta)} · margen hasta ${discordTime(limite, "D")}`, clave: "margen" };
  return { icono: "❌", texto: `Impagado desde ${discordTime(c.pagadoHasta, "D")}`, clave: "impago" };
}

const sumarMeses = (ms, n) => {
  const d = new Date(ms);
  d.setMonth(d.getMonth() + n);
  return d.getTime();
};

/** Permisos que pide la invitación: los que usan los módulos (sin Administrador) */
const PERMISOS = new PermissionsBitField([
  "ViewChannel", "SendMessages", "SendMessagesInThreads", "EmbedLinks", "AttachFiles", "ReadMessageHistory",
  "AddReactions", "UseExternalEmojis", "ManageMessages", "ManageChannels", "ManageRoles", "ManageThreads",
  "CreatePublicThreads", "KickMembers", "ModerateMembers", "ChangeNickname", "Connect", "MoveMembers",
]).bitfield.toString();

const invitacion = (client, guildId) =>
  `https://discord.com/oauth2/authorize?client_id=${client.user.id}&scope=bot+applications.commands&permissions=${PERMISOS}&guild_id=${guildId}&disable_guild_select=true`;

/** Aviso en el registro del servidor principal */
async function registro(client, title, fields, color = config.colors.neutral) {
  const main = client.guilds.cache.get(MAIN());
  if (main) await sendLog(main, { title, color, fields }).catch(() => {});
}

// ── entrada en servidores ─────────────────────────────────────

/** Al arrancar: los servidores en los que ya está quedan autorizados (no se echa a nadie) */
export function revisarAlArrancar(client) {
  let nuevos = 0;
  // los servidores propios no llevan ficha de cliente
  for (const id of [MAIN(), registros.guildId]) {
    if (db.clientes[id]) {
      delete db.clientes[id];
      save();
    }
  }
  for (const guild of client.guilds.cache.values()) {
    if (autorizado(guild.id) || esPrincipal(guild.id)) continue;
    db.clientes[guild.id] = { autorizado: true, alta: guild.joinedTimestamp ?? Date.now(), pagos: [], nota: "Ya estaba al activar /bot" };
    nuevos++;
  }
  if (nuevos) {
    save();
    log.info(`/bot: ${nuevos} servidor(es) en los que ya estaba quedan autorizados`);
  }
}

/** Si alguien mete el bot en un servidor sin autorizar, sale al momento */
export async function alEntrar(guild) {
  const { client } = guild;
  const dueno = await guild.fetchOwner().catch(() => null);
  if (!autorizado(guild.id)) {
    log.warn(`Añadido a un servidor sin autorizar: ${guild.name} (${guild.id}) → sale`);
    await guild.leave().catch((err) => log.error("No se pudo salir del servidor no autorizado:", err.message));
    await registro(
      client,
      "⛔ BOT AÑADIDO SIN AUTORIZACIÓN",
      [
        { name: "Servidor", value: `${guild.name} (\`${guild.id}\`)` },
        { name: "Dueño", value: dueno ? `${dueno.user.tag} (\`${dueno.id}\`)` : "—", inline: true },
        { name: "Miembros", value: String(guild.memberCount ?? "—"), inline: true },
        { name: "Qué ha pasado", value: "El bot ha salido al momento. Para dárselo, autorízalo con /bot." },
      ],
      config.colors.danger,
    );
    return;
  }
  const c = ficha(guild.id);
  c.entrada = Date.now();
  save();
  await registro(client, "🤖 BOT AÑADIDO", [
    { name: "Servidor", value: `${guild.name} (\`${guild.id}\`)` },
    { name: "Dueño", value: dueno ? `${dueno.user.tag}` : "—", inline: true },
    { name: "Miembros", value: String(guild.memberCount ?? "—"), inline: true },
  ]);
}

/** Registra en Discord los comandos de ese servidor (solo los suyos) */
async function aplicarComandos(client, guildId) {
  if (!client.guilds.cache.has(guildId)) return 0;
  const lista = comandosDe(guildId)
    .map((n) => client.commands.get(n)?.data.toJSON())
    .filter(Boolean);
  await client.application.commands.set(lista, guildId);
  return lista.length;
}

// ── panel /bot ────────────────────────────────────────────────

/** ¿Puede usar el panel? Solo el dueño y solo desde el servidor principal */
export function puedePanel(interaction) {
  return interaction.user.id === OWNER_ID && interaction.guildId === MAIN();
}

export const denegarComando = (interaction) => denegar(interaction);

async function denegar(interaction) {
  log.warn(`/bot: intento de ${interaction.user.tag} (${interaction.user.id}) en ${interaction.guildId}`);
  await registro(interaction.client, "🚫 INTENTO DE USAR /BOT", [
    { name: "Usuario", value: `${interaction.user} (\`${interaction.user.id}\`)`, inline: true },
    { name: "Servidor", value: `\`${interaction.guildId}\``, inline: true },
  ]);
  const payload = { embeds: [fail("No tienes acceso a este panel.")], flags: MessageFlags.Ephemeral };
  return interaction.replied || interaction.deferred ? interaction.followUp(payload) : interaction.reply(payload);
}

/** Todos los servidores a mostrar: en los que está + autorizados que aún no lo han metido */
function lista(client) {
  const ids = new Set([...client.guilds.cache.keys(), ...Object.keys(db.clientes).filter((id) => db.clientes[id].autorizado)]);
  return [...ids]
    .map((id) => ({ id, guild: client.guilds.cache.get(id) ?? null, c: db.clientes[id] ?? null }))
    .sort((a, b) => (esPrincipal(b.id) - esPrincipal(a.id)) || (a.guild?.name ?? "").localeCompare(b.guild?.name ?? ""));
}

const nombreDe = (s) => s.guild?.name ?? s.c?.nota ?? `Servidor ${s.id}`;
const MES = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), 1).getTime();
};

/** Vista principal: resumen y lista de servidores */
export function vistaInicio(client) {
  const todos = lista(client);
  const clientes = todos.filter((s) => !esPrincipal(s.id));
  const cuenta = (k) => clientes.filter((s) => estadoPago(s.id).clave === k).length;
  const cobradoMes = clientes.reduce((t, s) => t + (s.c?.pagos ?? []).filter((p) => p.at >= MES()).reduce((a, p) => a + p.importe, 0), 0);
  const pausados = clientes.filter((s) => s.c?.suspendido).length;
  const pendientes = clientes.filter((s) => !s.guild).length;

  const filas = todos.slice(0, 20).map((s, i) => {
    const p = estadoPago(s.id);
    const cmds = esRegistros(s.id) ? 0 : esPrincipal(s.id) ? client.commands.size : comandosDe(s.id).length;
    const extra = !esPrincipal(s.id) && cmds > PLAN.incluidos ? ` (+${cmds - PLAN.incluidos} extra)` : "";
    const estado = !s.guild ? "📨 Autorizado, sin añadir" : s.c?.suspendido ? "⏸️ En pausa" : `👥 ${s.guild.memberCount}`;
    return `**\`${String(i + 1).padStart(2, "0")}\`  ${nombreDe(s)}**\n-# ${estado}  ·  🧩 ${cmds} comandos${extra}  ·  ${p.icono} ${p.texto}`;
  });

  const opciones = todos.slice(0, 25).map((s) => ({
    label: nombreDe(s).slice(0, 100),
    value: s.id,
    description: `${esRegistros(s.id) ? "Registros" : esPrincipal(s.id) ? "Principal" : estadoPago(s.id).texto.replace(/<t:\d+:\w>/g, "").trim() || "Cliente"} · ${s.id}`.slice(0, 100),
    emoji: esRegistros(s.id) ? "🗂️" : esPrincipal(s.id) ? "👑" : !s.guild ? "📨" : s.c?.suspendido ? "⏸️" : estadoPago(s.id).icono,
  }));

  return v2Ephemeral(
    box([
      etiqueta("Panel del bot", "solo tú", discordTime(Date.now(), "t")),
      h1("Servidores"),
      [
        `🖥️ **${client.guilds.cache.size}** en línea  ·  👤 **${clientes.length}** clientes  ·  📨 **${pendientes}** sin añadir`,
        `✅ **${cuenta("al-dia")}** al día  ·  ⚠️ **${cuenta("margen")}** en margen  ·  ❌ **${cuenta("impago")}** impagados  ·  ⚪ **${cuenta("sin")}** sin pagos  ·  ⏸️ **${pausados}** en pausa`,
        `💶 Cobrado este mes: **${cobradoMes} €**  ·  Plan: ${PLAN.alta} € el primer mes (${PLAN.incluidos} comandos) y ${PLAN.mensual} €/mes`,
      ].join("\n"),
      "===",
      filas.join("\n\n") || "-# Aún no hay servidores.",
      todos.length > 20 && `-# …y ${todos.length - 20} más (usa el menú).`,
    ]),
    row(new StringSelectMenuBuilder().setCustomId("bot:ver").setPlaceholder("🔎 Elegir servidor…").addOptions(opciones)),
    row(
      btn("bot:autorizar", "Autorizar servidor", { emoji: "➕", style: ButtonStyle.Primary }),
      btn("bot:inicio", "Actualizar", { emoji: "🔄" }),
    ),
  );
}

/** Vista de un servidor: datos, comandos, pagos y acciones */
export async function vistaServidor(client, guildId, aviso = null) {
  const guild = client.guilds.cache.get(guildId) ?? null;
  const c = db.clientes[guildId] ?? null;
  const principal = esPrincipal(guildId);
  const estatica = servidores[guildId] ?? null;
  const nombre = guild?.name ?? c?.nota ?? `Servidor ${guildId}`;
  const p = estadoPago(guildId);
  const cmds = esRegistros(guildId) ? [] : principal ? [...client.commands.keys()] : comandosDe(guildId);
  const dueno = guild ? await guild.fetchOwner().catch(() => null) : null;

  const cabecera = [
    etiqueta(esRegistros(guildId) ? "Servidor de registros" : principal ? "Servidor principal" : guild ? "Cliente" : "Autorizado · sin añadir", `\`${guildId}\``),
    h1(nombre),
    aviso ? `-# ${aviso}` : `-# ${p.icono} ${p.texto}`,
  ];
  const icono = guild?.iconURL({ extension: "png", size: 128 });

  const datos = [
    `**DUEÑO** · ${dueno ? `${dueno} (\`${dueno.id}\`)` : "—"}`,
    `**MIEMBROS** · ${guild?.memberCount ?? "—"}`,
    `**BOT DENTRO DESDE** · ${guild?.joinedTimestamp ? `${discordTime(guild.joinedTimestamp, "D")} (${discordTime(guild.joinedTimestamp)})` : "Aún no lo han añadido"}`,
    c?.alta && `**AUTORIZADO** · ${discordTime(c.alta, "D")}${c.nota ? ` · ${c.nota}` : ""}`,
    estatica && `**FICHA PROPIA** · servidores.js (${estatica.nombre}) · módulos: ${estatica.modulos.join(", ") || "ninguno"}`,
  ].filter(Boolean).join("\n");

  const extra = !principal && cmds.length > PLAN.incluidos ? `  ·  **+${cmds.length - PLAN.incluidos} fuera del plan**` : "";
  const comandos = [
    `**${cmds.length}**${principal ? "" : `/${PLAN.incluidos} del plan`}${extra}`,
    cmds.length ? cmds.map((n) => `\`/${n}\``).join("  ") : "-# Ninguno activado",
  ].join("\n");

  const pagos = (c?.pagos ?? []).slice(-4).reverse();
  const pago = principal
    ? "-# No aplica"
    : [
        `${p.icono} ${p.texto}`,
        pagos.length
          ? pagos.map((x) => `-# ${discordTime(x.at, "d")} · **${x.importe} €** · ${x.meses} mes${x.meses === 1 ? "" : "es"}${x.nota ? ` · ${x.nota}` : ""}`).join("\n")
          : "-# Ningún pago registrado",
        `-# Total cobrado: **${(c?.pagos ?? []).reduce((t, x) => t + x.importe, 0)} €**`,
      ].join("\n");

  const estado = principal ? "🟢 Siempre activo" : c?.suspendido ? "⏸️ **En pausa**: el bot no atiende nada en este servidor" : "🟢 Activo";

  const partes = [
    icono ? withThumb(icono, ...cabecera) : cabecera,
    "===",
    `**\`01\`  DATOS**\n${datos}`,
    `**\`02\`  COMANDOS**\n${comandos}`,
    `**\`03\`  PAGO**\n${pago}`,
    `**\`04\`  ESTADO**\n${estado}`,
  ];

  const filas = [];
  if (!principal) {
    filas.push(
      row(
        new StringSelectMenuBuilder()
          .setCustomId(`bot:comandos:${guildId}`)
          .setPlaceholder("🧩 Comandos de este servidor…")
          .setMinValues(0)
          .setMaxValues(Object.keys(CATALOGO).length)
          .addOptions(Object.entries(CATALOGO).map(([value, description]) => ({ label: `/${value}`, value, description, default: cmds.includes(value) }))),
      ),
      row(
        btn(`bot:pago:${guildId}`, "Registrar pago", { emoji: "💶", style: ButtonStyle.Success }),
        btn(`bot:pausa:${guildId}`, c?.suspendido ? "Reactivar" : "Pausar", { emoji: c?.suspendido ? "▶️" : "⏸️" }),
        ...(guild ? [] : [btn(`bot:invitar:${guildId}`, "Enlace de invitación", { emoji: "📨" })]),
        btn(`bot:sacar:${guildId}`, guild ? "Sacar el bot" : "Quitar autorización", { emoji: "🚪", style: ButtonStyle.Danger }),
      ),
    );
  }
  filas.push(row(btn("bot:inicio", "Volver", { emoji: "⬅️" }), btn(`bot:abrir:${guildId}`, "Actualizar", { emoji: "🔄" })));

  return v2Ephemeral(box(partes), ...filas);
}

/** Confirmación antes de sacar el bot */
function vistaSacar(client, guildId) {
  const guild = client.guilds.cache.get(guildId);
  const nombre = guild?.name ?? db.clientes[guildId]?.nota ?? guildId;
  return v2Ephemeral(
    box([
      etiqueta("Panel del bot", `\`${guildId}\``),
      h2(guild ? "¿Sacar el bot?" : "¿Quitar la autorización?"),
      guild
        ? `El bot saldrá de **${nombre}** y quedará sin autorización: si lo vuelven a meter, saldrá solo.`
        : `**${nombre}** ya no podrá añadir el bot con el enlace que le diste.`,
      "-# Los pagos registrados se conservan.",
    ], config.colors.warning),
    row(
      btn(`bot:sacarsi:${guildId}`, guild ? "Sí, sacarlo" : "Sí, quitarla", { emoji: "🚪", style: ButtonStyle.Danger }),
      btn(`bot:abrir:${guildId}`, "Cancelar"),
    ),
  );
}

const ID_OK = /^\d{17,20}$/;

// ── router (customId "bot:<acción>:<guildId>") ────────────────

export async function onButton(interaction, accion, guildId) {
  if (!puedePanel(interaction)) return denegar(interaction);
  const { client } = interaction;
  if (guildId && !ID_OK.test(guildId)) return interaction.reply({ embeds: [fail("ID de servidor no válido.")], flags: MessageFlags.Ephemeral });

  if (accion === "inicio") return interaction.update(vistaInicio(client));
  if (accion === "abrir") return interaction.update(await vistaServidor(client, guildId));

  if (accion === "autorizar") {
    return interaction.showModal(
      new ModalBuilder()
        .setCustomId("bot:autorizar")
        .setTitle("Autorizar servidor")
        .addComponents(
          new ActionRowBuilder().addComponents(
            new TextInputBuilder().setCustomId("id").setLabel("ID del servidor").setStyle(TextInputStyle.Short).setMinLength(17).setMaxLength(20).setPlaceholder("Clic derecho en el servidor → Copiar ID del servidor"),
          ),
          new ActionRowBuilder().addComponents(
            new TextInputBuilder().setCustomId("nota").setLabel("Nombre o nota (cliente, contacto…)").setStyle(TextInputStyle.Short).setRequired(false).setMaxLength(80),
          ),
        ),
    );
  }

  if (accion === "pago") {
    return interaction.showModal(
      new ModalBuilder()
        .setCustomId(`bot:pago:${guildId}`)
        .setTitle("Registrar pago")
        .addComponents(
          new ActionRowBuilder().addComponents(
            new TextInputBuilder().setCustomId("importe").setLabel("Importe (€)").setStyle(TextInputStyle.Short).setMaxLength(7).setValue(String(db.clientes[guildId]?.pagos?.length ? PLAN.mensual : PLAN.alta)),
          ),
          new ActionRowBuilder().addComponents(
            new TextInputBuilder().setCustomId("meses").setLabel("Meses que cubre").setStyle(TextInputStyle.Short).setMaxLength(2).setValue("1"),
          ),
          new ActionRowBuilder().addComponents(
            new TextInputBuilder().setCustomId("nota").setLabel("Nota (método, referencia…)").setStyle(TextInputStyle.Short).setRequired(false).setMaxLength(80),
          ),
        ),
    );
  }

  if (accion === "pausa") {
    if (esPrincipal(guildId)) return interaction.reply({ embeds: [fail("El servidor principal no se puede pausar.")], flags: MessageFlags.Ephemeral });
    const c = ficha(guildId);
    c.suspendido = !c.suspendido;
    save();
    await registro(client, c.suspendido ? "⏸️ BOT EN PAUSA" : "▶️ BOT REACTIVADO", [{ name: "Servidor", value: `${client.guilds.cache.get(guildId)?.name ?? guildId} (\`${guildId}\`)` }]);
    return interaction.update(await vistaServidor(client, guildId, c.suspendido ? "⏸️ En pausa: no atiende comandos ni botones" : "▶️ Reactivado"));
  }

  if (accion === "invitar") {
    return interaction.reply({
      ...v2Ephemeral(
        box([h2("Enlace de invitación"), "Solo sirve para ese servidor. Pásaselo al dueño: al abrirlo, el servidor ya viene elegido.", `\`${invitacion(client, guildId)}\``]),
        row(linkBtn("Abrir enlace", invitacion(client, guildId), "📨")),
      ),
    });
  }

  if (accion === "sacar") {
    if (esPrincipal(guildId)) return interaction.reply({ embeds: [fail("El bot no puede salir del servidor principal.")], flags: MessageFlags.Ephemeral });
    return interaction.update(vistaSacar(client, guildId));
  }

  if (accion === "sacarsi") {
    if (esPrincipal(guildId)) return interaction.reply({ embeds: [fail("El bot no puede salir del servidor principal.")], flags: MessageFlags.Ephemeral });
    if (servidores[guildId]) {
      return interaction.reply({
        embeds: [fail("Este servidor tiene ficha propia en `servidores.js`: quítala de ahí primero y reinicia el bot.")],
        flags: MessageFlags.Ephemeral,
      });
    }
    const guild = client.guilds.cache.get(guildId);
    const c = ficha(guildId);
    c.autorizado = false;
    c.baja = Date.now();
    save();
    if (guild) await guild.leave().catch((err) => log.error("No se pudo salir:", err.message));
    await registro(client, "🚪 BOT RETIRADO", [{ name: "Servidor", value: `${guild?.name ?? c.nota ?? guildId} (\`${guildId}\`)` }], config.colors.warning);
    return interaction.update(vistaInicio(client));
  }
}

export async function onSelect(interaction, accion, guildId) {
  if (!puedePanel(interaction)) return denegar(interaction);
  const { client } = interaction;

  if (accion === "ver") {
    const id = interaction.values[0];
    if (!ID_OK.test(id)) return interaction.reply({ embeds: [fail("ID de servidor no válido.")], flags: MessageFlags.Ephemeral });
    return interaction.update(await vistaServidor(client, id));
  }

  if (accion === "comandos") {
    if (!ID_OK.test(guildId) || esPrincipal(guildId)) return interaction.reply({ embeds: [fail("Servidor no válido.")], flags: MessageFlags.Ephemeral });
    const elegidos = interaction.values.filter((v) => v in CATALOGO);
    const c = ficha(guildId);
    const antes = comandosDe(guildId);
    c.comandos = elegidos;
    save();
    await interaction.deferUpdate();
    let aviso;
    try {
      const n = await aplicarComandos(client, guildId);
      aviso = client.guilds.cache.has(guildId) ? `✅ ${n} comandos registrados en el servidor` : "💾 Guardado: se registrarán cuando añadan el bot";
    } catch (err) {
      log.error("/bot: no se pudieron registrar los comandos:", err);
      aviso = `❌ Guardado, pero Discord no aceptó el registro: ${err.message}`.slice(0, 200);
    }
    await registro(client, "🧩 COMANDOS CAMBIADOS", [
      { name: "Servidor", value: `${client.guilds.cache.get(guildId)?.name ?? guildId} (\`${guildId}\`)` },
      { name: "Antes", value: antes.map((x) => `/${x}`).join(" ") || "—" },
      { name: "Ahora", value: elegidos.map((x) => `/${x}`).join(" ") || "—" },
    ]);
    return interaction.editReply(await vistaServidor(client, guildId, aviso));
  }
}

export async function onModal(interaction, accion, guildId) {
  if (!puedePanel(interaction)) return denegar(interaction);
  const { client } = interaction;

  if (accion === "autorizar") {
    const id = interaction.fields.getTextInputValue("id").trim();
    const nota = interaction.fields.getTextInputValue("nota")?.trim() || null;
    if (!ID_OK.test(id)) return interaction.reply({ embeds: [fail("Eso no es un ID de servidor (17-20 cifras).")], flags: MessageFlags.Ephemeral });
    if (esPrincipal(id)) return interaction.reply({ embeds: [fail("Ese es el servidor principal.")], flags: MessageFlags.Ephemeral });
    const c = ficha(id);
    c.autorizado = true;
    c.alta ??= Date.now();
    delete c.baja;
    if (nota) c.nota = nota;
    c.comandos ??= [];
    save();
    await registro(client, "➕ SERVIDOR AUTORIZADO", [
      { name: "Servidor", value: `\`${id}\`${nota ? ` · ${nota}` : ""}` },
      { name: "Por", value: `${interaction.user}`, inline: true },
    ]);
    await interaction.update(await vistaServidor(client, id, "➕ Autorizado: pasa el enlace de invitación al dueño"));
    return interaction.followUp(
      v2Ephemeral(
        box([h2("Enlace de invitación"), "Solo sirve para ese servidor. Si lo meten en otro, el bot sale solo.", `\`${invitacion(client, id)}\``]),
        row(linkBtn("Abrir enlace", invitacion(client, id), "📨")),
      ),
    );
  }

  if (accion === "pago") {
    if (!ID_OK.test(guildId) || esPrincipal(guildId)) return interaction.reply({ embeds: [fail("Servidor no válido.")], flags: MessageFlags.Ephemeral });
    const importe = Number(interaction.fields.getTextInputValue("importe").replace(",", ".").replace("€", "").trim());
    const meses = Number.parseInt(interaction.fields.getTextInputValue("meses").trim(), 10);
    const nota = interaction.fields.getTextInputValue("nota")?.trim() || null;
    if (!Number.isFinite(importe) || importe < 0 || importe > 100_000) return interaction.reply({ embeds: [fail("Importe no válido.")], flags: MessageFlags.Ephemeral });
    if (!Number.isInteger(meses) || meses < 1 || meses > 24) return interaction.reply({ embeds: [fail("Meses: de 1 a 24.")], flags: MessageFlags.Ephemeral });
    const c = ficha(guildId);
    c.pagos ??= [];
    c.pagos.push({ at: Date.now(), importe: Math.round(importe * 100) / 100, meses, nota });
    c.pagadoHasta = sumarMeses(Math.max(Date.now(), c.pagadoHasta ?? 0), meses);
    save();
    await registro(client, "💶 PAGO REGISTRADO", [
      { name: "Servidor", value: `${client.guilds.cache.get(guildId)?.name ?? c.nota ?? guildId} (\`${guildId}\`)` },
      { name: "Importe", value: `${c.pagos.at(-1).importe} €`, inline: true },
      { name: "Cubre", value: `${meses} mes${meses === 1 ? "" : "es"}`, inline: true },
      { name: "Pagado hasta", value: discordTime(c.pagadoHasta, "D"), inline: true },
    ], config.colors.success);
    return interaction.update(await vistaServidor(client, guildId, `💶 Pago de ${c.pagos.at(-1).importe} € registrado`));
  }
}

/** Mensaje para quien usa el bot en un servidor en pausa */
export const avisoPausa = () => ({ embeds: [fail("El bot está en pausa en este servidor. Habla con la administración.")], flags: MessageFlags.Ephemeral });

