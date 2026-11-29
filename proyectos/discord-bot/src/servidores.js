// ─────────────────────────────────────────────────────────────
//  Otros servidores donde trabaja el mismo bot (además del de AJ, que sale de data/servidor.json).
//  En cada uno solo funcionan los módulos de `modulos`; el resto de eventos (automod, niveles,
//  bienvenidas…) y los comandos slash siguen siendo solo del servidor de AJ.
//  Los paneles se publican con `npm run paneles-extra` (edita los mismos mensajes al repetirlo).
//
//  modulos: "verificacion" (botón en #normas + botón en #verificación) · "tickets"
// ─────────────────────────────────────────────────────────────

export const servidores = {
  // Gallego (prueba 2026-11-29)
  "845710322950209587": {
    nombre: "Gallego",
    modulos: ["verificacion", "tickets"],
    channels: {
      rules: "845710323516571689", // 【📕】reglas: debajo se publica el botón de aceptarlas
      verificacion: "932729618576834630", // 【✔】verificación
      abrir_ticket: "928083780286185532", // panel de tickets
      ticketCategory: "932717126496698378", // categoría «Postulaciones», donde ya estaban los tickets
      ticketLogs: "1553698399297994792", // transcript: tickets abiertos/cerrados y transcripciones
      logs: "", // sin registro de verificaciones
    },
    roles: {
      verified: "932717385897639988", // 【✅】 (el mismo que daba Zira)
      support: "1541456197381656657", // STAFF - rol general: se le avisa al abrir un ticket
      // ven y gestionan los tickets: Jefe, SubJefe, Owner, Administrador, Moderador, Soporte, STAFF
      supportTeam: [
        "928049850434617345",
        "928051774873555015",
        "1541455303122485461",
        "1541455306876256287",
        "1541455307405008927",
        "1541455308885463131",
        "1541456197381656657",
      ],
      staff: ["928049850434617345"],
    },
    ticketTypes: {
      ayuda: {
        label: "Ayuda",
        emoji: "🛠️",
        desc: "Dudas o problemas con el servidor",
        fields: [
          { id: "asunto", label: "Asunto", style: "short", max: 100 },
          { id: "detalle", label: "Explica qué pasa", style: "paragraph", max: 1500 },
        ],
      },
      reporte: {
        label: "Reportar a alguien",
        emoji: "🚨",
        desc: "Denunciar a un usuario o una situación",
        fields: [
          { id: "quien", label: "¿A quién reportas?", style: "short", max: 100 },
          { id: "que", label: "¿Qué ha pasado?", style: "paragraph", max: 1500 },
          { id: "pruebas", label: "Pruebas (enlaces a clips o capturas)", style: "paragraph", max: 1000, required: false },
        ],
      },
      postulacion: {
        label: "Postulación",
        emoji: "📝",
        desc: "Presentarse para entrar en el equipo",
        fields: [
          { id: "puesto", label: "¿A qué te postulas?", style: "short", max: 100 },
          { id: "sobre_ti", label: "Cuéntanos sobre ti", style: "paragraph", max: 1500 },
        ],
      },
      otro: {
        label: "Otro",
        emoji: "💬",
        desc: "Cualquier otra cosa",
        fields: [{ id: "detalle", label: "¿En qué podemos ayudarte?", style: "paragraph", max: 1500 }],
      },
    },
  },
};

/** Configuración de un servidor extra, o null si es el de AJ / uno desconocido */
export const extra = (guildId) => servidores[guildId] ?? null;

/** ¿Tiene ese servidor extra activado el módulo? */
export const tieneModulo = (guildId, modulo) => !!servidores[guildId]?.modulos.includes(modulo);
