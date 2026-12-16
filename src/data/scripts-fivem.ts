// ─────────────────────────────────────────────────────────────
//  Catálogo de scripts FiveM de /servicios/fivem (sección «scripts»).
//  Cada script es una «carpeta» del explorador de recursos; al pulsarla
//  se abre su ficha en /servicios/fivem/<id>:
//    - disponibles   -> src/pages/servicios/fivem/[pack].astro (datos en packs.ts)
//    - en desarrollo -> su página «próximamente» (policia.astro, inventario.astro…)
//  Para añadir uno nuevo: una entrada aquí + su ficha.
// ─────────────────────────────────────────────────────────────

export type EstadoScript = "disponible" | "desarrollo";

/** categorías del filtro del catálogo de /servicios/fivem (en este orden) */
export const categoriasFivem = ["Administración", "Comercio", "Legal", "Bandas y Crews", "Interfaz", "Ocio"] as const;
export type CategoriaFivem = (typeof categoriasFivem)[number];

export interface ScriptFivem {
  id: string;
  nombre: string;
  /** nombre de la carpeta del recurso en el servidor */
  recurso: string;
  icono: string;
  categoria: CategoriaFivem;
  estado: EstadoScript;
  resumen: string;
  /** 3 cosas que lo definen, para la tarjeta */
  claves: string[];
  frameworks: string[];
  /** imagen de la tarjeta (catálogo y «Más scripts» de cada ficha); los que están en desarrollo
   *  sin portada propia usan PORTADA_DESARROLLO */
  portada?: string;
  /** captura de la pila de la portada de /servicios/fivem (a la derecha del titular); sin ella, la portada */
  pila?: string;
  /** etiqueta «nuevo» en la tarjeta (recién publicado) */
  nuevo?: boolean;
  /** color propio de la tarjeta (sin él, el de la página) */
  acento?: string;
  /** cifras pequeñas del pie de la tarjeta */
  datos: { v: string; l: string }[];
}

/** imagen común de los scripts que aún están en desarrollo */
export const PORTADA_DESARROLLO = "/fivem/comun/media/desarrollando_script.webp";

/** imagen que se enseña en la tarjeta de un script */
export const portadaDe = (s: ScriptFivem) => s.portada ?? (s.estado === "desarrollo" ? PORTADA_DESARROLLO : undefined);

export const scriptsFivem: ScriptFivem[] = [
  {
    id: "housing",
    nombre: "Housing",
    recurso: "antoniooojdev_housing",
    icono: "house",
    categoria: "Comercio",
    estado: "disponible",
    nuevo: true,
    resumen: "Casas en los interiores del propio juego: el staff las crea desde un panel y los jugadores las compran, reparten llaves, las decoran y atienden el timbre desde el móvil.",
    claves: ["Interiores IPL y MLO del juego", "Llaves con permisos, almacén y garaje", "5.375 muebles y app «Mi casa»"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    portada: "/fivem/housing/media/housing_promo.webp",
    pila: "/fivem/housing/media/panel_resumen.webp",
    datos: [
      { v: "5.375", l: "muebles para decorar" },
      { v: "28", l: "interiores" },
    ],
  },
  {
    id: "inventario",
    nombre: "Inventario",
    recurso: "antoniooojdev_inventory",
    icono: "bag",
    categoria: "Interfaz",
    estado: "disponible",
    nuevo: true,
    resumen: "Interfaz propia para ox_inventory: casillas, accesos rápidos del 1 al 5, ropa, mochila y chaleco puestos, objetos que se lanzan al suelo y un panel para crear objetos.",
    claves: ["Casillas con arrastrar y soltar", "Ropa, mochila y chaleco puestos", "Crear objetos sin reiniciar"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    portada: "/fivem/inventario/media/inventario_promo.webp",
    pila: "/fivem/inventario/media/casillas.webp",
    datos: [
      { v: "1-5", l: "accesos rápidos" },
      { v: "+10 kg", l: "con mochila" },
    ],
  },
  {
    id: "ropa-barberia-tatuajes",
    nombre: "Ropa, barbería y tatuajes",
    recurso: "antoniooojdev_clothing",
    icono: "shirt",
    categoria: "Comercio",
    estado: "disponible",
    nuevo: true,
    resumen: "Un solo menú para las tiendas de ropa, las barberías y los tatuajes de todo el mapa, con conjuntos que se comparten con un código.",
    claves: ["Ropa, pelo, maquillaje y tatuajes", "Conjuntos con código para compartir", "Prendas reservadas por trabajo o banda"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    portada: "/fivem/ropa-barberia-tatuajes/media/ropa_barberia_promo.webp",
    pila: "/fivem/ropa-barberia-tatuajes/media/ropa_barberia.webp",
    datos: [
      { v: "30", l: "tiendas" },
      { v: "743", l: "tatuajes" },
    ],
  },
  {
    id: "sistema-bandas",
    nombre: "Sistema de bandas",
    recurso: "antoniooojdev_bandas",
    icono: "users",
    categoria: "Bandas y Crews",
    estado: "disponible",
    resumen: "Tablet encriptada para las organizaciones: rangos, bases, territorios, misiones de armamento, mercado negro y atracos.",
    claves: ["Rangos y permisos que decide el jefe", "Bases con almacén, caja fuerte y garaje", "Misiones con NPCs armados y hackeo"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    portada: "/fivem/sistema-bandas/media/tablet_bandas_promo.webp",
    pila: "/fivem/sistema-bandas/media/tablet_bandas.webp",
    datos: [
      { v: "5", l: "módulos" },
      { v: "9", l: "apartados" },
    ],
  },
  {
    id: "menu-handling",
    nombre: "Menú de handling",
    recurso: "antoniooojdev_admincar",
    icono: "sliders",
    categoria: "Administración",
    estado: "disponible",
    resumen: "Panel de admin para ajustar cualquier vehículo del servidor y aplicarlo a todos al momento. Para ESX Legacy, QBCore y Qbox.",
    claves: ["Plantillas de un clic o valor a valor", "Lo pruebas conduciendo con el panel abierto", "Se aplica a todos sin reiniciar"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    portada: "/fivem/menu-handling/media/menu_handling_promo.webp",
    pila: "/fivem/menu-handling/media/menu_handling.webp",
    datos: [
      { v: "63", l: "valores" },
      { v: "0", l: "reinicios" },
    ],
  },
  {
    id: "policia",
    nombre: "Policía",
    recurso: "antoniooojdev_police",
    icono: "siren",
    categoria: "Legal",
    estado: "disponible",
    nuevo: true,
    resumen: "Trabajo de policía completo: MDT, multas, cacheos, esposas, radar y gestión del cuerpo.",
    claves: ["MDT con fichas y antecedentes", "Rangos, servicio y divisiones", "Avisos y aviso de agente herido"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    portada: "/fivem/policia/media/tablet_sapd_promo.webp",
    pila: "/fivem/policia/media/tablet_sapd.webp",
    datos: [{ v: "MDT", l: "propio" }],
  },
  {
    id: "policia-gold",
    nombre: "Policía GOLD",
    recurso: "antoniooojdev_police_gold",
    icono: "siren",
    categoria: "Legal",
    estado: "disponible",
    nuevo: true,
    acento: "#c98a12",
    resumen: "La edición dorada del sistema de policía: las mismas funciones, con la tablet y los menús en negro y oro.",
    claves: ["MDT con fichas y antecedentes", "Rangos, servicio y divisiones", "Diseño dorado exclusivo"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    portada: "/fivem/policia-gold/media/tablet_sapd_gold_promo.webp",
    datos: [{ v: "GOLD", l: "edición" }],
  },
  {
    id: "panel-admin",
    nombre: "Panel de admin",
    recurso: "antoniooojdev_admin",
    icono: "shield",
    categoria: "Administración",
    estado: "desarrollo",
    resumen: "Panel para el staff: jugadores, sanciones, vehículos, objetos, bandas, registro y herramientas.",
    claves: ["Fichas de jugadores con su historial", "Avisos, expulsiones y baneos", "Registro de todas las acciones"],
    frameworks: ["ESX Legacy"],
    datos: [{ v: "0", l: "comandos que memorizar" }],
  },
  {
    id: "pack-hud",
    nombre: "Pack de HUD",
    recurso: "antoniooojdev_hud",
    icono: "gauge",
    categoria: "Interfaz",
    estado: "desarrollo",
    resumen: "HUD, menú de animaciones y velocímetro en un solo pack, con el mismo diseño y ajustable por cada jugador.",
    claves: ["Vida, armadura, hambre, sed y voz", "Menú de animaciones con favoritos", "Velocímetro con marchas y gasolina"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    datos: [{ v: "3", l: "scripts en uno" }],
  },
  {
    id: "pack-inventario-f10",
    nombre: "Pack Inventario + menú F10",
    recurso: "antoniooojdev_inventory",
    icono: "bag",
    categoria: "Interfaz",
    estado: "desarrollo",
    resumen: "El inventario y el menú del ciudadano (F10) unificados en un solo script, con el mismo diseño.",
    claves: ["Inventario con ropa, mochila y chaleco", "Cargar personas y meterlas en el vehículo", "Voz, HUD y posición de las armas"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    datos: [{ v: "2", l: "scripts en uno" }],
  },
  {
    id: "chat",
    nombre: "Chat de rol",
    recurso: "antoniooojdev_chat",
    icono: "message",
    categoria: "Interfaz",
    estado: "desarrollo",
    resumen: "Chat de rol rediseñado, con un color y un icono para cada canal y el nombre del personaje.",
    claves: ["Canales /me, /do, OOC y anónimos", "Canales de trabajo", "Colores, iconos y nombre del personaje"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    datos: [{ v: "/me", l: "y /do" }],
  },
  {
    id: "loadingscreen",
    nombre: "Loading screen",
    recurso: "antoniooojdev_loadingscreen",
    icono: "monitor",
    categoria: "Interfaz",
    estado: "desarrollo",
    resumen: "Pantalla de carga con la imagen de tu servidor: música, normas, noticias y la barra de carga real.",
    claves: ["Barra de carga real de FiveM", "Música y vídeo de fondo", "Normas, noticias y redes"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    datos: [{ v: "100%", l: "personalizable" }],
  },
  {
    id: "pausemenu",
    nombre: "Pause menu",
    recurso: "antoniooojdev_pausemenu",
    icono: "pause",
    categoria: "Interfaz",
    estado: "desarrollo",
    resumen: "Menú de pausa propio en lugar del de GTA: mapa, ajustes, ficha del personaje y accesos del servidor con tu diseño.",
    claves: ["Sustituye el ESC de GTA", "Ficha del personaje y su dinero", "Mapa, ajustes y salir del servidor"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    datos: [{ v: "ESC", l: "con tu diseño" }],
  },
  {
    id: "rascas",
    nombre: "Rascas",
    recurso: "antoniooojdev_rascas",
    icono: "ticket",
    categoria: "Ocio",
    estado: "desarrollo",
    resumen: "Boletos de rasca y gana que se compran en las tiendas y se rascan con el ratón, con premios configurables.",
    claves: ["Se rascan con el ratón", "Premios y probabilidades a tu gusto", "Venta en tiendas y gasolineras"],
    frameworks: ["ESX Legacy", "QBCore", "Qbox"],
    datos: [{ v: "3", l: "tipos de boleto" }],
  },
];
