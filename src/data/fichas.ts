// Tipos de las fichas de venta de scripts FiveM (FichaScript.astro).
// Datos de cada una: src/data/policia.ts, src/data/bandas.ts, src/data/handling.ts, src/data/ropa.ts,
// src/data/inventario.ts, src/data/housing.ts.

export interface FichaModulo {
  id: string;
  nombre: string;
  sub: string;
  resumen: string;
  funciones: string[];
  /** vídeo del módulo (.webm en public/); vacío = hueco «vídeo en grabación» */
  video: string;
  /** varias calidades del mismo vídeo para el menú del reproductor (la primera se carga al principio);
   *  sin esto, el reproductor solo ofrece la de `video` */
  calidades?: { q: string; src: string }[];
  poster?: string;
  /** imagen fija para el bloque del módulo en lugar de su vídeo (el vídeo sigue en el visor de arriba) */
  imagen?: string;
  /** sin imagen ni vídeo: va en una tarjeta de texto, junto a las demás «solo texto», tras los módulos */
  soloTexto?: boolean;
  galeria: { src: string; t: string }[];
}

export interface DocSeccion {
  id: string;
  t: string;
  intro?: string;
  pasos?: string[];
  tabla?: { cols: string[]; filas: string[][] };
  codigo?: { lang: string; txt: string };
  nota?: string;
}

export interface Ficha {
  id: string;
  recurso: string;
  titulo: string;
  lema: string;
  lead: string;
  precio: number;
  /** con estos dos, el precio sale como oferta (el de antes tachado) */
  precioAntes?: number;
  descuento?: number;
  /** aviso «Nuevo» arriba y etiqueta junto al título */
  nuevo?: boolean;
  /** texto del aviso «Nuevo» (sin él: «Acaba de salir el <título>») */
  nuevoTexto?: string;
  /** aún no está en la tienda: sin «Comprar ahora», con el aviso «Próximamente en la tienda» */
  proximamente?: boolean;
  /** paquete en la tienda de Tebex: «Comprar ahora» lleva ahí (sin él, sale el aviso de la ficha) */
  tienda?: string;
  /** número del paquete en Tebex: con él se compra sin salir de la web (src/data/tebex.ts) y `tienda`
   *  queda de reserva por si falla */
  paquete?: number;
  version: string;
  frameworks: string[];
  /** puntos fuertes (para tarjetas o la tienda) */
  fuertes?: string[];
  cifras: { v: number; l: string }[];
  /** título de la sección de módulos: [texto, parte en gris] */
  modulosTitulo: [string, string];
  modulosSub: string;
  /** recorrido completo en YouTube: primero en el visor (portada + play) */
  youtube?: { id: string; portada: string; t: string };
  /** imagen de presentación: con ella, el visor de arriba solo enseña esta imagen y el primer vídeo */
  promo?: { src: string; t: string };
  modulos: FichaModulo[];
  docs: DocSeccion[];
  faq: { q: string; a: string }[];
}
