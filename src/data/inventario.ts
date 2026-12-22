// Ficha de venta del inventario (antoniooojdev_inventory) para /servicios/fivem/inventario (FichaScript.astro).
// Datos sacados del recurso (Servidor_Qbox\…\[antoniooojdev]\antoniooojdev_inventory: config/main.lua,
// config/descripciones.lua, client/main.lua, server/main.lua, server/admin_items.lua, web/).
// Las imágenes son la interfaz de verdad (web/ del recurso) abierta en el navegador con datos de prueba
// (objetos e imágenes de ox_inventory del servidor) sobre una captura del juego, montadas en
// public/fivem/inventario/media. Para poner el vídeo de un apartado: public/fivem/inventario/media/<id>.webm y rellena `video`.
import type { Ficha, FichaModulo, DocSeccion } from "./fichas";

const M = "/fivem/inventario/media";

export const inventario: Ficha = {
  id: "inventario",
  recurso: "antoniooojdev_inventory",
  titulo: "Inventario",
  lema: "Todo lo que llevas encima en un solo panel",
  lead:
    "Una interfaz propia para ox_inventory pensada para el rol: casillas que ordenas a tu gusto, accesos rápidos del 1 al 5, ropa, mochila y chaleco que se llevan puestos, objetos que se lanzan y se quedan en el suelo, el control del coche y un panel para que el staff cree objetos sin reiniciar.",
  // oferta de lanzamiento: 45 € tachado → 30 € (-33 %)
  precio: 30,
  precioAntes: 45,
  descuento: 33,
  nuevo: true,
  nuevoTexto: "Acaba de salir el inventario",
  tienda: "https://antonioooj-dev-store.tebex.store/package/inventory",
  paquete: 7884176,
  version: "3.2.0",
  frameworks: ["ESX Legacy", "QBCore", "Qbox"],
  fuertes: ["Casillas con arrastrar y soltar", "Ropa, mochila y chaleco puestos", "Lanzar objetos y cogerlos del suelo", "Crear objetos sin reiniciar"],
  // contadas en el recurso: config/main.lua (Slots 35 = 5 accesos + 30 casillas, BAG_ROWS 5 × 5 en web/script.js,
  // 11 categorías, 11 prendas en Clothes, 126 objetos con modelo propio en ThrowModels), pestaña Vehículo (6 puertas)
  cifras: [
    { v: 30, l: "casillas" },
    { v: 5, l: "accesos rápidos" },
    { v: 25, l: "casillas de mochila" },
    { v: 11, l: "categorías" },
    { v: 11, l: "prendas" },
    { v: 126, l: "objetos con su modelo al lanzarlos" },
  ],
  promo: { src: `${M}/inventario_promo.webp`, t: "Inventario: todo lo que llevas encima en un solo panel" },
  modulosTitulo: ["Un panel, ", "todo lo que llevas"],
  modulosSub: "Se abre con F2 y puedes seguir andando: tus objetos, tu ropa y, si vas en coche, el coche.",
  modulos: [
    {
      id: "casillas",
      nombre: "Casillas",
      sub: "Cada objeto donde tú lo dejes",
      resumen:
        "Arrastras cada objeto a la casilla que quieras y ahí se queda la próxima vez que abras. Al pulsar uno ves su imagen, su descripción y su peso, y lo usas, lo das o lo tiras con la cantidad exacta.",
      funciones: [
        "30 casillas en 5 columnas, con su número, y la barra de peso arriba.",
        "Arrastrar y soltar; Shift + clic lo manda al primer hueco libre y doble clic lo usa.",
        "Menú con clic derecho: usar, guardar en la mochila, dar uno o todo, tirar uno o todo.",
        "Cantidad con flechas, escribiéndola o con los botones 1, ½ y Todo.",
        "Dar a quien elijas: si hay varias personas a menos de 3 metros, sale una lista.",
        "El orden de cada jugador se guarda en tu base de datos, por licencia y personaje.",
        "Armas con sus balas y la marca de equipada; dinero en efectivo y negro con su cantidad.",
        "11 categorías con su color y una descripción propia para cada objeto y arma.",
      ],
      video: "",
      imagen: `${M}/casillas.webp`,
      galeria: [
        { src: `${M}/casillas.webp`, t: "Casillas: menú del clic derecho y ficha del objeto" },
        { src: `${M}/inventario_juego.webp`, t: "El inventario abierto en el juego" },
      ],
    },
    {
      id: "accesos-rapidos",
      nombre: "Accesos rápidos",
      sub: "Teclas del 1 al 5",
      resumen:
        "Arrastras un arma o un objeto a uno de los cinco accesos y lo usas con su tecla sin abrir nada. Al pulsarla sale abajo un aviso con los cinco y el que acabas de usar.",
      funciones: [
        "Cinco teclas (1-5) que se pueden cambiar en los ajustes de FiveM.",
        "Sacar y guardar el arma, comer, beber o curarte con una tecla.",
        "Se guardan por personaje, igual que el sitio de cada objeto.",
        "Si te quitan el objeto (otro jugador, el hospital, un admin) la tecla se vacía sola.",
      ],
      video: "",
      imagen: `${M}/accesos_rapidos.webp`,
      galeria: [{ src: `${M}/accesos_rapidos.webp`, t: "Accesos rápidos: las cinco teclas y su aviso" }],
    },
    {
      id: "vestimenta",
      nombre: "Vestimenta",
      sub: "Ropa, mochila y chaleco",
      resumen:
        "La pestaña Vestimenta enseña un maniquí con lo que llevas puesto. Pulsas una etiqueta y tu personaje se quita esa prenda con su animación, y la cámara se acerca a esa parte del cuerpo.",
      funciones: [
        "11 prendas: sombrero, gafas, pendientes, máscara, collar, chaqueta, camiseta, reloj, pulsera, pantalón y zapatos.",
        "Cada prenda con su animación y la cámara en esa zona; A y D giran al personaje.",
        "La mochila solo cuenta puesta: 10 kg más de peso (de 30 a 40 kg) y 25 casillas más.",
        "El chaleco da blindaje solo mientras lo llevas y se va gastando con los disparos.",
        "Chaleco pesado con el doble de blindaje que te hace ir un poco más lento.",
        "Al morir o cambiarte en una tienda de ropa, el equipo se vuelve a poner solo.",
      ],
      video: "",
      imagen: `${M}/vestimenta.webp`,
      galeria: [
        { src: `${M}/vestimenta.webp`, t: "Vestimenta: prendas, mochila y chaleco" },
        { src: `${M}/vestimenta_juego.webp`, t: "La pestaña Vestimenta en el juego" },
      ],
    },
    {
      id: "suelo",
      nombre: "Lanzar y suelo",
      sub: "Lo que tiras se queda donde cae",
      resumen:
        "Tirar no hace desaparecer nada: el personaje lanza el objeto con su modelo y se queda en el suelo donde cae. Lo que hay tirado cerca sale abajo en el inventario y cualquiera lo puede coger.",
      funciones: [
        "Lanzar con la cámara: clic izquierdo lanza, la rueda cambia la fuerza y el clic derecho cancela.",
        "126 objetos con su propio modelo al lanzarlos (las armas usan el suyo).",
        "Sección «En el suelo» con lo que hay a 3 metros; Shift + clic lo mete en tu primer hueco.",
        "Avisos propios de objeto añadido y retirado, con su imagen y la cantidad.",
        "El servidor comprueba la distancia de cada lanzamiento.",
      ],
      video: "",
      imagen: `${M}/suelo.webp`,
      galeria: [{ src: `${M}/suelo.webp`, t: "Lanzar, coger del suelo y avisos" }],
    },
    {
      id: "documentos",
      nombre: "Documentos",
      sub: "Una casilla por papel",
      resumen:
        "Los documentos no se apilan: cada copia va en su casilla. Con el script de documentos, cada casilla dice qué es (la matrícula de un contrato, por ejemplo) y abre justo ese papel.",
      funciones: [
        "Lista de objetos que no se apilan en config/main.lua.",
        "La casilla enseña de qué es cada copia.",
        "DNI, carné de conducir, contratos de coches y escrituras, cada uno con su descripción.",
      ],
      video: "",
      imagen: `${M}/documentos.webp`,
      galeria: [{ src: `${M}/documentos.webp`, t: "Documentos: una casilla por copia" }],
    },
    {
      id: "vehiculo",
      nombre: "Vehículo",
      sub: "El coche desde el inventario",
      resumen:
        "Si abres el inventario dentro de un coche sale la pestaña Vehículo: puertas, capó, maletero, ventanillas, motor y radio con un clic. El conductor lo controla todo; un pasajero, solo su puerta y su ventanilla.",
      funciones: [
        "Puertas, capó y maletero una a una o todas a la vez.",
        "Ventanillas arriba y abajo (en los coches de dos puertas, solo las de delante).",
        "Motor encendido o apagado y emisora de radio anterior o siguiente.",
        "Guantera y maletero dentro del propio inventario, con las filas que pongas en la configuración.",
        "Radio con canciones de YouTube en el coche (opcional, con xsound).",
        "La pestaña aparece y desaparece sola al subir o bajar del coche.",
      ],
      video: "",
      imagen: `${M}/vehiculo.webp`,
      galeria: [{ src: `${M}/vehiculo.webp`, t: "Vehículo: puertas, ventanillas, motor y radio" }],
    },
    {
      id: "admin-items",
      nombre: "Panel /admin-items",
      sub: "Crear objetos sin reiniciar",
      resumen:
        "El staff escribe /admin-items y ve todos los objetos del servidor por categoría, con su imagen, su peso y su nombre interno. Desde ahí se da unidades o crea objetos nuevos que funcionan al momento, sin tocar archivos ni reiniciar.",
      funciones: [
        "Todos los objetos de ox_inventory con buscador, categorías y orden por nombre, peso o más recientes.",
        "Ficha de cada objeto: copiar su nombre o el /giveitem y dártelo (1, 5, 10, 50…).",
        "Crear objetos normales, de comida o de bebida, con cuánta hambre o sed quitan, imagen y modelo.",
        "Cambiar con el lápiz la imagen y el modelo de cualquier objeto, y restablecerlo.",
        "Lo creado se guarda en ox_inventory/data/items.lua: sigue ahí después de reiniciar.",
        "Solo para el staff (permiso ACE o admin de tu framework); el servidor lo comprueba todo.",
      ],
      video: "",
      imagen: `${M}/admin_items.webp`,
      galeria: [
        { src: `${M}/admin_items.webp`, t: "/admin-items: todos los objetos del servidor" },
        { src: `${M}/admin_items_ficha.webp`, t: "Ficha de un objeto para dártelo o copiar su nombre" },
        { src: `${M}/crear_objeto.webp`, t: "Crear un objeto nuevo sin reiniciar" },
      ],
    },
  ] as FichaModulo[],
  docs: [
    {
      id: "requisitos",
      t: "Requisitos",
      intro: "Es la interfaz de ox_inventory: ox_inventory sigue guardando los objetos. El framework lo detecta solo.",
      tabla: {
        cols: ["Recurso", "Para qué", ""],
        filas: [
          ["ESX Legacy, QBCore o Qbox", "Jugadores, personajes y permisos", "Obligatorio"],
          ["ox_inventory", "Los objetos, el peso y el suelo", "Obligatorio"],
          ["ox_lib", "Callbacks y utilidades", "Obligatorio"],
          ["oxmysql", "Base de datos", "Obligatorio"],
          ["xsound", "Radio con YouTube en los coches", "Opcional"],
          ["antoniooojdev_documents", "Saber qué documento es cada casilla", "Opcional"],
        ],
      },
    },
    {
      id: "instalacion",
      t: "Instalación",
      pasos: [
        "Descarga el recurso desde tu cuenta de Cfx.re (portal.cfx.re › Assets) y copia la carpeta antoniooojdev_inventory en resources. No le cambies el nombre.",
        "Añádelo al server.cfg después de ox_inventory.",
        "Añade la mochila y los chalecos a ox_inventory/data/items.lua (los tienes justo debajo).",
        "Arranca el servidor y abre el inventario con F2.",
      ],
      codigo: { lang: "cfg", txt: "ensure oxmysql\nensure ox_lib\nensure es_extended   # o qb-core / qbx_core\nensure ox_inventory\nensure antoniooojdev_inventory" },
    },
    {
      id: "equipo",
      t: "Mochila y chalecos",
      intro: "Los tres objetos del equipo, para ox_inventory/data/items.lua.",
      codigo: {
        lang: "lua",
        txt: "['mochila'] = { label = 'Mochila', weight = 1500, stack = true, close = true },\n['chaleco_antibalas'] = { label = 'Chaleco antibalas', weight = 3000, stack = true, close = true },\n['chaleco_pesado'] = { label = 'Chaleco antibalas pesado', weight = 8000, stack = true, close = true },",
      },
    },
    {
      id: "configuracion",
      t: "Configuración",
      intro: "Todo está en config/main.lua, comentado.",
      tabla: {
        cols: ["Opción", "Para qué sirve"],
        filas: [
          ["Config.Slots · Config.Hotbar", "Casillas del inventario y número de accesos rápidos"],
          ["Config.BaseWeight", "Peso máximo sin mochila (kg)"],
          ["Config.Equipment", "Mochila (peso extra) y chalecos (blindaje, velocidad)"],
          ["Config.UniqueItems", "Objetos que no se apilan (documentos)"],
          ["Config.GiveDistance · Config.GroundDistance", "Distancia para dar y para ver lo que hay en el suelo"],
          ["Config.ThrowPower · Config.ThrowModels", "Fuerza al lanzar y modelo de cada objeto"],
          ["Config.Categories · Config.Items", "Categorías, nombre, descripción y categoría de cada objeto"],
          ["Config.Vehicle", "Guantera, maletero y radio: filas, peso, distancia y vehículos sin maletero"],
          ["config/logs.lua", "Webhooks de Discord para registrar lo que se da, se tira, se recoge o se guarda"],
          ["Config.Clothes · Config.ClothesCam", "Prendas de Vestimenta, sus animaciones y la cámara"],
        ],
      },
    },
    {
      id: "objetos",
      t: "Tus objetos",
      intro: "Cada objeto puede tener su nombre, su descripción y su categoría. Lo que no esté en la lista usa su nombre de ox_inventory.",
      codigo: {
        lang: "lua",
        txt: "Items = {\n    water = { cat = 'consumibles', label = 'Agua', description = 'Una botella de agua fresca. Te quita la sed.' },\n},",
      },
      nota: "También se pueden crear y cambiar desde el juego con /admin-items, sin reiniciar.",
    },
    {
      id: "exports",
      t: "Para otros scripts",
      intro: "Abrir el inventario, leer y cambiar los accesos rápidos o vaciar el inventario de un jugador.",
      codigo: {
        lang: "lua",
        txt: "-- cliente\nexports.antoniooojdev_inventory:ShowInventory()\nexports.antoniooojdev_inventory:GetLayout()\nexports.antoniooojdev_inventory:SetHotbar(1, 'item_standard', 'water')\n\n-- servidor\nexports.antoniooojdev_inventory:GetEquipment(source)\nexports.antoniooojdev_inventory:WipeAll(source)",
      },
    },
    {
      id: "actualizar",
      t: "Actualizaciones",
      pasos: [
        "Descarga la versión nueva desde Cfx.re.",
        "Guarda tus archivos de config/ y data/items_creados.json.",
        "Sustituye el recurso y vuelve a poner esos archivos.",
        "Reinicia el servidor.",
      ],
      nota: "Los objetos de los jugadores los guarda ox_inventory, así que no se pierden al actualizar.",
    },
    {
      id: "problemas",
      t: "Problemas típicos",
      pasos: [
        "Sale la interfaz de ox_inventory: antoniooojdev_inventory tiene que arrancar después de ox_inventory.",
        "La mochila no da más peso: tiene que estar puesta en su hueco de Vestimenta, no solo en el inventario.",
        "Un objeto sale sin imagen: pon su imagen en ox_inventory/web/images o una URL en /admin-items.",
        "/admin-items no se abre: tu personaje necesita permiso ACE o ser admin en tu framework.",
      ],
    },
  ] as DocSeccion[],
  faq: [
    { q: "¿Sustituye a ox_inventory?", a: "No: sustituye su interfaz. Los objetos, el peso y lo que hay en el suelo siguen en ox_inventory, así que los scripts que ya usan ox_inventory funcionan igual." },
    { q: "¿Funciona con ESX o QBCore?", a: "Sí: funciona con ESX Legacy, QBCore y Qbox, y lo detecta solo. En los tres necesitas ox_inventory." },
    { q: "¿Pierdo los objetos de mis jugadores al instalarlo?", a: "No. Los guarda ox_inventory como siempre; este recurso solo cambia cómo se ven y se usan." },
    { q: "¿Puedo poner más casillas o más accesos rápidos?", a: "Sí, en config/main.lua: casillas, accesos rápidos, peso máximo y lo que suma la mochila." },
    { q: "¿Mis jugadores pueden cambiar las teclas?", a: "Sí. F2 y las teclas 1-5 están en Ajustes › Teclas › FiveM y cada jugador las cambia a su gusto." },
    { q: "¿Y si algo no funciona?", a: "Escríbeme por el chat de la web o por Discord con el error de la consola y lo miramos." },
  ],
};
