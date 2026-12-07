// Anuncio de un script de FiveM a la venta en #anuncios (español) y #announcements (inglés),
// con los datos de su ficha de la web (scripts-web.json: npm run scripts-web).
// Se envía por REST, así que puede usarse con el bot encendido en la VM.
//
//   npm run anuncio-script -- inventario --prueba <canalId>   → los dos idiomas en un canal de prueba (sin mención)
//   npm run anuncio-script -- inventario                       → #anuncios y #announcements (con mención y publicado)

import { pathToFileURL } from "node:url";
import { REST, Routes } from "discord.js";
import config from "../config.js";
import { aLaVenta, categoriaDe, cifrasDe, clavesDe, docsDe, nombreDe, precioDe, resumenDe } from "../lib/catalogo.js";
import { box, etiqueta, gallery, h1, linkBtn, row, v2 } from "../lib/ui.js";
import { emojis, projectCategories } from "./plan.js";

const media = (id, ...f) => f.map((x) => `https://antonioooj.dev/fivem/${id}/media/${x}.webp`);
// capturas del juego que acompañan a la portada (3 quedan bien en la galería)
const CAPTURAS = {
  inventario: media("inventario", "inventario_juego", "vestimenta_juego", "suelo"),
  "ropa-barberia-tatuajes": media("ropa-barberia-tatuajes", "tienda_ropa", "barberia", "tatuajes"),
  policia: media("policia", "tablet_sapd", "fivem_calle_control", "fivem_recepcion_comisaria"),
};

const cat = projectCategories.fivem;
export const rolFivem = () => config.ids.roles?.[cat.role];

/** Post del script en el foro (para «Ver post»): db.projects si está, si no ninguno */
export async function postsDe(id) {
  try {
    const { db } = await import("../lib/store.js");
    const p = Object.values(db.projects ?? {}).find((x) => x?.script?.id === id);
    return p ? { es: p.threadId, en: p.threadIdEn } : {};
  } catch {
    return {};
  }
}

/** Tarjeta de lanzamiento de un script (un idioma) */
export function tarjetaScript(s, lang, { ping = false, hilos = {} } = {}) {
  const en = lang === "en";
  const rol = rolFivem();
  const hilo = hilos[lang];
  const cifras = cifrasDe(s, en);
  return v2(
    box([
      gallery(s.portada),
      etiqueta(en ? "🚀 New script" : "🚀 Nuevo script", `${emojis.scriptsFivem} ${en ? cat.en : cat.label}`, ping && rol && `<@&${rol}>`),
      h1(nombreDe(s, en)),
      resumenDe(s, en),
      "---",
      `### ${en ? "WHAT'S INSIDE" : "QUÉ TRAE"}`,
      clavesDe(s, en).map((c) => `- ${c}`).join("\n"),
      cifras && `-# ${cifras}`,
      CAPTURAS[s.id] && gallery(...CAPTURAS[s.id]),
      "---",
      [
        `**${en ? "PRICE" : "PRECIO"}** · ${precioDe(s)}  ·  *${en ? "one-time payment" : "pago único"}*`,
        `**${en ? "VERSION" : "VERSIÓN"}** · \`v${s.version}\``,
        `**FRAMEWORKS** · ${s.frameworks.join("  ·  ")}`,
        `**${en ? "CATEGORY" : "CATEGORÍA"}** · ${categoriaDe(s, en)}`,
      ].join("\n"),
      "---",
      en
        ? "-# Questions before buying? Open a ticket  ·  updates are posted in the script's post"
        : "-# ¿Dudas antes de comprar? Abre un ticket  ·  las actualizaciones salen en el post del script",
    ]),
    row(
      [
        linkBtn(en ? "Buy on the website" : "Comprar en la web", s.link, "🛒"),
        hilo && linkBtn(en ? "View post" : "Ver post", `https://discord.com/channels/${config.ids.guildId}/${hilo}`, "📂"),
        linkBtn(en ? "Docs" : "Documentación", docsDe(s), "📘"),
      ].filter(Boolean),
    ),
  );
}

export const rest = new REST().setToken(process.env.DISCORD_TOKEN);
export const enviar = (canal, cuerpo, roles = []) =>
  rest.post(Routes.channelMessages(canal), {
    body: { ...cuerpo, components: cuerpo.components.map((c) => (c.toJSON ? c.toJSON() : c)), allowed_mentions: { roles } },
  });
export const publicarEn = (canal, id) => rest.post(Routes.channelMessageCrosspost(canal, id)).catch(() => {});

// ── uso directo ──
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const id = args.find((a) => !a.startsWith("--") && !/^\d+$/.test(a));
  const iPrueba = args.indexOf("--prueba");
  const prueba = iPrueba >= 0 ? args[iPrueba + 1] : null;
  const s = aLaVenta().find((x) => x.id === id);
  if (!s) {
    console.error(`«${id}» no está a la venta. Hay: ${aLaVenta().map((x) => x.id).join(", ")}`);
    process.exit(1);
  }
  const hilos = await postsDe(s.id);
  if (prueba) {
    for (const lang of ["es", "en"]) await enviar(prueba, tarjetaScript(s, lang, { hilos }));
    console.log(`Prueba enviada a ${prueba}`);
  } else {
    for (const [lang, key] of [["es", "anuncios"], ["en", "en_anuncios"]]) {
      const canal = config.ids.channels?.[key];
      if (!canal) continue;
      const m = await enviar(canal, tarjetaScript(s, lang, { ping: true, hilos }), rolFivem() ? [rolFivem()] : []);
      await publicarEn(canal, m.id);
      console.log(`${lang} → https://discord.com/channels/${config.ids.guildId}/${canal}/${m.id}`);
    }
  }
  process.exit(0);
}
