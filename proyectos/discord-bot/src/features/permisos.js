// /permisos: en cada servidor, qué roles pueden usar cada comando del bot (y cada tipo de /comunicado).
// Guardado en db.permisos[guildId][clave] = [roleId…]. Clave = nombre del comando o «<comando>.<tipo>» (SUBTIPOS).
// Si una clave tiene roles, MANDA: solo esos roles (o quien tenga Administrador) pueden usarla, aunque
// las reglas del bot (rangos de sapd.permisos) digan otra cosa. Sin roles = reglas de siempre.
// Solo lo gestionan los que tienen el permiso de Administrador.

import { ButtonStyle, MessageFlags, PermissionFlagsBits, RoleSelectMenuBuilder, StringSelectMenuBuilder } from "discord.js";
import { db, save } from "../lib/store.js";
import { extra } from "../servidores.js";
import { box, btn, etiqueta, h1, row, v2 } from "../lib/ui.js";

// comandos con tipos que se pueden dar a roles por separado (clave «<comando>.<tipo>»)
const SUBTIPOS = {
  comunicado: { division: "División", iaa: "Asuntos internos (IAA)", escala: "Escala" },
  "citación": { normal: "Normal", iaa: "Asuntos internos (IAA)" },
};

/** Roles guardados de una clave (null si no tiene) */
const rolesDe = (guildId, clave) => {
  const r = db.permisos?.[guildId]?.[clave];
  return r?.length ? r : null;
};

const esAdmin = (member) => member.permissions.has(PermissionFlagsBits.Administrator);

/** null = sin configurar (reglas del bot) · true/false = puede o no por sus roles */
export function comprobar(member, clave) {
  const roles = rolesDe(member.guild.id, clave);
  if (!roles) return null;
  return esAdmin(member) || roles.some((r) => member.roles.cache.has(r));
}

/** Lo que se puede configurar en ese servidor: sus comandos (menos /permisos) y los tipos de /comunicado */
function claves(guildId) {
  const cmds = (extra(guildId)?.comandos ?? []).filter((c) => c !== "permisos");
  const lista = [];
  for (const c of cmds) {
    lista.push({ clave: c, nombre: `/${c}` });
    for (const [t, n] of Object.entries(SUBTIPOS[c] ?? {})) lista.push({ clave: `${c}.${t}`, nombre: `/${c} · ${n}` });
  }
  return lista;
}

const quien = (guildId, clave) => {
  const r = rolesDe(guildId, clave);
  return r ? r.map((id) => `<@&${id}>`).join(" ") : "-# Reglas del bot (sin roles fijados)";
};

/** Vista general: cada comando con sus roles y un menú para elegir cuál cambiar */
function panel(guild, aviso) {
  const lista = claves(guild.id);
  return v2(
    box([
      etiqueta("Permisos", guild.name),
      h1("Permisos de los comandos"),
      "Elige un comando para decidir qué roles pueden usarlo. Si fijas roles, **solo ellos** (y quien tenga Administrador) podrán usarlo; si no, se aplican las reglas del bot (rangos).",
      "---",
      lista.map((x, i) => `**\`${String(i + 1).padStart(2, "0")}\`  ${x.nombre}**\n${quien(guild.id, x.clave)}`).join("\n"),
      aviso && "---",
      aviso && `-# ${aviso}`,
    ]),
    row(
      new StringSelectMenuBuilder()
        .setCustomId("permisos:elegir")
        .setPlaceholder("Elegir un comando…")
        .addOptions(lista.slice(0, 25).map((x) => ({ value: x.clave, label: x.nombre, description: rolesDe(guild.id, x.clave) ? `${rolesDe(guild.id, x.clave).length} rol(es)` : "Reglas del bot" }))),
    ),
  );
}

/** Vista de un comando: menú de roles (varios), volver a las reglas del bot y atrás */
function vista(guild, clave) {
  const x = claves(guild.id).find((c) => c.clave === clave);
  const roles = rolesDe(guild.id, clave) ?? [];
  const menu = new RoleSelectMenuBuilder().setCustomId(`permisos:roles:${clave}`).setPlaceholder("Roles que pueden usarlo…").setMinValues(0).setMaxValues(25);
  if (roles.length) menu.setDefaultRoles(...roles);
  return v2(
    box([
      etiqueta("Permisos", guild.name),
      h1(x?.nombre ?? clave),
      `**Pueden usarlo:** ${quien(guild.id, clave)}`,
      "---",
      "-# Marca o desmarca roles en el menú: se guarda al momento. Vacío = reglas del bot.",
    ]),
    row(menu),
    row(
      btn("permisos:volver", "Volver", { style: ButtonStyle.Secondary }),
      btn(`permisos:quitar:${clave}`, "Usar las reglas del bot", { style: ButtonStyle.Danger, disabled: !roles.length }),
    ),
  );
}

const noAdmin = (interaction) =>
  interaction.reply({ content: "Solo quien tiene el permiso de **Administrador** puede gestionar los permisos.", flags: MessageFlags.Ephemeral });

/** /permisos */
export async function abrir(interaction) {
  if (!esAdmin(interaction.member)) return noAdmin(interaction);
  if (!claves(interaction.guildId).length) return interaction.reply({ content: "Este servidor no tiene comandos que configurar.", flags: MessageFlags.Ephemeral });
  return interaction.reply({ ...panel(interaction.guild), flags: MessageFlags.Ephemeral | MessageFlags.IsComponentsV2, allowedMentions: { parse: [] } });
}

const guardar = (guildId, clave, roles) => {
  db.permisos ??= {};
  const g = (db.permisos[guildId] ??= {});
  if (roles.length) g[clave] = roles;
  else delete g[clave];
  save();
};

const valida = (guildId, clave) => claves(guildId).some((c) => c.clave === clave);

export async function onSelect(interaction, action, clave) {
  if (!esAdmin(interaction.member)) return noAdmin(interaction);
  if (action === "elegir") return interaction.update({ ...vista(interaction.guild, interaction.values[0]), allowedMentions: { parse: [] } });
  if (action === "roles" && valida(interaction.guildId, clave)) {
    guardar(interaction.guildId, clave, interaction.values);
    return interaction.update({ ...vista(interaction.guild, clave), allowedMentions: { parse: [] } });
  }
}

export async function onButton(interaction, action, clave) {
  if (!esAdmin(interaction.member)) return noAdmin(interaction);
  if (action === "volver") return interaction.update({ ...panel(interaction.guild), allowedMentions: { parse: [] } });
  if (action === "quitar" && valida(interaction.guildId, clave)) {
    guardar(interaction.guildId, clave, []);
    return interaction.update({ ...vista(interaction.guild, clave), allowedMentions: { parse: [] } });
  }
}
