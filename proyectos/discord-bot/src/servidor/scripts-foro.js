// npm run scripts-foro: un post por cada script de FiveM de la web (src/servidor/scripts-web.json,
// que genera `npm run scripts-web` en el PC) en 🎮・scripts-fivem y su espejo en 🎮・fivem-scripts,
// con su ficha (resumen, puntos clave, frameworks, precio y versión o «Próximamente»), su imagen
// y el botón a su apartado de antonioooj.dev.
//
// No duplica: si el script ya tiene post (o hay un proyecto de FiveM con el mismo nombre, como el
// «Sistema de bandas» de la semilla), actualiza su ficha y su imagen y conserva sus novedades.
// Se ejecuta donde está el db.json bueno (en la VM) y con el bot parado, porque guarda en db.json.

import fs from "node:fs";
import path from "node:path";
import { Client, GatewayIntentBits } from "discord.js";
import config from "../config.js";
import { db, flush } from "../lib/store.js";
import { createProject, imageFile, LANGS_PROYECTO, LK, projectCard, refreshCard } from "../features/projects.js";

// --solo <id>[,<id>…]: solo esos scripts (ej. --solo inventario)
const iSolo = process.argv.indexOf("--solo");
const solo = iSolo >= 0 ? process.argv[iSolo + 1].split(",") : null;
const scripts = JSON.parse(fs.readFileSync(new URL("./scripts-web.json", import.meta.url), "utf8")).filter((s) => !solo || solo.includes(s.id));

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
await client.login(process.env.DISCORD_TOKEN);
await new Promise((r) => client.once("clientReady", r));
const guild = await client.guilds.fetch(config.ids.guildId);
await guild.channels.fetch();

// en el foro sale arriba el último post: primero los que están en desarrollo, luego los que
// están a la venta y, el último, el más nuevo de la web (el primero de la lista con estado disponible)
const orden = [...scripts.filter((s) => s.estado !== "disponible").reverse(), ...scripts.filter((s) => s.estado === "disponible").reverse()];

// scripts que han cambiado de id en la web: su post se aprovecha con la ficha nueva
const RENOMBRADOS = { "pack-chat": "chat" };
for (const p of Object.values(db.projects)) if (RENOMBRADOS[p?.script?.id]) p.script.id = RENOMBRADOS[p.script.id];

let creados = 0;
let actualizados = 0;
for (const s of orden) {
  const datos = {
    name: s.nombre,
    nameEn: s.nombreEn,
    category: "fivem",
    status: s.estado === "disponible" ? "activo" : "desarrollo",
    summary: s.resumen,
    summaryEn: s.resumenEn,
    link: s.link,
    version: s.version,
    stack: "",
    script: {
      id: s.id,
      recurso: s.recurso,
      claves: s.claves,
      clavesEn: s.clavesEn,
      frameworks: s.frameworks,
      categoria: s.categoria,
      categoriaEn: s.categoriaEn,
      precio: s.precio,
      precioAntes: s.precioAntes,
      tienda: s.tienda,
    },
  };

  const p = Object.values(db.projects).find((x) => x?.script?.id === s.id) ?? Object.values(db.projects).find((x) => x?.category === "fivem" && !x.script && x.name === s.nombre);
  const vivo = p && (await guild.channels.fetch(p.threadId).catch(() => null));

  if (!vivo) {
    if (p) delete db.projects[p.threadId]; // su post ya no existe
    const t = await createProject(guild, { ...datos, image: s.portada });
    console.log(`➕ ${s.nombre} → #${t.parent?.name}`);
    creados++;
    continue;
  }

  // «Actualizado»: cuando cambia la versión o sale a la venta
  if (p.version !== datos.version || p.status !== datos.status) p.fichaAt = Date.now();
  Object.assign(p, datos);
  // imagen nueva de la web en la ficha de los dos idiomas (sustituye la que tuviera)
  // con el nombre de su archivo: si se llamara igual que la anterior, Discord se queda con la antigua
  const img = await imageFile(s.portada, path.parse(s.portada ?? "").name);
  if (img) p.imageRef = img.ref;
  for (const lang of LANGS_PROYECTO) {
    const hilo = p[LK[lang].thread] && (await guild.channels.fetch(p[LK[lang].thread]).catch(() => null));
    const ficha = await hilo?.fetchStarterMessage().catch(() => null);
    if (!ficha) continue;
    await ficha
      .edit({ ...projectCard(p, lang), ...(img && { files: [img.file], attachments: [] }), allowedMentions: { parse: [] } })
      .catch((e) => console.warn(`${s.nombre} (${lang}): ${e.message}`));
  }
  await refreshCard(guild, p); // nombre del post y etiqueta de estado
  console.log(`✏️ ${s.nombre} (ya tenía post, actualizado)`);
  actualizados++;
}

flush();
console.log(`Listo: ${creados} posts creados y ${actualizados} actualizados (cada uno en español y en inglés).`);
await client.destroy();
process.exit(0);
