// Proyectos y novedades.
//  · Cada proyecto es un post del foro de su categoría con su ficha (categoría, estado,
//    versión, tecnologías, enlace) y, debajo, todo su historial de cambios.
//  · Cada proyecto tiene además su post espejo en el foro en inglés (PROJECTS), con los
//    textos en inglés si se escribieron (summaryEn, titleEn, bodyEn) o los de español si no.
//  · Cada novedad se publica en los dos posts y como tarjeta en #novedades y #updates,
//    avisando solo al rol de esa categoría (FiveM, Web, App web, Bot).
//
// En db.projects la clave es el id del post en español (threadId); el inglés va en threadIdEn.
// En cada novedad: messageUrl/newsUrl (español) y messageUrlEn/newsUrlEn (inglés).

import { AttachmentBuilder, ChannelType, MessageFlags } from "discord.js";
import config from "../config.js";
import { db, save } from "../lib/store.js";
import { log } from "../lib/logger.js";
import { botonCompra, precioDe } from "../lib/catalogo.js";
import { box, btn, etiqueta, gallery, h1, h2, linkBtn, row, v2 } from "../lib/ui.js";
import { EN, projectCategories, projectStatus, updateTypes } from "../servidor/plan.js";

const ts = (ms, style = "R") => `<t:${Math.floor(ms / 1000)}:${style}>`;
const roleMention = (key) => (config.ids.roles[key] ? `<@&${config.ids.roles[key]}>` : "");

/** Nombre del proyecto en un idioma (nameEn, si lo tiene, en los posts en inglés) */
export const nombre = (p, lang = "es") => (lang === "en" && p.nameEn) || p.name;

/** Campos de cada idioma en el proyecto y en sus novedades */
export const LK = {
  es: { thread: "threadId", msg: "messageUrl", news: "newsUrl" },
  en: { thread: "threadIdEn", msg: "messageUrlEn", news: "newsUrlEn" },
};
export const LANGS_PROYECTO = Object.keys(LK);

/** «+ algo» :aceptado: · «~ algo» 🛠️ · «- algo» 🐛 · resto • */
export function formatChanges(raw) {
  return raw
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const m = l.match(/^([+~*!-])\s*(.*)$/);
      if (!m) return `- ${l}`;
      const icon = { "+": "<:aceptado:1578068275621920920>", "~": "🛠️", "*": "🛠️", "-": "🐛", "!": "⚠️" }[m[1]];
      return `- ${icon} ${m[2]}`;
    })
    .join("\n");
}

export async function imageFile(url, base) {
  if (!url) return null;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
    if (!res.ok) return null;
    const type = res.headers.get("content-type") ?? "";
    if (!type.startsWith("image/")) return null;
    const ext = type.split("/")[1].split(";")[0].replace("jpeg", "jpg");
    const name = `${base}.${ext}`;
    return { file: new AttachmentBuilder(Buffer.from(await res.arrayBuffer()), { name }), ref: `attachment://${name}` };
  } catch {
    return null;
  }
}

/** Foro de una categoría (webs, bots, scripts de FiveM, apps) en un idioma */
export function forum(guild, category, lang = "es") {
  const key = projectCategories[category]?.forum;
  if (!key) return null;
  const ch = guild.channels.cache.get(config.ids.channels[lang === "en" ? EN(key) : key]);
  return ch?.type === ChannelType.GuildForum ? ch : null;
}

const tagId = (forumChannel, name) => forumChannel.availableTags.find((t) => t.name === name)?.id;

function tagsFor(forumChannel, p, lang = "es") {
  const st = projectStatus[p.status];
  return [st && tagId(forumChannel, lang === "en" ? st.en : st.label)].filter(Boolean);
}

// ── Ficha del proyecto (primer mensaje del post) ─────────────

export function projectCard(p, lang = "es") {
  const en = lang === "en";
  const cat = projectCategories[p.category];
  const st = projectStatus[p.status] ?? projectStatus.activo;
  const last = p.updates.at(-1);
  const rol = roleMention(cat.role);
  if (p.script) return scriptCard(p, { en, cat, st, last, rol });
  const buttons = [
    p.link && linkBtn(en ? "View project" : "Ver proyecto", p.link, "🔗"),
    p.servicio && linkBtn(en ? "Get it for your server" : "Pedirlo para mi servidor", p.servicio, "🤖"),
    btn(`proyecto:historial:${p.threadId}${en ? ":en" : ""}`, en ? "Changelog" : "Historial", { emoji: "📜" }),
  ].filter(Boolean);

  return v2(
    box([
      p.imageRef && gallery(p.imageRef),
      etiqueta(`${cat.emoji} ${en ? cat.en : cat.label}`, `${st.icono ?? st.emoji} **${en ? st.en : st.label}**`),
      h1(nombre(p, lang)),
      (en && p.summaryEn) || p.summary,
      // explicación aparte del resumen (p.detalle / p.detalleEn), ej. cómo trabaja AJ Bot en cada servidor
      p.detalle && "---",
      p.detalle && ((en && p.detalleEn) || p.detalle),
      "---",
      [
        `**${en ? "VERSION" : "VERSIÓN"}** · \`${p.version || "—"}\``,
        `**${en ? "UPDATES" : "NOVEDADES"}** · ${p.updates.length}`,
        `**${en ? "UPDATED" : "ACTUALIZADO"}** · ${ts(last?.at ?? p.createdAt)}`,
        p.stack && `**${en ? "TECH STACK" : "TECNOLOGÍAS"}** · ${p.stack}`,
      ]
        .filter(Boolean)
        .join("\n"),
      "---",
      en
        ? `-# **Changes** are posted in this thread, below the sheet`
        : `-# Los **cambios** se publican en este post, debajo de la ficha`,
    ]),
    row(buttons),
  );
}

/**
 * Ficha de un script de FiveM de la web (p.script, de `npm run scripts-foro`): lo que lo define,
 * frameworks, precio y versión si está a la venta, o «Próximamente» si aún está en desarrollo,
 * y el botón a su apartado de antonioooj.dev.
 */
function scriptCard(p, { en, cat, st, last, rol }) {
  const s = p.script;
  const enVenta = p.status !== "desarrollo";
  const claves = (en && s.clavesEn?.length ? s.clavesEn : s.claves) ?? [];
  const categoria = `**${en ? "CATEGORY" : "CATEGORÍA"}** · ${(en && s.categoriaEn) || s.categoria}`;
  const frameworks = `**FRAMEWORKS** · ${s.frameworks.join("  ·  ")}`;
  const precio = s.precio && precioDe(s);
  const ficha = enVenta
    ? [
        `**${en ? "VERSION" : "VERSIÓN"}** · \`${p.version || "—"}\``,
        precio && `**${en ? "PRICE" : "PRECIO"}** · ${precio}`,
        `**${en ? "STORE" : "TIENDA"}** · ${s.tienda ? (en ? "available on Tebex" : "disponible en Tebex") : en ? "coming soon to Tebex" : "próximamente en Tebex"}`,
        frameworks,
        categoria,
        `**${en ? "UPDATED" : "ACTUALIZADO"}** · ${ts(Math.max(last?.at ?? p.createdAt, p.fichaAt ?? 0))}`,
      ]
    : [en ? "🔜 **COMING SOON** · we're still building it" : "🔜 **PRÓXIMAMENTE** · todavía lo estamos desarrollando", frameworks, categoria];
  const buttons = [
    enVenta && s.tienda && botonCompra(s, en),
    p.link && linkBtn(enVenta ? (en ? "View on the website" : "Ver en la web") : en ? "See progress" : "Ver avance", p.link, enVenta ? "🔗" : "🧪"),
    btn(`proyecto:historial:${p.threadId}${en ? ":en" : ""}`, en ? "Changelog" : "Historial", { emoji: "📜" }),
  ].filter(Boolean);
  const pie = enVenta
    ? en
      ? `-# **Updates** to the script are posted in this thread`
      : `-# Las **actualizaciones** del script se publican en este post`
    : en
      ? `-# We'll announce it here when it's out`
      : `-# Avisaremos aquí cuando salga`;

  return v2(
    box([
      p.imageRef && gallery(p.imageRef),
      etiqueta(`${cat.emoji} ${en ? cat.en : cat.label}`, `${st.icono ?? st.emoji} **${en ? st.en : st.label}**`),
      h1(nombre(p, en ? "en" : "es")),
      (en && p.summaryEn) || p.summary,
      claves.length ? claves.map((c) => `- ${c}`).join("\n") : null,
      "---",
      ficha.filter(Boolean).join("\n"),
      "---",
      pie,
    ]),
    row(buttons),
  );
}

/**
 * Tarjeta de una novedad: en el post del proyecto o, con `threadUrl`, en #novedades / #updates
 * (con la categoría, el proyecto y la mención al rol de avisos).
 */
export function updateCard({ p, u, body, imageRef, link, author, threadUrl, ping, lang = "es" }) {
  const en = lang === "en";
  const cat = projectCategories[p.category];
  const kind = updateTypes[u.type] ?? updateTypes.funcion;
  const enNovedades = !!threadUrl;
  const cuerpo = en ? u.bodyEn || body || u.body || "" : body ?? u.body ?? "";
  const titulo = (en && u.titleEn) || u.title;
  link ??= u.link;
  author ??= u.author;
  const texto =
    enNovedades && cuerpo.length > 1400 ? `${cuerpo.slice(0, 1400)}\n- *${en ? "…and more in the project thread" : "…y más en el post del proyecto"}*` : cuerpo;
  const meta = [`${kind.icono ?? kind.emoji} **${en ? kind.en : kind.label}**`, u.version && `\`${u.version}\``, ts(u.at, "D"), author && `${en ? "by" : "por"} **${author}**`];
  const botones = [
    enNovedades && linkBtn(en ? "View project" : "Ver proyecto", threadUrl, "📂"),
    link && linkBtn(enNovedades ? (en ? "Link" : "Enlace") : en ? "See changes" : "Ver cambios", link, "🔗"),
  ].filter(Boolean);
  return v2(
    box([
      imageRef && gallery(imageRef),
      enNovedades ? etiqueta(`${cat.emoji} ${en ? cat.en : cat.label}`, `**${nombre(p, lang)}**`, ping && `<@&${ping}>`) : etiqueta(en ? "Update" : "Novedad", `**${nombre(p, lang)}**`),
      enNovedades ? h1(titulo) : h2(titulo, kind.icono ?? kind.emoji),
      "---",
      texto,
      "---",
      `-# ${meta.filter(Boolean).join("  ·  ")}`,
    ]),
    botones.length ? row(botones) : [],
  );
}

export async function refreshCard(guild, p) {
  for (const lang of LANGS_PROYECTO) {
    const id = p[LK[lang].thread];
    if (!id) continue;
    const thread = await guild.channels.fetch(id).catch(() => null);
    const starter = await thread?.fetchStarterMessage().catch(() => null);
    if (starter) await starter.edit({ ...projectCard(p, lang), allowedMentions: { parse: [] } }).catch((e) => log.warn("Ficha:", e.message));
    if (thread) {
      const f = forum(guild, p.category, lang);
      if (f) await thread.setAppliedTags(tagsFor(f, p, lang)).catch(() => {});
      if (thread.name !== nombre(p, lang).slice(0, 100)) await thread.setName(nombre(p, lang).slice(0, 100)).catch(() => {});
    }
  }
}

// ── Crear / editar ───────────────────────────────────────────

/** Post nuevo de un proyecto en el foro de un idioma (solo la ficha) */
async function crearPost(guild, p, lang, imageUrl) {
  const f = forum(guild, p.category, lang);
  if (!f) return null;
  const img = await imageFile(imageUrl, "portada");
  if (img) p.imageRef = img.ref; // mismo nombre de adjunto en los dos posts
  return f.threads.create({
    name: nombre(p, lang).slice(0, 100),
    appliedTags: tagsFor(f, p, lang),
    message: { ...projectCard({ ...p, threadId: p.threadId ?? "0" }, lang), files: img ? [img.file] : [], allowedMentions: { parse: [] } },
  });
}

/** @returns {Promise<import("discord.js").ThreadChannel>} */
export async function createProject(guild, data) {
  if (!forum(guild, data.category)) throw new Error("No existe el foro de esa categoría. Ejecuta `npm run setup`.");

  const p = {
    name: data.name,
    category: data.category,
    status: data.status ?? "activo",
    summary: data.summary ?? "",
    summaryEn: data.summaryEn ?? "",
    link: data.link ?? "",
    stack: data.stack ?? "",
    version: data.version ?? "",
    ...(data.nameEn && { nameEn: data.nameEn }),
    ...(data.script && { script: data.script }),
    imageRef: null,
    createdAt: Date.now(),
    updates: [],
  };

  const thread = await crearPost(guild, p, "es", data.image);
  p.threadId = thread.id;
  db.projects[thread.id] = p;
  // espejo en inglés
  const en = await crearPost(guild, p, "en", data.image).catch((e) => log.warn("Proyecto (EN):", e.message));
  if (en) p.threadIdEn = en.id;
  save();
  // ya con el id real del post (para el botón de historial)
  await refreshCard(guild, p);
  return thread;
}

export async function editProject(guild, threadId, changes) {
  const p = db.projects[threadId];
  if (!p) throw new Error("Proyecto no encontrado.");
  const antes = p.category;
  for (const [k, v] of Object.entries(changes)) if (v !== null && v !== undefined) p[k] = v;
  save();
  // cada categoría tiene su foro: si cambia, el post se rehace en el foro nuevo
  if (p.category !== antes) await moveProject(guild, p);
  else await refreshCard(guild, p);
  return p;
}

// ── Mover un proyecto a su foro ──────────────────────────────

/** Mensaje a partir de su enlace (discord.com/channels/servidor/canal/mensaje) */
export async function messageFromUrl(guild, url) {
  const [, canalId, msgId] = url?.match(/channels\/\d+\/(\d+)\/(\d+)/) ?? [];
  if (!canalId) return null;
  const canal = await guild.channels.fetch(canalId).catch(() => null);
  return canal?.messages?.fetch(msgId).catch(() => null) ?? null;
}

/** Texto de cambios de una tarjeta ya publicada: el bloque que es una lista «- …» */
export function bodyFromMessage(msg) {
  const textos = [];
  const recorrer = (c) => {
    const j = c.toJSON ? c.toJSON() : c;
    if (j.type === 10) textos.push(j.content);
    (j.components ?? []).forEach(recorrer);
  };
  msg.components.forEach(recorrer);
  return textos.find((t) => t.split("\n").every((l) => l.startsWith("- "))) ?? "";
}

/**
 * Publica otra vez el post del proyecto de un idioma en el foro de su categoría (ficha, portada
 * y todas sus novedades), apunta sus tarjetas de novedades al post nuevo y borra el antiguo.
 * Sirve también para crear el post en inglés de un proyecto que aún no lo tiene.
 */
export async function rebuildPost(guild, p, lang) {
  const K = LK[lang];
  const f = forum(guild, p.category, lang);
  if (!f) {
    if (lang === "es") throw new Error("No existe el foro de esa categoría. Ejecuta `npm run setup`.");
    return null;
  }
  const oldId = p[K.thread];
  const old = oldId ? await guild.channels.fetch(oldId).catch(() => null) : null;
  // portada: la del post antiguo de este idioma o, si no hay, la del post en español
  let portada = (await old?.fetchStarterMessage().catch(() => null))?.attachments.first();
  if (!portada && lang !== "es") {
    const es = await guild.channels.fetch(p.threadId).catch(() => null);
    portada = (await es?.fetchStarterMessage().catch(() => null))?.attachments.first();
  }
  const img = portada ? await imageFile(portada.url, "portada") : null;
  p.imageRef = img?.ref ?? p.imageRef ?? null;

  const thread = await f.threads.create({
    name: nombre(p, lang).slice(0, 100),
    appliedTags: tagsFor(f, p, lang),
    message: { ...projectCard({ ...p, threadId: lang === "es" ? "0" : p.threadId }, lang), files: img ? [img.file] : [], allowedMentions: { parse: [] } },
  });

  const ping = config.ids.roles[projectCategories[p.category].role];
  for (const [i, u] of p.updates.entries()) {
    // imagen y texto: del mensaje de este idioma o, si no existe aún, del de español
    const prev = (await messageFromUrl(guild, u[K.msg])) ?? (lang !== "es" ? await messageFromUrl(guild, u.messageUrl) : null);
    if (!u.body && prev) u.body = bodyFromMessage(prev);
    const adj = prev?.attachments.first();
    const imgU = adj ? await imageFile(adj.url, `novedad-${i + 1}`) : null;
    const nuevo = await thread.send({
      ...updateCard({ p, u, lang, imageRef: imgU?.ref }),
      files: imgU ? [imgU.file] : [],
      allowedMentions: { parse: [] },
    });
    u[K.msg] = nuevo.url;
    const enNovedades = await messageFromUrl(guild, u[K.news]);
    if (enNovedades) {
      const adjN = enNovedades.attachments.first();
      await enNovedades
        .edit({
          ...updateCard({ p, u, lang, imageRef: adjN ? `attachment://${adjN.name}` : null, threadUrl: nuevo.url, ping }),
          allowedMentions: { parse: [] },
        })
        .catch((e) => log.warn("Novedad:", e.message));
    }
  }

  if (lang === "es") {
    delete db.projects[oldId];
    db.projects[thread.id] = p;
  }
  p[K.thread] = thread.id;
  save();
  if (old) await old.delete("Proyecto movido al foro de su categoría").catch(() => {});
  return thread;
}

/** Rehace los posts de los dos idiomas (al cambiar de categoría) */
export async function moveProject(guild, p) {
  const thread = await rebuildPost(guild, p, "es");
  await rebuildPost(guild, p, "en").catch((e) => log.warn("Proyecto (EN):", e.message));
  await refreshCard(guild, p); // ya con el id real (botón de historial)
  return thread;
}

// ── Novedades ────────────────────────────────────────────────

export async function postUpdate(guild, threadId, { type, title, changes, titleEn, changesEn, version, image, link }, author) {
  const p = db.projects[threadId];
  if (!p) throw new Error("Proyecto no encontrado.");
  const cat = projectCategories[p.category];
  // texto, enlace y autor se guardan para poder rehacer las tarjetas si cambia el diseño
  const u = {
    type,
    title,
    titleEn: titleEn?.trim() || null,
    version: version || null,
    at: Date.now(),
    body: formatChanges(changes),
    bodyEn: changesEn?.trim() ? formatChanges(changesEn) : null,
    link: link || null,
    author: author || null,
  };
  const ping = config.ids.roles[cat.role];
  const out = {};

  for (const lang of LANGS_PROYECTO) {
    const K = LK[lang];
    const thread = p[K.thread] ? await guild.channels.fetch(p[K.thread]).catch(() => null) : null;
    if (!thread) continue;

    // 1) en el post del proyecto
    const imgThread = await imageFile(image, `novedad-${p.updates.length + 1}`);
    const inThread = await thread.send({
      ...updateCard({ p, u, lang, imageRef: imgThread?.ref }),
      files: imgThread ? [imgThread.file] : [],
      allowedMentions: { parse: [] },
    });
    u[K.msg] = inThread.url;

    // 2) tarjeta en #novedades / #updates con aviso a la categoría
    const news = guild.channels.cache.get(lang === "en" ? config.channels.newsEn : config.channels.news);
    let newsMsg = null;
    if (news?.isTextBased()) {
      const imgNews = await imageFile(image, "novedad");
      newsMsg = await news.send({
        ...updateCard({ p, u, lang, imageRef: imgNews?.ref, threadUrl: inThread.url, ping }),
        files: imgNews ? [imgNews.file] : [],
        allowedMentions: { roles: ping ? [ping] : [] },
      });
      if (newsMsg.crosspostable) await newsMsg.crosspost().catch(() => {});
      u[K.news] = newsMsg.url;
    }
    out[lang] = { inThread, newsMsg };
  }
  if (!out.es) throw new Error("No se encuentra el post del proyecto.");

  // 3) historial y ficha
  p.updates.push(u);
  if (version) p.version = version;
  if (type === "lanzamiento" && p.status === "desarrollo") p.status = "activo";
  save();
  await refreshCard(guild, p);
  return { inThread: out.es.inThread, newsMsg: out.es.newsMsg, en: out.en ?? null };
}

// ── Consultas ────────────────────────────────────────────────

export const allProjects = () =>
  Object.values(db.projects).sort((a, b) => (b.updates.at(-1)?.at ?? b.createdAt) - (a.updates.at(-1)?.at ?? a.createdAt));

export function autocomplete(interaction) {
  const q = interaction.options.getFocused().toLowerCase();
  return interaction.respond(
    allProjects()
      .filter((p) => p.name.toLowerCase().includes(q))
      .slice(0, 25)
      .map((p) => ({ name: `${projectCategories[p.category].emoji} ${p.name}`.slice(0, 100), value: p.threadId })),
  );
}

export function historyMessage(p, lang = "es") {
  const en = lang === "en";
  const kinds = Object.fromEntries(Object.entries(updateTypes).map(([k, v]) => [k, v.emoji]));
  const lines = p.updates
    .slice(-20)
    .reverse()
    .map(
      (u, i) =>
        `**\`${String(i + 1).padStart(2, "0")}\`**  ${kinds[u.type] ?? "•"} **[${(en && u.titleEn) || u.title}](${(en && u.messageUrlEn) || u.messageUrl})**${u.version ? ` \`${u.version}\`` : ""}\n-# ${ts(u.at, "d")}`,
    );
  return box([
    etiqueta(en ? "Changelog" : "Historial", `**${nombre(p, lang)}**`),
    h2(en ? "Updates" : "Novedades", "📜"),
    "---",
    lines.length ? lines.join("\n") : en ? "No updates yet." : "Todavía no hay novedades.",
    p.updates.length > 20 && (en ? `-# The last 20 of ${p.updates.length}` : `-# Las 20 últimas de ${p.updates.length}`),
  ]);
}

export async function onButton(interaction, action, threadId, lang) {
  if (action !== "historial") return;
  const p = db.projects[threadId];
  if (!p) return interaction.reply({ content: lang === "en" ? "Project not found." : "Proyecto no encontrado.", flags: MessageFlags.Ephemeral });
  return interaction.reply({ ...v2(historyMessage(p, lang)), flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral });
}
