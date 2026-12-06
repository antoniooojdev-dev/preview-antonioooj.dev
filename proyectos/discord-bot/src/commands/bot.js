// /bot · panel privado del dueño (OWNER_ID en features/clientes.js): en qué servidores está el bot,
// qué comandos tiene en cada uno, sus pagos, pausa, autorizar servidores y sacarlo.
// Solo se registra en el servidor principal, solo lo ven los administradores y, además, solo
// responde al dueño: cualquier otro intento queda en el registro.

import { PermissionFlagsBits, SlashCommandBuilder } from "discord.js";
import { denegarComando, puedePanel, vistaInicio } from "../features/clientes.js";

export default {
  soloStaff: true, // no sale en /ayuda
  data: new SlashCommandBuilder()
    .setName("bot")
    .setDescription("Panel del bot: servidores, comandos y pagos (solo el dueño)")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .setDMPermission(false),

  async execute(interaction) {
    if (!puedePanel(interaction)) return denegarComando(interaction);
    return interaction.reply(vistaInicio(interaction.client));
  },
};
