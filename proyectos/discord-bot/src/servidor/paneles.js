// Mensajes fijos de los canales informativos, en estilo minimalista (componentes v2).
// `npm run setup` los publica y, al volver a ejecutarlo, edita los mismos mensajes.
// Cada panel devuelve un mensaje o una lista de mensajes.

import { ButtonStyle } from "discord.js";
import config from "../config.js";
import { panelMessage as ticketPanel } from "../features/tickets.js";
import { panelMessage as verificationPanel } from "../features/verification.js";
import { panelMessage as rolesPanel } from "../features/selfroles.js";
import { idiomaRow } from "../features/idioma.js";
import { box, btn, etiqueta, gallery, h1, h2, h3, linkBtn, MAYUS, row, v2, withButton, withThumb } from "../lib/ui.js";
import { aLaVenta, cifrasDe, clavesDe, categoriaDe, docsDe, enDesarrollo, nombreDe, precioDe, resumenDe } from "../lib/catalogo.js";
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
      ["novedades", "Scripts y proyectos nuevos, **actualizaciones** y vídeos."],
    ],
  },
  {
    t: "Comunidad",
    canales: [
      ["general", "La charla de siempre. Un buen sitio para **presentarse**."],
      ["ayuda", "Un post por duda, con el **código** y el **error**."],
      ["comandos", "`/script`, `/recordatorio`, `/encuesta` y las **subidas de nivel**."],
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
      ["github", "**Código**: repositorios nuevos y versiones."],
    ],
  },
  {
    t: "Servicios",
    canales: [
      ["servicios", "Webs, apps, scripts de FiveM, bots y mantenimiento, con **precios**."],
      ["tienda", "Los **scripts de FiveM** a la venta, listos para comprar."],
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
        .join("  ·  ")}\n-# Las subidas de nivel se anuncian en ${chan("comandos")}`,
      "---",
      row(socials.links.slice(0, 5).map((l) => linkBtn(l.label, l.url, l.emoji))),
    ]),
  );
  return [guide, rolesPanel({ extras: [idiomaRow()] })];
}

// ── #guide (inglés) ──────────────────────────────────────────
const GUIDE_CATEGORIES = [
  { t: "Start", canales: [["normas", "How the community works. Accepted with its button."], [EN("anuncios"), "**Official** server announcements."], [EN("novedades"), "New scripts and projects, **updates** and videos."]] },
  { t: "Community", canales: [[EN("general"), "The usual chat. A good place to **introduce yourself**."], [EN("ayuda"), "One post per question, with the **code** and the **error**."], [EN("comandos"), "`/script`, `/reminder`, `/poll` and **level-ups**."]] },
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
  { t: "Content", canales: [[EN("instagram"), "Websites, scripts and design in **pictures**."], [EN("github"), "**Code**: new repositories and releases."]] },
  { t: "Services", canales: [[EN("servicios"), "Websites, apps, FiveM scripts, bots and maintenance, with **prices**."], [EN("tienda"), "The **FiveM scripts** for sale, ready to buy."], [EN("abrir_ticket"), "**Private** tickets with the team: support and quotes."]] },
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
        .join("  ·  ")}\n-# Level-ups are announced in ${chan(EN("comandos"))}`,
      "---",
      row(socials.links.slice(0, 5).map((l) => linkBtn(l.label, l.url, l.emoji))),
    ]),
  );
  return [main, rolesPanel({ lang: "en", extras: [idiomaRow()] })];
}

// ── #servicios ───────────────────────────────────────────────
// Un apartado por servicio con su precio (los mismos de la web) y un botón a su página.
const desde = () => Math.min(...aLaVenta().map((s) => s.precio).filter(Boolean));
const SERVICIOS = [
  {
    e: () => E.paginasWeb, url: "/servicios/web/",
    es: ["Páginas web", "Negocios, portfolios, reservas y tiendas. **Rápidas**, adaptadas a móvil y con **SEO**.", "**Presupuesto cerrado** antes de empezar"],
    en: ["Websites", "Businesses, portfolios, bookings and shops. **Fast**, mobile-ready and **SEO**-friendly.", "**Fixed quote** before starting"],
  },
  {
    e: () => "🧩", url: "/servicios/app/",
    es: ["Aplicaciones web", "Paneles de gestión, agendas, áreas de clientes y herramientas internas.", "**Por fases**, con entregas cada semana"],
    en: ["Web apps", "Management panels, schedules, client areas and internal tools.", "**In phases**, with weekly deliveries"],
  },
  {
    e: () => E.scriptsFivem, url: "/servicios/fivem/",
    es: ["Scripts de FiveM", "**ESX**, **QBCore** y **Qbox** con interfaz propia: policía, bandas, inventario, ropa…", () => `**A la venta** desde **${desde()} €** en ${chan("tienda")}  ·  o **a medida**`],
    en: ["FiveM scripts", "**ESX**, **QBCore** and **Qbox** with their own UI: police, gangs, inventory, clothing…", () => `**For sale** from **${desde()} €** in ${chan(EN("tienda"))}  ·  or **custom-made**`],
  },
  {
    e: () => E.botsDiscord, url: "/servicios/discord/",
    es: ["Bots de Discord", "__Este mismo bot__ en tu servidor, con tu nombre, avatar y colores y solo los módulos que elijas.", "**25 €** el primer mes (5 comandos incluidos)  ·  después **10 €/mes**"],
    en: ["Discord bots", "__This very bot__ in your server, with your name, avatar and colours and only the modules you pick.", "**25 €** the first month (5 commands included)  ·  then **10 €/month**"],
  },
  {
    e: () => "🛡️", url: "/servicios/mantenimiento/",
    es: ["Mantenimiento web", "Vigilancia 24/7, copias diarias, actualizaciones, seguridad y cambios pequeños cada mes.", "**Cuota mensual fija**, sin permanencia"],
    en: ["Website maintenance", "24/7 monitoring, daily backups, updates, security and small changes every month.", "**Fixed monthly fee**, no lock-in"],
  },
];

function panelServicios(en) {
  const L = en ? "en" : "es";
  const tx = (v) => (typeof v === "function" ? v() : v);
  return v2(
    box([
      withThumb(
        LOGO,
        h1(en ? "Services" : "Servicios", E.presupuesto),
        en ? "**Custom** projects, from design to deployment." : "Proyectos **a medida**, del diseño al despliegue.",
        en ? "-# With __follow-up__ and __support__ after delivery." : "-# Con __seguimiento__ y __soporte__ tras la entrega.",
      ),
      ...SERVICIOS.flatMap((s) => {
        const [titulo, desc, precio] = s[L];
        return ["---", withButton(linkBtn(en ? "See" : "Ver", SITE + s.url), `${s.e()} **${MAYUS(titulo)}**`, desc, `-# ${tx(precio)}`)];
      }),
      "---",
      h3(en ? "How it works" : "Cómo funciona", E.comoFunciona),
      en
        ? "**`01`** Ticket with your idea  →  **`02`** Quote, *no commitment*  →  **`03`** Development  →  **`04`** Delivery and support"
        : "**`01`** Ticket con tu idea  →  **`02`** Presupuesto *sin compromiso*  →  **`03`** Desarrollo  →  **`04`** Entrega y soporte",
      row(
        btn(`ticket:quick:presupuesto${en ? ":en" : ""}`, en ? "Request a quote" : "Pedir presupuesto", { emoji: E.presupuesto, style: ButtonStyle.Primary }),
        btn(`ticket:quick:partner${en ? ":en" : ""}`, en ? "Collaborate" : "Colaborar", { emoji: E.partnership }),
        linkBtn(en ? "See my work" : "Ver trabajos", `${SITE}/#proyectos`, "🌐"),
      ),
    ]),
  );
}
const servicios = () => panelServicios(false);
const services = () => panelServicios(true);

// ── #tienda: los scripts a la venta (uno por mensaje) y los que están en camino ──
function panelTienda(en) {
  const venta = aLaVenta();
  const pronto = enDesarrollo();
  const cabecera = v2(
    box([
      withThumb(
        LOGO,
        h1(en ? "Store" : "Tienda", "🛒"),
        en ? `The **FiveM scripts** for sale: **${venta.length}** ready to install.` : `Los **scripts de FiveM** a la venta: **${venta.length}** listos para instalar.`,
        en ? "-# One-time payment  ·  own interface  ·  Spanish and English included" : "-# Pago único  ·  interfaz propia  ·  en español e inglés",
      ),
      "---",
      en
        ? `**\`01\`**  Pick a script and press **Buy on the website**\n**\`02\`**  Questions before buying? Open a ticket in ${chan(EN("abrir_ticket"))}\n**\`03\`**  Its updates are posted in ${chan(EN("proy_fivem"))}`
        : `**\`01\`**  Elige un script y pulsa **Comprar en la web**\n**\`02\`**  ¿Dudas antes de comprar? Abre un ticket en ${chan("abrir_ticket")}\n**\`03\`**  Sus actualizaciones salen en ${chan("proy_fivem")}`,
    ]),
  );
  const fichas = venta.map((s) => {
    const cifras = cifrasDe(s, en);
    return v2(
      box([
        gallery(s.portada),
        etiqueta(`${E.scriptsFivem} ${categoriaDe(s, en)}`, `\`v${s.version}\``, s.frameworks.join(" · ")),
        h2(nombreDe(s, en)),
        resumenDe(s, en),
        clavesDe(s, en).map((c) => `- ${c}`).join("\n"),
        cifras && `-# ${cifras}`,
        "---",
        `**${en ? "PRICE" : "PRECIO"}** · ${precioDe(s)}`,
        row(linkBtn(en ? "Buy on the website" : "Comprar en la web", s.link, "🛒"), linkBtn(en ? "Docs" : "Documentación", docsDe(s), "📘")),
      ]),
    );
  });
  const proximamente = pronto.length
    ? v2(
        box([
          h3(en ? "Coming soon" : "Próximamente", "🔜"),
          pronto.map((s) => `- **${nombreDe(s, en)}**  ·  ${categoriaDe(s, en)}`).join("\n"),
          `-# ${en ? `Follow their progress in ${chan(EN("proy_fivem"))}` : `Sigue su avance en ${chan("proy_fivem")}`}  ·  <t:${Math.floor(Date.now() / 1000)}:D>`,
        ]),
      )
    : null;
  return [cabecera, ...fichas, proximamente].filter(Boolean);
}

// ── #comandos ────────────────────────────────────────────────
// Solo los que puede usar cualquiera (los de staff no se anuncian).
// Los nombres en inglés son los que Discord muestra a quien lo tiene en inglés.
function panelComandos(en) {
  const grupos = en
    ? [
        ["Scripts and web", "🛒", [
          ["/script", "A FiveM script for sale: what it includes, **price** and links. Without a name, the whole catalogue."],
          ["/socials", "The website and socials of **antonioooj.dev**."],
        ]],
        ["Utilities", "🧰", [
          ["/reminder", "A **DM** reminder when it is due (`create`, `list`, `clear`)."],
          ["/poll", "A poll with **buttons** that closes by itself."],
          ["/help", "The commands available to each person."],
          ["/ping", "The bot latency."],
        ]],
      ]
    : [
        ["Scripts y web", "🛒", [
          ["/script", "Ficha de un script de FiveM a la venta: qué incluye, **precio** y enlaces. Sin nombre, el catálogo entero."],
          ["/redes", "La web y las redes de **antonioooj.dev**."],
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
      h1(en ? "Commands" : "Comandos"),
      en
        ? "Bot commands are used in this channel, where **level-ups** are also announced."
        : "Los comandos del bot se usan en este canal, donde también se anuncian las **subidas de nivel**.",
      en ? "-# With Discord in Spanish they show up as `/redes`, `/recordatorio`, `/encuesta` and `/ayuda`." : null,
      ...grupos.flatMap(([t, e, cmds]) => ["---", [h3(t, e), ...cmds.map(([c, d]) => `**\`${c}\`**\n-# ${d}`)].join("\n")]),
    ]),
  );
}
const comandos = () => panelComandos(false);
const commands = () => panelComandos(true);

// ── CONTENIDO: un panel por red ──────────────────────────────
// El enlace sale de socials.links. «Llega aquí solo» solo se dice si su feed está configurado.
const red = (label) => socials.links.find((l) => l.label === label)?.url ?? "";
const conFeed = (key) => !!socials.feeds.find((f) => f.key === key)?.url;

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
        ? feed ? "-# 🔔 Every new post arrives here **automatically**" : "-# Follow it so you don't miss anything new"
        : feed ? `-# 🔔 Cada publicación nueva llega **sola** a este canal` : "-# Síguelo para no perderte nada nuevo",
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
  github,
  abrir_ticket: () => ticketPanel(),
  verificacion: () => verificationPanel(),
  tareas,
  tienda: () => panelTienda(false),
  // gemelos en inglés
  [EN("guia")]: guide,
  [EN("servicios")]: services,
  [EN("comandos")]: commands,
  [EN("instagram")]: instagramEn,
  [EN("github")]: githubEn,
  [EN("abrir_ticket")]: () => ticketPanel(undefined, { lang: "en" }),
  [EN("tienda")]: () => panelTienda(true),
};

/** Paneles sueltos para /panel */
export const panelesSueltos = { ...paneles, roles: () => rolesPanel({ extras: [idiomaRow()] }) };

// ── Guías fijadas de los foros (un post fijado y cerrado arriba de cada foro) ──
// npm run paneles -- --foros publica o edita estos posts (ids en data/servidor.json → messages.guia_<foro>).
const paso = (lineas) => lineas.map((l, i) => `**\`${String(i + 1).padStart(2, "0")}\`**  ${l}`).join("\n");
const GUIAS_FORO = {
  ayuda: {
    es: {
      titulo: "📌 Cómo pedir ayuda",
      intro: "Un sitio para **dudas de código**: webs, JavaScript, Python, PHP, FiveM/Lua y bases de datos.",
      pasos: [
        "**Un post por duda**, con un título claro · *«Error al guardar el inventario en Qbox»*",
        "Pega el **código** en un bloque de código y el **error completo** (F8, consola del servidor o del navegador)",
        "Cuenta **qué esperabas**, **qué pasa** y **qué has probado** ya",
        "Ponle su **etiqueta** (Web, JavaScript, Python, PHP, FiveM / Lua, Bases de datos)",
        "Cuando se resuelva, márcalo con **Resuelto** para que sirva a otros",
      ],
      pie: () => `-# ¿Problema con un script **comprado**? Mejor un ticket en ${chan("abrir_ticket")}  ·  nunca compartas tokens ni contraseñas`,
    },
    en: {
      titulo: "📌 How to ask for help",
      intro: "A place for **code questions**: websites, JavaScript, Python, PHP, FiveM/Lua and databases.",
      pasos: [
        "**One post per question**, with a clear title · *“Error saving the inventory on Qbox”*",
        "Paste the **code** in a code block and the **full error** (F8, server or browser console)",
        "Tell us **what you expected**, **what happens** and **what you already tried**",
        "Add its **tag** (Web, JavaScript, Python, PHP, FiveM / Lua, Databases)",
        "Once it's solved, tag it **Solved** so it helps others",
      ],
      pie: () => `-# A problem with a script you **bought**? Better open a ticket in ${chan(EN("abrir_ticket"))}  ·  never share tokens or passwords`,
    },
  },
  sugerencias: {
    es: {
      titulo: "📌 Cómo sugerir algo",
      intro: "Ideas para el **servidor** o para los **proyectos**: scripts, webs, el bot…",
      pasos: [
        "**Una idea por post**: si tienes dos, dos posts",
        "Explica **qué** propones y **por qué** mejoraría las cosas",
        "Ponle la **etiqueta** de lo que trata (FiveM, Web, App web, Bot, Discord)",
        "Busca antes por si **ya existe**: mejor votar la que hay que repetirla",
        "Vota las que te gusten con una **reacción**",
      ],
      estados: "**En revisión** · **Aceptada** · **Rechazada** · los pone el equipo",
      pie: () => "-# Las más votadas se miran primero",
    },
    en: {
      titulo: "📌 How to suggest something",
      intro: "Ideas for the **server** or the **projects**: scripts, websites, the bot…",
      pasos: [
        "**One idea per post**: two ideas, two posts",
        "Explain **what** you propose and **why** it would make things better",
        "Add the **tag** of what it's about (FiveM, Web, Web app, Bot, Discord)",
        "Search first in case it **already exists**: better to vote it than repeat it",
        "Vote the ones you like with a **reaction**",
      ],
      estados: "**In review** · **Accepted** · **Rejected** · set by the team",
      pie: () => "-# The most voted ones are looked at first",
    },
  },
  bugs: {
    es: {
      titulo: "📌 Cómo reportar un fallo",
      intro: "Fallos de los **scripts**, las **webs**, las **apps** o el **bot**. Un fallo por post.",
      pasos: [
        "**Qué hacías** cuando pasó",
        "**Qué esperabas** que pasara",
        "**Qué pasó** en realidad (con el error de F8 o de la consola si lo hay)",
        "**Capturas o vídeo** si se puede",
        "**Versión** del script y **framework** (ESX, QBCore o Qbox)",
      ],
      estados: "**Crítico** · **Confirmado** · **Arreglado** · los pone el equipo",
      pie: () => `-# Un fallo de **seguridad** nunca va aquí: abre un ticket en ${chan("abrir_ticket")}`,
    },
    en: {
      titulo: "📌 How to report a bug",
      intro: "Bugs in the **scripts**, **websites**, **apps** or the **bot**. One bug per post.",
      pasos: [
        "**What you were doing** when it happened",
        "**What you expected** to happen",
        "**What actually happened** (with the F8 or console error if there is one)",
        "**Screenshots or video** if possible",
        "Script **version** and **framework** (ESX, QBCore or Qbox)",
      ],
      estados: "**Critical** · **Confirmed** · **Fixed** · set by the team",
      pie: () => `-# A **security** issue never goes here: open a ticket in ${chan(EN("abrir_ticket"))}`,
    },
  },
};

/** foro (key del plano) → { nombre del post, mensaje } */
export const guiasForo = Object.fromEntries(
  Object.entries(GUIAS_FORO).flatMap(([key, g]) =>
    ["es", "en"].map((lang) => {
      const x = g[lang];
      const en = lang === "en";
      return [
        en ? EN(key) : key,
        () => ({
          nombre: x.titulo,
          mensaje: v2(
            box([
              h1(x.titulo.replace(/^📌 /, ""), "📌"),
              x.intro,
              "---",
              h3(en ? "Before posting" : "Antes de publicar"),
              paso(x.pasos),
              x.estados && "---",
              x.estados && `${en ? "**STATUS**" : "**ESTADO**"} · ${x.estados}`,
              "---",
              x.pie(),
            ]),
          ),
        }),
      ];
    }),
  ),
);
