// /permisos · qué roles pueden usar cada comando del bot en este servidor (solo Administrador).
// Todo en features/permisos.js.

import { PermissionFlagsBits, SlashCommandBuilder } from "discord.js";
import { abrir } from "../features/permisos.js";

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("permisos")
    .setDescription("Elegir qué roles pueden usar cada comando del bot (solo administradores)")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  execute: abrir,
};
