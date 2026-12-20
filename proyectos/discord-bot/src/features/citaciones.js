// Citaciones de la SAPD (/citación, normal o de Asuntos internos).
// La tarjeta sale en su canal y le llega al agente por privado, las dos con los botones:
//  · «Confirmar asistencia»: solo el agente citado. Se marca en las dos tarjetas.
//  · «Apuntar recordatorio»: el agente citado o quien le cita. Le escribe por privado al momento y
//    le avisa por privado 24 h y 30 min antes (scheduler.js → revisarRecordatorios).
// customId sapd:cita:<asistir|recordar>:<guildId>:<id> (también funciona por privado). id = citacion-N | citacionIaa-N.
// Guardadas en db.sapd[guild].citas[id].

import { ButtonStyle, MessageFlags } from "discord.js";
import config from "../config.js";
import { db, save } from "../lib/store.js";
import { discordTime } from "../lib/duration.js";
import { log } from "../lib/logger.js";
import { box, btn, etiqueta, h1, linkBtn, row, v2 } from "../lib/ui.js";
import { E, cabeceraSapd, campo, canal, colorDe, datos, falla, logo, mencionOculta, pad, registrarBoton } from "./sapd.js";

const H = 3600_000;
const AVISOS = [
  ["d24", 24 * H, "Citación en 24 horas", "Mañana a esta hora tienes una citación."],
  ["m30", H / 2, "Citación en 30 minutos", "Tu citación empieza en media hora."],
];

// ── Fecha y hora («16/12 a las 21:00», hora de España) ───────

/** Diferencia de la zona horaria con UTC en ese momento (ms) */
function desfase(ms, tz) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date(ms))
      .map((x) => [x.type, Number(x.value)]),
  );
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - Math.floor(ms / 60000) * 60000;
}

/** Hora local de la zona → ms */
function local(y, m, d, h, mi, tz = config.timezone) {
  const guess = Date.UTC(y, m - 1, d, h, mi);
  let ms = guess - desfase(guess, tz);
  ms = guess - desfase(ms, tz); // por si cae en el cambio de hora
  return ms;
}

/**
 * «16/12 a las 21:00», «16/12/2026 21:00», «16-12 21h», «16/12 21.30» → ms. null si no se entiende
 * (hace falta la hora). Sin año: este, o el que viene si pasó hace más de medio año.
 */
export function leerFechaHora(texto) {
  const m = String(texto)
    .trim()
    .toLowerCase()
    .match(/^(\d{1,2})[/.-](\d{1,2})(?:[/.-](\d{2,4}))?(?:\s*,\s*|\s+-\s+|\s+)(?:(?:a\s+)?las?\s+)?(\d{1,2})(?:[:.h](\d{2}))?\s*h?$/);
  if (!m) return null;
  const [, dd, mm, aa, hh, mi = "0"] = m;
  const d = Number(dd), mes = Number(mm), h = Number(hh), min = Number(mi);
  if (mes < 1 || mes > 12 || d < 1 || d > 31 || h > 23 || min > 59) return null;
  const hoy = new Date();
  let y = aa ? (aa.length === 2 ? 2000 + Number(aa) : Number(aa)) : hoy.getFullYear();
  let ms = local(y, mes, d, h, min);
  if (new Date(ms + desfase(ms, config.timezone)).getUTCDate() !== d) return null; // 31/02…
  // sin año: si ya pasó hace más de medio año es del que viene (diciembre → enero); si no, se queda (y /citación dirá que ya ha pasado)
  if (!aa && ms < Date.now() - 180 * 24 * H) ms = local(++y, mes, d, h, min);
  return ms;
}

// ── Tarjeta ──────────────────────────────────────────────────

const titulo = (c) => (c.iaa ? "Citación · Asuntos internos" : "Citación");
const subtitulo = (c) =>
  c.iaa ? "Presentarse es obligatorio. La conversación es confidencial." : "Presentarse en la fecha y el lugar indicados es obligatorio.";

/** Tarjeta de la citación con sus dos botones (la misma en el canal y por privado) */
export function tarjetaCita(guild, c) {
  const e = (n, d) => E(guild.id, n, d);
  return v2(
    // mención oculta al agente, encima de la tarjeta y en el mismo mensaje
    c.id === "ejemplo" ? [] : mencionOculta([c.agente]),
    box(
      [
        cabeceraSapd(logo(guild), etiqueta("Comunicados SAPD"), titulo(c), subtitulo(c)),
        "===",
        [
          campo(1, "Agente citado", `<@${c.agente}>`),
          campo(2, "Fecha y hora", discordTime(c.cuando, "f")),
          campo(3, "Lugar", c.lugar),
          campo(4, "Motivo", c.motivo),
        ].join("\n\n"),
        "---",
        c.asistencia && `-# ${e("aceptado", "✅")} Asistencia confirmada por <@${c.agente}> · ${discordTime(c.asistencia, "f")}`,
        `-# *Firmado por <@${c.por}>*  ·  ${discordTime(c.at, "f")}`,
      ],
      c.color,
    ),
    row(
      btn(`sapd:cita:asistir:${guild.id}:${c.id}`, c.asistencia ? "Asistencia confirmada" : "Confirmar asistencia", {
        emoji: e("aceptado", "✅"),
        style: ButtonStyle.Success,
        disabled: !!c.asistencia,
      }),
      btn(`sapd:cita:recordar:${guild.id}:${c.id}`, "Apuntar recordatorio", { emoji: e("recordatorio", "⏰"), style: ButtonStyle.Secondary }),
    ),
  );
}

/**
 * Crea la citación: tarjeta en el canal y por privado al agente. Devuelve { c, msg, dm }.
 * datos = { iaa, agente (User), por, cuando, lugar, motivo, numero }
 */
export async function crearCita(interaction, { iaa, agente, cuando, lugar, motivo, numero }) {
  const { guild } = interaction;
  const clave = iaa ? "citacionIaa" : "citacion";
  const id = `${clave}-${numero}`;
  const c = {
    id, numero, iaa, agente: agente.id, por: interaction.user.id, cuando, lugar, motivo,
    at: Date.now(), color: colorDe(guild.id, clave), asistencia: null, recordatorios: {}, canal: null, mensaje: null, dm: null,
  };
  const d = datos(guild.id);
  (d.citas ??= {})[id] = c;
  const pago = tarjetaCita(guild, c);
  const dm = await agente.send({ ...pago, allowedMentions: { parse: [] } }).catch(() => null);
  if (dm) c.dm = { canal: dm.channelId, mensaje: dm.id };
  const ch = canal(interaction, iaa ? "citacionesIaa" : "citaciones");
  const msg = await ch.send({ ...pago, allowedMentions: { users: [agente.id] } });
  c.canal = msg.channelId;
  c.mensaje = msg.id;
  save();
  return { c, msg, dm };
}

/** Vuelve a dibujar las dos tarjetas (canal y privado) */
async function redibujar(client, guild, c) {
  const pago = { ...tarjetaCita(guild, c), allowedMentions: { parse: [] } };
  for (const [chId, msgId] of [[c.canal, c.mensaje], [c.dm?.canal, c.dm?.mensaje]]) {
    if (!chId) continue;
    const ch = await client.channels.fetch(chId).catch(() => null);
    await ch?.messages.edit(msgId, pago).catch((err) => log.warn("SAPD: no se pudo redibujar la citación:", err.message));
  }
}

const no = (interaction, guildId, texto) => interaction.reply({ embeds: [falla(guildId, texto)], flags: MessageFlags.Ephemeral });

/** Privado con los datos de la citación (al apuntar el recordatorio y en cada aviso) */
function privadoRecordatorio(guild, c, cabecera, texto) {
  const url = `https://discord.com/channels/${guild.id}/${c.canal}/${c.mensaje}`;
  return v2(
    box(
      [
        cabeceraSapd(logo(guild), etiqueta("Recordatorio SAPD", guild.name), cabecera, texto),
        "===",
        [
          campo(1, "Agente citado", `<@${c.agente}>`),
          campo(2, "Fecha y hora", `${discordTime(c.cuando, "f")} (${discordTime(c.cuando, "R")})`),
          campo(3, "Lugar", c.lugar),
          campo(4, "Motivo", c.motivo),
        ].join("\n\n"),
      ],
      c.color,
    ),
    row(linkBtn(`Ver citación #${pad(c.numero)}`, url)),
  );
}

registrarBoton("cita", async (interaction, accion, guildId, id) => {
  const c = db.sapd?.[guildId]?.citas?.[id];
  const guild = interaction.client.guilds.cache.get(guildId);
  if (!c || !guild) return no(interaction, guildId, "Esta citación ya no existe.");
  const uid = interaction.user.id;

  if (accion === "asistir") {
    if (uid !== c.agente) return no(interaction, guildId, "Solo el agente citado puede confirmar su asistencia.");
    if (!c.asistencia) {
      c.asistencia = Date.now();
      save();
    }
    await interaction.update({ ...tarjetaCita(guild, c), allowedMentions: { parse: [] } });
    return redibujar(interaction.client, guild, c);
  }

  if (accion === "recordar") {
    if (uid !== c.agente && uid !== c.por) return no(interaction, guildId, "Solo el agente citado y quien le ha citado pueden apuntar el recordatorio.");
    if (c.cuando <= Date.now()) return no(interaction, guildId, "Esta citación ya ha pasado.");
    if (c.recordatorios[uid]) return no(interaction, guildId, "Ya tienes el recordatorio apuntado: te escribiré por privado 24 horas y 30 minutos antes.");
    const ahora = Date.now();
    // los avisos que ya no llegan a tiempo se dan por enviados
    const r = Object.fromEntries(AVISOS.map(([k, antes]) => [k, c.cuando - antes <= ahora]));
    const ok = await interaction.user
      .send({
        ...privadoRecordatorio(guild, c, "Recordatorio apuntado", "Te escribiré por privado **24 horas** y **30 minutos** antes de la citación."),
        allowedMentions: { parse: [] },
      })
      .catch(() => null);
    if (!ok) return no(interaction, guildId, "No puedo escribirte por privado: abre tus mensajes directos y vuelve a pulsar el botón.");
    c.recordatorios[uid] = r;
    save();
    return interaction.reply({
      content: `${E(guildId, "aceptado", "✅")} Recordatorio apuntado: te avisaré por privado 24 horas y 30 minutos antes.`,
      flags: MessageFlags.Ephemeral,
    });
  }
});

/** scheduler.js (cada 30 s): avisos de 24 h y 30 min de las citaciones con recordatorio */
export async function revisarRecordatorios(client) {
  const ahora = Date.now();
  for (const [guildId, d] of Object.entries(db.sapd ?? {})) {
    for (const c of Object.values(d.citas ?? {})) {
      if (c.cuando + H < ahora) continue;
      for (const [uid, r] of Object.entries(c.recordatorios ?? {})) {
        for (const [k, antes, cabecera, texto] of AVISOS) {
          if (r[k] || ahora < c.cuando - antes) continue;
          r[k] = true;
          save();
          const guild = client.guilds.cache.get(guildId);
          if (!guild) continue;
          const user = await client.users.fetch(uid).catch(() => null);
          await user
            ?.send({ ...privadoRecordatorio(guild, c, cabecera, texto), allowedMentions: { parse: [] } })
            .catch((err) => log.warn(`SAPD: no se pudo enviar el recordatorio de ${c.id} a ${uid}:`, err.message));
        }
      }
    }
  }
}
