// Aviso de que el Police Gold se retira de la tienda (va en su post del foro, en español y en inglés).
//   node --env-file=.env src/servidor/aviso-retirada.js --prueba <canalId>  → los dos idiomas en un canal de prueba
//   node --env-file=.env src/servidor/aviso-retirada.js --enviar            → a los posts del Police Gold

import { box, etiqueta, h2, v2 } from "../lib/ui.js";
import { enviar } from "./anuncio-script.js";

const POSTS = { es: "1582783834234032290", en: "1582783837593796810" };
const FECHA = Math.floor(Date.parse("2026-12-25T17:00:00+01:00") / 1000); // 17:00 en España
const DORADO = 0xd4af37;

const aviso = {
  es: () => [
    etiqueta("Aviso importante", "Sistema de Policía SAPD GOLD"),
    h2("El Police Gold se retira de la tienda"),
    "---",
    [
      "A partir del **25/12/2026 a las 17:00** (hora de España), el **Sistema de Policía SAPD GOLD** se quita de la tienda. Desde ese momento:",
      "- **Ya no se podrá adquirir.**",
      "- **Dejará de recibir actualizaciones.**",
    ].join("\n"),
    "---",
    `**Fecha de retirada:** <t:${FECHA}:R>`,
  ],
  en: () => [
    etiqueta("Important notice", "SAPD Police System GOLD"),
    h2("Police Gold is leaving the store"),
    "---",
    [
      "From **25 December 2026 at 17:00** (Spain time), the **SAPD Police System GOLD** will be removed from the store. From that moment:",
      "- **It will no longer be available to purchase.**",
      "- **It will stop receiving updates.**",
    ].join("\n"),
    "---",
    `**Removal date:** <t:${FECHA}:R>`,
  ],
};

const args = process.argv.slice(2);
const i = args.indexOf("--prueba");
const prueba = i >= 0 ? args[i + 1] : null;
if (!prueba && !args.includes("--enviar")) {
  console.error("Usa: aviso-retirada.js --prueba <canalId> | --enviar");
  process.exit(1);
}
for (const lang of ["es", "en"]) {
  const canal = prueba ?? POSTS[lang];
  const m = await enviar(canal, v2(box(aviso[lang](), DORADO)));
  console.log(`${lang} → canal ${canal}, mensaje ${m.id}`);
}
process.exit(0);
