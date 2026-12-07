// npm run refrescar-fichas: vuelve a dibujar la ficha (primer mensaje) de todos los posts de
// proyectos en los dos idiomas, sin tocar imágenes ni novedades. Útil tras cambiar el diseño
// (emojis de estado, textos…). Solo edita mensajes, no guarda en db.json: puede ir con el bot encendido.

import { Client, GatewayIntentBits } from "discord.js";
import config from "../config.js";
import { db } from "../lib/store.js";
import { LANGS_PROYECTO, LK, projectCard } from "../features/projects.js";

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
await client.login(process.env.DISCORD_TOKEN);
await new Promise((r) => client.once("clientReady", r));
const guild = await client.guilds.fetch(config.ids.guildId);

let n = 0;
for (const p of Object.values(db.projects)) {
  if (!p?.threadId) continue;
  for (const lang of LANGS_PROYECTO) {
    const hilo = p[LK[lang].thread] && (await guild.channels.fetch(p[LK[lang].thread]).catch(() => null));
    const ficha = await hilo?.fetchStarterMessage().catch(() => null);
    if (!ficha) continue;
    await ficha
      .edit({ ...projectCard(p, lang), allowedMentions: { parse: [] } })
      .then(() => n++)
      .catch((e) => console.warn(`${p.name} (${lang}): ${e.message}`));
  }
}
console.log(`Listo: ${n} fichas redibujadas.`);
await client.destroy();
process.exit(0);
