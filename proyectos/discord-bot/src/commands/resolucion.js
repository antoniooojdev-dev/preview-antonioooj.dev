// /resolucion · el equipo deja la resolución del ticket (Aceptado, Rechazado o Pendiente + motivo):
// se publica en el canal con «Confirmar lectura» (el usuario no puede cerrar hasta confirmarla) y sale en el
// aviso por privado y en la transcripción al cerrarlo. En el servidor de AJ y en los extra que lo tengan en `comandos`.

import { SlashCommandBuilder } from "discord.js";
import { resolucion } from "../features/tickets.js";

export default {
  soloStaff: true, // no sale en /ayuda
  data: new SlashCommandBuilder()
    .setName("resolucion")
    .setDescription("Resolución de este ticket (solo staff)")
    .addStringOption((o) =>
      o
        .setName("estado")
        .setDescription("Cómo se resuelve")
        .setRequired(true)
        .addChoices(
          { name: "Aceptado", value: "aceptado" },
          { name: "Rechazado", value: "rechazado" },
          { name: "Sanción", value: "sancion" },
          { name: "Pendiente", value: "pendiente" },
        ),
    )
    .addStringOption((o) => o.setName("motivo").setDescription("Motivo de la resolución").setRequired(true).setMaxLength(1000)),

  async execute(interaction) {
    return resolucion(interaction, interaction.options.getString("estado"), interaction.options.getString("motivo"));
  },
};
