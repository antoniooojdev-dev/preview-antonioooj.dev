// Mensajes fijos de los canales informativos, en estilo minimalista (componentes v2).
// `npm run setup` los publica y, al volver a ejecutarlo, edita los mismos mensajes.
// Cada panel devuelve un mensaje o una lista de mensajes.

import { ButtonStyle } from "discord.js";
import config from "../config.js";
import { panelMessage as ticketPanel } from "../features/tickets.js";
import { panelMessage as verificationPanel } from "../features/verification.js";
import { panelMessage as rolesPanel } from "../features/selfroles.js";
import { idiomaRow } from "../features/idioma.js";
import { box, btn, h1, h3, linkBtn, MAYUS, row, v2, withThumb } from "../lib/ui.js";
import { EN, emojis as E, LANGS, LOGO, projectCategories, roles as planRoles, SITE, socials, taskStatus } from "./plan.js";

const chan = (key) => (config.ids.channels[key] ? `<#${config.ids.channels[key]}>` : `#${key}`);
const role = (key) => (config.ids.roles[key] ? `<@&${config.ids.roles[key]}>` : key);
const levelRoles = () => planRoles.filter((r) => r.level).sort((a, b) => a.level - b.level);

// ── #normas (el botón de verificación va debajo, fuera del recuadro) ──
// Redactadas en tono enunciativo: describen cómo funciona la comunidad, no dan órdenes.
function normas() {
  const rules = [
    ["Respeto", "Se puede discrepar *sin faltar*. Los insultos, el acoso y la discriminación no tienen cabida."],
    ["Cero spam", "El flood, las cadenas, las menciones masivas y la **publicidad** no están permitidos."],
    ["Contenido", "El contenido NSFW, violento o ilegal no está permitido, __como tampoco los leaks, cracks o recursos robados__."],
    ["Cada cosa en su sitio", `Las dudas de código van en ${chan("ayuda")}, con el **código** y el **error**.`],
    ["Privacidad", "Las contraseñas, los tokens y los datos personales **nunca** se piden ni se comparten."],
    ["Encargos por ticket", `Los presupuestos y los pagos se gestionan __solo__ por ${chan("abrir_ticket")}.`],
    ["Decisión del equipo", "El equipo puede actuar ante cualquier conducta que perjudique a la comunidad."],
  ];
  const rulesEn = [
    ["Respect", "You can disagree *without being rude*. Insults, harassment and discrimination have no place here."],
    ["No spam", "Flooding, chain messages, mass mentions and **advertising** are not allowed."],
    ["Content", "NSFW, violent or illegal content is not allowed, __nor are leaks, cracks or stolen resources__."],
    ["Right place", `Code questions go in ${chan("ayuda")} / ${chan(EN("ayuda"))}, with the **code** and the **error**.`],
    ["Privacy", "Passwords, tokens and personal data are **never** asked for or shared."],
    ["Orders by ticket", `Quotes and payments are handled __only__ through ${chan("abrir_ticket")} / ${chan(EN("abrir_ticket"))}.`],
    ["Team decision", "The team can act on any behaviour that harms the community."],
  ];
  const lista = (r) => r.map(([t, d], i) => `**\`${String(i + 1).padStart(2, "0")}\`  ${MAYUS(t)}**\n${d}`).join("\n\n");
  return v2(
    box([h1("Normas", LANGS.es.emoji), "---", lista(rules)]),
    box([h1("Rules", LANGS.en.emoji), "---", lista(rulesEn)]),
    row(
      btn("verify:normas", "Acepto las normas · I accept the rules", { emoji: E.aceptoNormas, style: ButtonStyle.Success }),
      linkBtn("Discord Guidelines", "https://discord.com/guidelines", E.normasDiscord),
    ),
    // idioma: se guarda ya y se aplica al verificarse
    idiomaRow(),
  );
}

// ── #guía: un recuadro por categoría del servidor + elección de roles ──
// Todo va en un mismo mensaje con varios contenedores (máx. 40 piezas por mensaje).
const GUIA_CATEGORIAS = [
  {
    t: "Inicio",
    canales: [
      ["normas", "Cómo funciona la comunidad. Se aceptan con su botón."],
      ["anuncios", "Avisos **oficiales** del servidor."],
      ["novedades", "Proyectos nuevos y actualizados, **vídeos** y **directos**."],
    ],
  },
  {
    t: "Comunidad",
    canales: [
      ["general", "La charla de siempre. Un buen sitio para **presentarse**."],
      ["ayuda", "Un post por duda, con el **código** y el **error**."],
      ["comandos", "`/nivel`, `/ranking`, `/recordatorio` y las **subidas de nivel**."],
    ],
  },
  {
    t: "Proyectos",
    canales: [
      ["proy_web", "Las **webs**, cada una con su ficha y __su historial__."],
      ["proy_bot", "Los **bots de Discord**."],
      ["proy_fivem", "Los **scripts de FiveM**."],
      ["proy_app", "Las **aplicaciones web**."],
      ["sugerencias", "Ideas para el servidor o los proyectos, con **votos**."],
      ["bugs", "Fallos encontrados, uno por post."],
    ],
  },
  {
    t: "Contenido",
    canales: [
      ["instagram", "Webs, scripts y diseño en **imágenes**."],
      ["tiktok", "**Clips** cortos de lo que se va construyendo."],
      ["github", "**Código**: repositorios nuevos y versiones."],
    ],
  },
  {
    t: "Servicios",
    canales: [
      ["servicios", "Webs, apps, scripts de FiveM y bots **a medida**."],
      ["abrir_ticket", "Tickets **privados** con el equipo: soporte y presupuestos."],
    ],
  },
];

function guia() {
  const cats = Object.values(projectCategories);
  const guide = v2(
    // portada
    box([
      withThumb(
        LOGO,
        h1("Guía"),
        "**Webs**, **aplicaciones web**, **scripts de FiveM** y **bots de Discord**.",
        `-# La comunidad de [antonioooj.dev](${SITE})`,
      ),
      "---",
      [
        "**`01`**  Los **avisos** e **intereses** se eligen al final de esta guía",
        `**\`02\`**  Los proyectos están en ${chan("proy_web")} ${chan("proy_bot")} ${chan("proy_fivem")} ${chan("proy_app")}`,
        `**\`03\`**  La conversación, en ${chan("general")}`,
      ].join("\n"),
    ]),
    // una caja por categoría
    GUIA_CATEGORIAS.map((c) =>
      box([[h3(c.t), ...c.canales.map(([k, d]) => `${chan(k)}\n-# ${d}`)].join("\n")]),
    ),
    // novedades, niveles y redes
    box([
      h3("Novedades", "🚀"),
      `Cada proyecto anuncia sus cambios en ${chan("novedades")}. Solo llegan avisos de lo que se elija:`,
      cats.map((c) => `${c.emoji} **${c.label}** → ${role(c.role)}`).join("\n"),
      "---",
      h3("Niveles", "🏅"),
      `Hablar da **XP** y cada nivel trae su rol:\n${levelRoles()
        .map((r) => `**${r.level}** ${role(r.key)}`)
        .join("  ·  ")}\n-# \`/nivel\` muestra el progreso  ·  \`/ranking\` el top 10`,
      "---",
      row(socials.links.slice(0, 5).map((l) => linkBtn(l.label, l.url, l.emoji))),
    ]),
  );
  return [guide, rolesPanel({ extras: [idiomaRow()] })];
}

// ── #guide (inglés) ──────────────────────────────────────────
const GUIDE_CATEGORIES = [
  { t: "Start", canales: [["normas", "How the community works. Accepted with its button."], [EN("anuncios"), "**Official** server announcements."], [EN("novedades"), "New scripts and projects, updates, **prices**, videos and streams."]] },
  { t: "Community", canales: [[EN("general"), "The usual chat. A good place to **introduce yourself**."], [EN("ayuda"), "One post per question, with the **code** and the **error**."], [EN("comandos"), "`/nivel`, `/ranking`, `/recordatorio` and **level-ups**."]] },
  {
    t: "Projects",
    canales: [
      [EN("proy_web"), "The **websites**, each with its sheet and __changelog__."],
      [EN("proy_bot"), "The **Discord bots**."],
      [EN("proy_fivem"), "The **FiveM scripts**."],
      [EN("proy_app"), "The **web apps**."],
      [EN("sugerencias"), "Ideas for the server or the projects, with **votes**."],
      [EN("bugs"), "Bugs found, one per post."],
    ],
  },
  { t: "Content", canales: [[EN("instagram"), "Websites, scripts and design in **pictures**."], [EN("tiktok"), "Short **clips** of what is being built."], [EN("github"), "**Code**: new repositories and releases."]] },
  { t: "Services", canales: [[EN("servicios"), "Custom websites, apps, FiveM scripts and bots."], [EN("abrir_ticket"), "**Private** tickets with the team: support and quotes."]] },
];

function guide() {
  const cats = Object.values(projectCategories);
  const main = v2(
    box([
      withThumb(LOGO, h1("Guide"), "**Websites**, **web apps**, **FiveM scripts** and **Discord bots**.", `-# The [antonioooj.dev](${SITE}) community`),
      "---",
      [
        "**`01`**  **Pings**, **interests** and **language** are picked at the end of this guide",
        `**\`02\`**  Projects live in ${chan(EN("proy_web"))} ${chan(EN("proy_bot"))} ${chan(EN("proy_fivem"))} ${chan(EN("proy_app"))}`,
        `**\`03\`**  The conversation, in ${chan(EN("general"))}`,
      ].join("\n"),
    ]),
    GUIDE_CATEGORIES.map((c) => box([[h3(c.t), ...c.canales.map(([k, d]) => `${chan(k)}\n-# ${d}`)].join("\n")])),
    box([
      h3("Updates", "🚀"),
      `Every project posts its changes in ${chan(EN("novedades"))}. You only get pinged for what you pick:`,
      cats.map((c) => `${c.emoji} **${c.en}** → ${role(c.role)}`).join("\n"),
      "---",
      h3("Levels", "🏅"),
      `Chatting gives **XP** and every level brings its role:\n${levelRoles()
        .map((r) => `**${r.level}** ${role(r.key)}`)
        .join("  ·  ")}\n-# \`/nivel\` shows your progress  ·  \`/ranking\` the top 10`,
      "---",
      row(socials.links.slice(0, 5).map((l) => linkBtn(l.label, l.url, l.emoji))),
    ]),
  );
  return [main, rolesPanel({ lang: "en", extras: [idiomaRow()] })];
}

// ── #servicios ───────────────────────────────────────────────
function servicios() {
  const items = [
    [E.paginasWeb, "Páginas web", "Negocios, portfolios, reservas y tiendas. **Rápidas** y con **SEO**."],
    ["🧩", "Aplicaciones web", "Paneles de gestión, agendas, áreas de clientes y herramientas internas."],
    [E.scriptsFivem, "Scripts de FiveM", "**ESX**, **QBCore** y **Qbox** con interfaz propia: tablets, trabajos, policía, bandas…"],
    [E.botsDiscord, "Bots de Discord", "Tickets, verificación, niveles, automod… __como el de este servidor__."],
  ];
  return v2(
    box([
      withThumb(LOGO, h1("Servicios", E.presupuesto), "Proyectos **a medida**, del diseño al despliegue.", "-# Con __seguimiento__ y __soporte__ tras la entrega."),
      "---",
      items.map(([e, t, d]) => `${e} **${MAYUS(t)}**
${d}`).join("\n\n"),
      "---",
      h3("Cómo funciona", E.comoFunciona),
      "**`01`** Ticket con tu idea  →  **`02`** Presupuesto *sin compromiso*  →  **`03`** Desarrollo  →  **`04`** Entrega y soporte",
      row(
        btn("ticket:quick:presupuesto", "Pedir presupuesto", { emoji: E.presupuesto, style: ButtonStyle.Primary }),
        btn("ticket:quick:partner", "Colaborar", { emoji: E.partnership }),
        linkBtn("Ver trabajos", SITE, "🌐"),
      ),
    ]),
  );
}

function services() {
  const items = [
    [E.paginasWeb, "Websites", "Businesses, portfolios, bookings and shops. **Fast** and **SEO**-ready."],
    ["🧩", "Web apps", "Management panels, schedules, client areas and internal tools."],
    [E.scriptsFivem, "FiveM scripts", "**ESX**, **QBCore** and **Qbox** with their own UI: tablets, jobs, police, gangs…"],
    [E.botsDiscord, "Discord bots", "Tickets, verification, levels, automod… __like the one in this server__."],
  ];
  return v2(
    box([
      withThumb(LOGO, h1("Services", E.presupuesto), "**Custom** projects, from design to deployment.", "-# With __follow-up__ and __support__ after delivery."),
      "---",
      items.map(([e, t, d]) => `${e} **${MAYUS(t)}**\n${d}`).join("\n\n"),
      "---",
      h3("How it works", E.comoFunciona),
      "**`01`** Ticket with your idea  →  **`02`** Quote, *no commitment*  →  **`03`** Development  →  **`04`** Delivery and support",
      row(
        btn("ticket:quick:presupuesto:en", "Request a quote", { emoji: E.presupuesto, style: ButtonStyle.Primary }),
        btn("ticket:quick:partner:en", "Collaborate", { emoji: E.partnership }),
        linkBtn("See my work", SITE, "🌐"),
      ),
    ]),
  );
}

// ── #comandos ────────────────────────────────────────────────
// Solo los que puede usar cualquiera (los de staff no se anuncian).
function comandos() {
  const grupos = [
    ["Scripts y web", "🛒", [
      ["/script", "Ficha de un script de FiveM: qué incluye, **precio** y enlaces. Sin nombre, el catálogo entero."],
      ["/redes", "La web y las redes de **antonioooj.dev**."],
    ]],
    ["Niveles", "🏅", [
      ["/nivel", "El nivel y la **XP**, propios o de otra persona."],
      ["/ranking", "El **top 10** de la comunidad."],
    ]],
    ["Utilidades", "🧰", [
      ["/recordatorio", "Un aviso por **privado** cuando toque (`crear`, `lista`, `borrar`)."],
      ["/encuesta", "Una votación con **botones** que se cierra sola."],
      ["/ayuda", "Los comandos disponibles para cada persona."],
      ["/ping", "La latencia del bot."],
    ]],
  ];
  return v2(
    box([
      h1("Comandos"),
      "Los comandos del bot se usan en este canal, donde también se anuncian las **subidas de nivel**.",
      ...grupos.flatMap(([t, e, cmds]) => ["---", [h3(t, e), ...cmds.map(([c, d]) => `**\`${c}\`**\n-# ${d}`)].join("\n")]),
    ]),
  );
}

function commands() {
  const grupos = [
    ["Scripts and web", "🛒", [
      ["/script", "A FiveM script sheet: what it includes, **price** and links. Without a name, the whole catalogue."],
      ["/redes", "The website and socials of **antonioooj.dev**."],
    ]],
    ["Levels", "🏅", [
      ["/nivel", "Your level and **XP**, or someone else's."],
      ["/ranking", "The community **top 10**."],
    ]],
    ["Utilities", "🧰", [
      ["/recordatorio", "A **DM** reminder when it is due (`crear`, `lista`, `borrar`)."],
      ["/encuesta", "A poll with **buttons** that closes by itself."],
      ["/ayuda", "The commands available to each person."],
      ["/ping", "The bot latency."],
    ]],
  ];
  return v2(
    box([
      h1("Commands"),
      "Bot commands are used in this channel, where **level-ups** are also announced.",
      "-# The commands are in Spanish, but they work the same.",
      ...grupos.flatMap(([t, e, cmds]) => ["---", [h3(t, e), ...cmds.map(([c, d]) => `**\`${c}\`**\n-# ${d}`)].join("\n")]),
    ]),
  );
}

// ── CONTENIDO: un panel por red ──────────────────────────────
// El enlace sale de socials.links; si una red aún no tiene enlace (TikTok: TIKTOK_URL en .env),
// el panel sale igual pero sin botón. «Llega aquí solo» solo se dice si su feed está configurado.
const red = (label) => socials.links.find((l) => l.label === label)?.url ?? "";
const conFeed = (key) => !!socials.feeds.find((f) => f.key === key)?.url;
const TIKTOK = (process.env.TIKTOK_URL || "").trim();

function panelRed({ titulo, emoji, usuario, intro, apartados, feed, boton, url, en = false }) {
  return v2(
    box([
      withThumb(LOGO, `-# **${emoji} ${MAYUS(titulo)}**${usuario ? `  ·  **${usuario}**` : ""}`, h1(titulo), intro),
      ...apartados.flatMap(([t, e, lineas]) => [
        "---",
        [h3(t, e), ...lineas.map((l, i) => `**\`${String(i + 1).padStart(2, "0")}\`**  ${l}`)].join("\n"),
      ]),
      "---",
      en
        ? feed ? "-# 🔔 Every new post arrives here **automatically**" : "-# Featured posts are shared in this channel"
        : feed ? `-# 🔔 Cada publicación nueva llega **sola** a este canal` : "-# Las publicaciones destacadas se comparten en este canal",
    ]),
    url ? row(linkBtn(boton, url, emoji), linkBtn("antonioooj.dev", SITE, "🌐")) : row(linkBtn("antonioooj.dev", SITE, "🌐")),
  );
}

function instagram() {
  const url = red("Instagram");
  return panelRed({
    titulo: "Instagram",
    emoji: "📸",
    usuario: "@" + (url.split("/").filter(Boolean).pop() || "antonioooj.dev"),
    intro: "El lado **visual** de antonioooj.dev: lo que se diseña y se programa, contado en imágenes.",
    apartados: [
      ["Qué se publica", "🖼️", [
        "**Webs** recién terminadas: portadas, móvil y detalles del diseño",
        "Interfaces de **scripts de FiveM**: tablets, MDT, menús y HUD",
        "El **antes y después** de cada rediseño",
        "Pequeños trucos de **diseño** y desarrollo web",
      ]],
      ["Para quién", "🎯", [
        "Negocios que buscan **web propia** y quieren ver resultados reales",
        "Servidores de **FiveM** que buscan scripts con interfaz cuidada",
      ]],
    ],
    feed: conFeed("instagram"),
    boton: "Seguir en Instagram",
    url,
  });
}

function tiktok() {
  return panelRed({
    titulo: "TikTok",
    emoji: "🎵",
    usuario: TIKTOK ? "@" + TIKTOK.split("@").pop().split(/[/?]/)[0] : "",
    intro: "**Clips cortos** de lo que se va construyendo: del código a la pantalla en segundos.",
    apartados: [
      ["Qué se publica", "🎬", [
        "**Scripts de FiveM** funcionando dentro del juego",
        "**Webs** en movimiento: animaciones, transiciones y versión móvil",
        "**Bots de Discord** en acción, como el de este servidor",
        "El proceso: de la **idea** al resultado final",
      ]],
    ],
    feed: conFeed("tiktok"),
    boton: "Seguir en TikTok",
    url: TIKTOK,
  });
}

function github() {
  const url = red("GitHub");
  return panelRed({
    titulo: "GitHub",
    emoji: "💻",
    usuario: "@" + (url.split("/").filter(Boolean).pop() || "antonioooj"),
    intro: "El **código** detrás de antonioooj.dev: repositorios, versiones y experimentos.",
    apartados: [
      ["Con qué se trabaja", "🧰", [
        "**Webs**: Astro, TypeScript, HTML y CSS a mano",
        "**Backend**: Python con FastAPI y Node.js",
        "**FiveM**: Lua para ESX Legacy, QBCore y Qbox, con interfaces NUI",
        "**Bots**: discord.js y discord.py",
      ]],
      ["Qué llega aquí", "📦", [
        "**Repositorios nuevos** cuando se publican",
        "**Versiones** (releases) de los proyectos",
      ]],
    ],
    feed: conFeed("github"),
    boton: "Ver en GitHub",
    url,
  });
}

function instagramEn() {
  const url = red("Instagram");
  return panelRed({
    en: true,
    titulo: "Instagram",
    emoji: "📸",
    usuario: "@" + (url.split("/").filter(Boolean).pop() || "antonioooj.dev"),
    intro: "The **visual** side of antonioooj.dev: what gets designed and coded, told in pictures.",
    apartados: [
      ["What gets posted", "🖼️", [
        "Freshly finished **websites**: covers, mobile and design details",
        "**FiveM script** interfaces: tablets, MDT, menus and HUD",
        "The **before and after** of every redesign",
        "Small **design** and web development tips",
      ]],
      ["Who it is for", "🎯", [
        "Businesses looking for **their own website** that want to see real results",
        "**FiveM** servers looking for scripts with a polished UI",
      ]],
    ],
    feed: conFeed("instagram"),
    boton: "Follow on Instagram",
    url,
  });
}

function tiktokEn() {
  return panelRed({
    en: true,
    titulo: "TikTok",
    emoji: "🎵",
    usuario: TIKTOK ? "@" + TIKTOK.split("@").pop().split(/[/?]/)[0] : "",
    intro: "**Short clips** of what is being built: from code to screen in seconds.",
    apartados: [
      ["What gets posted", "🎬", [
        "**FiveM scripts** working in game",
        "**Websites** in motion: animations, transitions and mobile",
        "**Discord bots** in action, like the one in this server",
        "The process: from the **idea** to the final result",
      ]],
    ],
    feed: conFeed("tiktok"),
    boton: "Follow on TikTok",
    url: TIKTOK,
  });
}

function githubEn() {
  const url = red("GitHub");
  return panelRed({
    en: true,
    titulo: "GitHub",
    emoji: "💻",
    usuario: "@" + (url.split("/").filter(Boolean).pop() || "antonioooj"),
    intro: "The **code** behind antonioooj.dev: repositories, releases and experiments.",
    apartados: [
      ["Tech stack", "🧰", [
        "**Websites**: Astro, TypeScript, hand-written HTML and CSS",
        "**Backend**: Python with FastAPI and Node.js",
        "**FiveM**: Lua for ESX Legacy, QBCore and Qbox, with NUI interfaces",
        "**Bots**: discord.js and discord.py",
      ]],
      ["What arrives here", "📦", [
        "**New repositories** when they are published",
        "Project **releases**",
      ]],
    ],
    feed: conFeed("github"),
    boton: "See on GitHub",
    url,
  });
}

// ── #tareas (DEVELOPING): guía del sistema de tareas para los helpers ──
function tareas() {
  const e = (k) => taskStatus[k].emoji;
  return v2(
    box([
      h1("Sistema de tareas"),
      `Cada tarea es un **post** de ${chan("roadmap")} con su ficha. Se crean y se mueven con \`/tarea\` y con los botones de la propia ficha.`,
      "---",
      h3("Crear una tarea", "📝"),
      [
        "**`/tarea nueva`**",
        "- **titulo** · el nombre del script que falla",
        "- **descripcion** · __obligatoria__, por guiones: `- no carga el mapa - error en F8`",
        "- **categoria** · opcional (FiveM, Web, App web, Bot o Discord)",
        "-# La tarea nace en **Pendiente**.",
      ].join("\n"),
      "---",
      h3("Estados", "🚦"),
      [
        `${e("pendiente")} **PENDIENTE** · en revisión  ·  ficha en __ámbar__`,
        `${e("progreso")} **EN PROGRESO** · aceptada y en marcha  ·  ficha en __azul__`,
        `${e("completado")} **COMPLETADO** · terminada  ·  ficha en __verde__`,
      ].join("\n"),
      "---",
      h3("Botones de la ficha", "🔘"),
      [
        `**\`01\`**  **Aceptar sugerencia** → pasa a ${e("progreso")} **En progreso**`,
        `**\`02\`**  **Tarea finalizada** → pasa a ${e("completado")} **Completado**  ·  **Añadir tarea** → añade puntos a la descripción`,
        `**\`03\`**  **Volver a en progreso** → se escribe lo que falta (por guiones) y vuelve a ${e("progreso")} **En progreso**`,
        "-# Cada cambio deja un aviso dentro del post con quién lo hizo y cuándo.",
      ].join("\n"),
      "---",
      h3("Cambiar el estado a mano", "🔁"),
      "**`/tarea estado`** · se elige la tarea de la lista, el estado (también para **volver atrás**) y una nota opcional que sale en el post.",
      "---",
      h3("Resumen de cambios", "🧾"),
      [
        `**\`/resumen\`** · publica en ${chan("resumen")} lo que se ha hecho, un recuadro por casilla:`,
        "- <:anadido:1578101870373773403> **añadido** · `- sonido de megáfono - radio nueva`",
        "- <:arreglado:1578101854754185428> **arreglado** · `- el garaje no guardaba`",
        "- <:eliminado:1578101828841775144> **eliminado** · `- mapeado x`",
        "-# Basta con rellenar una.",
      ].join("\n"),
      "---",
      h3("Buenas prácticas", "📌"),
      [
        "- **Una tarea por post**: si falla otra cosa, otra tarea",
        "- Los detalles, capturas y dudas van **dentro del post**",
        "- Un post borrado desaparece de la lista de `/tarea estado`",
      ].join("\n"),
      "---",
      "-# Pueden usarlo los 🛠️ **HELPER** y el equipo.",
    ]),
  );
}

/** canal (key del plano) → función que construye el/los mensaje(s) */
export const paneles = {
  normas,
  guia,
  servicios,
  comandos,
  instagram,
  tiktok,
  github,
  abrir_ticket: () => ticketPanel(),
  verificacion: () => verificationPanel(),
  tareas,
  // gemelos en inglés
  [EN("guia")]: guide,
  [EN("servicios")]: services,
  [EN("comandos")]: commands,
  [EN("instagram")]: instagramEn,
  [EN("tiktok")]: tiktokEn,
  [EN("github")]: githubEn,
  [EN("abrir_ticket")]: () => ticketPanel(undefined, { lang: "en" }),
};

/** Paneles sueltos para /panel */
export const panelesSueltos = { ...paneles, roles: () => rolesPanel({ extras: [idiomaRow()] }) };
