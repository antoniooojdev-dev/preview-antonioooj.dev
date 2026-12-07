// Comandos en dos idiomas: nombre y descripción en inglés para quien tiene Discord en inglés
// (Discord los muestra solo) y respuestas en inglés en los canales en inglés o con Discord en inglés.

import config from "../config.js";

const EN_LOCALES = ["en-US", "en-GB"];
const loc = (t) => Object.fromEntries(EN_LOCALES.map((l) => [l, t]));

/** Nombre y descripción en inglés de un comando, subcomando u opción (devuelve el mismo builder) */
export const enIngles = (b, nombre, descripcion) => {
  if (nombre) b.setNameLocalizations(loc(nombre));
  if (descripcion) b.setDescriptionLocalizations(loc(descripcion));
  return b;
};

// canales gemelos en inglés (en_*) y las categorías en inglés
const CATS_EN = ["cat_start", "cat_community", "cat_projects", "cat_content", "cat_services"];
const canalesEn = () => new Set(Object.entries(config.ids.channels ?? {}).filter(([k]) => k.startsWith("en_") || CATS_EN.includes(k)).map(([, id]) => id));

/** ¿Respondo en inglés? En el servidor principal, según el canal (o su categoría); fuera, según el idioma de Discord */
export function esIngles(interaction) {
  if (interaction.guildId === config.ids.guildId) {
    const en = canalesEn();
    const c = interaction.channel;
    return [interaction.channelId, c?.parentId, c?.parent?.parentId].some((id) => id && en.has(id));
  }
  return String(interaction.locale ?? "").startsWith("en");
}

/** t(interaction)("texto", "text") */
export const t = (interaction) => {
  const en = esIngles(interaction);
  return (es, ing) => (en ? ing : es);
};
