// SAPD: comandos policiales de un servidor extra (src/servidores.js → `sapd`).
// Rangos, escalas y divisiones son roles de Discord: se buscan por su ID (sapd.roles) o, si no
// está, por su nombre (sin emojis, corchetes ni tildes: «【👮】Oficial I» vale para «Oficial I»).
// Permisos por rango (sapd.permisos = rango mínimo). Jefe/SubJefe/Owner/Admin (supportTeam) o quien
// tenga Administrador pueden con todo. Cada registro sale en su canal (sapd.canales) o, si no hay,
// en el canal donde se usa el comando. Los datos van en db.sapd[guildId].

import { ActionRowBuilder, ButtonStyle, MessageFlags, ModalBuilder, PermissionFlagsBits, TextInputBuilder, TextInputStyle } from "discord.js";
import { de } from "../config.js";
import { extra } from "../servidores.js";
import { db, save } from "../lib/store.js";
import { discordTime } from "../lib/duration.js";
import { fail, info, ok } from "../lib/embeds.js";
import { box, btn, etiqueta, h1, row, text, v2, v2Ephemeral, withThumb } from "../lib/ui.js";
import { log } from "../lib/logger.js";

export const pad = (n) => String(n).padStart(4, "0");

/** Emoji del servidor (servidores.js → emojis) o el de Windows si ese servidor no lo tiene */
export function E(guildId, nombre, porDefecto = "") {
  const id = extra(guildId)?.emojis?.[nombre];
  return id ? `<:${nombre}:${id}>` : porDefecto;
}
/** Respuestas «Hecho» / «No se ha podido» / «Información» con los emojis del servidor */
export const bien = (guildId, texto, titulo) => ok(texto, titulo, undefined, E(guildId, "aceptado", "✅"));
export const falla = (guildId, texto, titulo) => fail(texto, titulo, undefined, E(guildId, "fallido", "❌"));
export const nota = (guildId, texto, titulo) => info(texto, titulo, undefined, E(guildId, "informacion", "ℹ️"));

/** Configuración SAPD del servidor (o null si no la tiene) */
export const cfg = (guildId) => extra(guildId)?.sapd ?? null;

/** Datos guardados del servidor */
export function datos(guildId) {
  db.sapd ??= {};
  const d = (db.sapd[guildId] ??= { n: {}, citaciones: [], sanciones: [], multas: [], ausencias: [], rangos: [], comunicados: [], codigos9: {} });
  d.avisos ??= {}; // clave → { card, canal, mensaje, usuario, leido, dm }
  return d;
}

/** Siguiente número de un contador (citacion, sancion, codigo9…) */
export function siguiente(guildId, clave) {
  const d = datos(guildId);
  d.n[clave] = (d.n[clave] ?? 0) + 1;
  save();
  return d.n[clave];
}

// ── Roles ────────────────────────────────────────────────────

/** «【👮】 Oficial I» → «oficial i» (se conserva el + de «Oficial III+») */
const norm = (s) =>
  String(s)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9+]+/g, " ")
    .trim();

/** Rol de Discord para un nombre de rango, escala o división */
export function rolDe(guild, nombre) {
  const id = cfg(guild.id)?.roles?.[nombre];
  if (id) return guild.roles.cache.get(id) ?? null;
  const n = norm(nombre);
  return guild.roles.cache.find((r) => norm(r.name) === n) ?? null;
}

/** Índice del rango del miembro (0 = el más bajo) o -1 si no tiene ninguno */
export function rangoDe(member) {
  const rangos = cfg(member.guild.id)?.rangos ?? [];
  for (let i = rangos.length - 1; i >= 0; i--) {
    const r = rolDe(member.guild, rangos[i]);
    if (r && member.roles.cache.has(r.id)) return i;
  }
  return -1;
}

/** Jefe, SubJefe, Owner, Admin o permiso de Administrador */
export const esMando = (member) =>
  member.permissions.has(PermissionFlagsBits.Administrator) || de(member.guild.id).roles.supportTeam.some((r) => member.roles.cache.has(r));

/** ¿Tiene el miembro el rol de esa división? */
export function enDivision(member, division) {
  const r = rolDe(member.guild, division.nombre);
  return !!r && member.roles.cache.has(r.id);
}

/** Índice de un nombre de rango */
export const indiceRango = (guildId, nombre) => (cfg(guildId)?.rangos ?? []).findIndex((r) => norm(r) === norm(nombre));

/**
 * ¿Puede usar ese permiso? permisos[clave] = rango mínimo, "agente" (cualquier rango) o
 * "division:<id>" (solo esa división). Varios separados por «|» (vale cualquiera).
 */
export function puede(member, clave) {
  if (esMando(member)) return true;
  const c = cfg(member.guild.id);
  const regla = c?.permisos?.[clave];
  if (!regla) return false;
  return regla.split("|").some((r) => {
    r = r.trim();
    if (r === "agente") return rangoDe(member) >= 0;
    if (r.startsWith("division:")) {
      const d = c.divisiones.find((x) => x.id === r.slice(9));
      return !!d && enDivision(member, d);
    }
    const min = indiceRango(member.guild.id, r);
    return min >= 0 && rangoDe(member) >= min;
  });
}

/** Texto de la regla para el mensaje de «no puedes» */
function reglaTexto(guildId, clave) {
  const c = cfg(guildId);
  return (c?.permisos?.[clave] ?? "")
    .split("|")
    .map((r) => {
      r = r.trim();
      if (r === "agente") return "cualquier agente";
      if (r.startsWith("division:")) return `la división **${c.divisiones.find((d) => d.id === r.slice(9))?.nombre ?? r.slice(9)}**`;
      return `**${r}** o superior`;
    })
    .join(" o ");
}

/** Responde «no puedes» y devuelve true si no tiene permiso */
export async function sinPermiso(interaction, clave) {
  if (!cfg(interaction.guildId)) {
    await interaction.reply({ embeds: [falla(interaction.guildId, "Este servidor no tiene configurado el sistema SAPD.")], flags: MessageFlags.Ephemeral });
    return true;
  }
  // roles fijados en /permisos para ese comando: ya comprobados en interactionCreate
  if (interaction.permitidoPorRoles || puede(interaction.member, clave)) return false;
  const regla = reglaTexto(interaction.guildId, clave);
  await interaction.reply({
    embeds: [falla(interaction.guildId, regla ? `Este comando es solo para ${regla}.` : "Este comando es solo para los mandos.")],
    flags: MessageFlags.Ephemeral,
  });
  return true;
}

// ── Mensajes ─────────────────────────────────────────────────

/** Mención oculta (||@||) encima de la tarjeta, en el mismo mensaje. ids de usuario; roles con prefijo «&» */
export const mencionOculta = (ids = []) =>
  ids.length ? text(`||${ids.map((id) => `<@${id}>`).join(" ")}||`) : null;

/** Color de un tipo de tarjeta (sapd.colores[clave]) o el del tema del servidor */
export const colorDe = (guildId, clave) => cfg(guildId)?.colores?.[clave] ?? de(guildId).tema.color;

/** Canal del registro (sapd.canales[clave]) o el del comando */
export function canal(interaction, clave) {
  const id = cfg(interaction.guildId)?.canales?.[clave];
  return (id && interaction.guild.channels.cache.get(id)) || interaction.channel;
}

/** Logo (la foto del bot en este servidor) */
export const logo = (guild) => guild.members.me?.displayAvatarURL({ extension: "png", size: 256 });

/** Campo numerado: **`01`  TÍTULO**\nvalor */
export const campo = (i, titulo, valor) => `**\`${String(i).padStart(2, "0")}\`  ${titulo.toLocaleUpperCase("es-ES")}**\n${valor}`;

/**
 * Tarjeta del registro: cabecera con logo, campos numerados y pie con autor y fecha.
 * @param {{ guild, tipo, numero?, titulo, subtitulo?, campos: [titulo, valor][], por, at?, pie?, color? }} o
 */
export function tarjeta({ guild, tipo, numero, titulo, subtitulo, campos, at = Date.now(), pie, color, lectura, cabecera = "Comunicados SAPD", menciones }) {
  const g = de(guild.id);
  const url = logo(guild);
  // cabecera siempre de 3 líneas (etiqueta con la fecha, título y subtítulo) para que el hueco
  // hasta la barra sea igual en todas las tarjetas. Quién lo hace va en los campos. Cabecera por defecto «Comunicados SAPD».
  const pieLineas = [pie && `-# ${pie}`, lectura && `-# ${lectura}`].filter(Boolean);
  return v2(
    mencionOculta(menciones) ?? [],
    box(
      [
        // cabecera: texto fijo en lugar de «SAPD · Tipo #N · fecha» (p. ej. «Comunicados SAPD» en los rangos)
        cabeceraSapd(url, cabecera ? etiqueta(cabecera) : etiqueta("SAPD", numero ? `${tipo} **#${pad(numero)}**` : tipo, discordTime(at, "f")), titulo, subtitulo),
        "===",
        campos.filter(Boolean).map(([t, v], i) => campo(i + 1, t, v)).join("\n\n"),
        pieLineas.length && "---",
        ...pieLineas,
      ],
      color ?? g.tema.color,
    ),
  );
}

/** Cabecera común de la SAPD: etiqueta, título y subtítulo (por defecto el nombre del cuerpo), con el logo */
export function cabeceraSapd(url, linea, titulo, subtitulo) {
  const lineas = [linea, h1(titulo), `-# ${subtitulo || "San Andreas Police Department"}`];
  return url ? withThumb(url, ...lineas) : lineas;
}

/** Publica en el canal del registro mencionando solo a `usuarios` */
export async function publicar(interaction, clave, payload, { usuarios = [] } = {}) {
  const ch = canal(interaction, clave);
  return ch.send({ ...payload, allowedMentions: { users: usuarios } });
}

// ── Avisos por privado con «Confirmar lectura» ───────────────
// Citaciones, sanciones, ascensos/descensos y multas: la tarjeta sale en su canal y le llega al
// usuario por privado con un botón. Al pulsarlo, el botón pasa a «Lectura confirmada» y la tarjeta
// del canal lo indica. El botón funciona por privado: customId sapd:leido:<guildId>:<clave>.

/** Línea de estado de la lectura en la tarjeta del canal (nada mientras está pendiente) */
const lecturaCanal = (a) =>
  a.leido
    ? `${E(a.guildId, "aceptado", "✅")} Lectura confirmada por <@${a.usuario}> · ${discordTime(a.leido, "f")}`
    : a.dm
      ? null
      : `${E(a.guildId, "aviso", "⚠️")} No se ha podido avisar por privado a <@${a.usuario}> (tiene los mensajes directos cerrados)`;

/** Botón «Confirmar lectura» (por privado y en la tarjeta del canal; solo lo pulsa el usuario del aviso) */
const botonLeido = (guild, clave, a) =>
  row(
    btn(`sapd:leido:${guild.id}:${clave}`, a.leido ? "Lectura confirmada" : "Confirmar lectura", {
      emoji: a.leido ? E(guild.id, "aceptado", "✅") : E(guild.id, "confirmar_lectura", "📖"),
      style: ButtonStyle.Secondary, // gris: el icono se ve mejor que sobre verde
      disabled: !!a.leido,
    }),
  );

/** Mensaje privado: la tarjeta + botón de confirmar lectura */
function avisoPrivado(guild, clave, a) {
  const p = tarjeta({ guild, ...a.card, lectura: a.leido ? `${E(guild.id, "aceptado", "✅")} Lectura confirmada · ${discordTime(a.leido, "f")}` : null });
  return { ...p, components: [...p.components, botonLeido(guild, clave, a)] };
}

/** Tarjeta del canal: línea de lectura y, en las de registrarConAviso, también el botón */
function tarjetaCanal(guild, clave, a) {
  const p = tarjeta({ guild, ...a.card, lectura: lecturaCanal(a) });
  return a.botonCanal ? { ...p, components: [...p.components, botonLeido(guild, clave, a)] } : p;
}

/**
 * Registra una tarjeta con aviso: privado al usuario (con botón) y tarjeta en el canal.
 * card = argumentos de tarjeta() sin guild (se guardan para redibujarla). Devuelve el mensaje del canal.
 */
export async function registrarConAviso(interaction, canalClave, clave, card, usuario) {
  const { guild } = interaction;
  const d = datos(guild.id);
  if (usuario) card.menciones = [usuario.id]; // mención oculta encima de la tarjeta
  const a = { guildId: guild.id, card, usuario: usuario?.id ?? null, leido: null, dm: null, botonCanal: !!usuario };
  if (usuario) {
    d.avisos[clave] = a;
    const dm = await usuario.send({ ...avisoPrivado(guild, clave, a), allowedMentions: { parse: [] } }).catch(() => null);
    if (dm) a.dm = { canal: dm.channelId, mensaje: dm.id };
  }
  const msg = await publicar(interaction, canalClave, usuario ? tarjetaCanal(guild, clave, a) : tarjeta({ guild, ...card }), {
    usuarios: usuario ? [usuario.id] : [],
  });
  if (usuario) {
    a.canal = msg.channelId;
    a.mensaje = msg.id;
  }
  save();
  return msg;
}

/**
 * Solo el aviso por privado (con «Confirmar lectura») de una tarjeta que ya está en un canal
 * (canal/mensaje): al confirmarla, esa tarjeta se redibuja con la línea de lectura.
 * Devuelve la línea de lectura para dibujar la tarjeta del canal (null si el privado ha llegado).
 */
export async function avisarPrivado(guild, clave, card, usuario, { canal, mensaje } = {}) {
  const a = { guildId: guild.id, card, usuario: usuario.id, leido: null, dm: null, canal, mensaje };
  datos(guild.id).avisos[clave] = a;
  const dm = await usuario.send({ ...avisoPrivado(guild, clave, a), allowedMentions: { parse: [] } }).catch(() => null);
  if (dm) a.dm = { canal: dm.channelId, mensaje: dm.id };
  save();
  return lecturaCanal(a);
}

/** Botón «Confirmar lectura» (por privado o en la tarjeta del canal) */
async function confirmarLectura(interaction, guildId, clave) {
  const a = db.sapd?.[guildId]?.avisos?.[clave];
  const guild = interaction.client.guilds.cache.get(guildId);
  if (!a || !guild) return interaction.reply({ embeds: [falla(guildId, "Este aviso ya no existe.")], flags: MessageFlags.Ephemeral });
  if (a.usuario !== interaction.user.id) return interaction.reply({ embeds: [falla(guildId, "Este aviso no es tuyo.")], flags: MessageFlags.Ephemeral });
  a.guildId ??= guildId;
  if (!a.leido) {
    a.leido = Date.now();
    save();
  }
  const enCanal = interaction.message?.id === a.mensaje;
  const sin = { allowedMentions: { parse: [] } };
  // se actualiza el mensaje pulsado y se edita el otro (canal ↔ privado)
  await interaction.update({ ...(enCanal ? tarjetaCanal(guild, clave, a) : avisoPrivado(guild, clave, a)), ...sin });
  const [chId, msgId, pago] = enCanal ? [a.dm?.canal, a.dm?.mensaje, avisoPrivado(guild, clave, a)] : [a.canal, a.mensaje, tarjetaCanal(guild, clave, a)];
  if (!chId) return;
  const ch = await interaction.client.channels.fetch(chId).catch(() => null);
  await ch?.messages.edit(msgId, { ...pago, ...sin }).catch((err) => log.warn("SAPD: no se pudo marcar la lectura en el otro mensaje:", err.message));
}

// ── Formatos ─────────────────────────────────────────────────

/** Texto en color (bloque ansi de Discord; el color se ve en PC y web) */
const ANSI = { gris: 30, rojo: 31, verde: 32, amarillo: 33, azul: 34, rosa: 35, cian: 36, blanco: 37 };
export const ansi = (...trozos) =>
  "```ansi\n" + trozos.map(([t, color, negrita]) => (color ? `\u001b[${negrita ? 1 : 0};${ANSI[color]}m${t}\u001b[0m` : t)).join("") + "\n```";

/**
 * «20/12», «20/12/2026» o «20-12-26» → ms (a mediodía, para que el día no cambie con la zona).
 * Sin año: este año, o el que viene si ya ha pasado. null si no es una fecha.
 */
export function leerFecha(texto) {
  const m = String(texto).trim().match(/^(\d{1,2})[/.-](\d{1,2})(?:[/.-](\d{2,4}))?$/);
  if (!m) return null;
  const [, dd, mm, aa] = m;
  const hoy = new Date();
  let y = aa ? (aa.length === 2 ? 2000 + Number(aa) : Number(aa)) : hoy.getFullYear();
  const t = (yy) => Date.UTC(yy, Number(mm) - 1, Number(dd), 11);
  let ms = t(y);
  const f = new Date(ms);
  if (f.getUTCMonth() !== Number(mm) - 1 || f.getUTCDate() !== Number(dd)) return null; // 31/02…
  if (!aa && ms < Date.now() - 86400000) ms = t(++y);
  return ms;
}

/** «lunes, 20 de diciembre de 2026 (dentro de 6 días)» con fechas de Discord */
export const fechaLarga = (ms) => `${discordTime(ms, "D")} (${discordTime(ms, "R")})`;

/** Respuesta efímera de «hecho» con enlace al mensaje */
export const hecho = (interaction, texto, msg) =>
  interaction.reply({
    embeds: [bien(interaction.guildId, `${texto}${msg && msg.channelId !== interaction.channelId ? `\n→ ${msg.url}` : ""}`)],
    flags: MessageFlags.Ephemeral,
  });

/** Autocompletar de escalas o divisiones */
export function autocompletar(interaction, lista) {
  const q = norm(interaction.options.getFocused() ?? "");
  return interaction.respond(
    lista
      .filter((x) => !q || norm(x.nombre).includes(q))
      .slice(0, 25)
      .map((x) => ({ name: x.nombre, value: x.id })),
  );
}

/** Rangos de una escala (desde → hasta, ambos incluidos) */
export function rangosDeEscala(guildId, escala) {
  const rangos = cfg(guildId)?.rangos ?? [];
  const a = indiceRango(guildId, escala.desde);
  const b = indiceRango(guildId, escala.hasta);
  return a < 0 || b < 0 ? [] : rangos.slice(a, b + 1);
}

/** Escala a la que pertenece un rango */
export function escalaDeRango(guildId, indice) {
  return (cfg(guildId)?.escalas ?? []).find((e) => {
    const a = indiceRango(guildId, e.desde);
    const b = indiceRango(guildId, e.hasta);
    return indice >= a && indice <= b;
  });
}

// ── Formularios (modales) ────────────────────────────────────

/** Campo de texto de un modal */
export const entrada = (id, label, { largo = false, max = 1000, valor, requerido = true, placeholder } = {}) => {
  const t = new TextInputBuilder()
    .setCustomId(id)
    .setLabel(label.slice(0, 45))
    .setStyle(largo ? TextInputStyle.Paragraph : TextInputStyle.Short)
    .setMaxLength(max)
    .setRequired(requerido);
  if (valor) t.setValue(String(valor).slice(0, max));
  if (placeholder) t.setPlaceholder(placeholder.slice(0, 100));
  return new ActionRowBuilder().addComponents(t);
};

export const modal = (customId, titulo, ...filas) => new ModalBuilder().setCustomId(customId).setTitle(titulo.slice(0, 45)).addComponents(filas);

// Los modales de cada comando se registran aquí: sapd:<accion>:... → función
const modales = {};
export const registrarModal = (accion, fn) => {
  modales[accion] = fn;
};

export async function onModal(interaction, action, ...args) {
  const fn = modales[action];
  if (fn) return fn(interaction, ...args);
}

// Botones: sapd:leido:<guild>:<clave> (por privado) y los que registren los comandos
const botones = { leido: confirmarLectura };
export const registrarBoton = (accion, fn) => {
  botones[accion] = fn;
};

export async function onButton(interaction, action, ...args) {
  const fn = botones[action];
  if (fn) return fn(interaction, ...args);
}

export { v2Ephemeral };
