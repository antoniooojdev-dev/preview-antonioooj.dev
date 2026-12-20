// /comunicado tipo destino titulo texto [mencionar] · comunicado oficial en nombre de una división,
// de Asuntos internos (IAA) o de una escala, todo con las casillas del comando (sin formulario).
// La 1.ª casilla (tipo) decide qué sale en la 2.ª (destino, autocompletar): las divisiones, las escalas
// o solo Asuntos internos. Discord no deja ocultar casillas según otra: por eso cambia la lista, no la casilla.
// Sale en el canal de comunicados con el color de esa escala o división.
// Escala: desde Teniente I (permisos.comunicadoEscala). División/IAA: sus miembros o permisos.comunicadoDivision.

import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { autocompletar, cabeceraSapd, canal, cfg, colorDe, datos, enDivision, falla, hecho, logo, puede, rangosDeEscala, rolDe, sinPermiso } from "../features/sapd.js";
import { discordTime } from "../lib/duration.js";
import { save } from "../lib/store.js";
import { box, etiqueta, v2 } from "../lib/ui.js";

const no = (interaction, texto) => interaction.reply({ embeds: [falla(interaction.guildId, texto)], flags: MessageFlags.Ephemeral });

const IAA = "internal"; // id de Asuntos internos en sapd.divisiones
const TIPOS = { division: "División", iaa: "Asuntos internos", escala: "Escala" };

/** Lista de la casilla «destino» según el tipo */
function lista(guildId, tipo) {
  const c = cfg(guildId);
  if (tipo === "escala") return c?.escalas ?? [];
  if (tipo === "iaa") return (c?.divisiones ?? []).filter((d) => d.id === IAA);
  return c?.divisiones ?? [];
}

/** ¿Puede hablar en nombre de ese grupo? */
const puedeGrupo = (member, tipo, g) =>
  tipo === "escala" ? puede(member, "comunicadoEscala") : enDivision(member, g) || puede(member, "comunicadoDivision");

/** Roles a los que avisa: los de los rangos de la escala (y el de la escala, si existe) o el de la división */
function rolesDe(guild, tipo, g) {
  const nombres = tipo === "escala" ? [g.nombre, ...rangosDeEscala(guild.id, g)] : [g.nombre];
  return [...new Set(nombres.map((n) => rolDe(guild, n)?.id).filter(Boolean))];
}

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("comunicado")
    .setDescription("Publicar un comunicado de una división, de Asuntos internos o de una escala")
    .addStringOption((o) =>
      o
        .setName("tipo")
        .setDescription("Quién publica el comunicado")
        .setRequired(true)
        .addChoices({ name: "División", value: "division" }, { name: "Asuntos internos (IAA)", value: "iaa" }, { name: "Escala", value: "escala" }),
    )
    .addStringOption((o) => o.setName("destino").setDescription("División o escala (según el tipo)").setRequired(true).setAutocomplete(true))
    .addStringOption((o) => o.setName("titulo").setDescription("Título del comunicado").setRequired(true).setMaxLength(100))
    .addStringOption((o) => o.setName("texto").setDescription("Texto (escribe \\n para saltar de línea)").setRequired(true).setMaxLength(4000))
    .addBooleanOption((o) => o.setName("mencionar").setDescription("Avisar a sus roles (por defecto, no)")),

  async autocomplete(interaction) {
    const tipo = interaction.options.getString("tipo");
    if (!tipo) return interaction.respond([{ name: "Elige primero el tipo (1.ª casilla)", value: "_" }]);
    return autocompletar(interaction, lista(interaction.guildId, tipo));
  },

  async execute(interaction) {
    if (await sinPermiso(interaction, "comunicado")) return;
    const tipo = interaction.options.getString("tipo", true);
    const id = tipo === "iaa" ? IAA : interaction.options.getString("destino", true);
    const g = lista(interaction.guildId, tipo).find((x) => x.id === id);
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
            cabeceraSapd(logo(interaction.guild), etiqueta("SAPD · Comunicado", TIPOS[tipo], discordTime(Date.now(), "f")), titulo, `Desde la **${g.nombre}**`),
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
