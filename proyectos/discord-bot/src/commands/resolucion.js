// /resolucion · el equipo deja la resolución del ticket (Aceptado, Rechazado o Pendiente + motivo):
// se publica en el canal y sale en el aviso por privado y en la transcripción al cerrarlo. Solo servidores extra.

import { SlashCommandBuilder } from "discord.js";
import { resolucion } from "../features/tickets.js";

export default {
  soloExtra: true,
  soloStaff: true, // no sale en /ayuda
  data: new SlashCommandBuilder()
    .setName("resolucion")
    .setDescription("Resolución de este ticket (solo staff)")
    .addStringOption((o) =>
      o
        .setName("estado")
        .setDescription("Cómo se resuelve")
        .setRequired(true)
        .addChoices({ name: "Aceptar", value: "aceptado" }, { name: "Rechazar", value: "rechazado" }, { name: "Pendiente", value: "pendiente" }),
    )
    .addStringOption((o) => o.setName("motivo").setDescription("Motivo de la resolución").setRequired(true).setMaxLength(1000)),

  async execute(interaction) {
    return resolucion(interaction, interaction.options.getString("estado"), interaction.options.getString("motivo"));
  },
};
