// SAPD: comandos policiales de un servidor extra (src/servidores.js → `sapd`).
// Rangos, escalas y divisiones son roles de Discord: se buscan por su ID (sapd.roles) o, si no
// está, por su nombre (sin emojis, corchetes ni tildes: «【👮】Oficial I» vale para «Oficial I»).
// Permisos por rango (sapd.permisos = rango mínimo). Jefe/SubJefe/Owner/Admin (supportTeam) o quien
// tenga Administrador pueden con todo. Cada registro sale en su canal (sapd.canales) o, si no hay,
// en el canal donde se usa el comando. Los datos van en db.sapd[guildId].

import { MessageFlags, ModalBuilder, PermissionFlagsBits, TextInputBuilder, TextInputStyle, ActionRowBuilder } from "discord.js";
import { de } from "../config.js";
import { extra } from "../servidores.js";
import { db, save } from "../lib/store.js";
import { discordTime } from "../lib/duration.js";
import { fail, ok } from "../lib/embeds.js";
import { box, etiqueta, h1, v2, v2Ephemeral, withThumb } from "../lib/ui.js";

export const pad = (n) => String(n).padStart(4, "0");

/** Configuración SAPD del servidor (o null si no la tiene) */
export const cfg = (guildId) => extra(guildId)?.sapd ?? null;

/** Datos guardados del servidor */
export function datos(guildId) {
  db.sapd ??= {};
  return (db.sapd[guildId] ??= { n: {}, citaciones: [], sanciones: [], multas: [], ausencias: [], rangos: [], comunicados: [], codigos9: {} });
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
    await interaction.reply({ embeds: [fail("Este servidor no tiene configurado el sistema SAPD.")], flags: MessageFlags.Ephemeral });
    return true;
  }
  if (puede(interaction.member, clave)) return false;
  const regla = reglaTexto(interaction.guildId, clave);
  await interaction.reply({
    embeds: [fail(regla ? `Este comando es solo para ${regla}.` : "Este comando es solo para los mandos.")],
    flags: MessageFlags.Ephemeral,
  });
  return true;
}

// ── Mensajes ─────────────────────────────────────────────────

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
export function tarjeta({ guild, tipo, numero, titulo, subtitulo, campos, por, at = Date.now(), pie, color }) {
  const g = de(guild.id);
  const cabecera = [etiqueta("SAPD", numero ? `${tipo} **#${pad(numero)}**` : tipo), h1(titulo), subtitulo && `-# ${subtitulo}`];
  const url = logo(guild);
  return v2(
    box(
      [
        url ? withThumb(url, ...cabecera) : cabecera,
        "===",
        campos.filter(Boolean).map(([t, v], i) => campo(i + 1, t, v)).join("\n\n"),
        "---",
        `-# Por <@${por}> · ${discordTime(at, "f")}${pie ? `  ·  ${pie}` : ""}`,
      ],
      color ?? g.tema.color,
    ),
  );
}

/** Publica en el canal del registro mencionando solo a `usuarios`, y avisa por privado si se pide */
export async function publicar(interaction, clave, payload, { usuarios = [], dm = null } = {}) {
  const ch = canal(interaction, clave);
  const msg = await ch.send({ ...payload, allowedMentions: { users: usuarios } });
  if (dm) await dm.send({ ...payload, allowedMentions: { parse: [] } }).catch(() => {});
  return msg;
}

/** Respuesta efímera de «hecho» con enlace al mensaje */
export const hecho = (interaction, texto, msg) =>
  interaction.reply({
    embeds: [ok(`${texto}${msg && msg.channelId !== interaction.channelId ? `\n→ ${msg.url}` : ""}`)],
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

export { v2Ephemeral };
