// Aviso de que el Police Gold se retira de la tienda (va en su post del foro, en español y en inglés).
//   node --env-file=.env src/servidor/aviso-retirada.js --prueba <canalId>  → los dos idiomas en un canal de prueba
//   node --env-file=.env src/servidor/aviso-retirada.js --prueba <canalId> --editar <msgEs> <msgEn>  → redibuja la prueba
//   node --env-file=.env src/servidor/aviso-retirada.js --enviar            → a los posts del Police Gold

import { REST, Routes } from "discord.js";
import { box, etiqueta, gallery, h1, h3, linkBtn, row, v2 } from "../lib/ui.js";
import { enviar } from "./anuncio-script.js";

const POSTS = { es: "1582783834234032290", en: "1582783837593796810" };
const FECHA = Math.floor(Date.parse("2026-12-25T17:00:00+01:00") / 1000); // 17:00 en España
const DORADO = 0xd4af37;

const IMAGEN = "https://antonioooj.dev/fivem/policia-gold/media/tablet_sapd_gold_promo.webp";
const TIENDA = "https://antonioooj-dev-store.tebex.store/package/sapd-police-tablet-gold";
// emojis del servidor
const E = {
  aviso: "<:aviso:1582085610733174827>",
  informacion: "<:informacion:1582085604508827812>",
  eliminado: "<:eliminado:1578101828841775144>",
  cerrado: "<:cerrado:1582085576595611690>",
  pendiente: "<:pendiente:1578068588693159956>",
};
const CARRITO = { id: "1579809475592724531", name: "carrito" };

const aviso = {
  es: () => [
    gallery(IMAGEN),
    etiqueta("Aviso importante", "Sistema de Policía SAPD GOLD"),
    h1("El Police Gold se despide", E.aviso),
    "La edición dorada del sistema de policía llega al final de su camino y **se retira de la tienda**. Gracias a todos los que habéis confiado en ella para vuestro servidor.",
    "---",
    [
      h3("Fecha de retirada", E.pendiente),
      "> **25 de diciembre de 2026 · 17:00** (hora de España)",
      `> <t:${FECHA}:R>`,
    ].join("\n"),
    "---",
    [
      h3("Qué cambia desde ese momento", E.informacion),
      `${E.cerrado} **Fin de la venta:** ya no se podrá adquirir.`,
      `${E.eliminado} **Fin de las actualizaciones:** no recibirá versiones nuevas.`,
    ].join("\n"),
    "---",
    "-# Si lo quieres para tu servidor, puedes conseguirlo hasta esa fecha.",
    row(linkBtn("Ver en la tienda", TIENDA, CARRITO)),
  ],
  en: () => [
    gallery(IMAGEN),
    etiqueta("Important notice", "SAPD Police System GOLD"),
    h1("Farewell to Police Gold", E.aviso),
    "The gold edition of the police system has reached the end of the road and **is leaving the store**. Thank you to everyone who trusted it for their server.",
    "---",
    [
      h3("Removal date", E.pendiente),
      "> **25 December 2026 · 17:00** (Spain time)",
      `> <t:${FECHA}:R>`,
    ].join("\n"),
    "---",
    [
      h3("What changes from then on", E.informacion),
      `${E.cerrado} **End of sale:** it will no longer be available to purchase.`,
      `${E.eliminado} **End of updates:** it will not receive any new versions.`,
    ].join("\n"),
    "---",
    "-# If you want it for your server, you can get it until that date.",
    row(linkBtn("View in store", TIENDA, CARRITO)),
  ],
};

const args = process.argv.slice(2);
const i = args.indexOf("--prueba");
const prueba = i >= 0 ? args[i + 1] : null;
if (!prueba && !args.includes("--enviar")) {
  console.error("Usa: aviso-retirada.js --prueba <canalId> | --enviar");
  process.exit(1);
}
const e = args.indexOf("--editar"); // con --prueba: canal de prueba; con --enviar: los posts
const editar = e >= 0 ? { es: args[e + 1], en: args[e + 2] } : null;
const rest = new REST().setToken(process.env.DISCORD_TOKEN);
for (const lang of ["es", "en"]) {
  const canal = prueba ?? POSTS[lang];
  const cuerpo = v2(box(aviso[lang](), DORADO));
  const m = editar
    ? await rest.patch(Routes.channelMessage(canal, editar[lang]), {
        body: { components: cuerpo.components.map((c) => c.toJSON()), allowed_mentions: { parse: [] } },
      })
    : await enviar(canal, cuerpo);
  console.log(`${lang} → canal ${canal}, mensaje ${m.id}`);
}
process.exit(0);
