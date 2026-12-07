import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { create } from "../features/polls.js";
import { parseDuration } from "../lib/duration.js";
import { fail } from "../lib/embeds.js";
import { enIngles, t } from "../lib/idioma-cmd.js";

export default {
  data: enIngles(
    new SlashCommandBuilder()
      .setName("encuesta")
      .setDescription("Crea una encuesta con botones que se cierra sola")
      .addStringOption((o) => enIngles(o.setName("pregunta").setDescription("¿Qué quieres preguntar?").setRequired(true).setMaxLength(200), "question", "What do you want to ask?"))
      .addStringOption((o) =>
        enIngles(o.setName("opciones").setDescription("Opciones separadas por | (ej: Pizza | Sushi | Tacos)").setRequired(true), "options", "Options separated by | (e.g. Pizza | Sushi | Tacos)"),
      )
      .addStringOption((o) => enIngles(o.setName("duracion").setDescription("Ej: 30m, 2h, 1d (por defecto 1d)"), "duration", "E.g. 30m, 2h, 1d (1d by default)")),
    "poll",
    "Creates a poll with buttons that closes by itself",
  ),

  async execute(interaction) {
    const question = interaction.options.getString("pregunta");
    const options = interaction.options
      .getString("opciones")
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);
    const duration = parseDuration(interaction.options.getString("duracion") ?? "1d");

    const tr = t(interaction);
    const error =
      options.length < 2 ? tr("Necesito al menos 2 opciones separadas por `|`.", "I need at least 2 options separated by `|`.")
      : options.length > 10 ? tr("Máximo 10 opciones.", "10 options at most.")
      : options.some((o) => o.length > 80) ? tr("Cada opción puede tener como mucho 80 caracteres.", "Each option can be 80 characters at most.")
      : !duration ? tr("Duración no válida. Usa por ejemplo `30m`, `2h` o `1d`.", "Invalid duration. Use e.g. `30m`, `2h` or `1d`.")
      : duration > 30 * 86_400_000 ? tr("La duración máxima es de 30 días.", "The maximum duration is 30 days.")
      : null;

    if (error) return interaction.reply({ embeds: [fail(error)], flags: MessageFlags.Ephemeral });
    await create(interaction, question, options, duration);
  },
};
