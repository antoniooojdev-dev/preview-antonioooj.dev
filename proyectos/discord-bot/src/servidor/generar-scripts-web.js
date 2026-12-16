// npm run scripts-web (en el PC, Node 22.18+): copia el catálogo de scripts de FiveM de la web
// (src/data/scripts-fivem.ts, precios y versiones de sus fichas y textos en inglés de src/i18n)
// a src/servidor/scripts-web.json, que es lo que usa `npm run scripts-foro` para los posts del
// foro 🎮・scripts-fivem. Vuelve a ejecutarlo cuando cambie algo de un script en la web.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const WEB = path.resolve(aqui, "../../../..");
const SITE = "https://antonioooj.dev";
const desde = (rel) => import(pathToFileURL(path.join(WEB, rel)).href);

const { scriptsFivem, portadaDe } = await desde("src/data/scripts-fivem.ts");
const { servicios } = await desde("src/i18n/textos/servicios.ts");
const { fivem } = await desde("src/i18n/textos/fivem.ts");
const { fichas: textosFichas } = await desde("src/i18n/textos/fichas.ts");
const dict = { ...fivem, ...textosFichas, ...servicios };
// textos cortos que la web no tiene en sus diccionarios
const extraEn = { "con mochila": "with backpack", tiendas: "shops", tatuajes: "tattoos", propio: "built in", interiores: "interiors" };
const en = (t) => dict[t]?.en ?? extraEn[t] ?? t;

// Ficha de venta de los disponibles: título, precio y versión (sin importar el .ts, que
// depende de otros sin extensión)
const fichas = { policia: "policia.ts", "policia-gold": "policia-gold.ts", "sistema-bandas": "bandas.ts", "menu-handling": "handling.ts", inventario: "inventario.ts", housing: "housing.ts", "ropa-barberia-tatuajes": "ropa.ts" };
function ficha(id) {
  if (!fichas[id]) return {};
  const s = fs.readFileSync(path.join(WEB, "src/data", fichas[id]), "utf8");
  // entre comillas puede llevar comas («Ropa, barbería y tatuajes»)
  const campo = (k) => {
    const m = s.match(new RegExp(`\\n  ${k}:\\s*(?:"([^"\\n]+)"|([^,\\n]+)),`));
    return m?.[1] ?? m?.[2];
  };
  return { titulo: campo("titulo"), precio: Number(campo("precio")), precioAntes: Number(campo("precioAntes")), version: campo("version"), tienda: campo("tienda") };
}

function capturas(s) {
  const dir = path.join(WEB, "public/fivem", s.id, "media");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /\.(webp|png|jpe?g)$/i.test(f) && `/fivem/${s.id}/media/${f}` !== s.portada).map((f) => `${SITE}/fivem/${s.id}/media/${f}`);
}

const lista = scriptsFivem.map((s) => {
  const f = ficha(s.id);
  const nombre = f.titulo ?? s.nombre;
  return {
    id: s.id,
    nombre,
    nombreEn: en(nombre) === nombre ? en(s.nombre) : en(nombre),
    estado: s.estado,
    categoria: s.categoria,
    categoriaEn: en(s.categoria),
    recurso: s.recurso,
    resumen: s.resumen,
    resumenEn: en(s.resumen),
    claves: s.claves,
    clavesEn: s.claves.map(en),
    frameworks: s.frameworks,
    precio: f.precio || null,
    precioAntes: f.precioAntes || null,
    version: f.version ?? "",
    // paquete de Tebex (null si aún no está en la tienda)
    tienda: f.tienda ?? null,
    datos: (s.datos ?? []).map((d) => ({ v: d.v, l: d.l, lEn: en(d.l) })),
    // capturas de su carpeta de la web (las que no son la portada), para anuncios y tienda
    capturas: capturas(s),
    portada: SITE + portadaDe(s),
    link: `${SITE}/servicios/fivem/${s.id}/`,
  };
});

const destino = path.join(aqui, "scripts-web.json");
fs.writeFileSync(destino, JSON.stringify(lista, null, 2) + "\n");
for (const s of lista) console.log(`${s.estado === "disponible" ? "🟢" : "🧪"} ${s.nombre} / ${s.nombreEn}${s.precio ? ` · ${s.precio} €` : ""}${s.version ? ` · v${s.version}` : ""}`);
console.log(`→ ${path.relative(WEB, destino)} (${lista.length} scripts)`);
