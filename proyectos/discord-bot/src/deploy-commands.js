// Registra los comandos slash en Discord.  npm run deploy
//  · Con GUILD_ID: solo en ese servidor (aparecen al instante, ideal para desarrollo)
//  · Sin GUILD_ID: globales (pueden tardar hasta 1 h en aparecer)
//  · Además, en cada servidor de src/servidores.js se registran solo los de su lista `comandos`.
//    Los comandos con `soloExtra: true` no se registran en el servidor de AJ.
//  · Y en los clientes de /bot (data/db.json → clientes), los comandos elegidos en el panel.

import { REST, Routes } from "discord.js";
import { loadModules } from "./lib/loader.js";
import { log } from "./lib/logger.js";
import { extra, servidores } from "./servidores.js";
import { db } from "./lib/store.js";
import "./features/clientes.js"; // conecta los comandos elegidos en /bot con servidores.js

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
  const ids = new Set([...Object.keys(servidores), ...Object.keys(db.clientes ?? {}).filter((id) => db.clientes[id].autorizado && id !== GUILD_ID)]);
  for (const guildId of ids) {
    const s = extra(guildId);
    if (!s) continue;
    // sin los nombres en inglés del servidor principal: cada servidor extra tiene su propio idioma
    const sinIngles = (o) => {
      const { name_localizations, description_localizations, ...resto } = o;
      return { ...resto, ...(resto.options && { options: resto.options.map(sinIngles) }), ...(resto.choices && { choices: resto.choices.map(sinIngles) }) };
    };
    const lista = modules.filter((c) => s.comandos?.includes(c.data.name)).map((c) => sinIngles(c.data.toJSON()));
    const hechos = await rest.put(Routes.applicationGuildCommands(CLIENT_ID, guildId), { body: lista }).catch((err) => {
      log.warn(`No se pudieron registrar en ${s.nombre ?? guildId} (¿aún sin el bot?): ${err.message}`);
      return null;
    });
    if (hechos) log.info(`${hechos.length} comandos registrados en ${s.nombre ?? guildId}: ${hechos.map((c) => `/${c.name}`).join(" ")}`);
  }
} catch (err) {
  log.error("Error registrando comandos:", err);
  process.exit(1);
}
