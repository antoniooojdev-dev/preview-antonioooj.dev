// npm run proyectos-en: crea el post en inglés (foros de PROJECTS) de cada proyecto que aún no
// lo tiene, con su ficha y todas sus novedades (texto en inglés si lo hay; si no, el de español).
// Se ejecuta donde está el db.json bueno (en la VM) y con el bot parado, porque guarda en db.json.

import { Client, GatewayIntentBits } from "discord.js";
import config from "../config.js";
import { db, flush } from "../lib/store.js";
import { rebuildPost, refreshCard } from "../features/projects.js";

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
await client.login(process.env.DISCORD_TOKEN);
await new Promise((r) => client.once("clientReady", r));
const guild = await client.guilds.fetch(config.ids.guildId);
await guild.channels.fetch();

let hechos = 0;
for (const p of Object.values(db.projects)) {
  if (p.threadIdEn && (await guild.channels.fetch(p.threadIdEn).catch(() => null))) continue;
  const t = await rebuildPost(guild, p, "en").catch((e) => console.warn(`${p.name}: ${e.message}`));
  if (!t) continue;
  await refreshCard(guild, p);
  console.log(`➕ ${p.name} → #${t.parent?.name}`);
  hechos++;
}
flush();
console.log(`Listo: ${hechos} posts en inglés creados.`);
await client.destroy();
process.exit(0);
