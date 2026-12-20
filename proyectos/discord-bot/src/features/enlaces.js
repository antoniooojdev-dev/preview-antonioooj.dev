// Desplegable de enlaces: un menú en vez de una fila de botones.
// Cada opción lleva la URL como `value`; al elegirla, el bot responde (solo a quien la eligió)
// con un botón que abre ese enlace. customId "enlace:<es|en>".

import { parseEmoji, StringSelectMenuBuilder } from "discord.js";
import { box, linkBtn, row, v2Ephemeral } from "../lib/ui.js";

/**
 * Menú de enlaces.
 * @param {"es"|"en"} lang
 * @param {string} placeholder
 * @param {{label:string,url:string,emoji?:string,desc?:string}[]} enlaces  emoji = emoji del servidor (<:nombre:id>)
 * @param {{ estilo?: "creditos" }} [opciones]  creditos: respuesta en mayúsculas, sin «Pulsa el botón…» y botón «Acceder»
 */
export const menuEnlaces = (lang, placeholder, enlaces, { estilo } = {}) =>
  row(
    new StringSelectMenuBuilder()
      .setCustomId(`enlace:${lang}${estilo ? `:${estilo}` : ""}`)
      .setPlaceholder(placeholder)
      .addOptions(
        enlaces.map((e) => ({
          value: e.url,
          label: e.label,
          ...(e.desc && { description: e.desc }),
          ...(e.emoji && { emoji: parseEmoji(e.emoji) }),
        })),
      ),
  );

export async function onSelect(interaction, lang, estilo) {
  const url = interaction.values[0];
  if (!/^https:\/\//.test(url)) return;
  const en = lang === "en";
  const op = interaction.component.options.find((o) => o.value === url);
  const emoji = op?.emoji?.id ? `<${op.emoji.animated ? "a" : ""}:${op.emoji.name}:${op.emoji.id}>` : "";
  const btnEmoji = op?.emoji?.id ? { id: op.emoji.id, name: op.emoji.name } : undefined;
  if (estilo === "creditos") {
    return interaction.reply(
      v2Ephemeral(
        box([
          `${emoji} **${(op?.label ?? "Enlace").toLocaleUpperCase("es-ES")}**`,
          row(linkBtn("Acceder", url, btnEmoji)),
        ]),
      ),
    );
  }
  await interaction.reply(
    v2Ephemeral(
      box([
        `${emoji} **${op?.label ?? (en ? "Link" : "Enlace")}**`,
        `-# ${en ? "Click the button to open it" : "Pulsa el botón para abrirlo"}`,
        row(linkBtn(en ? "Open" : "Abrir", url, op?.emoji?.id ? { id: op.emoji.id, name: op.emoji.name } : undefined)),
      ]),
    ),
  );
}
