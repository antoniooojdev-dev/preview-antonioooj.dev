// Ficha de venta de la tienda de ropa, barbería y tatuajes (antoniooojdev_clothing) para
// /servicios/fivem/ropa-barberia-tatuajes (FichaScript.astro).
// Datos sacados del recurso (Servidor_Qbox\…\[antoniooojdev]\antoniooojdev_clothing: config.lua,
// restricciones.lua, tatuajes.lua, INSTALACION.md, web/app.js). Las imágenes son el menú de verdad
// (web/ del recurso) abierto en el navegador con datos de prueba y montado en public/fivem/ropa-barberia-tatuajes/media.
// Para poner el vídeo de un apartado: public/fivem/ropa-barberia-tatuajes/media/<id>.webm y rellena `video`.
import type { Ficha, FichaModulo, DocSeccion } from "./fichas";

const M = "/fivem/ropa-barberia-tatuajes/media";

export const ropa: Ficha = {
  id: "ropa-barberia-tatuajes",
  recurso: "antoniooojdev_clothing",
  titulo: "Ropa, barbería y tatuajes",
  lema: "Las tres tiendas del personaje en un solo menú",
  lead:
    "Un menú propio para las tiendas de ropa, las barberías y los estudios de tatuajes de todo el mapa: ves los cambios en tu personaje al momento, giras la cámara a tu gusto, guardas conjuntos y los compartes con un código, y solo pagas si de verdad cambias algo.",
  // oferta de lanzamiento: 30 € tachado → 20 € (-33 %)
  precio: 20,
  precioAntes: 30,
  descuento: 33,
  nuevo: true,
  nuevoTexto: "Acaba de salir la tienda de ropa, barbería y tatuajes",
  version: "1.0.0",
  frameworks: ["ESX Legacy", "QBCore", "Qbox"],
  fuertes: ["Ropa, barbería y tatuajes en un menú", "743 tatuajes con su imagen", "Conjuntos con código para compartir", "Prendas reservadas por trabajo o banda"],
  // contadas en el recurso: config.lua (30 tiendas, 5 cámaras), client/main.lua (10 partes de ropa + 5 accesorios,
  // 6 apartados de la cara), web/img/tatuajes (743 imágenes), fxmanifest escrow_ignore (4 archivos abiertos)
  cifras: [
    { v: 3, l: "tiendas en un menú" },
    { v: 30, l: "tiendas en el mapa" },
    { v: 15, l: "partes de ropa y accesorios" },
    { v: 743, l: "tatuajes con imagen" },
    { v: 5, l: "cámaras" },
    { v: 4, l: "archivos abiertos" },
  ],
  promo: { src: `${M}/ropa_barberia_promo.webp`, t: "Ropa, barbería y tatuajes: las tres tiendas en un solo menú" },
  modulosTitulo: ["Tres tiendas, ", "un solo menú"],
  modulosSub: "El mismo menú cambia de pestañas según la tienda en la que entres; tu personaje siempre en el centro y la cámara donde tú quieras.",
  modulos: [
    {
      id: "ropa",
      nombre: "Tienda de ropa",
      sub: "Ropa y accesorios, prenda a prenda",
      resumen:
        "Entras en cualquier tienda de ropa, pulsas E y el menú se abre con tu personaje delante. Cada prenda tiene su modelo y su color con flechas o escribiendo el número, y la cámara va sola a la parte que estás cambiando.",
      funciones: [
        "10 partes de ropa (chaqueta, camiseta, brazos, pantalones, calzado, máscara, cuello, chaleco, mochila y parches) y 5 accesorios (gorra, gafas, pendientes, reloj y pulsera).",
        "Modelo y color con flechas o escribiendo el número; «Quitar» deja la parte sin nada con un clic.",
        "5 cámaras (cuerpo, cara, torso, piernas y pies) que cambian solas según la prenda, sin atravesar paredes.",
        "Giras al personaje con A y D o arrastrando, y acercas con la rueda del ratón.",
        "Solo pagas si cambias algo: primero en efectivo y, si no llega, con el banco. ESC sale sin pagar y te deja como estabas.",
        "Los packs de ropa addon salen solos: el menú cuenta las prendas que tiene el juego.",
      ],
      video: "",
      imagen: `${M}/tienda_ropa.webp`,
      galeria: [{ src: `${M}/tienda_ropa.webp`, t: "Tienda de ropa: pestañas de ropa y accesorios con las cámaras" }],
    },
    {
      id: "conjuntos",
      nombre: "Conjuntos",
      sub: "Guardar, ponerse y compartir",
      resumen:
        "Al comprar puedes ponerle nombre a lo que llevas y queda guardado como conjunto. Desde la pestaña Conjuntos te lo pones con una animación de cambiarse, sin pagar otra vez, o lo pasas a otro jugador con un código.",
      funciones: [
        "Guardar el conjunto al comprar, con el nombre que quieras (también con emojis).",
        "«Ponérmelo»: te cambias de ropa con animación y se guarda al momento, gratis.",
        "Código de 8 letras para compartir un conjunto, válido 15 minutos.",
        "«Importar conjunto»: pegas el código y te pones esa ropa al momento.",
        "Nombres revisados en el servidor: sin repetidos ni caracteres raros.",
      ],
      video: "",
      imagen: `${M}/conjuntos.webp`,
      galeria: [{ src: `${M}/conjuntos.webp`, t: "Conjuntos: la lista, guardar al comprar e importar por código" }],
    },
    {
      id: "barberia",
      nombre: "Barbería",
      sub: "Pelo, barba, cejas y maquillaje",
      resumen:
        "En la barbería el mismo menú cambia a sus pestañas y la cámara se queda en la cara. Cada cambio se ve al momento y solo se cobra si sales distinto de como entraste.",
      funciones: [
        "Peinado con su variante, color del pelo y mechas, con la muestra del color.",
        "Barba, cejas y vello del pecho con estilo, intensidad y color.",
        "Maquillaje: sombra de ojos, colorete y pintalabios.",
        "Intensidad con barra o escribiendo el porcentaje.",
        "Precio propio de la barbería en config.lua.",
      ],
      video: "",
      imagen: `${M}/barberia.webp`,
      galeria: [{ src: `${M}/barberia.webp`, t: "Barbería: pelo, barba y cejas, y maquillaje" }],
    },
    {
      id: "tatuajes",
      nombre: "Tatuajes",
      sub: "743 tatuajes con su imagen",
      resumen:
        "Los tatuajes van en tarjetas con su nombre, su imagen y su precio, separados por cabeza, torso, brazos y piernas. Pulsas uno para probártelo y otra vez para quitártelo; al pagar solo cuentan los nuevos.",
      funciones: [
        "Pestañas por zona (cabeza, torso, brazos y piernas) y buscador por nombre.",
        "Vienen las imágenes de los 743 tatuajes de GTA.",
        "Se paga por cada tatuaje nuevo; quitarse uno es gratis.",
        "Tus packs de tatuajes: los que ya tengas en illenium-appearance salen solos, y los demás se añaden en tatuajes.lua.",
        "Imágenes de tus tatuajes en la carpeta del script o desde una web (CDN).",
      ],
      video: "",
      imagen: `${M}/tatuajes.webp`,
      galeria: [{ src: `${M}/tatuajes.webp`, t: "Tatuajes: tarjetas con imagen y precio por zona" }],
    },
    {
      id: "tiendas",
      nombre: "Tiendas del mapa",
      sub: "30 tiendas listas para usar",
      resumen:
        "Trae puestas todas las tiendas de GTA: 16 de ropa, 7 barberías, 6 estudios de tatuajes y el cirujano plástico, cada una con su blip y una zona que cubre todo el local.",
      funciones: [
        "Zonas con la forma de cada local: el aviso sale en cuanto entras, no en un punto concreto.",
        "Aviso arriba en el centro: «Pulsa E para abrir la tienda de ropa».",
        "Blips con su icono, color y nombre, y tiendas nuevas añadiendo una línea en config.lua.",
        "Export para abrir cualquier tienda desde otros scripts.",
      ],
      video: "",
      soloTexto: true,
      galeria: [],
    },
    {
      id: "reservadas",
      nombre: "Prendas reservadas",
      sub: "Uniformes que no lleva cualquiera",
      resumen:
        "En restricciones.lua decides qué prendas solo pueden ponerse algunos jugadores: el uniforme de la policía, la ropa del staff o los colores de una banda.",
      funciones: [
        "Por trabajo con grado mínimo, por banda, por permiso ACE o por personaje.",
        "Modelos sueltos, rangos («100-120») o solo algunos colores.",
        "Los demás no las ven en el menú ni pueden ponerse conjuntos que las lleven.",
        "El servidor lo vuelve a comprobar al pagar.",
      ],
      video: "",
      soloTexto: true,
      galeria: [],
    },
  ] as FichaModulo[],
  docs: [
    {
      id: "requisitos",
      t: "Requisitos",
      intro: "Lo mínimo para que arranque.",
      tabla: {
        cols: ["Recurso", "Para qué", ""],
        filas: [
          ["ESX Legacy, QBCore o Qbox", "Jugadores, dinero, trabajos y bandas", "Obligatorio"],
          ["ox_lib", "Zonas de las tiendas y callbacks", "Obligatorio"],
          ["oxmysql", "Códigos de los conjuntos", "Obligatorio"],
          ["illenium-appearance", "Donde se guarda la apariencia y los conjuntos", "Obligatorio"],
        ],
      },
    },
    {
      id: "instalacion",
      t: "Instalación",
      pasos: [
        "Descarga el recurso desde tu cuenta de Cfx.re (portal.cfx.re › Assets) y copia la carpeta antoniooojdev_clothing en resources. No le cambies el nombre.",
        "Añádelo al server.cfg después del framework, ox_lib, oxmysql e illenium-appearance.",
        "En illenium-appearance/shared/config.lua deja Config.Stores = {} para que las tiendas no salgan repetidas.",
        "Arranca el servidor: la tabla de los códigos se crea sola.",
      ],
      codigo: { lang: "cfg", txt: "ensure ox_lib\nensure oxmysql\nensure illenium-appearance\nensure antoniooojdev_clothing" },
    },
    {
      id: "configuracion",
      t: "Configuración",
      intro: "Todo está en config.lua, comentado.",
      tabla: {
        cols: ["Opción", "Para qué sirve"],
        filas: [
          ["Config.Framework", "«auto» lo detecta solo, o qbox, qbcore o esx"],
          ["Config.Precio", "Precio de cambiarse de ropa (solo si cambias algo)"],
          ["Config.PrecioBarberia", "Precio de la barbería (solo si cambias algo)"],
          ["Config.PrecioTatuaje", "Precio de cada tatuaje nuevo"],
          ["Config.PagarConBanco", "Si no hay efectivo, paga con el banco"],
          ["Config.CodigoMinutos", "Minutos que dura el código de un conjunto"],
          ["Config.Tiendas · Config.Blips", "Tiendas del mapa y su icono, color y nombre"],
          ["Config.ImagenesTatuajes", "Dónde buscar las imágenes de los tatuajes"],
        ],
      },
    },
    {
      id: "reservadas",
      t: "Prendas reservadas",
      intro: "En restricciones.lua. Cada regla dice qué prenda y quién puede llevarla; dentro del archivo tienes ejemplos.",
      codigo: {
        lang: "lua",
        txt: "{\n    nombre = 'Uniforme de policía (chaqueta)',\n    genero = 'hombre',\n    tipo = 'chaqueta',\n    modelos = { 55, '200-205' },\n    trabajos = { police = 2 },   -- desde el grado 2\n},",
      },
      nota: "También por banda (bandas), permiso ACE (permisos) o personaje (personajes). En ESX no hay bandas.",
    },
    {
      id: "tatuajes",
      t: "Tatuajes de tu servidor",
      pasos: [
        "Si tu pack de tatuajes ya está en illenium-appearance, sale solo en la tienda.",
        "Si no, añádelo en tatuajes.lua con los datos del .xml de tu pack.",
        "Pon sus imágenes en web/img/tatuajes/ con el nombre del tatuaje (.webp o .png), o usa una web en Config.ImagenesTatuajes.",
        "Reinicia el script. Un tatuaje sin imagen enseña un icono y funciona igual.",
      ],
    },
    {
      id: "exports",
      t: "Para otros scripts",
      intro: "Abre cualquiera de las tres tiendas desde otro recurso (por ejemplo, el vestuario de un trabajo).",
      codigo: { lang: "lua", txt: "exports.antoniooojdev_clothing:abrirTienda('ropa')   -- 'ropa' | 'barberia' | 'tatuajes'" },
    },
    {
      id: "actualizar",
      t: "Actualizaciones",
      pasos: [
        "Descarga la versión nueva desde Cfx.re.",
        "Guarda tus config.lua, restricciones.lua y tatuajes.lua, y las imágenes de tus tatuajes.",
        "Sustituye el recurso y vuelve a poner esos archivos.",
        "Reinicia el servidor.",
      ],
      nota: "La ropa y los conjuntos se guardan en illenium-appearance, así que no se pierden al actualizar.",
    },
    {
      id: "problemas",
      t: "Problemas típicos",
      pasos: [
        "Salen dos avisos al entrar en una tienda: falta dejar Config.Stores = {} en illenium-appearance.",
        "No me cobra: solo se cobra si cambias algo respecto a como entraste.",
        "Una prenda no sale en el menú: puede estar reservada en restricciones.lua.",
        "Un tatuaje sale sin imagen: revisa que el archivo se llame como el tatuaje y reinicia el script.",
      ],
    },
  ] as DocSeccion[],
  faq: [
    { q: "¿Sustituye a illenium-appearance?", a: "No: sustituye su menú de tiendas. La ropa, el pelo, los tatuajes y los conjuntos se siguen guardando en illenium-appearance, así que no pierdes nada de lo que ya tengan tus jugadores." },
    { q: "¿Funciona con mi framework?", a: "Sí: ESX Legacy, QBCore y Qbox, sin puentes. Lo detecta solo al arrancar." },
    { q: "¿Funciona con packs de ropa addon?", a: "Sí. El menú lee del juego cuántas prendas hay en cada parte, así que las de tu pack salen al final de cada una sin tocar nada." },
    { q: "¿Y con mis propios tatuajes?", a: "Sí. Los que ya tengas en illenium-appearance salen solos; los demás se añaden en tatuajes.lua con su imagen." },
    { q: "¿Puedo cambiar los precios y las tiendas?", a: "Sí, en config.lua: precio de la ropa, de la barbería y de cada tatuaje, y la lista de tiendas con sus blips." },
    { q: "¿Y si algo no funciona?", a: "Escríbeme por el chat de la web o por Discord con el error de la consola y lo miramos." },
  ],
};
