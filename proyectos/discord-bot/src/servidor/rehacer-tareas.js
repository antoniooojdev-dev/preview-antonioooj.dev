// npm run rehacer-tareas: vuelve a dibujar las fichas de las tareas del roadmap con el diseño
// actual y quita de db.json las tareas cuyo post ya no existe. Guarda en db.json: se ejecuta en la
// VM con el bot parado.

import { Client, GatewayIntentBits } from "discord.js";
import config from "../config.js";
import { db, flush } from "../lib/store.js";
import { cargarEmojis, taskCard } from "../features/tareas.js";

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
await client.login(process.env.DISCORD_TOKEN);
await new Promise((r) => client.once("clientReady", r));
const guild = await client.guilds.fetch(config.ids.guildId);
await cargarEmojis(guild);

let hechas = 0;
for (const t of Object.values(db.tareas ?? {})) {
  const thread = await guild.channels.fetch(t.threadId).catch(() => null);
  if (!thread) {
    delete db.tareas[t.threadId];
    console.log(`🗑️  ${t.titulo} (su post ya no existe)`);
    continue;
  }
  if (thread.archived) await thread.setArchived(false).catch(() => {});
  const starter = await thread.fetchStarterMessage().catch(() => null);
  if (!starter) continue;
  // texto antiguo en párrafo → lista por guiones
  if (t.detalle && !t.detalle.startsWith("- ")) t.detalle = t.detalle.split("\n").map((l) => `- ${l.replace(/^\s*[-•*]\s*/, "")}`).join("\n");
  await starter.edit({ ...taskCard(t), allowedMentions: { parse: [] } });
  console.log(`✏️  ${t.titulo}`);
  hechas++;
}
flush();
console.log(`Rehechas ${hechas} fichas.`);
await client.destroy();
process.exit(0);
