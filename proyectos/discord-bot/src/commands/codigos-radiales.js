// /códigos-radiales · la hoja de códigos de radio de la SAPD (los mismos que el F7 del script de
// policía), solo para quien lo usa. Lista en servidores.js → sapd.codigosRadiales.

import { SlashCommandBuilder } from "discord.js";
import { de } from "../config.js";
import { cfg, logo, sinPermiso } from "../features/sapd.js";
import { box, etiqueta, h1, v2Ephemeral, withThumb } from "../lib/ui.js";

export default {
  soloExtra: true,
  data: new SlashCommandBuilder().setName("códigos-radiales").setDescription("Hoja de códigos de radio de la SAPD"),

  async execute(interaction) {
    if (await sinPermiso(interaction, "radio")) return;
    const grupos = cfg(interaction.guildId).codigosRadiales ?? [];
    const cabecera = [etiqueta("SAPD", "Radio"), h1("Códigos radiales"), "-# Úsalos tal cual por radio: cortos y claros."];
    const url = logo(interaction.guild);
    return interaction.reply(
      v2Ephemeral(
        box(
          [
            url ? withThumb(url, ...cabecera) : cabecera,
            ...grupos.flatMap(([titulo, codigos]) => [
              "===",
              [`**${titulo.toLocaleUpperCase("es-ES")}**`, ...codigos.map(([c, t]) => `\`${c}\`  ·  ${t}`)].join("\n"),
            ]),
          ],
          de(interaction.guildId).tema.color,
        ),
      ),
    );
  },
};
