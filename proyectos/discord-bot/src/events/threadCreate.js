// Foros: sugerencias con votación 👍/👎 y etiqueta «En revisión»,
// bugs con plantilla de seguimiento y ayuda con recordatorio de marcar «Resuelto».

import { Events } from "discord.js";
import config from "../config.js";
import { box, etiqueta, h2, v2 } from "../lib/ui.js";
import { categories } from "../servidor/plan.js";

// Respuestas automáticas con el mismo estilo que los paneles (título en mayúsculas y subrayado,
// pasos numerados, tono enunciativo)
const avisos = {
  sugerencia: () =>
    v2(
      box([
        etiqueta("💡 Sugerencia", "**en revisión**"),
        h2("Sugerencia recibida"),
        "---",
        [
          "**`01`**  La comunidad vota con 👍 / 👎 en el **primer mensaje**",
          "**`02`**  El equipo la **revisa** y cambia su etiqueta",
          "**`03`**  Si se acepta, se anuncia en actualizaciones",
        ].join("\n"),
        "---",
        "-# Gracias por ayudar a mejorar el servidor y los proyectos.",
      ]),
    ),
  sugerenciaEn: () =>
    v2(
      box([
        etiqueta("💡 Suggestion", "**in review**"),
        h2("Suggestion received"),
        "---",
        [
          "**`01`**  The community votes with 👍 / 👎 on the **first message**",
          "**`02`**  The team **reviews** it and changes its tag",
          "**`03`**  If accepted, it is announced in updates",
        ].join("\n"),
        "---",
        "-# Thanks for helping improve the server and the projects.",
      ]),
    ),
  bugEn: () =>
    v2(
      box([
        etiqueta("🐛 Bug", "**received**"),
        h2("Thanks for reporting"),
        "---",
        "To fix it sooner, it helps if the post has:",
        [
          "**`01`**  The **steps** to reproduce it",
          "**`02`**  What you **expected** to happen",
          "**`03`**  Screenshots or the **console error** (F8 in FiveM)",
        ].join("\n"),
        "---",
        "-# The team changes the tag to 🟡 Confirmed and ✅ Fixed as it progresses.",
      ]),
    ),
  ayudaEn: () => v2(box([etiqueta("🆘 Help", "**open**"), "When it is solved, the **✅ Solved** tag helps others find the answer."])),
  bug: () =>
    v2(
      box([
        etiqueta("🐛 Bug", "**recibido**"),
        h2("Gracias por avisar"),
        "---",
        "Para arreglarlo antes, ayuda que el post tenga:",
        [
          "**`01`**  Los **pasos** para reproducirlo",
          "**`02`**  Qué se **esperaba** que pasara",
          "**`03`**  Capturas o el **error de la consola** (F8 en FiveM)",
        ].join("\n"),
        "---",
        "-# El equipo cambia la etiqueta a 🟡 Confirmado y ✅ Arreglado según avanza.",
      ]),
    ),
  ayuda: () =>
    v2(
      box([
        etiqueta("🆘 Ayuda", "**abierta**"),
        "Cuando esté resuelto, la etiqueta **✅ Resuelto** ayuda a que otros encuentren la solución.",
      ]),
    ),
};

const forums = Object.fromEntries(
  categories
    .flatMap((c) => c.channels)
    .filter((c) => c.type === "forum")
    .map((c) => [c.key, c]),
);

const keyOf = (channelId) => Object.keys(forums).find((k) => config.ids.channels[k] === channelId);
const findTag = (forum, text) => forum.availableTags.find((t) => t.name.includes(text))?.id;

export default {
  name: Events.ThreadCreate,

  /** @param {import("discord.js").AnyThreadChannel} thread */
  async execute(thread, newlyCreated) {
    if (!newlyCreated || !thread.parent) return;
    const key = keyOf(thread.parentId);
    if (!key) return;
    const def = forums[key];
    const en = key.startsWith("en_");

    // el mensaje inicial puede tardar un momento en existir
    const starter = await thread.fetchStarterMessage().catch(() => null);

    if (def.suggestions) {
      if (starter) {
        await starter.react("👍").catch(() => {});
        await starter.react("👎").catch(() => {});
      }
      const review = findTag(thread.parent, en ? "In review" : "En revisión");
      if (review && !thread.appliedTags.includes(review)) {
        await thread.setAppliedTags([...thread.appliedTags, review].slice(0, 5)).catch(() => {});
      }
      await thread.send({ ...(en ? avisos.sugerenciaEn() : avisos.sugerencia()), allowedMentions: { parse: [] } }).catch(() => {});
      return;
    }

    if (def.bugs) {
      await thread.send({ ...(en ? avisos.bugEn() : avisos.bug()), allowedMentions: { parse: [] } }).catch(() => {});
      return;
    }

    if (def.reaction && starter) await starter.react(def.reaction).catch(() => {});
    if (key === "ayuda" || key === "en_ayuda") {
      await thread.send({ ...(en ? avisos.ayudaEn() : avisos.ayuda()), allowedMentions: { parse: [] } }).catch(() => {});
    }
  },
};
