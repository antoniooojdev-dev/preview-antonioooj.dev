// /login, /cuenta, /gracias y 404.
import type { Trad } from "../dict";

export const cuenta: Record<string, Trad> = {
  // ── /login ──
  "Inicia sesión": { en: "Sign in", pt: "Entrar", fr: "Se connecter" },
  "Continuar con Discord": { en: "Continue with Discord", pt: "Continuar com Discord", fr: "Continuer avec Discord" },
  "Continuar con Google": { en: "Continue with Google", pt: "Continuar com Google", fr: "Continuer avec Google" },
  "Continuar con GitHub": { en: "Continue with GitHub", pt: "Continuar com GitHub", fr: "Continuer avec GitHub" },
  "La sesión se queda guardada en este navegador durante 30 días.": {
    en: "Your session stays saved in this browser for 30 days.",
    pt: "A sessão fica salva neste navegador por 30 dias.",
    fr: "Votre session reste enregistrée dans ce navigateur pendant 30 jours.",
  },
  "Tus chats quedan ligados a la cuenta con la que entres.": {
    en: "Your chats are tied to the account you sign in with.",
    pt: "Seus chats ficam ligados à conta com que você entrar.",
    fr: "Vos chats sont liés au compte avec lequel vous vous connectez.",
  },
  "Solo vemos tu nombre y tu avatar: nada de tus mensajes ni servidores.": {
    en: "We only see your name and avatar: none of your messages or servers.",
    pt: "Só vemos seu nome e seu avatar: nada das suas mensagens nem servidores.",
    fr: "Nous ne voyons que votre nom et votre avatar : aucun de vos messages ni serveurs.",
  },
  "Entra con tu cuenta y hablamos de tu proyecto directamente, sin intermediarios.": {
    en: "Sign in and let's talk about your project directly, no middlemen.",
    pt: "Entre com sua conta e falamos do seu projeto diretamente, sem intermediários.",
    fr: "Connectez-vous et parlons directement de votre projet, sans intermédiaires.",
  },
  "Para contactar conmigo, entra con Discord, Google o GitHub.": {
    en: "To contact me, sign in with Discord, Google or GitHub.",
    pt: "Para falar comigo, entre com Discord, Google ou GitHub.",
    fr: "Pour me contacter, connectez-vous avec Discord, Google ou GitHub.",
  },
  "Panel de administración.": { en: "Admin panel.", pt: "Painel de administração.", fr: "Panel d'administration." },
  "Entra para ver tu cuenta y tus proyectos.": { en: "Sign in to see your account and projects.", pt: "Entre para ver sua conta e seus projetos.", fr: "Connectez-vous pour voir votre compte et vos projets." },
  "Entra con Discord, Google o GitHub.": { en: "Sign in with Discord, Google or GitHub.", pt: "Entre com Discord, Google ou GitHub.", fr: "Connectez-vous avec Discord, Google ou GitHub." },
  "Tu sesión ha caducado. Vuelve a entrar con Discord.": { en: "Your session has expired. Sign in again with Discord.", pt: "Sua sessão expirou. Entre de novo com o Discord.", fr: "Votre session a expiré. Reconnectez-vous avec Discord." },
  "El inicio de sesión no está disponible ahora mismo. Prueba en un rato.": {
    en: "Sign-in isn't available right now. Try again in a bit.",
    pt: "O login não está disponível agora. Tente daqui a pouco.",
    fr: "La connexion n'est pas disponible pour le moment. Réessayez dans un instant.",
  },
  "Por seguridad, vuelve a iniciar sesión con Discord para usar el panel": {
    en: "For security, sign in again with Discord to use the panel",
    pt: "Por segurança, entre de novo com o Discord para usar o painel",
    fr: "Par sécurité, reconnectez-vous avec Discord pour utiliser le panel",
  },

  // ── /cuenta ──
  "Tu cuenta, tus proyectos y tus chats.": { en: "Your account, your projects and your chats.", pt: "Sua conta, seus projetos e seus chats.", fr: "Votre compte, vos projets et vos chats." },
  "No se puede cargar tu cuenta ahora mismo. Prueba en un rato.": {
    en: "Your account can't be loaded right now. Try again in a bit.",
    pt: "Não foi possível carregar sua conta agora. Tente daqui a pouco.",
    fr: "Votre compte ne peut pas être chargé pour le moment. Réessayez dans un instant.",
  },
  "Abrir el chat": { en: "Open the chat", pt: "Abrir o chat", fr: "Ouvrir le chat" },
  "Panel de admin": { en: "Admin panel", pt: "Painel de admin", fr: "Panel d'administration" },
  proyectos: { en: "projects", pt: "projetos", fr: "projets" },
  "chats abiertos": { en: "open chats", pt: "chats abertos", fr: "chats ouverts" },
  "mensajes sin leer": { en: "unread messages", pt: "mensagens não lidas", fr: "messages non lus" },
  "Secciones de tu cuenta": { en: "Account sections", pt: "Seções da sua conta", fr: "Sections du compte" },
  "Tus proyectos": { en: "Your projects", pt: "Seus projetos", fr: "Vos projets" },
  "Cómo va cada uno y sus últimas novedades. En el chat también puedes escribir": {
    en: "How each one is going and its latest updates. In the chat you can also type",
    pt: "Como está cada um e suas últimas novidades. No chat você também pode digitar",
    fr: "L'avancement de chacun et ses dernières nouveautés. Dans le chat, vous pouvez aussi taper",
  },
  "Qué proyectos ver": { en: "Which projects to show", pt: "Quais projetos ver", fr: "Quels projets afficher" },
  "En marcha": { en: "In progress", pt: "Em andamento", fr: "En cours" },
  Entregados: { en: "Delivered", pt: "Entregues", fr: "Livrés" },
  "Todavía no tienes proyectos": { en: "You don't have any projects yet", pt: "Você ainda não tem projetos", fr: "Vous n'avez encore aucun projet" },
  "Cuando empecemos a trabajar en el tuyo aparecerá aquí con su estado y sus novedades.": {
    en: "Once we start working on yours, it'll show up here with its status and updates.",
    pt: "Quando começarmos a trabalhar no seu, ele aparecerá aqui com o status e as novidades.",
    fr: "Dès que nous commencerons à travailler sur le vôtre, il apparaîtra ici avec son statut et ses nouveautés.",
  },
  "Cuéntame tu idea": { en: "Tell me your idea", pt: "Conte sua ideia", fr: "Racontez-moi votre idée" },
  "Tus chats": { en: "Your chats", pt: "Seus chats", fr: "Vos chats" },
  "Cada conversación es un ticket. Pulsa uno para abrirlo.": { en: "Each conversation is a ticket. Click one to open it.", pt: "Cada conversa é um ticket. Clique em um para abri-lo.", fr: "Chaque conversation est un ticket. Cliquez sur l'un d'eux pour l'ouvrir." },
  "Qué chats ver": { en: "Which chats to show", pt: "Quais chats ver", fr: "Quels chats afficher" },
  "+ Nuevo chat": { en: "+ New chat", pt: "+ Novo chat", fr: "+ Nouveau chat" },
  "Aún no has abierto ningún chat": { en: "You haven't opened any chats yet", pt: "Você ainda não abriu nenhum chat", fr: "Vous n'avez encore ouvert aucun chat" },
  "Escríbeme por el chat y lo verás aquí, con su último mensaje.": {
    en: "Message me in the chat and you'll see it here, with its latest message.",
    pt: "Me escreva pelo chat e você o verá aqui, com a última mensagem.",
    fr: "Écrivez-moi dans le chat et vous le verrez ici, avec son dernier message.",
  },
  "Ningún proyecto con ese filtro": { en: "No projects match that filter", pt: "Nenhum projeto com esse filtro", fr: "Aucun projet ne correspond à ce filtre" },
  "Ningún chat con ese filtro": { en: "No chats match that filter", pt: "Nenhum chat com esse filtro", fr: "Aucun chat ne correspond à ce filtre" },
  "Prueba con «Todos» para verlos todos.": { en: "Try “All” to see them all.", pt: "Tente “Todos” para ver todos.", fr: "Essayez « Tous » pour tout voir." },
  Cerrado: { en: "Closed", pt: "Fechado", fr: "Fermés" },
  Abierto: { en: "Open", pt: "Aberto", fr: "Ouverts" },
  "Chats de tus clientes": { en: "Your clients' chats", pt: "Chats dos seus clientes", fr: "Les chats de vos clients" },
  "Todos los tickets abiertos por clientes. Pulsa uno para responder.": {
    en: "All tickets opened by clients. Click one to reply.",
    pt: "Todos os tickets abertos por clientes. Clique em um para responder.",
    fr: "Tous les tickets ouverts par les clients. Cliquez sur l'un d'eux pour répondre.",
  },

  // ── /gracias ──
  "¡Gracias! He recibido tu mensaje.": { en: "Thanks! I've received your message.", pt: "Obrigado! Recebi sua mensagem.", fr: "Merci ! J'ai bien reçu votre message." },
  "Lo reviso y te contesto en menos de 24 h. Si es urgente, escríbeme directamente a": {
    en: "I'll review it and reply in under 24 h. If it's urgent, email me directly at",
    pt: "Vou revisar e respondo em menos de 24 h. Se for urgente, me escreva diretamente em",
    fr: "Je l'examine et je réponds en moins de 24 h. Si c'est urgent, écrivez-moi directement à",
  },
  "← Volver al inicio": { en: "← Back to home", pt: "← Voltar ao início", fr: "← Retour à l'accueil" },
  Gracias: { en: "Thank you", pt: "Obrigado", fr: "Merci" },

  // ── 404 ──
  "Esta página no existe.": { en: "This page doesn't exist.", pt: "Esta página não existe.", fr: "Cette page n'existe pas." },
  "Puede que el enlace esté mal o que la página se haya movido.": {
    en: "The link may be wrong or the page may have moved.",
    pt: "Pode ser que o link esteja errado ou que a página tenha mudado de lugar.",
    fr: "Le lien est peut-être erroné ou la page a été déplacée.",
  },
  "Ir al inicio": { en: "Go to homepage", pt: "Ir para o início", fr: "Aller à l'accueil" },
  "Página no encontrada": { en: "Page not found", pt: "Página não encontrada", fr: "Page introuvable" },
  "Volver al inicio": { en: "Back to homepage", pt: "Voltar ao início", fr: "Retour à l'accueil" },
};
