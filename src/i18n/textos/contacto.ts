// /contacto: página, formulario (src/components/ContactForm.astro) y sus mensajes
// (src/scripts/contact.ts). Los valores que se envían siguen en español: solo cambia lo que se ve.
import type { Trad } from "../dict";

export const contacto: Record<string, Trad> = {
  "Cuéntame tu proyecto web y te respondo en menos de 24 horas con una propuesta sin compromiso.": {
    en: "Tell me about your web project and I'll reply in under 24 hours with a no-obligation proposal.",
    pt: "Conte seu projeto web e respondo em menos de 24 horas com uma proposta sem compromisso.",
    fr: "Parlez-moi de votre projet web et je vous réponds en moins de 24 heures avec une proposition sans engagement.",
  },
  "Hablemos de tu proyecto": { en: "Let's talk about your project", pt: "Vamos falar do seu projeto", fr: "Parlons de votre projet" },
  "Rellena el formulario con lo que sepas: no hace falta tenerlo todo claro. Te respondo en menos de 24 h y, si encaja, agendamos una llamada gratuita.": {
    en: "Fill in the form with whatever you know: you don't need to have it all figured out. I'll reply in under 24 h and, if it's a fit, we'll book a free call.",
    pt: "Preencha o formulário com o que souber: não precisa ter tudo claro. Respondo em menos de 24 h e, se fizer sentido, marcamos uma ligação gratuita.",
    fr: "Remplissez le formulaire avec ce que vous savez : pas besoin d'avoir tout défini. Je réponds en moins de 24 h et, si ça colle, on fixe un appel gratuit.",
  },
  "// qué pasa después": { en: "// what happens next", pt: "// o que acontece depois", fr: "// la suite" },
  "// chat directo": { en: "// live chat", pt: "// chat direto", fr: "// chat en direct" },
  "// prefieres email": { en: "// prefer email", pt: "// prefere e-mail", fr: "// vous préférez l'e-mail" },
  "// redes": { en: "// social", pt: "// redes", fr: "// réseaux" },
  "Entra con Discord y escríbeme por el chat: la conversación queda guardada.": {
    en: "Sign in with Discord and message me in the chat: the conversation is saved.",
    pt: "Entre com o Discord e me escreva pelo chat: a conversa fica salva.",
    fr: "Connectez-vous avec Discord et écrivez-moi dans le chat : la conversation est enregistrée.",
  },

  // ── formulario ──
  "Empresa o proyecto": { en: "Company or project", pt: "Empresa ou projeto", fr: "Entreprise ou projet" },
  "(opcional)": { en: "(optional)", pt: "(opcional)", fr: "(facultatif)" },
  "¿Qué necesitas?": { en: "What do you need?", pt: "Do que você precisa?", fr: "De quoi avez-vous besoin ?" },
  "Bot de Discord": { en: "Discord bot", pt: "Bot de Discord", fr: "Bot Discord" },
  Otro: { en: "Other", pt: "Outro", fr: "Autre" },
  "Presupuesto aproximado": { en: "Approximate budget", pt: "Orçamento aproximado", fr: "Budget approximatif" },
  "Selecciona…": { en: "Select…", pt: "Selecione…", fr: "Sélectionner…" },
  "Aún no lo sé": { en: "Not sure yet", pt: "Ainda não sei", fr: "Je ne sais pas encore" },
  "¿Para cuándo?": { en: "By when?", pt: "Para quando?", fr: "Pour quand ?" },
  "Lo antes posible": { en: "As soon as possible", pt: "O quanto antes", fr: "Dès que possible" },
  "1 mes": { en: "1 month", pt: "1 mês", fr: "1 mois" },
  "2–3 meses": { en: "2–3 months", pt: "2–3 meses", fr: "2–3 mois" },
  "Sin prisa": { en: "No rush", pt: "Sem pressa", fr: "Pas pressé" },
  "Qué hace tu negocio, qué quieres conseguir, si tienes web actual, ejemplos que te gusten…": {
    en: "What your business does, what you want to achieve, whether you have a website now, examples you like…",
    pt: "O que seu negócio faz, o que você quer alcançar, se já tem site, exemplos de que gosta…",
    fr: "Ce que fait votre entreprise, ce que vous voulez obtenir, si vous avez déjà un site, des exemples qui vous plaisent…",
  },
  "He leído y acepto la": { en: "I have read and accept the", pt: "Li e aceito a", fr: "J'ai lu et j'accepte la" },
  "política de privacidad": { en: "privacy policy", pt: "política de privacidade", fr: "politique de confidentialité" },
  "Enviar proyecto": { en: "Send project", pt: "Enviar projeto", fr: "Envoyer le projet" },
  "Dime tu nombre.": { en: "Tell me your name.", pt: "Diga seu nome.", fr: "Indiquez votre nom." },
  "Revisa el email.": { en: "Check your email address.", pt: "Confira o e-mail.", fr: "Vérifiez votre adresse e-mail." },
  "Elige un tipo de proyecto.": { en: "Choose a project type.", pt: "Escolha um tipo de projeto.", fr: "Choisissez un type de projet." },
  "Cuéntame un poco más (mín. 20 caracteres).": { en: "Tell me a bit more (min. 20 characters).", pt: "Conte um pouco mais (mín. 20 caracteres).", fr: "Dites-m'en un peu plus (20 caractères min.)." },
  "Necesito tu consentimiento.": { en: "I need your consent.", pt: "Preciso do seu consentimento.", fr: "J'ai besoin de votre consentement." },
  "Se ha abierto tu cliente de correo con el mensaje listo para enviar.": {
    en: "Your email app has opened with the message ready to send.",
    pt: "Seu aplicativo de e-mail foi aberto com a mensagem pronta para enviar.",
    fr: "Votre application de messagerie s'est ouverte avec le message prêt à envoyer.",
  },
  "Enviando…": { en: "Sending…", pt: "Enviando…", fr: "Envoi…" },
};
