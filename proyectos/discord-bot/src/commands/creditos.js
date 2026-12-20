// /creditos · quién ha desarrollado la aplicación: tarjeta con lo que hace AntonioooJ y un desplegable
// (features/enlaces.js) con su web y el Discord de la comunidad. Solo para servidores extra (en el de AJ
// ya está /redes). Solo lo ve quien lo usa (efímero).

import { SlashCommandBuilder } from "discord.js";
import { de } from "../config.js";
import { menuEnlaces } from "../features/enlaces.js";
import { box, etiqueta, h1, v2Ephemeral, withThumb } from "../lib/ui.js";
import { DISCORD_INVITE, LOGO, SITE, emojis } from "../servidor/plan.js";

export default {
  soloExtra: true,
  data: new SlashCommandBuilder().setName("creditos").setDescription("Quién ha desarrollado esta aplicación"),

  async execute(interaction) {
    const g = de(interaction.guildId);
    const web = SITE.replace(/^https?:\/\//, "");
    await interaction.reply(
      v2Ephemeral(
        box([
          withThumb(
            LOGO,
            etiqueta("Desarrollo de la aplicación"),
            h1("Desarrollado por AntonioooJ"),
            "Esta aplicación está desarrollada por **AntonioooJ**. Entre sus proyectos se encuentran las siguientes posibilidades:",
          ),
          "===",
          [
            `**\`01\`**  ${emojis.botsDiscord} **BOTS DE DISCORD**`,
            "-# Una aplicación para cada comunidad: tickets con formularios, verificación, paneles, registros y comandos a medida.",
            "",
            `**\`02\`**  ${emojis.paginasWeb} **PÁGINAS WEB**`,
            `-# Webs y aplicaciones a medida, con proyectos y presupuestos en **${web}**.`,
            "",
            `**\`03\`**  ${emojis.scriptsFivem} **SCRIPTS DE FIVEM**`,
            "-# Policía, bandas, inventario, viviendas y más, para ESX, QBCore y Qbox.",
          ].join("\n"),
          "===",
          "-# ¿Deseas incluir la aplicación en tu servidor? Accede al Discord de la comunidad mediante el desplegable de abajo y obtén más información.",
        ], g.tema.color),
        menuEnlaces("es", "Más información…", [
          { label: "Discord de la comunidad", url: DISCORD_INVITE, emoji: emojis.partnership, desc: "Información, novedades y soporte" },
          { label: "Web de AntonioooJ", url: SITE, emoji: emojis.paginasWeb, desc: web },
        ], { estilo: "creditos" }),
      ),
    );
  },
};
