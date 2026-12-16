// ─────────────────────────────────────────────────────────────
//  Plano del servidor de Discord. `npm run setup` lo aplica:
//  crea lo que falta y actualiza lo que ya existe (no duplica).
//  Cada elemento tiene una `key` fija: puedes cambiar nombres
//  aquí y al volver a ejecutar el setup se renombra en Discord.
//  `aliases`: claves antiguas cuyo canal se reaprovecha.
// ─────────────────────────────────────────────────────────────

export const SITE = "https://antonioooj.dev";
export const LOGO = "https://antonioooj.dev/logo.png";
export const DISCORD_INVITE = "https://discord.gg/FufV5PJxC";

/** Ajustes generales del servidor */
export const guildSettings = {
  name: "antonioooj.dev · Comunidad",
  description: "Comunidad de AntonioooJ · webs, aplicaciones web, scripts de FiveM y bots de Discord. Aprende, comparte y sigue los proyectos.",
  verificationLevel: "Medium", // cuenta registrada hace más de 5 min
  explicitContentFilter: "AllMembers",
  defaultMessageNotifications: "OnlyMentions",
  afkTimeout: 900, // 15 min
  community: true, // canales de anuncios seguibles, foros, normas oficiales
};

// ── Idiomas ──────────────────────────────────────────────────
// Cada idioma tiene su rol: con él se ven sus categorías (las de inglés son un clon de las de
// español con la clave «en_<clave>»). Se puede tener uno o los dos. INICIO (normas y
// verificación) y TICKETS son comunes.
export const LANGS = {
  es: { role: "idioma_es", label: "Español", emoji: "<:bandera_es:1578163907447492698>" }, // emoji del servidor
  en: { role: "idioma_en", label: "English", emoji: "<:bandera_uk:1578163886232707223>" },
};
/** Clave del canal gemelo en inglés (anuncios → en_anuncios) */
export const EN = (key) => `en_${key}`;

// ── Categorías de proyectos (novedades, foro de proyectos, avisos) ──
// forum: el foro de PROYECTOS donde van los de esa categoría (uno por tipo)
export const projectCategories = {
  web: { label: "Páginas web", en: "Websites", short: "Web", emoji: "🌐", role: "ping_web", forum: "proy_web" },
  bot: { label: "Bots de Discord", en: "Discord bots", short: "Bot", emoji: "🤖", role: "ping_bots", forum: "proy_bot" },
  fivem: { label: "Scripts de FiveM", en: "FiveM scripts", short: "FiveM", emoji: "🎮", role: "ping_fivem", forum: "proy_fivem" },
  app: { label: "Aplicaciones web", en: "Web apps", short: "App web", emoji: "🧩", role: "ping_apps", forum: "proy_app" },
};

export const updateTypes = {
  lanzamiento: { label: "Lanzamiento", en: "Launch", emoji: "🚀" },
  funcion: { label: "Nueva función", en: "New feature", emoji: "✨", icono: "<:aceptado:1578068275621920920>" },
  mejora: { label: "Mejora", en: "Improvement", emoji: "🛠️" },
  correccion: { label: "Corrección", en: "Fix", emoji: "🐛" },
};

// Estados de /tarea (foro 🗺️・roadmap, solo en español). emoji: los del servidor (<:nombre:id>);
// emojiNombre: emoji del servidor que se busca por su nombre (si aún no existe, se usa `emoji`);
// tag: nombre de la etiqueta del foro (máx. 20 caracteres) · color: barra de la ficha
export const taskStatus = {
  pendiente: { label: "Pendiente", emoji: "<:pendiente:1578068588693159956>", tag: "Pendiente", color: 0xf0b232 }, // en revisión: ámbar
  progreso: { label: "En progreso", emoji: "<:en_progreso:1578087064501616703>", emojiNombre: "en_progreso", tag: "En progreso", color: 0x5865f2 }, // azul
  completado: { label: "Completado", emoji: "<:aceptado:1578068275621920920>", tag: "Completado", color: 0x57f287 }, // verde
};

// Tipos de /publicar (tarjeta en #actualizaciones y en #updates)
export const postTypes = {
  script: { label: "Nuevo script", en: "New script", emoji: "🚀" },
  actualizacion: { label: "Actualización", en: "Update", emoji: "🔄" },
  modificacion: { label: "Modificación", en: "Change", emoji: "🛠️" },
  precio: { label: "Cambio de precio", en: "Price change", emoji: "💰" },
  aviso: { label: "Aviso", en: "Notice", emoji: "📢" },
};

// emoji: unicode (opciones de comandos, que no muestran los del servidor) · icono: el del servidor (fichas y etiquetas)
export const projectStatus = {
  activo: { label: "Activo", en: "Active", emoji: "🟢", icono: "<:aceptado:1578068275621920920>" },
  desarrollo: { label: "En desarrollo", en: "In development", emoji: "🧪", icono: "<:en_progreso:1578087064501616703>" },
  pausado: { label: "Pausado", en: "Paused", emoji: "⏸️" },
};

// ── Roles (de arriba abajo) ──────────────────────────────────
// Estilo AJ: nombres en MAYÚSCULAS con un solo emoji y separadores finos por bloques.
// separator: rol divisor decorativo · group: rol auto-asignable (panel de roles: /panel roles) (label: texto del menú)
const sep = (key, t) => ({ key, name: `────  ${t}  ────`, separator: true });

export const roles = [
  { key: "fundador", name: "👑 DEVELOPER", color: 0xffffff, hoist: true, perms: ["Administrator"] },
  // ve DEVELOPING y gestiona las tareas del roadmap (/tarea y el botón «Aceptar sugerencia»)
  { key: "helper", name: "🛠️ HELPER", color: 0x8f8f8f, hoist: true, perms: ["ManageThreads"] },

  sep("sep_especiales", "ESPECIALES"),
  { key: "partner", name: "🤝 PARTNER", color: 0xd6d6d6, hoist: true },
  { key: "cliente", name: "💼 CLIENTE", color: 0xbababa, hoist: true },

  sep("sep_comunidad", "COMUNIDAD"),
  { key: "miembro", name: "✅ MIEMBRO", color: 0x7a7a7a, hoist: true },

  // dan acceso a las categorías de su idioma (se elige al verificarse)
  sep("sep_idioma", "IDIOMA"),
  { key: "idioma_es", name: "🇪🇸 ESPAÑOL", color: 0x8a8a8a },
  { key: "idioma_en", name: "🇬🇧 ENGLISH", color: 0x8a8a8a },

  sep("sep_avisos", "AVISOS"),
  { key: "ping_anuncios", name: "🔔 ANUNCIOS", label: "Anuncios", group: "avisos", emoji: "🔔", desc: "Anuncios importantes del servidor", en: { label: "Announcements", desc: "Important server announcements" } },
  { key: "ping_fivem", name: "🎮 ACTUALIZACIONES FIVEM", label: "Actualizaciones de FiveM", group: "avisos", emoji: "🎮", desc: "Scripts de FiveM nuevos y actualizados", en: { label: "FiveM updates", desc: "New and updated FiveM scripts" } },
  { key: "ping_web", name: "🌐 ACTUALIZACIONES WEB", label: "Actualizaciones de webs", group: "avisos", emoji: "🌐", desc: "Páginas web nuevas y cambios", en: { label: "Website updates", desc: "New websites and changes" } },
  { key: "ping_apps", name: "🧩 ACTUALIZACIONES APPS", label: "Actualizaciones de apps web", group: "avisos", emoji: "🧩", desc: "Aplicaciones web nuevas y cambios", en: { label: "Web app updates", desc: "New web apps and changes" } },
  { key: "ping_bots", name: "🤖 ACTUALIZACIONES BOTS", label: "Actualizaciones de bots", group: "avisos", emoji: "🤖", desc: "Bots de Discord nuevos y cambios", en: { label: "Bot updates", desc: "New Discord bots and changes" } },
  { key: "ping_eventos", name: "📅 EVENTOS Y SORTEOS", label: "Eventos y sorteos", group: "avisos", emoji: "📅", desc: "Eventos, sorteos y encuestas", en: { label: "Events and giveaways", desc: "Events, giveaways and polls" } },

  sep("sep_intereses", "INTERESES"),
  { key: "int_web", name: "🌐 DESARROLLO WEB", label: "Desarrollo web", group: "intereses", emoji: "🌐", desc: "HTML, CSS, Astro, React…", en: { label: "Web development", desc: "HTML, CSS, Astro, React…" } },
  { key: "int_js", name: "⚛️ JAVASCRIPT", label: "JavaScript", group: "intereses", emoji: "⚛️", desc: "JS, TypeScript, Node", en: { label: "JavaScript", desc: "JS, TypeScript, Node" } },
  { key: "int_python", name: "🐍 PYTHON", label: "Python", group: "intereses", emoji: "🐍", desc: "Python, FastAPI, bots", en: { label: "Python", desc: "Python, FastAPI, bots" } },
  { key: "int_php", name: "🐘 PHP", label: "PHP", group: "intereses", emoji: "🐘", desc: "PHP y backend clásico", en: { label: "PHP", desc: "PHP and classic backend" } },
  { key: "int_fivem", name: "🎮 FIVEM", label: "FiveM", group: "intereses", emoji: "🎮", desc: "Scripts Lua, ESX, QBCore, Qbox", en: { label: "FiveM", desc: "Lua scripts, ESX, QBCore, Qbox" } },
  { key: "int_diseno", name: "🎨 DISEÑO", label: "Diseño", group: "intereses", emoji: "🎨", desc: "UI/UX, Figma, branding", en: { label: "Design", desc: "UI/UX, Figma, branding" } },
  { key: "int_gaming", name: "🕹️ GAMING", label: "Gaming", group: "intereses", emoji: "🕹️", desc: "Jugar con la comunidad", en: { label: "Gaming", desc: "Play with the community" } },
];

// el equipo es solo el rol DEVELOPER (clave «fundador», la de siempre)
export const STAFF = ["fundador"];
export const SUPPORT = [...STAFF];
/** Quien ve DEVELOPING y gestiona las tareas */
export const DEVELOPERS = [...STAFF, "helper"];

// ── Categorías y canales ─────────────────────────────────────
// Servidor minimalista: categorías en mayúsculas sin emoji, pocos canales y cada uno con un
// solo emoji. Sin categoría de staff: el registro (logs, transcripciones y avisos de Discord)
// va en TICKETS, que solo ve el equipo.
// access: inicio · lectura · chat · escaparate · stats · staff · soporte · registros
// type: text (por defecto) · announcement · forum · voice
export const categories = [
  {
    // arriba del todo y común a los dos idiomas: lo que se está haciendo, lo pendiente y lo hecho.
    // Un post por tarea; el estado es su etiqueta, que solo cambia el equipo.
    key: "cat_developing",
    name: "DEVELOPING",
    access: "desarrollo",
    channels: [
      // cómo funciona el sistema de tareas (panel para los helpers)
      { key: "tareas", name: "tareas", topic: "Cómo funciona el sistema de tareas del roadmap." },
      // /resumen publica aquí lo añadido, arreglado y eliminado
      { key: "resumen", name: "resumen", topic: "Resúmenes de cambios: lo añadido, lo arreglado y lo eliminado (/resumen)." },
      {
        key: "roadmap",
        name: "🗺️・roadmap",
        type: "forum",
        access: "desarrollo",
        topic: "Lo pendiente, lo que está en marcha y lo completado. Un post por tarea.",
        // solo los estados (los pone /tarea y el botón de la ficha); emojis del servidor.
        // {nombre|reserva}: emoji del servidor buscado por nombre, o la reserva si aún no existe
        tags: ["<:pendiente:1578068588693159956> Pendiente", "{en_progreso|🔨} En progreso", "<:aceptado:1578068275621920920> Completado"],
        tasks: true,
        moderatedAll: true,
        reaction: "👀",
      },
    ],
  },
  {
    key: "cat_inicio",
    name: "INICIO",
    access: "inicio",
    channels: [
      { key: "normas", name: "📜・normas", topic: "Normas de la comunidad. Se aceptan con el botón de debajo." },
      // solo lo ven quienes aún no están verificados (al verificarse desaparece)
      { key: "verificacion", name: "✅・verificación", access: "verificacion", topic: "Con las normas aceptadas, un botón desbloquea el servidor." },
      { key: "anuncios", name: "📢・anuncios", type: "announcement", access: "lectura", lang: "es", topic: "Anuncios oficiales. Puedes seguir este canal desde tu servidor." },
      {
        key: "novedades",
        name: "🚀・actualizaciones",
        type: "announcement",
        access: "lectura",
        lang: "es",
        topic: "Scripts y proyectos nuevos, actualizaciones, cambios de precio y vídeos.",
      },
    ],
  },
  {
    key: "cat_comunidad",
    lang: "es",
    name: "COMUNIDAD",
    access: "chat",
    channels: [
      { key: "general", name: "💬・general", topic: "Charla general. Preséntate, comenta y sé buena gente." },
      {
        key: "ayuda",
        name: "🆘・ayuda",
        type: "forum",
        topic: "Abre un post por duda. Pega el código (con ```), el error completo y qué has probado. Marca ✅ Resuelto cuando esté.",
        tags: ["🌐 Web", "⚛️ JavaScript", "🐍 Python", "🐘 PHP", "🎮 FiveM / Lua", "🗄️ Bases de datos", "✅ Resuelto"],
        reaction: "👍",
      },
    ],
  },
  {
    key: "cat_proyectos",
    lang: "es",
    name: "PROYECTOS",
    access: "chat",
    channels: [
      // un foro por tipo de proyecto: el staff publica la ficha y la comunidad comenta dentro
      ...[
        ["proy_web", "🌐・webs", "Las webs hechas por AntonioooJ: un post por web con su ficha y su historial de cambios."],
        ["proy_bot", "🤖・bots-discord", "Los bots de Discord: un post por bot con su ficha y su historial de cambios."],
        ["proy_fivem", "🎮・scripts-fivem", "Los scripts de FiveM: un post por script con su ficha y su historial de cambios."],
        ["proy_app", "🧩・apps-web", "Las aplicaciones web: un post por app con su ficha y su historial de cambios."],
      ].map(([key, name, topic]) => ({
        key,
        name,
        type: "forum",
        access: "escaparate",
        topic: topic + " Se puede comentar dentro de cada post.",
        tags: ["<:aceptado:1578068275621920920> Activo", "<:en_progreso:1578087064501616703> En desarrollo", "⏸️ Pausado"],
        moderatedAll: true,
        reaction: "🔥",
        projects: true,
      })),
      {
        key: "sugerencias",
        name: "💡・sugerencias",
        type: "forum",
        topic: "Una sugerencia por post. Explica la idea y por qué mejoraría el servidor o los proyectos. Vota con 👍 / 👎.",
        tags: ["🎮 FiveM", "🌐 Web", "🧩 App web", "🤖 Bot", "💬 Discord", "🟡 En revisión", "✅ Aceptada", "❌ Rechazada"],
        reaction: "👍",
        suggestions: true,
      },
    ],
  },
  {
    // una red por canal: un panel fijo con la info de esa red y, debajo, sus publicaciones nuevas
    key: "cat_contenido",
    lang: "es",
    name: "CONTENIDO",
    access: "lectura",
    channels: [
      { key: "instagram", name: "📸・instagram", topic: "Instagram de antonioooj.dev: webs, scripts y diseño en imágenes." },
      { key: "github", name: "💻・github", topic: "GitHub de antonioooj.dev: repositorios nuevos y versiones publicadas." },
    ],
  },
  {
    // reaprovecha la antigua categoría INFORMACIÓN
    key: "cat_info",
    lang: "es",
    name: "SERVICIOS",
    access: "lectura",
    channels: [
      { key: "tienda", name: "🛒・tienda", topic: "Los scripts de FiveM a la venta: precio, versión y botón para comprarlos en la web." },
      { key: "abrir_ticket", name: "🎫・soporte", topic: "Abre un ticket privado con el equipo." },
    ],
  },
  // ── Clon en inglés (rol 🇬🇧 ENGLISH). Claves «en_<clave del canal en español>» ──
  {
    key: "cat_start",
    name: "START",
    lang: "en",
    access: "lectura",
    channels: [
      { key: "en_anuncios", name: "📢・announcements", type: "announcement", topic: "Official announcements. You can follow this channel from your own server." },
      {
        key: "en_novedades",
        name: "🚀・updates",
        type: "announcement",
        topic: "New scripts and projects, updates, price changes and videos.",
      },
    ],
  },
  {
    key: "cat_community",
    name: "COMMUNITY",
    lang: "en",
    access: "chat",
    channels: [
      { key: "en_general", name: "💬・chat", topic: "General chat. Introduce yourself, share and be nice." },
      {
        key: "en_ayuda",
        name: "🆘・help",
        type: "forum",
        topic: "One post per question. Paste the code (with ```), the full error and what you tried. Tag ✅ Solved when it is.",
        tags: ["🌐 Web", "⚛️ JavaScript", "🐍 Python", "🐘 PHP", "🎮 FiveM / Lua", "🗄️ Databases", "✅ Solved"],
        reaction: "👍",
      },
    ],
  },
  {
    key: "cat_projects",
    name: "PROJECTS",
    lang: "en",
    access: "chat",
    channels: [
      ...[
        ["en_proy_web", "🌐・websites", "Websites made by AntonioooJ: one post per site with its sheet and changelog."],
        ["en_proy_bot", "🤖・discord-bots", "Discord bots: one post per bot with its sheet and changelog."],
        ["en_proy_fivem", "🎮・fivem-scripts", "FiveM scripts: one post per script with its sheet and changelog."],
        ["en_proy_app", "🧩・web-apps", "Web apps: one post per app with its sheet and changelog."],
      ].map(([key, name, topic]) => ({
        key,
        name,
        type: "forum",
        access: "escaparate",
        topic: topic + " You can comment inside each post.",
        tags: ["<:aceptado:1578068275621920920> Active", "<:en_progreso:1578087064501616703> In development", "⏸️ Paused"],
        moderatedAll: true,
        reaction: "🔥",
        projects: true,
      })),
      {
        key: "en_sugerencias",
        name: "💡・suggestions",
        type: "forum",
        topic: "One suggestion per post. Explain the idea and why it would improve the server or the projects. Vote with 👍 / 👎.",
        tags: ["🎮 FiveM", "🌐 Web", "🧩 Web app", "🤖 Bot", "💬 Discord", "🟡 In review", "✅ Accepted", "❌ Rejected"],
        reaction: "👍",
        suggestions: true,
      },
    ],
  },
  {
    key: "cat_content",
    name: "CONTENT",
    lang: "en",
    access: "lectura",
    channels: [
      { key: "en_instagram", name: "📸・instagram", topic: "antonioooj.dev on Instagram: websites, scripts and design in pictures." },
      { key: "en_github", name: "💻・github", topic: "antonioooj.dev on GitHub: new repositories and releases." },
    ],
  },
  {
    key: "cat_services",
    name: "SERVICES",
    lang: "en",
    access: "lectura",
    channels: [
      { key: "en_tienda", name: "🛒・store", topic: "The FiveM scripts for sale: price, version and a button to buy them on the website." },
      { key: "en_abrir_ticket", name: "🎫・support", topic: "Open a private ticket with the team." },
    ],
  },
  {
    key: "cat_tickets",
    name: "TICKETS",
    access: "soporte",
    channels: [
      {
        key: "logs",
        name: "📋・registro",
        access: "registros",
        // los registros del bot van al servidor de registros (más abajo); aquí solo lo que
        // Discord exige dentro del propio servidor: avisos de Comunidad y alertas de AutoMod
        topic: "Avisos de Discord y alertas de AutoMod. Los registros del bot están en el servidor de registros.",
      },
    ],
  },
];

// ── Redes sociales ───────────────────────────────────────────
// Los avisos automáticos leen feeds RSS/Atom. Instagram y TikTok no tienen
// RSS oficial: si quieres avisos, crea un feed (rss.app, RSSHub…) y pega la URL.
export const socials = {
  links: [
    { label: "Web", emoji: "🌐", url: SITE },
    { label: "YouTube", emoji: "🎬", url: "https://www.youtube.com/@antonioooj_dev" },
    { label: "Instagram", emoji: "📸", url: "https://instagram.com/antonioooj.dev" },
    { label: "GitHub", emoji: "💻", url: "https://github.com/antoniooojdev-dev" },
  ],
  feeds: [
    {
      key: "github",
      name: "GitHub",
      emoji: "💻",
      url: "https://github.com/antoniooojdev-dev.atom",
      channel: "github",
      // solo lo importante (repos nuevos y releases): el canal es novedades, sin pushes
      include: /(created a repository|released|published)/i,
    },
    {
      key: "youtube",
      name: "YouTube",
      emoji: "🎬",
      // canal @antonioooj_dev (se puede cambiar con YOUTUBE_FEED en .env)
      url: process.env.YOUTUBE_FEED || "https://www.youtube.com/feeds/videos.xml?channel_id=UCHjQUn1elIj-QlJkvYov_yA",
      channel: "novedades",
      video: true, // enlace suelto para que Discord muestre el reproductor
      backfill: 5, // al estrenar el canal, publica los 5 últimos vídeos (sin mencionar)
    },
    { key: "instagram", name: "Instagram", emoji: "📸", url: process.env.INSTAGRAM_FEED || "", channel: "instagram" },
  ],
  // Directos de Twitch: TWITCH_CLIENT_ID, TWITCH_CLIENT_SECRET y TWITCH_USER en .env
  twitch: { channel: "novedades" },
};

// ── Tipos de ticket ──────────────────────────────────────────
// Emojis propios del servidor principal (subidos el 03-12) para #servicios y los tickets.
export const emojis = {
  comoFunciona: "<:como_funciona:1578162522312413275>",
  presupuesto: "<:presupuesto:1578162579971383336>",
  partnership: "<:partnership:1578162616365490257>",
  paginasWeb: "<:paginas_web:1578162646577057962>",
  scriptsFivem: "<:scripts_fivem:1578162665510010920>",
  botsDiscord: "<:bots_discord:1578162680798126211>",
  normasDiscord: "<:normas_discord:1578163921448341645>",
  aceptoNormas: "<:acepto_normas:1578163934907736204>",
};

export const ticketTypes = {
  soporte: {
    label: "Soporte",
    emoji: "🛠️",
    icono: "<:soporte:1578162549965463734>", // emoji del servidor (solo panel y menú; `emoji` sigue en nombres de canal y formularios)
    desc: "Problemas con un script, una web o el servidor",
    en: { label: "Support", desc: "Problems with a script, a website or the server" },
    fields: [
      { id: "asunto", label: "Asunto", style: "short", max: 100, en: { label: "Subject" } },
      {
        id: "detalle", label: "Explica el problema", style: "paragraph", max: 1500, placeholder: "Qué hacías, qué esperabas y qué ha pasado",
        en: { label: "Describe the problem", placeholder: "What you were doing, what you expected and what happened" },
      },
    ],
  },
  presupuesto: {
    label: "Pedir presupuesto",
    emoji: "💼",
    icono: "<:presupuesto:1578162579971383336>", // emoji del servidor (solo panel y menú; `emoji` sigue en nombres de canal y formularios)
    desc: "Web, app web, script de FiveM o bot a medida",
    en: { label: "Request a quote", desc: "Custom website, web app, FiveM script or bot" },
    fields: [
      {
        id: "tipo", label: "¿Qué necesitas?", style: "short", max: 100, placeholder: "Web, app web, script de FiveM, bot de Discord…",
        en: { label: "What do you need?", placeholder: "Website, web app, FiveM script, Discord bot…" },
      },
      { id: "detalle", label: "Cuéntame la idea", style: "paragraph", max: 1500, en: { label: "Tell me about the idea" } },
      { id: "presupuesto", label: "Presupuesto aproximado", style: "short", max: 60, required: false, placeholder: "Opcional", en: { label: "Approximate budget", placeholder: "Optional" } },
      { id: "plazo", label: "¿Para cuándo?", style: "short", max: 60, required: false, placeholder: "Opcional", en: { label: "Deadline", placeholder: "Optional" } },
    ],
  },
  reporte: {
    label: "Reportar a alguien",
    emoji: "🚨",
    icono: "<:reportar:1578162600611414157>", // emoji del servidor (solo panel y menú; `emoji` sigue en nombres de canal y formularios)
    desc: "Un usuario se salta las normas",
    en: { label: "Report someone", desc: "A user is breaking the rules" },
    fields: [
      { id: "usuario", label: "Usuario reportado", style: "short", max: 100, placeholder: "Nombre o ID", en: { label: "Reported user", placeholder: "Name or ID" } },
      {
        id: "detalle", label: "¿Qué ha pasado?", style: "paragraph", max: 1500, placeholder: "Añade enlaces a los mensajes si puedes",
        en: { label: "What happened?", placeholder: "Add links to the messages if you can" },
      },
    ],
  },
  partner: {
    label: "Partnership / colaboración",
    emoji: "🤝",
    icono: "<:partnership:1578162616365490257>", // emoji del servidor (solo panel y menú; `emoji` sigue en nombres de canal y formularios)
    desc: "Alianzas entre comunidades o colaboraciones",
    en: { label: "Partnership / collaboration", desc: "Community alliances or collaborations" },
    fields: [
      { id: "comunidad", label: "Tu comunidad o proyecto", style: "short", max: 100, en: { label: "Your community or project" } },
      { id: "detalle", label: "Propuesta", style: "paragraph", max: 1500, en: { label: "Proposal" } },
    ],
  },
  otro: {
    label: "Otro",
    emoji: "❓",
    icono: "<:otro:1578162631045546165>", // emoji del servidor (solo panel y menú; `emoji` sigue en nombres de canal y formularios)
    desc: "Cualquier otra cosa",
    en: { label: "Other", desc: "Anything else" },
    fields: [
      { id: "asunto", label: "Asunto", style: "short", max: 100, en: { label: "Subject" } },
      { id: "detalle", label: "Detalle", style: "paragraph", max: 1500, en: { label: "Details" } },
    ],
  },
};

// ── Mensajes programados (días: 0 domingo … 6 sábado) ────────
export const scheduled = [
  { time: "09:30", days: [1], channel: "general", message: "☕ **¡Buen lunes!** ¿En qué estáis trabajando esta semana? Contadlo aquí 👇" },
  { time: "09:30", days: [1], channel: "en_general", message: "☕ **Happy Monday!** What are you working on this week? Tell us here 👇" },
];

// ── Servidor de registros ────────────────────────────────────
// Servidor aparte, solo para el equipo, donde llegan todos los registros del bot (tickets,
// sanciones, entradas y salidas…) en lugar del Discord principal. `npm run registros` lo monta
// y guarda los IDs en data/servidor.json → registros. Todo oculto para @everyone.
// `target`: el destino de sendLog() que escribe en ese canal.
export const registros = {
  guildId: "1578071442929483957",
  name: "antonioooj.dev · Registros",
  categories: [
    {
      key: "reg_cat_tickets",
      name: "TICKETS",
      channels: [
        { key: "reg_tickets", name: "🎫・tickets", target: "ticketLogs", topic: "Tickets abiertos, atendidos y cerrados, con su transcripción." },
      ],
    },
    {
      key: "reg_cat_moderacion",
      name: "MODERACIÓN",
      channels: [
        { key: "reg_sanciones", name: "🛡️・sanciones", target: "modLogs", topic: "Advertencias, mensajes limpiados y avisos del automod del bot." },
        { key: "reg_mensajes", name: "🗑️・mensajes-borrados", target: "messageLogs", topic: "Mensajes borrados en el servidor principal." },
      ],
    },
    {
      key: "reg_cat_miembros",
      name: "MIEMBROS",
      channels: [
        { key: "reg_entradas", name: "👋・entradas-salidas", target: "memberLogs", topic: "Quién entra y quién sale del servidor principal." },
        { key: "reg_verificaciones", name: "✅・verificaciones", target: "logs", topic: "Normas aceptadas y verificaciones." },
      ],
    },
  ],
};
