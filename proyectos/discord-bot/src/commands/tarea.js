// /tarea nueva · /tarea estado: tareas del foro 🗺️・roadmap (ver features/tareas.js)

import { MessageFlags, PermissionFlagsBits, SlashCommandBuilder } from "discord.js";
import { autocomplete, cambiarEstado, crearTarea, lista, taskCategories } from "../features/tareas.js";
import { fail, ok } from "../lib/embeds.js";
import { taskStatus } from "../servidor/plan.js";

export default {
  data: new SlashCommandBuilder()
    .setName("tarea")
    .setDescription("Tareas del roadmap: lo pendiente, lo que está en marcha y lo completado")
    // Gestionar hilos: lo tienen 🛠️ HELPER, soporte y moderación
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageThreads)
    .addSubcommand((s) =>
      s
        .setName("nueva")
        .setDescription("Crea una tarea pendiente en 🗺️・roadmap")
        .addStringOption((o) => o.setName("titulo").setDescription("Nombre del script que falla").setRequired(true).setMaxLength(100))
        .addStringOption((o) =>
          o.setName("descripcion").setDescription("Qué pasa, por guiones: - no carga el mapa - error en F8").setMaxLength(1500),
        )
        .addStringOption((o) =>
          o
            .setName("categoria")
            .setDescription("De qué es")
            .addChoices(...Object.entries(taskCategories).map(([value, c]) => ({ name: `${c.emoji} ${c.label}`, value }))),
        ),
    )
    .addSubcommand((s) =>
      s
        .setName("estado")
        .setDescription("Cambia el estado de una tarea")
        .addStringOption((o) => o.setName("tarea").setDescription("Tarea").setRequired(true).setAutocomplete(true))
        .addStringOption((o) =>
          o
            .setName("estado")
            .setDescription("Nuevo estado")
            .setRequired(true)
            .addChoices(...Object.entries(taskStatus).map(([value, s]) => ({ name: s.label, value }))),
        )
        .addStringOption((o) => o.setName("nota").setDescription("Comentario que sale en el post (opcional)").setMaxLength(500)),
    ),

  autocomplete,

  async execute(interaction) {
    const sub = interaction.options.getSubcommand();
    const autor = interaction.member.displayName;
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    if (sub === "nueva") {
      const thread = await crearTarea(interaction.guild, {
        titulo: interaction.options.getString("titulo"),
        detalle: lista(interaction.options.getString("descripcion")),
        categoria: interaction.options.getString("categoria"),
        autor,
      });
      return interaction.editReply({ embeds: [ok(`${taskStatus.pendiente.emoji} ${thread}`, "Tarea creada")] });
    }

    try {
      const estado = interaction.options.getString("estado");
      const { thread } = await cambiarEstado(interaction.guild, interaction.options.getString("tarea"), estado, {
        autor,
        nota: interaction.options.getString("nota"),
      });
      return interaction.editReply({ embeds: [ok(`${taskStatus[estado].emoji} ${thread} → **${taskStatus[estado].label}**`, "Estado cambiado")] });
    } catch (err) {
      return interaction.editReply({ embeds: [fail(err.message)] });
    }
  },
};
