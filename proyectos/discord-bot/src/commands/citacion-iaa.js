// /citación-iaa · citación de Asuntos internos (solo esa división o los mandos). Ver commands/citacion.js.

import { SlashCommandBuilder } from "discord.js";
import { citar, opciones } from "./citacion.js";

export default {
  soloExtra: true,
  data: opciones(new SlashCommandBuilder().setName("citación-iaa").setDescription("Citación de Asuntos internos a un agente")),
  execute: (interaction) => citar(interaction, { iaa: true }),
};
