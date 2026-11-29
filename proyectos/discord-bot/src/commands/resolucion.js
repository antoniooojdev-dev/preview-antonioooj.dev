// /resolucion · el equipo deja escrita la resolución del ticket: se publica en el canal y sale
// en el aviso por privado y en la transcripción al cerrarlo. Solo servidores extra.

import { SlashCommandBuilder } from "discord.js";
import { resolucion } from "../features/tickets.js";

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("resolucion")
    .setDescription("Escribe la resolución de este ticket (solo staff)")
    .addStringOption((o) => o.setName("texto").setDescription("Qué se ha decidido o cómo se ha resuelto").setRequired(true).setMaxLength(1000)),

  async execute(interaction) {
    return resolucion(interaction, interaction.options.getString("texto"));
  },
};
