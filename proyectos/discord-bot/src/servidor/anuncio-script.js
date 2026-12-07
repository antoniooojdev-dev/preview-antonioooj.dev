// Anuncio de un script de FiveM a la venta en #anuncios (español) y #announcements (inglés),
// con los datos de su ficha de la web (scripts-web.json: npm run scripts-web).
// Se envía por REST, así que puede usarse con el bot encendido en la VM.
//
//   npm run anuncio-script -- inventario --prueba <canalId>   → los dos idiomas en un canal de prueba (sin mención)
//   npm run anuncio-script -- inventario                       → #anuncios y #announcements (con mención y publicado)

import { readFileSync } from "node:fs";
import { REST, Routes } from "discord.js";
import config from "../config.js";
import { box, etiqueta, gallery, h1, linkBtn, row, v2 } from "../lib/ui.js";
import { emojis, projectCategories } from "./plan.js";

const args = process.argv.slice(2);
const id = args.find((a) => !a.startsWith("--"));
const iPrueba = args.indexOf("--prueba");
const prueba = iPrueba >= 0 ? args[iPrueba + 1] : null;
// post del foro de scripts (para el botón «Ver post»): --hilo <es> <en>
const iHilo = args.indexOf("--hilo");
// por defecto, los posts del foro 🎮・scripts-fivem ya creados (npm run scripts-foro)
const postsForo = { inventario: { es: "1578421666101592207", en: "1578421667972129001" } };
const hilos = iHilo >= 0 ? { es: args[iHilo + 1], en: args[iHilo + 2] } : (postsForo[id] ?? {});

const scripts = JSON.parse(readFileSync(new URL("./scripts-web.json", import.meta.url), "utf8"));
const s = scripts.find((x) => x.id === id);
if (!s) {
  console.error(`No existe el script «${id}». Hay: ${scripts.map((x) => x.id).join(", ")}`);
  process.exit(1);
}
if (s.estado !== "disponible") {
  console.error(`«${s.nombre}» aún no está a la venta en la web.`);
  process.exit(1);
}

// capturas de la propia ficha (carpeta /fivem/<id>/media de la web), además de la portada
const capturas = {
  inventario: ["inventario_juego", "vestimenta_juego", "suelo"].map((f) => `https://antonioooj.dev/fivem/inventario/media/${f}.webp`),
};

const cat = projectCategories.fivem;
const rol = config.ids.roles?.[cat.role];

function tarjeta(lang, ping) {
  const en = lang === "en";
  const nombre = (en && s.nombreEn) || s.nombre;
  const claves = (en ? s.clavesEn : s.claves) ?? [];
  const descuento = s.precioAntes ? Math.round((1 - s.precio / s.precioAntes) * 100) : 0;
  const precio = `${s.precioAntes ? `~~${s.precioAntes} €~~  →  ` : ""}**${s.precio} €**${descuento ? `  ·  \`-${descuento}%\`` : ""}`;
  const hilo = hilos[lang];
  const docs = `https://antonioooj.dev/documentacion/#${s.id}`; // la web cambia de idioma sola
  return v2(
    box([
      gallery(s.portada),
      etiqueta(en ? "🚀 New script" : "🚀 Nuevo script", `${emojis.scriptsFivem} ${en ? cat.en : cat.label}`, ping && rol && `<@&${rol}>`),
      h1(nombre),
      (en && s.resumenEn) || s.resumen,
      "---",
      `### ${en ? "WHAT'S INSIDE" : "QUÉ TRAE"}`,
      claves.map((c) => `- ${c}`).join("\n"),
      capturas[s.id] && gallery(...capturas[s.id]),
      "---",
      [
        `**${en ? "PRICE" : "PRECIO"}** · ${precio}`,
        `**${en ? "VERSION" : "VERSIÓN"}** · \`v${s.version}\``,
        `**FRAMEWORKS** · ${s.frameworks.join("  ·  ")}`,
        `**${en ? "CATEGORY" : "CATEGORÍA"}** · ${(en && s.categoriaEn) || s.categoria}`,
        `**${en ? "RESOURCE" : "RECURSO"}** · \`${s.recurso}\``,
      ].join("\n"),
      "---",
      en
        ? `-# Questions before buying? Open a ticket  ·  updates are posted in the script's post`
        : `-# ¿Dudas antes de comprar? Abre un ticket  ·  las actualizaciones salen en el post del script`,
    ]),
    row(
      [
        linkBtn(en ? "Buy on the website" : "Comprar en la web", s.link, "🛒"),
        hilo && linkBtn(en ? "View post" : "Ver post", `https://discord.com/channels/${config.ids.guildId}/${hilo}`, "📂"),
        linkBtn(en ? "Docs" : "Documentación", docs, "📘"),
      ].filter(Boolean),
    ),
  );
}

const rest = new REST().setToken(process.env.DISCORD_TOKEN);
const enviar = async (canal, cuerpo, roles = []) =>
  rest.post(Routes.channelMessages(canal), { body: { ...cuerpo, components: cuerpo.components.map((c) => c.toJSON()), allowed_mentions: { roles } } });

if (prueba) {
  for (const lang of ["es", "en"]) {
    const m = await enviar(prueba, tarjeta(lang, false));
    console.log(`${lang} → https://discord.com/channels/${m.guild_id ?? "@me"}/${prueba}/${m.id}`);
  }
} else {
  for (const [lang, key] of [["es", "anuncios"], ["en", "en_anuncios"]]) {
    const canal = config.ids.channels?.[key];
    if (!canal) {
      console.error(`Falta el canal ${key} en data/servidor.json`);
      continue;
    }
    const m = await enviar(canal, tarjeta(lang, true), rol ? [rol] : []);
    await rest.post(Routes.channelMessageCrosspost(canal, m.id)).catch(() => {});
    console.log(`${lang} → https://discord.com/channels/${config.ids.guildId}/${canal}/${m.id}`);
  }
}
