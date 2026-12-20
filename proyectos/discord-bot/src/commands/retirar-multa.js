// /retirar-multa ciudadano id nombre-multa fecha-multa referencia motivo [importe] · deja constancia de
// que se retira (anula) una multa a un ciudadano. referencia = número de la multa (obligatoria).
// La fecha de la multa va tal cual se escribe (texto libre).

import { SlashCommandBuilder } from "discord.js";
import { colorDe, datos, hecho, pad, registrarConAviso, siguiente, sinPermiso } from "../features/sapd.js";
import { save } from "../lib/store.js";

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("retirar-multa")
    .setDescription("Retirar (anular) una multa a un ciudadano")
    .addStringOption((o) => o.setName("ciudadano").setDescription("Nombre del ciudadano (en el rol)").setRequired(true).setMaxLength(100))
    .addStringOption((o) => o.setName("id").setDescription("ID del ciudadano").setRequired(true).setMaxLength(50))
    .addStringOption((o) => o.setName("nombre-multa").setDescription("Nombre de la multa").setRequired(true).setMaxLength(150))
    .addStringOption((o) => o.setName("fecha-multa").setDescription("Fecha de la multa (como texto, ej.: 18/12 por la noche)").setRequired(true).setMaxLength(100))
    .addStringOption((o) => o.setName("referencia").setDescription("Número de la multa").setRequired(true).setMaxLength(100))
    .addStringOption((o) => o.setName("motivo").setDescription("Por qué se retira").setRequired(true).setMaxLength(1000))
    .addIntegerOption((o) => o.setName("importe").setDescription("Importe de la multa ($)").setMinValue(0)),

  async execute(interaction) {
    if (await sinPermiso(interaction, "multa")) return;
    const o = interaction.options;
    const ciudadano = o.getString("ciudadano", true);
    const id = o.getString("id", true);
    const nombre = o.getString("nombre-multa", true);
    const fecha = o.getString("fecha-multa", true);
    const referencia = o.getString("referencia", true);
    const motivo = o.getString("motivo", true);
    const importe = o.getInteger("importe");
    const numero = siguiente(interaction.guildId, "multa");

    const card = {
      tipo: "Multa retirada",
      numero,
      titulo: "Multa retirada",
      subtitulo: "La multa queda anulada y no tiene que pagarse.",
      campos: [
        ["Ciudadano", ciudadano],
        ["ID", id],
        ["Multa", nombre],
        ["Fecha de la multa", fecha],
        ["Referencia", referencia],
        importe !== null && ["Importe", `$${importe.toLocaleString("es-ES")}`],
        ["Motivo", motivo],
        ["Retirada por", `<@${interaction.user.id}>`],
      ],
      por: interaction.user.id,
      at: Date.now(),
      color: colorDe(interaction.guildId, "multa"),
    };
    const msg = await registrarConAviso(interaction, "multas", `multa-${numero}`, card, null);
    datos(interaction.guildId).multas.push({ numero, ciudadano, id, nombre, fecha, referencia, importe, motivo, por: interaction.user.id, at: Date.now() });
    save();
    return hecho(interaction, `Multa **${referencia}** de **${ciudadano}** retirada (registro **#${pad(numero)}**).`, msg);
  },
};
