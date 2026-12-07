// Catálogo de scripts de FiveM de la web (src/servidor/scripts-web.json, que genera
// `npm run scripts-web` en el PC). Lo usan /script, el canal 🛒・tienda y los anuncios.

import { readFileSync } from "node:fs";

export const SCRIPTS = JSON.parse(readFileSync(new URL("../servidor/scripts-web.json", import.meta.url), "utf8"));
/** Los que están a la venta, en el orden de la web (el más nuevo primero) */
export const aLaVenta = () => SCRIPTS.filter((s) => s.estado === "disponible");
export const enDesarrollo = () => SCRIPTS.filter((s) => s.estado !== "disponible");

const euros = (n) => `${Number(n).toLocaleString("es-ES", { maximumFractionDigits: 2 })} €`;
export const nombreDe = (s, en) => (en && s.nombreEn) || s.nombre;
export const resumenDe = (s, en) => (en && s.resumenEn) || s.resumen;
export const clavesDe = (s, en) => (en && s.clavesEn?.length ? s.clavesEn : s.claves) ?? [];
export const categoriaDe = (s, en) => (en && s.categoriaEn) || s.categoria;
export const descuento = (s) => (s.precioAntes ? Math.round((1 - s.precio / s.precioAntes) * 100) : 0);
/** `~~45 €~~  →  **30 €**  ·  `-33%`` */
export const precioDe = (s) =>
  s.precio ? `${s.precioAntes ? `~~${euros(s.precioAntes)}~~  →  ` : ""}**${euros(s.precio)}**${descuento(s) ? `  ·  \`-${descuento(s)}%\`` : ""}` : "—";
/** `**1-5** accesos rápidos  ·  **+10 kg** con mochila` */
export const cifrasDe = (s, en) => (s.datos ?? []).map((d) => `**${d.v}** ${(en && d.lEn) || d.l}`).join("  ·  ");
export const docsDe = (s) => `https://antonioooj.dev/documentacion/#${s.id}`;
