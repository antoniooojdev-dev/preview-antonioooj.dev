import { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder, MessageFlags, SlashCommandBuilder } from "discord.js";
import config from "../config.js";
import { LOGO, socials } from "../servidor/plan.js";
import { enIngles, esIngles } from "../lib/idioma-cmd.js";

export default {
  data: enIngles(new SlashCommandBuilder().setName("redes").setDescription("Enlaces a la web y las redes de antonioooj.dev"), "socials", "Links to the website and socials of antonioooj.dev"),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setAuthor({ name: "antonioooj.dev", iconURL: LOGO })
      .setTitle(esIngles(interaction) ? "🔗 SOCIALS" : "🔗 REDES")
      .setDescription(socials.links.map((l) => `${l.emoji} **[${l.label}](${l.url})**`).join("\n"));
    const row = new ActionRowBuilder().addComponents(
      socials.links.slice(0, 5).map((l) => new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel(l.label).setEmoji(l.emoji).setURL(l.url)),
    );
    await interaction.reply({ embeds: [embed], components: [row], flags: MessageFlags.Ephemeral });
  },
};
