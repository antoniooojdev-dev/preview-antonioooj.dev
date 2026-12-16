// Verificación en dos pasos:
//  1. #normas → «He leído y acepto las normas» (verify:normas) guarda que las aceptó
//  2. #verificación → «Verificarme» (verify:go) da el rol de miembro, solo si ya las aceptó
// Los mensajes de los canales son iguales para todos: lo personal (botón cambiado, avisos) se
// enseña en respuestas que solo ve quien pulsa.

import { ButtonStyle } from "discord.js";
import { box, btn, etiqueta, gallery, h1, h3, linkBtn, MAYUS, row, v2, v2Ephemeral } from "../lib/ui.js";
import { extra } from "../servidores.js";
import config, { de } from "../config.js";
import { db, save } from "../lib/store.js";
import { sendLog } from "../lib/logger.js";
import { aplicar, idiomaDe, idiomaRow, idiomasDe, preferencia } from "./idioma.js";
import { emojis, LANGS } from "../servidor/plan.js";

const canal = (id, txt) => (id ? `<#${id}>` : txt);
const enlaceCanal = (guildId, id) => `https://discord.com/channels/${guildId}/${id}`;

/** db.normas[guildId][userId] = fecha en que aceptó las normas */
function aceptadas(guildId) {
  db.normas ??= {};
  db.normas[guildId] ??= {};
  return db.normas[guildId];
}

/** Mensaje fijo de #verificación (lo publica el setup; en servidores extra, npm run paneles-extra) */
export function panelMessage(guildId, { banner } = {}) {
  const { channels: { rules }, nombre, tema, extra: esExtra } = de(guildId);
  // servidor de AJ: bilingüe y con un solo botón; el idioma se elige después, en la respuesta
  if (!esExtra) {
    return v2(
      box([
        h1("Verificación · Verification"),
        "---",
        [
          `**\`01\`  NORMAS · RULES**`,
          `Se aceptan en ${canal(rules, "#normas")} con el botón de debajo.`,
          `-# Accept them in ${canal(rules, "#normas")} with the button below them.`,
          "",
          `**\`02\`  VERIFICACIÓN · VERIFICATION**`,
          "Con las normas aceptadas, el botón de aquí abajo desbloquea el servidor. Después se elige el **idioma**.",
          "-# Once the rules are accepted, the button below unlocks the server. Then you pick your **language**.",
        ].join("\n"),
        "---",
        "-# Un paso rápido que frena a los **bots** y las **raids** · A quick step that stops **bots** and **raids**.",
      ], tema.color),
      row(btn("verify:go", "Verificarme · Verify me", { emoji: emojis.aceptoNormas, style: tema.ok })),
    );
  }
  return v2(
    box([
      banner && gallery(banner),
      nombre && etiqueta(nombre),
      h1("Verificación"),
      "---",
      [
        `**\`01\`  NORMAS**`,
        `Se aceptan en ${canal(rules, "#normas")}, con el botón que hay debajo de ellas.`,
        "",
        `**\`02\`  VERIFICACIÓN**`,
        "Con las normas aceptadas, el botón de aquí abajo desbloquea **todo el servidor**.",
      ].join("\n"),
      "---",
      "-# Un paso rápido que frena a los **bots** y las **raids**.",
    ], tema.color),
    row(btn("verify:go", "Verificarme", { emoji: "🔓", style: tema.ok })),
  );
}

/** Normas de un servidor extra (src/servidores.js → normas) con el botón de aceptarlas debajo */
export function normasMessage(guildId, { banner } = {}) {
  const { nombre, tema } = de(guildId);
  const normas = extra(guildId)?.normas ?? [];
  return v2(
    box([
      banner && gallery(banner),
      nombre && etiqueta(nombre),
      h1("Normas"),
      `Para entrar a${nombre ? ` **${nombre}**` : "l servidor"} hace falta **leerlas** y confirmarlo con el botón de abajo.`,
      "===",
      normas.length && normas.map(([t, d], i) => `**\`${String(i + 1).padStart(2, "0")}\`  ${MAYUS(t)}**\n${d}`).join("\n\n"),
      normas.length && "===",
      "-# Rolear en la ciudad implica conocerlas: no saberlas __no exime__ de una sanción.",
      "-# Después, el último paso es el botón de verificación.",
    ], tema.color),
    row(btn("verify:normas", "He leído y acepto las normas", { emoji: "✅", style: tema.ok })),
  );
}

/** Botón desactivado que confirma que ya aceptó las normas */
const yaConfirmado = (estilo = ButtonStyle.Success, en = false) =>
  row(btn("verify:hecho", en ? EN_TXT.confirmado : "Ya has confirmado la lectura de las normas", { emoji: "✅", style: estilo, disabled: true }));

/** Recuadro «elige tu idioma» con su menú (servidor de AJ; solo lo ve quien pulsa) */
const elegirIdioma = (cabecera, color) => [
  box([
    ...cabecera,
    "---",
    h3("Idioma · Language"),
    "El menú de abajo decide qué categorías se ven; se pueden elegir **los dos**.",
    "-# The menu below decides which categories you see; you can pick **both**.",
  ], color),
  idiomaRow(),
];

// textos de las respuestas en inglés (servidor de AJ)
const EN_TXT = {
  yaAceptadas: "The rules are already **accepted**.",
  paso1: "Step 1 of 2",
  completado: "**done**",
  aceptadas: "Rules accepted",
  queda: (v) => `One last step: the button in ${v}.`,
  faltan: "Rules missing",
  faltanTxt: (r) => `To verify you first need to accept the rules in ${r}.`,
  irNormas: "Go to the rules",
  confirmado: "You have already confirmed the rules",
};

/** @param {import("discord.js").ButtonInteraction} interaction */
export async function onButton(interaction, action) {
  const { guild, member, user } = interaction;
  const g = de(guild.id);
  const en = !g.extra && idiomaDe(interaction) === "en";
  const caja = (partes) => box(partes, g.tema.color); // recuadros con el color del servidor
  const roleId = g.roles.verified;
  const verificado = !!roleId && member.roles.cache.has(roleId);
  const lista = aceptadas(guild.id);
  const responder = (...partes) => interaction.reply(v2Ephemeral(...partes));
  const { verificacion } = g.ids;

  // ── paso 1: aceptar las normas ──
  if (action === "normas") {
    // ya verificado en el servidor de AJ: de paso, aquí se puede cambiar de idioma
    if (verificado && !g.extra) return responder(...elegirIdioma([en ? EN_TXT.yaAceptadas : "Las normas ya están **aceptadas**."], g.tema.color));
    if (verificado || lista[user.id]) {
      return responder(caja([en ? EN_TXT.yaAceptadas : "Las normas ya están **aceptadas**."]), yaConfirmado(g.tema.ok, en));
    }
    lista[user.id] = Date.now();
    save();
    await sendLog(guild, { title: "📜 Normas aceptadas", color: config.colors.neutral, description: `${user} (${user.id})` });
    return responder(
      caja([
        etiqueta(en ? EN_TXT.paso1 : "Paso 1 de 2", en ? EN_TXT.completado : "**completado**"),
        h3(en ? EN_TXT.aceptadas : "Normas aceptadas", g.extra ? undefined : "✅"),
        en ? EN_TXT.queda(canal(verificacion, "#verification")) : `Queda un último paso: el botón de ${canal(verificacion, "#verificación")}.`,
      ]),
      yaConfirmado(g.tema.ok, en),
    );
  }

  // ── paso 2: verificarse ──
  if (action !== "go") return;
  if (!roleId) return responder(caja(["La verificación no está configurada (falta el rol de miembro)."]));
  if (verificado) {
    // ya verificado: el botón sirve para cambiar de idioma
    if (!g.extra) return responder(...elegirIdioma(["**Ya estás verificado** · You are already verified"], g.tema.color));
    return responder(caja(["**Ya estás verificado**: tienes acceso a todo el servidor."]));
  }

  if (!lista[user.id]) {
    const { rules } = g.channels;
    return responder(
      caja([
        h3(en ? EN_TXT.faltan : "Faltan las normas", g.extra ? undefined : "📜"),
        en ? EN_TXT.faltanTxt(canal(rules, "#normas")) : `Para verificarse hace falta haber aceptado antes las normas de ${canal(rules, "#normas")}.`,
      ]),
      ...(rules ? [row(linkBtn(en ? EN_TXT.irNormas : "Ir a las normas", enlaceCanal(guild.id, rules), "📜"))] : []),
    );
  }

  try {
    await member.roles.add(roleId, "Verificación por botón (normas aceptadas)");
    // servidor de AJ: de entrada, el idioma que ya tuviera o el de su Discord (así nunca se queda
    // sin ver nada si cierra el mensaje); el menú de la respuesta lo cambia
    if (!g.extra && !idiomasDe(member).length) await aplicar(member, preferencia(guild.id, user.id) ?? [idiomaDe(interaction)]);
  } catch {
    return responder(caja(["No se ha podido dar el rol. Un administrador tiene que revisar que el rol del bot esté **por encima** del de miembro."]));
  }

  await sendLog(guild, {
    title: "✅ Usuario verificado",
    color: config.colors.success,
    description: `${user} (${user.id})`,
  });
  if (!g.extra) {
    return responder(
      ...elegirIdioma([etiqueta("Paso 2 de 2 · Step 2 of 2", "**completado · done**"), h3("Verificado · Verified", "🔓")], g.tema.color),
    );
  }
  return responder(
    caja([
      etiqueta("Paso 2 de 2", "**completado**"),
      h3("Verificado"),
      "Ya tienes acceso a **todo el servidor**.",
    ]),
  );
}
