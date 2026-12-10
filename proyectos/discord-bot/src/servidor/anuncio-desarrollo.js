// Aviso en #novedades y #updates de que un script de la web está en desarrollo (con el botón a su post
// del foro, si ya lo tiene: npm run scripts-foro -- --solo <id>).
//   node --env-file=.env src/servidor/anuncio-desarrollo.js housing --prueba <canalId>   → los dos idiomas en un canal de prueba
//   node --env-file=.env src/servidor/anuncio-desarrollo.js housing --enviar             → a los canales de verdad (en la VM)
//   node --env-file=.env src/servidor/anuncio-desarrollo.js housing --editar <msgEs> <msgEn> → redibuja un aviso ya enviado

import fs from "node:fs";
import config from "../config.js";
import { tarjeta } from "../commands/publicar.js";
import { REST, Routes } from "discord.js";
import { enviar, postsDe, publicarEn, rolFivem } from "./anuncio-script.js";

const [id, ...args] = process.argv.slice(2);
const iPrueba = args.indexOf("--prueba");
const prueba = iPrueba >= 0 ? args[iPrueba + 1] : null;
const iEditar = args.indexOf("--editar");
const editar = iEditar >= 0 ? { es: args[iEditar + 1], en: args[iEditar + 2] } : null;
if (!id || (!prueba && !editar && !args.includes("--enviar"))) {
  console.error("Usa: anuncio-desarrollo.js <id> --prueba <canalId> | --enviar | --editar <msgEs> <msgEn>");
  process.exit(1);
}
const s = JSON.parse(fs.readFileSync(new URL("./scripts-web.json", import.meta.url), "utf8")).find((x) => x.id === id);
if (!s) throw new Error(`No hay script «${id}» en scripts-web.json`);
const hilos = await postsDe(id);

// textos del aviso (por script)
const TEXTOS = {
  housing: {
    titulo: "Desarrollando: Housing",
    tituloEn: "In development: Housing",
    texto: [
      "Estoy desarrollando un **sistema de viviendas** para **Qbox**:",
      "+ **Panel del staff** para crear casas paso a paso, en interiores **IPL y MLO** del juego",
      "+ **Llaves con permisos** para compartir la casa con quien quieras",
      "+ **Almacén, armario y garaje** con plazas de verdad",
      "+ **Decoración** con más de **700 muebles**, cada uno con su foto",
      "+ Muebles colocados con **flechas y rotación libre**, y se pagan al confirmar",
      "",
      "<:soon:1580709854123794432> Lo verás pronto en la web y en la tienda.",
    ].join("\n"),
    textoEn: [
      "I'm developing a **housing system** for **Qbox**:",
      "+ **Staff panel** to create houses step by step, in the game's **IPL and MLO** interiors",
      "+ **Keys with permissions** to share the house with whoever you want",
      "+ **Storage, wardrobe and garage** with real parking spots",
      "+ **Decoration** with over **700 furniture items**, each with its own photo",
      "+ Furniture placed with **arrows and free rotation**, paid when you confirm",
      "",
      "<:soon:1580709854123794432> It'll be on the website and the store soon.",
    ].join("\n"),
  },
};
const t = TEXTOS[id];
if (!t) throw new Error(`Faltan los textos del aviso de «${id}»`);

const datos = (ping) => ({
  tipo: "aviso",
  categoria: "fivem",
  proyecto: { threadId: hilos.es, threadIdEn: hilos.en },
  imagen: s.portada,
  enlace: s.link,
  ...t,
  nombre: `${s.nombre} · 🧪 En desarrollo`,
  version: null,
  autor: "antoniooojdev",
  at: Date.now(),
  ping: ping ? rolFivem() : null,
});

for (const [lang, key] of [["es", "novedades"], ["en", "en_novedades"]]) {
  const d = datos(!prueba);
  if (lang === "en") d.nombre = `${s.nombreEn} · 🧪 In development`;
  if (prueba) {
    await enviar(prueba, tarjeta(d, lang));
    continue;
  }
  const canal = config.ids.channels?.[key];
  if (editar) {
    const rest = new REST().setToken(process.env.DISCORD_TOKEN);
    const c = tarjeta(d, lang);
    // la fecha de la tarjeta se queda como estaba: la del mensaje original
    await rest.patch(Routes.channelMessage(canal, editar[lang]), {
      body: { components: c.components.map((x) => (x.toJSON ? x.toJSON() : x)), allowed_mentions: { parse: [] } },
    });
    console.log(`${key} ✏️ ${editar[lang]}`);
    continue;
  }
  if (!canal) { console.warn(`Falta ${key}`); continue; }
  const m = await enviar(canal, tarjeta(d, lang), rolFivem() ? [rolFivem()] : []);
  await publicarEn(canal, m.id);
  console.log(`${key} → ${m.id}`);
}
console.log(prueba ? `Prueba enviada a ${prueba}` : "Enviado");
process.exit(0);
