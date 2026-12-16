// Idiomas del servidor de AJ: cada uno tiene su rol (plan.js → LANGS) y con él se ven sus
// categorías. Se eligen con el menú que sale al verificarse (uno o los dos); para cambiarlo después,
// el botón de #normas vuelve a enseñarlo.
// Antes de verificarse solo se guarda la elección (db.idioma); los roles se dan al verificarse,
// para que nadie vea el servidor sin haber aceptado las normas.

import { parseEmoji, StringSelectMenuBuilder } from "discord.js";
import config from "../config.js";
import { db, save } from "../lib/store.js";
import { box, etiqueta, h3, row, v2Ephemeral } from "../lib/ui.js";
import { LANGS } from "../servidor/plan.js";

const rolDe = (lang) => config.ids.roles[LANGS[lang].role];

/** db.idioma[guildId][userId] = ["es", "en"] */
function prefs(guildId) {
  db.idioma ??= {};
  db.idioma[guildId] ??= {};
  return db.idioma[guildId];
}

export const preferencia = (guildId, userId) => prefs(guildId)[userId] ?? null;

/** Idiomas que tiene ahora (por sus roles) */
export const idiomasDe = (member) => Object.keys(LANGS).filter((l) => rolDe(l) && member.roles.cache.has(rolDe(l)));

/**
 * Idioma en el que contestarle: el de sus roles; si tiene los dos o ninguno, el de su Discord
 * (interaction.locale). Español por defecto.
 */
export function idiomaDe(interaction) {
  const tiene = interaction.member ? idiomasDe(interaction.member) : [];
  if (tiene.length === 1) return tiene[0];
  const pref = preferencia(interaction.guildId, interaction.user.id);
  if (pref?.length === 1) return pref[0];
  return String(interaction.locale ?? "es").startsWith("es") ? "es" : "en";
}

/** Deja exactamente los roles de idioma de la lista */
export async function aplicar(member, langs) {
  const quiero = langs.map(rolDe).filter(Boolean);
  const todos = Object.keys(LANGS).map(rolDe).filter(Boolean);
  const add = quiero.filter((id) => !member.roles.cache.has(id));
  const remove = todos.filter((id) => !quiero.includes(id) && member.roles.cache.has(id));
  if (add.length) await member.roles.add(add, "Idioma elegido");
  if (remove.length) await member.roles.remove(remove, "Idioma elegido");
  prefs(member.guild.id)[member.id] = langs;
  save();
}

/** Menú «Idioma · Language» (uno o los dos) */
export const idiomaRow = () =>
  row(
    new StringSelectMenuBuilder()
      .setCustomId("idioma:set")
      .setPlaceholder("🌐 Idioma · Language…")
      .setMinValues(1)
      .setMaxValues(Object.keys(LANGS).length)
      .addOptions(
        Object.entries(LANGS).map(([value, l]) => ({
          value,
          label: l.label,
          emoji: parseEmoji(l.emoji),
          description: value === "es" ? "Ver las categorías en español" : "See the English categories",
        })),
      ),
  );

const nombres = (langs) => langs.map((l) => `${LANGS[l].emoji} **${LANGS[l].label}**`).join("  ·  ");

export async function onSelect(interaction, action) {
  if (action !== "set") return;
  const langs = interaction.values.filter((v) => LANGS[v]);
  const verificado = config.roles.verified && interaction.member.roles.cache.has(config.roles.verified);
  const en = langs.length === 1 && langs[0] === "en";

  if (!verificado) {
    // solo se guarda: los roles llegan al verificarse
    prefs(interaction.guildId)[interaction.user.id] = langs;
    save();
    return interaction.reply(
      v2Ephemeral(
        box([
          etiqueta(en ? "🌐 Language" : "🌐 Idioma", en ? "**saved**" : "**guardado**"),
          nombres(langs),
          en
            ? "-# It is applied when you **verify** (accept the rules, then the button in #verification)."
            : "-# Se aplica al **verificarte** (aceptar las normas y el botón de #verificación).",
        ]),
      ),
    );
  }

  try {
    await aplicar(interaction.member, langs);
  } catch {
    return interaction.reply(v2Ephemeral(box(["No se han podido cambiar los roles de idioma · Could not change the language roles."])));
  }
  return interaction.reply(
    v2Ephemeral(
      box([
        etiqueta(en ? "🌐 Language" : "🌐 Idioma", en ? "**updated**" : "**actualizado**"),
        h3(en ? "Language updated" : "Idioma actualizado", "✅"),
        nombres(langs),
        en ? "-# Your categories are unlocked now." : "-# Ya tienes desbloqueadas sus categorías.",
      ]),
    ),
  );
}
