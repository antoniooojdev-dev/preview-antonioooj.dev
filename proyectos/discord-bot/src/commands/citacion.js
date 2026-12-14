// /citación · cita a un agente (día, hora, lugar y motivo). Tarjeta en el canal de citaciones y
// aviso por privado con «Confirmar lectura». /citación-iaa es la de Asuntos internos (citacion-iaa.js).

import { SlashCommandBuilder } from "discord.js";
import { colorDe, datos, hecho, pad, registrarConAviso, siguiente, sinPermiso } from "../features/sapd.js";
import { save } from "../lib/store.js";

/** Opciones comunes de las dos citaciones */
export const opciones = (b) =>
  b
    .addUserOption((o) => o.setName("agente").setDescription("Agente al que se cita").setRequired(true))
    .addStringOption((o) => o.setName("motivo").setDescription("Motivo de la citación").setRequired(true).setMaxLength(1000))
    .addStringOption((o) => o.setName("fecha").setDescription("Día y hora (ej.: 16/12 a las 21:00)").setRequired(true).setMaxLength(100))
    .addStringOption((o) => o.setName("lugar").setDescription("Dónde debe presentarse (por defecto, comisaría)").setMaxLength(150));

/** Crea la citación (normal o de Asuntos internos) */
export async function citar(interaction, { iaa = false } = {}) {
  const clave = iaa ? "citacionIaa" : "citacion";
  if (await sinPermiso(interaction, clave)) return;
  const agente = interaction.options.getUser("agente", true);
  const motivo = interaction.options.getString("motivo", true);
  const fecha = interaction.options.getString("fecha", true);
  const lugar = interaction.options.getString("lugar") ?? "Comisaría";
  const numero = siguiente(interaction.guildId, clave);

  const card = {
    tipo: iaa ? "Citación de Asuntos internos" : "Citación",
    numero,
    titulo: iaa ? "Citación · Asuntos internos" : "Citación",
    subtitulo: iaa ? "Presentarse es obligatorio. La conversación es confidencial." : "Presentarse en la fecha y el lugar indicados es obligatorio.",
    campos: [
      ["Agente citado", `<@${agente.id}>`],
      ["Citado por", `<@${interaction.user.id}>`],
      ["Fecha y hora", fecha],
      ["Lugar", lugar],
      ["Motivo", motivo],
    ],
    por: interaction.user.id,
    at: Date.now(),
    color: colorDe(interaction.guildId, clave),
  };
  const msg = await registrarConAviso(interaction, iaa ? "citacionesIaa" : "citaciones", `${clave}-${numero}`, card, agente);

  datos(interaction.guildId).citaciones.push({ numero, iaa, agente: agente.id, motivo, fecha, lugar, por: interaction.user.id, at: Date.now(), msg: msg.url });
  save();
  return hecho(interaction, `Citación **#${pad(numero)}** enviada a <@${agente.id}> (con aviso por privado).`, msg);
}

export default {
  soloExtra: true,
  data: opciones(new SlashCommandBuilder().setName("citación").setDescription("Citar a un agente (fecha, lugar y motivo)")),
  execute: (interaction) => citar(interaction),
};
