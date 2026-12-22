// Cesta de scripts con la Headless API de Tebex (panel en Carrito.astro, datos en src/data/tebex.ts).
//  1. «Comprar ahora» apunta el paquete en el navegador (localStorage «aj-cesta») y abre el panel.
//  2. En FiveM, Tebex exige entrar con Cfx.re antes de meter nada: se crea la cesta en Tebex, se va
//     a identificar y vuelve a la misma página con ?cesta=1.
//  3. «Pagar»: se igualan las dos cestas y Tebex.js abre la ventana de pago encima de la web (en el
//     móvil, en otra pestaña).
//  4. Que está pagado lo dice Tebex (basket.complete), nunca la dirección de la página.
// No se conecta con Tebex hasta que se abre la cesta o se vuelve de pagar.

import { tebex, type Producto } from "@/data/tebex-config";
import { idiomaActual } from "@/scripts/i18n";

interface Estado {
  items: number[];
  ident?: string;
  usuario?: string;
}
interface Paquete {
  id: number;
  base_price: number;
  sales_tax: number;
  total_price: number;
  currency: string;
}
interface Basket {
  ident: string;
  complete: boolean;
  username: string | null;
  packages: { id: number }[];
}
interface Checkout {
  init(o: Record<string, unknown>): void;
  launch(ident?: () => Promise<string>): Promise<void>;
  on(evento: string, fn: () => void): void;
}
declare global {
  interface Window {
    Tebex?: { checkout: Checkout };
  }
}

class ErrorTebex extends Error {
  constructor(public estado: number) {
    super(`Tebex ${estado}`);
  }
}

const CLAVE = "aj-cesta";
const panel = document.querySelector<HTMLDialogElement>("[data-cesta]");

if (panel) {
  const productos: Record<string, Producto> = JSON.parse(panel.dataset.productos!);
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => panel.querySelector<T>(s)!;
  const lista = $("[data-cesta-lista]");
  const pagar = $<HTMLButtonElement>("[data-cesta-pagar]");
  const cuenta = `accounts/${tebex.token}`;

  // ── estado guardado ──
  function leer(): Estado {
    try {
      const e = JSON.parse(localStorage.getItem(CLAVE) ?? "{}");
      return {
        // fuera lo que ya no se venda
        items: Array.isArray(e.items) ? e.items.filter((i: number) => productos[i]) : [],
        ident: typeof e.ident === "string" ? e.ident : undefined,
        usuario: typeof e.usuario === "string" ? e.usuario : undefined,
      };
    } catch {
      return { items: [] };
    }
  }
  let estado = leer();
  let comprado = false;
  let ocupado = false;
  let precios: Map<number, Paquete> | undefined;

  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado));
    } catch {}
    pintar();
  }

  // ── API ──
  async function api<T>(ruta: string, cuerpo?: unknown): Promise<T> {
    const r = await fetch(`${tebex.api}/${ruta}`, {
      method: cuerpo ? "POST" : "GET",
      headers: { Accept: "application/json", ...(cuerpo ? { "Content-Type": "application/json" } : {}) },
      body: cuerpo ? JSON.stringify(cuerpo) : undefined,
      signal: AbortSignal.timeout(12000),
    });
    if (!r.ok) throw new ErrorTebex(r.status);
    const j = await r.json();
    return (j.data ?? j) as T;
  }

  /** La cesta guardada en Tebex, o nada si ha caducado. */
  async function basketGuardado(): Promise<Basket | undefined> {
    if (!estado.ident) return;
    try {
      return await api<Basket>(`${cuenta}/baskets/${estado.ident}`);
    } catch (e) {
      if (e instanceof ErrorTebex && e.estado === 404) return;
      throw e;
    }
  }

  function crearBasket() {
    const vuelta = `${location.origin}/servicios/fivem?cesta=`;
    return api<Basket>(`${cuenta}/baskets`, { complete_url: `${vuelta}pagada`, cancel_url: `${vuelta}1`, complete_auto_redirect: false });
  }

  /** Deja la cesta de Tebex igual que la de la web. */
  async function igualar(b: Basket) {
    const dentro = b.packages.map((p) => p.id);
    for (const id of dentro) if (!estado.items.includes(id)) await api(`baskets/${b.ident}/packages/remove`, { package_id: id });
    for (const id of estado.items) if (!dentro.includes(id)) await api(`baskets/${b.ident}/packages`, { package_id: id, quantity: 1 });
  }

  // ── pintar ──
  const dinero = (n: number, moneda = "EUR") => n.toLocaleString("es-ES", { style: "currency", currency: moneda });

  function fila(id: number) {
    const p = productos[id];
    const li = document.createElement("li");
    const img = document.createElement("img");
    img.src = p.img;
    img.alt = "";
    const medio = document.createElement("div");
    const a = document.createElement("a");
    a.href = p.href;
    a.textContent = p.nombre;
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.textContent = "Quitar";
    quitar.addEventListener("click", () => {
      if (ocupado) return;
      estado.items = estado.items.filter((i) => i !== id);
      guardar();
    });
    medio.append(a, quitar);
    const precio = document.createElement("span");
    precio.className = "cesta__precio";
    const t = precios?.get(id);
    precio.textContent = t ? dinero(t.base_price, t.currency) : "—";
    li.append(img, medio, precio);
    return li;
  }

  function pintar() {
    const n = estado.items.length;
    document.querySelectorAll<HTMLElement>("[data-cesta-abrir]").forEach((b) => (b.hidden = !n && !location.pathname.startsWith("/servicios/fivem")));
    document.querySelectorAll<HTMLElement>("[data-cesta-num]").forEach((s) => {
      s.hidden = !n;
      s.textContent = String(n);
    });

    lista.replaceChildren(...(comprado ? [] : estado.items.map(fila)));
    $("[data-cesta-gracias]").hidden = !comprado;
    $("[data-cesta-vacia]").hidden = comprado || n > 0;
    $("[data-cesta-pie]").hidden = comprado || !n;

    const ps = estado.items.map((i) => precios?.get(i));
    const suma = (k: "base_price" | "sales_tax" | "total_price") =>
      ps.every(Boolean) ? dinero(ps.reduce((s, p) => s + p![k], 0), ps[0]?.currency) : "—";
    $("[data-cesta-base]").textContent = suma("base_price");
    $("[data-cesta-iva]").textContent = suma("sales_tax");
    $("[data-cesta-total]").textContent = suma("total_price");

    $("[data-cesta-cuenta]").hidden = !estado.usuario;
    $("[data-cesta-usuario]").textContent = estado.usuario ?? "";
    $("[data-cesta-entrar]").hidden = !!estado.usuario;
    pagar.disabled = ocupado;
    pagar.textContent = ocupado ? "Un momento…" : estado.usuario ? "Pagar con Tebex" : "Entrar con Cfx.re";
  }

  function error(texto?: string) {
    $("[data-cesta-error]").hidden = !texto;
    $("[data-cesta-error-t]").textContent = texto ?? "";
  }

  // ── Tebex.js (ventana de pago) ──
  let cargaJs: Promise<Checkout> | undefined;
  function cargarTebex() {
    cargaJs ??= new Promise<Checkout>((ok, mal) => {
      const s = document.createElement("script");
      s.src = tebex.js;
      s.onload = () => {
        const c = window.Tebex?.checkout;
        if (!c) return mal(new Error("Tebex.js"));
        c.on("payment:complete", () => void comprobarPago(true));
        c.on("close", () => void comprobarPago());
        ok(c);
      };
      s.onerror = () => {
        s.remove();
        cargaJs = undefined;
        mal(new Error("Tebex.js"));
      };
      document.head.append(s);
    });
    return cargaJs;
  }

  function abrir() {
    if (!panel!.open) panel!.showModal();
    pintar();
    if (comprado || !estado.items.length) return;
    cargarTebex().catch(() => {});
    if (!precios)
      api<Paquete[]>(`${cuenta}/packages`)
        .then((ps) => {
          precios = new Map(ps.map((p) => [p.id, p]));
          pintar();
        })
        .catch(() => error("No se han podido cargar los precios. Prueba otra vez en un momento."));
  }

  /** Pregunta a Tebex si la cesta está pagada; con `insistir`, varias veces (tarda unos segundos). */
  let comprobando = false;
  async function comprobarPago(insistir = false) {
    if (!estado.ident || (comprobando && !insistir)) return;
    comprobando = true;
    try {
      for (let i = 0; i < (insistir ? 6 : 1); i++) {
        if (i) await new Promise((r) => setTimeout(r, 2000));
        const b = await basketGuardado().catch(() => undefined);
        if (!b?.complete) continue;
        estado = { items: [] };
        comprado = true;
        guardar();
        abrir();
        return;
      }
    } finally {
      comprobando = false;
    }
  }

  // ── entrar con Cfx.re ──
  async function entrar() {
    let b = await basketGuardado();
    if (!b || b.complete) b = await crearBasket();
    estado.ident = b.ident;
    if (b.username) {
      estado.usuario = b.username;
      return guardar();
    }
    guardar();
    const vuelta = new URL(location.pathname, location.origin);
    vuelta.searchParams.set("cesta", "1");
    const [acceso] = await api<{ url: string }[]>(`${cuenta}/baskets/${b.ident}/auth?returnUrl=${encodeURIComponent(vuelta.href)}`);
    if (!acceso || !/^https:\/\/([\w-]+\.)*tebex\.io\//.test(acceso.url)) throw new Error("Sin acceso");
    location.assign(acceso.url);
    // sigue «Un momento…» mientras carga la otra página
    await new Promise((r) => setTimeout(r, 8000));
  }

  // ── pagar ──
  async function cobrar() {
    const c = await cargarTebex();
    let fallo: unknown;
    c.init({
      locale: { es: "es_ES", en: "en_US", pt: "pt_BR", fr: "fr_FR" }[idiomaActual()],
      theme: temaOscuro() ? "dark" : "light",
      launchTimeout: 30000,
    });
    // el panel es un <dialog> modal y taparía la ventana de pago
    panel!.close();
    try {
      // con función: en el móvil la pestaña se abre en el mismo toque y no la bloquea el navegador
      await c.launch(async () => {
        try {
          const b = await basketGuardado();
          if (!b || b.complete || !b.username) {
            estado.ident = estado.usuario = undefined;
            throw new Error("caducada");
          }
          await igualar(b);
          return b.ident;
        } catch (e) {
          fallo = e;
          throw e;
        }
      });
    } catch (e) {
      fallo ??= e;
    }
    if (fallo) {
      abrir();
      throw fallo;
    }
  }

  function temaOscuro() {
    const t = document.documentElement.dataset.theme;
    return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  }

  pagar.addEventListener("click", async () => {
    if (ocupado) return;
    ocupado = true;
    error();
    pintar();
    try {
      await (estado.usuario ? cobrar() : entrar());
    } catch (e) {
      error(
        e instanceof Error && e.message === "caducada"
          ? "Tu sesión de compra ha caducado. Vuelve a entrar con Cfx.re."
          : "No se ha podido conectar con Tebex. Prueba otra vez en un momento.",
      );
    } finally {
      ocupado = false;
      guardar();
    }
  });

  $("[data-cesta-cambiar]").addEventListener("click", () => {
    if (ocupado) return;
    estado.ident = estado.usuario = undefined;
    guardar();
  });

  // ── abrir y cerrar ──
  document.addEventListener("click", (e) => {
    const el = e.target as HTMLElement;
    if (el.closest("[data-cesta-abrir]")) return abrir();
    const comprar = el.closest<HTMLElement>("[data-paquete]");
    // con Ctrl/rueda se abre la tienda de Tebex en otra pestaña, como cualquier enlace
    if (!comprar || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const id = Number(comprar.dataset.paquete);
    if (!productos[id]) return;
    e.preventDefault();
    comprado = false;
    error();
    if (!estado.items.includes(id)) estado.items.push(id);
    guardar();
    abrir();
  });
  panel.addEventListener("click", (e) => {
    if (e.target === panel || (e.target as HTMLElement).closest("[data-cesta-cerrar]")) panel.close();
  });
  panel.addEventListener("close", () => {
    comprado = false;
  });

  // otra pestaña ha cambiado la cesta
  window.addEventListener("storage", (e) => {
    if (e.key !== CLAVE || ocupado) return;
    estado = leer();
    pintar();
  });
  // en el móvil se paga en otra pestaña: al volver a esta se mira si ya está pagado
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && estado.usuario && !ocupado) void comprobarPago();
  });
  // «atrás» desde la página de Cfx.re: la página vuelve tal como se quedó
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    ocupado = false;
    estado = leer();
    pintar();
  });

  pintar();

  // ── vuelta de Cfx.re o de pagar (?cesta=1) ──
  const url = new URL(location.href);
  if (url.searchParams.has("cesta")) {
    const pagada = url.searchParams.get("cesta") === "pagada";
    url.searchParams.delete("cesta");
    history.replaceState(history.state, "", url);
    void (async () => {
      try {
        const b = await basketGuardado();
        if (b?.complete) return void comprobarPago();
        estado.usuario = b?.username ?? undefined;
        guardar();
        abrir();
        if (pagada) void comprobarPago(true);
      } catch {
        abrir();
        error("No se ha podido conectar con Tebex. Prueba otra vez en un momento.");
      }
    })();
  }
}
