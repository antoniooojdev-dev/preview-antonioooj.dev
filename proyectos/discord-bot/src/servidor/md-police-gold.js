// Mensaje privado para clientes del Police Gold: agradece la compra y avisa de su retirada, con botón al aviso de su post del foro.
//   node --env-file=.env src/servidor/md-police-gold.js <usuarioId> [--editar <msgId>]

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
      etiqueta("Aviso para clientes", "Sistema de Policía SAPD GOLD"),
      h1("Actualización Police Gold"),
      "Estimado cliente, espero que se encuentre bien.",
      "En primer lugar, se agradece la compra del **Sistema de Policía SAPD GOLD** y la confianza depositada en este proyecto.",
      "Mediante este mensaje se comunica que esta edición **se retirará de la tienda de forma definitiva**. A continuación se detallan la fecha y los cambios previstos.",
      "---",
      [
        h3("Fecha de retirada", "<:pendiente:1578068588693159956>"),
        "> **25 de diciembre de 2026 · 17:00** (hora de España)",
        `> <t:${FECHA}:R>`,
      ].join("\n"),
      "---",
      [
        h3("Qué cambia desde ese momento", "<:informacion:1582085604508827812>"),
        "<:aceptado:1578068275621920920> **La compra se mantiene:** se podrá seguir usando la versión ya adquirida.",
        "<:cerrado:1582085576595611690> **Fin de la venta:** ya no se podrá adquirir.",
        "<:eliminado:1578101828841775144> **Fin de las actualizaciones:** no recibirá versiones nuevas.",
      ].join("\n"),
      "---",
      [
        h3("Próximamente", "<:soon:1580709854123794432>"),
        "El **Sistema de Policía SAPD** se encuentra en una **fase de reestructuración**. Su lanzamiento será en breve y llegará **con un descuento**.",
      ].join("\n"),
      "---",
      "Se agradece de nuevo el apoyo recibido.\n**antonioooj.dev**",
      row(linkBtn("Ver el aviso", AVISO, { id: "1582085574255452382", name: "ver_ticket" })),
    ],
    0xd4af37,
  ),
);

const rest = new REST().setToken(process.env.DISCORD_TOKEN);
const md = await rest.post(Routes.userChannels(), { body: { recipient_id: usuario } });
const i = process.argv.indexOf("--editar");
const m = i >= 0
  ? await rest.patch(Routes.channelMessage(md.id, process.argv[i + 1]), { body: { components: cuerpo.components.map((c) => c.toJSON()) } })
  : await enviar(md.id, cuerpo);
console.log(`MD a ${md.recipients?.[0]?.username} → mensaje ${m.id}`);
process.exit(0);
