import { Client, Collection, Events, GatewayIntentBits, Partials } from "discord.js";
import { loadModules } from "./lib/loader.js";
import { log } from "./lib/logger.js";
import { loadServidor } from "./lib/servidor.js";
import { extra } from "./servidores.js";
import * as clientes from "./features/clientes.js";

if (!process.env.DISCORD_TOKEN) {
  log.error("Falta DISCORD_TOKEN. Copia .env.example como .env y rellénalo.");
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers, // privilegiado: bienvenidas y auto-rol
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent, // privilegiado: automod y niveles
    GatewayIntentBits.GuildVoiceStates, // salas de voz temporales
  ],
  partials: [Partials.Message, Partials.Channel],
  // Sin roles: así nadie puede usar el bot (encuestas, recordatorios…) para mencionar a un rol
  // entero. Los mensajes que sí deben avisar a un rol lo permiten uno a uno (tickets.js).
  allowedMentions: { parse: ["users"], repliedUser: false },
});

// comandos
client.commands = new Collection();
for (const command of await loadModules("commands")) {
  client.commands.set(command.data.name, command);
}
log.info(`${client.commands.size} comandos cargados`);

// eventos
// La app del bot es la misma que la del bot de la web (presencia.py en la VM), que está en otros
// servidores: este bot solo atiende lo que pasa en el suyo (data/servidor.json) y nada por privado.
// En los servidores de src/servidores.js solo atiende botones, menús y formularios
// (interactionCreate filtra además por módulo).
const GUILD = loadServidor().guildId;
const atiende = (eventName, arg) => {
  const id = arg?.guildId ?? arg?.guild?.id;
  // por privado solo los botones de los avisos SAPD («Confirmar lectura»), de las citaciones y las reseñas
  if (!id) return eventName === "interactionCreate" && /^(sapd:(leido|cita)|resena:(abrir|enviar)):/.test(arg?.customId ?? "");
  if (!GUILD || id === GUILD) return true;
  return eventName === "interactionCreate" && !!extra(id);
};
for (const event of await loadModules("events")) {
  const handler = (...args) => {
    if (event.name !== "clientReady" && event.name !== "ready" && !atiende(event.name, args[0])) return;
    return Promise.resolve(event.execute(...args)).catch((err) => log.error(`Error en el evento ${event.name}:`, err));
  };
  event.once ? client.once(event.name, handler) : client.on(event.name, handler);
}

// Servidores autorizados (features/clientes.js): al arrancar se dan por buenos en los que ya está;
// si después alguien lo mete en uno sin autorizar desde /bot, sale al momento.
client.once(Events.ClientReady, () => clientes.revisarAlArrancar(client));
client.on(Events.GuildCreate, (guild) => clientes.alEntrar(guild).catch((err) => log.error("Error al entrar en un servidor:", err)));

process.on("unhandledRejection", (err) => log.error("Promesa no controlada:", err));

await client.login(process.env.DISCORD_TOKEN);
