// /retirar-multa · deja constancia de que se retira (anula) una multa a un ciudadano. Si se indica
// su usuario, le llega por privado con «Confirmar lectura».

import { SlashCommandBuilder } from "discord.js";
import { colorDe, datos, hecho, pad, registrarConAviso, siguiente, sinPermiso } from "../features/sapd.js";
import { save } from "../lib/store.js";

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("retirar-multa")
    .setDescription("Retirar (anular) una multa a un ciudadano")
    .addStringOption((o) => o.setName("ciudadano").setDescription("Nombre del ciudadano (en el rol)").setRequired(true).setMaxLength(100))
    .addStringOption((o) => o.setName("motivo").setDescription("Por qué se retira").setRequired(true).setMaxLength(1000))
    .addIntegerOption((o) => o.setName("importe").setDescription("Importe de la multa ($)").setMinValue(0))
    .addStringOption((o) => o.setName("referencia").setDescription("Número o concepto de la multa").setMaxLength(100))
    .addUserOption((o) => o.setName("usuario").setDescription("Su usuario de Discord, si lo tiene (recibe el aviso)")),

  async execute(interaction) {
    if (await sinPermiso(interaction, "multa")) return;
    const ciudadano = interaction.options.getString("ciudadano", true);
    const motivo = interaction.options.getString("motivo", true);
    const importe = interaction.options.getInteger("importe");
    const referencia = interaction.options.getString("referencia");
    const usuario = interaction.options.getUser("usuario");
    const numero = siguiente(interaction.guildId, "multa");

    const card = {
      tipo: "Multa retirada",
      numero,
      titulo: "Multa retirada",
      subtitulo: "La multa queda anulada y no tiene que pagarse.",
      campos: [
        ["Ciudadano", usuario ? `${ciudadano} · <@${usuario.id}>` : ciudadano],
        ["Retirada por", `<@${interaction.user.id}>`],
        referencia && ["Multa", referencia],
        importe !== null && ["Importe", `$${importe.toLocaleString("es-ES")}`],
        ["Motivo", motivo],
      ],
      por: interaction.user.id,
      at: Date.now(),
      color: colorDe(interaction.guildId, "multa"),
    };
    const msg = await registrarConAviso(interaction, "multas", `multa-${numero}`, card, usuario);
    datos(interaction.guildId).multas.push({ numero, ciudadano, usuario: usuario?.id, importe, referencia, motivo, por: interaction.user.id, at: Date.now() });
    save();
    return hecho(interaction, `Multa de **${ciudadano}** retirada (registro **#${pad(numero)}**).`, msg);
  },
};
