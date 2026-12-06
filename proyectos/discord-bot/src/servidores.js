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
    perfil: { nick: "Revolución Los Santos", avatar: "assets/servidores/revolucion/icono.png" },
    logo: { banner: "assets/servidores/revolucion/banner.jpg" },
    // dorado y oscuro (el mismo dorado que antoniooojdev_police_revolucion): barra de los recuadros
    // y de los avisos; los botones verdes pasan a grises oscuros
    tema: { color: 0xfad97f, botones: "oscuros" },
    modulos: ["verificacion", "tickets"],
    // /limpiar, /advertir y /advertencias solo los ven quienes tienen permisos de moderación;
    // /resolucion solo funciona dentro de un ticket y para el equipo o los encargados de ese tipo
    comandos: ["ayuda", "creditos", "resolucion", "limpiar", "advertir", "advertencias"],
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
      abrir_ticket: "928083780286185532", // panel de tickets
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
    // máx. 5 campos por formulario y 45 letras por pregunta
    ticketTypes: {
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
