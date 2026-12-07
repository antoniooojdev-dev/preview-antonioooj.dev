// npm run paneles -- <canal> [<canal>…]   → publica o edita los paneles fijos de esos canales
// npm run paneles -- --foros              → publica o edita las guías fijadas de los foros
// npm run paneles -- --todos              → todos los paneles y las guías
//
// Va por REST (sin conectarse como el bot), así que funciona con el bot encendido en la VM.
// Edita los mensajes que ya existen (ids en data/servidor.json → messages), envía los que falten
// y borra los que sobren. Después hay que llevar data/servidor.json a la VM.

import fs from "node:fs";
import { REST, Routes } from "discord.js";
import config from "../config.js";
import { guiasForo, paneles } from "./paneles.js";

const ARCHIVO = new URL("../../data/servidor.json", import.meta.url);
const ids = JSON.parse(fs.readFileSync(ARCHIVO, "utf8"));
const rest = new REST().setToken(process.env.DISCORD_TOKEN);

const args = process.argv.slice(2);
const todos = args.includes("--todos");
const canales = todos ? Object.keys(paneles) : args.filter((a) => !a.startsWith("--"));
const foros = todos || args.includes("--foros") ? Object.keys(guiasForo) : [];

const json = (payload) => ({
  ...payload,
  components: (payload.components ?? []).map((c) => (typeof c.toJSON === "function" ? c.toJSON() : c)),
  allowed_mentions: { parse: [] },
});

for (const key of canales) {
  const canal = ids.channels[key];
  if (!paneles[key] || !canal) {
    console.warn(`⚠️ ${key}: ${!paneles[key] ? "no hay panel" : "no está en servidor.json"}`);
    continue;
  }
  const payloads = [paneles[key]()].flat().filter(Boolean);
  const antes = [ids.messages[key]].flat().filter(Boolean);
  const despues = [];
  for (let i = 0; i < payloads.length; i++) {
    const id = antes[i];
    const editado = id && (await rest.patch(Routes.channelMessage(canal, id), { body: json(payloads[i]) }).catch(() => null));
    if (editado) despues.push(id);
    else {
      // el mensaje no existe (o no se puede editar): uno nuevo, pero solo si los siguientes no existen
      // aún (si no, el orden se rompería): en ese caso se rehacen todos desde aquí
      for (const resto of antes.slice(i)) await rest.delete(Routes.channelMessage(canal, resto)).catch(() => {});
      antes.length = i;
      despues.push((await rest.post(Routes.channelMessages(canal), { body: json(payloads[i]) })).id);
    }
  }
  for (const id of antes.slice(payloads.length)) await rest.delete(Routes.channelMessage(canal, id)).catch(() => {});
  ids.messages[key] = despues;
  console.log(`✅ ${key}: ${despues.length} mensaje(s)`);
}

for (const key of foros) {
  const foro = ids.channels[key];
  if (!foro) {
    console.warn(`⚠️ foro ${key}: no está en servidor.json`);
    continue;
  }
  const { nombre, mensaje } = guiasForo[key]();
  const clave = `guia_${key}`;
  const hilo = [ids.messages[clave]].flat()[0];
  // el primer mensaje de un post tiene el mismo id que el post
  const editado =
    hilo &&
    (await rest.patch(Routes.channelMessage(hilo, hilo), { body: json(mensaje) }).catch(() => null)) &&
    (await rest.patch(Routes.channel(hilo), { body: { name: nombre, archived: false } }).catch(() => null));
  let id = hilo;
  if (!editado) {
    const t = await rest.post(Routes.threads(foro), { body: { name: nombre, message: json(mensaje) } });
    id = t.id;
  }
  // fijado arriba del foro y cerrado (solo el equipo puede escribir)
  await rest.patch(Routes.channel(id), { body: { flags: 2, locked: true } }).catch((e) => console.warn(`${key}: no se pudo fijar (${e.message})`));
  ids.messages[clave] = [id];
  console.log(`📌 ${key}: ${editado ? "editada" : "creada"} la guía`);
}

fs.writeFileSync(ARCHIVO, JSON.stringify(ids, null, 2) + "\n");
console.log("data/servidor.json guardado");
