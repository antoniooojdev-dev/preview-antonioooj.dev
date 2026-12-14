// /resolucion-denuncia · resolución de un ticket de denuncia (a un agente o de un suceso): Procedente,
// Improcedente, En investigación o Archivada + motivo. Usa la de los tickets (features/tickets.js):
// sale con «Confirmar lectura» y en la transcripción y el aviso al cerrar.

import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { cfg, puede } from "../features/sapd.js";
import { resolucion } from "../features/tickets.js";
import { fail } from "../lib/embeds.js";
import { db } from "../lib/store.js";

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("resolucion-denuncia")
    .setDescription("Resolución de esta denuncia (dentro del ticket)")
    .addStringOption((o) =>
      o
        .setName("estado")
        .setDescription("Cómo se resuelve la denuncia")
        .setRequired(true)
        .addChoices(
          { name: "Procedente", value: "procedente" },
          { name: "Improcedente", value: "improcedente" },
          { name: "En investigación", value: "investigacion" },
          { name: "Archivada", value: "archivada" },
        ),
    )
    .addStringOption((o) => o.setName("motivo").setDescription("Motivo y medidas tomadas").setRequired(true).setMaxLength(1000)),

  async execute(interaction) {
    const ticket = db.tickets[interaction.channelId];
    const tipos = cfg(interaction.guildId)?.ticketsDenuncia ?? [];
    if (!ticket || !tipos.includes(ticket.type)) {
      return interaction.reply({ embeds: [fail("Este comando solo funciona **dentro de un ticket de denuncia**.")], flags: MessageFlags.Ephemeral });
    }
    if (!puede(interaction.member, "denuncia")) {
      return interaction.reply({ embeds: [fail("Solo Asuntos internos o los mandos pueden resolver una denuncia.")], flags: MessageFlags.Ephemeral });
    }
    return resolucion(interaction, interaction.options.getString("estado", true), interaction.options.getString("motivo", true), { permitido: true });
  },
};
