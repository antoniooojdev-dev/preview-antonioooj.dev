// Ficha de venta del housing (antoniooojdev_housing) para /servicios/fivem/housing (FichaScript.astro).
// En Tebex desde el 2026-12-16 (paquete 7884178).
// Datos sacados del recurso (Servidor_Qbox\…\[antoniooojdev]\antoniooojdev_housing: config.lua,
// config_furniture.lua, config_phone.lua, shared/interiores.lua, puente/, web/). Las imágenes son el
// menú de verdad (web/ del recurso) abierto en el navegador con datos de prueba, en public/fivem/housing/media.
// Para poner el vídeo de un apartado: public/fivem/housing/media/<id>.webm y rellena `video`.
import type { Ficha, FichaModulo, DocSeccion } from "./fichas";

const M = "/fivem/housing/media";

export const housing: Ficha = {
  id: "housing",
  recurso: "antoniooojdev_housing",
  titulo: "Housing",
  lema: "Casas de verdad en los interiores del propio juego",
  lead:
    "El staff crea una casa en un par de minutos desde su panel, con interiores IPL y MLO del juego y su foto. Los jugadores la compran, reparten llaves con permisos, guardan cosas y coches, la decoran con más de 5.000 muebles y atienden el timbre desde el móvil.",
  // oferta de lanzamiento: 49,99 € tachado → 34,99 € (-30 %)
  precio: 34.99,
  precioAntes: 49.99,
  descuento: 30,
  nuevo: true,
  nuevoTexto: "Acaba de salir el housing",
  tienda: "https://antonioooj-dev-store.tebex.store/package/housing",
  paquete: 7884178,
  version: "1.5.0",
  frameworks: ["ESX Legacy", "QBCore", "Qbox"],
  fuertes: ["Panel del staff para crear casas", "Interiores IPL y MLO del juego", "5.375 muebles para decorar", "App «Mi casa» con timbre y cámara"],
  // contadas en el recurso: shared/interiores.lua (22 IPL + 6 MLO, 3 garajes), config_furniture.lua (5.375 muebles,
  // 30 categorías), config.lua (3 niveles de llave), config_phone.lua (4 móviles)
  cifras: [
    { v: 28, l: "interiores del juego" },
    { v: 5375, l: "muebles con foto" },
    { v: 30, l: "categorías de muebles" },
    { v: 3, l: "niveles de llave" },
    { v: 4, l: "móviles compatibles" },
    { v: 0, l: "shells" },
  ],
  promo: { src: `${M}/housing_promo.webp`, t: "Housing: el panel del staff con las casas creadas y su foto" },
  modulosTitulo: ["Del panel del staff ", "al móvil del jugador"],
  modulosSub: "Todo lo que pasa con una casa, desde que el staff la crea hasta que su dueño abre la puerta desde el móvil.",
  modulos: [
    {
      id: "panel",
      nombre: "Panel del staff",
      sub: "Crear y gestionar casas con /housing",
      resumen:
        "Con /housing el staff abre su panel: resumen con las cifras del servidor, todas las casas con su foto, un asistente para crear casas paso a paso y el registro de lo que ha pasado.",
      funciones: [
        "Asistente en 6 pasos: tipo (IPL o MLO), interior, nombre y precio, puntos en el mapa, área para decorar y resumen.",
        "Lista de propiedades con buscador por nombre, calle, dueño o número y filtros de en venta y vendidas.",
        "Ficha de cada casa: cambiar precio, quitar al dueño, mover puntos, ver llaves y su registro.",
        "Registro de casas creadas, compradas y borradas, con quién y cuándo, y webhook de Discord opcional.",
        "Permiso por ace o por el grupo de admin de tu framework.",
      ],
      video: "",
      imagen: `${M}/crear_casa.webp`,
      galeria: [
        { src: `${M}/panel_resumen.webp`, t: "Panel del staff: resumen y escaparate de casas" },
        { src: `${M}/propiedades.webp`, t: "Propiedades: buscador, filtros y precio de cada casa" },
        { src: `${M}/crear_casa.webp`, t: "Crear casa: asistente paso a paso, IPL o MLO" },
        { src: `${M}/registro.webp`, t: "Registro: casas creadas, compradas y borradas" },
      ],
    },
    {
      id: "interiores",
      nombre: "Interiores IPL y MLO",
      sub: "Los del juego, con foto y vista previa",
      resumen:
        "Sin shells: las casas usan los interiores del propio GTA. Las IPL te llevan dentro al cruzar la puerta, cada casa en su propia instancia; las MLO son casas reales del mapa en las que el script cierra las puertas con llave.",
      funciones: [
        "22 interiores IPL (apartamentos, áticos de Eclipse Towers con 8 estilos, casas de Vinewood y clubs de moteros) y 6 casas MLO del mapa.",
        "Varias casas pueden usar el mismo interior IPL: cada una en su instancia, sin cruzarse.",
        "Foto de cada interior sacada en el juego con un botón, y vista previa con cámara antes de crear la casa.",
        "Calibrar la entrada, el almacén y el armario de cada interior desde el panel.",
        "Casas MLO: las puertas se cierran con llave y se abren con la tecla L.",
      ],
      video: "",
      imagen: `${M}/interiores.webp`,
      galeria: [{ src: `${M}/interiores.webp`, t: "Interiores: catálogo con foto, tipo y casas que lo usan" }],
    },
    {
      id: "compra",
      nombre: "Comprar y vivir",
      sub: "Ficha de la casa, visitas y puerta",
      resumen:
        "Al acercarte a una casa en venta ves su ficha con el precio, el tipo, la zona y si tiene garaje. Puedes visitarla por dentro un minuto antes de comprarla o verla con una cámara; cuando es tuya, la misma ficha te deja entrar y abrir o cerrar la puerta.",
      funciones: [
        "Visita de 60 segundos, a solas, en una instancia propia.",
        "Vista previa con cámara de las habitaciones antes de comprar.",
        "Puerta abierta (entra cualquiera) o cerrada (solo quien tiene llave).",
        "Vender la casa al estado y recuperar parte del precio (60 % por defecto).",
        "Blips en el mapa para tus casas y para las que tienes llave.",
      ],
      video: "",
      imagen: `${M}/casa_en_venta.webp`,
      galeria: [
        { src: `${M}/casa_en_venta.webp`, t: "Casa en venta: precio, datos, visitar y vista previa" },
        { src: `${M}/casa_duenio.webp`, t: "Tu casa: entrar, abrir o cerrar la puerta y las llaves" },
      ],
    },
    {
      id: "decorar",
      nombre: "Decoración",
      sub: "5.375 muebles con foto en 30 categorías",
      resumen:
        "Con /decorar abres el catálogo dentro de tu casa o en su parcela. Cada mueble tiene su foto y su precio; lo colocas con un gizmo de flechas y rotación, y los demás lo ven al momento.",
      funciones: [
        "5.375 muebles del juego, cada uno con su foto, en 30 categorías y con buscador.",
        "Vista previa del mueble antes de comprarlo.",
        "Gizmo para mover y girar en los tres ejes, con comprobación de que el sitio es válido.",
        "Pestaña «Colocados» para mover o quitar muebles; al quitar uno se devuelve parte del precio.",
        "Hasta 200 muebles por casa y decoración también fuera, en el área que marca el staff.",
        "Quién puede decorar: llave de Gestor o solo el dueño.",
      ],
      video: "",
      imagen: `${M}/decorar.webp`,
      galeria: [
        { src: `${M}/decorar_categorias.webp`, t: "Decorar: categorías con sus muebles y precio desde" },
        { src: `${M}/decorar.webp`, t: "Decorar: muebles con foto, precio y vista previa" },
      ],
    },
    {
      id: "app",
      nombre: "App «Mi casa» y timbre",
      sub: "Tu casa en el móvil",
      resumen:
        "Quien tiene una casa recibe la app «Mi casa» en el móvil, y se le quita si deja de tenerla. Desde ella atiende el timbre, mira quién llama con la cámara de la puerta, abre a distancia, marca la casa en el GPS y reparte las llaves.",
      funciones: [
        "Timbre: tocas con E en la puerta y al dueño le llega el aviso al móvil; si no hay nadie, lo sabes al momento.",
        "Cámara del timbre encima de la puerta, mirando hacia fuera, que se gira con los botones.",
        "Abrir o no abrir desde cualquier sitio, historial de llamadas y modo «No molestar».",
        "Dar llave a alguien cerca o por su número de teléfono, con nivel Entrar, Inquilino o Gestor.",
        "Detecta solo el móvil del servidor: antoniooojdev_phone, lb-phone, sd-phone y qs-smartphone-pro, y se añaden más en un archivo abierto.",
        "Sin móvil compatible, /micasa abre la misma app en pantalla.",
      ],
      video: "",
      imagen: `${M}/app_mi_casa.webp`,
      galeria: [{ src: `${M}/app_mi_casa.webp`, t: "App «Mi casa»: tus casas, el timbre con cámara y las llaves" }],
    },
    {
      id: "llaves",
      nombre: "Llaves con permisos",
      sub: "Tres niveles para compartir la casa",
      resumen:
        "El dueño reparte llaves con tres niveles: Entrar (pasar y abrir o cerrar), Inquilino (además almacén, armario y garaje) y Gestor (además dar llaves y decorar).",
      funciones: [
        "Hasta 8 personas con llave por casa (se cambia en config.lua).",
        "Cambiar el nivel o quitar la llave en cualquier momento, desde la ficha o el móvil.",
        "Los nombres y niveles se pueden traducir en config.lua.",
      ],
      video: "",
      soloTexto: true,
      galeria: [],
    },
    {
      id: "almacen",
      nombre: "Almacén, armario y garaje",
      sub: "Lo que guardas se queda en casa",
      resumen:
        "Cada casa tiene su almacén con casillas y peso propios, un armario con tus conjuntos y, si el staff le pone garaje, plazas para guardar tus coches.",
      funciones: [
        "Hasta dos almacenes y dos vestuarios por casa, que el dueño coloca donde quiera desde /decorar.",
        "Almacén con ox_inventory (panel propio del housing), qb-inventory, qs-inventory, ps-inventory o lj-inventory.",
        "Armario con tu script de ropa (antoniooojdev_clothing, illenium-appearance o qb-clothing) o el que pongas.",
        "Garajes interiores del juego con sus plazas: guardas el coche en la puerta y lo sacas cuando quieras.",
        "Llaves del coche al sacarlo con qbx_vehiclekeys, qb-vehiclekeys o tu script.",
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
      intro: "Lo mínimo para que arranque. El framework y el inventario se detectan solos.",
      tabla: {
        cols: ["Recurso", "Para qué", ""],
        filas: [
          ["ESX Legacy, QBCore o Qbox", "Jugadores, dinero y permisos", "Obligatorio"],
          ["ox_lib", "Zonas, callbacks y avisos", "Obligatorio"],
          ["oxmysql", "Casas, llaves, muebles y registro", "Obligatorio"],
          ["ox_inventory, qb-inventory, qs-inventory, ps-inventory o lj-inventory", "Almacén de cada casa", "Opcional"],
          ["Script de ropa (antoniooojdev_clothing, illenium-appearance o qb-clothing)", "Armario de cada casa", "Opcional"],
          ["screencapture", "Sacar las fotos de los interiores y de los muebles", "Opcional"],
          ["Móvil compatible", "App «Mi casa» (sin móvil, /micasa)", "Opcional"],
        ],
      },
    },
    {
      id: "instalacion",
      t: "Instalación",
      pasos: [
        "Descarga el recurso desde tu cuenta de Cfx.re (portal.cfx.re › Assets) y copia la carpeta antoniooojdev_housing en resources. No le cambies el nombre.",
        "Añádelo al server.cfg después del framework, ox_lib, oxmysql, tu inventario y tu móvil.",
        "Arranca el servidor: las tablas se crean solas. En ESX se añade sola la columna «parking» a owned_vehicles para el garaje.",
        "Da el permiso de /housing a tu staff (ver «Permisos»), entra al juego y crea la primera casa.",
      ],
      codigo: {
        lang: "cfg",
        txt: "ensure ox_lib\nensure oxmysql\nensure ox_inventory      # o tu inventario\nensure lb-phone          # o tu móvil (si tienes)\nensure antoniooojdev_housing",
      },
    },
    {
      id: "permisos",
      t: "Permisos del staff",
      intro: "Pueden usar /housing quienes tengan el ace de Config.AdminGroup o uno de los grupos de Config.FrameworkAdminGroups (grupo del jugador en ESX, permiso en QBCore; en Qbox, solo el ace).",
      codigo: { lang: "cfg", txt: "add_ace group.admin command.housing allow\nadd_principal identifier.fivem:123456 group.admin" },
    },
    {
      id: "configuracion",
      t: "Configuración",
      intro: "Todo está en config.lua, comentado. Los muebles van en config_furniture.lua y los móviles en config_phone.lua.",
      tabla: {
        cols: ["Opción", "Para qué sirve"],
        filas: [
          ["Config.Framework · Config.Inventory", "«auto» los detecta solos, o fuerza qbx, qb, esx y ox, qb, qs, ps"],
          ["Config.Command · Config.AdminGroup", "Comando del panel del staff y quién lo usa"],
          ["Config.Account · Config.Currency", "Con qué se paga (bank o cash) y símbolo de la moneda"],
          ["Config.VisitTime", "Segundos que dura una visita a una casa en venta"],
          ["Config.SellBackPercent", "Parte del precio que devuelve el estado al vender"],
          ["Config.MaxKeys · Config.KeyLevels", "Personas con llave por casa y nombres de los niveles"],
          ["Config.LockKey", "Tecla para abrir o cerrar las puertas de las casas MLO"],
          ["Config.Stash · Config.Garage", "Casillas y peso del almacén, y coches por garaje"],
          ["Config.GiveVehicleKeys · Config.OpenWardrobe", "Tu script de llaves de coche y de ropa"],
          ["Config.Notify", "Tu sistema de avisos"],
          ["Config.Bell", "Timbre: espera entre timbrazos, tiempo para contestar, cámara y quién la ve"],
          ["Config.App", "App «Mi casa»: móvil, nombre, quién la ve y comando sin móvil"],
          ["Config.Webhook", "Webhook de Discord para el registro"],
          ["Config.Decor", "Comando, precio, máximo por casa, devolución y quién decora"],
        ],
      },
    },
    {
      id: "app",
      t: "App «Mi casa» en el móvil",
      intro:
        "La app se añade sola al móvil de quien tiene una casa (o una llave) y se quita cuando deja de tenerla. Con Config.App.phone = 'auto' usa el primer móvil encendido de Config.PhoneOrder.",
      tabla: {
        cols: ["Config.App", "Para qué sirve"],
        filas: [
          ["enabled", "Encender o apagar la app"],
          ["phone", "'auto', el nombre del recurso del móvil ('lb-phone'…) o 'none' para no usar móvil"],
          ["identifier · name · description · developer", "Id interno, nombre e info de la app en el móvil"],
          ["onlyOwners", "true = solo la ven los dueños · false = también quien tenga llave"],
          ["alwaysShow", "true = la app está siempre, aunque no tengas casa"],
          ["command · commandOnlyWithoutPhone", "Comando que abre la app en pantalla (/micasa) y si solo vale cuando no hay móvil compatible"],
        ],
      },
      nota: "Móviles que trae preparados: antoniooojdev_phone, sd-phone, lb-phone y qs-smartphone-pro. «Dar llave por número» solo sale si tu móvil sabe buscar a un jugador por su número.",
    },
    {
      id: "movil",
      t: "Añadir otro móvil",
      pasos: [
        "Abre config_phone.lua (no está encriptado).",
        "Copia uno de los bloques de Config.Phones y cámbiale el nombre por el del recurso de tu móvil.",
        "Rellena sus funciones con los exports de tu móvil: add y remove (obligatorias), send, isOpen, notify y fromNumber.",
        "Añade el nombre a Config.PhoneOrder o ponlo en Config.App.phone y reinicia el script.",
      ],
      codigo: {
        lang: "lua",
        txt: "Config.Phones['mi-movil'] = {\n    add = function(app) exports['mi-movil']:AddApp(app) end,\n    remove = function(id) exports['mi-movil']:RemoveApp(id) end,\n    notify = function(src, n) exports['mi-movil']:Notify(src, n.title, n.body) end,\n}",
      },
    },
    {
      id: "casas",
      t: "Crear la primera casa",
      pasos: [
        "Escribe /housing y entra en Interiores: pulsa «Sacar fotos» para tener la foto de cada interior (necesita screencapture).",
        "Ve a «Crear casa», elige IPL o MLO y el interior.",
        "Ponle nombre y precio, y marca la puerta y, si quieres, el garaje.",
        "Marca el área de la parcela para poder decorar fuera, revisa el resumen y guarda.",
      ],
      nota: "IPL: la puerta puede estar en cualquier sitio del mapa y al entrar vas al interior. MLO: una casa real del mapa; el script cierra sus puertas y pones dónde van el almacén y el armario.",
    },
    {
      id: "exports",
      t: "Para otros scripts",
      intro: "Saber qué casas tiene un jugador (por ejemplo, para un MDT o una inmobiliaria).",
      codigo: { lang: "lua", txt: "local casas = exports.antoniooojdev_housing:GetPlayerHouses(citizenid)" },
    },
    {
      id: "actualizar",
      t: "Actualizaciones",
      pasos: [
        "Descarga la versión nueva desde Cfx.re.",
        "Guarda tus config.lua, config_furniture.lua, config_phone.lua y la carpeta data/ (fotos y calibrado de los interiores).",
        "Sustituye el recurso y vuelve a poner esos archivos.",
        "Reinicia el servidor.",
      ],
      nota: "Las casas, las llaves y los muebles están en la base de datos: no se pierden al actualizar.",
    },
    {
      id: "problemas",
      t: "Problemas típicos",
      pasos: [
        "No me deja usar /housing: falta el ace o el grupo de admin (ver «Permisos»).",
        "No sale la app en el móvil: comprueba que tu móvil está en Config.PhoneOrder y arranca antes que el housing; si no está, añádelo en config_phone.lua.",
        "El almacén no se abre: tu inventario no es uno de los compatibles; fuerza el tuyo en Config.Inventory.",
        "Las tarjetas de los interiores salen sin foto: falta screencapture o no se han sacado aún desde Interiores.",
      ],
    },
  ] as DocSeccion[],
  faq: [
    { q: "¿Usa shells?", a: "No. Todas las casas son interiores del propio GTA: IPL (apartamentos, áticos, casas de Vinewood, clubs) o MLO (casas reales del mapa). Nada que descargar aparte." },
    { q: "¿Funciona con mi framework?", a: "Sí: ESX Legacy, QBCore y Qbox. Lo detecta solo al arrancar, igual que el inventario." },
    { q: "¿Qué pasa si no tengo móvil?", a: "Todo funciona igual. El timbre avisa con una notificación y la app «Mi casa» se abre en pantalla con /micasa." },
    { q: "¿Mi móvil es compatible?", a: "Trae preparados antoniooojdev_phone, sd-phone, lb-phone y qs-smartphone-pro. Si usas otro, se añade en config_phone.lua copiando un bloque y poniendo sus exports." },
    { q: "¿Puedo añadir mis propios muebles?", a: "Sí: son una línea en config_furniture.lua con el modelo, el nombre, la categoría y el precio. El staff saca su foto con /fotosmuebles." },
  ],
};
