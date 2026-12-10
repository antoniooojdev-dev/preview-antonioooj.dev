// ─────────────────────────────────────────────────────────────
//  Auditoría de traducciones: lista los textos de la web que se quedarían en español
//  al cambiar a inglés o portugués.
//    1. Compila la web antes (npx astro build) para que dist/ esté al día.
//    2. node tools/i18n-auditoria.mjs            -> resumen por página + textos sin traducir
//       node tools/i18n-auditoria.mjs --json     -> lo mismo en JSON (para scripts)
//  Recorre dist/**/*.html igual que src/scripts/i18n.ts (mismos saltos y atributos) y además
//  los textos que los scripts pasan a tr("…") en src/. Lo que sale aquí falta en
//  src/i18n/dict.ts o en src/i18n/textos/*.ts.
// ─────────────────────────────────────────────────────────────

import { build } from "esbuild";
import { parse, walkSync, ELEMENT_NODE, TEXT_NODE } from "ultrahtml";
import { readFileSync, readdirSync, statSync, rmSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const RAIZ = resolve(import.meta.dirname, "..");
const DIST = join(RAIZ, "dist");
const JSON_OUT = process.argv.includes("--json");

// páginas privadas o de pruebas: no se ofrecen en otros idiomas.
// Las webs de ejemplo (CasoLayout: Brasa, Clínica, Forja, Agendo) son negocios ficticios en
// español y no cargan el cambio de idioma; con --casos se revisan también.
const CASOS = /^servicios\/(web\/(brasa|clinica|gym)|app\/agendo)\//;
const IGNORAR = /^(admin|login|pruebas|pruebas1|pruebas-fivem|pruebas-bandas|pruebas-handling|test|demos|fivem|fa)(\/|\.html|$)/;
const CON_CASOS = process.argv.includes("--casos");

// diccionario compilado al vuelo
const tmp = join(RAIZ, "tools", ".i18n-dict.tmp.mjs");
await build({
  entryPoints: [join(RAIZ, "src/i18n/dict.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: tmp,
  alias: { "@": join(RAIZ, "src") },
  logLevel: "silent",
});
const { tieneTraduccion, norm } = await import(pathToFileURL(tmp).href);
rmSync(tmp);

// textos que no hace falta traducir: sin letras, nombres propios/técnicos, código…
const NEUTRO = [
  /^[^\p{L}]*$/u, // solo números/símbolos
  /^[\p{L}\d]{1,2}$/u, // «ES», «EN», «HH»
  /^[@#/.~]|^[\w./-]+\.(lua|js|ts|php|json|cfg|sql|png|webp|es)$/, // rutas, alias, archivos, dominios
  /^[a-z]+[_\d][a-z0-9_]*$|^[a-z]+-[a-z]+$/, // identificadores (antoniooojdev_police, baller5, aj-lang)
];
const MARCAS = new Set(
  "AntonioooJ, AntonioooJ.dev, ESX, ESX Legacy, QBCore, Qbox, FiveM, Discord, Tebex, GitHub, YouTube, Instagram, TikTok, LinkedIn, X, MDT, SAPD, LSPD, HUD, NUI, JavaScript, TypeScript, HTML, CSS, PHP, Python, FastAPI, Astro, React, Vue, Node.js, MySQL, MariaDB, oxmysql, ox_lib, ox_target, ox_inventory, qb-target, Lua, Three.js, GSAP, Tailwind, Tauri, Rust, Linux, Windows, Google Cloud, Cloudflare, Stripe, PayPal, Bizum, Email, WhatsApp, Telegram, ES, EN, PT, FR"
    .split(", "),
);
// textos que se escriben igual en los tres idiomas (nombres propios, términos técnicos, unidades)
const IGUALES = new Set([
  "Admin", "Chat", "Chats", "Tickets", "GIF", "Esc", "BOT", "REC", "Resource Monitor", "API REST", "FiveM API",
  "HTML5", "CSS3", "Laravel", "SQLite", "Git", "Docker", "Vercel", "Figma", "Global Privacy Control",
  "Admincar", "Agendo", "AntonioooJ Dev", "Español", "English", "Français", "Brasa & Olivo", "Clínica Alba",
  "Forja Training Club", "Navaja & Peine", "FisioCentro", "Node.js · JavaScript · discord.js",
  "HTML · CSS · JavaScript · FiveM API", "ESX Legacy + oxmysql", "200 OK", "Chat · AntonioooJ", "🌐 tusitio.es",
  // etiquetas técnicas en minúscula (rutas de demo, claves, canales de Discord, columnas)
  "php", "lua", "frontend", "backend", "gaming", "chat", "cookies", "theme", "stack", "app", "general", "clips",
  "legal", "documentacion", "cfg", "README.md",
  "memes", "casino", "discord", "tickets", "bot", "roles", "fivem", "valorant", "cpu", "mem", "pack", "mantenimiento",
]);
const UNIDADES = /^[\d.,\s/$€%-]+\s*(ms|MiB|GB|MB|KB|km\/h|m|L\/s|\/L|L|h|XP|running)?$/;
const neutro = (s) =>
  IGUALES.has(s) ||
  UNIDADES.test(s) ||
  s.includes("data-") || // atributo mal cortado por el parser
  /^[\w.-]+@[\w.-]+$|^https?:\/\/|^in\/|^service\.\w+$|^antonioooj\.dev \/|^[\w-]+-(logs|tickets|bot)$|^(mod|logs)-[\w-]+$/.test(s) ||
  /^v\d+\.\d+\.\d+$|^\w+ · v\d+\.\d+\.\d+$/.test(s) ||
  /^FiveM · [\w-]+\.mp4$|^\S+ \/\S+( \d+)?$|^\d+ \/ \d+ XP$/u.test(s) || NEUTRO.some((r) => r.test(s)) || MARCAS.has(s) || s.split(/\s*[·,/+&|]\s*/).every((p) => MARCAS.has(p) || /^[^\p{L}]*$/u.test(p));

const SALTA_TAG = new Set(["script", "style", "code", "pre", "textarea", "svg", "noscript", "template"]);
const SALTA_ATTR = ["data-no-i18n", "data-b", "data-pr-split"];
const ATRIBUTOS = ["aria-label", "title", "placeholder", "alt"];

/** recorre el árbol a mano para poder cortar ramas enteras (lo que i18n.ts no toca) */
function recorrer(nodo, fuera) {
  for (const h of nodo.children ?? []) {
    if (h.type === TEXT_NODE) {
      fuera.push(h.value);
    } else if (h.type === ELEMENT_NODE) {
      const a = h.attributes ?? {};
      if (SALTA_TAG.has(h.name) || SALTA_ATTR.some((x) => x in a)) continue;
      if ("data-i18n-words" in a) {
        fuera.push(a["data-i18n-words"]);
        continue;
      }
      for (const at of ATRIBUTOS) if (at in a && a[at]) fuera.push(a[at]);
      if (h.name === "title") {
        fuera.push(h.children?.map((c) => c.value ?? "").join(""));
        continue;
      }
      recorrer(h, fuera);
    }
  }
}

const decodificar = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));

function* html(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) yield* html(p);
    else if (f.endsWith(".html")) yield p;
  }
}

const faltan = new Map(); // texto -> Set(páginas)
const anotar = (texto, donde) => {
  const n = norm(decodificar(texto ?? ""));
  if (!n || neutro(n) || tieneTraduccion(n)) return;
  if (!faltan.has(n)) faltan.set(n, new Set());
  faltan.get(n).add(donde);
};

for (const f of html(DIST)) {
  const rel = relative(DIST, f).replace(/\\/g, "/");
  if (IGNORAR.test(rel) || (!CON_CASOS && CASOS.test(rel))) continue;
  const pagina = "/" + rel.replace(/index\.html$/, "").replace(/\.html$/, "");
  const textos = [];
  recorrer(parse(readFileSync(f, "utf8")), textos);
  for (const t of textos) anotar(t, pagina);
}

// tr("…") / tr('…') / tr(`…` sin ${}) en los scripts y componentes
function* fuentes(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) yield* fuentes(p);
    else if (/\.(ts|astro|js|mjs)$/.test(f) && !p.includes(join("src", "i18n"))) yield p;
  }
}
for (const f of fuentes(join(RAIZ, "src"))) {
  const src = readFileSync(f, "utf8");
  for (const m of src.matchAll(/\btr\(\s*(["'`])((?:\\.|(?!\1)[^\\])*)\1\s*\)/g)) {
    if (m[1] === "`" && m[2].includes("${")) continue;
    anotar(m[2].replace(/\\(.)/g, "$1"), "js:" + relative(RAIZ, f).replace(/\\/g, "/"));
  }
}

const lista = [...faltan].map(([texto, paginas]) => ({ texto, paginas: [...paginas].sort() }));
if (JSON_OUT) {
  console.log(JSON.stringify(lista, null, 2));
} else {
  const porPagina = new Map();
  for (const { texto, paginas } of lista) for (const p of paginas) porPagina.set(p, (porPagina.get(p) ?? 0) + 1);
  console.log(`Textos sin traducir: ${lista.length}\n`);
  for (const [p, n] of [...porPagina].sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${p}`);
  console.log("");
  for (const { texto, paginas } of lista) console.log(`- ${JSON.stringify(texto)}  [${paginas.slice(0, 3).join(", ")}${paginas.length > 3 ? ", …" : ""}]`);
}
