// Condiciones del servicio y política de privacidad del bot de Discord «antonioooj.dev» (AJ Bot).
// Páginas: /bot/terminos y /bot/privacidad (src/pages/bot/*.astro, con src/components/BotLegal.astro).
// Cada texto lleva sus tres idiomas aquí mismo: src/i18n/textos/bot.ts saca de este archivo las
// traducciones, así que no hace falta copiarlas a mano. El texto que vale legalmente es el español.
// Estos enlaces son los que van en el Portal de desarrolladores de Discord (Información general).

export type T = { es: string; en: string; pt: string };
export type Bloque =
  | { p: T }
  | { ul: T[] }
  | { tarjetas: { t: T; d: T }[] }
  | { correo: true }
  | { enlace: { href: string; t: T } };
export type Seccion = { id: string; t: T; b: Bloque[] };
export type DocLegal = {
  eyebrow: string;
  titulo: T;
  descripcion: T;
  lead: T;
  secciones: Seccion[];
  otros: { href: string; t: T }[];
};

export const comunes = {
  indice: { es: "Índice", en: "Contents", pt: "Índice" },
  actualizada: { es: "Última actualización:", en: "Last updated:", pt: "Última atualização:" },
  fecha: { es: "8 de diciembre de 2026", en: "8 December 2026", pt: "8 de dezembro de 2026" },
  verTambien: { es: "Ver también", en: "See also", pt: "Veja também" },
  aviso: {
    es: "Las traducciones son informativas: el texto que vale legalmente es el español.",
    en: "Translations are for information only: the legally binding text is the Spanish one.",
    pt: "As traduções são informativas: o texto com valor legal é o espanhol.",
  },
} satisfies Record<string, T>;

const enlaceTerminos = {
  href: "/bot/terminos",
  t: { es: "Condiciones del servicio del bot", en: "Bot terms of service", pt: "Termos de serviço do bot" },
};
const enlacePrivacidad = {
  href: "/bot/privacidad",
  t: { es: "Política de privacidad del bot", en: "Bot privacy policy", pt: "Política de privacidade do bot" },
};
const enlaceWeb = {
  href: "/privacidad",
  t: { es: "Política de privacidad de la web", en: "Website privacy policy", pt: "Política de privacidade do site" },
};
const enlaceServicio = {
  href: "/servicios/discord",
  t: { es: "Servicio de bots de Discord", en: "Discord bot service", pt: "Serviço de bots do Discord" },
};

// ─────────────────────────────────────────────────────────────
//  Política de privacidad
// ─────────────────────────────────────────────────────────────
export const privacidad: DocLegal = {
  eyebrow: "~/bot/privacidad",
  titulo: enlacePrivacidad.t,
  descripcion: {
    es: "Qué datos trata el bot de Discord antonioooj.dev, para qué, cuánto tiempo y cómo pedir que se borren.",
    en: "What data the antonioooj.dev Discord bot processes, why, for how long and how to ask for it to be deleted.",
    pt: "Quais dados o bot do Discord antonioooj.dev trata, para quê, por quanto tempo e como pedir que sejam apagados.",
  },
  lead: {
    es: "Qué datos trata el bot de Discord «antonioooj.dev» (AJ Bot) en los servidores donde está, para qué, durante cuánto tiempo y qué puedes hacer con ellos. Se aplica el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).",
    en: "What data the «antonioooj.dev» Discord bot (AJ Bot) processes in the servers it's in, why, for how long and what you can do about it. Regulation (EU) 2016/679 (GDPR) and Spanish Organic Law 3/2018 (LOPDGDD) apply.",
    pt: "Quais dados o bot do Discord «antonioooj.dev» (AJ Bot) trata nos servidores onde está, para quê, por quanto tempo e o que você pode fazer com eles. Aplica-se o Regulamento (UE) 2016/679 (RGPD) e a Lei Orgânica espanhola 3/2018 (LOPDGDD).",
  },
  secciones: [
    {
      id: "resumen",
      t: { es: "Resumen rápido", en: "Quick summary", pt: "Resumo rápido" },
      b: [
        {
          tarjetas: [
            {
              t: { es: "Solo lo necesario", en: "Only what's needed", pt: "Só o necessário" },
              d: {
                es: "El bot guarda lo justo para que funcionen las funciones que tiene activadas cada servidor.",
                en: "The bot keeps just enough for the features each server has enabled to work.",
                pt: "O bot guarda só o suficiente para que funcionem os recursos que cada servidor ativou.",
              },
            },
            {
              t: { es: "Sin publicidad", en: "No advertising", pt: "Sem publicidade" },
              d: {
                es: "No vendo datos, no hago perfiles y no los uso para anuncios.",
                en: "I don't sell data, build profiles or use it for ads.",
                pt: "Não vendo dados, não faço perfis e não os uso para anúncios.",
              },
            },
            {
              t: { es: "Lo ve tu servidor", en: "Your server sees it", pt: "Seu servidor vê" },
              d: {
                es: "Los registros y las transcripciones solo los ve el staff del servidor donde ocurrió.",
                en: "Logs and transcripts are only seen by the staff of the server where things happened.",
                pt: "Os registros e as transcrições só são vistos pela equipe do servidor onde aconteceu.",
              },
            },
            {
              t: { es: "Puedes pedir el borrado", en: "You can ask for deletion", pt: "Você pode pedir a exclusão" },
              d: {
                es: "Escríbeme y borro tus datos o los de tu servidor.",
                en: "Write to me and I'll delete your data or your server's.",
                pt: "Escreva para mim e eu apago seus dados ou os do seu servidor.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "responsable",
      t: { es: "Responsable", en: "Data controller", pt: "Responsável" },
      b: [
        {
          p: {
            es: "El bot lo desarrolla y lo aloja AntonioooJ Dev, que es el responsable de los datos que trata. Para cualquier cuestión sobre privacidad o para ejercer tus derechos escribe a:",
            en: "The bot is developed and hosted by AntonioooJ Dev, who is the controller of the data it processes. For any privacy question or to exercise your rights, write to:",
            pt: "O bot é desenvolvido e hospedado por AntonioooJ Dev, que é o responsável pelos dados que ele trata. Para qualquer questão sobre privacidade ou para exercer seus direitos, escreva para:",
          },
        },
        { correo: true },
        {
          p: {
            es: "Los administradores de cada servidor deciden qué funciones activan (tickets, registros, moderación…) y deben informar de ello a sus miembros.",
            en: "Each server's administrators decide which features they enable (tickets, logs, moderation…) and must inform their members about it.",
            pt: "Os administradores de cada servidor decidem quais recursos ativam (tickets, registros, moderação…) e devem informar seus membros sobre isso.",
          },
        },
      ],
    },
    {
      id: "datos",
      t: { es: "Qué datos trata", en: "What data it processes", pt: "Quais dados trata" },
      b: [
        {
          p: {
            es: "Depende de las funciones que tenga activadas cada servidor. El bot puede tratar:",
            en: "It depends on the features each server has enabled. The bot may process:",
            pt: "Depende dos recursos que cada servidor tem ativados. O bot pode tratar:",
          },
        },
        {
          ul: [
            {
              es: "Identificadores de Discord: de usuarios, servidores, canales, roles y mensajes.",
              en: "Discord IDs: of users, servers, channels, roles and messages.",
              pt: "Identificadores do Discord: de usuários, servidores, canais, cargos e mensagens.",
            },
            {
              es: "Datos públicos de tu perfil de Discord (nombre de usuario, nombre visible y avatar) cuando aparecen en registros, tickets o tarjetas.",
              en: "Public data from your Discord profile (username, display name and avatar) when they appear in logs, tickets or cards.",
              pt: "Dados públicos do seu perfil do Discord (nome de usuário, nome de exibição e avatar) quando aparecem em registros, tickets ou cartões.",
            },
            {
              es: "Tickets: al cerrar un ticket se guarda una transcripción con sus mensajes, sus autores, las fechas y las imágenes adjuntas.",
              en: "Tickets: when a ticket is closed, a transcript is saved with its messages, their authors, the dates and the attached images.",
              pt: "Tickets: ao fechar um ticket, é salva uma transcrição com suas mensagens, seus autores, as datas e as imagens anexadas.",
            },
            {
              es: "Mensajes eliminados: si el servidor tiene registros activados, su texto y el nombre de sus adjuntos se copian en el canal de registros de ese servidor.",
              en: "Deleted messages: if the server has logs enabled, their text and attachment names are copied to that server's log channel.",
              pt: "Mensagens apagadas: se o servidor tem registros ativados, o texto e o nome dos anexos são copiados para o canal de registros desse servidor.",
            },
            {
              es: "Advertencias de moderación: usuario, motivo, moderador y fecha.",
              en: "Moderation warnings: user, reason, moderator and date.",
              pt: "Advertências de moderação: usuário, motivo, moderador e data.",
            },
            {
              es: "Verificación y preferencias: si has aceptado las normas y el idioma que has elegido.",
              en: "Verification and preferences: whether you've accepted the rules and the language you've chosen.",
              pt: "Verificação e preferências: se você aceitou as regras e o idioma que escolheu.",
            },
            {
              es: "Sorteos, encuestas, recordatorios y salas de voz temporales: tu participación, lo que programas y las salas que creas.",
              en: "Giveaways, polls, reminders and temporary voice rooms: your participation, what you schedule and the rooms you create.",
              pt: "Sorteios, enquetes, lembretes e salas de voz temporárias: sua participação, o que você agenda e as salas que cria.",
            },
            {
              es: "Niveles: la experiencia que ganas por escribir, sin guardar el texto de los mensajes.",
              en: "Levels: the experience you earn by chatting, without storing the text of the messages.",
              pt: "Níveis: a experiência que você ganha ao escrever, sem guardar o texto das mensagens.",
            },
            {
              es: "Servidores clientes: identificador del servidor, módulos contratados, pagos y fechas del servicio.",
              en: "Client servers: server ID, modules purchased, payments and service dates.",
              pt: "Servidores clientes: identificador do servidor, módulos contratados, pagamentos e datas do serviço.",
            },
          ],
        },
        {
          p: {
            es: "El bot no lee mensajes directos ni recibe tu email, tu contraseña o tus datos de pago: los pagos los gestiona la plataforma de pago.",
            en: "The bot doesn't read direct messages and never receives your email, password or payment details: payments are handled by the payment platform.",
            pt: "O bot não lê mensagens diretas nem recebe seu e-mail, sua senha ou seus dados de pagamento: os pagamentos são geridos pela plataforma de pagamento.",
          },
        },
      ],
    },
    {
      id: "mensajes",
      t: { es: "Por qué lee el contenido de los mensajes", en: "Why it reads message content", pt: "Por que lê o conteúdo das mensagens" },
      b: [
        {
          p: {
            es: "Discord pide explicar para qué se usa el permiso de contenido de mensajes. El bot lo usa solo para esto:",
            en: "Discord asks for an explanation of what the message content permission is used for. The bot only uses it for this:",
            pt: "O Discord pede que se explique para que é usada a permissão de conteúdo de mensagens. O bot a usa só para isto:",
          },
        },
        {
          ul: [
            {
              es: "Moderación automática: revisa cada mensaje en el momento para detectar spam, invitaciones a otros servidores o palabras prohibidas. Ese texto no se guarda.",
              en: "Automatic moderation: it checks each message on the spot to detect spam, invites to other servers or banned words. That text isn't stored.",
              pt: "Moderação automática: verifica cada mensagem na hora para detectar spam, convites para outros servidores ou palavras proibidas. Esse texto não é guardado.",
            },
            {
              es: "Transcripciones de tickets, cuando se cierra el ticket.",
              en: "Ticket transcripts, when the ticket is closed.",
              pt: "Transcrições de tickets, quando o ticket é fechado.",
            },
            {
              es: "Registro de mensajes eliminados, si el servidor lo tiene activado.",
              en: "Deleted message log, if the server has it enabled.",
              pt: "Registro de mensagens apagadas, se o servidor o tiver ativado.",
            },
          ],
        },
      ],
    },
    {
      id: "finalidades",
      t: { es: "Para qué los usa", en: "What it uses them for", pt: "Para que os usa" },
      b: [
        {
          ul: [
            {
              es: "Hacer funcionar los tickets, la verificación, la moderación y el resto de funciones activadas.",
              en: "To run tickets, verification, moderation and the other enabled features.",
              pt: "Fazer funcionar os tickets, a verificação, a moderação e os demais recursos ativados.",
            },
            {
              es: "Dejar registros al staff de cada servidor para que pueda revisar lo que pasa.",
              en: "To keep logs for each server's staff so they can review what happens.",
              pt: "Deixar registros para a equipe de cada servidor poder revisar o que acontece.",
            },
            {
              es: "Dar soporte y gestionar el servicio contratado por cada servidor.",
              en: "To provide support and manage the service purchased by each server.",
              pt: "Dar suporte e gerir o serviço contratado por cada servidor.",
            },
            {
              es: "Evitar abusos y mantener el bot seguro.",
              en: "To prevent abuse and keep the bot secure.",
              pt: "Evitar abusos e manter o bot seguro.",
            },
          ],
        },
        {
          p: {
            es: "No uso los datos para publicidad, no los vendo ni los cedo, y no hago perfiles de nadie.",
            en: "I don't use the data for advertising, I don't sell or share it, and I don't profile anyone.",
            pt: "Não uso os dados para publicidade, não os vendo nem os cedo, e não faço perfis de ninguém.",
          },
        },
      ],
    },
    {
      id: "base-legal",
      t: { es: "Base legal", en: "Legal basis", pt: "Base legal" },
      b: [
        {
          p: {
            es: "El interés legítimo de cada servidor y mío en moderar la comunidad, dar soporte y mantener la seguridad (artículo 6.1.f del RGPD) y, para los servidores clientes, la ejecución del servicio contratado (artículo 6.1.b del RGPD).",
            en: "The legitimate interest of each server and myself in moderating the community, providing support and keeping things secure (Article 6(1)(f) GDPR) and, for client servers, the performance of the purchased service (Article 6(1)(b) GDPR).",
            pt: "O interesse legítimo de cada servidor e meu em moderar a comunidade, dar suporte e manter a segurança (artigo 6.1.f do RGPD) e, para os servidores clientes, a execução do serviço contratado (artigo 6.1.b do RGPD).",
          },
        },
      ],
    },
    {
      id: "conservacion",
      t: { es: "Cuánto tiempo se conservan", en: "How long it's kept", pt: "Por quanto tempo são guardados" },
      b: [
        {
          ul: [
            {
              es: "Moderación automática: el texto se analiza al momento y no se guarda.",
              en: "Automatic moderation: the text is analysed on the spot and not stored.",
              pt: "Moderação automática: o texto é analisado na hora e não é guardado.",
            },
            {
              es: "Transcripciones de tickets: mientras el servicio siga activo en ese servidor, salvo que el servidor o tú pidáis borrarlas antes.",
              en: "Ticket transcripts: while the service remains active in that server, unless the server or you ask for them to be deleted sooner.",
              pt: "Transcrições de tickets: enquanto o serviço continuar ativo nesse servidor, a menos que o servidor ou você peçam para apagá-las antes.",
            },
            {
              es: "Advertencias, niveles, verificación y preferencias: mientras el bot siga en el servidor.",
              en: "Warnings, levels, verification and preferences: while the bot remains in the server.",
              pt: "Advertências, níveis, verificação e preferências: enquanto o bot continuar no servidor.",
            },
            {
              es: "Copias de mensajes eliminados: quedan en el canal de registros del propio servidor y las gestiona su staff.",
              en: "Copies of deleted messages: they stay in the server's own log channel and are managed by its staff.",
              pt: "Cópias de mensagens apagadas: ficam no canal de registros do próprio servidor e são geridas pela sua equipe.",
            },
            {
              es: "Cuando un servidor deja el servicio, sus datos se borran en un máximo de 30 días desde que lo pida.",
              en: "When a server leaves the service, its data is deleted within 30 days of its request.",
              pt: "Quando um servidor deixa o serviço, seus dados são apagados em no máximo 30 dias desde o pedido.",
            },
          ],
        },
      ],
    },
    {
      id: "destinatarios",
      t: { es: "Quién puede verlos", en: "Who can see them", pt: "Quem pode vê-los" },
      b: [
        {
          ul: [
            {
              es: "El staff del servidor donde ocurre: registros y transcripciones de ese servidor.",
              en: "The staff of the server where it happens: that server's logs and transcripts.",
              pt: "A equipe do servidor onde acontece: registros e transcrições desse servidor.",
            },
            {
              es: "Quien tenga el enlace de una transcripción: es una dirección larga y aleatoria que solo se envía al autor del ticket y al registro del staff.",
              en: "Anyone with a transcript's link: it's a long, random address only sent to the ticket's author and to the staff log.",
              pt: "Quem tiver o link de uma transcrição: é um endereço longo e aleatório enviado só ao autor do ticket e ao registro da equipe.",
            },
            {
              es: "Yo, como responsable del bot, para mantenimiento y soporte.",
              en: "Me, as the bot's controller, for maintenance and support.",
              pt: "Eu, como responsável pelo bot, para manutenção e suporte.",
            },
            {
              es: "Los proveedores que hacen falta para que funcione: Discord, la plataforma, y Google Cloud, donde se aloja el bot.",
              en: "The providers it needs to work: Discord, the platform, and Google Cloud, where the bot is hosted.",
              pt: "Os provedores necessários para funcionar: o Discord, a plataforma, e o Google Cloud, onde o bot está hospedado.",
            },
          ],
        },
        {
          p: {
            es: "No se ceden a nadie más, salvo que lo exija la ley.",
            en: "They aren't shared with anyone else unless required by law.",
            pt: "Não são cedidos a mais ninguém, salvo se a lei exigir.",
          },
        },
      ],
    },
    {
      id: "transferencias",
      t: { es: "Transferencias fuera de la UE", en: "Transfers outside the EU", pt: "Transferências fora da UE" },
      b: [
        {
          p: {
            es: "Discord y Google son empresas de Estados Unidos, así que los datos pueden tratarse fuera de la Unión Europea, con las garantías que ofrecen: el Marco de Privacidad de Datos UE-EE. UU. o las cláusulas contractuales tipo de la Comisión Europea.",
            en: "Discord and Google are US companies, so the data may be processed outside the European Union, with the safeguards they offer: the EU-US Data Privacy Framework or the European Commission's standard contractual clauses.",
            pt: "O Discord e o Google são empresas dos Estados Unidos, então os dados podem ser tratados fora da União Europeia, com as garantias que oferecem: o Quadro de Privacidade de Dados UE-EUA ou as cláusulas contratuais-tipo da Comissão Europeia.",
          },
        },
      ],
    },
    {
      id: "derechos",
      t: { es: "Tus derechos", en: "Your rights", pt: "Seus direitos" },
      b: [
        {
          p: {
            es: "Puedes pedir acceso, rectificación, borrado, oposición, limitación y portabilidad de tus datos escribiendo a mi correo. Indica tu ID de Discord y el servidor. Te respondo en un mes como máximo.",
            en: "You can ask for access, rectification, erasure, objection, restriction and portability of your data by writing to my email. Include your Discord ID and the server. I'll reply within one month at most.",
            pt: "Você pode pedir acesso, retificação, exclusão, oposição, limitação e portabilidade dos seus dados escrevendo para o meu e-mail. Informe seu ID do Discord e o servidor. Respondo em no máximo um mês.",
          },
        },
        {
          p: {
            es: "Los mensajes copiados en los canales de registros de un servidor también los puede borrar su staff.",
            en: "Messages copied to a server's log channels can also be deleted by its staff.",
            pt: "As mensagens copiadas nos canais de registros de um servidor também podem ser apagadas pela sua equipe.",
          },
        },
        {
          p: {
            es: "Si no estás conforme con mi respuesta, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).",
            en: "If you're not satisfied with my reply, you can complain to the Spanish Data Protection Agency (aepd.es).",
            pt: "Se não concordar com minha resposta, você pode reclamar perante a Agência Espanhola de Proteção de Dados (aepd.es).",
          },
        },
        { correo: true },
      ],
    },
    {
      id: "seguridad",
      t: { es: "Cómo se protegen", en: "How they're protected", pt: "Como são protegidos" },
      b: [
        {
          p: {
            es: "El bot y sus datos están en un servidor privado con acceso restringido, el token del bot es secreto y las transcripciones se abren con enlaces aleatorios difíciles de adivinar.",
            en: "The bot and its data are on a private server with restricted access, the bot's token is secret and transcripts open through random links that are hard to guess.",
            pt: "O bot e seus dados estão em um servidor privado com acesso restrito, o token do bot é secreto e as transcrições abrem com links aleatórios difíceis de adivinhar.",
          },
        },
      ],
    },
    {
      id: "menores",
      t: { es: "Menores de edad", en: "Minors", pt: "Menores de idade" },
      b: [
        {
          p: {
            es: "Para usar Discord hay que tener la edad mínima que exige Discord en tu país. El bot no está pensado para tratar datos de personas por debajo de esa edad.",
            en: "To use Discord you must meet the minimum age Discord requires in your country. The bot isn't meant to process data of people below that age.",
            pt: "Para usar o Discord é preciso ter a idade mínima que o Discord exige no seu país. O bot não foi pensado para tratar dados de pessoas abaixo dessa idade.",
          },
        },
      ],
    },
    {
      id: "cambios",
      t: { es: "Cambios en esta política", en: "Changes to this policy", pt: "Alterações nesta política" },
      b: [
        {
          p: {
            es: "Si cambio esta política, actualizo la fecha de arriba. Si el cambio es importante, lo aviso en el servidor de Discord de antonioooj.dev.",
            en: "If I change this policy, I'll update the date above. If the change is important, I'll announce it on the antonioooj.dev Discord server.",
            pt: "Se eu alterar esta política, atualizo a data acima. Se a alteração for importante, aviso no servidor do Discord da antonioooj.dev.",
          },
        },
      ],
    },
  ],
  otros: [enlaceTerminos, enlaceWeb, enlaceServicio],
};

// ─────────────────────────────────────────────────────────────
//  Condiciones del servicio
// ─────────────────────────────────────────────────────────────
export const terminos: DocLegal = {
  eyebrow: "~/bot/terminos",
  titulo: enlaceTerminos.t,
  descripcion: {
    es: "Condiciones de uso del bot de Discord antonioooj.dev: quién puede usarlo, el servicio para servidores, uso aceptable y responsabilidades.",
    en: "Terms of use of the antonioooj.dev Discord bot: who can use it, the service for servers, acceptable use and responsibilities.",
    pt: "Condições de uso do bot do Discord antonioooj.dev: quem pode usá-lo, o serviço para servidores, uso aceitável e responsabilidades.",
  },
  lead: {
    es: "Las normas para usar el bot de Discord «antonioooj.dev» (AJ Bot), tanto si eres miembro de un servidor donde está como si lo has contratado para el tuyo.",
    en: "The rules for using the «antonioooj.dev» Discord bot (AJ Bot), whether you're a member of a server it's in or you've purchased it for your own.",
    pt: "As regras para usar o bot do Discord «antonioooj.dev» (AJ Bot), seja você membro de um servidor onde ele está ou tenha contratado para o seu.",
  },
  secciones: [
    {
      id: "que-es",
      t: { es: "Qué es y aceptación", en: "What it is and acceptance", pt: "O que é e aceitação" },
      b: [
        {
          p: {
            es: "«antonioooj.dev» (AJ Bot) es un bot de Discord desarrollado y alojado por AntonioooJ Dev. Ofrece tickets, verificación, moderación, registros y otras funciones que se configuran para cada servidor.",
            en: "«antonioooj.dev» (AJ Bot) is a Discord bot developed and hosted by AntonioooJ Dev. It offers tickets, verification, moderation, logs and other features configured for each server.",
            pt: "«antonioooj.dev» (AJ Bot) é um bot do Discord desenvolvido e hospedado por AntonioooJ Dev. Oferece tickets, verificação, moderação, registros e outros recursos configurados para cada servidor.",
          },
        },
        {
          p: {
            es: "Al añadir el bot a un servidor o usar sus funciones aceptas estas condiciones, además de las Condiciones del servicio y las Directrices de la comunidad de Discord.",
            en: "By adding the bot to a server or using its features you accept these terms, as well as Discord's Terms of Service and Community Guidelines.",
            pt: "Ao adicionar o bot a um servidor ou usar seus recursos, você aceita estas condições, além dos Termos de Serviço e das Diretrizes da Comunidade do Discord.",
          },
        },
      ],
    },
    {
      id: "quien",
      t: { es: "Quién puede usarlo", en: "Who can use it", pt: "Quem pode usá-lo" },
      b: [
        {
          ul: [
            {
              es: "El bot solo funciona en servidores autorizados. Si se añade a un servidor sin autorización, sale de él automáticamente.",
              en: "The bot only works in authorised servers. If it's added to a server without authorisation, it leaves automatically.",
              pt: "O bot só funciona em servidores autorizados. Se for adicionado a um servidor sem autorização, ele sai automaticamente.",
            },
            {
              es: "Tienes que cumplir la edad mínima que exige Discord en tu país.",
              en: "You must meet the minimum age Discord requires in your country.",
              pt: "Você precisa ter a idade mínima que o Discord exige no seu país.",
            },
          ],
        },
      ],
    },
    {
      id: "servicio",
      t: { es: "El servicio para servidores", en: "The service for servers", pt: "O serviço para servidores" },
      b: [
        {
          ul: [
            {
              es: "El servicio es siempre el mismo bot configurado para tu servidor: nombre, avatar, colores, paneles y los módulos que elijas. El código no se entrega: lo alojo y lo mantengo yo.",
              en: "The service is always the same bot configured for your server: name, avatar, colours, panels and the modules you choose. The code isn't handed over: I host and maintain it.",
              pt: "O serviço é sempre o mesmo bot configurado para o seu servidor: nome, avatar, cores, painéis e os módulos que você escolher. O código não é entregue: eu hospedo e mantenho.",
            },
            {
              es: "El precio y lo que incluye están en la página del servicio de bots de Discord. Se paga por meses y por adelantado.",
              en: "The price and what it includes are on the Discord bot service page. It's paid monthly and in advance.",
              pt: "O preço e o que inclui estão na página do serviço de bots do Discord. É pago por mês e adiantado.",
            },
            {
              es: "Si un pago no llega a tiempo, el bot puede quedar suspendido en ese servidor hasta que se regularice.",
              en: "If a payment doesn't arrive on time, the bot may be suspended in that server until it's settled.",
              pt: "Se um pagamento não chegar a tempo, o bot pode ficar suspenso nesse servidor até ser regularizado.",
            },
          ],
        },
        { enlace: enlaceServicio },
      ],
    },
    {
      id: "uso",
      t: { es: "Uso aceptable", en: "Acceptable use", pt: "Uso aceitável" },
      b: [
        {
          ul: [
            {
              es: "No uses el bot para hacer spam, acosar ni para nada que incumpla la ley o las normas de Discord.",
              en: "Don't use the bot to spam, harass or for anything that breaks the law or Discord's rules.",
              pt: "Não use o bot para fazer spam, assediar nem para nada que viole a lei ou as regras do Discord.",
            },
            {
              es: "No intentes saturarlo, engañarlo, aprovechar sus fallos ni acceder a datos de otros servidores.",
              en: "Don't try to overload it, trick it, exploit its bugs or access other servers' data.",
              pt: "Não tente sobrecarregá-lo, enganá-lo, explorar suas falhas nem acessar dados de outros servidores.",
            },
            {
              es: "No copies el bot, no lo revendas ni lo hagas pasar por tuyo.",
              en: "Don't copy the bot, resell it or pass it off as your own.",
              pt: "Não copie o bot, não o revenda nem o faça passar por seu.",
            },
          ],
        },
      ],
    },
    {
      id: "servidores",
      t: { es: "Responsabilidad de cada servidor", en: "Each server's responsibility", pt: "Responsabilidade de cada servidor" },
      b: [
        {
          ul: [
            {
              es: "Los administradores de cada servidor deciden cómo lo usan: las normas, las sanciones y los registros que activan. Deben informar de ello a sus miembros.",
              en: "Each server's administrators decide how they use it: the rules, the sanctions and the logs they enable. They must inform their members about it.",
              pt: "Os administradores de cada servidor decidem como o usam: as regras, as sanções e os registros que ativam. Devem informar seus membros sobre isso.",
            },
            {
              es: "Las decisiones de moderación (advertencias, aislamientos, expulsiones) son del staff del servidor, aunque se apliquen con el bot.",
              en: "Moderation decisions (warnings, timeouts, kicks) belong to the server's staff, even when applied through the bot.",
              pt: "As decisões de moderação (advertências, isolamentos, expulsões) são da equipe do servidor, mesmo quando aplicadas com o bot.",
            },
          ],
        },
      ],
    },
    {
      id: "disponibilidad",
      t: { es: "Disponibilidad y cambios", en: "Availability and changes", pt: "Disponibilidade e alterações" },
      b: [
        {
          ul: [
            {
              es: "Intento que el bot funcione siempre, pero no puedo garantizarlo al 100 %: puede haber cortes por mantenimiento o por fallos de Discord o del alojamiento.",
              en: "I try to keep the bot running at all times, but I can't guarantee it 100 %: there may be outages for maintenance or due to Discord or hosting failures.",
              pt: "Tento que o bot funcione sempre, mas não posso garantir 100 %: pode haver interrupções por manutenção ou por falhas do Discord ou da hospedagem.",
            },
            {
              es: "Las funciones pueden cambiar, mejorar o quitarse. Si un cambio afecta a lo contratado, se avisa antes.",
              en: "Features may change, improve or be removed. If a change affects what you've purchased, you'll be told beforehand.",
              pt: "Os recursos podem mudar, melhorar ou ser removidos. Se uma alteração afetar o que foi contratado, é avisado antes.",
            },
          ],
        },
      ],
    },
    {
      id: "responsabilidad",
      t: { es: "Limitación de responsabilidad", en: "Limitation of liability", pt: "Limitação de responsabilidade" },
      b: [
        {
          p: {
            es: "El bot se ofrece tal cual. En la medida en que la ley lo permita, no respondo de daños indirectos ni de pérdidas de datos o de beneficios derivados de su uso o de que no esté disponible.",
            en: "The bot is provided as is. To the extent permitted by law, I'm not liable for indirect damages or for loss of data or profits arising from its use or unavailability.",
            pt: "O bot é oferecido como está. Na medida em que a lei permitir, não respondo por danos indiretos nem por perdas de dados ou de lucros decorrentes do seu uso ou indisponibilidade.",
          },
        },
      ],
    },
    {
      id: "suspension",
      t: { es: "Suspensión y baja", en: "Suspension and cancellation", pt: "Suspensão e cancelamento" },
      b: [
        {
          ul: [
            {
              es: "Puedo suspender el bot o sacarlo de un servidor que incumpla estas condiciones o las normas de Discord.",
              en: "I may suspend the bot or remove it from a server that breaks these terms or Discord's rules.",
              pt: "Posso suspender o bot ou retirá-lo de um servidor que viole estas condições ou as regras do Discord.",
            },
            {
              es: "Puedes dejar de usarlo cuando quieras expulsándolo del servidor. Para dar de baja el servicio y borrar los datos, escríbeme.",
              en: "You can stop using it whenever you want by kicking it from the server. To cancel the service and delete the data, write to me.",
              pt: "Você pode deixar de usá-lo quando quiser expulsando-o do servidor. Para cancelar o serviço e apagar os dados, escreva para mim.",
            },
          ],
        },
      ],
    },
    {
      id: "propiedad",
      t: { es: "Propiedad intelectual", en: "Intellectual property", pt: "Propriedade intelectual" },
      b: [
        {
          p: {
            es: "El bot, su código, su diseño y su nombre son de AntonioooJ Dev. Lo que publicáis en vuestro servidor sigue siendo vuestro.",
            en: "The bot, its code, its design and its name belong to AntonioooJ Dev. What you post on your server remains yours.",
            pt: "O bot, seu código, seu design e seu nome pertencem a AntonioooJ Dev. O que vocês publicam no seu servidor continua sendo de vocês.",
          },
        },
      ],
    },
    {
      id: "privacidad",
      t: { es: "Privacidad", en: "Privacy", pt: "Privacidade" },
      b: [
        {
          p: {
            es: "Cómo trata el bot los datos se explica en su política de privacidad.",
            en: "How the bot handles data is explained in its privacy policy.",
            pt: "Como o bot trata os dados é explicado na sua política de privacidade.",
          },
        },
        { enlace: enlacePrivacidad },
      ],
    },
    {
      id: "cambios",
      t: { es: "Cambios en estas condiciones", en: "Changes to these terms", pt: "Alterações nestas condições" },
      b: [
        {
          p: {
            es: "Si cambio estas condiciones, actualizo la fecha de arriba. Si el cambio es importante, lo aviso en el servidor de Discord de antonioooj.dev y a los servidores clientes.",
            en: "If I change these terms, I'll update the date above. If the change is important, I'll announce it on the antonioooj.dev Discord server and to client servers.",
            pt: "Se eu alterar estas condições, atualizo a data acima. Se a alteração for importante, aviso no servidor do Discord da antonioooj.dev e aos servidores clientes.",
          },
        },
      ],
    },
    {
      id: "ley",
      t: { es: "Ley aplicable y contacto", en: "Governing law and contact", pt: "Lei aplicável e contato" },
      b: [
        {
          p: {
            es: "Estas condiciones se rigen por la legislación española. Si eres consumidor, conservas los derechos que te da la ley de tu país de residencia. Para cualquier duda, escribe a:",
            en: "These terms are governed by Spanish law. If you're a consumer, you keep the rights the law of your country of residence gives you. For any question, write to:",
            pt: "Estas condições regem-se pela legislação espanhola. Se você é consumidor, mantém os direitos que a lei do seu país de residência lhe dá. Para qualquer dúvida, escreva para:",
          },
        },
        { correo: true },
      ],
    },
  ],
  otros: [enlacePrivacidad, enlaceServicio],
};
