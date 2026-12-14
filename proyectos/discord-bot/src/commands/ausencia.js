// /ausencia · un agente avisa de que estará ausente (desde, hasta y motivo). Tarjeta en el canal de ausencias.

import { SlashCommandBuilder } from "discord.js";
import { colorDe, datos, hecho, publicar, siguiente, sinPermiso, tarjeta } from "../features/sapd.js";
import { save } from "../lib/store.js";

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("ausencia")
    .setDescription("Avisar de una ausencia (desde, hasta y motivo)")
    .addStringOption((o) => o.setName("desde").setDescription("Desde cuándo (ej.: 16/12)").setRequired(true).setMaxLength(60))
    .addStringOption((o) => o.setName("hasta").setDescription("Hasta cuándo (ej.: 20/12)").setRequired(true).setMaxLength(60))
    .addStringOption((o) => o.setName("motivo").setDescription("Motivo de la ausencia").setRequired(true).setMaxLength(500)),

  async execute(interaction) {
    if (await sinPermiso(interaction, "ausencia")) return;
    const desde = interaction.options.getString("desde", true);
    const hasta = interaction.options.getString("hasta", true);
    const motivo = interaction.options.getString("motivo", true);
    const numero = siguiente(interaction.guildId, "ausencia");

    const payload = tarjeta({
      guild: interaction.guild,
      tipo: "Ausencia",
      numero,
      titulo: "Ausencia",
      campos: [
        ["Agente", `<@${interaction.user.id}>`],
        ["Periodo", `Del **${desde}** al **${hasta}**`],
        ["Motivo", motivo],
      ],
      por: interaction.user.id,
      color: colorDe(interaction.guildId, "ausencia"),
    });
    const msg = await publicar(interaction, "ausencias", payload);
    datos(interaction.guildId).ausencias.push({ numero, agente: interaction.user.id, desde, hasta, motivo, at: Date.now() });
    save();
    return hecho(interaction, `Ausencia registrada del **${desde}** al **${hasta}**.`, msg);
  },
};
