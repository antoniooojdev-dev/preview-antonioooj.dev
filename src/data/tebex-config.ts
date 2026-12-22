// Conexión con Tebex. Aparte de tebex.ts para que el navegador no se descargue todas las fichas.
// El token es el PÚBLICO de la tienda (va en la dirección de la API y lo ve cualquiera). La clave
// privada no se usa y no debe estar nunca en la web.
export const tebex = {
  token: "15grm-36e3019e5de7c81589fe349cdf5df22da7de18e7",
  api: "https://headless.tebex.io/api",
  js: "https://js.tebex.io/v/1.js",
  tienda: "https://antonioooj-dev-store.tebex.store",
} as const;

export interface Producto {
  nombre: string;
  img: string;
  href: string;
}
