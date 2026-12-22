// Compra de scripts dentro de la web con la Headless API de Tebex (cesta en Carrito.astro +
// src/scripts/carrito.ts). El cobro, el IVA, las facturas y la entrega los hace Tebex.
// Conexión (token, direcciones): tebex-config.ts.
import { scriptsFivem, portadaDe } from "./scripts-fivem";
import type { Producto } from "./tebex-config";
import type { Ficha } from "./fichas";
import { policia } from "./policia";
import { policiaGold } from "./policia-gold";
import { handling } from "./handling";
import { inventario } from "./inventario";
import { housing } from "./housing";

// id en scripts-fivem.ts → su ficha. Para vender otro: `paquete` y `tienda` en su ficha y una línea aquí.
const aLaVenta: Record<string, Ficha> = {
  policia,
  "policia-gold": policiaGold,
  "menu-handling": handling,
  inventario,
  housing,
};

/** número de paquete de Tebex → cómo se enseña en la cesta */
export const productos: Record<number, Producto> = Object.fromEntries(
  Object.entries(aLaVenta).flatMap(([id, f]) => {
    const s = scriptsFivem.find((x) => x.id === id);
    return f.paquete && s ? [[f.paquete, { nombre: s.nombre, img: portadaDe(s) ?? "", href: `/servicios/fivem/${id}` }]] : [];
  }),
);
