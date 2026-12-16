// npm run ficha-ajbot: textos de la ficha de AJ Bot en 🤖・bots-discord y 🤖・discord-bots, con la
// explicación de cómo se trabaja (siempre con AJ Bot, configurado aparte en cada servidor).
// En la VM con el bot parado (guarda en db.json).

import { Client, GatewayIntentBits } from "discord.js";
import config from "../config.js";
import { db, flush } from "../lib/store.js";
import { refreshCard } from "../features/projects.js";

const FICHA = {
  summary:
    "El bot que gestiona este servidor y los de mis clientes: tickets con formulario, verificación, roles, avisos de redes, novedades y mucho más.",
  summaryEn: "The bot that runs this server and my clients' servers: tickets with forms, verification, roles, social feeds, updates and much more.",
  detalle: [
    "### __CÓMO SE TRABAJA__",
    "Siempre trabajo con **AJ Bot**, el mismo bot que ves en este servidor: lo invitas al tuyo y lo preparo allí. Que sea el mismo no es ningún problema, porque **cada servidor se diseña de forma independiente**:",
    "- **Comandos propios**: se crean para tu servidor y solo aparecen en él",
    "- **Funciones a medida**: se activan solo las que necesites",
    "- **Tu imagen**: nombre, foto, colores y paneles propios",
    "- **Sin mezclas**: lo que se cambia en un servidor no afecta a los demás",
  ].join("\n"),
  detalleEn: [
    "### __HOW IT WORKS__",
    "I always work with **AJ Bot**, the same bot you see in this server: you invite it to yours and I set it up there. Sharing the bot is not a problem, because **each server is designed independently**:",
    "- **Your own commands**: built for your server and only shown there",
    "- **Tailored features**: only the ones you need are turned on",
    "- **Your look**: your own name, picture, colours and panels",
    "- **No mixing**: changes in one server don't affect the others",
  ].join("\n"),
  servicio: "https://antonioooj.dev/servicios/discord/",
};

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
await client.login(process.env.DISCORD_TOKEN);
await new Promise((r) => client.once("clientReady", r));
const guild = await client.guilds.fetch(config.ids.guildId);
await guild.channels.fetch();

const p = Object.values(db.projects).find((x) => x?.category === "bot" && x.name === "AJ Bot");
if (!p) throw new Error("No está el proyecto AJ Bot");
Object.assign(p, FICHA);
await refreshCard(guild, p);
flush();
console.log("Ficha de AJ Bot actualizada en los dos idiomas.");
await client.destroy();
process.exit(0);
