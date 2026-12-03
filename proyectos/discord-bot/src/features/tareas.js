// Tareas del foro 🗺️・roadmap (categoría DEVELOPING): cada tarea es un post con su ficha.
//  · /tarea nueva   → post con la ficha y la etiqueta «Pendiente» (emoji del servidor)
//  · /tarea estado  → cambia la etiqueta, rehace la ficha y deja un aviso dentro del post
//  · botones de la ficha (helpers y equipo): «Aceptar sugerencia» → En progreso;
//    después «Tarea finalizada» → Completado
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

/** Etiqueta del post: la de su estado */
function tags(forum, t) {
  return [forum.availableTags.find((x) => x.name === taskStatus[t.estado].tag)?.id].filter(Boolean);
}

// emojis del servidor buscados por nombre (taskStatus[].emojiNombre); se cargan con cargarEmojis()
const propios = {};
export async function cargarEmojis(guild) {
  // consulta a Discord: así un emoji subido después se usa sin reiniciar el bot
  await guild.emojis.fetch().catch(() => {});
  for (const [k, s] of Object.entries(taskStatus)) {
    const e = s.emojiNombre && guild.emojis.cache.find((x) => x.name === s.emojiNombre);
    if (e) propios[k] = `<:${e.name}:${e.id}>`;
  }
}
/** Emoji de un estado: el del servidor si existe, si no el de reserva */
export const emo = (estado) => propios[estado] ?? taskStatus[estado].emoji;

/** Estado con su emoji: «<:pendiente:…> Pendiente» */
export const estadoTexto = (estado) => `${emo(estado)} **${taskStatus[estado].label}**`;

/** { id, name } de un emoji <:nombre:id> (para los botones) o el emoji normal */
const emojiBoton = (e) => {
  const m = e.match(/^<a?:(\w+):(\d+)>$/);
  return m ? { id: m[2], name: m[1] } : e;
};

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
  const aceptada = t.historial.findLast((h) => h.estado === "progreso");
  const hecho = t.historial.findLast((h) => h.estado === "completado");
  const quien = (h) => `${ts(h.at, "D")}${h.autor ? ` · **${h.autor}**` : ""}`;
  // botón según el estado: aceptar → finalizar → finalizada (desactivado)
  const id = t.threadId ?? "0";
  const boton =
    t.estado === "pendiente"
      ? btn(`tarea:aceptar:${id}`, "Aceptar sugerencia", { emoji: emojiBoton(emo("progreso")), style: ButtonStyle.Secondary })
      : t.estado === "progreso"
        ? btn(`tarea:finalizar:${id}`, "Tarea finalizada", { emoji: emojiBoton(emo("completado")), style: ButtonStyle.Secondary })
        : btn(`tarea:hecha:${id}`, "Finalizada", { emoji: emojiBoton(emo("completado")), style: ButtonStyle.Secondary, disabled: true });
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
        t.estado !== "pendiente" && aceptada && `**ACEPTADA** · ${quien(aceptada)}`,
        t.estado === "completado" && hecho && `**FINALIZADA** · ${quien(hecho)}`,
        t.estado === "pendiente" && t.historial.length && `**ACTUALIZADA** · ${ts(t.historial.at(-1).at)}`,
      ]
        .filter(Boolean)
        .join("\n"),
    ], taskStatus[t.estado].color),
    // debajo, fuera del recuadro; solo lo pueden usar helpers y equipo
    row(boton),
  );
}

export async function crearTarea(guild, { titulo, detalle, categoria, autor }) {
  await cargarEmojis(guild);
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
  await cargarEmojis(guild);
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
        etiqueta("Estado", `${emo(antes)} → ${emo(estado)}`),
        estadoTexto(estado),
        nota,
        autor && `-# ${autor} · ${ts(Date.now())}`,
      ], taskStatus[estado].color),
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

/**
 * Botones de la ficha (solo helpers y equipo):
 *  «Aceptar sugerencia» (pendiente → en progreso) · «Tarea finalizada» (en progreso → completado)
 */
const PASOS = {
  aceptar: { desde: "pendiente", hasta: "progreso", nota: "Sugerencia aceptada: tarea en progreso." },
  finalizar: { desde: "progreso", hasta: "completado", nota: "Tarea finalizada." },
};

export async function onButton(interaction, action, threadId) {
  const paso = PASOS[action];
  if (!paso) return;
  const responder = (texto) => interaction.reply({ ...v2(box([texto])), flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral });
  if (!puedeTareas(interaction)) return responder("Solo los **helpers** y el **equipo** pueden gestionar las tareas.");
  const t = tareas()[threadId];
  if (!t) return responder("Tarea no encontrada.");
  // pulsado dos veces o con la ficha desfasada
  if (t.estado !== paso.desde) return responder(`Esta tarea ya está en ${estadoTexto(t.estado)}.`);
  await interaction.deferUpdate();
  await cambiarEstado(interaction.guild, threadId, paso.hasta, { autor: interaction.member.displayName, nota: paso.nota });
}
