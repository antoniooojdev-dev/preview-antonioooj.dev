// Una vez (07-12): nombre y resumen en inglés de los proyectos que no lo tenían, y su novedad en inglés.
// En la VM con el bot parado (guarda en db.json). Redibuja las fichas y renombra los posts.

import { Client, GatewayIntentBits } from "discord.js";
import config from "../config.js";
import { db, flush } from "../lib/store.js";
import { refreshCard, updateCard } from "../features/projects.js";

const T = {
  "1575915087796113590": { nameEn: "Garage system", summaryEn: "Garages and impound with their own NUI interface, compatible with ESX and QBCore and validated server-side." },
  "1575915113871835177": { nameEn: "GTA server website – FiveM", summaryEn: "Website and player panel for a roleplay server: Discord login, suggestions with votes, applications and live status." },
  "1575915119639269426": { nameEn: "Restaurant website with bookings", summaryEn: "Dynamic menu, “open now” status and online bookings with real capacity control." },
  "1575915124475166771": { nameEn: "Real estate portal", summaryEn: "Advanced search, favourites, mortgage calculator and automatic home valuation." },
  "1575915130867159362": {
    nameEn: "AJ Bot",
    summary: "El bot que gestiona este servidor: tickets con formulario, verificación, roles, avisos de redes, novedades por categoría, roadmap y tienda de scripts.",
    summaryEn: "The bot that runs this server: tickets with forms, verification, roles, social feeds, updates by category, roadmap and script store.",
    updates: [
      {
        titleEn: "New version of the server and the bot",
        bodyEn: [
          "- ✨ Minimal design with Discord's new components",
          "- ✨ Projects forum with a sheet and changelog for each one",
          "- ✨ Updates by category: FiveM, Web, Web app and Bot, pinging only those who pick it",
          "- ✨ Tickets with forms, Claim button and transcript by DM",
          "- ✨ Temporary voice rooms and member counter",
          "- 🛠️ More compact server: fewer channels, everything in its place",
        ].join("\n"),
      },
    ],
  },
};

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
await client.login(process.env.DISCORD_TOKEN);
await new Promise((r) => client.once("clientReady", r));
const guild = await client.guilds.fetch(config.ids.guildId);

for (const [id, t] of Object.entries(T)) {
  const p = db.projects[id];
  if (!p) {
    console.warn(`No está ${id}`);
    continue;
  }
  const { updates, ...campos } = t;
  Object.assign(p, campos);
  for (const [i, u] of (updates ?? []).entries()) {
    if (!p.updates[i]) continue;
    Object.assign(p.updates[i], u);
    const url = p.updates[i].messageUrlEn;
    const [hilo, mid] = url ? url.split("/").slice(-2) : [];
    const m = hilo && (await (await guild.channels.fetch(hilo).catch(() => null))?.messages.fetch(mid).catch(() => null));
    if (m) await m.edit({ ...updateCard({ p, u: p.updates[i], lang: "en" }), allowedMentions: { parse: [] } }).catch((e) => console.warn(e.message));
  }
  await refreshCard(guild, p);
  console.log(`✏️ ${p.name} → ${p.nameEn}`);
}
flush();
await client.destroy();
process.exit(0);
