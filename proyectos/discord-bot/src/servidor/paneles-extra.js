// Publica los paneles de los servidores extra (src/servidores.js).   npm run paneles-extra
// La primera vez envía los mensajes; después edita los mismos (IDs en data/extra.json).
// Solo usa la API REST: no hace falta parar el bot.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { REST, Routes } from "discord.js";
import { servidores } from "../servidores.js";
import { normasMessage, panelMessage as verificacionPanel } from "../features/verification.js";
import { panelMessage as ticketsPanel } from "../features/tickets.js";
import { log } from "../lib/logger.js";

const FILE = join(dirname(fileURLToPath(import.meta.url)), "../../data/extra.json");
const guardados = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {};
const rest = new REST().setToken(process.env.DISCORD_TOKEN);

/** Envía o edita el panel `clave` del servidor en el canal indicado */
async function publicar(guildId, clave, channelId, payload) {
  if (!channelId) return log.warn(`${guildId} · ${clave}: falta el canal`);
  const ids = (guardados[guildId] ??= {});
  const body = JSON.parse(JSON.stringify(payload)); // builders → JSON
  if (ids[clave]) {
    try {
      await rest.patch(Routes.channelMessage(channelId, ids[clave]), { body });
      return log.info(`${guildId} · ${clave}: editado`);
    } catch {
      // borrado a mano: se vuelve a enviar
    }
  }
  const msg = await rest.post(Routes.channelMessages(channelId), { body });
  ids[clave] = msg.id;
  log.info(`${guildId} · ${clave}: enviado (${msg.id})`);
}

for (const [guildId, s] of Object.entries(servidores)) {
  // apodo del bot solo en ese servidor
  if (s.perfil?.nick !== undefined) {
    await rest.patch(Routes.guildMember(guildId, "@me"), { body: { nick: s.perfil.nick } });
    log.info(`${guildId} · apodo: ${s.perfil.nick || "(ninguno)"}`);
  }
  if (s.modulos.includes("verificacion")) {
    await publicar(guildId, "normas", s.channels.rules, normasMessage(guildId));
    await publicar(guildId, "verificacion", s.channels.verificacion, verificacionPanel(guildId));
  }
  if (s.modulos.includes("tickets")) {
    await publicar(guildId, "tickets", s.channels.abrir_ticket, ticketsPanel(guildId));
  }
}

writeFileSync(FILE, JSON.stringify(guardados, null, 2));
