// Anuncio de la retirada del Police Gold y la vuelta del police normal (#anuncios y #announcements).
//   node --env-file=.env src/servidor/anuncio-police-gold.js --prueba <canalId>   → los dos idiomas en un canal de prueba
//   node --env-file=.env src/servidor/anuncio-police-gold.js --enviar [--ping]    → a los canales de verdad (--ping: avisa al rol ANUNCIOS)
//   añadiendo --editar <msgEs> <msgEn> redibuja los ya enviados

import { REST, Routes } from "discord.js";
import config from "../config.js";
import { box, etiqueta, gallery, h1, h3, linkBtn, row, sep, v2 } from "../lib/ui.js";
import { enviar, publicarEn } from "./anuncio-script.js";

const FECHA = Math.floor(Date.parse("2026-12-25T17:00:00+01:00") / 1000);
const IMAGEN = "https://antonioooj.dev/fivem/policia-gold/media/tablet_sapd_gold_promo.webp";
const TIENDA = "https://antonioooj-dev-store.tebex.store/package/sapd-police-tablet-gold";
const POST = "https://discord.com/channels/1573739882982019183/";
const OK = "<:aceptado:1578068275621920920>";
const CERRADO = "<:cerrado:1582085576595611690>";
const FIN = "<:eliminado:1578101828841775144>";
const VER = { id: "1582085574255452382", name: "ver_ticket" };
const CARRITO = { id: "1579809475592724531", name: "carrito" };

const TEXTOS = {
  es: [
    gallery(IMAGEN),
    etiqueta("Anuncio", "Scripts de FiveM"),
    h1("El Police Gold se retira de la tienda"),
    "El **Sistema de Policía SAPD GOLD** dejará de estar a la venta de forma definitiva. Se agradece la confianza de todos los servidores que han apostado por esta edición.",
    "===",
    [h3("Fecha de retirada"), "> **25 de diciembre de 2026 · 17:00 (GMT+1)**", `> <t:${FECHA}:R>`].join("\n"),
    "===",
    [
      h3("Qué cambia desde ese momento"),
      `${OK} **Las compras se mantienen:** se podrá seguir usando la versión ya adquirida.`,
      `${CERRADO} **Fin de la venta:** ya no se podrá adquirir.`,
      `${FIN} **Fin de las actualizaciones:** no recibirá versiones nuevas.`,
    ].join("\n"),
    "===",
    [h3("Próximamente"), "El **Sistema de Policía SAPD** se encuentra en una **fase de reestructuración**. Su lanzamiento será en breve y llegará **con un descuento**."].join("\n"),
    sep(true, false),
    row(linkBtn("Ver el Police Gold", `${POST}1582783834234032290`, VER), linkBtn("Ver en la tienda", TIENDA, CARRITO)),
  ],
  en: [
    gallery(IMAGEN),
    etiqueta("Announcement", "FiveM scripts"),
    h1("Police Gold is leaving the store"),
    "The **SAPD Police System GOLD** will be permanently withdrawn from sale. Thank you to every server that has placed its trust in this edition.",
    "===",
    [h3("Removal date"), "> **25 December 2026 · 17:00 (GMT+1)**", `> <t:${FECHA}:R>`].join("\n"),
    "===",
    [
      h3("What changes from then on"),
      `${OK} **Existing purchases remain valid:** the version already purchased can still be used.`,
      `${CERRADO} **End of sale:** it will no longer be available to purchase.`,
      `${FIN} **End of updates:** it will not receive any new versions.`,
    ].join("\n"),
    "===",
    [h3("Coming soon"), "The **SAPD Police System** is currently being **restructured**. It will launch soon, **with a discount**."].join("\n"),
    sep(true, false),
    row(linkBtn("View Police Gold", `${POST}1582783837593796810`, VER), linkBtn("View in store", TIENDA, CARRITO)),
  ],
};

const args = process.argv.slice(2);
const tras = (f, n = 1) => (args.includes(f) ? args[args.indexOf(f) + n] : null);
const prueba = tras("--prueba");
if (!prueba && !args.includes("--enviar")) {
  console.error("Usa: anuncio-police-gold.js --prueba <canalId> | --enviar [--ping]  [--editar <msgEs> <msgEn>]");
  process.exit(1);
}
const editar = args.includes("--editar") ? { es: tras("--editar", 1), en: tras("--editar", 2) } : null;
const rol = !prueba && args.includes("--ping") ? config.ids.roles?.ping_anuncios : null;
const rest = new REST().setToken(process.env.DISCORD_TOKEN);

for (const [lang, key] of [["es", "anuncios"], ["en", "en_anuncios"]]) {
  const canal = prueba ?? config.ids.channels[key];
  const cuerpo = v2(box([...TEXTOS[lang], rol && `-# <@&${rol}>`], 0xd4af37));
  if (editar) {
    await rest.patch(Routes.channelMessage(canal, editar[lang]), {
      body: { components: cuerpo.components.map((c) => c.toJSON()), allowed_mentions: { parse: [] } },
    });
    console.log(`${lang} editado ${editar[lang]}`);
    continue;
  }
  const m = await enviar(canal, cuerpo, rol ? [rol] : []);
  if (!prueba) await publicarEn(canal, m.id);
  console.log(`${lang} → canal ${canal}, mensaje ${m.id}`);
}
process.exit(0);
