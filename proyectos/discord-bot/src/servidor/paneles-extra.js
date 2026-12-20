// Publica los paneles de los servidores extra (src/servidores.js).   npm run paneles-extra
// La primera vez envía los mensajes; después edita los mismos (IDs en data/extra.json).
// También pone el apodo y la foto del bot SOLO en ese servidor (perfil).
// Solo usa la API REST: no hace falta parar el bot.

import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { REST, Routes } from "discord.js";
import { servidores } from "../servidores.js";
import { normasMessage, panelMessage as verificacionPanel } from "../features/verification.js";
import { panelMessage as ticketsPanel } from "../features/tickets.js";
import { log } from "../lib/logger.js";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "../..");
const FILE = join(RAIZ, "data/extra.json");
const guardados = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {};
const rest = new REST().setToken(process.env.DISCORD_TOKEN);

/** Envía o edita el panel `clave` del servidor en el canal indicado (con su imagen adjunta, si tiene) */
async function publicar(guildId, clave, channelId, payload, adjunto) {
  if (!channelId) return log.warn(`${guildId} · ${clave}: falta el canal`);
  const ids = (guardados[guildId] ??= {});
  const body = JSON.parse(JSON.stringify(payload)); // builders → JSON
  const files = adjunto ? [{ name: adjunto.name, data: adjunto.data }] : undefined;
  // al editar, `attachments` sustituye los adjuntos anteriores por el nuevo (y ninguno si no hay)
  body.attachments = adjunto ? [{ id: 0, filename: adjunto.name }] : [];
  if (ids[clave]) {
    try {
      await rest.patch(Routes.channelMessage(channelId, ids[clave]), { body, files });
      return log.info(`${guildId} · ${clave}: editado`);
    } catch (err) {
      if (err?.status !== 404) throw err; // borrado a mano: se vuelve a enviar
    }
  }
  const msg = await rest.post(Routes.channelMessages(channelId), { body, files });
  ids[clave] = msg.id;
  log.info(`${guildId} · ${clave}: enviado (${msg.id})`);
}

/** Apodo y foto del bot en ese servidor (la foto solo se sube si ha cambiado) */
async function perfil(guildId, p) {
  const ids = (guardados[guildId] ??= {});
  const body = {};
  if (p.nick !== undefined) body.nick = p.nick;
  if (p.avatar) {
    const data = readFileSync(join(RAIZ, p.avatar));
    const hash = createHash("sha1").update(data).digest("hex");
    if (ids._avatar !== hash) {
      const tipo = p.avatar.endsWith(".png") ? "png" : "jpeg";
      body.avatar = `data:image/${tipo};base64,${data.toString("base64")}`;
      ids._avatar = hash;
    }
  }
  if (!Object.keys(body).length) return;
  await rest.patch(Routes.guildMember(guildId, "@me"), { body });
  log.info(`${guildId} · perfil: ${body.nick ?? ""}${body.avatar ? " + foto nueva" : ""}`);
}

for (const [guildId, s] of Object.entries(servidores)) {
  if (s.perfil) await perfil(guildId, s.perfil);

  const adjunto = s.logo?.banner ? { name: basename(s.logo.banner), data: readFileSync(join(RAIZ, s.logo.banner)) } : null;
  const banner = adjunto ? `attachment://${adjunto.name}` : undefined;

  if (s.modulos.includes("verificacion")) {
    await publicar(guildId, "normas", s.channels.rules, normasMessage(guildId, { banner }), adjunto);
    await publicar(guildId, "verificacion", s.channels.verificacion, verificacionPanel(guildId, { banner }), adjunto);
  }
  if (s.modulos.includes("tickets")) {
    // varios paneles (cada uno con sus tipos) o uno con todos
    const paneles = s.panelesTickets ?? [{ clave: "tickets", canal: s.channels.abrir_ticket }];
    // banner: false → ese panel sale sin el logo del servidor
    for (const p of paneles) {
      const conLogo = p.banner !== false;
      // logo: imagen pequeña arriba a la derecha (solo en paneles sin banner: un adjunto por mensaje)
      const logo = !conLogo && p.logo ? { name: basename(p.logo), data: readFileSync(join(RAIZ, p.logo)) } : null;
      const panel = ticketsPanel(guildId, {
        banner: conLogo ? banner : undefined,
        logo: logo ? `attachment://${logo.name}` : null,
        tipos: p.tipos,
        titulo: p.titulo,
        texto: p.texto,
      });
      await publicar(guildId, p.clave, p.canal, panel, conLogo ? adjunto : logo);
    }
  }
}

writeFileSync(FILE, JSON.stringify(guardados, null, 2));
