// Comunicado de la reestructuración total del police normal (#anuncios y #announcements).
//   node --env-file=.env src/servidor/comunicado-police.js --prueba <canalId>   → los dos idiomas en un canal de prueba
//   node --env-file=.env src/servidor/comunicado-police.js --enviar [--ping]    → a los canales de verdad (--ping: avisa al rol ANUNCIOS)
//   añadiendo --editar <msgEs> <msgEn> redibuja los ya enviados

import { REST, Routes } from "discord.js";
import config from "../config.js";
import { box, etiqueta, h1, h3, linkBtn, row, sep, v2 } from "../lib/ui.js";
import { enviar, publicarEn } from "./anuncio-script.js";

const POST = "https://discord.com/channels/1573739882982019183/";
const VER = { id: "1582085574255452382", name: "ver_ticket" };
const lista = (...l) => l.map((x) => `- ${x}`).join("\n");

const TEXTOS = {
  es: [
    etiqueta("Comunicado", "Sistema de Policía SAPD"),
    h1("Reestructuración total del police"),
    "El **Sistema de Policía SAPD** se está rehaciendo por completo: diseño, organización y funciones. No se trata de una actualización más, sino de una **nueva etapa** del script.",
    "===",
    [
      h3("Diseño nuevo"),
      lista(
        "**Tablet rediseñada** en tonos oscuros y blancos, con menú lateral por secciones.",
        "**Menú F7** con el mismo estilo que la tablet.",
        "**Fichas renovadas** de ciudadanos, vehículos y agentes, con fotografías.",
      ),
    ].join("\n"),
    "===",
    [
      h3("Funciones nuevas"),
      lista(
        "**Departamentos:** varios cuerpos en un mismo servidor, cada uno con sus estaciones, plantilla y frecuencias.",
        "**Dispatch** con mapa satélite y asignación de avisos a las unidades.",
        "**Asuntos internos** con expedientes disciplinarios en formato documento.",
        "**Lector de huellas portátil** y **kit de residuos de disparo**.",
        "**Panel de administración** a pantalla completa para el staff.",
      ),
    ].join("\n"),
    "===",
    [h3("Rendimiento"), "Se ha revisado el funcionamiento interno para **reducir el consumo** del script."].join("\n"),
    "===",
    [h3("Lanzamiento"), "Actualmente se encuentra **en desarrollo y en fase de pruebas**. Se lanzará en breve y llegará **con un descuento**. La fecha se comunicará en este canal."].join("\n"),
    sep(true, false),
    row(linkBtn("Ver el Sistema de Policía", `${POST}1578421675895034060`, VER)),
  ],
  en: [
    etiqueta("Notice", "SAPD Police System"),
    h1("Complete police overhaul"),
    "The **SAPD Police System** is being completely rebuilt: design, structure and features. This is not just another update, but a **new chapter** for the script.",
    "===",
    [
      h3("New design"),
      lista(
        "**Redesigned tablet** in dark and white tones, with a side menu organised by sections.",
        "**F7 menu** in the same style as the tablet.",
        "**Renewed profiles** for citizens, vehicles and officers, with photos.",
      ),
    ].join("\n"),
    "===",
    [
      h3("New features"),
      lista(
        "**Departments:** several forces on the same server, each with its own stations, roster and radio frequencies.",
        "**Dispatch** with a satellite map and call assignment to units.",
        "**Internal affairs** with disciplinary files in document format.",
        "**Portable fingerprint scanner** and **gunshot residue kit**.",
        "**Full-screen admin panel** for staff.",
      ),
    ].join("\n"),
    "===",
    [h3("Performance"), "The internal workings have been reviewed to **reduce the script's resource usage**."].join("\n"),
    "===",
    [h3("Release"), "It is currently **in development and being tested**. It will launch soon, **with a discount**. The date will be announced in this channel."].join("\n"),
    sep(true, false),
    row(linkBtn("View the Police System", `${POST}1578421680278347878`, VER)),
  ],
};

const args = process.argv.slice(2);
const tras = (f, n = 1) => (args.includes(f) ? args[args.indexOf(f) + n] : null);
const prueba = tras("--prueba");
if (!prueba && !args.includes("--enviar")) {
  console.error("Usa: comunicado-police.js --prueba <canalId> | --enviar [--ping]  [--editar <msgEs> <msgEn>]");
  process.exit(1);
}
const editar = args.includes("--editar") ? { es: tras("--editar", 1), en: tras("--editar", 2) } : null;
const rol = !prueba && args.includes("--ping") ? config.ids.roles?.ping_anuncios : null;
const rest = new REST().setToken(process.env.DISCORD_TOKEN);

for (const [lang, key] of [["es", "anuncios"], ["en", "en_anuncios"]]) {
  const canal = prueba ?? config.ids.channels[key];
  const cuerpo = v2(box([...TEXTOS[lang], rol && `-# <@&${rol}>`]));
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
