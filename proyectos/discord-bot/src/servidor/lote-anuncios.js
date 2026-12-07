// Lote de anuncios del 07-12: lo que va a #anuncios/#announcements y a #novedades/#updates.
//   node --env-file=.env src/servidor/lote-anuncios.js --prueba <canalId>   → todo en un canal de prueba, sin menciones
//   node --env-file=.env src/servidor/lote-anuncios.js --enviar             → a los canales de verdad (ejecutar en la VM:
//                                                                            usa el db.json bueno para los botones «Ver post»)

import config from "../config.js";
import { tarjeta } from "../commands/publicar.js";
import { aLaVenta } from "../lib/catalogo.js";
import { box, etiqueta, gallery, h1, linkBtn, row, v2 } from "../lib/ui.js";
import { enviar, postsDe, publicarEn, rolFivem, tarjetaScript } from "./anuncio-script.js";

const args = process.argv.slice(2);
const iPrueba = args.indexOf("--prueba");
const prueba = iPrueba >= 0 ? args[iPrueba + 1] : null;
if (!prueba && !args.includes("--enviar")) {
  console.error("Usa --prueba <canalId> o --enviar");
  process.exit(1);
}
const ch = (k) => config.ids.channels?.[k];
const rol = (k) => config.ids.roles?.[k];
const script = (id) => aLaVenta().find((s) => s.id === id);

// ── #anuncios ──
const inventario = script("inventario");
const hilosInv = await postsDe("inventario");

/** Anuncio de la tienda nueva */
function tienda(lang, ping) {
  const en = lang === "en";
  const venta = aLaVenta();
  const r = ping && rol("ping_anuncios");
  const canal = ch(en ? "en_tienda" : "tienda");
  return v2(
    box([
      gallery("https://antonioooj.dev/fivem/policia/media/tablet_sapd_promo.webp", "https://antonioooj.dev/fivem/sistema-bandas/media/tablet_bandas_promo.webp"),
      etiqueta(en ? "📢 Announcement" : "📢 Anuncio", r && `<@&${r}>`),
      h1(en ? "New store channel" : "Nuevo canal de tienda"),
      en
        ? `All the **FiveM scripts** for sale are now together in ${canal ? `<#${canal}>` : "#store"}: price, version and a button to buy each one on the website.`
        : `Todos los **scripts de FiveM** a la venta están ahora juntos en ${canal ? `<#${canal}>` : "#tienda"}: precio, versión y un botón para comprar cada uno en la web.`,
      "---",
      venta.map((s) => `- **${en ? s.nombreEn : s.nombre}** · ${s.precioAntes ? `~~${s.precioAntes} €~~ ` : ""}**${s.precio} €**`).join("\n"),
      "---",
      en ? "-# `/script` also shows the catalogue from any channel" : "-# `/script` también enseña el catálogo desde cualquier canal",
    ]),
    canal ? row(linkBtn(en ? "Go to the store" : "Ir a la tienda", `https://discord.com/channels/${config.ids.guildId}/${canal}`, "🛒")) : [],
  );
}

// ── #novedades ──
const ropa = script("ropa-barberia-tatuajes");
const hilosRopa = await postsDe("ropa-barberia-tatuajes");
const proyectoRopa = hilosRopa.es ? { threadId: hilosRopa.es, threadIdEn: hilosRopa.en } : null;
const hilosPol = await postsDe("policia");
const proyectoPol = hilosPol.es ? { threadId: hilosPol.es, threadIdEn: hilosPol.en } : null;
const ahora = Date.now();

const novedadRopa = {
  tipo: "script",
  nombre: ropa.nombre,
  categoria: "fivem",
  proyecto: proyectoRopa,
  version: `v${ropa.version}`,
  precioAntes: ropa.precioAntes,
  precioNuevo: ropa.precio,
  imagen: ropa.portada,
  enlace: ropa.link,
  titulo: "Ropa, barbería y tatuajes, ya a la venta",
  tituloEn: "Clothing, barber and tattoos, now on sale",
  texto: [
    "+ **Ropa**, **barbería** y **tatuajes** en un solo menú, viendo los cambios en tu personaje al momento",
    "+ **30 tiendas** listas para usar en todo el mapa",
    "+ **Conjuntos**: se guardan al comprar y se comparten con un código",
    "+ Barbería con **pelo, barba, cejas y maquillaje**",
    "+ **743 tatuajes** con su imagen, por zona del cuerpo",
    "+ Prendas **reservadas** por trabajo o banda",
    "+ Solo se paga si de verdad **cambias algo**",
  ].join("\n"),
  textoEn: [
    "+ **Clothing**, **barber** and **tattoos** in a single menu, seeing the changes on your character instantly",
    "+ **30 shops** ready to use all over the map",
    "+ **Outfits**: saved when buying and shared with a code",
    "+ Barber with **hair, beard, eyebrows and makeup**",
    "+ **743 tattoos** with their picture, by body zone",
    "+ Items **reserved** by job or gang",
    "+ You only pay if you actually **change something**",
  ].join("\n"),
  autor: "antoniooojdev",
  at: ahora,
};

const novedadPolicia = {
  tipo: "actualizacion",
  nombre: "Sistema de Policía SAPD",
  categoria: "fivem",
  proyecto: proyectoPol,
  imagen: "https://antonioooj.dev/fivem/policia/media/tablet_sapd_promo.webp",
  enlace: "https://antonioooj.dev/servicios/fivem/policia/",
  titulo: "Evidencias, huellas y K9",
  tituloEn: "Evidence, fingerprints and K9",
  texto: [
    "+ **Lector de huellas** en comisaría",
    "+ **Pruebas y evidencias**, con el laboratorio ubicable desde *Gestionar estaciones*",
    "+ Las evidencias de cada ciudadano, también en la **armería**",
    "+ Armas de la armería **por división**: solo las retira quien pertenece a ella",
    "+ Unidad **K9** y helicóptero con **foco** y **rápel**",
    "+ **Megáfono** en los coches patrulla",
    "~ Identificadores de agente y ciudadano en el **registro de multas**",
    "~ Linterna de las armas **más potente**",
    "~ Sonidos reales al **esposar** y del **QRR**, y esposado en el suelo si el jugador está herido",
  ].join("\n"),
  textoEn: [
    "+ **Fingerprint reader** at the station",
    "+ **Evidence system**, with the lab placed from *Manage stations*",
    "+ Each citizen's evidence, also in the **armory**",
    "+ Armory weapons **by division**: only its members can take them",
    "+ **K9** unit and helicopter with **spotlight** and **rappel**",
    "+ **Megaphone** in patrol cars",
    "~ Officer and citizen IDs in the **fines log**",
    "~ **Brighter** weapon flashlight",
    "~ Real sounds when **cuffing** and for **QRR**, and ground cuffing when the player is injured",
  ].join("\n"),
  autor: "antoniooojdev",
  at: ahora,
};

const lote = [
  // [destino es, destino en, constructor(lang, ping), rol a mencionar, publicar]
  ["anuncios", "en_anuncios", (l, p) => tarjetaScript(inventario, l, { ping: p, hilos: hilosInv }), rolFivem()],
  ["anuncios", "en_anuncios", (l, p) => tienda(l, p), rol("ping_anuncios")],
  ["novedades", "en_novedades", (l, p) => tarjeta({ ...novedadRopa, ping: p ? rolFivem() : null }, l), rolFivem()],
  ["novedades", "en_novedades", (l, p) => tarjeta({ ...novedadPolicia, ping: p ? rolFivem() : null }, l), rolFivem()],
];

for (const [es, en, hacer, r] of lote) {
  for (const [lang, key] of [["es", es], ["en", en]]) {
    if (prueba) {
      await enviar(prueba, hacer(lang, false));
      continue;
    }
    const canal = ch(key);
    if (!canal) {
      console.warn(`Falta ${key}`);
      continue;
    }
    const m = await enviar(canal, hacer(lang, true), r ? [r] : []);
    await publicarEn(canal, m.id);
    console.log(`${key} → ${m.id}`);
  }
}
console.log(prueba ? `Prueba enviada a ${prueba} (${lote.length * 2} mensajes)` : "Enviado");
process.exit(0);
