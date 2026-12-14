// /comunicados escala|division · comunicado oficial en nombre de una escala o de una división, todo
// con las casillas del comando (sin formulario): cuál (autocompletar), título, texto (\n = salto de
// línea) y si avisa a sus roles. Sale en el canal de comunicados con el color de esa escala o división.
// Escala: desde Teniente I (permisos.comunicadoEscala). División: sus miembros o permisos.comunicadoDivision.

import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { autocompletar, cabeceraSapd, canal, cfg, colorDe, datos, enDivision, hecho, logo, puede, rangosDeEscala, rolDe, sinPermiso } from "../features/sapd.js";
import { discordTime } from "../lib/duration.js";
import { fail } from "../lib/embeds.js";
import { save } from "../lib/store.js";
import { box, etiqueta, v2 } from "../lib/ui.js";

const no = (interaction, texto) => interaction.reply({ embeds: [fail(texto)], flags: MessageFlags.Ephemeral });

/** Escala o división elegida */
const grupo = (guildId, tipo, id) => (tipo === "escala" ? cfg(guildId)?.escalas : cfg(guildId)?.divisiones)?.find((x) => x.id === id);

/** ¿Puede hablar en nombre de ese grupo? */
const puedeGrupo = (member, tipo, g) =>
  tipo === "escala" ? puede(member, "comunicadoEscala") : enDivision(member, g) || puede(member, "comunicadoDivision");

/** Roles a los que avisa: los de los rangos de la escala (y el de la escala, si existe) o el de la división */
function rolesDe(guild, tipo, g) {
  const nombres = tipo === "escala" ? [g.nombre, ...rangosDeEscala(guild.id, g)] : [g.nombre];
  return [...new Set(nombres.map((n) => rolDe(guild, n)?.id).filter(Boolean))];
}

const opciones = (s, nombre, desc) =>
  s
    .addStringOption((o) => o.setName(nombre).setDescription(desc).setRequired(true).setAutocomplete(true))
    .addStringOption((o) => o.setName("titulo").setDescription("Título del comunicado").setRequired(true).setMaxLength(100))
    .addStringOption((o) => o.setName("texto").setDescription("Texto (escribe \\n para saltar de línea)").setRequired(true).setMaxLength(4000))
    .addBooleanOption((o) => o.setName("mencionar").setDescription("Avisar a sus roles (por defecto, no)"));

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("comunicados")
    .setDescription("Publicar un comunicado de una escala o de una división")
    .addSubcommand((s) => opciones(s.setName("escala").setDescription("Comunicado desde una escala"), "escala", "Escala que lo publica"))
    .addSubcommand((s) => opciones(s.setName("division").setDescription("Comunicado desde una división"), "division", "División que lo publica")),

  async autocomplete(interaction) {
    const sub = interaction.options.getSubcommand();
    const c = cfg(interaction.guildId);
    return autocompletar(interaction, (sub === "escala" ? c?.escalas : c?.divisiones) ?? []);
  },

  async execute(interaction) {
    if (await sinPermiso(interaction, "comunicado")) return;
    const tipo = interaction.options.getSubcommand();
    const g = grupo(interaction.guildId, tipo, interaction.options.getString(tipo, true));
    if (!g) return no(interaction, `Elige una ${tipo === "escala" ? "escala" : "división"} de la lista.`);
    if (!puedeGrupo(interaction.member, tipo, g)) {
      return no(
        interaction,
        tipo === "escala"
          ? "Los comunicados de una escala son para **Teniente I** o superior."
          : `Solo los miembros de **${g.nombre}** (o los mandos) publican en su nombre.`,
      );
    }
    const titulo = interaction.options.getString("titulo", true).trim();
    const texto = interaction.options.getString("texto", true).trim().replace(/\\n/g, "\n");
    const roles = interaction.options.getBoolean("mencionar") ? rolesDe(interaction.guild, tipo, g) : [];

    const ch = canal(interaction, "comunicados");
    const msg = await ch.send({
      ...v2(
        box(
          [
            cabeceraSapd(logo(interaction.guild), etiqueta("SAPD · Comunicado", tipo === "escala" ? "Escala" : "División", discordTime(Date.now(), "f")), titulo, `Desde la **${g.nombre}**`),
            "===",
            texto,
            "---",
            `-# Firmado por <@${interaction.user.id}>`,
          ],
          g.color ?? colorDe(interaction.guildId, "comunicado"),
        ),
      ),
      allowedMentions: { parse: [] },
    });
    // los componentes v2 no llevan `content`: el aviso a los roles va en un mensaje aparte, debajo
    if (roles.length) await ch.send({ content: roles.map((r) => `<@&${r}>`).join(" "), allowedMentions: { roles } });

    datos(interaction.guildId).comunicados.push({ tipo, grupo: g.id, titulo, por: interaction.user.id, at: Date.now(), msg: msg.url });
    save();
    return hecho(interaction, `Comunicado publicado en nombre de **${g.nombre}**.`, msg);
  },
};
