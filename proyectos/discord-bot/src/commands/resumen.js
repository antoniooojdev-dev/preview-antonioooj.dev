// /resumen: mensaje en #resumen (DEVELOPING) con un recuadro por apartado (añadido, arreglado,
// eliminado), cada uno con su color y el emoji del servidor. Cada casilla admite varios casos por
// guiones: «- sonido de megáfono - nueva radio».

import { MessageFlags, PermissionFlagsBits, SlashCommandBuilder } from "discord.js";
import config from "../config.js";
import { lista } from "../features/tareas.js";
import { fail, ok } from "../lib/embeds.js";
import { box, h2, text, v2 } from "../lib/ui.js";

// casillas del comando, en el orden en que salen los recuadros
const TIPOS = [
  {
    opcion: "añadido",
    titulo: "Cambios añadidos",
    emoji: "<:anadido:1578101870373773403>",
    color: 0x57f287, // verde
    ayuda: "Lo nuevo, por guiones: - sonido de megáfono - radio nueva",
  },
  {
    opcion: "arreglado",
    titulo: "Problemas solucionados",
    emoji: "<:arreglado:1578101854754185428>",
    color: 0x5865f2, // azul
    ayuda: "Lo corregido, por guiones: - el garaje no guardaba",
  },
  {
    opcion: "eliminado",
    titulo: "Elementos eliminados",
    emoji: "<:eliminado:1578101828841775144>",
    color: 0xed4245, // rojo
    ayuda: "Lo quitado, por guiones: - mapeado x",
  },
];

export default {
  data: (() => {
    const b = new SlashCommandBuilder()
      .setName("resumen")
      .setDescription("Publica en #resumen lo añadido, arreglado y eliminado")
      // Gestionar hilos: 🛠️ HELPER y equipo (como /tarea)
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageThreads);
    for (const t of TIPOS) b.addStringOption((o) => o.setName(t.opcion).setDescription(t.ayuda).setMaxLength(1500));
    return b;
  })(),

  async execute(interaction) {
    const secciones = TIPOS.map((t) => ({ ...t, texto: lista(interaction.options.getString(t.opcion)) })).filter((t) => t.texto);
    if (!secciones.length) {
      return interaction.reply({ embeds: [fail("Rellena al menos una casilla: **añadido**, **arreglado** o **eliminado**.")], flags: MessageFlags.Ephemeral });
    }
    const canal = interaction.guild.channels.cache.get(config.ids.channels.resumen);
    if (!canal?.isTextBased()) return interaction.reply({ embeds: [fail("No existe #resumen. Ejecuta `npm run setup`.")], flags: MessageFlags.Ephemeral });

    const msg = await canal.send({
      ...v2(
        // un recuadro por apartado, con su color
        secciones.map((s) => box([h2(s.titulo, s.emoji), "---", s.texto], s.color)),
        text(`-# **${interaction.member.displayName}**  ·  <t:${Math.floor(Date.now() / 1000)}:f>`),
      ),
      allowedMentions: { parse: [] },
    });
    return interaction.reply({ embeds: [ok(msg.url, "Resumen publicado")], flags: MessageFlags.Ephemeral });
  },
};
