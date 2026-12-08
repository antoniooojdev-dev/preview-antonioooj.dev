// Bots de Discord: página del servicio (src/pages/servicios/discord/index.astro). El bot es
// siempre AJ Bot, adaptado a cada servidor (nombre, foto, colores y módulos).
import type { Trad } from "../dict";

const igual = (s: string): Trad => ({ en: s, pt: s });

export const discord: Record<string, Trad> = {
  // ── portada ──
  "Tu comunidad, en": { en: "Your community, on", pt: "Sua comunidade, no" },
  "piloto automático": { en: "autopilot", pt: "piloto automático" },
  "Mi propio bot de Discord, adaptado a tu servidor: con tu nombre, tu foto y tus colores, y solo con los módulos que necesites.": {
    en: "My own Discord bot, tailored to your server: with your name, your picture and your colours, and only the modules you need.",
    pt: "Meu próprio bot de Discord, adaptado ao seu servidor: com seu nome, sua foto e suas cores, e só com os módulos de que você precisa.",
  },
  "Quiero el bot": { en: "I want the bot", pt: "Quero o bot" },
  "Probarlo ahora": { en: "Try it now", pt: "Testar agora" },
  "AJ Bot": igual("AJ Bot"),
  Lucía: igual("Lucía"),
  Pablo: igual("Pablo"),
  "se ha unido al servidor": { en: "joined the server", pt: "entrou no servidor" },
  "¡Bienvenida, Lucía! 👋": { en: "Welcome, Lucía! 👋", pt: "Bem-vinda, Lucía! 👋" },
  "Lee las normas y verifícate para entrar.": { en: "Read the rules and verify to get in.", pt: "Leia as regras e verifique-se para entrar." },
  "entra aquí → discord.gg/nitro-gratis": { en: "join here → discord.gg/free-nitro", pt: "entra aqui → discord.gg/nitro-gratis" },
  "Mensaje borrado": { en: "Message deleted", pt: "Mensagem apagada" },
  "Invitaciones a otros servidores no permitidas.": { en: "Invites to other servers are not allowed.", pt: "Convites para outros servidores não são permitidos." },
  "¡Marta sube al nivel 12! 🎉": { en: "Marta reached level 12! 🎉", pt: "Marta subiu para o nível 12! 🎉" },
  "Nuevo rol: Veterana": { en: "New role: Veteran", pt: "Novo cargo: Veterana" },
  "Un miembro del equipo te atenderá enseguida.": { en: "A team member will be with you shortly.", pt: "Um membro da equipe vai te atender em seguida." },
  Reclamar: { en: "Claim", pt: "Assumir" },

  // ── módulos ──
  Verificación: { en: "Verification", pt: "Verificação" },
  Bienvenidas: { en: "Welcomes", pt: "Boas-vindas" },
  Idiomas: { en: "Languages", pt: "Idiomas" },
  Advertencias: { en: "Warnings", pt: "Advertências" },
  "Limpieza de mensajes": { en: "Message cleanup", pt: "Limpeza de mensagens" },
  Registros: { en: "Logs", pt: "Registros" },
  Niveles: { en: "Levels", pt: "Níveis" },
  Sorteos: { en: "Giveaways", pt: "Sorteios" },
  Encuestas: { en: "Polls", pt: "Enquetes" },
  "Roles por menú": { en: "Roles by menu", pt: "Cargos por menu" },
  "Salas de voz temporales": { en: "Temporary voice rooms", pt: "Salas de voz temporárias" },
  Anuncios: { en: "Announcements", pt: "Anúncios" },
  "Mensajes programados": { en: "Scheduled messages", pt: "Mensagens agendadas" },
  Recordatorios: { en: "Reminders", pt: "Lembretes" },
  "Avisos de redes": { en: "Social alerts", pt: "Avisos de redes" },
  Contadores: { en: "Counters", pt: "Contadores" },
  "Tareas y roadmap": { en: "Tasks and roadmap", pt: "Tarefas e roadmap" },
  "Proyectos y novedades": { en: "Projects and updates", pt: "Projetos e novidades" },
  "Soporte y acceso": { en: "Support and access", pt: "Suporte e acesso" },
  Moderación: { en: "Moderation", pt: "Moderação" },
  Comunidad: { en: "Community", pt: "Comunidade" },
  Automatización: { en: "Automation", pt: "Automação" },
  Categorías: { en: "Categories", pt: "Categorias" },
  "⚡ automático": { en: "⚡ automatic", pt: "⚡ automático" },
  "Menú con tipos, formulario y canal privado con el equipo. Se reclaman, se cierran con motivo y dejan su transcripción.": {
    en: "Menu with types, a form and a private channel with the team. They get claimed, closed with a reason and leave their transcript.",
    pt: "Menu com tipos, formulário e canal privado com a equipe. São assumidos, fechados com motivo e deixam sua transcrição.",
  },
  "En dos pasos: aceptar las normas y verificarse. Hasta entonces, nadie ve el resto del servidor.": {
    en: "In two steps: accept the rules and verify. Until then, nobody sees the rest of the server.",
    pt: "Em dois passos: aceitar as regras e se verificar. Até lá, ninguém vê o resto do servidor.",
  },
  "Mensaje con tu marca, rol automático y aviso si la cuenta es muy nueva (posible multicuenta o raid).": {
    en: "A message with your branding, an automatic role and an alert if the account is very new (possible alt account or raid).",
    pt: "Mensagem com a sua marca, cargo automático e aviso se a conta for muito nova (possível multiconta ou raid).",
  },
  "Cada idioma con su rol y sus canales: cada miembro elige uno o varios.": {
    en: "Each language with its own role and channels: every member picks one or more.",
    pt: "Cada idioma com seu cargo e seus canais: cada membro escolhe um ou vários.",
  },
  "Palabras prohibidas aunque las disfracen (p4l4br0t4), invitaciones, spam de menciones y flood con aislamiento automático.": {
    en: "Banned words even when disguised (b4dw0rd), invites, mention spam and flooding, with automatic timeouts.",
    pt: "Palavras proibidas mesmo disfarçadas (p4l4vr40), convites, spam de menções e flood com isolamento automático.",
  },
  "Historial por miembro y sanción escalonada: aislamiento a las 3 y expulsión a las 5.": {
    en: "History per member and escalating penalties: timeout at 3 and kick at 5.",
    pt: "Histórico por membro e punição progressiva: isolamento aos 3 e expulsão aos 5.",
  },
  "Borrado masivo de mensajes, también solo los de un usuario.": {
    en: "Bulk message deletion, also just one user's messages.",
    pt: "Apagar mensagens em massa, também só as de um usuário.",
  },
  "Entradas y salidas, mensajes borrados, tickets, sanciones y automod, cada cosa en su canal.": {
    en: "Joins and leaves, deleted messages, tickets, penalties and automod, each in its own channel.",
    pt: "Entradas e saídas, mensagens apagadas, tickets, punições e automod, cada coisa em seu canal.",
  },
  "Experiencia por participar, subida de nivel anunciada, roles de recompensa y ranking del servidor.": {
    en: "XP for taking part, announced level-ups, reward roles and a server leaderboard.",
    pt: "Experiência por participar, subida de nível anunciada, cargos de recompensa e ranking do servidor.",
  },
  "Con botón para participar y ganadores elegidos con aleatoriedad criptográfica.": {
    en: "With a button to enter and winners picked with cryptographic randomness.",
    pt: "Com botão para participar e ganhadores escolhidos com aleatoriedade criptográfica.",
  },
  "Hasta 10 opciones con botones y barras de resultados en vivo.": {
    en: "Up to 10 options with buttons and live result bars.",
    pt: "Até 10 opções com botões e barras de resultados ao vivo.",
  },
  "Cada miembro elige sus avisos e intereses en menús desplegables.": {
    en: "Each member picks their alerts and interests from drop-down menus.",
    pt: "Cada membro escolhe seus avisos e interesses em menus suspensos.",
  },
  "Entras en «Crear sala» y tienes tu propio canal; se borra solo al quedarse vacío.": {
    en: "Join «Create room» and you get your own channel; it deletes itself once empty.",
    pt: "Você entra em «Criar sala» e tem seu próprio canal; ele se apaga sozinho quando fica vazio.",
  },
  "Un formulario que publica el anuncio con tu marca, con mención opcional y publicación a seguidores.": {
    en: "A form that posts the announcement with your branding, an optional mention and publishing to followers.",
    pt: "Um formulário que publica o anúncio com a sua marca, com menção opcional e publicação para seguidores.",
  },
  "A una hora y en unos días concretos, con la zona horaria de tu servidor.": {
    en: "At a set time and on set days, in your server's time zone.",
    pt: "Em um horário e dias definidos, com o fuso horário do seu servidor.",
  },
  "Por mensaje privado y con duraciones sencillas: 10m, 2h30m, 3d…": {
    en: "By direct message and with simple durations: 10m, 2h30m, 3d…",
    pt: "Por mensagem privada e com durações simples: 10m, 2h30m, 3d…",
  },
  "Vídeos de YouTube, directos de Twitch, GitHub, Instagram o TikTok, al momento en tu canal.": {
    en: "YouTube videos, Twitch streams, GitHub, Instagram or TikTok, instantly in your channel.",
    pt: "Vídeos do YouTube, lives da Twitch, GitHub, Instagram ou TikTok, na hora no seu canal.",
  },
  "Canales que enseñan cuántos miembros tiene el servidor y se actualizan solos.": {
    en: "Channels that show how many members the server has and update themselves.",
    pt: "Canais que mostram quantos membros o servidor tem e se atualizam sozinhos.",
  },
  "Cada tarea es un post del foro con su ficha y su estado: pendiente, en progreso o completada.": {
    en: "Each task is a forum post with its card and status: pending, in progress or done.",
    pt: "Cada tarefa é um post do fórum com sua ficha e seu status: pendente, em andamento ou concluída.",
  },
  "Ficha de cada proyecto con su historial de cambios, publicada en español y en inglés.": {
    en: "A card for each project with its changelog, published in Spanish and English.",
    pt: "Ficha de cada projeto com seu histórico de mudanças, publicada em espanhol e em inglês.",
  },

  // ── un bot, tu servidor ──
  "El mismo bot,": { en: "The same bot,", pt: "O mesmo bot," },
  "con tu cara": { en: "with your face", pt: "com a sua cara" },
  "AJ Bot funciona en varios servidores a la vez, y en cada uno es distinto: lleva su apodo, su foto, sus colores y el banner de sus paneles. Tus tipos de ticket, tus roles y tus comandos solo existen en tu servidor.": {
    en: "AJ Bot runs on several servers at once, and it's different on each one: its own nickname, picture, colours and panel banner. Your ticket types, your roles and your commands only exist on your server.",
    pt: "O AJ Bot funciona em vários servidores ao mesmo tempo, e em cada um é diferente: tem seu apelido, sua foto, suas cores e o banner dos seus painéis. Seus tipos de ticket, seus cargos e seus comandos só existem no seu servidor.",
  },
  "Apodo y foto del bot solo en tu servidor": { en: "Bot nickname and picture just for your server", pt: "Apelido e foto do bot só no seu servidor" },
  "Colores, banner y estilo de los botones": { en: "Colours, banner and button style", pt: "Cores, banner e estilo dos botões" },
  "Tipos de ticket y quién atiende cada uno": { en: "Ticket types and who handles each one", pt: "Tipos de ticket e quem atende cada um" },
  "Solo los comandos y módulos que elijas": { en: "Only the commands and modules you choose", pt: "Só os comandos e módulos que você escolher" },
  "nombre del bot": { en: "bot name", pt: "nome do bot" },
  "Nombre del bot": { en: "Bot name", pt: "Nome do bot" },
  color: { en: "colour", pt: "cor" },
  Color: { en: "Colour", pt: "Cor" },
  "Tu servidor": { en: "Your server", pt: "Seu servidor" },
  "Elige el tipo de ticket y el equipo te atenderá en un canal privado.": {
    en: "Choose the ticket type and the team will help you in a private channel.",
    pt: "Escolha o tipo de ticket e a equipe vai te atender em um canal privado.",
  },
  "🎫 Soporte general": { en: "🎫 General support", pt: "🎫 Suporte geral" },
  "⚖️ Reclamaciones": { en: "⚖️ Complaints", pt: "⚖️ Reclamações" },
  "💎 Donaciones": { en: "💎 Donations", pt: "💎 Doações" },
  "vista previa · cambia el nombre y el color": { en: "preview · change the name and colour", pt: "prévia · mude o nome e a cor" },

  // ── módulos (cabecera) ──
  "Activa solo": { en: "Turn on only", pt: "Ative só" },
  "lo que necesitas": { en: "what you need", pt: "o que você precisa" },
  "Todos ya existen y funcionan en producción. Elige uno y míralo funcionando en un servidor de verdad.": {
    en: "They all already exist and run in production. Pick one and watch it working on a real server.",
    pt: "Todos já existem e funcionam em produção. Escolha um e veja funcionando em um servidor de verdade.",
  },
  // pantalla con el clip de cada módulo
  "en bucle": { en: "looping", pt: "em loop" },
  "en grabación": { en: "recording", pt: "gravando" },
  "Clip en grabación": { en: "Clip being recorded", pt: "Clipe em gravação" },
  "Muy pronto podrás verlo funcionando aquí.": { en: "Very soon you'll be able to watch it working here.", pt: "Muito em breve você poderá vê-lo funcionando aqui." },
  "Vídeo del módulo": { en: "Module video", pt: "Vídeo do módulo" },
  "▶ vídeo": { en: "▶ video", pt: "▶ vídeo" },
  pronto: { en: "soon", pt: "em breve" },

  // ── demos ──
  "No te lo cuento:": { en: "I won't tell you:", pt: "Não vou te contar:" },
  úsalo: { en: "use it", pt: "use" },
  "Demos a pantalla completa que funcionan como el bot de verdad. Nada se guarda ni se envía.": {
    en: "Full-screen demos that work like the real bot. Nothing is saved or sent.",
    pt: "Demos em tela cheia que funcionam como o bot de verdade. Nada é salvo nem enviado.",
  },

  // ── en producción ──
  "No es una demo:": { en: "It's not a demo:", pt: "Não é uma demo:" },
  "ya trabaja": { en: "it's already working", pt: "já está trabalhando" },
  "AJ Bot lleva mi propio servidor de Discord y los de mis clientes. Está alojado 24/7 en la nube y cada mejora llega a todos los servidores a la vez.": {
    en: "AJ Bot runs my own Discord server and my clients' servers. It's hosted 24/7 in the cloud and every improvement reaches all servers at once.",
    pt: "O AJ Bot cuida do meu próprio servidor de Discord e dos meus clientes. Está hospedado 24/7 na nuvem e cada melhoria chega a todos os servidores ao mesmo tempo.",
  },
  "Monta el servidor entero.": { en: "Builds the whole server.", pt: "Monta o servidor inteiro." },
  "Canales, roles, permisos, paneles y emojis con un solo comando.": {
    en: "Channels, roles, permissions, panels and emojis with a single command.",
    pt: "Canais, cargos, permissões, painéis e emojis com um único comando.",
  },
  "Roadmap en el foro.": { en: "Roadmap in the forum.", pt: "Roadmap no fórum." },
  "Cada tarea es un post con su estado y botones para el equipo.": {
    en: "Each task is a post with its status and buttons for the team.",
    pt: "Cada tarefa é um post com seu status e botões para a equipe.",
  },
  "Novedades en dos idiomas.": { en: "Updates in two languages.", pt: "Novidades em dois idiomas." },
  "Cada proyecto y cada script de la web, publicados en español y en inglés.": {
    en: "Every project and every script on the website, published in Spanish and English.",
    pt: "Cada projeto e cada script do site, publicados em espanhol e em inglês.",
  },
  "No olvida nada.": { en: "It forgets nothing.", pt: "Não esquece nada." },
  "Sorteos, encuestas y recordatorios siguen aunque el bot se reinicie.": {
    en: "Giveaways, polls and reminders keep going even if the bot restarts.",
    pt: "Sorteios, enquetes e lembretes continuam mesmo se o bot reiniciar.",
  },
  "Ver el proyecto": { en: "See the project", pt: "Ver o projeto" },
  "src /": igual("src /"),
  "discord.js v14": igual("discord.js v14"),
  eventos: { en: "events", pt: "eventos" },
  hosting: { en: "hosting", pt: "hospedagem" },

  // ── configurador ──
  "Marca lo que quieres": { en: "Tick what you want", pt: "Marque o que você quer" },
  "y me lo mandas": { en: "and send it to me", pt: "e me mande" },
  "Tu selección se escribe sola en el formulario de contacto.": {
    en: "Your selection is filled into the contact form automatically.",
    pt: "Sua seleção é escrita sozinha no formulário de contato.",
  },
  "Necesito algo que no está en la lista": { en: "I need something that isn't on the list", pt: "Preciso de algo que não está na lista" },
  "tu bot": { en: "your bot", pt: "seu bot" },
  "Marca los módulos que quieres en tu servidor.": { en: "Tick the modules you want on your server.", pt: "Marque os módulos que você quer no seu servidor." },
  "Lo que falte, lo programo y lo activo solo en tu servidor.": {
    en: "Whatever is missing, I'll build it and switch it on just for your server.",
    pt: "O que faltar, eu programo e ativo só no seu servidor.",
  },
  "Módulos que quiero en el bot:": { en: "Modules I want in the bot:", pt: "Módulos que quero no bot:" },
  "Además necesito algo que no está en la lista:": { en: "I also need something that isn't on the list:", pt: "Também preciso de algo que não está na lista:" },

  // ── cómo funciona ──
  "Eliges los módulos": { en: "You choose the modules", pt: "Você escolhe os módulos" },
  "Me cuentas qué necesita tu comunidad y elegimos qué se activa.": {
    en: "You tell me what your community needs and we choose what gets switched on.",
    pt: "Você me conta o que sua comunidade precisa e escolhemos o que será ativado.",
  },
  "Lo invitas": { en: "You invite it", pt: "Você convida" },
  "Te paso el enlace de invitación y lo añades a tu servidor con un clic.": {
    en: "I send you the invite link and you add it to your server in one click.",
    pt: "Te passo o link de convite e você adiciona ao seu servidor com um clique.",
  },
  "Lo dejo a tu estilo": { en: "I make it yours", pt: "Deixo do seu jeito" },
  "Nombre, foto, colores, paneles, canales, roles y quién atiende cada ticket.": {
    en: "Name, picture, colours, panels, channels, roles and who handles each ticket.",
    pt: "Nome, foto, cores, painéis, canais, cargos e quem atende cada ticket.",
  },
  "Sigue mejorando": { en: "It keeps improving", pt: "Continua melhorando" },
  "Ajustamos textos y permisos con el uso real, y las mejoras del bot te llegan solas.": {
    en: "We fine-tune texts and permissions with real use, and the bot's improvements reach you automatically.",
    pt: "Ajustamos textos e permissões com o uso real, e as melhorias do bot chegam sozinhas.",
  },

  // ── preguntas ──
  "Lo que": { en: "What people", pt: "O que" },
  "me suelen preguntar": { en: "usually ask me", pt: "costumam me perguntar" },
  "¿El bot es mío o compartido?": { en: "Is the bot mine or shared?", pt: "O bot é meu ou compartilhado?" },
  "El bot es siempre el mío, AJ Bot. En tu servidor lleva tu nombre, tu foto y tus colores, y solo tiene activados los módulos que elijas: para tus miembros, es el bot de tu servidor.": {
    en: "The bot is always mine, AJ Bot. On your server it carries your name, your picture and your colours, and only has the modules you choose switched on: for your members, it's your server's bot.",
    pt: "O bot é sempre o meu, AJ Bot. No seu servidor ele leva seu nome, sua foto e suas cores, e só tem ativados os módulos que você escolher: para os seus membros, é o bot do seu servidor.",
  },
  "¿Tengo que alojarlo yo?": { en: "Do I have to host it?", pt: "Eu preciso hospedar?" },
  "No. Funciona 24/7 en mi servidor en la nube: no tienes que instalar nada ni mantener ningún programa encendido.": {
    en: "No. It runs 24/7 on my cloud server: you don't have to install anything or keep any program running.",
    pt: "Não. Funciona 24/7 no meu servidor na nuvem: você não precisa instalar nada nem manter nenhum programa ligado.",
  },
  "¿Cómo lo añado a mi servidor?": { en: "How do I add it to my server?", pt: "Como adiciono ao meu servidor?" },
  "Te paso un enlace de invitación, lo añades con los permisos necesarios y yo me encargo de configurar paneles, canales y roles.": {
    en: "I send you an invite link, you add it with the permissions it needs and I take care of setting up panels, channels and roles.",
    pt: "Te passo um link de convite, você adiciona com as permissões necessárias e eu cuido de configurar painéis, canais e cargos.",
  },
  "¿Puedo cambiar los textos o los colores?": { en: "Can I change the texts or colours?", pt: "Posso mudar os textos ou as cores?" },
  "Sí. Me dices qué quieres cambiar y lo actualizo en tu servidor sin tocar nada más.": {
    en: "Yes. Tell me what you want to change and I'll update it on your server without touching anything else.",
    pt: "Sim. Você me diz o que quer mudar e eu atualizo no seu servidor sem mexer em mais nada.",
  },
  "¿Puedo añadir o quitar módulos más adelante?": { en: "Can I add or remove modules later?", pt: "Posso adicionar ou tirar módulos depois?" },
  "Sí, cuando quieras. Cada módulo se activa o se desactiva solo en tu servidor.": {
    en: "Yes, whenever you like. Each module is switched on or off just for your server.",
    pt: "Sim, quando quiser. Cada módulo é ativado ou desativado só no seu servidor.",
  },
  "¿Y si necesito algo que el bot no tiene?": { en: "What if I need something the bot doesn't have?", pt: "E se eu precisar de algo que o bot não tem?" },
  "Lo programo y lo activo solo para tu servidor. Si encaja, después puede convertirse en un módulo más.": {
    en: "I build it and switch it on just for your server. If it fits, it can later become another module.",
    pt: "Eu programo e ativo só para o seu servidor. Se fizer sentido, depois pode virar mais um módulo.",
  },
  "Sí: estado del servidor, whitelist, registros o lo que necesites, conectado con tus scripts.": {
    en: "Yes: server status, whitelist, logs or whatever you need, connected to your scripts.",
    pt: "Sim: status do servidor, whitelist, registros ou o que você precisar, conectado aos seus scripts.",
  },
  "¿Me das el código del bot?": { en: "Do you give me the bot's code?", pt: "Você me passa o código do bot?" },
  "No: el bot es mío y lo mantengo yo. A cambio no tienes que ocuparte de nada y recibes cada mejora sin hacer nada.": {
    en: "No: the bot is mine and I maintain it. In return you don't have to deal with anything and you get every improvement without lifting a finger.",
    pt: "Não: o bot é meu e eu faço a manutenção. Em troca você não precisa se preocupar com nada e recebe cada melhoria sem fazer nada.",
  },

  // ── cta ──
  "¿Le ponemos AJ Bot a tu servidor?": { en: "Shall we add AJ Bot to your server?", pt: "Vamos colocar o AJ Bot no seu servidor?" },
  "tu nombre · tus colores · tus módulos": { en: "your name · your colours · your modules", pt: "seu nome · suas cores · seus módulos" },
  "Cuéntame tu servidor": { en: "Tell me about your server", pt: "Me conta do seu servidor" },
  "Un precio claro,": { en: "A clear price,", pt: "Um preço claro," },
  "El bot, el alojamiento 24/7 y la configuración en tu servidor, todo incluido.": { en: "The bot, 24/7 hosting and the setup on your server, all included.", pt: "O bot, a hospedagem 24/7 e a configuração no seu servidor, tudo incluído." },
  "primer mes": { en: "first month", pt: "primeiro mês" },
  "Hasta 5 comandos a elegir": { en: "Up to 5 commands of your choice", pt: "Até 5 comandos à sua escolha" },
  "Tu nombre, tu foto y tus colores": { en: "Your name, your picture and your colours", pt: "Seu nome, sua foto e suas cores" },
  "Paneles, canales y roles configurados": { en: "Panels, channels and roles set up", pt: "Painéis, canais e cargos configurados" },
  "Alojado 24/7 desde el primer día": { en: "Hosted 24/7 from day one", pt: "Hospedado 24/7 desde o primeiro dia" },
  "desde el segundo mes": { en: "from the second month", pt: "a partir do segundo mês" },
  "Alojamiento 24/7 en mi servidor": { en: "24/7 hosting on my server", pt: "Hospedagem 24/7 no meu servidor" },
  "Las mejoras del bot te llegan solas": { en: "Bot improvements reach you automatically", pt: "As melhorias do bot chegam sozinhas" },
  "Cambios de textos y colores": { en: "Text and colour changes", pt: "Mudanças de textos e cores" },
  "Soporte por ticket": { en: "Support via ticket", pt: "Suporte por ticket" },
  "¿Más de 5 comandos? Cada uno extra te lo presupuesto aparte.": { en: "More than 5 commands? I quote each extra one separately.", pt: "Mais de 5 comandos? Cada extra eu orço à parte." },
  "Entra en el plan: 25 € el primer mes y 10 €/mes después.": { en: "Fits the plan: €25 the first month and €10/month after that.", pt: "Cabe no plano: 25 € no primeiro mês e 10 €/mês depois." },
  "Pasas de los 5 incluidos: los extra te los presupuesto aparte.": { en: "You go over the 5 included: I quote the extras separately.", pt: "Você passa dos 5 incluídos: os extras eu orço à parte." },
  "¿Cuánto cuesta?": { en: "How much does it cost?", pt: "Quanto custa?" },
  "25 € el primer mes, que incluye la puesta en marcha con hasta 5 comandos a elegir, y después 10 € al mes de mantenimiento. Si quieres más de 5 comandos, cada extra te lo presupuesto aparte.": { en: "€25 the first month, which includes the setup with up to 5 commands of your choice, and then €10 a month for maintenance. If you want more than 5 commands, I quote each extra one separately.", pt: "25 € no primeiro mês, que inclui a configuração com até 5 comandos à sua escolha, e depois 10 € por mês de manutenção. Se quiser mais de 5 comandos, cada extra eu orço à parte." },
};
