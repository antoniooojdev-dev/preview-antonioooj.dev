// ─────────────────────────────────────────────────────────────
//  Traducciones de la web (español → inglés, portugués y francés).
//  La clave es el texto en español TAL CUAL se ve (los espacios y saltos de línea dan
//  igual: se comparan normalizados). src/scripts/i18n.ts busca cada texto de la página
//  en esta lista y lo cambia por el del idioma elegido.
//  Si cambias un texto en español en la web, cambia también su clave aquí o se quedará
//  sin traducir. Lo que no está aquí se ve en español.
//  Todo texto nuevo de la web lleva su traducción (en, pt y fr) en el mismo cambio. Para comprobar
//  que no falta nada: `npm run i18n` (compila y pasa tools/i18n-auditoria.mjs; debe dar 0).
//  Los textos que escriben los scripts con partes variables van en textos/patrones.ts.
// ─────────────────────────────────────────────────────────────

import { portada } from "./textos/portada";
import { servicios } from "./textos/servicios";
import { demos } from "./textos/demos";
import { proyectos } from "./textos/proyectos";
import { cuenta } from "./textos/cuenta";
import { chat } from "./textos/chat";
import { contacto } from "./textos/contacto";
import { legal } from "./textos/legal";
import { patrones } from "./textos/patrones";
import { fivem } from "./textos/fivem";
import { fichas } from "./textos/fichas";
import { interactivo } from "./textos/interactivo";
import { discord } from "./textos/discord";
import { mantenimiento } from "./textos/mantenimiento";
import { bot } from "./textos/bot";
import { cesta } from "./textos/cesta";

export const IDIOMAS = [
  { id: "es", nombre: "Español", corto: "ES", locale: "es-ES" },
  { id: "en", nombre: "English", corto: "EN", locale: "en-GB" },
  { id: "pt", nombre: "Português", corto: "PT", locale: "pt-BR" },
  { id: "fr", nombre: "Français", corto: "FR", locale: "fr-FR" },
] as const;

export type Idioma = (typeof IDIOMAS)[number]["id"];

export type Trad = { en: string; pt: string; fr: string };
/** Idiomas a los que se traduce (todos menos el español, que es el original). */
export type IdiomaTrad = Exclude<Idioma, "es">;
export const TRADUCCIONES: IdiomaTrad[] = ["en", "pt", "fr"];

const D: Record<string, Trad> = {
  // ── cabecera y pie ──
  "AntonioooJ — Desarrollador web full-stack": { en: "AntonioooJ — Full-stack web developer", pt: "AntonioooJ — Desenvolvedor web full-stack", fr: "AntonioooJ — Développeur web full-stack" },
  Servicios: { en: "Services", pt: "Serviços", fr: "Services" },
  Trabajos: { en: "Work", pt: "Trabalhos", fr: "Réalisations" },
  "Cómo trabajo": { en: "How I work", pt: "Como trabalho", fr: "Ma méthode" },
  Preguntas: { en: "FAQ", pt: "Perguntas", fr: "FAQ" },
  Contactar: { en: "Contact", pt: "Contato", fr: "Contact" },
  "Mi cuenta": { en: "My account", pt: "Minha conta", fr: "Mon compte" },
  "Abrir menú": { en: "Open menu", pt: "Abrir menu", fr: "Ouvrir le menu" },
  Idioma: { en: "Language", pt: "Idioma", fr: "Langue" },
  "Desarrollo webs y aplicaciones a medida con HTML, JavaScript y PHP. Código limpio, rápido y pensado para que tu proyecto crezca.": {
    en: "I build custom websites and web apps with HTML, JavaScript and PHP. Clean, fast code designed so your project can grow.",
    pt: "Desenvolvo sites e aplicações sob medida com HTML, JavaScript e PHP. Código limpo, rápido e pensado para o seu projeto crescer.",
    fr: "Je crée des sites et des applications web sur mesure avec HTML, JavaScript et PHP. Un code propre, rapide et pensé pour que votre projet puisse grandir.",
  },
  Contacto: { en: "Contact", pt: "Contato", fr: "Contact" },
  Redes: { en: "Social", pt: "Redes", fr: "Réseaux" },
  Legal: { en: "Legal", pt: "Legal", fr: "Mentions légales" },
  "Formulario de proyecto": { en: "Project form", pt: "Formulário de projeto", fr: "Formulaire de projet" },
  "España · Remoto": { en: "Spain · Remote", pt: "Espanha · Remoto", fr: "Espagne · À distance" },
  // pantalla de entrada (SiteLoader): «hago webs / apps / …»
  hago: { en: "I build", pt: "faço", fr: "je crée" },
  webs: { en: "websites", pt: "sites", fr: "des sites web" },
  "scripts FiveM": { en: "FiveM scripts", pt: "scripts FiveM", fr: "des scripts FiveM" },
  "bots de Discord": { en: "Discord bots", pt: "bots de Discord", fr: "des bots Discord" },
  "Aviso legal": { en: "Legal notice", pt: "Aviso legal", fr: "Mentions légales" },
  Privacidad: { en: "Privacy", pt: "Privacidade", fr: "Confidentialité" },
  Documentación: { en: "Documentation", pt: "Documentação", fr: "Documentation" },
  "Saltar al contenido": { en: "Skip to content", pt: "Pular para o conteúdo", fr: "Aller au contenu" },
  "error 404": { en: "error 404", pt: "erro 404", fr: "erreur 404" },
  "Mensaje enviado": { en: "Message sent", pt: "Mensagem enviada", fr: "Message envoyé" },

  // ── bento: presentación ──
  "Antonio J. · Desarrollador web full-stack": { en: "Antonio J. · Full-stack web developer", pt: "Antonio J. · Desenvolvedor web full-stack", fr: "Antonio J. · Développeur web full-stack" },
  "Webs, apps, scripts de FiveM y bots de Discord.": {
    en: "Websites, apps, FiveM scripts and Discord bots.",
    pt: "Sites, apps, scripts de FiveM e bots de Discord.",
    fr: "Sites web, applications, scripts FiveM et bots Discord.",
  },
  "Lo diseño, lo programo y lo mantengo yo. Hablas siempre con quien escribe el código y el precio queda cerrado por escrito antes de empezar.": {
    en: "I design it, build it and maintain it myself. You always talk to the person writing the code, and the price is fixed in writing before I start.",
    pt: "Eu mesmo desenho, programo e mantenho. Você fala sempre com quem escreve o código e o preço fica fechado por escrito antes de começar.",
    fr: "Je le conçois, je le développe et je le maintiens moi-même. Vous parlez toujours avec la personne qui écrit le code, et le prix est fixé par écrit avant de commencer.",
  },
  Hablemos: { en: "Let's talk", pt: "Vamos conversar", fr: "Parlons-en" },
  "Ver trabajos": { en: "See my work", pt: "Ver trabalhos", fr: "Voir mes réalisations" },

  // ── bento: estado ──
  "Ahora mismo": { en: "Right now", pt: "Agora mesmo", fr: "En ce moment" },
  "En directo": { en: "Live", pt: "Ao vivo", fr: "En direct" },
  "Disponible para nuevos proyectos": { en: "Available for new projects", pt: "Disponível para novos projetos", fr: "Disponible pour de nouveaux projets" },
  Programando: { en: "Coding", pt: "Programando", fr: "En train de coder" },
  "Agenda llena": { en: "Fully booked", pt: "Agenda cheia", fr: "Complet" },
  "En una reunión": { en: "In a meeting", pt: "Em uma reunião", fr: "En réunion" },
  "En descanso": { en: "On a break", pt: "Em pausa", fr: "En pause" },
  "Fuera de horario": { en: "Off hours", pt: "Fora do horário", fr: "Hors horaires" },
  "De vacaciones": { en: "On holiday", pt: "De férias", fr: "En vacances" },
  "Tengo hueco para empezar un proyecto nuevo.": { en: "I have room to start a new project.", pt: "Tenho espaço para começar um projeto novo.", fr: "J'ai de la place pour démarrer un nouveau projet." },
  "Con las manos en el código.": { en: "Hands on the code.", pt: "Com as mãos no código.", fr: "Les mains dans le code." },
  "Ahora mismo a tope; te respondo en cuanto pueda.": { en: "Swamped right now; I'll reply as soon as I can.", pt: "No limite agora; respondo assim que puder.", fr: "Débordé en ce moment ; je réponds dès que possible." },
  "Hablando con un cliente.": { en: "Talking to a client.", pt: "Falando com um cliente.", fr: "En discussion avec un client." },
  "Recargando pilas, vuelvo enseguida.": { en: "Recharging, back in a bit.", pt: "Recarregando as energias, já volto.", fr: "Je recharge les batteries, je reviens vite." },
  "Te contesto mañana a primera hora.": { en: "I'll reply first thing tomorrow.", pt: "Respondo amanhã logo cedo.", fr: "Je réponds demain à la première heure." },
  "Desconectado unos días.": { en: "Offline for a few days.", pt: "Desconectado por alguns dias.", fr: "Hors ligne pour quelques jours." },
  "Ahora mismo estoy con las manos en el código. Si me escribes, te contesto en cuanto levante la vista.": {
    en: "I'm deep in the code right now. Message me and I'll reply as soon as I look up.",
    pt: "Agora estou com a mão no código. Se me escrever, respondo assim que levantar a cabeça.",
    fr: "Je suis plongé dans le code. Écrivez-moi et je réponds dès que je relève la tête.",
  },
  "Tengo hueco para un proyecto nuevo. Es buen momento para contarme el tuyo.": {
    en: "I have room for a new project. It's a good time to tell me about yours.",
    pt: "Tenho espaço para um projeto novo. É um bom momento para me contar o seu.",
    fr: "J'ai de la place pour un nouveau projet. C'est le bon moment pour me parler du vôtre.",
  },
  "La agenda está llena, pero te contesto igualmente y buscamos fecha.": {
    en: "My schedule is full, but I'll still reply and we'll find a date.",
    pt: "A agenda está cheia, mas respondo mesmo assim e achamos uma data.",
    fr: "Mon planning est complet, mais je vous réponds quand même et on trouvera une date.",
  },
  "Estoy hablando con un cliente. En cuanto termine, reviso tus mensajes.": {
    en: "I'm on a call with a client. I'll check your messages as soon as I'm done.",
    pt: "Estou falando com um cliente. Assim que terminar, vejo suas mensagens.",
    fr: "Je suis en appel avec un client. Je regarde vos messages dès que j'ai fini.",
  },
  "Un descanso corto para recargar. Vuelvo enseguida.": { en: "A short break to recharge. Back shortly.", pt: "Uma pausa curta para recarregar. Já volto.", fr: "Une petite pause pour recharger les batteries. Je reviens vite." },
  "Ya he cerrado por hoy. Déjame un mensaje y lo leo mañana a primera hora.": {
    en: "I'm done for today. Leave me a message and I'll read it first thing tomorrow.",
    pt: "Já encerrei por hoje. Deixe uma mensagem e leio amanhã logo cedo.",
    fr: "J'ai fini pour aujourd'hui. Laissez-moi un message et je le lis demain à la première heure.",
  },
  "Estoy fuera unos días. Tu mensaje me espera a la vuelta.": {
    en: "I'm away for a few days. Your message will be waiting when I'm back.",
    pt: "Estou fora por alguns dias. Sua mensagem me espera na volta.",
    fr: "Je suis absent quelques jours. Votre message m'attendra à mon retour.",
  },
  "Nota:": { en: "Note:", pt: "Nota:", fr: "Note :" },
  "Escríbeme": { en: "Message me", pt: "Fale comigo", fr: "Écrivez-moi" },
  "Cuéntame tu proyecto": { en: "Tell me about your project", pt: "Conte seu projeto", fr: "Parlez-moi de votre projet" },
  "Déjame un mensaje": { en: "Leave me a message", pt: "Deixe uma mensagem", fr: "Laissez-moi un message" },
  "proyecto en marcha": { en: "project in progress", pt: "projeto em andamento", fr: "projet en cours" },
  "proyectos en marcha": { en: "projects in progress", pt: "projetos em andamento", fr: "projets en cours" },
  "hueco libre este mes": { en: "slot left this month", pt: "vaga livre este mês", fr: "place restante ce mois-ci" },
  "huecos libres este mes": { en: "slots left this month", pt: "vagas livres este mês", fr: "places restantes ce mois-ci" },
  "sin huecos este mes": { en: "no slots left this month", pt: "sem vagas este mês", fr: "plus de place ce mois-ci" },
  Desde: { en: "Since", pt: "Desde", fr: "Depuis" },
  "Respondo en menos de 24 h": { en: "I reply in under 24 h", pt: "Respondo em menos de 24 h", fr: "Je réponds en moins de 24 h" },

  // ── bento: hora ──
  "Mi hora": { en: "My time", pt: "Meu horário", fr: "Mon heure" },
  "Mi hora · España": { en: "My time · Spain", pt: "Meu horário · Espanha", fr: "Mon heure · Espagne" },
  España: { en: "Spain", pt: "Espanha", fr: "Espagne" },
  "Tu hora": { en: "Your time", pt: "Seu horário", fr: "Votre heure" },
  "Cambiar país": { en: "Change country", pt: "Mudar país", fr: "Changer de pays" },
  "Elige tu país": { en: "Choose your country", pt: "Escolha seu país", fr: "Choisissez votre pays" },
  "Así ves la diferencia entre tu hora y la mía.": {
    en: "So you can see the difference between your time and mine.",
    pt: "Assim você vê a diferença entre o seu horário e o meu.",
    fr: "Pour voir la différence entre votre heure et la mienne.",
  },
  "Buscar país o ciudad…": { en: "Search country or city…", pt: "Buscar país ou cidade…", fr: "Rechercher un pays ou une ville…" },
  "Usar el de mi dispositivo": { en: "Use my device's", pt: "Usar o do meu dispositivo", fr: "Utiliser celle de mon appareil" },
  "Sin resultados": { en: "No results", pt: "Sem resultados", fr: "Aucun résultat" },
  Cerrar: { en: "Close", pt: "Fechar", fr: "Fermer" },
  "Tenemos la misma hora": { en: "We're on the same time", pt: "Temos o mesmo horário", fr: "Nous avons la même heure" },
  "por delante de España": { en: "ahead of Spain", pt: "à frente da Espanha", fr: "d'avance sur l'Espagne" },
  "por detrás de España": { en: "behind Spain", pt: "atrás da Espanha", fr: "de retard sur l'Espagne" },
  hoy: { en: "today", pt: "hoje", fr: "aujourd'hui" },
  mañana: { en: "tomorrow", pt: "amanhã", fr: "demain" },
  ayer: { en: "yesterday", pt: "ontem", fr: "hier" },
  // unidades de «hace 3 días» (textos/patrones.ts)
  día: { en: "day", pt: "dia", fr: "jour" },
  días: { en: "days", pt: "dias", fr: "jours" },

  // ── bento: Spotify ──
  Spotify: { en: "Spotify", pt: "Spotify", fr: "Spotify" },
  "Trabajo con música": { en: "I work with music on", pt: "Trabalho com música", fr: "Je travaille en musique" },
  "Aquí sale lo que suena en mi Spotify.": { en: "Whatever is playing on my Spotify shows up here.", pt: "Aqui aparece o que toca no meu Spotify.", fr: "Ce qui passe sur mon Spotify s'affiche ici." },
  "Sonando ahora": { en: "Playing now", pt: "Tocando agora", fr: "En cours de lecture" },
  "Lo último que escuché": { en: "Last played", pt: "Última que ouvi", fr: "Écouté récemment" },
  "Lo último": { en: "Last played", pt: "Última", fr: "Dernière écoute" },

  // ── bento: pack, servicios, contacto ──
  "Concesionario del pack de vehículos para FiveM": { en: "Car dealership from the FiveM vehicle pack", pt: "Concessionária do pack de veículos para FiveM", fr: "Concession du pack de véhicules FiveM" },
  "Nuevo · Script FiveM": { en: "New · FiveM script", pt: "Novo · Script FiveM", fr: "Nouveau · Script FiveM" },
  "Pack de vehículos": { en: "Vehicle pack", pt: "Pack de veículos", fr: "Pack de véhicules" },
  "Concesionario con vendedor, gasolineras y velocímetro con cinturón.": {
    en: "Dealership with a salesperson, gas stations and a speedometer with seatbelt.",
    pt: "Concessionária com vendedor, postos de gasolina e velocímetro com cinto.",
    fr: "Concession avec vendeur, stations-service et compteur avec ceinture.",
  },
  "Web online": { en: "Website", pt: "Site", fr: "Site web" },
  "Aplicación web": { en: "Web app", pt: "Aplicação web", fr: "Application web" },
  Mantenimiento: { en: "Maintenance", pt: "Manutenção", fr: "Maintenance" },
  "Scripts FiveM": { en: "FiveM scripts", pt: "Scripts FiveM", fr: "Scripts FiveM" },
  "Bots de Discord": { en: "Discord bots", pt: "Bots de Discord", fr: "Bots Discord" },
  "Tu negocio en internet con una web rápida, bonita y fácil de encontrar en Google.": {
    en: "Your business online with a fast, good-looking website that's easy to find on Google.",
    pt: "Seu negócio na internet com um site rápido, bonito e fácil de achar no Google.",
    fr: "Votre entreprise en ligne avec un site rapide, soigné et facile à trouver sur Google.",
  },
  "Paneles, reservas, CRMs o herramientas internas hechas exactamente para tu flujo de trabajo.": {
    en: "Dashboards, bookings, CRMs or internal tools built exactly for the way you work.",
    pt: "Painéis, reservas, CRMs ou ferramentas internas feitas exatamente para o seu fluxo de trabalho.",
    fr: "Tableaux de bord, réservations, CRM ou outils internes conçus exactement pour votre façon de travailler.",
  },
  "Scripts a medida para tu servidor de rol: trabajos, garajes, tiendas, HUDs e interfaces NUI.": {
    en: "Custom scripts for your roleplay server: jobs, garages, shops, HUDs and NUI interfaces.",
    pt: "Scripts sob medida para o seu servidor de RP: empregos, garagens, lojas, HUDs e interfaces NUI.",
    fr: "Des scripts sur mesure pour votre serveur roleplay : métiers, garages, boutiques, HUD et interfaces NUI.",
  },
  "Automatiza tu comunidad: tickets, verificación, moderación, niveles, sorteos y avisos programados.": {
    en: "Automate your community: tickets, verification, moderation, levels, giveaways and scheduled posts.",
    pt: "Automatize sua comunidade: tickets, verificação, moderação, níveis, sorteios e avisos programados.",
    fr: "Automatisez votre communauté : tickets, vérification, modération, niveaux, giveaways et publications programmées.",
  },
  "¿Tienes alguna idea en mente? Hablemos": {
    en: "Got an idea in mind? Let's talk",
    pt: "Tem alguma ideia em mente? Vamos conversar",
    fr: "Une idée en tête ? Parlons-en",
  },

  // ── trabajos ──
  "Lo último que he hecho": { en: "Recent work", pt: "O que fiz por último", fr: "Réalisations récentes" },
  "Webs de negocio, scripts de FiveM y automatización de Discord. En cada uno cuento qué problema había y cómo lo resolví.": {
    en: "Business websites, FiveM scripts and Discord automation. For each one I explain the problem and how I solved it.",
    pt: "Sites de negócio, scripts de FiveM e automação de Discord. Em cada um conto qual era o problema e como resolvi.",
    fr: "Sites d'entreprise, scripts FiveM et automatisation Discord. Pour chacun, j'explique le problème et comment je l'ai résolu.",
  },
  Tecnologías: { en: "Technologies", pt: "Tecnologias", fr: "Technologies" },
  "Web + backend PHP": { en: "Website + PHP backend", pt: "Site + backend PHP", fr: "Site web + backend PHP" },
  "Web de negocio": { en: "Business website", pt: "Site de negócio", fr: "Site d'entreprise" },
  "Script FiveM": { en: "FiveM script", pt: "Script FiveM", fr: "Script FiveM" },
  "Bot / automatización": { en: "Bot / automation", pt: "Bot / automação", fr: "Bot / automatisation" },
  "Web de servidor de GTA - FiveM": { en: "GTA - FiveM server website", pt: "Site de servidor de GTA - FiveM", fr: "Site de serveur GTA - FiveM" },
  "Web de restaurante con reservas": { en: "Restaurant website with bookings", pt: "Site de restaurante com reservas", fr: "Site de restaurant avec réservations" },
  "Portal inmobiliario": { en: "Real estate portal", pt: "Portal imobiliário", fr: "Portail immobilier" },
  "Sistema de garajes para FiveM": { en: "Garage system for FiveM", pt: "Sistema de garagens para FiveM", fr: "Système de garages pour FiveM" },
  "Bot de Discord automatizado": { en: "Automated Discord bot", pt: "Bot de Discord automatizado", fr: "Bot Discord automatisé" },
  "Web y panel de jugadores de un servidor de rol: login con Discord, sugerencias con votos, postulaciones y estado en vivo.": {
    en: "Website and player panel for a roleplay server: Discord login, voted suggestions, applications and live status.",
    pt: "Site e painel de jogadores de um servidor de RP: login com Discord, sugestões com votos, candidaturas e status ao vivo.",
    fr: "Site et panel joueur pour un serveur roleplay : connexion Discord, suggestions votées, candidatures et statut en direct.",
  },
  "Carta dinámica, estado «abierto ahora» y reservas online con control de aforo real.": {
    en: "Dynamic menu, “open now” status and online bookings with real capacity control.",
    pt: "Cardápio dinâmico, status “aberto agora” e reservas online com controle real de lotação.",
    fr: "Carte dynamique, statut « ouvert maintenant » et réservations en ligne avec gestion réelle de la capacité.",
  },
  "Buscador avanzado, favoritos, calculadora de hipoteca y valoración automática de viviendas.": {
    en: "Advanced search, favourites, mortgage calculator and automatic home valuation.",
    pt: "Busca avançada, favoritos, calculadora de financiamento e avaliação automática de imóveis.",
    fr: "Recherche avancée, favoris, simulateur de prêt immobilier et estimation automatique des biens.",
  },
  "Garajes y depósito con interfaz NUI propia, compatible con ESX y QBCore y validado en servidor.": {
    en: "Garages and impound with a custom NUI interface, compatible with ESX and QBCore and validated server-side.",
    pt: "Garagens e pátio com interface NUI própria, compatível com ESX e QBCore e validado no servidor.",
    fr: "Garages et fourrière avec une interface NUI sur mesure, compatible ESX et QBCore et validé côté serveur.",
  },
  "Tickets, verificación, automod, niveles, sorteos, encuestas y mensajes programados en un solo bot.": {
    en: "Tickets, verification, automod, levels, giveaways, polls and scheduled messages in a single bot.",
    pt: "Tickets, verificação, automod, níveis, sorteios, enquetes e mensagens programadas em um só bot.",
    fr: "Tickets, vérification, automod, niveaux, giveaways, sondages et messages programmés dans un seul bot.",
  },

  // ── en marcha (demos) ──
  "Trabajando actualmente": { en: "Currently working on", pt: "Trabalhando atualmente", fr: "En cours de développement" },
  "comprobando…": { en: "checking…", pt: "verificando…", fr: "vérification…" },
  "en línea": { en: "online", pt: "online", fr: "en ligne" },
  apagada: { en: "offline", pt: "desligada", fr: "hors ligne" },
  "sin publicar": { en: "not published", pt: "não publicada", fr: "non publié" },
  "en desarrollo": { en: "in development", pt: "em desenvolvimento", fr: "en développement" },
  "en pruebas": { en: "testing", pt: "em testes", fr: "en test" },
  terminada: { en: "finished", pt: "concluída", fr: "terminé" },
  "Servidor de rol FiveM": { en: "FiveM roleplay server", pt: "Servidor de RP FiveM", fr: "Serveur roleplay FiveM" },
  "Servidor FiveM": { en: "FiveM server", pt: "Servidor FiveM", fr: "Serveur FiveM" },
  "Servidor de GTA - FiveM": { en: "GTA - FiveM server", pt: "Servidor de GTA - FiveM", fr: "Serveur GTA - FiveM" },
  "actualizada el": { en: "updated", pt: "atualizada em", fr: "mis à jour" },
  "Últimas modificaciones": { en: "Latest changes", pt: "Últimas alterações", fr: "Derniers changements" },
  "Abrir demo": { en: "Open demo", pt: "Abrir demo", fr: "Ouvrir la démo" },
  "Publicación próximamente": { en: "Coming soon", pt: "Publicação em breve", fr: "Bientôt" },
  "registro de cambios": { en: "changelog", pt: "registro de alterações", fr: "changelog" },
  "más reciente": { en: "latest", pt: "mais recente", fr: "dernière" },
  Nuevo: { en: "New", pt: "Novo", fr: "Nouveauté" },
  Mejora: { en: "Improvement", pt: "Melhoria", fr: "Amélioration" },
  Ajuste: { en: "Tweak", pt: "Ajuste", fr: "Ajustement" },
  Corrección: { en: "Fix", pt: "Correção", fr: "Correction" },
  "Plataforma completa del servidor: web pública, login con Discord, panel de usuario y panel de administración conectado a un bot.": {
    en: "Full server platform: public website, Discord login, user panel and an admin panel connected to a bot.",
    pt: "Plataforma completa do servidor: site público, login com Discord, painel de usuário e painel de administração conectado a um bot.",
    fr: "Plateforme complète pour serveur : site public, connexion Discord, panel utilisateur et panel d'administration relié à un bot.",
  },
  "Web y panel del servidor ClickSense RP: portada pública, login con Discord, panel de usuario, administración y bot de Discord integrado.": {
    en: "Website and panel for the ClickSense RP server: public homepage, Discord login, user panel, administration and a built-in Discord bot.",
    pt: "Site e painel do servidor ClickSense RP: página pública, login com Discord, painel de usuário, administração e bot de Discord integrado.",
    fr: "Site et panel du serveur ClickSense RP : accueil public, connexion Discord, panel utilisateur, administration et bot Discord intégré.",
  },
  "Login con Discord y perfil de usuario": { en: "Discord login and user profile", pt: "Login com Discord e perfil de usuário", fr: "Connexion Discord et profil utilisateur" },
  "Whitelist con test, postulaciones y sugerencias": { en: "Whitelist with a test, applications and suggestions", pt: "Whitelist com teste, candidaturas e sugestões", fr: "Whitelist avec test, candidatures et suggestions" },
  "Tickets, sanciones, calendario y comercios": { en: "Tickets, sanctions, calendar and businesses", pt: "Tickets, punições, calendário e comércios", fr: "Tickets, sanctions, calendrier et entreprises" },
  "Panel de staff y avisos por MD con el bot": { en: "Staff panel and DM notifications from the bot", pt: "Painel de staff e avisos por DM com o bot", fr: "Panel staff et notifications en MP par le bot" },
  "Whitelist, postulaciones y buzón de sugerencias": { en: "Whitelist, applications and suggestion box", pt: "Whitelist, candidaturas e caixa de sugestões", fr: "Whitelist, candidatures et boîte à suggestions" },
  "Facciones, normativas, código penal y academias LSPD/LSSD": { en: "Factions, rules, penal code and LSPD/LSSD academies", pt: "Facções, regras, código penal e academias LSPD/LSSD", fr: "Factions, règlement, code pénal et académies LSPD/LSSD" },
  "Panel de staff con avisos por MD mediante el bot": { en: "Staff panel with DM notifications through the bot", pt: "Painel de staff com avisos por DM pelo bot", fr: "Panel staff avec notifications en MP via le bot" },

  // ── cómo trabajo ──
  "Una persona, no una agencia": { en: "One person, not an agency", pt: "Uma pessoa, não uma agência", fr: "Une personne, pas une agence" },
  "Sobre mí": { en: "About me", pt: "Sobre mim", fr: "À propos de moi" },
  Soy: { en: "I'm", pt: "Sou", fr: "Je suis" },
  "Casi todo lo que hago va con HTML, JavaScript y PHP; para FiveM uso Lua y para Discord, discord.js.": {
    en: "Almost everything I build uses HTML, JavaScript and PHP; for FiveM I use Lua and for Discord, discord.js.",
    pt: "Quase tudo o que faço usa HTML, JavaScript e PHP; para FiveM uso Lua e para Discord, discord.js.",
    fr: "Presque tout ce que je crée utilise HTML, JavaScript et PHP ; pour FiveM j'utilise Lua et pour Discord, discord.js.",
  },
  "Si una herramienta nueva ahorra trabajo la uso, y si no, no. Lo que importa es que la web funcione, se entienda y te traiga clientes.": {
    en: "If a new tool saves work I use it; if not, I don't. What matters is that the site works, makes sense and brings you clients.",
    pt: "Se uma ferramenta nova economiza trabalho eu uso; se não, não. O que importa é que o site funcione, seja claro e traga clientes.",
    fr: "Si un nouvel outil fait gagner du temps, je l'utilise ; sinon, non. Ce qui compte, c'est que le site fonctionne, ait du sens et vous apporte des clients.",
  },
  Hablamos: { en: "We talk", pt: "Conversamos", fr: "On discute" },
  Presupuesto: { en: "Quote", pt: "Orçamento", fr: "Devis" },
  Desarrollo: { en: "Development", pt: "Desenvolvimento", fr: "Développement" },
  "Entrega y soporte": { en: "Delivery and support", pt: "Entrega e suporte", fr: "Livraison et suivi" },
  "día 1": { en: "day 1", pt: "dia 1", fr: "jour 1" },
  "hasta 2 semanas": { en: "up to 2 weeks", pt: "até 2 semanas", fr: "jusqu'à 2 semaines" },
  "+30 días": { en: "+30 days", pt: "+30 dias", fr: "+30 jours" },
  "Me cuentas la idea en una llamada o videollamada de 30 minutos. Es gratis y no tienes que saber nada técnico.": {
    en: "You tell me the idea in a 30-minute call or video call. It's free and you don't need to know anything technical.",
    pt: "Você me conta a ideia em uma ligação ou videochamada de 30 minutos. É grátis e não precisa saber nada técnico.",
    fr: "Vous m'expliquez l'idée lors d'un appel ou d'une visio de 30 minutes. C'est gratuit et vous n'avez besoin d'aucune connaissance technique.",
  },
  "Te mando por escrito qué voy a hacer, cuánto cuesta y cuándo lo tendrás. Ese precio no se mueve a mitad de camino.": {
    en: "I send you in writing what I'll do, what it costs and when you'll have it. That price doesn't change halfway through.",
    pt: "Mando por escrito o que vou fazer, quanto custa e quando você terá. Esse preço não muda no meio do caminho.",
    fr: "Je vous envoie par écrit ce que je vais faire, combien ça coûte et quand vous l'aurez. Ce prix ne change pas en cours de route.",
  },
  "Voy por fases y cada semana te paso un enlace de prueba con lo hecho. Si algo no te convence, se cambia antes de seguir.": {
    en: "I work in stages and every week send you a preview link with progress. If something doesn't convince you, it changes before moving on.",
    pt: "Trabalho por fases e toda semana mando um link de teste com o que foi feito. Se algo não convencer, muda antes de seguir.",
    fr: "Je travaille par étapes et chaque semaine je vous envoie un lien d'aperçu avec l'avancement. Si quelque chose ne vous convainc pas, on le change avant de continuer.",
  },
  "Lo publico, te enseño a manejarlo y durante 30 días cualquier ajuste va incluido.": {
    en: "I launch it, show you how to manage it, and any tweak for 30 days is included.",
    pt: "Publico, ensino você a usar e durante 30 dias qualquer ajuste está incluído.",
    fr: "Je le mets en ligne, je vous montre comment le gérer, et toute retouche pendant 30 jours est incluse.",
  },
  "Cómo lo hago": { en: "How I do it", pt: "Como faço", fr: "Ma façon de faire" },
  "Hablas conmigo": { en: "You talk to me", pt: "Você fala comigo", fr: "Vous parlez avec moi" },
  "Sin comerciales ni gestores de cuenta. Quien te contesta es quien lo programa.": {
    en: "No sales reps or account managers. The person who replies is the one who codes it.",
    pt: "Sem vendedores nem gerentes de conta. Quem responde é quem programa.",
    fr: "Pas de commerciaux ni de chefs de projet. Celui qui vous répond est celui qui le code.",
  },
  "Código que otro pueda tocar": { en: "Code others can work on", pt: "Código que outro possa mexer", fr: "Un code repris facilement" },
  "Ordenado y explicado, para que mañana lo amplíe yo o cualquier otra persona.": {
    en: "Tidy and documented, so tomorrow I or anyone else can extend it.",
    pt: "Organizado e explicado, para que amanhã eu ou qualquer outra pessoa possa ampliar.",
    fr: "Ordonné et documenté, pour que demain moi ou n'importe qui puisse le faire évoluer.",
  },
  "Webs ligeras": { en: "Lightweight sites", pt: "Sites leves", fr: "Des sites légers" },
  "Cargan rápido en el móvil, que es donde te va a ver la mayoría de la gente.": {
    en: "They load fast on mobile, which is where most people will see you.",
    pt: "Carregam rápido no celular, que é onde a maioria vai ver você.",
    fr: "Ils chargent vite sur mobile, là où la plupart des gens vous verront.",
  },
  "Las cuentas claras": { en: "Clear numbers", pt: "Contas claras", fr: "Des comptes clairs" },
  "Precio cerrado, avances cada semana y el código entero es tuyo al terminar.": {
    en: "Fixed price, weekly progress and the full code is yours at the end.",
    pt: "Preço fechado, avanços toda semana e o código inteiro é seu no final.",
    fr: "Prix fixe, avancement chaque semaine et tout le code vous appartient à la fin.",
  },
  "Con qué trabajo": { en: "What I work with", pt: "Com o que trabalho", fr: "Avec quoi je travaille" },

  // ── preguntas ──
  "Lo que más me preguntan": { en: "What people ask me most", pt: "O que mais me perguntam", fr: "Les questions qu'on me pose le plus" },

  // ── opinión (debajo de las preguntas) ──
  "¿Qué te ha parecido?": { en: "What did you think?", pt: "O que você achou?", fr: "Qu'en avez-vous pensé ?" },
  "Tu opinión sobre el servicio, la web o lo que quieras me ayuda a mejorar.": {
    en: "Your feedback on the service, the website or anything else helps me improve.",
    pt: "Sua opinião sobre o serviço, o site ou o que quiser me ajuda a melhorar.",
    fr: "Votre avis sur le service, le site ou autre chose m'aide à m'améliorer.",
  },
  "Dar mi opinión": { en: "Give feedback", pt: "Dar minha opinião", fr: "Donner mon avis" },
  "Lo leo yo personalmente. Gracias por tomarte el tiempo.": {
    en: "I read it personally. Thanks for taking the time.",
    pt: "Eu mesmo leio. Obrigado por dedicar seu tempo.",
    fr: "Je le lis personnellement. Merci d'avoir pris le temps.",
  },
  "¿Sobre qué es?": { en: "What is it about?", pt: "Sobre o que é?", fr: "De quoi s'agit-il ?" },
  "El servicio": { en: "The service", pt: "O serviço", fr: "Le service" },
  "La web": { en: "The website", pt: "O site", fr: "Le site web" },
  "Otra cosa": { en: "Something else", pt: "Outra coisa", fr: "Autre chose" },
  Puntuación: { en: "Rating", pt: "Nota", fr: "Note" },
  "Tu opinión": { en: "Your feedback", pt: "Sua opinião", fr: "Votre avis" },
  "Qué te ha gustado, qué mejorarías…": { en: "What you liked, what you'd improve…", pt: "O que você gostou, o que melhoraria…", fr: "Ce qui vous a plu, ce que vous amélioreriez…" },
  Nombre: { en: "Name", pt: "Nome", fr: "Nom" },
  opcional: { en: "optional", pt: "opcional", fr: "facultatif" },
  "opcional · por si quieres respuesta": { en: "optional · if you'd like a reply", pt: "opcional · caso queira resposta", fr: "facultatif · si vous souhaitez une réponse" },
  "email o @discord": { en: "email or @discord", pt: "email ou @discord", fr: "e-mail ou @discord" },
  Cancelar: { en: "Cancel", pt: "Cancelar", fr: "Annuler" },
  "Enviar opinión": { en: "Send feedback", pt: "Enviar opinião", fr: "Envoyer mon avis" },
  "¡Gracias!": { en: "Thank you!", pt: "Obrigado!", fr: "Merci !" },
  "He recibido tu opinión.": { en: "I've received your feedback.", pt: "Recebi sua opinião.", fr: "J'ai bien reçu votre avis." },
  "Muy mal": { en: "Very bad", pt: "Muito ruim", fr: "Très mauvais" },
  Mejorable: { en: "Could be better", pt: "Pode melhorar", fr: "Peut mieux faire" },
  Bien: { en: "Good", pt: "Bom", fr: "Bien" },
  "Muy bien": { en: "Very good", pt: "Muito bom", fr: "Très bien" },
  "¡Excelente!": { en: "Excellent!", pt: "Excelente!", fr: "Excellent !" },
  "Elige una puntuación de 1 a 5.": { en: "Pick a rating from 1 to 5.", pt: "Escolha uma nota de 1 a 5.", fr: "Choisissez une note de 1 à 5." },
  "Escribe un poco más sobre tu opinión.": { en: "Write a bit more about your feedback.", pt: "Escreva um pouco mais sobre sua opinião.", fr: "Écrivez un peu plus sur votre avis." },
  "¿No está la tuya? Escríbeme y te contesto en menos de 24 horas.": {
    en: "Not here? Message me and I'll reply in under 24 hours.",
    pt: "Não está aqui? Me escreva e respondo em menos de 24 horas.",
    fr: "Vous ne trouvez pas ? Écrivez-moi et je réponds en moins de 24 heures.",
  },
  "¿Cuánto cuesta una web?": { en: "How much does a website cost?", pt: "Quanto custa um site?", fr: "Combien coûte un site web ?" },
  "Depende del alcance: cada web o aplicación se presupuesta según lo que necesites. Tras una primera llamada te doy un presupuesto cerrado, sin costes ocultos.": {
    en: "It depends on the scope: every website or app is quoted based on what you need. After a first call I give you a fixed quote, with no hidden costs.",
    pt: "Depende do escopo: cada site ou aplicação é orçado conforme o que você precisa. Depois de uma primeira conversa passo um orçamento fechado, sem custos ocultos.",
    fr: "Cela dépend de l'ampleur : chaque site ou application est chiffré selon vos besoins. Après un premier appel, je vous donne un devis fixe, sans coûts cachés.",
  },
  "¿Cómo se paga?": { en: "How do payments work?", pt: "Como é o pagamento?", fr: "Comment se passe le paiement ?" },
  "Normalmente 40 % al empezar, 30 % a mitad del proyecto y 30 % en la entrega. Emito factura con IVA. Acepto transferencia y Bizum.": {
    en: "Usually 40% to start, 30% halfway through and 30% on delivery. I issue invoices with VAT. I accept bank transfer and Bizum.",
    pt: "Normalmente 40% no início, 30% na metade do projeto e 30% na entrega. Emito fatura com IVA. Aceito transferência e Bizum.",
    fr: "En général 40 % au démarrage, 30 % à mi-projet et 30 % à la livraison. J'émets des factures avec TVA. J'accepte le virement et Bizum.",
  },
  "¿Cuánto tarda?": { en: "How long does it take?", pt: "Quanto tempo leva?", fr: "Combien de temps ça prend ?" },
  "Como mucho 2 semanas, sea una web, una aplicación, un script o un bot. Solo un proyecto excepcionalmente grande puede tardar más, y en ese caso te lo digo antes de empezar y el plazo va por escrito en el presupuesto.": {
    en: "Two weeks at most, whether it's a website, an app, a script or a bot. Only an exceptionally large project can take longer, and if so I'll tell you before we start and the deadline goes in writing in the quote.",
    pt: "No máximo 2 semanas, seja um site, uma aplicação, um script ou um bot. Só um projeto excepcionalmente grande pode levar mais, e nesse caso aviso antes de começar e o prazo vai por escrito no orçamento.",
    fr: "Deux semaines maximum, qu'il s'agisse d'un site, d'une application, d'un script ou d'un bot. Seul un projet exceptionnellement grand peut prendre plus de temps, et dans ce cas je vous le dis avant de commencer et le délai figure par écrit dans le devis.",
  },
  "¿El código y la web son míos?": { en: "Do I own the code and the website?", pt: "O código e o site são meus?", fr: "Le code et le site m'appartiennent-ils ?" },
  "Sí. Al terminar el pago la web, el dominio y todo el código fuente son tuyos. No hay dependencias conmigo ni licencias raras.": {
    en: "Yes. Once paid, the website, the domain and all the source code are yours. No lock-in with me and no strange licences.",
    pt: "Sim. Ao concluir o pagamento, o site, o domínio e todo o código-fonte são seus. Sem dependência de mim nem licenças estranhas.",
    fr: "Oui. Une fois le paiement terminé, le site, le domaine et tout le code source sont à vous. Aucune dépendance envers moi ni licence bizarre.",
  },
  "¿Podré editar los contenidos yo mismo?": { en: "Will I be able to edit the content myself?", pt: "Vou poder editar o conteúdo sozinho?", fr: "Pourrai-je modifier le contenu moi-même ?" },
  "Sí, si lo necesitas incluyo un panel de administración sencillo y te enseño a usarlo. También puedo encargarme yo con un plan de mantenimiento.": {
    en: "Yes. If you need it I include a simple admin panel and show you how to use it. I can also take care of it with a maintenance plan.",
    pt: "Sim, se precisar incluo um painel de administração simples e ensino a usar. Também posso cuidar disso com um plano de manutenção.",
    fr: "Oui. Si vous en avez besoin, j'inclus un panel d'administration simple et je vous montre comment l'utiliser. Je peux aussi m'en occuper avec un plan de maintenance.",
  },
  "¿Te encargas del dominio y el hosting?": { en: "Do you handle the domain and hosting?", pt: "Você cuida do domínio e da hospedagem?", fr: "Vous occupez-vous du domaine et de l'hébergement ?" },
  "Sí. Te ayudo a elegirlos, los dejo configurados a tu nombre (con SSL y correo si lo necesitas) y te explico los costes anuales.": {
    en: "Yes. I help you choose them, set them up in your name (with SSL and email if you need it) and explain the yearly costs.",
    pt: "Sim. Ajudo a escolher, deixo tudo configurado no seu nome (com SSL e e-mail se precisar) e explico os custos anuais.",
    fr: "Oui. Je vous aide à les choisir, je les configure à votre nom (avec SSL et e-mail si besoin) et je vous explique les coûts annuels.",
  },
  "Ya tengo una web, ¿puedes mejorarla?": { en: "I already have a website, can you improve it?", pt: "Já tenho um site, você pode melhorar?", fr: "J'ai déjà un site, pouvez-vous l'améliorer ?" },
  "Claro. Hago auditorías de velocidad, SEO y seguridad, y puedo rediseñarla o arreglar lo que no funcione sin empezar de cero.": {
    en: "Of course. I run speed, SEO and security audits, and I can redesign it or fix what doesn't work without starting from scratch.",
    pt: "Claro. Faço auditorias de velocidade, SEO e segurança, e posso redesenhar ou consertar o que não funciona sem começar do zero.",
    fr: "Bien sûr. Je réalise des audits de vitesse, de SEO et de sécurité, et je peux le refaire ou réparer ce qui ne fonctionne pas sans repartir de zéro.",
  },
};

/** Normaliza espacios para comparar textos. */
export const norm = (s: string) => s.replace(/\s+/g, " ").trim();

// el resto de la web va por zonas en src/i18n/textos/
const TABLA = new Map<string, Trad>();
for (const lista of [cesta, bot, mantenimiento, discord, D, portada, servicios, demos, proyectos, cuenta, chat, contacto, legal, fivem, fichas, interactivo]) {
  for (const [es, tr] of Object.entries(lista)) TABLA.set(norm(es), tr);
}

// Textos con partes variables (números, nombres…). $1, $2… son los grupos de la expresión.
const PATRONES: [RegExp, Trad][] = Object.entries(patrones).map(([re, tr]) => [new RegExp(`^${re}$`), tr]);

// del inglés/portugués/francés al español: si un script vuelve a escribir un texto ya traducido,
// así se sabe cuál era el original y se puede cambiar otra vez de idioma
const INVERSA = new Map<string, string>();
for (const [es, tr] of TABLA) {
  for (const x of TRADUCCIONES.map((i) => norm(tr[i]))) if (x !== es && !INVERSA.has(x)) INVERSA.set(x, es);
}

const SEP = " · ";

function traducir(es: string, idioma: IdiomaTrad): string | undefined {
  const fijo = TABLA.get(es);
  if (fijo) return fijo[idioma];
  for (const [re, tr] of PATRONES) {
    const m = es.match(re);
    // los grupos también se traducen si son textos conocidos («hace 3 días · Abierto»)
    if (m) return tr[idioma].replace(/\$(\d)/g, (_, i) => t(m[+i] ?? "", idioma));
  }
  // «Plazo · hasta 2 semanas», «Web de negocio · 2026»: cada trozo por separado
  if (es.includes(SEP)) {
    const partes = es.split(SEP);
    const trad = partes.map((p) => traducir(p, idioma));
    if (trad.some((x) => x !== undefined)) return trad.map((x, i) => x ?? partes[i]).join(SEP);
  }
  return undefined;
}

/** Traduce un texto en español; si no está en la lista, lo devuelve tal cual. */
export function t(es: string, idioma: Idioma): string {
  if (idioma === "es") return es;
  return traducir(norm(es), idioma) ?? es;
}

/** ¿Hay traducción para este texto? */
export const tieneTraduccion = (es: string) => {
  const n = norm(es);
  return n !== "" && traducir(n, "en") !== undefined;
};

/** Si el texto es una traducción conocida, su original en español. */
export const original = (texto: string) => INVERSA.get(norm(texto));
