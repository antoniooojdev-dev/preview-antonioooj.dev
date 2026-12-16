// Página /documentacion (enlace en el pie, en «Legal»): la guía común de instalación y la
// documentación de cada script de la tienda. La de cada script sale de su ficha (docs de
// policia.ts, bandas.ts, handling.ts, ropa.ts, inventario.ts), así que se cambia en un solo sitio.
// Para añadir un script: que esté «disponible» en scripts-fivem.ts y meterlo en `fichasDocs`.
import type { DocSeccion, Ficha } from "./fichas";
import { policia } from "./policia";
import { policiaGold } from "./policia-gold";
import { bandas } from "./bandas";
import { handling } from "./handling";
import { ropa } from "./ropa";
import { inventario } from "./inventario";
import { housing } from "./housing";

/** id del catálogo (scripts-fivem.ts) → su ficha */
export const fichasDocs: Record<string, Ficha> = {
  policia,
  "policia-gold": policiaGold,
  "sistema-bandas": bandas,
  "menu-handling": handling,
  "ropa-barberia-tatuajes": ropa,
  inventario,
  housing,
};

export const guiaGeneral: DocSeccion[] = [
  {
    id: "recibirlo",
    t: "Recibir el script",
    pasos: [
      "Compra el script en la tienda con la misma cuenta de Cfx.re que usa tu servidor.",
      "Al pagar, el recurso aparece en tu cuenta de Cfx.re: portal.cfx.re › Assets.",
      "Descárgalo de ahí. Cada actualización sale en ese mismo sitio.",
    ],
    nota: "El recurso queda ligado a tu cuenta de Cfx.re: solo arranca en servidores cuya clave de licencia (sv_licenseKey) sea de esa cuenta.",
  },
  {
    id: "requisitos",
    t: "Requisitos comunes",
    intro: "Todos los scripts piden lo mismo de base. Lo que necesite cada uno aparte viene en su documentación.",
    tabla: {
      cols: ["Recurso", "Para qué", ""],
      filas: [
        ["ESX Legacy, QBCore o Qbox", "Jugadores, trabajos, dinero y permisos", "Obligatorio"],
        ["oxmysql", "Base de datos", "Obligatorio"],
      ],
    },
  },
  {
    id: "instalar",
    t: "Instalación",
    pasos: [
      "Descomprime el recurso y copia la carpeta en resources. No le cambies el nombre.",
      "Añádelo al server.cfg después del framework y de oxmysql.",
      "Arranca el servidor: las tablas de la base de datos se crean solas, sin importar ningún .sql.",
      "Repasa la configuración (config.lua o la carpeta shared): está abierta y comentada en español.",
    ],
    codigo: { lang: "cfg", txt: "ensure oxmysql\nensure es_extended   # o qb-core / qbx_core\nensure antoniooojdev_<script>" },
  },
  {
    id: "movil",
    t: "Notificaciones al móvil",
    intro: "Los scripts que mandan avisos al móvil (por ejemplo, cuando un negocio abre o cierra) detectan solos el teléfono de tu servidor. No hace falta tocar nada si usas uno de estos:",
    tabla: {
      cols: ["Móvil", "Recurso", "Icono del aviso"],
      filas: [
        ["AntonioooJ Phone", "antoniooojdev_phone", "Logo del negocio"],
        ["LB Phone", "lb-phone", "Logo del negocio"],
        ["Quasar Smartphone / Pro", "qs-smartphone · qs-smartphone-pro", "El de su app"],
        ["GKS Phone v2", "gksphone", "Logo del negocio"],
        ["RoadPhone", "roadphone", "Logo del negocio"],
        ["NPWD", "npwd", "El de su app"],
        ["QB Phone", "qb-phone", "Icono del tipo de negocio"],
      ],
    },
    pasos: [
      "Arranca el móvil antes que el script en el server.cfg.",
      "Al arrancar, la consola dice qué móvil ha encontrado: «Notificaciones al móvil: lb-phone».",
      "Prueba que llega con /probar-movil (solo staff): te manda un aviso de prueba y te dice qué móvil se usa.",
      "Si el objeto de tu móvil no se llama phone, añádelo a Config.Movil.objetos: es lo que cuenta como «llevar el móvil encima».",
      "¿Otro móvil? Pon Config.Movil.recurso = 'custom' y rellena MovilPersonalizado en editable/movil.lua con el export de tu móvil.",
    ],
    codigo: {
      lang: "lua",
      txt: "Config.Movil = {\n    recurso   = 'auto',     -- 'auto' · 'lb-phone' · 'custom' · 'ninguno'\n    nombreApp = 'Negocios',\n    duracion  = 6,          -- segundos\n    objetos   = { 'phone', 'iphone' },\n    sinMovil  = 'nada',     -- 'nada' · 'aviso' (sale como aviso normal)\n}",
    },
    nota: "Si no hay ningún móvil compatible, o el jugador no lleva uno encima, el aviso no se pierde: con sinMovil = 'aviso' le sale como notificación normal del servidor.",
  },
  {
    id: "actualizar",
    t: "Actualizaciones",
    pasos: [
      "Descarga la versión nueva desde portal.cfx.re › Assets.",
      "Guarda tus archivos de configuración (cada script dice cuáles en su documentación).",
      "Sustituye la carpeta del recurso y vuelve a poner tu configuración.",
      "Reinicia el servidor entero.",
    ],
  },
  {
    id: "problemas",
    t: "Problemas típicos",
    tabla: {
      cols: ["Lo que pasa", "Qué hacer"],
      filas: [
        ["You lack the required entitlement", "La clave de licencia del servidor es de otra cuenta de Cfx.re. Usa una de la cuenta que compró el script."],
        ["No arranca o da errores de framework", "Revisa el orden del server.cfg: primero oxmysql y el framework, luego el script."],
        ["Errores de base de datos", "Comprueba que oxmysql conecta (mysql_connection_string) y que el usuario puede crear tablas."],
        ["Le cambié el nombre a la carpeta", "Vuelve a ponerle el nombre original (antoniooojdev_…) y añádelo así al server.cfg."],
      ],
    },
    nota: "¿Sigue sin ir? Escríbeme por el chat de la web o por Discord con el error de la consola y lo miramos.",
  },
];
