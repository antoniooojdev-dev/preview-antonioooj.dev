// Registra los comandos slash en Discord.  npm run deploy
//  · Con GUILD_ID: solo en ese servidor (aparecen al instante, ideal para desarrollo)
//  · Sin GUILD_ID: globales (pueden tardar hasta 1 h en aparecer)
//  · Además, en cada servidor de src/servidores.js se registran solo los de su lista `comandos`.
//    Los comandos con `soloExtra: true` no se registran en el servidor de AJ.

import { REST, Routes } from "discord.js";
import { loadModules } from "./lib/loader.js";
import { log } from "./lib/logger.js";
import { servidores } from "./servidores.js";

const { DISCORD_TOKEN, CLIENT_ID, GUILD_ID } = process.env;
if (!DISCORD_TOKEN || !CLIENT_ID) {
  log.error("Faltan DISCORD_TOKEN o CLIENT_ID en .env");
  process.exit(1);
}

const modules = await loadModules("commands");
const rest = new REST().setToken(DISCORD_TOKEN);

try {
  // servidor de AJ (o globales)
  const principal = modules.filter((c) => !c.soloExtra).map((c) => c.data.toJSON());
  const route = GUILD_ID ? Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID) : Routes.applicationCommands(CLIENT_ID);
  const data = await rest.put(route, { body: principal });
  log.info(`${data.length} comandos registrados ${GUILD_ID ? `en el servidor ${GUILD_ID}` : "globalmente"}`);

  // servidores extra
  for (const [guildId, s] of Object.entries(servidores)) {
    const lista = modules.filter((c) => s.comandos?.includes(c.data.name)).map((c) => c.data.toJSON());
    const extra = await rest.put(Routes.applicationGuildCommands(CLIENT_ID, guildId), { body: lista });
    log.info(`${extra.length} comandos registrados en ${s.nombre ?? guildId}: ${extra.map((c) => `/${c.name}`).join(" ")}`);
  }
} catch (err) {
  log.error("Error registrando comandos:", err);
  process.exit(1);
}
