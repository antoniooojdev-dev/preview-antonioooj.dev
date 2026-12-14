// /registrar-sanción · deja constancia de una sanción interna a un agente: tarjeta en el canal de
// sanciones (con la fecha límite si dura unos días) y aviso por privado con «Confirmar lectura».

import { SlashCommandBuilder } from "discord.js";
import { colorDe, datos, fechaLarga, hecho, pad, registrarConAviso, siguiente, sinPermiso } from "../features/sapd.js";
import { save } from "../lib/store.js";

const TIPOS = {
  verbal: "Amonestación verbal",
  escrita: "Amonestación escrita",
  suspension: "Suspensión de empleo",
  degradacion: "Degradación",
  expulsion: "Expulsión del cuerpo",
};

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("registrar-sanción")
    .setDescription("Registrar una sanción a un agente")
    .addUserOption((o) => o.setName("agente").setDescription("Agente sancionado").setRequired(true))
    .addStringOption((o) =>
      o
        .setName("tipo")
        .setDescription("Tipo de sanción")
        .setRequired(true)
        .addChoices(...Object.entries(TIPOS).map(([value, name]) => ({ name, value }))),
    )
    .addStringOption((o) => o.setName("motivo").setDescription("Motivo de la sanción").setRequired(true).setMaxLength(1000))
    .addIntegerOption((o) => o.setName("dias").setDescription("Días que dura, si tiene fin (ej.: 3)").setMinValue(1).setMaxValue(365)),

  async execute(interaction) {
    if (await sinPermiso(interaction, "sancion")) return;
    const agente = interaction.options.getUser("agente", true);
    const tipo = interaction.options.getString("tipo", true);
    const motivo = interaction.options.getString("motivo", true);
    const dias = interaction.options.getInteger("dias");
    const hasta = dias ? Date.now() + dias * 86400000 : null;
    const numero = siguiente(interaction.guildId, "sancion");

    const card = {
      tipo: "Sanción",
      numero,
      titulo: TIPOS[tipo],
      campos: [["Agente", `<@${agente.id}>`], ["Sancionado por", `<@${interaction.user.id}>`], ["Tipo", TIPOS[tipo]], hasta && ["Hasta", fechaLarga(hasta)], ["Motivo", motivo]],
      por: interaction.user.id,
      at: Date.now(),
      color: colorDe(interaction.guildId, "sancion"),
    };
    const msg = await registrarConAviso(interaction, "sanciones", `sancion-${numero}`, card, agente);
    datos(interaction.guildId).sanciones.push({ numero, agente: agente.id, tipo, motivo, hasta, por: interaction.user.id, at: Date.now(), msg: msg.url });
    save();
    return hecho(interaction, `Sanción **#${pad(numero)}** registrada a <@${agente.id}> (con aviso por privado).`, msg);
  },
};
