// /comunicado tipo titulo texto [menciones] [color] · comunicado oficial en nombre de la división o la
// escala del que lo envía, o de Asuntos internos (IAA), todo con las casillas del comando (sin formulario).
//  · División: la de la casilla «division» (sin ser miembro) o, si se deja vacía, la del autor (su rol);
//    si no tiene ninguna, sale en nombre de la SAPD en general.
//    Escala: la de su rango (desde Teniente I, permisos.comunicadoEscala).
//    IAA: miembros de Asuntos internos o permisos.comunicadoDivision.
//  · /permisos puede dar cada tipo a roles concretos (claves comunicado.division|iaa|escala): eso manda
//    sobre las reglas de aquí.
//  · texto: «\n» = salto de línea (se quitan los espacios de alrededor).
//  · menciones: roles o personas (@…) a los que avisa, en un mensaje aparte debajo.
//  · color: hex de la barra (#fad97f); si no, el de su escala o división.
// Sale en el canal de comunicados con el botón «Confirmar lectura»: cada lectura se apunta una vez y
// deja registro en sapd.canales.lecturas.

import { ButtonStyle, MessageFlags, SlashCommandBuilder } from "discord.js";
import {
  E, autocompletar, cabeceraSapd, canal, cfg, colorDe, datos, enDivision, escalaDeRango, falla, hecho, logo, puede, rangoDe, registrarBoton, siguiente, sinPermiso,
} from "../features/sapd.js";
import { discordTime } from "../lib/duration.js";
import { log } from "../lib/logger.js";
import { save } from "../lib/store.js";
import { box, btn, etiqueta, row, v2 } from "../lib/ui.js";
import { comprobar } from "../features/permisos.js";

const IAA = "internal"; // id de Asuntos internos en sapd.divisiones
const SAPD = { id: "sapd", nombre: "San Andreas Police Department" }; // sin división: la SAPD en general

const no = (interaction, texto) => interaction.reply({ embeds: [falla(interaction.guildId, texto)], flags: MessageFlags.Ephemeral });

/** División o escala del comunicado según el tipo (la elegida o la del autor); null si no hay */
function grupoDelAutor(member, tipo, elegida) {
  const c = cfg(member.guild.id);
  if (tipo === "division" && elegida) return c?.divisiones?.find((d) => d.id === elegida) ?? null;
  if (tipo === "iaa") return c?.divisiones?.find((d) => d.id === IAA) ?? null;
  if (tipo === "escala") {
    const i = rangoDe(member);
    return i < 0 ? null : (escalaDeRango(member.guild.id, i) ?? null);
  }
  // división: la primera que tenga (Asuntos internos, solo si no tiene otra)
  const suyas = (c?.divisiones ?? []).filter((d) => enDivision(member, d));
  // sin división: en nombre de la SAPD en general (color de los comunicados)
  return suyas.find((d) => d.id !== IAA) ?? suyas[0] ?? SAPD;
}

/** «hola \n adiós» → «hola» / «adiós» en dos líneas */
const saltos = (t) => t.replace(/[ \t]*\\n[ \t]*/g, "\n").trim();

/** #fad97f, fad97f o #fd7 → número; undefined si no hay; null si no es válido */
function leerColor(v) {
  if (!v) return undefined;
  let h = v.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(h)) h = [...h].map((x) => x + x).join("");
  return /^[0-9a-f]{6}$/i.test(h) ? parseInt(h, 16) : null;
}

/** Personas y roles de la casilla «menciones» (<@id>, <@!id>, <@&id>) */
function leerMenciones(v) {
  const users = new Set();
  const roles = new Set();
  for (const m of (v ?? "").matchAll(/<@(&|!)?(\d{17,20})>/g)) (m[1] === "&" ? roles : users).add(m[2]);
  return { users: [...users], roles: [...roles] };
}

/** Botón «Confirmar lectura» de un comunicado */
const botonLectura = (guildId, n) =>
  row(btn(`sapd:comleido:${n}`, "Confirmar lectura", { emoji: E(guildId, "confirmar_lectura", "📖"), style: ButtonStyle.Success }));

// sapd:comleido:<n> → apunta la lectura (una vez por persona) y la registra en el canal de lecturas
registrarBoton("comleido", async (interaction, n) => {
  const { guild, user } = interaction;
  const com = datos(guild.id).comunicados.find((c) => String(c.n) === String(n));
  if (!com) return no(interaction, "Este comunicado ya no existe.");
  com.lecturas ??= {};
  if (com.lecturas[user.id]) {
    return interaction.reply({
      embeds: [falla(guild.id, `Ya confirmaste la lectura de este comunicado el ${discordTime(com.lecturas[user.id], "f")}.`)],
      flags: MessageFlags.Ephemeral,
    });
  }
  const at = Date.now();
  com.lecturas[user.id] = at;
  save();
  await interaction.reply({
    content: `${E(guild.id, "aceptado", "✅")} Lectura confirmada.`,
    flags: MessageFlags.Ephemeral,
  });
  const id = cfg(guild.id)?.canales?.lecturas;
  const ch = id && (await guild.channels.fetch(id).catch(() => null));
  if (!ch) return log.warn("SAPD: falta el canal de lecturas de comunicados (sapd.canales.lecturas)");
  await ch
    .send({
      ...v2(
        box(
          [
            etiqueta("Lectura confirmada", `Comunicado **#${String(com.n).padStart(4, "0")}**`),
            `${E(guild.id, "aceptado", "✅")} <@${user.id}> ha leído **[${com.titulo}](${com.msg})**`,
            `-# ${discordTime(at, "f")}  ·  ${Object.keys(com.lecturas).length} lectura(s) en total`,
          ],
          colorDe(guild.id, "lectura"),
        ),
      ),
      allowedMentions: { parse: [] },
    })
    .catch((err) => log.warn("SAPD: no se pudo registrar la lectura:", err.message));
});

export default {
  soloExtra: true,
  data: new SlashCommandBuilder()
    .setName("comunicado")
    .setDescription("Publicar un comunicado de tu división, de Asuntos internos o de tu escala")
    .addStringOption((o) =>
      o
        .setName("tipo")
        .setDescription("En nombre de quién se publica")
        .setRequired(true)
        .addChoices({ name: "División", value: "division" }, { name: "Asuntos internos (IAA)", value: "iaa" }, { name: "Mi escala", value: "escala" }),
    )
    .addStringOption((o) => o.setName("titulo").setDescription("Título del comunicado").setRequired(true).setMaxLength(100))
    .addStringOption((o) => o.setName("texto").setDescription("Texto (escribe \\n para saltar de línea)").setRequired(true).setMaxLength(4000))
    .addStringOption((o) => o.setName("division").setDescription("Solo con tipo División: en nombre de cuál (vacío = la tuya)").setAutocomplete(true))
    .addStringOption((o) => o.setName("menciones").setDescription("Roles o personas a mencionar (@rol @persona…)").setMaxLength(1000))
    .addStringOption((o) => o.setName("color").setDescription("Color de la barra en hex, p. ej. #fad97f").setMaxLength(7)),

  async autocomplete(interaction) {
    return autocompletar(interaction, cfg(interaction.guildId)?.divisiones ?? []);
  },

  async execute(interaction) {
    if (await sinPermiso(interaction, "comunicado")) return;
    const tipo = interaction.options.getString("tipo", true);
    const elegida = tipo === "division" ? interaction.options.getString("division") : null;
    const g = grupoDelAutor(interaction.member, tipo, elegida);
    if (!g) {
      return no(
        interaction,
        tipo === "escala"
          ? "No tienes ningún rango de la SAPD, así que no hay escala desde la que publicar."
          : tipo === "iaa"
            ? "No está configurada la división de Asuntos internos."
            : elegida
              ? "Elige una división de la lista."
              : "No tienes rol de ninguna división: elige en nombre de cuál en la casilla **division**.",
      );
    }
    // /permisos (roles de ese tipo) manda; si no está configurado: escala desde Teniente I, IAA sus miembros
    // o mandos, división cualquiera que pueda usar /comunicado
    const porRoles = comprobar(interaction.member, `comunicado.${tipo}`);
    const permitido =
      porRoles ??
      (g === SAPD
        ? true
        : tipo === "escala"
        ? puede(interaction.member, "comunicadoEscala")
        : tipo === "iaa"
          ? enDivision(interaction.member, g) || puede(interaction.member, "comunicadoDivision")
          : true);
    if (!permitido) {
      return no(
        interaction,
        porRoles === false
          ? "No tienes ninguno de los roles que pueden publicar este tipo de comunicado."
          : tipo === "escala"
          ? "Los comunicados de una escala son para **Teniente I** o superior."
          : `Solo los miembros de **${g.nombre}** (o los mandos) publican en su nombre.`,
      );
    }
    const color = leerColor(interaction.options.getString("color"));
    if (color === null) return no(interaction, "El color tiene que ser un hex, por ejemplo **#fad97f**.");
    const titulo = interaction.options.getString("titulo", true).trim();
    const texto = saltos(interaction.options.getString("texto", true));
    const menciones = leerMenciones(interaction.options.getString("menciones"));

    const n = siguiente(interaction.guildId, "comunicado");
    const ch = canal(interaction, "comunicados");
    const msg = await ch.send({
      ...v2(
        box(
          [
            cabeceraSapd(logo(interaction.guild), etiqueta("Comunicados SAPD"), titulo, `Desde la **${g.nombre}**`),
            "===",
            texto,
            "---",
            `-# *Firmado por <@${interaction.user.id}>*  ·  ${discordTime(Date.now(), "f")}`,
          ],
          color ?? g.color ?? colorDe(interaction.guildId, "comunicado"),
        ),
        botonLectura(interaction.guildId, n),
      ),
      allowedMentions: { parse: [] },
    });
    // los componentes v2 no llevan `content`: el aviso va en un mensaje aparte, debajo
    if (menciones.users.length || menciones.roles.length) {
      await ch.send({
        content: [...menciones.roles.map((r) => `<@&${r}>`), ...menciones.users.map((u) => `<@${u}>`)].join(" "),
        allowedMentions: { roles: menciones.roles, users: menciones.users },
      });
    }

    datos(interaction.guildId).comunicados.push({ n, tipo, grupo: g.id, titulo, por: interaction.user.id, at: Date.now(), msg: msg.url, lecturas: {} });
    save();
    return hecho(interaction, `Comunicado publicado en nombre de **${g.nombre}**.`, msg);
  },
};
