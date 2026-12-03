// ─────────────────────────────────────────────────────────────
//  Monta el servidor de registros (plan.js → registros): categorías y canales
//  donde el bot deja los registros en vez del Discord principal.
//
//    npm run registros   → crea lo que falta, renombra y ordena (no duplica)
//
//  Guarda los IDs en data/servidor.json → registros; config.js los usa como
//  destino de sendLog(). Después hay que reiniciar el bot para que los lea.
// ─────────────────────────────────────────────────────────────

import { ChannelType, Client, GatewayIntentBits, PermissionFlagsBits as P } from "discord.js";
import { registros } from "./plan.js";
import { loadServidor, saveServidor } from "../lib/servidor.js";

const say = (icon, text) => console.log(`${icon}  ${text}`);
const norm = (s) => s.normalize("NFKD").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const ready = new Promise((r) => client.once("clientReady", r));
await client.login(process.env.DISCORD_TOKEN);
await ready;

const guild = await client.guilds.fetch(registros.guildId).catch(() => null);
if (!guild) {
  console.error(`El bot no está en el servidor de registros (${registros.guildId}). Invítalo primero:`);
  console.error(`https://discord.com/oauth2/authorize?client_id=${client.user.id}&scope=bot+applications.commands&permissions=8&guild_id=${registros.guildId}&disable_guild_select=true`);
  await client.destroy();
  process.exit(1);
}
await guild.channels.fetch();
say("🏠", `Servidor de registros: ${guild.name} (${guild.id})`);

const ids = loadServidor();
const prev = ids.registros?.channels ?? {};
const out = {};
// solo el equipo con Administrador (o roles que se añadan a mano) ve los registros
const privado = [{ id: guild.roles.everyone.id, deny: [P.ViewChannel] }];

async function upsert(def, type, parent) {
  let c =
    guild.channels.cache.get(prev[def.key]) ??
    guild.channels.cache.find((x) => x.type === type && norm(x.name) === norm(def.name) && (!parent || x.parentId === parent.id));
  const data = { name: def.name, ...(def.topic ? { topic: def.topic } : {}), ...(parent ? { parent: parent.id } : {}) };
  if (!c) {
    c = await guild.channels.create({ ...data, type, permissionOverwrites: privado, reason: "Registros AJ" });
    say("  ➕", def.name);
  } else {
    await c.edit({ ...data, permissionOverwrites: privado, reason: "Registros AJ" });
  }
  out[def.key] = c.id;
  return c;
}

for (const [i, cat] of registros.categories.entries()) {
  const category = await upsert(cat, ChannelType.GuildCategory);
  await category.setPosition(i).catch(() => {});
  for (const [j, def] of cat.channels.entries()) {
    const c = await upsert(def, ChannelType.GuildText, category);
    await c.setPosition(j).catch(() => {});
  }
}

if (registros.name && guild.name !== registros.name) await guild.setName(registros.name, "Registros AJ").catch((e) => say("  ⚠️", e.message));
await guild.members.fetchMe().then((me) => me.setNickname("antonioooj.dev")).catch(() => {});

ids.registros = { guildId: guild.id, channels: out };
saveServidor(ids);
say("✅", "Listo. IDs en data/servidor.json → registros. Reinicia el bot para que los registros lleguen aquí.");
await client.destroy();
process.exit(0);
