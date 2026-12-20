// ─────────────────────────────────────────────────────────────
//  Configuración del bot.
//  Los IDs de canales y roles salen solos de data/servidor.json,
//  que genera `npm run setup` a partir de src/servidor/plan.js.
//  Un ID vacío desactiva esa función.
// ─────────────────────────────────────────────────────────────

import { fillChannelKeys, loadServidor } from "./lib/servidor.js";
import { registros, roles as planRoles, scheduled as planScheduled, STAFF, SUPPORT, ticketTypes as planTicketTypes } from "./servidor/plan.js";
import { extra } from "./servidores.js";
import { ButtonStyle } from "discord.js";
import { ACCENT } from "./lib/ui.js";

const ids = loadServidor();
const ch = (key) => ids.channels[key] ?? "";
const role = (key) => ids.roles[key] ?? "";
// canal del servidor de registros para un destino de sendLog(); si aún no está montado
// (npm run registros), todo sigue yendo a 📋・registro del servidor principal
const reg = (target) => {
  const def = registros.categories.flatMap((c) => c.channels).find((c) => c.target === target);
  return (def && ids.registros?.channels?.[def.key]) || ch("logs");
};

const config = {
  timezone: "Europe/Madrid",
  ids,

  colors: {
    primary: 0xf2f2f2, // blanco de la marca AJ (estilo monocromo de antonioooj.dev)
    // embeds efímeros de confirmación/error: discretos
    success: 0x57f287,
    warning: 0xfee75c,
    danger: 0xed4245,
    neutral: 0x2b2d31,
  },

  channels: {
    welcome: "", // sin mensaje de bienvenida (quitado el 07-12; antes ch("general"))
    // registros: en el servidor de registros (plan.js → registros), no en el principal
    logs: reg("logs"), // verificaciones y lo que no tenga destino propio
    modLogs: reg("modLogs"), // advertencias, limpiar, automod del bot
    ticketLogs: reg("ticketLogs"), // tickets y transcripciones
    memberLogs: reg("memberLogs"), // entradas y salidas
    messageLogs: reg("messageLogs"), // mensajes borrados
    levelUp: "", // subidas de nivel (vacío = en el mismo canal); niveles apagados más abajo
    ticketCategory: ch("cat_tickets"), // categoría donde se crean los tickets
    rules: ch("normas"),
    news: ch("novedades"), // #actualizaciones
    newsEn: ch("en_novedades"), // su gemelo en inglés (#updates)
    levelUpEn: "",
  },

  roles: {
    autoRole: "", // la entrada se hace con verificación, no con auto-rol
    verified: role("miembro"),
    support: role("fundador"), // a quién se avisa en los tickets
    staff: STAFF.map(role).filter(Boolean),
    supportTeam: SUPPORT.map(role).filter(Boolean),
  },

  automod: {
    enabled: true,
    exemptRoles: STAFF.map(role).filter(Boolean),
    bannedWords: ["gilipollas", "subnormal", "maricon", "retrasado", "hijoputa", "malparido"],
    blockInvites: true,
    maxMentions: 5,
    spam: { messages: 5, seconds: 6, timeoutMinutes: 5 },
  },

  levels: {
    enabled: false, // apagados el 16-12, al quitar los roles de nivel y #comandos
    xpMin: 15,
    xpMax: 25,
    cooldownSeconds: 60,
    // nivel → ID de rol (sale del plano: roles con `level`)
    rewards: Object.fromEntries(planRoles.filter((r) => r.level && role(r.key)).map((r) => [r.level, role(r.key)])),
  },

  warns: {
    timeoutAt: 3,
    timeoutMinutes: 60,
    kickAt: 5,
  },

  // Mensajes automáticos del plano, con las claves de canal ya traducidas a IDs
  scheduled: planScheduled
    .filter((j) => j.message && ch(j.channel))
    .map((j) => ({ ...j, channel: ch(j.channel), message: fillChannelKeys(j.message, ids) })),
};

export default config;

/**
 * Canales, roles y tipos de ticket del servidor donde pasa algo: el de AJ (lo de arriba)
 * o uno de src/servidores.js. Lo usan verificación, tickets y logs.
 * @param {string} guildId
 */
export function de(guildId) {
  const e = extra(guildId);
  // tema: color de la barra de los recuadros y estilo de los botones de «sí/aceptar»
  if (!e) {
    return {
      extra: false,
      channels: config.channels,
      roles: config.roles,
      ids: config.ids.channels,
      ticketTypes: planTicketTypes,
      tema: { color: ACCENT, ok: ButtonStyle.Success },
    };
  }
  return {
    extra: true,
    nombre: e.nombre,
    channels: e.channels,
    roles: { staff: [], supportTeam: [], support: "", verified: "", ...e.roles },
    ids: e.channels,
    ticketTypes: e.ticketTypes,
    maxTickets: e.maxTickets,
    pieTickets: e.pieTickets,
    tema: {
      color: e.tema?.color ?? ACCENT,
      ok: e.tema?.botones === "oscuros" ? ButtonStyle.Secondary : ButtonStyle.Success,
    },
  };
}
