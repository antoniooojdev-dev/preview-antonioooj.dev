import { randomUUID } from "node:crypto";
import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { db, save } from "../lib/store.js";
import { discordTime, formatDuration, parseDuration } from "../lib/duration.js";
import { fail, info, ok } from "../lib/embeds.js";
import { enIngles, t } from "../lib/idioma-cmd.js";

const MAX_PER_USER = 10;

export default {
  data: enIngles(
    new SlashCommandBuilder()
      .setName("recordatorio")
      .setDescription("Te recuerdo algo por mensaje privado")
      .addSubcommand((s) =>
        enIngles(
          s
            .setName("crear")
            .setDescription("Nuevo recordatorio")
            .addStringOption((o) => enIngles(o.setName("en").setDescription("Dentro de cuánto: 10m, 2h, 1d…").setRequired(true), "in", "How long from now: 10m, 2h, 1d…"))
            .addStringOption((o) => enIngles(o.setName("texto").setDescription("¿Qué te recuerdo?").setRequired(true).setMaxLength(500), "text", "What should I remind you of?")),
          "create",
          "New reminder",
        ),
      )
      .addSubcommand((s) => enIngles(s.setName("lista").setDescription("Tus recordatorios pendientes"), "list", "Your pending reminders"))
      .addSubcommand((s) => enIngles(s.setName("borrar").setDescription("Borra todos tus recordatorios"), "clear", "Deletes all your reminders")),
    "reminder",
    "I'll remind you of something by DM",
  ),

  async execute(interaction) {
    const sub = interaction.options.getSubcommand();
    const userId = interaction.user.id;
    const mine = db.reminders.filter((r) => r.userId === userId).sort((a, b) => a.at - b.at);
    const tr = t(interaction);
    const reply = (embed) => interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });

    if (sub === "lista") {
      if (!mine.length) return reply(info(tr("**Ninguno pendiente** por ahora.", "**None pending** for now."), tr("Tus recordatorios", "Your reminders")));
      return reply(info(mine.map((r, i) => `**\`${String(i + 1).padStart(2, "0")}\`**  **${r.text}**\n-# ${discordTime(r.at)}`).join("\n"), tr("Tus recordatorios", "Your reminders")));
    }

    if (sub === "borrar") {
      db.reminders = db.reminders.filter((r) => r.userId !== userId);
      save();
      return reply(ok(tr(`Borrados ${mine.length} recordatorios.`, `Deleted ${mine.length} reminders.`)));
    }

    const ms = parseDuration(interaction.options.getString("en"));
    if (!ms || ms > 365 * 86_400_000) return reply(fail(tr("Tiempo no válido. Ej: `10m`, `2h30m`, `3d`.", "Invalid time. E.g. `10m`, `2h30m`, `3d`.")));
    if (mine.length >= MAX_PER_USER) return reply(fail(tr(`Máximo ${MAX_PER_USER} recordatorios a la vez.`, `${MAX_PER_USER} reminders at most at a time.`)));

    const at = Date.now() + ms;
    db.reminders.push({
      id: randomUUID(),
      userId,
      channelId: interaction.channelId,
      text: interaction.options.getString("texto"),
      at,
    });
    save();
    return reply(ok(tr(`Llegará por privado en **${formatDuration(ms)}**.`, `It will reach your DMs in **${formatDuration(ms)}**.`), tr("Recordatorio guardado", "Reminder saved"), discordTime(at, "f")));
  },
};
