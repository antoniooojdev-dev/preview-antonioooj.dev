// /creditos · quién ha hecho el bot: tarjeta con la web personal y el servidor de Discord de AntonioooJ.
// Solo para servidores extra (en el de AJ ya está /redes). Solo lo ve quien lo usa.

import { SlashCommandBuilder } from "discord.js";
import { de } from "../config.js";
import { box, etiqueta, h1, linkBtn, row, v2Ephemeral, withThumb } from "../lib/ui.js";
import { DISCORD_INVITE, LOGO, SITE } from "../servidor/plan.js";

export default {
  soloExtra: true,
  data: new SlashCommandBuilder().setName("creditos").setDescription("Quién ha hecho este bot: su web y su servidor de Discord"),

  async execute(interaction) {
    const g = de(interaction.guildId);
    await interaction.reply(
      v2Ephemeral(
        box([
          withThumb(
            LOGO,
            etiqueta(g.nombre ?? interaction.guild.name, "Créditos"),
            h1("Desarrollado por AntonioooJ"),
            "Este bot está hecho a medida por **AntonioooJ**: tickets, verificación, transcripciones y todo lo que ves en el servidor.",
          ),
          "===",
          [
            "**`01`  🤖 BOTS DE DISCORD**",
            "Bots a medida para comunidades: tickets con formularios, verificación, paneles, moderación y más.",
            "",
            "**`02`  🌐 WEB PERSONAL**",
            `Webs, apps y scripts de FiveM, con proyectos y presupuestos en **${SITE.replace(/^https?:\/\//, "")}**.`,
            "",
            "**`03`  💬 SERVIDOR DE DISCORD**",
            "Novedades, proyectos y soporte directo en su comunidad.",
          ].join("\n"),
          "===",
          "-# ¿Quieres uno así para tu servidor? Pídelo desde la web o el Discord.",
        ], g.tema.color),
        row(linkBtn("Web personal", SITE, "🌐"), linkBtn("Servidor de Discord", DISCORD_INVITE, "💬")),
      ),
    );
  },
};
