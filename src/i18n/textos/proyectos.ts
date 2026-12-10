// Fichas de proyectos (/proyectos/<slug>, datos en src/data/projects.ts).
import type { Trad } from "../dict";

export const proyectos: Record<string, Trad> = {
  "← cd ../proyectos": { en: "← cd ../projects", pt: "← cd ../projetos", fr: "← cd ../projets" },
  sector: { en: "sector", pt: "setor", fr: "secteur" },
  año: { en: "year", pt: "ano", fr: "année" },
  tipo: { en: "type", pt: "tipo", fr: "type" },
  "// el problema": { en: "// the problem", pt: "// o problema", fr: "// le problème" },
  "// la solución": { en: "// the solution", pt: "// a solução", fr: "// la solution" },
  "// lo más destacado": { en: "// highlights", pt: "// destaques", fr: "// points forts" },
  "// un vistazo al código": { en: "// a look at the code", pt: "// uma olhada no código", fr: "// un aperçu du code" },
  "¿Necesitas algo parecido?": { en: "Need something similar?", pt: "Precisa de algo parecido?", fr: "Besoin de quelque chose de similaire ?" },
  "// más proyectos": { en: "// more projects", pt: "// mais projetos", fr: "// plus de projets" },
  Demo: { en: "Demo", pt: "Demo", fr: "Démo" },
  "Servidores de rol GTA V": { en: "GTA V roleplay servers", pt: "Servidores de RP GTA V", fr: "Serveurs roleplay GTA V" },
  Inmobiliaria: { en: "Real estate", pt: "Imobiliária", fr: "Immobilier" },
  Hostelería: { en: "Hospitality", pt: "Hotelaria", fr: "Restauration" },

  // ── garajes FiveM ──
  "Muchos scripts de garaje confían en lo que envía el cliente, lo que permite a los tramposos duplicar coches, sacar vehículos ajenos o guardarlos desde cualquier punto del mapa. Además, cada uno funciona solo con un framework.": {
    en: "Many garage scripts trust what the client sends, which lets cheaters duplicate cars, take other people's vehicles or park them from anywhere on the map. On top of that, each one only works with one framework.",
    pt: "Muitos scripts de garagem confiam no que o cliente envia, o que permite a trapaceiros duplicar carros, tirar veículos alheios ou guardá-los de qualquer ponto do mapa. Além disso, cada um funciona com um só framework.",
    fr: "Beaucoup de scripts de garage font confiance à ce qu'envoie le client, ce qui permet aux tricheurs de dupliquer des voitures, de prendre les véhicules des autres ou de les ranger depuis n'importe où sur la carte. En plus, chacun ne fonctionne qu'avec un seul framework.",
  },
  "Recurso con una capa de compatibilidad que detecta ESX o QBCore y una arquitectura en la que el servidor valida todo: distancia real del jugador, propiedad del vehículo, matrícula y modelo leídos de la entidad y límite de peticiones. La interfaz NUI muestra el estado de cada vehículo y tiene buscador.": {
    en: "A resource with a compatibility layer that detects ESX or QBCore and an architecture where the server validates everything: the player's real distance, vehicle ownership, plate and model read from the entity, and rate limiting. The NUI shows each vehicle's status and has a search.",
    pt: "Recurso com uma camada de compatibilidade que detecta ESX ou QBCore e uma arquitetura em que o servidor valida tudo: distância real do jogador, propriedade do veículo, placa e modelo lidos da entidade e limite de requisições. A interface NUI mostra o estado de cada veículo e tem busca.",
    fr: "Une ressource avec une couche de compatibilité qui détecte ESX ou QBCore et une architecture où le serveur valide tout : la distance réelle du joueur, la propriété du véhicule, la plaque et le modèle lus depuis l'entité, et une limitation de fréquence. La NUI affiche l'état de chaque véhicule et dispose d'une recherche.",
  },
  "Validación anti-exploit completa en servidor": { en: "Full server-side anti-exploit validation", pt: "Validação anti-exploit completa no servidor", fr: "Validation anti-exploit complète côté serveur" },
  "Compatible con ESX y QBCore (detección automática)": { en: "Compatible with ESX and QBCore (auto-detected)", pt: "Compatível com ESX e QBCore (detecção automática)", fr: "Compatible ESX et QBCore (détection automatique)" },
  "Depósito que recupera coches destruidos o perdidos": { en: "Impound that recovers destroyed or lost cars", pt: "Pátio que recupera carros destruídos ou perdidos", fr: "Fourrière qui récupère les voitures détruites ou perdues" },
  "Export para scripts de policía y grúa": { en: "Export for police and tow scripts", pt: "Export para scripts de polícia e guincho", fr: "Export pour les scripts de police et de dépannage" },

  // ── portal inmobiliario ──
  "Las inmobiliarias pequeñas dependen de los grandes portales y su web propia no capta clientes: no tiene un buscador útil, no se puede compartir una búsqueda ni ofrece nada que haga volver al usuario.": {
    en: "Small estate agencies depend on the big portals and their own website doesn't win clients: it has no useful search, you can't share a search and it offers nothing to bring users back.",
    pt: "As imobiliárias pequenas dependem dos grandes portais e o site próprio não capta clientes: não tem uma busca útil, não dá para compartilhar uma busca nem oferece nada que faça o usuário voltar.",
    fr: "Les petites agences immobilières dépendent des grands portails et leur propre site n'attire pas de clients : pas de recherche utile, impossible de partager une recherche et rien pour faire revenir les utilisateurs.",
  },
  "Portal con filtros combinables que se guardan en la URL (para compartir búsquedas), favoritos persistentes, ficha de cada vivienda en un modal accesible con hipoteca estimada, calculadora de hipoteca completa y una herramienta de valoración que capta propietarios que quieren vender.": {
    en: "A portal with combinable filters saved in the URL (to share searches), persistent favourites, an accessible modal for each home with an estimated mortgage, a full mortgage calculator and a valuation tool that attracts owners who want to sell.",
    pt: "Portal com filtros combináveis que ficam na URL (para compartilhar buscas), favoritos persistentes, ficha de cada imóvel em um modal acessível com financiamento estimado, calculadora de financiamento completa e uma ferramenta de avaliação que capta proprietários que querem vender.",
    fr: "Un portail avec des filtres combinables enregistrés dans l'URL (pour partager des recherches), des favoris persistants, une fenêtre accessible pour chaque bien avec une mensualité estimée, un simulateur de prêt complet et un outil d'estimation qui attire les propriétaires qui veulent vendre.",
  },
  "Filtros sincronizados con la URL": { en: "Filters synced with the URL", pt: "Filtros sincronizados com a URL", fr: "Filtres synchronisés avec l'URL" },
  "Calculadora de hipoteca con sistema francés": { en: "Mortgage calculator with French amortisation", pt: "Calculadora de financiamento com sistema francês", fr: "Simulateur de prêt avec amortissement à la française" },
  "Valoración por mediana de €/m² de la zona": { en: "Valuation by the area's median €/m²", pt: "Avaliação pela mediana de €/m² da região", fr: "Estimation selon le prix médian au m² du quartier" },
  "Imágenes SVG generadas por código: carga instantánea": { en: "Code-generated SVG images: instant loading", pt: "Imagens SVG geradas por código: carregamento instantâneo", fr: "Images SVG générées par le code : chargement instantané" },

  // ── restaurante ──
  "Un restaurante que gestiona las reservas por teléfono pierde llamadas en pleno servicio, sufre solapamientos y no tiene una carta online fácil de actualizar ni con información de alérgenos.": {
    en: "A restaurant handling bookings by phone misses calls mid-service, suffers double bookings and has no online menu that's easy to update or shows allergen info.",
    pt: "Um restaurante que gerencia reservas por telefone perde ligações em pleno serviço, sofre sobreposições e não tem um cardápio online fácil de atualizar nem com informação de alergênicos.",
    fr: "Un restaurant qui gère ses réservations par téléphone rate des appels en plein service, subit des doubles réservations et n'a pas de carte en ligne facile à mettre à jour ni d'informations sur les allergènes.",
  },
  "Web con carta por categorías y filtro de alérgenos, horario que indica en vivo si está abierto, y un sistema de reservas en PHP que calcula las horas libres según el aforo y la duración de cada mesa. Incluye una API REST y un panel de administración con login para ver y cancelar reservas.": {
    en: "A website with a menu by category and allergen filter, opening hours that show live whether it's open, and a PHP booking system that works out free slots from capacity and each table's duration. It includes a REST API and an admin panel with login to view and cancel bookings.",
    pt: "Site com cardápio por categorias e filtro de alergênicos, horário que mostra ao vivo se está aberto, e um sistema de reservas em PHP que calcula os horários livres conforme a lotação e a duração de cada mesa. Inclui uma API REST e um painel de administração com login para ver e cancelar reservas.",
    fr: "Un site avec une carte par catégories et un filtre d'allergènes, des horaires qui indiquent en direct si c'est ouvert, et un système de réservation en PHP qui calcule les créneaux libres selon la capacité et la durée de chaque table. Il inclut une API REST et un panel d'administration avec connexion pour voir et annuler les réservations.",
  },
  "Aforo controlado por solapamiento de mesas": { en: "Capacity controlled by table overlap", pt: "Lotação controlada por sobreposição de mesas", fr: "Capacité contrôlée par chevauchement des tables" },
  "Reservas atómicas: sin overbooking con peticiones simultáneas": { en: "Atomic bookings: no overbooking with simultaneous requests", pt: "Reservas atômicas: sem overbooking com requisições simultâneas", fr: "Réservations atomiques : pas de surréservation avec des demandes simultanées" },
  "Panel de administración con CSRF y sesión segura": { en: "Admin panel with CSRF and a secure session", pt: "Painel de administração com CSRF e sessão segura", fr: "Panel d'administration avec CSRF et session sécurisée" },
  "Sin base de datos ni dependencias": { en: "No database or dependencies", pt: "Sem banco de dados nem dependências", fr: "Sans base de données ni dépendances" },

  // ── web de ejemplo (servidor FiveM, fivem.antonioooj.dev) ──
  "// web de ejemplo": { en: "// example website", pt: "// site de exemplo", fr: "// site d'exemple" },
  "Una web completa que puedes recorrer: con datos inventados y todo funcionando.": {
    en: "A complete website you can explore: made-up data, everything working.",
    pt: "Um site completo que você pode percorrer: com dados inventados e tudo funcionando.",
    fr: "Un site complet à explorer : données fictives, tout fonctionne.",
  },
  "Nombre del Servidor": { en: "Server Name", pt: "Nome do Servidor", fr: "Nom du Serveur" },
  "La web completa de un servidor de rol, funcionando: portada, normativas, facciones y tienda, y con «Entrar como visitante» el perfil, los tickets y el panel de staff.": {
    en: "The full website of a roleplay server, up and running: home page, rules, factions and shop, plus the profile, tickets and staff panel with «Enter as a visitor».",
    pt: "O site completo de um servidor de RP, funcionando: página inicial, regras, facções e loja, e com «Entrar como visitante» o perfil, os tickets e o painel da staff.",
    fr: "Le site complet d'un serveur roleplay, en fonctionnement : accueil, règlement, factions et boutique, plus le profil, les tickets et le panel staff avec « Entrer en tant que visiteur ».",
  },
  "Sugerencias con votos": { en: "Suggestions with votes", pt: "Sugestões com votos", fr: "Suggestions avec votes" },

  // ── bot de Discord ──
  "Las comunidades de Discord necesitan varios bots distintos para moderar, dar soporte y dinamizar, y aun así el equipo dedica horas a tareas repetitivas como verificar usuarios, responder dudas o lanzar avisos.": {
    en: "Discord communities need several different bots to moderate, give support and keep things lively, and even then the team spends hours on repetitive tasks like verifying users, answering questions or posting announcements.",
    pt: "As comunidades do Discord precisam de vários bots diferentes para moderar, dar suporte e animar, e mesmo assim a equipe gasta horas em tarefas repetitivas como verificar usuários, responder dúvidas ou lançar avisos.",
    fr: "Les communautés Discord ont besoin de plusieurs bots différents pour modérer, assurer le support et animer, et même ainsi l'équipe passe des heures sur des tâches répétitives comme vérifier les utilisateurs, répondre aux questions ou publier des annonces.",
  },
  "Bot modular en Node.js con 11 comandos slash y funciones automáticas: automod que detecta variantes de palabras prohibidas y flood, niveles con roles de recompensa, tickets con transcripción, sanciones escalonadas y un planificador que mantiene sorteos, encuestas y recordatorios aunque el bot se reinicie.": {
    en: "A modular Node.js bot with 11 slash commands and automatic features: automod that catches variants of banned words and flooding, levels with reward roles, tickets with transcripts, escalating sanctions and a scheduler that keeps giveaways, polls and reminders running even if the bot restarts.",
    pt: "Bot modular em Node.js com 11 comandos slash e funções automáticas: automod que detecta variações de palavras proibidas e flood, níveis com cargos de recompensa, tickets com transcrição, punições escalonadas e um agendador que mantém sorteios, enquetes e lembretes mesmo se o bot reiniciar.",
    fr: "Un bot Node.js modulaire avec 11 commandes slash et des fonctions automatiques : un automod qui repère les variantes de mots interdits et le flood, des niveaux avec rôles en récompense, des tickets avec transcriptions, des sanctions progressives et un planificateur qui maintient les giveaways, sondages et rappels même si le bot redémarre.",
  },
  "Tickets privados con transcripción automática": { en: "Private tickets with automatic transcripts", pt: "Tickets privados com transcrição automática", fr: "Tickets privés avec transcriptions automatiques" },
  "Automod con detección de leetspeak y anti-flood": { en: "Automod with leetspeak detection and anti-flood", pt: "Automod com detecção de leetspeak e anti-flood", fr: "Automod avec détection du leetspeak et anti-flood" },
  "Planificador persistente (sobrevive a reinicios)": { en: "Persistent scheduler (survives restarts)", pt: "Agendador persistente (sobrevive a reinícios)", fr: "Planificateur persistant (survit aux redémarrages)" },
  "Sorteos con aleatoriedad criptográfica": { en: "Giveaways with cryptographic randomness", pt: "Sorteios com aleatoriedade criptográfica", fr: "Giveaways avec aléatoire cryptographique" },

  // ── web del servidor de GTA ──
  "Los servidores de rol reparten su información entre canales de Discord y documentos sueltos: el jugador nuevo no sabe cómo entrar, la normativa es difícil de consultar y no hay forma de ver si el servidor está activo antes de abrir el juego.": {
    en: "Roleplay servers scatter their information across Discord channels and loose documents: new players don't know how to join, the rules are hard to look up and there's no way to see whether the server is up before opening the game.",
    pt: "Os servidores de RP espalham suas informações entre canais do Discord e documentos soltos: o jogador novo não sabe como entrar, as regras são difíceis de consultar e não há como ver se o servidor está ativo antes de abrir o jogo.",
    fr: "Les serveurs roleplay dispersent leurs informations entre salons Discord et documents épars : les nouveaux joueurs ne savent pas comment entrer, le règlement est difficile à consulter et impossible de savoir si le serveur est en ligne avant d'ouvrir le jeu.",
  },
  "Web pública con jugadores conectados en tiempo real desde la API de FiveM, conexión con un clic, facciones y una normativa con buscador y enlaces por norma. Detrás, un panel con login de Discord donde los jugadores envían y votan sugerencias y se postulan a la whitelist o a facciones, y el staff las revisa y responde.": {
    en: "A public site with live player counts from the FiveM API, one-click connect, factions and a searchable rulebook with a link for each rule. Behind it, a panel with Discord login where players submit and vote on suggestions and apply for the whitelist or factions, and the staff review and reply.",
    pt: "Site público com jogadores conectados em tempo real pela API do FiveM, conexão com um clique, facções e regras com busca e link para cada regra. Por trás, um painel com login do Discord onde os jogadores enviam e votam sugestões e se candidatam à whitelist ou a facções, e a staff revisa e responde.",
    fr: "Un site public avec le nombre de joueurs en direct via l'API FiveM, connexion en un clic, factions et un règlement consultable avec un lien pour chaque règle. Derrière, un panel avec connexion Discord où les joueurs proposent et votent des suggestions et postulent à la whitelist ou aux factions, et où le staff examine et répond.",
  },
  "Login con Discord (OAuth2) y roles de jugador y staff": { en: "Discord login (OAuth2) with player and staff roles", pt: "Login com Discord (OAuth2) e cargos de jogador e staff", fr: "Connexion Discord (OAuth2) avec rôles joueur et staff" },
  "Sugerencias con votos y postulaciones con requisitos": { en: "Suggestions with votes and applications with requirements", pt: "Sugestões com votos e candidaturas com requisitos", fr: "Suggestions avec votes et candidatures avec prérequis" },
  "Jugadores online en vivo con la API de FiveM": { en: "Live online players via the FiveM API", pt: "Jogadores online ao vivo com a API do FiveM", fr: "Joueurs en ligne en direct via l'API FiveM" },
  "Todo el contenido editable desde un solo archivo": { en: "All content editable from a single file", pt: "Todo o conteúdo editável em um só arquivo", fr: "Tout le contenu modifiable depuis un seul fichier" },
  "Whitelist con test": { en: "Whitelist with a test", pt: "Whitelist com teste", fr: "Whitelist avec test" },
  "Panel de staff": { en: "Staff panel", pt: "Painel da staff", fr: "Panel staff" },
  Tienda: { en: "Store", pt: "Loja", fr: "Boutique" },
};
