// /comunicados escala|division · comunicado oficial en nombre de una escala o de una división.
// Se elige cuál (autocompletar con las de servidores.js → sapd), se escribe en un formulario
// (título + texto) y sale en el canal de comunicados; con «mencionar» avisa a sus roles.
// Escala: desde Teniente I (permisos.comunicadoEscala). División: sus miembros o los mandos.

import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { de } from "../config.js";
import {
  autocompletar, canal, cfg, colorDe, datos, enDivision, entrada, hecho, logo, modal, puede, rangosDeEscala, registrarModal, rolDe, sinPermiso,
} from "../features/sapd.js";
import { discordTime } from "../lib/duration.js";
import { fail } from "../lib/embeds.js";
import { save } from "../lib/store.js";
import { box, etiqueta, h1, v2, withThumb } from "../lib/ui.js";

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

registrarModal("comunicado", async (interaction, tipo, id, mencionar) => {
  const g = grupo(interaction.guildId, tipo, id);
  if (!g) return no(interaction, "Esa escala o división ya no existe.");
  if (!puedeGrupo(interaction.member, tipo, g)) return no(interaction, `No puedes publicar en nombre de **${g.nombre}**.`);
  const titulo = interaction.fields.getTextInputValue("titulo").trim();
  const texto = interaction.fields.getTextInputValue("texto").trim();
  const roles = mencionar === "1" ? rolesDe(interaction.guild, tipo, g) : [];

  const cabecera = [etiqueta("SAPD · Comunicado", tipo === "escala" ? "Escala" : "División"), h1(titulo), `-# Desde la **${g.nombre}**`];
  const url = logo(interaction.guild);
  const ch = canal(interaction, "comunicados");
  const msg = await ch.send({
    ...v2(
      box(
        [url ? withThumb(url, ...cabecera) : cabecera, "===", texto, "---", `-# Firmado por <@${interaction.user.id}> · ${discordTime(Date.now(), "f")}`],
        g.color ?? colorDe(interaction.guildId, "comunicado"),
      ),
    ),
    allowedMentions: { parse: [] },
  });
  // los componentes v2 no llevan `content`: el aviso a los roles va en un mensaje aparte, debajo
  if (roles.length) await ch.send({ content: roles.map((r) => `<@&${r}>`).join(" "), allowedMentions: { roles } });

  datos(interaction.guildId).comunicados.push({ tipo, grupo: id, titulo, por: interaction.user.id, at: Date.now(), msg: msg.url });
  save();
  return hecho(interaction, `Comunicado publicado en nombre de **${g.nombre}**.`, msg);
});

const opcionGrupo = (s, nombre, desc) =>
  s
    .addStringOption((o) => o.setName(nombre).setDescription(desc).setRequired(true).setAutocomplete(true))
    .addBooleanOption((o) => o.setName("mencionar").setDescription("Avisar a sus roles (por defecto, no)"));

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("comunicados")
    .setDescription("Publicar un comunicado de una escala o de una división")
    .addSubcommand((s) => opcionGrupo(s.setName("escala").setDescription("Comunicado desde una escala"), "escala", "Escala que lo publica"))
    .addSubcommand((s) => opcionGrupo(s.setName("division").setDescription("Comunicado desde una división"), "division", "División que lo publica")),

  async autocomplete(interaction) {
    const sub = interaction.options.getSubcommand();
    const c = cfg(interaction.guildId);
    return autocompletar(interaction, (sub === "escala" ? c?.escalas : c?.divisiones) ?? []);
  },

  async execute(interaction) {
    if (await sinPermiso(interaction, "comunicado")) return;
    const tipo = interaction.options.getSubcommand();
    const id = interaction.options.getString(tipo, true);
    const g = grupo(interaction.guildId, tipo, id);
    if (!g) return no(interaction, `Elige una ${tipo === "escala" ? "escala" : "división"} de la lista.`);
    if (!puedeGrupo(interaction.member, tipo, g)) {
      return no(
        interaction,
        tipo === "escala"
          ? "Los comunicados de una escala son para **Teniente I** o superior."
          : `Solo los miembros de **${g.nombre}** (o los mandos) publican en su nombre.`,
      );
    }
    const mencionar = interaction.options.getBoolean("mencionar") ? "1" : "0";
    return interaction.showModal(
      modal(
        `sapd:comunicado:${tipo}:${id}:${mencionar}`,
        `Comunicado · ${g.nombre}`,
        entrada("titulo", "Título", { max: 100 }),
        entrada("texto", "Comunicado", { largo: true, max: 3500 }),
      ),
    );
  },
};
