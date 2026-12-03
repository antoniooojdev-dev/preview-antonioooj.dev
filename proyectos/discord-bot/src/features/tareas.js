// Tareas del foro 🗺️・roadmap (categoría DEVELOPING): cada tarea es un post con su ficha.
//  · /tarea nueva   → post con la ficha y la etiqueta «Pendiente» (emoji del servidor)
//  · /tarea estado  → cambia la etiqueta, rehace la ficha y deja un aviso dentro del post
//  · botón «Aceptar sugerencia» de la ficha (solo equipo) → la marca como completada
// Solo en español. db.tareas[threadId] = { titulo, detalle, categoria, estado, autor, creada, historial[] }

import { ButtonStyle, ChannelType, MessageFlags, PermissionFlagsBits } from "discord.js";
import config from "../config.js";
import { db, save } from "../lib/store.js";
import { box, btn, etiqueta, h1, row, v2 } from "../lib/ui.js";
import { projectCategories, taskStatus } from "../servidor/plan.js";

const ts = (ms, style = "R") => `<t:${Math.floor(ms / 1000)}:${style}>`;
const tareas = () => (db.tareas ??= {});

/** Categorías de una tarea: las de proyectos y Discord */
export const taskCategories = {
  ...Object.fromEntries(Object.entries(projectCategories).map(([k, c]) => [k, { label: c.label, en: c.en, emoji: c.emoji, tag: c.short }])),
  discord: { label: "Servidor de Discord", en: "Discord server", emoji: "💬", tag: "Discord" },
};

function roadmap(guild) {
  const ch = guild.channels.cache.get(config.ids.channels.roadmap);
  return ch?.type === ChannelType.GuildForum ? ch : null;
}

/** Etiquetas del post: su estado y su categoría */
function tags(forum, t) {
  const porNombre = (n) => forum.availableTags.find((x) => x.name === n)?.id;
  const cat = taskCategories[t.categoria];
  return [porNombre(taskStatus[t.estado].tag), cat && forum.availableTags.find((x) => x.name.endsWith(cat.tag))?.id].filter(Boolean);
}

/** Estado con su emoji: «<:pendiente:…> Pendiente» */
export const estadoTexto = (estado) => `${taskStatus[estado].emoji} **${taskStatus[estado].label}**`;

/**
 * Descripción en lista: cada línea o cada «- » es un punto.
 * «- no carga el mapa - error en F8» → dos puntos (el comando no admite saltos de línea).
 */
export const lista = (texto) =>
  texto
    ? texto
        .split(/\n|\s+[-•]\s+/)
        .map((l) => l.replace(/^\s*[-•*]\s*/, "").trim())
        .filter(Boolean)
        .map((l) => `- ${l}`)
        .join("\n")
    : null;

/** Ficha (primer mensaje del post) */
export function taskCard(t) {
  const cat = taskCategories[t.categoria];
  const hecho = t.historial.findLast((h) => h.estado === "completado");
  const completada = t.estado === "completado";
  return v2(
    box([
      etiqueta("Tarea", cat && `${cat.emoji} ${cat.label}`),
      h1(t.titulo),
      t.detalle && "---",
      t.detalle && `**DESCRIPCIÓN**\n${t.detalle}`,
      "---",
      [
        `**ESTADO** · ${estadoTexto(t.estado)}`,
        `**CREADA** · ${ts(t.creada, "D")}${t.autor ? ` · **${t.autor}**` : ""}`,
        completada && hecho ? `**ACEPTADA** · ${ts(hecho.at, "D")}${hecho.autor ? ` · **${hecho.autor}**` : ""}` : `**ACTUALIZADA** · ${ts(t.historial.at(-1)?.at ?? t.creada)}`,
      ].join("\n"),
    ]),
    // debajo, fuera del recuadro; solo lo puede usar el equipo
    row(
      btn(`tarea:aceptar:${t.threadId ?? "0"}`, completada ? "Sugerencia aceptada" : "Aceptar sugerencia", {
        emoji: { id: "1578068275621920920", name: "aceptado" },
        style: ButtonStyle.Success,
        disabled: completada,
      }),
    ),
  );
}

export async function crearTarea(guild, { titulo, detalle, categoria, autor }) {
  const forum = roadmap(guild);
  if (!forum) throw new Error("No existe el foro 🗺️・roadmap. Ejecuta `npm run setup`.");
  const t = { titulo, detalle: detalle || null, categoria: categoria || null, estado: "pendiente", autor, creada: Date.now(), historial: [] };
  const thread = await forum.threads.create({
    name: titulo.slice(0, 100),
    appliedTags: tags(forum, t),
    message: { ...taskCard(t), allowedMentions: { parse: [] } },
  });
  t.threadId = thread.id;
  tareas()[thread.id] = t;
  save();
  // ya con el id real del post en el botón
  const starter = await thread.fetchStarterMessage().catch(() => null);
  await starter?.edit({ ...taskCard(t), allowedMentions: { parse: [] } }).catch(() => {});
  return thread;
}

export async function cambiarEstado(guild, threadId, estado, { autor, nota } = {}) {
  const t = tareas()[threadId];
  if (!t) throw new Error("Tarea no encontrada.");
  const thread = await guild.channels.fetch(threadId).catch(() => null);
  if (!thread) throw new Error("El post de esa tarea ya no existe.");
  const antes = t.estado;
  t.estado = estado;
  t.historial.push({ estado, at: Date.now(), autor: autor ?? null });
  save();

  // un post archivado no se puede editar: se reabre para el cambio
  if (thread.archived) await thread.setArchived(false).catch(() => {});
  const starter = await thread.fetchStarterMessage().catch(() => null);
  if (starter) await starter.edit({ ...taskCard(t), allowedMentions: { parse: [] } });
  await thread.setAppliedTags(tags(thread.parent, t)).catch(() => {});
  await thread.send({
    ...v2(
      box([
        etiqueta("Estado", `${taskStatus[antes].emoji} → ${taskStatus[estado].emoji}`),
        estadoTexto(estado),
        nota,
        autor && `-# ${autor} · ${ts(Date.now())}`,
      ]),
    ),
    allowedMentions: { parse: [] },
  });
  return { t, thread };
}

/** Autocompletar: las tareas, primero las no completadas */
export function autocomplete(interaction) {
  const q = interaction.options.getFocused().toLowerCase();
  const orden = { progreso: 0, pendiente: 1, completado: 2 };
  return interaction.respond(
    Object.values(tareas())
      .filter((t) => t.titulo.toLowerCase().includes(q))
      .sort((a, b) => orden[a.estado] - orden[b.estado] || b.creada - a.creada)
      .slice(0, 25)
      .map((t) => ({ name: `${taskStatus[t.estado].label} · ${t.titulo}`.slice(0, 100), value: t.threadId })),
  );
}

/** Puede gestionar tareas: Gestionar hilos (🛠️ HELPER, soporte, moderación) o administración */
export const puedeTareas = (interaction) =>
  interaction.memberPermissions.has(PermissionFlagsBits.ManageThreads) || interaction.memberPermissions.has(PermissionFlagsBits.ManageGuild);

/** Botón «Aceptar sugerencia» de la ficha: solo helpers y equipo */
export async function onButton(interaction, action, threadId) {
  if (action !== "aceptar") return;
  const responder = (texto) => interaction.reply({ ...v2(box([texto])), flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral });
  if (!puedeTareas(interaction)) return responder("Solo los **helpers** y el **equipo** pueden aceptar sugerencias.");
  const t = tareas()[threadId];
  if (!t) return responder("Tarea no encontrada.");
  if (t.estado === "completado") return responder(`Esta sugerencia ya está **aceptada** ${taskStatus.completado.emoji}`);
  await interaction.deferUpdate();
  await cambiarEstado(interaction.guild, threadId, "completado", { autor: interaction.member.displayName, nota: "Sugerencia aceptada." });
}
