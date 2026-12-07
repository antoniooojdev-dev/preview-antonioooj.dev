import { EmbedBuilder, MessageFlags, PermissionsBitField, SlashCommandBuilder } from "discord.js";
import config, { de } from "../config.js";
import { extra, tieneComando } from "../servidores.js";
import { box, etiqueta, h1, v2Ephemeral } from "../lib/ui.js";
import { enIngles, esIngles } from "../lib/idioma-cmd.js";

/** ¿Puede este miembro usar el comando? (permisos por defecto del comando) */
const puede = (interaction, data) => {
  const perms = data.default_member_permissions;
  return !perms || interaction.memberPermissions?.has(new PermissionsBitField(BigInt(perms)));
};

export default {
  data: enIngles(new SlashCommandBuilder().setName("ayuda").setDescription("Lista de comandos disponibles"), "help", "List of available commands"),

  async execute(interaction) {
    const todos = [...interaction.client.commands.values()];

    // servidores extra: solo sus comandos, con su diseño
    if (extra(interaction.guildId)) {
      const g = de(interaction.guildId);
      // solo los de usuarios: ni los que piden permisos de moderación ni los de staff (soloStaff)
      const visibles = todos.filter(
        ({ data, soloStaff }) => tieneComando(interaction.guildId, data.name) && !soloStaff && !data.default_member_permissions,
      );
      return interaction.reply(
        v2Ephemeral(
          box([
            etiqueta(g.nombre),
            h1("Comandos"),
            "===",
            visibles
              .map(({ data }, i) => `**\`${String(i + 1).padStart(2, "0")}\`  /${data.name.toLocaleUpperCase("es-ES")}**\n${data.description}`)
              .join("\n\n"),
            "===",
            g.channels.abrir_ticket && `-# Para cualquier gestión con el equipo: <#${g.channels.abrir_ticket}>`,
          ], g.tema.color),
        ),
      );
    }

    // solo muestra los comandos que el usuario puede usar
    const visible = todos.filter(({ data, soloExtra, soloStaff }) => !soloExtra && !soloStaff && puede(interaction, data));

    const en = esIngles(interaction);
    const nombre = (d) => (en && d.name_localizations?.["en-US"]) || d.name;
    const desc = (d) => (en && d.description_localizations?.["en-US"]) || d.description;
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle(en ? "📖 COMMANDS" : "📖 COMANDOS")
      .setDescription(visible.map(({ data }) => `**\`/${nombre(data)}\`** — ${desc(data)}`).join("\n"))
      .setFooter({
        text: en
          ? "Also: tickets, self-roles, automod, levels, social feeds and scheduled messages."
          : "Además: tickets, auto-roles, automod, niveles, avisos de redes y mensajes programados.",
      });

    await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
  },
};
