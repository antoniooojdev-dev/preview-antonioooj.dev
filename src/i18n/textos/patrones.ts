// Textos con partes que cambian (números, nombres, fechas). La clave es una expresión regular
// (sin ^ ni $: se añaden solos) y $1, $2… son sus grupos, que también se traducen si son
// textos conocidos. Escapa los puntos y paréntesis con \\.
import type { Trad } from "../dict";

export const patrones: Record<string, Trad> = {
  // ── fechas y cantidades ──
  "en (\\d+) días": { en: "in $1 days", pt: "em $1 dias" },
  "(\\d+) días": { en: "$1 days", pt: "$1 dias" },
  "(\\d+) día (\\d+) h": { en: "$1 day $2 h", pt: "$1 dia $2 h" },
  "(\\d+) días (\\d+) h": { en: "$1 days $2 h", pt: "$1 dias $2 h" },
  "hoy a las (\\d\\d?:\\d\\d)": { en: "today at $1", pt: "hoje às $1" },
  "(\\d+) mensaje": { en: "$1 message", pt: "$1 mensagem" },
  "(\\d+) mensajes": { en: "$1 messages", pt: "$1 mensagens" },
  "(\\d+) sin leer": { en: "$1 unread", pt: "$1 não lidas" },
  "(\\d+) abierto": { en: "$1 open", pt: "$1 aberto" },
  "(\\d+) abiertos": { en: "$1 open", pt: "$1 abertos" },
  "(\\d+) proyecto": { en: "$1 project", pt: "$1 projeto" },
  "(\\d+) proyectos": { en: "$1 projects", pt: "$1 projetos" },
  "novedades \\((\\d+)\\)": { en: "updates ($1)", pt: "novidades ($1)" },
  "Nivel (\\d+)": { en: "Level $1", pt: "Nível $1" },
  "🔥 (\\d+) días": { en: "🔥 $1 days", pt: "🔥 $1 dias" },
  "hace (\\d+) (min|h|días?)": { en: "$1 $2 ago", pt: "há $1 $2" },
  "(\\d+) apartados": { en: "$1 sections", pt: "$1 seções" },
  "(\\d+) scripts": { en: "$1 scripts", pt: "$1 scripts" },
  "Antes (\\d[\\d.,]* €)": { en: "Was $1", pt: "Antes $1" },
  "-(\\d+) ?% de lanzamiento": { en: "-$1% launch offer", pt: "-$1% de lançamento" },

  // ── chat ──
  "¡Hola, (.+)! 👋": { en: "Hi, $1! 👋", pt: "Olá, $1! 👋" },
  "¡Hola! 👋": { en: "Hi! 👋", pt: "Olá! 👋" },
  "Abre un ticket para contarme qué necesitas\\. Puedes tener varios a la vez, uno por tema\\. Te respondo en (.+)\\.": {
    en: "Open a ticket to tell me what you need. You can have several at once, one per topic. I reply in $1.",
    pt: "Abra um ticket para me contar do que precisa. Você pode ter vários ao mesmo tempo, um por assunto. Respondo em $1.",
  },
  "Cuéntame qué necesitas\\. Te respondo en (.+)\\.": { en: "Tell me what you need. I reply in $1.", pt: "Conte do que você precisa. Respondo em $1." },
  "(.+) suele responder en (.+)": { en: "$1 usually replies in $2", pt: "$1 costuma responder em $2" },
  "(\\S+) abierto": { en: "$1 open", pt: "$1 aberto" },
  "(\\S+) cerrado": { en: "$1 closed", pt: "$1 fechado" },
  "Ticket (\\S+) abierto(.*)": { en: "Ticket $1 opened$2", pt: "Ticket $1 aberto$2" },
  "Ticket (\\S+) cerrado por (.+)": { en: "Ticket $1 closed by $2", pt: "Ticket $1 fechado por $2" },
  "Máximo (\\d+) caracteres": { en: "Maximum $1 characters", pt: "Máximo de $1 caracteres" },

  // ── tarjetas de proyectos ──
  "Entrega (.+)": { en: "Delivery $1", pt: "Entrega $1" },
  "Actualizado (.+)": { en: "Updated $1", pt: "Atualizado $1" },
  "Entró con (.+)": { en: "Signed in with $1", pt: "Entrou com $1" },
  "id de (.+)": { en: "$1 id", pt: "id do $1" },
  "Transcripción del ticket (\\S+) enviada por mensaje privado de Discord": {
    en: "Transcript of ticket $1 sent by Discord direct message",
    pt: "Transcrição do ticket $1 enviada por mensagem privada do Discord",
  },
  "No se pudo enviar la transcripción del ticket (\\S+) por MD \\(¿tienes los mensajes privados cerrados\\?\\)": {
    en: "Couldn't send the transcript of ticket $1 by DM (are your direct messages closed?)",
    pt: "Não foi possível enviar a transcrição do ticket $1 por DM (suas mensagens privadas estão fechadas?)",
  },

  // ── cuenta y login ──
  "Conectado con (.+)": { en: "Connected with $1", pt: "Conectado com $1" },
  "El inicio de sesión con (\\w+) aún no está configurado\\.": {
    en: "Sign-in with $1 isn't set up yet.",
    pt: "O login com $1 ainda não está configurado.",
  },
  "No se pudo iniciar sesión con (\\w+)\\. Inténtalo de nuevo\\.": {
    en: "Couldn't sign in with $1. Please try again.",
    pt: "Não foi possível entrar com $1. Tente de novo.",
  },

  // ── «ahora mismo», pie y proyectos ──
  "termino en (.+)": { en: "I finish in $1", pt: "termino em $1" },
  "\\(en (.+)\\)": { en: "(in $1)", pt: "(em $1)" },
  "tu hora: (\\d\\d?:\\d\\d)": { en: "your time: $1", pt: "seu horário: $1" },
  "escuchando en (.+)": { en: "listening on $1", pt: "ouvindo no $1" },
  "Discord no conectado: (.+)": { en: "Discord not connected: $1", pt: "Discord não conectado: $1" },
  "(\\d+) h (por delante|por detrás) de ti": { en: "$1 h $2 you", pt: "$1 h $2 você" },
  "· en (\\d+) días": { en: "· in $1 days", pt: "· em $1 dias" },
  "(.+) • hoy a las (\\d\\d?:\\d\\d)": { en: "$1 • today at $2", pt: "$1 • hoje às $2" },

  "el (lunes|martes|miércoles|jueves|viernes|sábado|domingo)": { en: "on $1", pt: "em $1" },
  "(.+) en vídeo": { en: "$1 on video", pt: "$1 em vídeo" },
  "Reproducir: (.+)": { en: "Play: $1", pt: "Reproduzir: $1" },
  "Tú: (.+)": { en: "You: $1", pt: "Você: $1" },
  "(\\d+) / 500 XP para el siguiente nivel": { en: "$1 / 500 XP to the next level", pt: "$1 / 500 XP para o próximo nível" },
  "(\\d+) (coincidencia|coincidencias) en (\\d+) (apartado|apartados)": { en: "$1 $2 in $3 $4", pt: "$1 $2 em $3 $4" },

  // ── documentación (buscador) ──
  "(Primeras 8|\\d+) (sección|secciones) con «(.*)»": { en: "$1 $2 matching «$3»", pt: "$1 $2 com «$3»" },
  "Nada con «(.*)» en la documentación": { en: "Nothing for «$1» in the documentation", pt: "Nada com «$1» na documentação" },

  // ── demo de app (reservas) ──
  "Estado de (.+)": { en: "Status of $1", pt: "Status de $1" },
  "Borrar reserva de (.+)": { en: "Delete $1's booking", pt: "Apagar reserva de $1" },
  "borró la reserva de (.+)": { en: "deleted $1's booking", pt: "apagou a reserva de $1" },
  "Reserva de (.+) (confirmada|pendiente|cancelada)": { en: "$1's booking $2", pt: "Reserva de $1 $2" },
  "(Confirmada|Pendiente|Cancelada) por (.+)": { en: "$1 by $2", pt: "$1 por $2" },
  "(.+) → (confirmada|pendiente|cancelada)": { en: "$1 → $2", pt: "$1 → $2" },
  "Creada por (.+)": { en: "Created by $1", pt: "Criada por $1" },
  "creó una reserva para (.+)": { en: "created a booking for $1", pt: "criou uma reserva para $1" },
  "Reserva creada para (.+)": { en: "Booking created for $1", pt: "Reserva criada para $1" },
  "entró una reserva online de (.+)": { en: "an online booking came in from $1", pt: "entrou uma reserva online de $1" },

  // ── demo de web (clínica) ──
  "Has cancelado tu cita de (.+)": { en: "You've cancelled your $1 appointment", pt: "Você cancelou seu horário de $1" },
  "Cita solicitada: (.+), (.+) a las (\\d\\d?:\\d\\d)": { en: "Appointment requested: $1, $2 at $3", pt: "Horário solicitado: $1, $2 às $3" },
  "¡Confirmada! Te esperamos el (.+) a las (\\d\\d?:\\d\\d)": { en: "Confirmed! We'll see you on $1 at $2", pt: "Confirmado! Esperamos você em $1 às $2" },
  "Recordatorio: (revisión y limpieza|blanqueamiento|ortodoncia invisible|implantes) (.+) a las (\\d\\d?:\\d\\d)": {
    en: "Reminder: $1 $2 at $3",
    pt: "Lembrete: $1 $2 às $3",
  },

  // ── demos de FiveM y mantenimiento ──
  "🅿 (.+) guardado en el garaje": { en: "🅿 $1 parked in the garage", pt: "🅿 $1 guardado na garagem" },
  "updates: ✓ (.+) actualizado y probado": { en: "updates: ✓ $1 updated and tested", pt: "updates: ✓ $1 atualizado e testado" },

  // ── demos de Discord ──
  "No conozco el comando (\\S+)\\. Prueba /ayuda": { en: "I don't know the command $1. Try /ayuda", pt: "Não conheço o comando $1. Tente /ayuda" },
  "ha sido baneado · flood \\((\\d+) mensajes en 1 s\\)": { en: "has been banned · flood ($1 messages in 1 s)", pt: "foi banido · flood ($1 mensagens em 1 s)" },
  "Tu mensaje se ha borrado: (.+)\\. Al tercer aviso se te silenciará\\.": {
    en: "Your message was deleted: $1. On the third warning you'll be muted.",
    pt: "Sua mensagem foi apagada: $1. No terceiro aviso você será silenciado.",
  },
  "· (.+) \\(opcional, Enter para usar el ejemplo\\)": { en: "· $1 (optional, Enter to use the example)", pt: "· $1 (opcional, Enter para usar o exemplo)" },
  "⏰ ¡Hecho! Te recordaré «(.+)» dentro de 10 segundos\\.": { en: "⏰ Done! I'll remind you «$1» in 10 seconds.", pt: "⏰ Feito! Vou te lembrar «$1» daqui a 10 segundos." },
  "(.+) no podrá escribir durante 10 minutos\\.": { en: "$1 won't be able to write for 10 minutes.", pt: "$1 não poderá escrever por 10 minutos." },
  "⭐ ¡Nivel (\\d+)!": { en: "⭐ Level $1!", pt: "⭐ Nível $1!" },
  "😮‍💨 Estás cansado\\. Podrás trabajar otra vez en (\\d+) s\\.": { en: "😮‍💨 You're tired. You can work again in $1 s.", pt: "😮‍💨 Você está cansado. Poderá trabalhar de novo em $1 s." },
  "Has trabajado de (.+) y has ganado 🪙 (\\d+)\\.": { en: "You worked as a $1 and earned 🪙 $2.", pt: "Você trabalhou de $1 e ganhou 🪙 $2." },
  "Trabajo de (.+)": { en: "$1 job", pt: "Trabalho de $1" },
  "Tu saldo: 🪙 (.+)": { en: "Your balance: 🪙 $1", pt: "Seu saldo: 🪙 $1" },
  "Este canal se eliminará en (\\d+) segundos?\\.": { en: "This channel will be deleted in $1 s.", pt: "Este canal será apagado em $1 s." },
  "¡Bienvenido a #(.+)!": { en: "Welcome to #$1!", pt: "Bem-vindo a #$1!" },
  "Rol añadido: (.+)": { en: "Role added: $1", pt: "Cargo adicionado: $1" },

  // ── contacto ──
  "No se pudo enviar\\. Escríbeme directamente a (.+)\\.": {
    en: "Couldn't send it. Email me directly at $1.",
    pt: "Não foi possível enviar. Me escreva diretamente em $1.",
  },
};
