// /script [nombre]: ficha de un script de FiveM a la venta (o el catálogo si no se elige ninguno).
// Los datos salen de la web (src/servidor/scripts-web.json: npm run scripts-web), los mismos que
// el foro 🎮・scripts-fivem y el canal 🛒・tienda. En inglés en los canales en inglés.

import { MessageFlags, SlashCommandBuilder } from "discord.js";
import config from "../config.js";
import { aLaVenta, categoriaDe, cifrasDe, clavesDe, docsDe, enDesarrollo, nombreDe, precioDe, resumenDe } from "../lib/catalogo.js";
import { enIngles, esIngles } from "../lib/idioma-cmd.js";
import { box, etiqueta, gallery, h1, linkBtn, row, v2 } from "../lib/ui.js";
import { emojis as E, SITE } from "../servidor/plan.js";

const tienda = (en) => config.ids.channels?.[en ? "en_tienda" : "tienda"];

function ficha(s, en) {
  const cifras = cifrasDe(s, en);
  return v2(
    box([
      gallery(s.portada),
      etiqueta(`${E.scriptsFivem} ${en ? "FiveM script" : "Script de FiveM"}`, `\`v${s.version}\``, categoriaDe(s, en)),
      h1(nombreDe(s, en)),
      resumenDe(s, en),
      clavesDe(s, en).map((c) => `- ${c}`).join("\n"),
      cifras && "---",
      cifras,
      "---",
      [
        `**${en ? "PRICE" : "PRECIO"}** · ${precioDe(s)}  ·  *${en ? "one-time payment" : "pago único"}*`,
        `**FRAMEWORKS** · ${s.frameworks.join("  ·  ")}`,
        `**${en ? "RESOURCE" : "RECURSO"}** · \`${s.recurso}\``,
      ].join("\n"),
    ]),
    row(linkBtn(en ? "Buy on the website" : "Comprar en la web", s.link, "🛒"), linkBtn(en ? "Docs" : "Documentación", docsDe(s), "📘")),
  );
}

function catalogo(en) {
  const venta = aLaVenta();
  const pronto = enDesarrollo();
  const canal = tienda(en);
  return v2(
    box([
      etiqueta(`${E.scriptsFivem} ${en ? "FiveM scripts" : "Scripts de FiveM"}`, `**${venta.length}** ${en ? "for sale" : "a la venta"}`),
      h1(en ? "Catalogue" : "Catálogo"),
      en ? "**One-time payment**, own interface and open configuration." : "**Pago único**, interfaz propia y configuración abierta.",
      "---",
      venta
        .map((s) => `**${nombreDe(s, en).toLocaleUpperCase(en ? "en-GB" : "es-ES")}**  ·  \`v${s.version}\`\n${precioDe(s)}  ·  ${s.frameworks.join(" · ")}`)
        .join("\n\n"),
      pronto.length ? "---" : null,
      pronto.length ? `🔜 **${en ? "COMING SOON" : "PRÓXIMAMENTE"}** · ${pronto.map((s) => nombreDe(s, en)).join("  ·  ")}` : null,
      "---",
      `-# ${en ? "`/script` with a name shows its full sheet" : "`/script` con un nombre muestra su ficha completa"}${canal ? `  ·  ${en ? "all of them in" : "todos en"} <#${canal}>` : ""}`,
    ]),
    row(linkBtn(en ? "See them on the website" : "Ver en la web", `${SITE}/servicios/fivem/`, "🛒"), linkBtn(en ? "Docs" : "Documentación", `${SITE}/documentacion/`, "📘")),
  );
}

export default {
  data: enIngles(
    new SlashCommandBuilder()
      .setName("script")
      .setDescription("Ficha de un script de FiveM a la venta: qué incluye, precio y enlaces")
      .addStringOption((o) =>
        enIngles(
          o
            .setName("nombre")
            .setDescription("El script (sin elegir ninguno, sale el catálogo)")
            .setRequired(false)
            .addChoices(...aLaVenta().map((s) => ({ name: s.nombre, name_localizations: { "en-US": s.nombreEn, "en-GB": s.nombreEn }, value: s.id }))),
          "name",
          "The script (leave it empty for the whole catalogue)",
        ),
      ),
    "script",
    "A FiveM script for sale: what it includes, price and links",
  ),

  async execute(interaction) {
    const en = esIngles(interaction);
    const s = aLaVenta().find((x) => x.id === interaction.options.getString("nombre"));
    // solo lo ve quien usa el comando
    await interaction.reply({ ...(s ? ficha(s, en) : catalogo(en)), allowedMentions: { parse: [] }, flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral });
  },
};
