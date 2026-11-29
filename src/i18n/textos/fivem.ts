// Scripts FiveM: catálogo de /servicios/fivem (src/data/scripts-fivem.ts), fichas de los que
// están en desarrollo (src/pages/servicios/fivem/*.astro) y ficha del menú de handling (packs.ts).
import type { Trad } from "../dict";

export const fivem: Record<string, Trad> = {
  // ── categorías del catálogo ──
  Interfaz: { en: "Interface", pt: "Interface" },
  Ocio: { en: "Leisure", pt: "Lazer" },
  "ES · EN": { en: "ES · EN", pt: "ES · EN" },

  // ── Pack de HUD ──
  "Pack de HUD": { en: "HUD pack", pt: "Pack de HUD" },
  "HUD, menú de animaciones y velocímetro en un solo pack, con el mismo diseño y ajustable por cada jugador.": {
    en: "HUD, animations menu and speedometer in a single pack, with the same design and adjustable by each player.",
    pt: "HUD, menu de animações e velocímetro em um só pack, com o mesmo design e ajustável por cada jogador.",
  },
  "Vida, armadura, hambre, sed y voz": { en: "Health, armour, hunger, thirst and voice", pt: "Vida, colete, fome, sede e voz" },
  "Menú de animaciones con favoritos": { en: "Animations menu with favourites", pt: "Menu de animações com favoritos" },
  "Velocímetro con marchas y gasolina": { en: "Speedometer with gears and fuel", pt: "Velocímetro com marchas e combustível" },
  "scripts en uno": { en: "scripts in one", pt: "scripts em um" },
  "HUD, menú de animaciones y velocímetro en un solo pack, con el mismo diseño, ligero y ajustable por cada jugador desde el propio juego.": {
    en: "HUD, animations menu and speedometer in a single pack, with the same design, lightweight and adjustable by each player from inside the game.",
    pt: "HUD, menu de animações e velocímetro em um só pack, com o mesmo design, leve e ajustável por cada jogador dentro do próprio jogo.",
  },
  "Vida, armadura, hambre, sed, estrés y voz": { en: "Health, armour, hunger, thirst, stress and voice", pt: "Vida, colete, fome, sede, estresse e voz" },
  "Posición, tamaño y colores que elige cada jugador": { en: "Position, size and colours chosen by each player", pt: "Posição, tamanho e cores que cada jogador escolhe" },
  "Menú de animaciones con buscador y favoritos": { en: "Animations menu with search and favourites", pt: "Menu de animações com busca e favoritos" },
  "Animaciones compartidas, caminares y expresiones": { en: "Shared animations, walking styles and expressions", pt: "Animações compartilhadas, estilos de andar e expressões" },
  "Velocímetro con marchas, gasolina y cinturón": { en: "Speedometer with gears, fuel and seatbelt", pt: "Velocímetro com marchas, combustível e cinto" },
  "Brújula y nombre de la calle": { en: "Compass and street name", pt: "Bússola e nome da rua" },

  // ── Pack de chat y CitizenMenu ──
  "Pack de chat y CitizenMenu": { en: "Chat & CitizenMenu pack", pt: "Pack de chat e CitizenMenu" },
  "Chat de rol rediseñado y menú del ciudadano para hacerlo todo sin comandos: documentos, facturas, ropa y más.": {
    en: "A redesigned roleplay chat and a citizen menu to do everything without commands: documents, invoices, clothing and more.",
    pt: "Chat de RP redesenhado e menu do cidadão para fazer tudo sem comandos: documentos, faturas, roupas e mais.",
  },
  "Canales /me, /do, OOC y anónimos": { en: "/me, /do, OOC and anonymous channels", pt: "Canais /me, /do, OOC e anônimos" },
  "Menú del ciudadano con un botón": { en: "Citizen menu on a single key", pt: "Menu do cidadão com um botão" },
  "Documentos, facturas y ropa": { en: "Documents, invoices and clothing", pt: "Documentos, faturas e roupas" },
  "Un chat de rol rediseñado y un menú del ciudadano para hacer lo de todos los días sin memorizar comandos.": {
    en: "A redesigned roleplay chat and a citizen menu to do everyday things without memorising commands.",
    pt: "Um chat de RP redesenhado e um menu do cidadão para fazer o dia a dia sem decorar comandos.",
  },
  "Canales /me, /do, OOC, anónimo y de trabajo": { en: "/me, /do, OOC, anonymous and job channels", pt: "Canais /me, /do, OOC, anônimo e de trabalho" },
  "Mensajes con colores, iconos y nombre del personaje": { en: "Messages with colours, icons and the character's name", pt: "Mensagens com cores, ícones e nome do personagem" },
  "Menú del ciudadano con una sola tecla": { en: "Citizen menu on a single key", pt: "Menu do cidadão com uma só tecla" },
  "Enseñar DNI, licencias y documentos": { en: "Show your ID, licences and documents", pt: "Mostrar RG, licenças e documentos" },
  "Facturas, dar dinero y llaves del coche": { en: "Invoices, giving money and car keys", pt: "Faturas, dar dinheiro e chaves do carro" },
  "Ropa, accesorios y opciones del vehículo": { en: "Clothing, accessories and vehicle options", pt: "Roupas, acessórios e opções do veículo" },

  // ── Loading screen ──
  "Loading screen": { en: "Loading screen", pt: "Tela de carregamento" },
  "Pantalla de carga con la imagen de tu servidor: música, normas, noticias y la barra de carga real.": {
    en: "A loading screen with your server's look: music, rules, news and the real loading bar.",
    pt: "Tela de carregamento com a cara do seu servidor: música, regras, notícias e a barra de carregamento real.",
  },
  "Barra de carga real de FiveM": { en: "FiveM's real loading bar", pt: "Barra de carregamento real do FiveM" },
  "Música y vídeo de fondo": { en: "Background music and video", pt: "Música e vídeo de fundo" },
  "Normas, noticias y redes": { en: "Rules, news and socials", pt: "Regras, notícias e redes" },
  personalizable: { en: "customisable", pt: "personalizável" },
  "La pantalla de carga con la imagen de tu servidor: lo primero que ve cada jugador al entrar, mientras se descargan los recursos.": {
    en: "The loading screen with your server's look: the first thing every player sees when joining, while the resources download.",
    pt: "A tela de carregamento com a cara do seu servidor: a primeira coisa que cada jogador vê ao entrar, enquanto os recursos são baixados.",
  },
  "Barra de carga real con lo que se está descargando": { en: "Real loading bar showing what's downloading", pt: "Barra de carregamento real com o que está sendo baixado" },
  "Música de fondo con controles y volumen": { en: "Background music with controls and volume", pt: "Música de fundo com controles e volume" },
  "Fondo de vídeo o imágenes que van cambiando": { en: "Video background or rotating images", pt: "Fundo de vídeo ou imagens que vão mudando" },
  "Normas, noticias y novedades del servidor": { en: "Server rules, news and updates", pt: "Regras, notícias e novidades do servidor" },
  "Enlaces a Discord, tienda y redes": { en: "Links to Discord, the store and socials", pt: "Links para o Discord, a loja e as redes" },
  "Logo, colores y textos desde la config": { en: "Logo, colours and texts from the config", pt: "Logo, cores e textos pela config" },

  // ── Pause menu ──
  "Pause menu": { en: "Pause menu", pt: "Menu de pausa" },
  "Menú de pausa propio en lugar del de GTA: mapa, ajustes, ficha del personaje y accesos del servidor con tu diseño.": {
    en: "A custom pause menu instead of GTA's: map, settings, character profile and server shortcuts with your design.",
    pt: "Menu de pausa próprio no lugar do do GTA: mapa, configurações, ficha do personagem e atalhos do servidor com o seu design.",
  },
  "Sustituye el ESC de GTA": { en: "Replaces GTA's ESC menu", pt: "Substitui o ESC do GTA" },
  "Ficha del personaje y su dinero": { en: "Character profile and money", pt: "Ficha do personagem e seu dinheiro" },
  "Mapa, ajustes y salir del servidor": { en: "Map, settings and leaving the server", pt: "Mapa, configurações e sair do servidor" },
  "con tu diseño": { en: "with your design", pt: "com o seu design" },
  "Un menú de pausa propio que sustituye al de GTA al pulsar ESC: todo lo del servidor a mano y con la imagen de tu servidor.": {
    en: "A custom pause menu that replaces GTA's when you press ESC: everything about the server to hand, with your server's look.",
    pt: "Um menu de pausa próprio que substitui o do GTA ao apertar ESC: tudo do servidor à mão e com a cara do seu servidor.",
  },
  "Se abre con ESC en lugar del menú de GTA": { en: "Opens with ESC instead of GTA's menu", pt: "Abre com ESC no lugar do menu do GTA" },
  "Ficha del personaje: nombre, trabajo y dinero": { en: "Character profile: name, job and money", pt: "Ficha do personagem: nome, trabalho e dinheiro" },
  "Mapa, ajustes y teclas del juego a un clic": { en: "Map, settings and game keys one click away", pt: "Mapa, configurações e teclas do jogo a um clique" },
  "Noticias, normas y enlaces del servidor": { en: "Server news, rules and links", pt: "Notícias, regras e links do servidor" },
  "Botón para salir del servidor con confirmación": { en: "Button to leave the server, with confirmation", pt: "Botão para sair do servidor com confirmação" },

  // ── Rascas ──
  Rascas: { en: "Scratch cards", pt: "Raspadinhas" },
  "Boletos de rasca y gana que se compran en las tiendas y se rascan con el ratón, con premios configurables.": {
    en: "Scratch-and-win tickets bought in shops and scratched with the mouse, with configurable prizes.",
    pt: "Raspadinhas compradas nas lojas e raspadas com o mouse, com prêmios configuráveis.",
  },
  "Se rascan con el ratón": { en: "Scratched with the mouse", pt: "Raspadas com o mouse" },
  "Premios y probabilidades a tu gusto": { en: "Prizes and odds your way", pt: "Prêmios e probabilidades do seu jeito" },
  "Venta en tiendas y gasolineras": { en: "Sold in shops and gas stations", pt: "Venda em lojas e postos" },
  "tipos de boleto": { en: "ticket types", pt: "tipos de raspadinha" },
  "Boletos de rasca y gana que se compran en las tiendas y se rascan con el ratón, casilla a casilla, como uno de verdad.": {
    en: "Scratch-and-win tickets bought in shops and scratched with the mouse, square by square, just like a real one.",
    pt: "Raspadinhas compradas nas lojas e raspadas com o mouse, casa por casa, como uma de verdade.",
  },
  "Se rascan con el ratón, con sonido y animación": { en: "Scratched with the mouse, with sound and animation", pt: "Raspadas com o mouse, com som e animação" },
  "Varios tipos de boleto con su precio y diseño": { en: "Several ticket types, each with its own price and design", pt: "Vários tipos de raspadinha com preço e design próprios" },
  "Premios y probabilidades desde la config": { en: "Prizes and odds from the config", pt: "Prêmios e probabilidades pela config" },
  "Venta en tiendas, gasolineras y estancos": { en: "Sold in shops, gas stations and kiosks", pt: "Venda em lojas, postos e tabacarias" },
  "Premio gordo anunciado a todo el servidor": { en: "Jackpot announced to the whole server", pt: "Prêmio máximo anunciado para todo o servidor" },
  "Registro de premios para el staff": { en: "Prize log for the staff", pt: "Registro de prêmios para a staff" },

  // ── fichas de los packs (títulos partidos y comunes) ──
  "Cómo está": { en: "How", pt: "Como é" },
  hecho: { en: "it's built", pt: "feito" },
  "hecho cada script": { en: "each script is built", pt: "feito cada script" },
  Capturas: { en: "Screenshots", pt: "Capturas" },

  // ── Menú de handling (Admincar) ──
  "Un panel de admin para cambiar cómo va cualquier vehículo del servidor sin tocar un handling.meta: potencia, frenos, agarre o suspensión con barras, lo pruebas conduciendo y lo guardas para todos los coches de ese modelo.": {
    en: "An admin panel to change how any vehicle on the server drives without touching a handling.meta: power, brakes, grip or suspension with sliders; you test it while driving and save it for every car of that model.",
    pt: "Um painel de admin para mudar como qualquer veículo do servidor anda sem mexer em um handling.meta: potência, freios, aderência ou suspensão com barras; você testa dirigindo e salva para todos os carros daquele modelo.",
  },
  "Interfaz NUI propia": { en: "Custom NUI interface", pt: "Interface NUI própria" },
  "Sin reiniciar el servidor": { en: "No server restart", pt: "Sem reiniciar o servidor" },
  "Panel de admin, grabado en el juego.": { en: "Admin panel, recorded in-game.", pt: "Painel de admin, gravado no jogo." },
  "Un panel,": { en: "One panel,", pt: "Um painel," },
  "cualquier vehículo": { en: "any vehicle", pt: "qualquer veículo" },
  "Con /admincar se abre el panel sobre el coche en el que vas (o el más cercano). Lo ajustas con barras en porcentaje sobre el de fábrica, sueltas el ratón para conducirlo con el panel abierto y, al guardar, todos los coches de ese modelo van igual.": {
    en: "/admincar opens the panel on the car you're in (or the nearest one). You tune it with percentage sliders against the stock values, let go of the mouse to drive it with the panel open and, when you save, every car of that model drives the same.",
    pt: "Com /admincar o painel abre sobre o carro em que você está (ou o mais próximo). Você ajusta com barras em porcentagem sobre o de fábrica, solta o mouse para dirigir com o painel aberto e, ao salvar, todos os carros daquele modelo ficam iguais.",
  },
  "Cualquier vehículo del servidor, también addons": { en: "Any vehicle on the server, addons included", pt: "Qualquer veículo do servidor, addons também" },
  "Ajuste rápido con plantillas o valor a valor": { en: "Quick tuning with presets or value by value", pt: "Ajuste rápido com modelos ou valor a valor" },
  "Lo pruebas conduciendo y comparas con fábrica": { en: "Test it while driving and compare with stock", pt: "Teste dirigindo e compare com o de fábrica" },
  "Guardado por modelo, con historial de versiones": { en: "Saved per model, with version history", pt: "Salvo por modelo, com histórico de versões" },
  "Editor de handling para el staff": { en: "Handling editor for the staff", pt: "Editor de handling para a staff" },
  "Admincar en el juego": { en: "Admincar in-game", pt: "Admincar no jogo" },
  "valores del handling": { en: "handling values", pt: "valores do handling" },
  "plantillas de un clic": { en: "one-click presets", pt: "modelos de um clique" },
  "reinicios para aplicarlo": { en: "restarts to apply it", pt: "reinícios para aplicar" },
  "Ajustar el handling en un servidor suele ser editar un handling.meta, reiniciar el recurso, entrar al coche y repetir. El panel lleva todo eso al juego: cambias un valor y lo notas al momento en el coche que conduces.": {
    en: "Tuning handling on a server usually means editing a handling.meta, restarting the resource, getting in the car and repeating. The panel brings all of that into the game: change a value and feel it instantly in the car you're driving.",
    pt: "Ajustar o handling em um servidor costuma ser editar um handling.meta, reiniciar o recurso, entrar no carro e repetir. O painel leva tudo isso para o jogo: você muda um valor e sente na hora no carro que está dirigindo.",
  },
  "Los valores son los internos del juego, leídos del propio vehículo, así que lo que ves es lo que hay (la dirección en radianes, los repartos como los guarda el motor del juego). El ajuste rápido junta varios valores en una sola barra en porcentaje, para que no haga falta saber qué es fTractionCurveMax.": {
    en: "The values are the game's internal ones, read from the vehicle itself, so what you see is what there is (steering in radians, balances as the game engine stores them). Quick tuning groups several values into a single percentage slider, so you don't need to know what fTractionCurveMax is.",
    pt: "Os valores são os internos do jogo, lidos do próprio veículo, então o que você vê é o que existe (a direção em radianos, as distribuições como o motor do jogo guarda). O ajuste rápido junta vários valores em uma só barra em porcentagem, para que não seja preciso saber o que é fTractionCurveMax.",
  },
  "Al guardar, el servidor valida cada valor y lo guarda en la base de datos. Desde ahí se reparte a todos los jugadores: cualquiera que conduzca ese modelo recibe el handling nuevo en menos de un segundo, sin reiniciar nada. Cada guardado queda en el historial y en el registro de acciones de admin.": {
    en: "When you save, the server validates every value and stores it in the database. From there it's sent to every player: anyone driving that model gets the new handling in under a second, with no restarts. Every save goes into the history and the admin action log.",
    pt: "Ao salvar, o servidor valida cada valor e o guarda no banco de dados. De lá ele é enviado a todos os jogadores: qualquer um que dirija esse modelo recebe o handling novo em menos de um segundo, sem reiniciar nada. Cada salvamento fica no histórico e no registro de ações de admin.",
  },
  "Selector con todos los vehículos del servidor, incluidos los addons: buscador por nombre o ID de spawneo y filtros por tipo (coches, motos, barcos, helicópteros, trabajo…).": {
    en: "Picker with every vehicle on the server, addons included: search by name or spawn ID and filter by type (cars, bikes, boats, helicopters, work…).",
    pt: "Seletor com todos os veículos do servidor, inclusive os addons: busca por nome ou ID de spawn e filtros por tipo (carros, motos, barcos, helicópteros, trabalho…).",
  },
  "Ajuste rápido con barras en porcentaje sobre el de fábrica: potencia, velocidad punta, frenos, agarre, giro, dureza, estabilidad, peso, daño y altura.": {
    en: "Quick tuning with percentage sliders against stock: power, top speed, brakes, grip, steering, stiffness, stability, weight, damage and ride height.",
    pt: "Ajuste rápido com barras em porcentagem sobre o de fábrica: potência, velocidade máxima, freios, aderência, giro, rigidez, estabilidade, peso, dano e altura.",
  },
  "Plantillas de un clic: Confort, Deportivo, Drift, Rally, Todoterreno y Blindado.": {
    en: "One-click presets: Comfort, Sport, Drift, Rally, Off-road and Armoured.",
    pt: "Modelos de um clique: Conforto, Esportivo, Drift, Rally, Off-road e Blindado.",
  },
  "Modo avanzado con los 63 valores del handling por apartados (motor, frenos, agarre, suspensión, física, daños, vuelo y barcos), con buscador y explicación de cada uno.": {
    en: "Advanced mode with all 63 handling values by section (engine, brakes, grip, suspension, physics, damage, flight and boats), with search and an explanation of each one.",
    pt: "Modo avançado com os 63 valores do handling por seções (motor, freios, aderência, suspensão, física, danos, voo e barcos), com busca e explicação de cada um.",
  },
  "Telemetría en directo: velocidad, marcha, revoluciones, punta máxima y 0-100 cronometrado.": {
    en: "Live telemetry: speed, gear, revs, top speed and a timed 0-100.",
    pt: "Telemetria ao vivo: velocidade, marcha, rotações, máxima e 0-100 cronometrado.",
  },
  "Conducir con el panel abierto (RePág) y alternar entre tus cambios y el de fábrica (AvPág) para notar la diferencia.": {
    en: "Drive with the panel open (PgUp) and toggle between your changes and stock (PgDn) to feel the difference.",
    pt: "Dirigir com o painel aberto (PgUp) e alternar entre suas mudanças e o de fábrica (PgDn) para sentir a diferença.",
  },
  "Deshacer y rehacer (Ctrl+Z / Ctrl+Y), lista de cambios contra el de fábrica y reinicio de fábrica con confirmación.": {
    en: "Undo and redo (Ctrl+Z / Ctrl+Y), a list of changes against stock and a factory reset with confirmation.",
    pt: "Desfazer e refazer (Ctrl+Z / Ctrl+Y), lista de mudanças em relação ao de fábrica e restauração de fábrica com confirmação.",
  },
  "Registro de versiones: quién guardó qué y cuándo, con un clic para recuperar cualquiera.": {
    en: "Version log: who saved what and when, with one click to restore any of them.",
    pt: "Registro de versões: quem salvou o quê e quando, com um clique para recuperar qualquer uma.",
  },
  "Pensado para": { en: "Built for", pt: "Pensado para" },
  "el staff": { en: "the staff", pt: "a staff" },
  "Solo para el staff": { en: "Staff only", pt: "Só para a staff" },
  "Lo abren los grupos de admin que configures en tu framework (admin, superadmin…) o quien tenga el permiso ACE del recurso.": {
    en: "It opens for the admin groups you configure in your framework (admin, superadmin…) or anyone with the resource's ACE permission.",
    pt: "Abrem os grupos de admin que você configurar no seu framework (admin, superadmin…) ou quem tiver a permissão ACE do recurso.",
  },
  "Para todos los jugadores": { en: "For every player", pt: "Para todos os jogadores" },
  "El handling guardado se aplica a cualquiera que conduzca ese modelo, aunque ya estuviera dentro del coche.": {
    en: "The saved handling applies to anyone driving that model, even if they were already in the car.",
    pt: "O handling salvo se aplica a qualquer um que dirija esse modelo, mesmo que já estivesse dentro do carro.",
  },
  "Varios admins a la vez": { en: "Several admins at once", pt: "Vários admins ao mesmo tempo" },
  "Si otro admin guarda el mismo modelo mientras lo editas, te avisa y no te pisa el borrador.": {
    en: "If another admin saves the same model while you're editing it, you're warned and your draft isn't overwritten.",
    pt: "Se outro admin salvar o mesmo modelo enquanto você edita, ele avisa e não sobrescreve seu rascunho.",
  },
  "Todo queda registrado": { en: "Everything is logged", pt: "Tudo fica registrado" },
  "Cada guardado va al historial del modelo y al registro de acciones de admin, con quién lo hizo.": {
    en: "Every save goes into the model's history and the admin action log, with who did it.",
    pt: "Cada salvamento vai para o histórico do modelo e para o registro de ações de admin, com quem fez.",
  },
  "ESX Legacy, QBCore y Qbox": { en: "ESX Legacy, QBCore and Qbox", pt: "ESX Legacy, QBCore e Qbox" },
  "Funciona con los tres frameworks: usa sus grupos de admin para los permisos y guarda en MySQL con oxmysql. Crea sus tablas solo al arrancar.": {
    en: "Works with all three frameworks: it uses their admin groups for permissions and saves to MySQL with oxmysql. It creates its own tables on start.",
    pt: "Funciona com os três frameworks: usa os grupos de admin deles para as permissões e salva no MySQL com oxmysql. Cria suas tabelas sozinho ao iniciar.",
  },
  "Solo se aceptan los campos conocidos y dentro de rango; el cliente no puede colar valores raros.": {
    en: "Only known fields within range are accepted; the client can't sneak in odd values.",
    pt: "Só são aceitos campos conhecidos e dentro do limite; o cliente não consegue enfiar valores estranhos.",
  },
  "Reparto con GlobalState": { en: "Distributed with GlobalState", pt: "Distribuição com GlobalState" },
  "El servidor publica el handling de cada modelo y los clientes lo aplican al subir de versión.": {
    en: "The server publishes each model's handling and clients apply it when the version goes up.",
    pt: "O servidor publica o handling de cada modelo e os clientes o aplicam quando a versão sobe.",
  },
  "HTML, CSS y JavaScript sin librerías, con varios estilos para elegir y modo prueba (/prueba).": {
    en: "HTML, CSS and JavaScript with no libraries, several styles to choose from and a test mode (/prueba).",
    pt: "HTML, CSS e JavaScript sem bibliotecas, com vários estilos para escolher e modo de teste (/prueba).",
  },
  "Comando, grupos, teclas, distancia al coche y frecuencia de comprobación en config.lua.": {
    en: "Command, groups, keys, distance to the car and check frequency in config.lua.",
    pt: "Comando, grupos, teclas, distância até o carro e frequência de verificação no config.lua.",
  },
  "Cada valor con su nombre y una explicación de qué hace, para que lo entienda cualquier admin.": {
    en: "Every value with its name and an explanation of what it does, so any admin can understand it.",
    pt: "Cada valor com seu nome e uma explicação do que faz, para qualquer admin entender.",
  },
  "¿Funciona con coches addon?": { en: "Does it work with addon cars?", pt: "Funciona com carros addon?" },
  "Sí. El selector lee los vehículos que tiene el servidor, también los que has añadido tú, y el botón «Sincronizar» vuelve a leerlos si metes uno nuevo.": {
    en: "Yes. The picker reads the vehicles on the server, including the ones you've added, and the «Sync» button reads them again if you add a new one.",
    pt: "Sim. O seletor lê os veículos que o servidor tem, inclusive os que você adicionou, e o botão «Sincronizar» lê de novo se você colocar um novo.",
  },
  "¿Hay que reiniciar el servidor al guardar?": { en: "Do I need to restart the server when saving?", pt: "É preciso reiniciar o servidor ao salvar?" },
  "No. El cambio se reparte al momento a todos los jugadores y se mantiene después de reiniciar, porque queda en la base de datos.": {
    en: "No. The change is sent to every player instantly and stays after restarts, because it's stored in the database.",
    pt: "Não. A mudança vai na hora para todos os jogadores e continua depois de reiniciar, porque fica no banco de dados.",
  },
  "¿Puedo volver al handling de fábrica?": { en: "Can I go back to the stock handling?", pt: "Posso voltar ao handling de fábrica?" },
  "Sí, con «Reiniciar ajustes», o recuperando cualquier versión anterior del historial.": {
    en: "Yes, with «Reset settings», or by restoring any earlier version from the history.",
    pt: "Sim, com «Reiniciar ajustes», ou recuperando qualquer versão anterior do histórico.",
  },
  "¿Funciona con QBCore o Qbox?": { en: "Does it work with QBCore or Qbox?", pt: "Funciona com QBCore ou Qbox?" },
  "Sí. Está para ESX Legacy, QBCore y Qbox, y usa los permisos de admin de cada uno.": {
    en: "Yes. It's available for ESX Legacy, QBCore and Qbox, and uses each one's admin permissions.",
    pt: "Sim. Está disponível para ESX Legacy, QBCore e Qbox, e usa as permissões de admin de cada um.",
  },
  "¿Quieres el menú de handling en tu servidor?": { en: "Want the handling menu on your server?", pt: "Quer o menu de handling no seu servidor?" },

  // ── ficha de venta del menú de handling (src/data/handling.ts) ──
  "Menú de handling: cualquier vehículo, ajustado en el juego": { en: "Handling menu: any vehicle, tuned in-game", pt: "Menu de handling: qualquer veículo, ajustado no jogo" },
  "Un panel de admin para cambiar cómo va cualquier vehículo del servidor sin tocar un handling.meta: potencia, frenos, agarre o suspensión con barras o plantillas, lo pruebas conduciendo con el panel abierto y, al guardar, todos los coches de ese modelo van igual, sin reiniciar nada.": {
    en: "An admin panel to change how any vehicle on the server drives without touching a handling.meta: power, brakes, grip or suspension with sliders or presets; you test it while driving with the panel open and, when you save, every car of that model drives the same, with no restarts.",
    pt: "Um painel de admin para mudar como qualquer veículo do servidor anda sem mexer em um handling.meta: potência, freios, aderência ou suspensão com barras ou modelos; você testa dirigindo com o painel aberto e, ao salvar, todos os carros daquele modelo ficam iguais, sem reiniciar nada.",
  },
  "apartados del modo avanzado": { en: "advanced mode sections", pt: "seções do modo avançado" },
  "estilos de panel": { en: "panel styles", pt: "estilos de painel" },
  "diseños de tarjetas": { en: "card designs", pt: "designs de cartões" },
  "Cambias un valor y lo notas al momento en el coche que conduces; cuando te convence, lo guardas para todo el servidor.": {
    en: "Change a value and feel it instantly in the car you're driving; when you're happy, save it for the whole server.",
    pt: "Você muda um valor e sente na hora no carro que está dirigindo; quando te convence, salva para o servidor inteiro.",
  },
  "Ajuste rápido": { en: "Quick tuning", pt: "Ajuste rápido" },
  "Barras y plantillas sobre el de fábrica": { en: "Sliders and presets over stock", pt: "Barras e modelos sobre o de fábrica" },
  "Con /admincar se abre el panel sobre el coche en el que vas. Lo básico se ajusta con barras en porcentaje sobre el handling de fábrica, sin saber qué es fTractionCurveMax, o con una plantilla de un clic.": {
    en: "/admincar opens the panel on the car you're in. The basics are tuned with percentage sliders over the stock handling, without knowing what fTractionCurveMax is, or with a one-click preset.",
    pt: "Com /admincar o painel abre sobre o carro em que você está. O básico se ajusta com barras em porcentagem sobre o handling de fábrica, sem saber o que é fTractionCurveMax, ou com um modelo de um clique.",
  },
  "Barras de potencia, velocidad punta, frenos, agarre, giro, dureza, estabilidad, peso, daño y altura.": {
    en: "Sliders for power, top speed, brakes, grip, steering, stiffness, stability, weight, damage and ride height.",
    pt: "Barras de potência, velocidade máxima, freios, aderência, giro, rigidez, estabilidade, peso, dano e altura.",
  },
  "Cada barra en porcentaje sobre el de fábrica: 100 % es como sale el coche del juego.": {
    en: "Each slider is a percentage of stock: 100 % is how the car comes in the game.",
    pt: "Cada barra em porcentagem sobre o de fábrica: 100 % é como o carro sai do jogo.",
  },
  "Tus propios presets: guardas unos ajustes y los aplicas a otros coches.": { en: "Your own presets: save some settings and apply them to other cars.", pt: "Seus próprios presets: você salva uns ajustes e aplica em outros carros." },
  "Modo avanzado": { en: "Advanced mode", pt: "Modo avançado" },
  "Los 63 valores, uno a uno": { en: "All 63 values, one by one", pt: "Os 63 valores, um a um" },
  "Para quien quiere afinar: todos los valores internos del handling, leídos del propio vehículo, ordenados por apartados y con una explicación de qué hace cada uno.": {
    en: "For fine-tuning: every internal handling value, read from the vehicle itself, sorted by section and with an explanation of what each one does.",
    pt: "Para quem quer afinar: todos os valores internos do handling, lidos do próprio veículo, organizados por seções e com uma explicação do que cada um faz.",
  },
  "Apartados: motor, frenos, agarre, suspensión, física, daños, vuelo y barcos.": { en: "Sections: engine, brakes, grip, suspension, physics, damage, flight and boats.", pt: "Seções: motor, freios, aderência, suspensão, física, danos, voo e barcos." },
  "Buscador por nombre del valor.": { en: "Search by value name.", pt: "Busca pelo nome do valor." },
  "Cada valor con su nombre legible y una explicación corta.": { en: "Every value with a readable name and a short explanation.", pt: "Cada valor com um nome legível e uma explicação curta." },
  "Lista de cambios contra el de fábrica, para ver de un vistazo qué has tocado.": { en: "A list of changes against stock, to see at a glance what you've touched.", pt: "Lista de mudanças em relação ao de fábrica, para ver de relance o que você mexeu." },
  "Prueba en marcha": { en: "Test drive", pt: "Teste em movimento" },
  "Conduces con el panel abierto": { en: "Drive with the panel open", pt: "Você dirige com o painel aberto" },
  "Sueltas el ratón y conduces con el panel a la vista. Una tecla vuelve al panel y otra alterna entre tus valores y los de fábrica, para notar la diferencia en la misma curva.": {
    en: "Let go of the mouse and drive with the panel in view. One key takes you back to the panel and another toggles between your values and stock, so you feel the difference in the same corner.",
    pt: "Você solta o mouse e dirige com o painel à vista. Uma tecla volta ao painel e outra alterna entre seus valores e os de fábrica, para sentir a diferença na mesma curva.",
  },
  "Conducir con el panel abierto (RePág) y volver a él cuando quieras.": { en: "Drive with the panel open (PgUp) and go back to it whenever you like.", pt: "Dirigir com o painel aberto (PgUp) e voltar a ele quando quiser." },
  "Alternar entre tus cambios y el de fábrica (AvPág).": { en: "Toggle between your changes and stock (PgDn).", pt: "Alternar entre suas mudanças e o de fábrica (PgDn)." },
  "A pie: eliges cualquier vehículo de la lista y sale uno de prueba con el depósito lleno.": { en: "On foot: pick any vehicle from the list and a test one spawns with a full tank.", pt: "A pé: você escolhe qualquer veículo da lista e sai um de teste com o tanque cheio." },
  "Guardado y reparto": { en: "Saving and syncing", pt: "Salvamento e distribuição" },
  "Para todos, sin reiniciar": { en: "For everyone, no restarts", pt: "Para todos, sem reiniciar" },
  "Lo que tocas es un borrador que solo notas tú. Al guardar, el servidor valida cada valor y el handling nuevo llega en menos de un segundo a cualquiera que conduzca ese modelo.": {
    en: "What you change is a draft only you can feel. When you save, the server validates every value and the new handling reaches anyone driving that model in under a second.",
    pt: "O que você mexe é um rascunho que só você sente. Ao salvar, o servidor valida cada valor e o handling novo chega em menos de um segundo a qualquer um que dirija esse modelo.",
  },
  "Guardado por modelo: si ajustas un sultan, cambian todos los sultan del servidor.": { en: "Saved per model: tune a sultan and every sultan on the server changes.", pt: "Salvo por modelo: se você ajusta um sultan, mudam todos os sultan do servidor." },
  "Se mantiene tras reiniciar el servidor, porque queda en la base de datos.": { en: "It stays after server restarts, because it's stored in the database.", pt: "Continua depois de reiniciar o servidor, porque fica no banco de dados." },
  "Historial de versiones por modelo: quién guardó qué y cuándo, con un clic para recuperarla.": { en: "Version history per model: who saved what and when, with one click to restore it.", pt: "Histórico de versões por modelo: quem salvou o quê e quando, com um clique para recuperar." },
  "Deshacer y rehacer (Ctrl+Z / Ctrl+Y) y vuelta a fábrica con confirmación.": { en: "Undo and redo (Ctrl+Z / Ctrl+Y) and back to stock with confirmation.", pt: "Desfazer e refazer (Ctrl+Z / Ctrl+Y) e volta ao de fábrica com confirmação." },
  "Fundadores y staff": { en: "Founders and staff", pt: "Fundadores e staff" },
  "Quién puede abrirlo": { en: "Who can open it", pt: "Quem pode abrir" },
  "Dos niveles: los fundadores abren el panel y deciden quién más entra; el staff ajusta y guarda. Se gestiona desde el propio panel o desde la consola, y cada guardado queda registrado.": {
    en: "Two levels: founders open the panel and decide who else gets in; staff tune and save. It's managed from the panel itself or from the console, and every save is logged.",
    pt: "Dois níveis: os fundadores abrem o painel e decidem quem mais entra; a staff ajusta e salva. Gerencia-se pelo próprio painel ou pelo console, e cada salvamento fica registrado.",
  },
  "Fundadores y staff desde el botón del escudo del panel, por ID o license.": { en: "Founders and staff from the panel's shield button, by ID or license.", pt: "Fundadores e staff pelo botão do escudo do painel, por ID ou license." },
  "También por consola, por ACE o con los grupos de tu framework.": { en: "Also via console, ACE or your framework's groups.", pt: "Também pelo console, por ACE ou com os grupos do seu framework." },
  "Registro de acciones de admin con cada guardado.": { en: "Admin action log with every save.", pt: "Registro de ações de admin com cada salvamento." },
  "Sincronizar: vuelve a leer todos los vehículos del servidor, también los addons nuevos.": { en: "Sync: re-reads every vehicle on the server, new addons included.", pt: "Sincronizar: lê de novo todos os veículos do servidor, inclusive os addons novos." },
  "Sí. El selector lee todos los vehículos que tiene el servidor, también los que has añadido tú, y «Sincronizar» vuelve a leerlos si metes uno nuevo.": {
    en: "Yes. The picker reads every vehicle on the server, including the ones you've added, and «Sync» reads them again if you add a new one.",
    pt: "Sim. O seletor lê todos os veículos que o servidor tem, inclusive os que você adicionou, e «Sincronizar» lê de novo se você colocar um novo.",
  },
  "No. El cambio llega al momento a todos los jugadores y se mantiene después de reiniciar, porque queda en la base de datos.": {
    en: "No. The change reaches every player instantly and stays after restarts, because it's stored in the database.",
    pt: "Não. A mudança chega na hora a todos os jogadores e continua depois de reiniciar, porque fica no banco de dados.",
  },
  "Sí: está disponible para ESX Legacy, QBCore y Qbox, y usa los permisos de admin de cada uno.": { en: "Yes: it's available for ESX Legacy, QBCore and Qbox, and uses each one's admin permissions.", pt: "Sim: está disponível para ESX Legacy, QBCore e Qbox, e usa as permissões de admin de cada um." },
  "¿En qué idioma viene?": { en: "What language does it come in?", pt: "Em que idioma vem?" },
  "En español y en inglés: el panel, los nombres de cada valor y sus explicaciones.": { en: "Spanish and English: the panel, every value's name and its explanation.", pt: "Em espanhol e em inglês: o painel, os nomes de cada valor e suas explicações." },
  "Modo avanzado: los valores del Zentorno": { en: "Advanced mode: the Zentorno's values", pt: "Modo avançado: os valores do Zentorno" },
  "Prueba en marcha: el panel reducido con el coche en la calle": { en: "Test drive: the compact panel with the car on the street", pt: "Teste em movimento: o painel reduzido com o carro na rua" },
};
