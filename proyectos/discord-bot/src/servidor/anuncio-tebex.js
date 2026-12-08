// Anuncio de la apertura de la tienda de Tebex (08-12) en #anuncios (es) y #announcements (en).
// Va por REST: se puede lanzar desde el PC con el bot encendido en la VM (no toca db.json).
//   node --env-file=.env src/servidor/anuncio-tebex.js --prueba <canalId>   → los dos idiomas en un canal de prueba, sin mención
//   node --env-file=.env src/servidor/anuncio-tebex.js --enviar             → #anuncios y #announcements, con mención y publicado
//   node --env-file=.env src/servidor/anuncio-tebex.js --editar             → redibuja los dos ya publicados (sin volver a mencionar)
// El desplegable lo atiende features/enlaces.js (el bot de la VM tiene que tenerlo).

import config from "../config.js";
import { REST, Routes } from "discord.js";
import { menuEnlaces } from "../features/enlaces.js";
import { box, etiqueta, gallery, h1, v2 } from "../lib/ui.js";
import { enviar, publicarEn } from "./anuncio-script.js";

const TIENDA = "https://antonioooj-dev-store.tebex.store";
const BANNER = "https://imagedelivery.net/J903SH9YObde-XXkbrggNQ/6eda9452-5912-45ab-4873-f0fbca4a0500/public"; // cabecera de la tienda
const HANDLING = "https://antonioooj.dev/fivem/menu-handling/media/menu_handling_promo.webp";
const FICHA = "https://antonioooj.dev/servicios/fivem/menu-handling/";

const E = {
  fivem: "<:scripts_fivem:1578162665510010920>",
  ok: "<:aceptado:1578068275621920920>",
  nuevo: "<:anadido:1578101870373773403>",
  progreso: "<:en_progreso:1578087064501616703>",
  como: "<:como_funciona:1578162522312413275>",
  soporte: "<:soporte:1578162549965463734>",
  tienda: "<:presupuesto:1578162579971383336>",
  web: "<:paginas_web:1578162646577057962>",
};

// anuncios ya publicados el 08-12 (--editar los redibuja)
const PUBLICADOS = { es: ["anuncios", "1579806540490080300"], en: ["en_anuncios", "1579806544395239438"] };

const ch = (k) => config.ids.channels?.[k];
const rolAnuncios = () => config.ids.roles?.ping_anuncios;

function tarjeta(lang, ping) {
  const en = lang === "en";
  const r = ping && rolAnuncios();
  const tickets = ch(en ? "en_abrir_ticket" : "abrir_ticket");
  const tienda = ch(en ? "en_tienda" : "tienda");
  return v2(
    box([
      gallery(BANNER),
      etiqueta(en ? "Announcement" : "Anuncio", `${E.fivem} FiveM`, r && `<@&${r}>`),
      h1(en ? "The Tebex store is open" : "La tienda de Tebex ya está abierta"),
      en
        ? "My **FiveM scripts** can now be bought on the official **Tebex** store: secure checkout and **automatic delivery** to your Cfx.re account, so the script is yours a minute after paying."
        : "Ya puedes comprar mis **scripts de FiveM** en la tienda oficial de **Tebex**: pago seguro y **entrega automática** en tu cuenta de Cfx.re, así que el script es tuyo un minuto después de pagar.",
      "---",
      `### ${E.nuevo} ${en ? "AVAILABLE NOW" : "YA DISPONIBLE"}`,
      en
        ? `**Handling Menu · /admincar** — in-game admin panel to tune any vehicle (power, speed, brakes, grip…) and apply it to everyone instantly.\n${E.ok} ESX Legacy  ·  **15 €**  ·  one-time payment`
        : `**Menú de handling · /admincar** — panel de admin dentro del juego para ajustar cualquier vehículo (potencia, velocidad, frenos, agarre…) y aplicarlo a todos al momento.\n${E.ok} ESX Legacy  ·  **15 €**  ·  pago único`,
      gallery(HANDLING),
      `${E.progreso} ${en ? "The rest of the catalogue will be added to the store little by little." : "El resto del catálogo se irá sumando a la tienda poco a poco."}${tienda ? (en ? ` Everything for sale: <#${tienda}>` : ` Todo lo que está a la venta: <#${tienda}>`) : ""}`,
      "---",
      `### ${E.como} ${en ? "HOW IT WORKS" : "CÓMO FUNCIONA"}`,
      en
        ? "1. Open the store and add the script to the basket\n2. Log in with your **Cfx.re** account and pay\n3. Download it from **portal.cfx.re → Granted Assets** and drop it into your server"
        : "1. Entra en la tienda y añade el script a la cesta\n2. Inicia sesión con tu cuenta de **Cfx.re** y paga\n3. Descárgalo en **portal.cfx.re → Granted Assets** y ponlo en tu servidor",
      "---",
      menuEnlaces(lang, en ? "Store, script and website…" : "Tienda, script y web…", [
        { label: en ? "Go to the store" : "Ir a la tienda", url: TIENDA, emoji: E.tienda, desc: "antonioooj-dev-store.tebex.store" },
        { label: en ? "Handling Menu · /admincar" : "Menú de handling · /admincar", url: `${TIENDA}/package/7855615`, emoji: E.fivem, desc: en ? "Buy it on Tebex · 15 €" : "Cómpralo en Tebex · 15 €" },
        { label: en ? "View on the website" : "Ver en la web", url: FICHA, emoji: E.web, desc: en ? "Details, screenshots and docs" : "Detalles, capturas y documentación" },
        tickets && { label: en ? "Questions? Open a ticket" : "¿Dudas? Abre un ticket", url: `https://discord.com/channels/${config.ids.guildId}/${tickets}`, emoji: E.soporte, desc: en ? "Ask before buying" : "Pregunta antes de comprar" },
      ].filter(Boolean)),
    ]),
  );
}

const args = process.argv.slice(2);
const iPrueba = args.indexOf("--prueba");
const prueba = iPrueba >= 0 ? args[iPrueba + 1] : null;
if (args.includes("--editar")) {
  const rest = new REST().setToken(process.env.DISCORD_TOKEN);
  for (const [lang, [key, id]] of Object.entries(PUBLICADOS)) {
    const t = tarjeta(lang, true);
    await rest.patch(Routes.channelMessage(ch(key), id), {
      body: { components: t.components.map((c) => (c.toJSON ? c.toJSON() : c)), allowed_mentions: { parse: [] } },
    });
    console.log(`${lang} editado → ${id}`);
  }
  process.exit(0);
}
if (!prueba && !args.includes("--enviar")) {
  console.error("Usa --prueba <canalId>, --enviar o --editar");
  process.exit(1);
}

for (const [lang, key] of [["es", "anuncios"], ["en", "en_anuncios"]]) {
  if (prueba) {
    const m = await enviar(prueba, tarjeta(lang, false));
    console.log(`prueba ${lang} → ${m.id}`);
    continue;
  }
  const canal = ch(key);
  if (!canal) continue;
  const r = rolAnuncios();
  const m = await enviar(canal, tarjeta(lang, true), r ? [r] : []);
  await publicarEn(canal, m.id);
  console.log(`${lang} → https://discord.com/channels/${config.ids.guildId}/${canal}/${m.id}`);
}
process.exit(0);
