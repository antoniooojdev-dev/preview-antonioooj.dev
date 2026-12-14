// /ausencia · un agente avisa de que estará ausente: fecha de inicio y de fin (dd/mm o dd/mm/aaaa)
// y motivo. Tarjeta en el canal de ausencias con las fechas de Discord.

import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { colorDe, datos, fechaLarga, hecho, leerFecha, pad, publicar, siguiente, sinPermiso, tarjeta } from "../features/sapd.js";
import { fail } from "../lib/embeds.js";
import { save } from "../lib/store.js";

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("ausencia")
    .setDescription("Avisar de una ausencia (inicio, fin y motivo)")
    .addStringOption((o) => o.setName("desde").setDescription("Día en que empieza (ej.: 20/12)").setRequired(true).setMaxLength(10))
    .addStringOption((o) => o.setName("hasta").setDescription("Día en que acaba (ej.: 27/12)").setRequired(true).setMaxLength(10))
    .addStringOption((o) => o.setName("motivo").setDescription("Motivo de la ausencia").setRequired(true).setMaxLength(500)),

  async execute(interaction) {
    if (await sinPermiso(interaction, "ausencia")) return;
    const desde = leerFecha(interaction.options.getString("desde", true));
    let hasta = leerFecha(interaction.options.getString("hasta", true));
    const motivo = interaction.options.getString("motivo", true);
    const no = (t) => interaction.reply({ embeds: [fail(t)], flags: MessageFlags.Ephemeral });
    if (!desde || !hasta) return no("Escribe las fechas como **día/mes** (ej.: 20/12) o **día/mes/año** (ej.: 20/12/2026).");
    // «28/12 → 03/01» sin año: el fin es del año siguiente
    if (hasta < desde) hasta = new Date(hasta).setUTCFullYear(new Date(hasta).getUTCFullYear() + 1);
    if (hasta - desde > 366 * 86400000) return no("La ausencia no puede durar más de un año.");
    const dias = Math.round((hasta - desde) / 86400000) + 1;
    const numero = siguiente(interaction.guildId, "ausencia");

    const payload = tarjeta({
      guild: interaction.guild,
      tipo: "Ausencia",
      numero,
      titulo: "Ausencia",
      subtitulo: `${dias} ${dias === 1 ? "día" : "días"}`,
      campos: [
        ["Agente", `<@${interaction.user.id}>`],
        ["Inicio", fechaLarga(desde)],
        ["Fin", fechaLarga(hasta)],
        ["Motivo", motivo],
      ],
      por: interaction.user.id,
      color: colorDe(interaction.guildId, "ausencia"),
    });
    const msg = await publicar(interaction, "ausencias", payload);
    datos(interaction.guildId).ausencias.push({ numero, agente: interaction.user.id, desde, hasta, motivo, at: Date.now() });
    save();
    return hecho(interaction, `Ausencia **#${pad(numero)}** registrada: ${dias} ${dias === 1 ? "día" : "días"}.`, msg);
  },
};
