// /resumen: tarjeta en #resumen (DEVELOPING) con lo añadido, arreglado y eliminado.
// Cada casilla admite varios casos por guiones: «- sonido de megáfono - nueva radio».

import { MessageFlags, PermissionFlagsBits, SlashCommandBuilder } from "discord.js";
import config from "../config.js";
import { lista } from "../features/tareas.js";
import { fail, ok } from "../lib/embeds.js";
import { box, etiqueta, h1, h3, v2 } from "../lib/ui.js";

// casillas del comando, en el orden en que salen en la tarjeta
const TIPOS = [
  { opcion: "añadido", titulo: "Añadido", emoji: "✨", ayuda: "Lo nuevo, por guiones: - sonido de megáfono - radio nueva" },
  { opcion: "arreglado", titulo: "Arreglado", emoji: "🛠️", ayuda: "Lo corregido, por guiones: - el garaje no guardaba" },
  { opcion: "eliminado", titulo: "Eliminado", emoji: "🗑️", ayuda: "Lo quitado, por guiones: - mapeado x" },
];

export default {
  data: (() => {
    const b = new SlashCommandBuilder()
      .setName("resumen")
      .setDescription("Publica en #resumen lo añadido, arreglado y eliminado")
      // Gestionar hilos: 🛠️ HELPER y equipo (como /tarea)
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageThreads);
    for (const t of TIPOS) b.addStringOption((o) => o.setName(t.opcion).setDescription(t.ayuda).setMaxLength(1500));
    b.addStringOption((o) => o.setName("titulo").setDescription("De qué es (script, web, versión…). Opcional").setMaxLength(100));
    return b;
  })(),

  async execute(interaction) {
    const secciones = TIPOS.map((t) => ({ ...t, texto: lista(interaction.options.getString(t.opcion)) })).filter((t) => t.texto);
    if (!secciones.length) {
      return interaction.reply({ embeds: [fail("Rellena al menos una casilla: **añadido**, **arreglado** o **eliminado**.")], flags: MessageFlags.Ephemeral });
    }
    const canal = interaction.guild.channels.cache.get(config.ids.channels.resumen);
    if (!canal?.isTextBased()) return interaction.reply({ embeds: [fail("No existe #resumen. Ejecuta `npm run setup`.")], flags: MessageFlags.Ephemeral });

    const titulo = interaction.options.getString("titulo");
    const msg = await canal.send({
      ...v2(
        box([
          etiqueta("Resumen", titulo && `**${titulo}**`),
          h1(titulo || "Resumen de cambios"),
          ...secciones.flatMap((s) => ["---", `${h3(s.titulo, s.emoji)}\n${s.texto}`]),
          "---",
          `-# **${interaction.member.displayName}**  ·  <t:${Math.floor(Date.now() / 1000)}:f>`,
        ]),
      ),
      allowedMentions: { parse: [] },
    });
    return interaction.reply({ embeds: [ok(msg.url, "Resumen publicado")], flags: MessageFlags.Ephemeral });
  },
};
