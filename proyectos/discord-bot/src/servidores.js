// ─────────────────────────────────────────────────────────────
//  Otros servidores donde trabaja el mismo bot (además del de AJ, que sale de data/servidor.json).
//  En cada uno solo funcionan los módulos de `modulos`; el resto de eventos (automod, niveles,
//  bienvenidas…) y los comandos slash siguen siendo solo del servidor de AJ.
//  Los paneles y el apodo se aplican con `npm run paneles-extra` (edita los mismos mensajes al repetirlo).
//
//  modulos: "verificacion" (botón en las normas + botón en verificación) · "tickets"
//  comandos: comandos slash de ese servidor (npm run deploy los registra solo allí)
//  perfil:  { nick, avatar } apodo y foto del bot solo en ese servidor (avatar = archivo de assets/)
//  logo:    { banner } imagen de arriba de sus paneles (archivo de assets/)
//  tema:    { color, botones: "oscuros" } colores de sus paneles y respuestas (solo allí)
//  ticketTypes[].roles: encargados de ese tipo (ven el ticket, lo reclaman/cierran y reciben el aviso)
// ─────────────────────────────────────────────────────────────

// Roles de Revolución Los Santos (servidor 845710322950209587)
const R = {
  jefe: "928049850434617345",
  subjefe: "928051774873555015",
  owner: "1541455303122485461",
  gameMaster: "1541455305844588585",
  admin: "1541455306876256287",
  moderador: "1541455307405008927",
  soporte: "1541455308885463131",
  encCk: "1541455309632176128",
  encPlaymakers: "1541455310126977145",
  encDonaciones: "1541455423725633579",
  encLocales: "1541455424631603261",
  encWhitelist: "1541455425512415384",
  encLegal: "1541455425935904959",
  encIlegal: "1541455604986675280",
  encCreadores: "1541455607893196800",
  staff: "1541456197381656657",
  verificado: "932717385897639988",
};

export const servidores = {
  // Revolución Los Santos · servidor de roleplay (FiveM)
  "845710322950209587": {
    nombre: "Revolución Los Santos",
    perfil: { nick: "SAPD - Soporte", avatar: "assets/servidores/revolucion/sapd.png" },
    logo: { banner: "assets/servidores/revolucion/banner.jpg" },
    // dorado y oscuro (el mismo dorado que antoniooojdev_police_revolucion): barra de los recuadros
    // y de los avisos; los botones verdes pasan a grises oscuros
    tema: { color: 0xfad97f, botones: "oscuros" },
    modulos: ["verificacion", "tickets", "sapd"],
    // /limpiar, /advertir y /advertencias solo los ven quienes tienen permisos de moderación;
    // /resolucion solo funciona dentro de un ticket y para el equipo o los encargados de ese tipo
    comandos: [
      "creditos",
      // SAPD (features/sapd.js)
      "citación",
      "citación-iaa",
      "gestionar-rango",
      "registrar-sanción",
      "códigos-radiales",
      "retirar-multa",
      "ausencia",
      "resolución-caso",
      "códigos-9",
      "comunicados",
    ],
    // SAPD: comandos policiales (features/sapd.js). Rangos, escalas y divisiones = roles de Discord,
    // buscados por ID en `roles` ({ "Oficial I": "id" }) o, si no está, por su nombre.
    sapd: {
      // de menor a mayor (los del script de policía)
      rangos: [
        "Cadete", "Oficial I", "Oficial II", "Oficial III", "Oficial III+", "Sargento I", "Sargento II",
        "Detective I", "Detective II", "Detective III", "Teniente I", "Teniente II", "Capitán I", "Capitán II",
        "Comandante", "Jefe Adjunto SAPD", "Jefe de SAPD",
      ],
      roles: {},
      escalas: [
        { id: "basica", nombre: "Escala Básica", desde: "Cadete", hasta: "Oficial III+", color: 0x60a5fa },
        { id: "supervision", nombre: "Escala de Supervisión", desde: "Sargento I", hasta: "Detective III", color: 0x34d399 },
        { id: "ejecutiva", nombre: "Escala Ejecutiva", desde: "Teniente I", hasta: "Capitán II", color: 0xf59e0b },
        { id: "superior", nombre: "Escala Superior", desde: "Comandante", hasta: "Jefe de SAPD", color: 0xfad97f },
      ],
      divisiones: [
        // colores = los de Config.Divisions del script de policía
        { id: "patrol", nombre: "Patrulla", color: 0x7dd3fc },
        { id: "traffic", nombre: "Tráfico", color: 0xfacc15 },
        { id: "detective", nombre: "Investigación", color: 0xa78bfa },
        { id: "swat", nombre: "SOB", color: 0xf87171 },
        { id: "air", nombre: "Unidad aérea", color: 0x34d399 },
        { id: "k9", nombre: "Unidad canina", color: 0xfb923c },
        { id: "negotiation", nombre: "Negociaciones", color: 0x22c55e },
        { id: "pr", nombre: "Relaciones públicas", color: 0xc084fc },
        { id: "internal", nombre: "Asuntos internos", color: 0xf472b6 },
        { id: "academy", nombre: "Academia", color: 0x94a3b8 },
      ],
      // rango mínimo · "agente" = cualquier rango · "division:<id>" · varias con «|»
      // (Jefe, SubJefe, Owner y Admin pueden siempre)
      permisos: {
        citacion: "Sargento I",
        citacionIaa: "division:internal",
        rango: "Teniente I",
        sancion: "Sargento I",
        multa: "Sargento I",
        codigo9: "Sargento I",
        radio: "agente",
        ausencia: "agente",
        comunicado: "agente",
        comunicadoEscala: "Teniente I",
        comunicadoDivision: "Teniente I",
        casoIaa: "division:internal|Teniente I", // /resolución-caso de IAA
        caso: "Sargento I", // /resolución-caso del resto (también el equipo del ticket)
      },
      // canal de cada registro (categoría REVOLUCIÓN SHOW); vacío = el canal donde se usa el comando
      canales: {
        citaciones: "1582074368165421116",
        citacionesIaa: "1582074369511792721",
        rangos: "1582074370950561888", // gestion-rangos
        sanciones: "1582074372720427081",
        multas: "1582074374633169047", // multas-retiradas
        ausencias: "1582074376235389039",
        codigos9: "1582074377812451488",
        comunicados: "1582071511270031380",
        // solo guía y hoja fija: códigos-radiales 1582074379288846466 · denuncias 1582074380849127586
      },
      // color de la barra de cada tarjeta (los comunicados usan el de su escala o división)
      colores: {
        citacion: 0x3b82f6, // azul
        citacionIaa: 0xf472b6, // rosa (Asuntos internos)
        ascenso: 0x22c55e, // verde
        descenso: 0xef4444, // rojo
        sancion: 0xef4444, // rojo
        multa: 0x14b8a6, // turquesa
        ausencia: 0x94a3b8, // gris azulado
        codigo9: 0x22c55e, // verde: registrado (y modificado)
        codigo9Retirado: 0xef4444, // rojo: retirado
        codigo9Lista: 0xfacc15, // amarillo: /códigos-9 lista
        radio: 0x38bdf8, // celeste
        denuncia: 0xa78bfa, // violeta
        comunicado: 0xfad97f, // dorado
      },
      // /resolución-caso: tipos de ticket de cada caso (los demás son «otro»)
      casos: { iaa: ["denuncia_agente"], denuncia: ["denuncia_suceso"] },
      // /códigos-radiales: [grupo, [[código, significado]]] (los del F7 del script de policía)
      codigosRadiales: [
        ["Estado", [
          ["10-8", "Esperando asignación"], ["CÓD-2", "Unidad disponible"], ["10-6", "Parada de tráfico / ocupado"],
          ["10-20", "Ubicación"], ["10-22", "Presentarse en comisaría"], ["10-98", "Incidencia finalizada"], ["10-10", "Salir de servicio"],
        ]],
        ["Vehículos", [
          ["254-V", "Persecución en vehículo"], ["487-V", "Robo de vehículo"], ["VEH 488", "Vehículo implicado en un robo menor"],
          ["VEH 487", "Vehículo implicado en un robo mayor"], ["VEH ALT", "Vehículo implicado en un altercado"],
        ]],
        ["Apoyo y emergencias", [
          ["6-ADAM", "Refuerzos"], ["QRR-B", "Refuerzos necesarios sin urgencia"], ["QRR-C", "Agente caído, refuerzos ya"],
          ["QRR", "Agente en peligro real"], ["CAMBIO JURISDICCIÓN", "Paso a otra jurisdicción"],
        ]],
      ],
    },
    // TEMPORAL (pruebas 2026-11-29): permite /advertir sobre uno mismo (sin sanción automática). Quitar al acabar.
    pruebas: { autoAdvertir: true },
    // normas del recuadro de 【📕】reglas (título, texto). Editables: npm run paneles-extra para aplicarlas
    normas: [
      ["Respeto", "Fuera del rol (OOC) se trata a todos con respeto. Insultos, acoso o discriminación = sanción directa."],
      ["Rol serio", "Se interpreta un personaje creíble y coherente. Trollear o romper el rol sin motivo es **antirol**."],
      ["Metagaming", "Usar dentro del rol información sacada de fuera (streams, Discord, llamadas) está prohibido."],
      ["Powergaming", "No se fuerzan acciones imposibles ni se obliga a otros a un rol sin darles opción de responder."],
      ["VDM y RDM", "Atropellar o matar sin un motivo de rol previo y suficiente está prohibido."],
      ["Valorar la vida", "El personaje teme por su vida ante armas o desventaja. Tras morir se olvida lo ocurrido (PK); el **CK** solo con aprobación por ticket."],
      ["Zonas seguras", "Hospitales, comisarías y puntos de aparición no son lugar para delitos ni secuestros."],
      ["Desconectarse en rol", "Salir del servidor para evitar un arresto, un robo o cualquier rol en curso está prohibido."],
      ["Bugs y trampas", "Hacks, mods con ventaja o aprovechar bugs = ban. Los fallos se reportan por ticket."],
      ["Staff", "Las decisiones del staff se respetan en el momento. Si no estás de acuerdo, se apela por ticket, nunca en público."],
    ],
    channels: {
      rules: "845710323516571689", // 【📕】reglas: debajo va el botón de aceptarlas
      verificacion: "932729618576834630", // 【✔】verificación
      abrir_ticket: "1582071496627720242", // tickets (REVOLUCIÓN SHOW): panel principal
      ticketCategory: "932717126496698378", // categoría «Postulaciones»
      ticketLogs: "1553698399297994792", // transcript: tickets abiertos/cerrados y transcripciones
      logs: "",
    },
    roles: {
      verified: R.verificado,
      // ven y gestionan TODOS los tickets; cada tipo añade sus encargados
      supportTeam: [R.jefe, R.subjefe, R.owner, R.admin],
      support: R.staff, // aviso si un tipo no tiene encargados
      staff: [R.jefe],
    },
    // paneles de tickets: cada uno con sus tipos (npm run paneles-extra)
    panelesTickets: [
      {
        clave: "tickets",
        canal: "1582071496627720242", // tickets
        titulo: "Soporte",
        banner: false, // sin el logo del servidor
        tipos: ["comisionado", "staff", "denuncia_suceso", "bug", "otro"],
      },
      {
        clave: "tickets_iaa",
        canal: "1582075483686830240", // tickets-iaa
        titulo: "Asuntos internos",
        banner: false,
        texto: "Denuncias sobre la conducta de un agente de la SAPD. Se abre un canal __privado__ con Asuntos internos: todo lo que cuentes es confidencial.",
        tipos: ["denuncia_agente"],
      },
    ],
    // máx. 5 campos por formulario y 45 letras por pregunta
    ticketTypes: {
      comisionado: {
        label: "Hablar con el comisionado",
        emoji: "🎖️",
        desc: "Asuntos que debe tratar el comisionado de la SAPD",
        roles: [], // rol del comisionado: cuando exista
        fields: [
          { id: "asunto", label: "Asunto", style: "short", max: 100 },
          { id: "detalle", label: "¿Qué quieres tratar?", style: "paragraph", max: 1500 },
        ],
      },
      staff: {
        label: "Hablar con el staff",
        emoji: "🛡️",
        desc: "Dudas, problemas o gestiones con el staff del servidor",
        roles: [R.staff, R.soporte, R.moderador],
        fields: [
          { id: "asunto", label: "Asunto", style: "short", max: 100 },
          { id: "detalle", label: "¿En qué podemos ayudarte?", style: "paragraph", max: 1500 },
        ],
      },
      soporte: {
        label: "Soporte general",
        emoji: "🛠️",
        desc: "Dudas o problemas dentro o fuera del servidor",
        roles: [R.soporte, R.moderador],
        fields: [
          { id: "asunto", label: "Asunto", style: "short", max: 100, placeholder: "En pocas palabras" },
          { id: "detalle", label: "¿Qué ocurre?", style: "paragraph", max: 1500 },
        ],
      },
      reporte: {
        label: "Reportar a un jugador",
        emoji: "🚨",
        desc: "Antirol, metagaming, powergaming, VDM, RDM…",
        roles: [R.moderador, R.soporte],
        fields: [
          { id: "reportado", label: "Jugador reportado (nombre e ID)", style: "short", max: 100 },
          { id: "norma", label: "Norma incumplida", style: "short", max: 100, placeholder: "Antirol, VDM, RDM, metagaming…" },
          { id: "cuando", label: "Fecha y hora aproximada", style: "short", max: 60 },
          { id: "hechos", label: "¿Qué pasó?", style: "paragraph", max: 1500 },
          { id: "pruebas", label: "Pruebas (clip o capturas)", style: "paragraph", max: 500, placeholder: "Sin clip el reporte puede no tramitarse" },
        ],
      },
      apelacion: {
        label: "Apelar una sanción",
        emoji: "⚖️",
        desc: "Ban, kick, jail o advertencia que crees injusta",
        roles: [R.admin],
        fields: [
          { id: "sancion", label: "Sanción recibida", style: "short", max: 100, placeholder: "Ban 3 días, jail, advertencia…" },
          { id: "staff", label: "Staff que te sancionó (si lo sabes)", style: "short", max: 100, required: false },
          { id: "motivo", label: "¿Por qué debería revisarse?", style: "paragraph", max: 1500 },
        ],
      },
      whitelist: {
        label: "Whitelist",
        emoji: "📋",
        desc: "Entrar al servidor o rehacer la whitelist",
        roles: [R.encWhitelist],
        fields: [
          { id: "personaje", label: "Nombre y apellido del personaje", style: "short", max: 100 },
          { id: "edad", label: "Edad (OOC)", style: "short", max: 3 },
          { id: "experiencia", label: "Experiencia en roleplay", style: "paragraph", max: 800 },
          { id: "historia", label: "Historia del personaje", style: "paragraph", max: 1500 },
        ],
      },
      ck: {
        label: "Solicitud de CK",
        emoji: "💀",
        desc: "Muerte permanente de un personaje (propio o ajeno)",
        roles: [R.encCk],
        fields: [
          { id: "objetivo", label: "Personaje que recibe el CK", style: "short", max: 100 },
          { id: "motivo", label: "Motivo y rol previo", style: "paragraph", max: 1500 },
          { id: "pruebas", label: "Pruebas del rol", style: "paragraph", max: 500 },
        ],
      },
      legal: {
        label: "Facción legal",
        emoji: "🚓",
        desc: "LSPD, EMS, mecánicos, gobierno…",
        roles: [R.encLegal],
        fields: [
          { id: "faccion", label: "Facción", style: "short", max: 100 },
          { id: "detalle", label: "¿Qué necesitas?", style: "paragraph", max: 1500, placeholder: "Entrar, dudas, problema interno…" },
        ],
      },
      ilegal: {
        label: "Facción ilegal",
        emoji: "🔫",
        desc: "Bandas, mafias y organizaciones",
        roles: [R.encIlegal],
        fields: [
          { id: "faccion", label: "Banda u organización", style: "short", max: 100 },
          { id: "detalle", label: "¿Qué necesitas?", style: "paragraph", max: 1500, placeholder: "Crear facción, niveles, conflicto…" },
        ],
      },
      locales: {
        label: "Negocios y locales",
        emoji: "🏪",
        desc: "Abrir, comprar o gestionar un local",
        roles: [R.encLocales],
        fields: [
          { id: "local", label: "Local o negocio", style: "short", max: 100 },
          { id: "detalle", label: "¿Qué necesitas?", style: "paragraph", max: 1500 },
        ],
      },
      eventos: {
        label: "Eventos y Playmakers",
        emoji: "🎭",
        desc: "Proponer un evento o pedir apoyo de Playmakers",
        roles: [R.encPlaymakers, R.gameMaster],
        fields: [
          { id: "idea", label: "Evento o rol", style: "short", max: 100 },
          { id: "detalle", label: "Explícalo (fecha, implicados…)", style: "paragraph", max: 1500 },
        ],
      },
      donaciones: {
        label: "Donaciones",
        emoji: "💎",
        desc: "Problemas con una compra o un beneficio VIP",
        roles: [R.encDonaciones],
        fields: [
          { id: "compra", label: "¿Qué compraste?", style: "short", max: 100 },
          { id: "transaccion", label: "ID de la transacción", style: "short", max: 100 },
          { id: "detalle", label: "¿Qué ocurre?", style: "paragraph", max: 1000 },
        ],
      },
      creadores: {
        label: "Creadores de contenido",
        emoji: "🎥",
        desc: "Solicitar el rol de streamer o creador",
        roles: [R.encCreadores],
        fields: [
          { id: "canal", label: "Enlace a tu canal", style: "short", max: 200 },
          { id: "plataforma", label: "Plataforma y seguidores", style: "short", max: 100, placeholder: "Twitch · 1.200" },
          { id: "detalle", label: "¿Qué contenido haces?", style: "paragraph", max: 1000 },
        ],
      },
      bug: {
        label: "Reportar un bug",
        emoji: "🐞",
        desc: "Fallos de scripts, mapas o vehículos",
        roles: [R.soporte, R.gameMaster],
        fields: [
          { id: "donde", label: "¿Dónde ocurre?", style: "short", max: 100 },
          { id: "detalle", label: "Qué hacías y qué ha pasado", style: "paragraph", max: 1500 },
          { id: "pruebas", label: "Clip o capturas", style: "short", max: 300, required: false },
        ],
      },
      // denuncias (SAPD): se resuelven con /resolucion-denuncia
      denuncia_agente: {
        label: "Ticket de Asuntos internos (IAA)",
        emoji: "🚨",
        desc: "Denuncia o queja sobre la conducta de un agente",
        roles: [],
        fields: [
          { id: "agente", label: "Agente denunciado (nombre o placa)", style: "short", max: 100 },
          { id: "cuando", label: "¿Cuándo y dónde ocurrió?", style: "short", max: 150 },
          { id: "hechos", label: "¿Qué pasó?", style: "paragraph", max: 1500 },
          { id: "pruebas", label: "Clip o capturas", style: "short", max: 300, required: false },
        ],
      },
      denuncia_suceso: {
        label: "Denuncia de un suceso",
        emoji: "📝",
        desc: "Robos, agresiones u otros delitos en el rol",
        roles: [],
        fields: [
          { id: "suceso", label: "¿Qué ha pasado?", style: "paragraph", max: 1500 },
          { id: "cuando", label: "¿Cuándo y dónde?", style: "short", max: 150 },
          { id: "implicados", label: "Implicados (si los conoces)", style: "short", max: 200, required: false },
          { id: "pruebas", label: "Clip o capturas", style: "short", max: 300, required: false },
        ],
      },
      otro: {
        label: "Otro",
        emoji: "💬",
        desc: "Cualquier otra cosa",
        roles: [R.soporte],
        fields: [{ id: "detalle", label: "¿En qué podemos ayudarte?", style: "paragraph", max: 1500 }],
      },
    },
  },
};

// Clientes gestionados desde /bot (features/clientes.js): comandos elegidos en el panel y una
// configuración mínima para los servidores autorizados que aún no tienen ficha aquí.
let clientes = { comandos: () => null, base: () => null };
export const configurarClientes = (fns) => {
  clientes = { ...clientes, ...fns };
};

/** Configuración de un servidor extra, o null si es el de AJ / uno desconocido */
export const extra = (guildId) => {
  const ficha = servidores[guildId] ?? clientes.base(guildId);
  if (!ficha) return null;
  const comandos = clientes.comandos(guildId);
  return comandos ? { ...ficha, comandos } : ficha;
};

/** ¿Puede usarse ese comando en ese servidor extra? (los de /bot mandan sobre los de aquí) */
export const tieneComando = (guildId, nombre) => !!extra(guildId)?.comandos?.includes(nombre);

/** ¿Tiene ese servidor extra activado el módulo? */
export const tieneModulo = (guildId, modulo) => !!extra(guildId)?.modulos?.includes(modulo);
