// /citación tipo agente fecha motivo [lugar] · cita a un agente. tipo = Normal o Asuntos internos (IAA).
// La tarjeta sale en su canal y por privado con «Confirmar asistencia» y «Apuntar recordatorio»
// (todo en features/citaciones.js). Permisos: permisos.citacion / permisos.citacionIaa, o los roles que
// /permisos fije para «citación.normal» / «citación.iaa» (eso manda).

import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { crearCita, leerFechaHora } from "../features/citaciones.js";
import { comprobar } from "../features/permisos.js";
import { datos, falla, hecho, pad, siguiente, sinPermiso } from "../features/sapd.js";
import { save } from "../lib/store.js";

const no = (interaction, texto) => interaction.reply({ embeds: [falla(interaction.guildId, texto)], flags: MessageFlags.Ephemeral });

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("citación")
    .setDescription("Citar a un agente (normal o de Asuntos internos)")
    .addStringOption((o) =>
      o
        .setName("tipo")
        .setDescription("Tipo de citación")
        .setRequired(true)
        .addChoices({ name: "Normal", value: "normal" }, { name: "Asuntos internos (IAA)", value: "iaa" }),
    )
    .addUserOption((o) => o.setName("agente").setDescription("Agente al que se cita").setRequired(true))
    .addStringOption((o) => o.setName("fecha").setDescription("Día y hora (ej.: 16/12 a las 21:00)").setRequired(true).setMaxLength(100))
    .addStringOption((o) => o.setName("motivo").setDescription("Motivo de la citación").setRequired(true).setMaxLength(1000))
    .addStringOption((o) => o.setName("lugar").setDescription("Dónde debe presentarse (por defecto, comisaría)").setMaxLength(150)),

  async execute(interaction) {
    const tipo = interaction.options.getString("tipo", true);
    const iaa = tipo === "iaa";
    const clave = iaa ? "citacionIaa" : "citacion";
    const porRoles = comprobar(interaction.member, `citación.${tipo}`);
    if (porRoles === false) return no(interaction, "No tienes ninguno de los roles que pueden enviar este tipo de citación.");
    if (!porRoles && (await sinPermiso(interaction, clave))) return;

    const agente = interaction.options.getUser("agente", true);
    const fechaTexto = interaction.options.getString("fecha", true);
    const cuando = leerFechaHora(fechaTexto);
    if (!cuando) return no(interaction, `No entiendo la fecha **${fechaTexto}**. Escríbela así: **16/12 a las 21:00** (o 16/12/2026 21:00).`);
    if (cuando <= Date.now()) return no(interaction, "Esa fecha ya ha pasado.");
    const motivo = interaction.options.getString("motivo", true);
    const lugar = interaction.options.getString("lugar") ?? "Comisaría";
    const numero = siguiente(interaction.guildId, clave);

    const { msg, dm } = await crearCita(interaction, { iaa, agente, cuando, lugar, motivo, numero });
    datos(interaction.guildId).citaciones.push({ numero, iaa, agente: agente.id, motivo, fecha: fechaTexto, cuando, lugar, por: interaction.user.id, at: Date.now(), msg: msg.url });
    save();
    return hecho(
      interaction,
      `Citación **#${pad(numero)}** enviada a <@${agente.id}>${dm ? " (con aviso por privado)" : " (tiene los mensajes directos cerrados: solo sale en el canal)"}.`,
      msg,
    );
  },
};
