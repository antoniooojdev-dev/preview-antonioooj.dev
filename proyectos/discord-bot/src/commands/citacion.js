// /citación · cita a un agente (día, hora, lugar y motivo). Tarjeta en el canal de citaciones y
// copia por privado al agente. /citación-iaa es la de Asuntos internos (commands/citacion-iaa.js).

import { SlashCommandBuilder } from "discord.js";
import { colorDe, datos, hecho, publicar, siguiente, sinPermiso, tarjeta } from "../features/sapd.js";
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
  if (await sinPermiso(interaction, iaa ? "citacionIaa" : "citacion")) return;
  const agente = interaction.options.getUser("agente", true);
  const motivo = interaction.options.getString("motivo", true);
  const fecha = interaction.options.getString("fecha", true);
  const lugar = interaction.options.getString("lugar") ?? "Comisaría";
  const clave = iaa ? "citacionIaa" : "citacion";
  const numero = siguiente(interaction.guildId, clave);

  const payload = tarjeta({
    guild: interaction.guild,
    tipo: iaa ? "Citación de Asuntos internos" : "Citación",
    numero,
    titulo: iaa ? "Citación · Asuntos internos" : "Citación",
    subtitulo: iaa ? "Presentarse es obligatorio. La conversación es confidencial." : "Presentarse en la fecha y el lugar indicados es obligatorio.",
    campos: [
      ["Agente citado", `<@${agente.id}>`],
      ["Fecha y hora", fecha],
      ["Lugar", lugar],
      ["Motivo", motivo],
    ],
    por: interaction.user.id,
    color: colorDe(interaction.guildId, clave),
  });
  const msg = await publicar(interaction, iaa ? "citacionesIaa" : "citaciones", payload, { usuarios: [agente.id], dm: agente });

  datos(interaction.guildId).citaciones.push({ numero, iaa, agente: agente.id, motivo, fecha, lugar, por: interaction.user.id, at: Date.now(), msg: msg.url });
  save();
  return hecho(interaction, `Citación **#${String(numero).padStart(4, "0")}** enviada a <@${agente.id}> (también por privado).`, msg);
}

export default {
  soloExtra: true,
  data: opciones(new SlashCommandBuilder().setName("citación").setDescription("Citar a un agente (fecha, lugar y motivo)")),
  execute: (interaction) => citar(interaction),
};
