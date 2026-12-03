// Roles auto-asignables (avisos e intereses) con menús desplegables, debajo de la guía.
// Mismo estilo que normas y verificación: recuadro con el texto y, debajo y fuera de él,
// los menús y los botones. Las respuestas (solo las ve quien pulsa) siguen el mismo diseño.

import { ButtonStyle, StringSelectMenuBuilder } from "discord.js";
import { box, btn, etiqueta, h1, h3, row, v2, v2Ephemeral } from "../lib/ui.js";
import config from "../config.js";
import { roles as planRoles } from "../servidor/plan.js";

const GROUPS = {
  avisos: { placeholder: "🔔 Elegir avisos…", emoji: "🔔", titulo: "Avisos", en: { placeholder: "🔔 Pick pings…", titulo: "Pings" } },
  intereses: { placeholder: "🧠 Elegir intereses…", emoji: "🧠", titulo: "Intereses", en: { placeholder: "🧠 Pick interests…", titulo: "Interests" } },
};
// el panel en inglés (#guide) lleva «:en» al final de sus customId
const G = (group, lang) => (lang === "en" ? { ...GROUPS[group], ...GROUPS[group].en } : GROUPS[group]);

const groupRoles = (group) => planRoles.filter((r) => r.group === group && config.ids.roles[r.key]);
const etiquetaRol = (r, lang) => (lang === "en" && r.en?.label) || r.label || r.name.replace(/^\S+\s/, "");
const descRol = (r, lang) => (lang === "en" && r.en?.desc) || r.desc;
const mencion = (id) => `<@&${id}>`;

export function panelMessage({ lang = "es", extras = [] } = {}) {
  const sufijo = lang === "en" ? ":en" : "";
  const selects = Object.keys(GROUPS)
    .filter((g) => groupRoles(g).length)
    .map((g) => {
      const list = groupRoles(g);
      return row(
        new StringSelectMenuBuilder()
          .setCustomId(`roles:pick:${g}${sufijo}`)
          .setPlaceholder(G(g, lang).placeholder)
          .setMinValues(0)
          .setMaxValues(list.length)
          .addOptions(list.map((r) => ({ label: etiquetaRol(r, lang), value: r.key, emoji: r.emoji, description: descRol(r, lang) }))),
      );
    });

  const lista = (g) => groupRoles(g).map((r) => `${r.emoji} ${etiquetaRol(r, lang)}`).join("  ·  ");
  if (lang === "en") {
    return v2(
      box([
        h1("Your roles"),
        "Each menu below leaves your roles **exactly as ticked**: whatever you untick is removed.",
        "---",
        [
          "**`01`  PINGS**",
          "You only get mentioned for what you pick.",
          `-# ${lista("avisos")}`,
          "",
          "**`02`  INTERESTS**",
          "So the community knows **what you like to talk about**.",
          `-# ${lista("intereses")}`,
          "",
          "**`03`  LANGUAGE**",
          "Spanish, English or **both**: each one unlocks its categories.",
        ].join("\n"),
      ]),
      selects,
      extras,
      row(
        btn("roles:mine:en", "My roles", { emoji: "👤" }),
        btn("roles:clear:en", "Remove all", { emoji: "🧹", style: ButtonStyle.Danger }),
      ),
    );
  }
  return v2(
    box([
      h1("Tus roles"),
      "Cada menú de aquí debajo deja los roles **tal cual se marquen**: lo que se desmarca, se quita.",
      "---",
      [
        "**`01`  AVISOS**",
        "Solo llegan menciones de lo que se elija.",
        `-# ${lista("avisos")}`,
        "",
        "**`02`  INTERESES**",
        "Para que la comunidad sepa de **qué te gusta hablar**.",
        `-# ${lista("intereses")}`,
        "",
        "**`03`  IDIOMA**",
        "Español, inglés o **los dos**: cada uno desbloquea sus categorías.",
      ].join("\n"),
    ]),
    // menús y botones debajo, fuera del recuadro
    selects,
    extras,
    row(
      btn("roles:mine", "Ver mis roles", { emoji: "👤" }),
      btn("roles:clear", "Quitar todos", { emoji: "🧹", style: ButtonStyle.Danger }),
    ),
  );
}

const responder = (interaction, ...partes) => interaction.reply(v2Ephemeral(box(partes)));

/** Menú desplegable: deja el grupo exactamente como lo ha marcado el usuario */
export async function onSelect(interaction, action, group, lang) {
  if (action !== "pick" || !GROUPS[group]) return;
  const en = lang === "en";
  const member = interaction.member;
  const all = groupRoles(group).map((r) => config.ids.roles[r.key]);
  const wanted = interaction.values.map((k) => config.ids.roles[k]).filter((id) => all.includes(id));

  const add = wanted.filter((id) => !member.roles.cache.has(id));
  const remove = all.filter((id) => !wanted.includes(id) && member.roles.cache.has(id));

  try {
    if (add.length) await member.roles.add(add, "Auto-roles");
    if (remove.length) await member.roles.remove(remove, "Auto-roles");
  } catch {
    return responder(
      interaction,
      etiqueta("❌ Roles"),
      h3(en ? "Could not change them" : "No se han podido cambiar"),
      en ? "The bot role must be **above** these roles. The team can check it." : "El rol del bot tiene que estar **por encima** de estos roles. El equipo lo puede revisar.",
    );
  }

  const { emoji, titulo } = G(group, lang);
  if (!add.length && !remove.length) {
    return responder(interaction, etiqueta(`${emoji} ${titulo}`), en ? "**No changes**: your roles were already like that." : "**Sin cambios**: los roles ya estaban así.");
  }
  return responder(
    interaction,
    etiqueta(`${emoji} ${titulo}`, en ? "**updated**" : "**actualizados**"),
    h3(en ? "Roles updated" : "Roles actualizados", "✅"),
    "---",
    [add.length && `**${en ? "ADDED" : "AÑADIDOS"}**\n${add.map((id) => `➕ ${mencion(id)}`).join("\n")}`, remove.length && `**${en ? "REMOVED" : "QUITADOS"}**\n${remove.map((id) => `➖ ${mencion(id)}`).join("\n")}`]
      .filter(Boolean)
      .join("\n\n"),
  );
}

export async function onButton(interaction, action, lang) {
  const en = lang === "en";
  const ids = (g) => groupRoles(g).map((r) => config.ids.roles[r.key]).filter((id) => interaction.member.roles.cache.has(id));
  const mine = Object.keys(GROUPS).flatMap(ids);

  if (action === "mine") {
    if (!mine.length) {
      return responder(interaction, etiqueta(en ? "👤 Your roles" : "👤 Tus roles"), en ? "**No ping or interest roles** yet. Pick them in the guide menus." : "**Ningún rol** de avisos ni intereses por ahora. Se eligen en los menús de la guía.");
    }
    return responder(
      interaction,
      etiqueta(en ? "👤 Your roles" : "👤 Tus roles"),
      h3(en ? "Your roles" : "Tus roles"),
      "---",
      Object.keys(GROUPS)
        .map((g) => {
          const { emoji, titulo } = G(g, lang);
          return `**${emoji} ${titulo.toLocaleUpperCase("es-ES")}**\n${ids(g).map(mencion).join("  ") || (en ? "-# None" : "-# Ninguno")}`;
        })
        .join("\n\n"),
    );
  }
  if (action === "clear") {
    if (!mine.length) return responder(interaction, etiqueta("🧹 Roles"), en ? "**No changes**: you had no ping or interest roles." : "**Sin cambios**: no había roles de avisos ni intereses.");
    await interaction.member.roles.remove(mine, "Auto-roles: quitar todos").catch(() => {});
    return en
      ? responder(interaction, etiqueta("🧹 Roles", "**removed**"), h3("Roles removed", "🧹"), `**${mine.length}** ping and interest roles removed.`)
      : responder(interaction, etiqueta("🧹 Roles", "**quitados**"), h3("Roles quitados", "🧹"), `Se han quitado **${mine.length}** roles de avisos e intereses.`);
  }
}
