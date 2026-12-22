// Ficha del SAPD Police Tablet GOLD (antoniooojdev_police_gold): las mismas funciones que la policía
// normal (policia.ts) con el diseño dorado. Aquí solo va lo que cambia; el resto sale de policia.ts.
import type { Ficha } from "./fichas";
import { policia } from "./policia";

const PROMO = { src: "/fivem/policia-gold/media/tablet_sapd_gold_promo.webp", t: "SAPD Tablet GOLD: terminal policial completa" };

export const policiaGold: Ficha = {
  ...policia,
  id: "policia-gold",
  recurso: "antoniooojdev_police_gold",
  titulo: "Sistema de Policía SAPD GOLD",
  lema: "El mismo sistema de policía, con diseño dorado",
  precio: 44.99,
  precioAntes: undefined,
  descuento: undefined,
  nuevo: true,
  nuevoTexto: "Acaba de salir la edición GOLD de la policía",
  tienda: "https://antonioooj-dev-store.tebex.store/package/sapd-police-tablet-gold",
  paquete: 7864620,
  version: "3.3.1",
  // sin las cifras que en la GOLD son distintas (rangos: los del framework; tablas)
  cifras: policia.cifras
    .filter((c) => ["divisiones", "permisos por rango", "cámaras de seguridad"].includes(c.l))
    .map((c) => (c.l === "permisos por rango" ? { ...c, v: 18 } : c)),
  promo: PROMO,
  modulos: policia.modulos.map((m) => (m.id === "mdt" ? { ...m, galeria: [PROMO] } : m)),
  docs: policia.docs.map((d) => {
    if (d.id === "requisitos" && d.tabla) {
      const [framework, oxmysql, ...resto] = d.tabla.filas;
      return { ...d, tabla: { ...d.tabla, filas: [framework, oxmysql, ["ox_lib", "Funciones comunes del script", "Obligatorio"], ...resto] } };
    }
    if (d.id === "instalacion")
      return {
        ...d,
        pasos: [
          "Descarga el recurso desde tu cuenta de Cfx.re (portal.cfx.re › Assets) y copia la carpeta en resources.",
          "Añádelo al server.cfg después del framework, de ox_lib y de oxmysql.",
          "Arranca el servidor: las tablas se crean solas y se ajustan a la codificación de tu base de datos.",
          "El objeto tablet se registra solo. Dáselo a un agente y ábrelo estando de servicio.",
          "Elige el idioma en locales/config.lua: LOCALE = 'es', 'en', 'pt' o 'fr'.",
        ],
        codigo: { lang: "cfg", txt: "ensure oxmysql\nensure ox_lib\nensure es_extended   # o qb-core / qbx_core\nensure antoniooojdev_police_gold" },
        nota: "No la enciendas a la vez que antoniooojdev_police: usa solo una de las dos.",
      };
    return d;
  }),
};
