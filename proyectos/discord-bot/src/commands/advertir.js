import { EmbedBuilder, MessageFlags, PermissionFlagsBits, SlashCommandBuilder } from "discord.js";
import config, { de } from "../config.js";
import { guildBucket, save } from "../lib/store.js";
import { fail } from "../lib/embeds.js";
import { sendLog } from "../lib/logger.js";
import { extra } from "../servidores.js";
import { box, etiqueta, h1, linkBtn, row, v2 } from "../lib/ui.js";

/** Aviso por privado al advertido en un servidor extra, con su diseño */
function avisoExtra(interaction, { reason, count, sanction }) {
  const g = de(interaction.guildId);
  const panel = g.channels.abrir_ticket;
  return v2(
    box([
      etiqueta(g.nombre ?? interaction.guild.name, "Moderación"),
      h1("Advertencia"),
      "Has recibido una **advertencia** del equipo del servidor.",
      "===",
      [
        ["📝", "Motivo", reason],
        ["🔢", "Total", `${count} advertencia${count === 1 ? "" : "s"}`],
        ["🛡️", "Moderador", `<@${interaction.user.id}>`],
        ...(sanction ? [["⚖️", "Sanción automática", sanction]] : []),
      ]
        .map(([emoji, t, v], i) => `**\`${String(i + 1).padStart(2, "0")}\`  ${emoji} ${t.toLocaleUpperCase("es-ES")}**\n${v}`)
        .join("\n\n"),
      "===",
      `-# Si crees que es un error, se puede apelar con un ticket${panel ? ` en <#${panel}>` : ""}.`,
    ], g.tema.color),
    panel ? row(linkBtn("Apelar", `https://discord.com/channels/${interaction.guildId}/${panel}`, "⚖️")) : [],
  );
}

export default {
  data: new SlashCommandBuilder()
    .setName("advertir")
    .setDescription("Advierte a un usuario (con sanciones automáticas por acumulación)")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption((o) => o.setName("usuario").setDescription("Usuario a advertir").setRequired(true))
    .addStringOption((o) => o.setName("motivo").setDescription("Motivo").setRequired(true).setMaxLength(300)),

  async execute(interaction) {
    const target = interaction.options.getMember("usuario");
    const reason = interaction.options.getString("motivo");
    const failReply = (text) => interaction.reply({ embeds: [fail(text)], flags: MessageFlags.Ephemeral });

    if (!target) return failReply("Ese usuario no está en el servidor.");
    if (target.user.bot) return failReply("No se puede advertir a un bot.");
    const aMiMismo = target.id === interaction.user.id;
    // pruebas: un servidor extra puede permitir advertirse a uno mismo (servidores.js → pruebas.autoAdvertir)
    const autoPermitido = aMiMismo && !!extra(interaction.guildId)?.pruebas?.autoAdvertir;
    if (aMiMismo && !autoPermitido) return failReply("No puedes advertirte a ti mismo.");
    if (!aMiMismo && target.roles.highest.position >= interaction.member.roles.highest.position && interaction.guild.ownerId !== interaction.user.id) {
      return failReply("No puedes advertir a alguien con un rol igual o superior al tuyo.");
    }

    const bucket = guildBucket("warns", interaction.guildId);
    bucket[target.id] ??= [];
    bucket[target.id].push({ reason, by: interaction.user.id, at: Date.now() });
    save();
    const count = bucket[target.id].length;

    // sanción escalonada
    const { timeoutAt, timeoutMinutes, kickAt } = config.warns;
    let sanction = null;
    if (autoPermitido) {
      // prueba sobre uno mismo: sin aislamiento ni expulsión
    } else if (count >= kickAt && target.kickable) {
      const dm = extra(interaction.guildId)
        ? avisoExtra(interaction, { reason, count, sanction: "👢 Expulsión del servidor" })
        : `Has sido expulsado de **${interaction.guild.name}** por acumular ${count} advertencias.`;
      await target.send(typeof dm === "string" ? dm : { ...dm, allowedMentions: { parse: [] } }).catch(() => {});
      await target.kick(`Acumula ${count} advertencias`);
      sanction = "👢 Expulsado del servidor";
    } else if (count >= timeoutAt && target.moderatable) {
      await target.timeout(timeoutMinutes * 60_000, `Acumula ${count} advertencias`);
      sanction = `🔇 Aislado ${timeoutMinutes} min`;
    }

    if (!sanction || !sanction.startsWith("👢")) {
      const dm = extra(interaction.guildId)
        ? { ...avisoExtra(interaction, { reason, count, sanction }), allowedMentions: { parse: [] } }
        : `⚠️ Has recibido una advertencia en **${interaction.guild.name}**.\n**Motivo:** ${reason}\n**Total:** ${count}`;
      await target.send(dm).catch(() => {});
    }

    const embed = new EmbedBuilder()
      .setColor(config.colors.warning)
      .setTitle("⚠️ ADVERTENCIA")
      .addFields(
        { name: "USUARIO", value: target.toString(), inline: true },
        { name: "TOTAL", value: `**${count}**`, inline: true },
        { name: "MOTIVO", value: `**${reason}**` },
      );
    if (sanction) embed.addFields({ name: "SANCIÓN AUTOMÁTICA", value: `__${sanction}__` });

    await interaction.reply({ embeds: [embed], flags: MessageFlags.Ephemeral });
    await sendLog(interaction.guild, {
      title: "⚠️ Advertencia",
      color: config.colors.warning,
      fields: [
        { name: "Usuario", value: `${target} (${target.id})`, inline: true },
        { name: "Moderador", value: interaction.user.toString(), inline: true },
        { name: "Motivo", value: reason },
        ...(sanction ? [{ name: "Sanción", value: sanction }] : []),
      ],
    }, [], "modLogs");
  },
};
