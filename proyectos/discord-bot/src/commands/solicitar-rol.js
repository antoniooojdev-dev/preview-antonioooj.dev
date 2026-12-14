// /solicitar-rol · un miembro pide un rol (rango, escala, división, unidad o licencia) con un motivo.
// La solicitud sale en el canal de solicitudes (servidores.js → sapd.solicitarRol.canal) con
// Aceptar / Rechazar. La aceptan el equipo (supportTeam, Administrador) o la jefatura de ese rol
// (aprueban). Al aceptarla el bot le da el rol; en los dos casos le avisa por privado con
// «Confirmar lectura». Datos: db.sapd[guild].solicitudes.

import { ButtonStyle, MessageFlags, SlashCommandBuilder } from "discord.js";
import { avisarPrivado, bien, cfg, datos, E, esMando, falla, pad, registrarBoton, siguiente, tarjeta } from "../features/sapd.js";
import { save } from "../lib/store.js";
import { btn, row } from "../lib/ui.js";

const no = (interaction, texto) => interaction.reply({ embeds: [falla(interaction.guildId, texto)], flags: MessageFlags.Ephemeral });

/** Roles que se pueden pedir: [{ id, nombre, grupo, aprueban }] */
const pedibles = (guildId) =>
  (cfg(guildId)?.solicitarRol?.grupos ?? []).flatMap((g) => g.roles.map(([id, nombre, aprueban = []]) => ({ id, nombre, grupo: g.nombre, aprueban })));

const COLOR = { pendiente: 0x3b82f6, aceptada: 0x22c55e, rechazada: 0xef4444 };

/** Tarjeta de la solicitud (pendiente, aceptada o rechazada) */
function tarjetaSolicitud(guild, s) {
  const r = pedibles(guild.id).find((x) => x.id === s.rol);
  const titulo = s.estado === "aceptada" ? "Solicitud de rol aceptada" : s.estado === "rechazada" ? "Solicitud de rol rechazada" : "Nueva solicitud de rol";
  return {
    tipo: "Solicitud de rol",
    numero: s.numero,
    titulo,
    subtitulo: r?.grupo ? `${r.grupo}` : null,
    campos: [
      ["Solicitante", `<@${s.usuario}>`],
      ["Rol", `<@&${s.rol}>`],
      ["Motivo", s.motivo],
      !s.estado && r?.aprueban?.length && ["Pueden aceptarla", `El equipo y ${r.aprueban.map((id) => `<@&${id}>`).join(" ")}`],
      s.estado && [s.estado === "aceptada" ? "Aceptada por" : "Rechazada por", `<@${s.por}>`],
    ],
    at: s.at,
    color: COLOR[s.estado ?? "pendiente"],
  };
}

const botones = (guildId, numero) =>
  row(
    btn(`sapd:rol:${numero}:si`, "Aceptar", { emoji: E(guildId, "aceptado", "✅"), style: ButtonStyle.Success }),
    btn(`sapd:rol:${numero}:no`, "Rechazar", { emoji: E(guildId, "fallido", "❌"), style: ButtonStyle.Danger }),
  );

// botones sapd:rol:<numero>:<si|no>
registrarBoton("rol", async (interaction, numero, decision) => {
  const { guild } = interaction;
  const s = datos(guild.id).solicitudes?.[numero];
  if (!s) return no(interaction, "Esta solicitud ya no existe.");
  if (s.estado) return no(interaction, `Esta solicitud ya está ${s.estado}.`);
  const r = pedibles(guild.id).find((x) => x.id === s.rol);
  const puede = esMando(interaction.member) || r?.aprueban?.some((id) => interaction.member.roles.cache.has(id));
  if (!puede) return no(interaction, "Solo el equipo o la jefatura de ese rol pueden decidir esta solicitud.");
  if (s.usuario === interaction.user.id && !esMando(interaction.member)) return no(interaction, "No puedes aceptar tu propia solicitud.");

  const acepta = decision === "si";
  const usuario = await interaction.client.users.fetch(s.usuario).catch(() => null);
  if (acepta) {
    const rol = guild.roles.cache.get(s.rol);
    if (!rol) return no(interaction, "Ese rol ya no existe en el servidor.");
    if (!rol.editable) return no(interaction, `No puedo dar **${rol.name}**: el rol del bot tiene que estar por encima de él en la lista de roles.`);
    const miembro = await guild.members.fetch(s.usuario).catch(() => null);
    if (!miembro) return no(interaction, "El solicitante ya no está en el servidor.");
    await miembro.roles.add(rol, `/solicitar-rol #${pad(s.numero)} aceptada por ${interaction.user.tag}`);
  }
  Object.assign(s, { estado: acepta ? "aceptada" : "rechazada", por: interaction.user.id, decididaAt: Date.now() });
  save();

  const card = tarjetaSolicitud(guild, s);
  const lectura = usuario ? await avisarPrivado(guild, `rol-${s.numero}`, card, usuario, { canal: s.canal, mensaje: s.mensaje }) : null;
  return interaction.update({ ...tarjeta({ guild, ...card, lectura }), allowedMentions: { parse: [] } });
});

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("solicitar-rol")
    .setDescription("Pedir un rol (rango, escala, división, unidad o licencia)")
    .addStringOption((o) => o.setName("rol").setDescription("Rol que pides").setRequired(true).setAutocomplete(true))
    .addStringOption((o) => o.setName("motivo").setDescription("Por qué lo pides (ej.: aprobé el curso de HPD)").setRequired(true).setMaxLength(500)),

  async autocomplete(interaction) {
    const q = String(interaction.options.getFocused() ?? "").toLowerCase();
    return interaction.respond(
      pedibles(interaction.guildId)
        .filter((r) => !q || `${r.grupo} ${r.nombre}`.toLowerCase().includes(q))
        .slice(0, 25)
        .map((r) => ({ name: `${r.grupo} · ${r.nombre}`.slice(0, 100), value: r.id })),
    );
  },

  async execute(interaction) {
    const conf = cfg(interaction.guildId)?.solicitarRol;
    if (!conf) return no(interaction, "Este servidor no tiene configuradas las solicitudes de rol.");
    const rolId = interaction.options.getString("rol", true);
    const r = pedibles(interaction.guildId).find((x) => x.id === rolId);
    if (!r) return no(interaction, "Elige un rol de la lista.");
    if (interaction.member.roles.cache.has(rolId)) return no(interaction, `Ya tienes el rol <@&${rolId}>.`);
    const d = datos(interaction.guildId);
    d.solicitudes ??= {};
    const abierta = Object.values(d.solicitudes).find((s) => !s.estado && s.usuario === interaction.user.id && s.rol === rolId);
    if (abierta) return no(interaction, `Ya tienes una solicitud de <@&${rolId}> pendiente (**#${pad(abierta.numero)}**).`);

    const numero = siguiente(interaction.guildId, "solicitud");
    const s = { numero, usuario: interaction.user.id, rol: rolId, motivo: interaction.options.getString("motivo", true), at: Date.now(), estado: null };
    const ch = interaction.guild.channels.cache.get(conf.canal) ?? interaction.channel;
    const p = tarjeta({ guild: interaction.guild, ...tarjetaSolicitud(interaction.guild, s) });
    const msg = await ch.send({ ...p, components: [...p.components, botones(interaction.guildId, numero)], allowedMentions: { parse: [] } });
    Object.assign(s, { canal: msg.channelId, mensaje: msg.id });
    d.solicitudes[numero] = s;
    save();
    return interaction.reply({
      embeds: [bien(interaction.guildId, `Solicitud **#${pad(numero)}** de <@&${rolId}> enviada. Te avisaremos por privado cuando se decida.${msg.channelId !== interaction.channelId ? `\n→ ${msg.url}` : ""}`)],
      flags: MessageFlags.Ephemeral,
    });
  },
};
