// Mensaje privado: hay novedades en el Police Gold, con botón al aviso de su post del foro.
//   node --env-file=.env src/servidor/md-police-gold.js <usuarioId>

import { REST, Routes } from "discord.js";
import { box, etiqueta, gallery, h1, h3, linkBtn, row, v2 } from "../lib/ui.js";
import { enviar } from "./anuncio-script.js";

const usuario = process.argv[2];
if (!/^\d{17,20}$/.test(usuario ?? "")) {
  console.error("Usa: md-police-gold.js <usuarioId>");
  process.exit(1);
}
const AVISO = "https://discord.com/channels/1573739882982019183/1582783834234032290/1585066119298031687";
const FECHA = Math.floor(Date.parse("2026-12-25T17:00:00+01:00") / 1000);

const cuerpo = v2(
  box(
    [
      gallery("https://antonioooj.dev/fivem/policia-gold/media/tablet_sapd_gold_promo.webp"),
      etiqueta("Notificación", "Scripts de FiveM"),
      h1("Novedades en el Police Gold", "<:aviso:1582085610733174827>"),
      "Hay una actualización importante sobre el **Sistema de Policía SAPD GOLD**.",
      "---",
      [
        h3("Qué ha cambiado", "<:informacion:1582085604508827812>"),
        "> El script **se retira de la tienda** y dejará de recibir actualizaciones.",
        `> **25 de diciembre de 2026 · 17:00** (hora de España) · <t:${FECHA}:R>`,
      ].join("\n"),
      "---",
      "-# Pulsa el botón para ir a su apartado y ver el cambio completo.",
      row(linkBtn("Ver el cambio", AVISO, { id: "1582085574255452382", name: "ver_ticket" })),
    ],
    0xd4af37,
  ),
);

const rest = new REST().setToken(process.env.DISCORD_TOKEN);
const md = await rest.post(Routes.userChannels(), { body: { recipient_id: usuario } });
const m = await enviar(md.id, cuerpo);
console.log(`MD a ${md.recipients?.[0]?.username} → mensaje ${m.id}`);
process.exit(0);
