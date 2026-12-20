// Guía + ejemplo de cada comando SAPD en sus canales (categoría REVOLUCIÓN SHOW del servidor
// 845710322950209587). La primera vez envía; después edita los mismos mensajes (IDs en
// data/extra.json → <guild>.sapd). Solo REST: no hace falta parar el bot.
//   node --env-file=.env src/servidor/sapd-ejemplos.js

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { REST, Routes, TextDisplayBuilder } from "discord.js";
import { de } from "../config.js";
import { servidores } from "../servidores.js";
import { ansi, cfg, E, fechaLarga, tarjeta } from "../features/sapd.js";
import { tarjetaCita } from "../features/citaciones.js";
import { box, etiqueta, h1, h3, v2, withThumb } from "../lib/ui.js";
import { log } from "../lib/logger.js";

const G = "845710322950209587";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "../..");
const FILE = join(RAIZ, "data/extra.json");
const guardados = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {};
const rest = new REST().setToken(process.env.DISCORD_TOKEN);

const c = cfg(G);
const K = c.canales;
const RADIO = "1582074379288846466";
const DENUNCIAS = "1582074380849127586";
const PANEL_TICKETS = servidores[G].channels.abrir_ticket;
const PANEL_IAA = servidores[G].panelesTickets.find((p) => p.clave === "tickets_iaa").canal;
const color = de(G).tema.color;

// el bot en este servidor: su foto (la de SAPD) para las tarjetas
const yo = await rest.get(Routes.guildMember(G, (await rest.get(Routes.user("@me"))).id));
const avatar = yo.avatar
  ? `https://cdn.discordapp.com/guilds/${G}/users/${yo.user.id}/avatars/${yo.avatar}.png?size=256`
  : `https://cdn.discordapp.com/avatars/${yo.user.id}/${yo.user.avatar}.png?size=256`;
const guild = { id: G, members: { me: { displayAvatarURL: () => avatar } } };
const BOT = yo.user.id;

/** Guía: qué hace el comando, quién lo usa, sus opciones y qué pasa después */
function guia({ titulo, comando, quien, opciones = [], pasa }) {
  return v2(
    box(
      [
        withThumb(avatar, etiqueta("SAPD", "Cómo funciona"), h1(titulo), `-# ${comando}`),
        "===",
        `**QUIÉN PUEDE USARLO**\n${quien}`,
        opciones.length && `**OPCIONES**\n${opciones.map(([o, t]) => `\`${o}\`  ·  ${t}`).join("\n")}`,
        `**QUÉ PASA**\n${pasa}`,
        "---",
        "-# Debajo tienes un ejemplo de cómo queda.",
      ],
      color,
    ),
  );
}

/** Ejemplo: la tarjeta de verdad, con datos de prueba */
const ejemplo = (o) => tarjeta({ guild, por: BOT, pie: "EJEMPLO", ...o });
// citación de ejemplo: el diseño de verdad, sin los botones y con «EJEMPLO» debajo
const ejemploCita = (o) => {
  const p = tarjetaCita(guild, { id: "ejemplo", numero: 1, por: BOT, at: Date.now(), asistencia: null, recordatorios: {}, ...o });
  p.components = p.components.filter((x) => x.data?.type === 17); // solo el recuadro (sin mención ni botones)
  p.components[0].addTextDisplayComponents(new TextDisplayBuilder().setContent("-# EJEMPLO"));
  return p;
};

// en los ejemplos, las menciones son a la cuenta del dueño del servidor (sin avisarle: allowed_mentions vacío)
const YO = (await rest.get(Routes.guild(G))).owner_id;
const M = `<@${YO}>`;
const LEIDO = `${E(G, "aceptado", "✅")} Lectura confirmada por ${M} · ${"<t:" + Math.floor(Date.now() / 1000) + ":f>"}`;
const DIA = 86400000;
const canales = [
  [K.citaciones, "citacion", [
    guia({
      titulo: "Citaciones",
      comando: "/citación tipo:Normal agente fecha motivo [lugar]",
      quien: "Desde **Sargento I**, y los mandos.",
      opciones: [["tipo", "Normal (o Asuntos internos, que sale en su canal)"], ["agente", "a quién se cita"], ["fecha", "día y hora (ej.: 16/12 a las 21:00)"], ["motivo", "por qué se le cita"], ["lugar", "opcional; si no, «Comisaría»"]],
      pasa: "La citación sale en este canal y le llega al agente por privado, con **Confirmar asistencia** (solo el agente) y **Apuntar recordatorio** (el agente o quien le cita): el bot avisa por privado 24 horas y 30 minutos antes.",
    }),
    ejemploCita({
      iaa: false, agente: YO, cuando: Date.now() + 2 * DIA, color: c.colores.citacion,
      lugar: "Comisaría de Vespucci, despacho del capitán", motivo: "Revisión del informe de la persecución del 14/12.",
    }),
  ]],
  [K.citacionesIaa, "citacionIaa", [
    guia({
      titulo: "Citaciones de Asuntos internos",
      comando: "/citación tipo:Asuntos internos (IAA) agente fecha motivo [lugar]",
      quien: "Solo la división **Asuntos internos**, y los mandos.",
      opciones: [["agente", "agente investigado"], ["fecha", "día y hora"], ["motivo", "qué se investiga"], ["lugar", "opcional"]],
      pasa: "Igual que una citación, pero de Asuntos internos: tarjeta aquí y por privado, con **Confirmar asistencia** y **Apuntar recordatorio** (aviso 24 horas y 30 minutos antes).",
    }),
    ejemploCita({
      iaa: true, agente: YO, cuando: Date.now() + 3 * DIA, color: c.colores.citacionIaa,
      lugar: "Oficina de Asuntos internos", motivo: "Denuncia #0003 por trato inadecuado a un detenido.",
    }),
  ]],
  [K.rangos, "rangos", [
    guia({
      titulo: "Gestión de rangos",
      comando: "/gestionar-rango agente rango-actual rango-proximo",
      quien: "Desde **Teniente I**, y los mandos. Solo a agentes de rango inferior al tuyo y nunca hasta tu rango.",
      opciones: [["agente", "a quién"], ["rango-actual", "el rango que tiene ahora (o «Sin rango»)"], ["rango-proximo", "el rango al que pasa: si es mayor, asciende; si es menor, desciende"]],
      pasa: `El bot le quita sus roles de rango y le pone el nuevo; si cambia de escala, también el rol de la escala. Le llega por privado con **Confirmar lectura**. Orden: ${c.rangos.join(" › ")}.`,
    }),
    ejemplo({
      cabecera: "Comunicados SAPD", tipo: "Ascenso", titulo: "Ascenso",
      lectura: LEIDO,
      campos: [["Agente", M], ["Ascendido por", `<@${BOT}>`], ["Rango", ansi(["Oficial III+", "gris"], ["  ▲  ", "verde", true], ["Sargento I", "verde", true])], ["Motivo", "Ascenso concedido por el mando en reconocimiento a su trabajo y compromiso con la SAPD."]],
      subtitulo: "Pasa a la Escala de Supervisión",
    }),
  ]],
  [K.sanciones, "sancion", [
    guia({
      titulo: "Sanciones",
      comando: "/registrar-sanción agente tipo motivo [dias]",
      quien: "Desde **Sargento I**, y los mandos.",
      opciones: [["tipo", "Amonestación verbal, Amonestación escrita, Suspensión de empleo, Degrado o Expulsión del cuerpo"], ["motivo", "qué ha pasado"], ["dias", "opcional: cuántos días dura; sale la fecha en que termina"]],
      pasa: "Sale aquí con su número y, si dura unos días, la fecha límite. Al agente le llega por privado con **Confirmar lectura**.",
    }),
    ejemplo({
      tipo: "Sanción", numero: 1, titulo: "Suspensión de empleo",
      campos: [["Agente", M], ["Sancionado por", `<@${BOT}>`], ["Tipo", "Suspensión de empleo"], ["Hasta", fechaLarga(Date.now() + 3 * DIA)], ["Motivo", "Uso del vehículo patrulla fuera de servicio."]],
    }),
  ]],
  [K.multas, "multa", [
    guia({
      titulo: "Multas retiradas",
      comando: "/retirar-multa ciudadano id nombre-multa fecha-multa referencia motivo [importe]",
      quien: "Desde **Sargento I**, y los mandos.",
      opciones: [["ciudadano", "nombre en el rol"], ["id", "ID del ciudadano"], ["nombre-multa", "nombre de la multa"], ["fecha-multa", "cuándo se puso, como texto"], ["referencia", "número de la multa"], ["motivo", "por qué se anula"], ["importe", "opcional, en $"]],
      pasa: "Queda constancia aquí de que esa multa está anulada.",
    }),
    ejemplo({
      tipo: "Multa retirada", numero: 1, titulo: "Multa retirada", subtitulo: "La multa queda anulada y no tiene que pagarse.",
      campos: [["Ciudadano", "Carlos Méndez"], ["ID", "48213"], ["Multa", "Exceso de velocidad en Vinewood Blvd"], ["Fecha de la multa", "18/12 por la noche"], ["Referencia", "M-0457"], ["Importe", "$1.500"], ["Motivo", "El radar estaba mal calibrado ese día."], ["Retirada por", `<@${BOT}>`]],
    }),
  ]],
  [K.ausencias, "ausencia", [
    guia({
      titulo: "Ausencias",
      comando: "/ausencia desde hasta motivo",
      quien: "**Cualquier agente** (con rango).",
      opciones: [["desde", "día en que empieza (20/12 o 20/12/2026)"], ["hasta", "día en que acaba"], ["motivo", "por qué"]],
      pasa: "Tu ausencia sale aquí para que los mandos lo sepan.",
    }),
    ejemplo({
      tipo: "Ausencia", numero: 1, titulo: "Ausencia",
      subtitulo: "8 días",
      campos: [["Agente", M], ["Inicio", fechaLarga(Date.UTC(2026, 11, 20, 11))], ["Fin", fechaLarga(Date.UTC(2026, 11, 27, 11))], ["Motivo", "Vacaciones de Navidad."]],
    }),
  ]],
  [K.codigos9, "codigo9", [
    guia({
      titulo: "Códigos 9",
      comando: "/códigos-9 accion [codigo] [implicado] [citizenid] [motivo] [detalles]",
      quien: "Desde **Sargento I**, y los mandos.",
      opciones: [["accion: Registrar", "rellena implicado, citizenid, motivo y detalles (opcional); luego te sale la lista"], ["accion: Lista", "los códigos 9 activos (solo lo ves tú)"], ["accion: Modificar", "elige el número en codigo y rellena solo las casillas que cambien"], ["accion: Retirar", "elige el número en codigo y escribe el motivo"]],
      pasa: "Cada código 9 tiene aquí su tarjeta (en verde), que se actualiza sola al modificarlo; al retirarlo pasa a rojo. La lista sale en amarillo.",
    }),
    ejemplo({
      tipo: "Código 9", numero: 1, titulo: "Nuevo código 9 registrado",
      campos: [["Implicado", "Tony Russo"], ["CitizenID", "`KXR48213`"], ["Registrado por", `<@${BOT}>`], ["Motivo", "Sospechoso de varios robos a tiendas en Davis."], ["Detalles", "Sultan negro, matrícula 52XKR418. Suele ir acompañado."]],
    }),
  ]],
  [K.comunicados, "comunicado", [
    guia({
      titulo: "Comunicados",
      comando: "/comunicado tipo titulo texto [division] [menciones] [color]",
      quien: "**División:** cualquier agente, en nombre de la que elija (o la suya). **IAA:** miembros de Asuntos internos o mandos. **Mi escala:** la de tu rango, desde Teniente I.",
      opciones: [["tipo", "División, Asuntos internos (IAA) o Mi escala"], ["titulo", "título del comunicado"], ["texto", "el comunicado; escribe \\n para saltar de línea"], ["division", "opcional, con tipo División: en nombre de cuál (vacío = la tuya)"], ["menciones", "opcional: roles o personas a mencionar (@rol @persona)"], ["color", "opcional: color de la barra en hex, p. ej. #fad97f"]],
      pasa: "El comunicado sale aquí firmado, con su color y el botón «Confirmar lectura»: cada lectura queda registrada en #lecturas-comunicados.",
    }),
    v2(
      box(
        [
          withThumb(avatar, etiqueta("Comunicados SAPD"), h1("Nuevo horario de la academia"), "-# Desde la **Academia**"),
          "===",
          "A partir del lunes, las clases para cadetes serán a las **20:00** en la sala de formación de la comisaría. La asistencia es obligatoria para pasar a Oficial I.",
          "---",
          `-# *Firmado por <@${BOT}>*  ·  <t:${Math.floor(Date.now() / 1000)}:f>`,
          "-# EJEMPLO",
        ],
        color,
      ),
    ),
  ]],
  [RADIO, "radio", [
    v2(
      box(
        [
          withThumb(avatar, etiqueta("SAPD", "Radio"), h1("Códigos radiales"), "-# También con **/códigos-radiales** (solo lo ves tú), desde cualquier canal."),
          ...c.codigosRadiales.flatMap(([t, cods]) => ["===", [`**${t.toLocaleUpperCase("es-ES")}**`, ...cods.map(([k, v]) => `\`${k}\`  ·  ${v}`)].join("\n")]),
        ],
        color,
      ),
    ),
  ]],
  [DENUNCIAS, "denuncia", [
    guia({
      titulo: "Denuncias",
      comando: "Ticket de Asuntos internos o «Denuncia de un suceso»  ·  /resolución-caso",
      quien: `**Denunciar a un agente:** en <#${PANEL_IAA}>. **Denunciar un suceso:** en <#${PANEL_TICKETS}>.\n**Resolver:** dentro del ticket. Casos de IAA: Asuntos internos, desde Teniente I o los mandos; el resto: desde Sargento I o el equipo del ticket.`,
      opciones: [["caso", "Asuntos internos (IAA), Denuncia de un suceso u Otro ticket"], ["botones", `${E(G, "aceptado", "✅")} Resuelta o ${E(G, "fallido", "❌")} Rechazada, sin escribir motivo`]],
      pasa: "La resolución sale en el ticket con «Confirmar lectura»: quien lo abrió no puede cerrarlo hasta confirmarla. Sale también en el aviso por privado y en la transcripción.",
    }),
    v2(
      box(
        [
          etiqueta("Revolución Los Santos", "Ticket **#0012**  ·  EJEMPLO"),
          h3("Resolución"),
          "---",
          `**\`01\`  ESTADO**\n${E(G, "aceptado", "✅")} **Resuelta**`,
          "---",
          `-# Por <@${BOT}>`,
        ],
        color,
      ),
    ),
  ]],
];

// color de cada canal: guía y ejemplo con la barra de su tipo
const CL = c.colores;
const COLOR = {
  citacion: [CL.citacion], citacionIaa: [CL.citacionIaa], rangos: [CL.ascenso], sancion: [CL.sancion], multa: [CL.multa],
  ausencia: [CL.ausencia], codigo9: [CL.codigo9], radio: [CL.radio],
  comunicado: [CL.comunicado, c.divisiones.find((d) => d.id === "academy").color],
  denuncia: [CL.denuncia, 0x22c55e],
};
const pintar = (body, color) => {
  if (color !== undefined) for (const x of body.components ?? []) if (x.type === 17) x.accent_color = color;
  return body;
};

const ids = ((guardados[G] ??= {}).sapd ??= {});
for (const [canal, clave, mensajes] of canales) {
  if (!canal) {
    log.warn(`${clave}: falta el canal`);
    continue;
  }
  ids[clave] ??= [];
  for (const [i, m] of mensajes.entries()) {
    const body = pintar({ ...JSON.parse(JSON.stringify(m)), allowed_mentions: { parse: [] } }, COLOR[clave]?.[i] ?? COLOR[clave]?.[0]);
    if (ids[clave][i]) {
      try {
        await rest.patch(Routes.channelMessage(canal, ids[clave][i]), { body });
        continue;
      } catch (err) {
        if (err?.status !== 404) throw err;
      }
    }
    const msg = await rest.post(Routes.channelMessages(canal), { body });
    ids[clave][i] = msg.id;
  }
  log.info(`${clave}: ${mensajes.length} mensaje(s) en ${canal}`);
}
writeFileSync(FILE, JSON.stringify(guardados, null, 2));
