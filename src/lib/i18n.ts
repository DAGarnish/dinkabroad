// Copy shared by every page (header, footer, the common sections and the enquiry
// form). Page-specific copy lives in each page. en-US only overrides the few
// strings that differ from British English.

import { algarveLive } from "@/lib/site";

export type Lang = "en-GB" | "en-US" | "es" | "fr" | "de" | "nl";

// The language versions of the site (en-GB and en-US are both "en").
export type Site = "en" | "es" | "fr" | "de" | "nl";

export const languages: {
  site: Site;
  label: string;
  short: string;
  htmlLang: string;
  ogLocale: string;
  numberLocale?: string;
}[] = [
  { site: "en", label: "English", short: "EN", htmlLang: "en-GB", ogLocale: "en_GB" },
  { site: "es", label: "Español", short: "ES", htmlLang: "es-ES", ogLocale: "es_ES", numberLocale: "es-ES" },
  { site: "fr", label: "Français", short: "FR", htmlLang: "fr-FR", ogLocale: "fr_FR", numberLocale: "fr-FR" },
  { site: "de", label: "Deutsch", short: "DE", htmlLang: "de-DE", ogLocale: "de_DE", numberLocale: "de-DE" },
  { site: "nl", label: "Nederlands", short: "NL", htmlLang: "nl-NL", ogLocale: "nl_NL", numberLocale: "nl-NL" },
];

export function siteOf(lang: Lang): Site {
  return lang === "en-GB" || lang === "en-US" ? "en" : lang;
}

export function language(lang: Lang) {
  return languages.find((l) => l.site === siteOf(lang))!;
}

export type RetreatChoice = "Local Dink" | "Long-Haul Lob";
/** Where the retreat runs. Only the English site offers a choice for now, as the newer destination pages are English only. */
export type Destination = "Costa Daurada" | "Costa del Sol" | "Algarve";

const en = {
  home: "/",
  homeLabel: "Home",
  nav: [
    { href: "/pickleball-holiday-barcelona", label: "Local Dink" },
    { href: "/pickleball-vacation-barcelona", label: "Long-Haul Lob" },
    { href: "/#coma-ruga", label: "Coma-ruga" },
    { href: "/#hotel", label: "Luxury hotel" },
    { href: "/#faq", label: "FAQ" },
    { href: "/blog", label: "Blog" },
  ],
  headerCta: "Get the info",
  openMenu: "Open menu",
  homeAria: "Dink Abroad home",
  footer: {
    about:
      "Small-group pickleball retreats in Coma-ruga on the Costa Daurada, one hour by scenic train from Barcelona.",
    retreats: "Retreats",
    links: [
      { href: "/pickleball-holiday-barcelona", label: "Local Dink: pickleball holiday (UK & Europe)" },
      { href: "/pickleball-vacation-barcelona", label: "Long-Haul Lob: pickleball vacation (USA & Canada)" },
      { href: "/pickleball-holiday-costa-del-sol", label: "Coming soon: pickleball holiday on the Costa del Sol" },
      ...(algarveLive
        ? [{ href: "/pickleball-holiday-algarve", label: "Coming soon: pickleball holiday on the Algarve & Seville" }]
        : []),
      { href: "/blog", label: "Blog: pickleball travel guides" },
    ],
    baseCamp: "Base camp",
    country: "Spain",
    rights: "© 2026 Dink Abroad. All rights reserved.",
    credits: "Photo credits",
  },
  switcherAria: "Language",
  hero: {
    completeFrom: "Complete package from",
    cta: "Connect with us",
    seeIncluded: "See what’s included",
  },
  pricing: {
    eyebrow: "Pricing",
    title: "What does it cost?",
    included: "Included",
    notIncluded: "Not included:",
    cta: "Yes, send me all the info",
  },
  card: { from: "From", pp: "p.p.", explore: "Explore the trip →" },
  fx: {
    rates: "rates",
    approx: "approx. rates",
    converted: "Prices are set in euros, so this price changes with the exchange rate.",
    dateLocale: "en-GB",
  },
  comaRuga: {
    imageAlt: "The bay at Coma-ruga with calm turquoise water and the town behind the beach",
    gettingHere: "Getting here",
    depart: "depart",
    alongCoast: "Along the Garraf coast",
    duration: "≈ 1 hr, direct",
    arrive: "arrive",
    eyebrow: "The destination",
    titleBefore: "Coma-ruga: Barcelona’s ",
    titleEm: "quieter",
    titleAfter: " coast",
    intro:
      "Coma-ruga sits on the Costa Daurada (the Golden Coast), with wide sandy beaches, palm-lined promenades and a relaxed Catalan pace. You get the sun and sea without the city crowds, and Barcelona is still close enough for a day out.",
    facts: [
      ["1 hour", "Direct, scenic train from central Barcelona, hugging the coastline"],
      ["Beachfront", "Our hotel is steps from the sand on Coma-ruga beach"],
      ["30 km", "To Roman Tarragona, a UNESCO World Heritage city"],
      ["Penedès", "Catalonia's cava country is right on the doorstep"],
    ],
  },
  hotel: {
    eyebrow: "Your base",
    titleBefore: "Estival Maramar, a beachfront ",
    titleEm: "4★",
    titleAfter: " hotel",
    intro:
      "A modern, beautifully kept hotel on the seafront at Coma-ruga, on the luxury end of 4-star, rated “Superb” by more than 900 guests on Booking.com. After a morning on court, the rooftop pool is calling.",
    imageAlt: "Hotels and palm trees along the seafront at Coma-ruga beach",
    website: "Visit the hotel’s website",
    features: [
      ["Right on the beach", "Step straight from the hotel onto the sand of Coma-ruga beach."],
      ["Rooftop pool", "An adults-only rooftop pool and lounge with views over the Mediterranean."],
      ["Spa & wellness", "Sauna, steam room, hydrotherapy and massages for tired pickleball legs."],
      ["Two restaurants", "A Mediterranean buffet and an à la carte restaurant for dinner."],
      ["Balcony rooms", "Bright, spacious, air-conditioned rooms, many with sea views."],
      ["Fitness centre", "Warm up, cool down or squeeze in an extra session."],
    ],
  },
  groups: {
    eyebrow: "Bring your own group",
    title: "Private pickleball trips for clubs, companies & groups",
    intro: "Clubs, coaches, companies and friends: we can build a private pickleball trip around your group, your dates and your level.",
    contact: "Contact us",
    cards: [
      ["I’m a coach", "I want to take my students away for a week of focused training, match play and sunshine, with courts, hotel and logistics handled."],
      ["We’re a group of friends", "We want our own pickleball holiday by the sea: our dates, our level, and someone else sorting the details."],
      ["I’m a company", "I’m looking for a team-building trip that mixes sport, Mediterranean food and time together away from the office."],
      ["I’m a travel agency", "I want to offer my clients a hosted pickleball holiday on the Barcelona coast, with a beachfront 4★ hotel."],
      ["I’m a club", "I want to organise a club trip, training camp or tour for our members, with coaching and friendly matches against local Catalan players."],
      ["I’m an event organiser", "I want to run a tournament, camp or pickleball event on the Costa Daurada, with courts, accommodation and local partners in place."],
    ],
  },
  enquiry: {
    eyebrow: "Limited spots · max 16 players",
    bullets: ["Full programme, dates and pricing", "Personal reply within 24 hours", "No commitment, no spam"],
    whatsapp: "Prefer to chat? Message us on WhatsApp",
    whatsappMessage: "Hi Dink Abroad! I'd like to know more about your pickleball trips.",
  },
  form: {
    firstName: "First name",
    lastName: "Last name",
    email: "Email address",
    countryCode: "Country code",
    phone: "Phone number",
    retreat: "Retreat",
    whichRetreat: "Which retreat?",
    notSure: "Not sure yet",
    level: "Playing level",
    yourLevel: "Your level",
    levels: ["New to pickleball", "Beginner (2.0–2.5)", "Intermediate (3.0–3.5)", "Advanced (4.0+)"],
    people: "Number of people",
    howMany: "How many of you?",
    groupSizes: ["Just me", "2 of us", "3–4 of us", "5+ (group or club)"],
    anythingElse: "Anything else?",
    message: "Anything we should know? (optional)",
    sending: "Sending…",
    submit: "Send me all the info",
    smallPrint: "🔒 No commitment · no spam · your details stay with us",
    thanksFallback: "Thanks, we'll be in touch.",
    inbox: "Keep an eye on your inbox (and your spam folder, just in case).",
    toast: "Your enquiry has been sent. We'll reply soon!",
    startDates: "Preferred start dates (optional)",
    startDatesHelp: "Every trip starts on a Friday. Tap every date that works for you, and double-tap your favourites in order of preference.",
    startDatesAny: "Works for me",
    startDatesPreferred: "Preference",
    startDatesClear: "Clear dates",
    startDatesBooked: "Fully booked",
  },
};

export type Ui = typeof en;

// British English words and their US forms. Page titles and descriptions are
// not converted, so "holiday" stays there for UK searches.
const UK_TO_US: Record<string, string> = {
  centre: "center",
  programme: "program",
  Programme: "Program",
  enquiry: "inquiry",
  Enquiry: "Inquiry",
  enquiries: "inquiries",
  enquire: "inquire",
  Enquire: "Inquire",
  travellers: "travelers",
  Travellers: "Travelers",
  favourite: "favorite",
  favourites: "favorites",
  grey: "gray",
  colours: "colors",
  licence: "license",
  licences: "licenses",
  amphitheatre: "amphitheater",
  holiday: "vacation",
  holidays: "vacations",
  Holiday: "Vacation",
  Holidays: "Vacations",
  // Common in blog posts.
  colour: "color",
  Colour: "Color",
  flavour: "flavor",
  flavours: "flavors",
  centres: "centers",
  organise: "organize",
  organised: "organized",
  organising: "organizing",
  realise: "realize",
  practise: "practice",
  practising: "practicing",
  travelling: "traveling",
  traveller: "traveler",
  metres: "meters",
  kilometres: "kilometers",
  cosy: "cozy",
  defence: "defense",
  offence: "offense",
};
const UK_WORDS = new RegExp(`\\b(${Object.keys(UK_TO_US).join("|")})\\b`, "g");

/** English copy is written in British English; this returns it in the visitor's English. */
/** English pages are prebuilt twice, under app/(en)/[eng]: "uk" (British) and "us" (US). src/proxy.ts picks one per visitor. */
export const ENGLISH_VARIANTS = ["uk", "us"] as const;

export function englishLang(eng: string): Lang {
  return eng === "uk" ? "en-GB" : "en-US";
}

export function spell(text: string, lang: Lang): string {
  return lang === "en-US" ? text.replace(UK_WORDS, (word) => UK_TO_US[word]) : text;
}

/** Deep US conversion of a dictionary; links and ids are left as they are. */
function usify<T>(value: T): T {
  if (typeof value === "string") return spell(value, "en-US") as T;
  if (Array.isArray(value)) return value.map(usify) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, k === "href" || k === "id" ? v : usify(v)]),
    ) as T;
  }
  return value;
}

const enUS: Ui = {
  ...usify(en),
  fx: { ...en.fx, dateLocale: "en-US" },
};

const es: Ui = {
  home: "/es",
  homeLabel: "Inicio",
  nav: [
    { href: "/es/vacaciones-pickleball-barcelona", label: "Local Dink" },
    { href: "/es/viaje-pickleball-barcelona", label: "Long-Haul Lob" },
    { href: "/es#coma-ruga", label: "Coma-ruga" },
    { href: "/es#hotel", label: "Hotel de lujo" },
    { href: "/es#faq", label: "Preguntas" },
  ],
  headerCta: "Pide información",
  openMenu: "Abrir menú",
  homeAria: "Inicio de Dink Abroad",
  footer: {
    about:
      "Retiros de pickleball en grupos reducidos en Coma-ruga, en la Costa Daurada, a una hora de Barcelona en un tren con vistas al mar.",
    retreats: "Retiros",
    links: [
      { href: "/es/vacaciones-pickleball-barcelona", label: "Local Dink: vacaciones de pickleball (5 días)" },
      { href: "/es/viaje-pickleball-barcelona", label: "Long-Haul Lob: viaje de pickleball (9 días)" },
    ],
    baseCamp: "Nuestra base",
    country: "España",
    rights: "© 2026 Dink Abroad. Todos los derechos reservados.",
    credits: "Créditos de las fotos",
  },
  switcherAria: "Idioma",
  hero: {
    completeFrom: "Paquete completo desde",
    cta: "Contacta con nosotros",
    seeIncluded: "Ver qué incluye",
  },
  pricing: {
    eyebrow: "Precio",
    title: "¿Cuánto cuesta?",
    included: "Incluye",
    notIncluded: "No incluye:",
    cta: "Sí, quiero toda la información",
  },
  card: { from: "Desde", pp: "p.p.", explore: "Ver el viaje →" },
  fx: {
    rates: "cambio del",
    approx: "cambio aproximado",
    converted: "Los precios se fijan en euros, así que este precio varía con el tipo de cambio.",
    dateLocale: "es-ES",
  },
  comaRuga: {
    imageAlt: "La bahía de Coma-ruga con el agua turquesa en calma y el pueblo detrás de la playa",
    gettingHere: "Cómo llegar",
    depart: "salida",
    alongCoast: "Por la costa del Garraf",
    duration: "≈ 1 h, directo",
    arrive: "llegada",
    eyebrow: "El destino",
    titleBefore: "Coma-ruga: la costa ",
    titleEm: "tranquila",
    titleAfter: " de Barcelona",
    intro:
      "Coma-ruga está en la Costa Daurada, con amplias playas de arena, paseos con palmeras y el ritmo relajado de Cataluña. Tienes sol y mar sin las aglomeraciones de la ciudad, y Barcelona sigue estando lo bastante cerca para pasar el día.",
    facts: [
      ["1 hora", "En tren directo desde el centro de Barcelona, bordeando la costa"],
      ["Primera línea", "Nuestro hotel está a pocos pasos de la arena de la playa de Coma-ruga"],
      ["30 km", "Hasta la Tarragona romana, Patrimonio de la Humanidad de la UNESCO"],
      ["Penedès", "La tierra del cava, a un paso"],
    ],
  },
  hotel: {
    eyebrow: "Tu base",
    titleBefore: "Estival Maramar, un hotel ",
    titleEm: "4★",
    titleAfter: " en primera línea de playa",
    intro:
      "Un hotel moderno y muy cuidado en el paseo marítimo de Coma-ruga, de la gama más alta de los 4 estrellas, valorado como «Fantástico» por más de 900 huéspedes en Booking.com. Después de una mañana en la pista, la piscina de la azotea te espera.",
    imageAlt: "Hoteles y palmeras en el paseo marítimo de la playa de Coma-ruga",
    website: "Visita la web del hotel",
    features: [
      ["En la misma playa", "Sales del hotel directamente a la arena de la playa de Coma-ruga."],
      ["Piscina en la azotea", "Piscina y zona chill-out solo para adultos con vistas al Mediterráneo."],
      ["Spa y bienestar", "Sauna, baño de vapor, hidroterapia y masajes para las piernas cansadas."],
      ["Dos restaurantes", "Un bufé mediterráneo y un restaurante a la carta para la cena."],
      ["Habitaciones con balcón", "Luminosas, amplias y con aire acondicionado; muchas con vistas al mar."],
      ["Gimnasio", "Para calentar, estirar o meter una sesión extra."],
    ],
  },
  groups: {
    eyebrow: "Trae a tu propio grupo",
    title: "Viajes de pickleball privados para clubes, empresas y grupos",
    intro: "Clubes, entrenadores, empresas y amigos: organizamos un viaje de pickleball privado a medida de tu grupo, tus fechas y tu nivel.",
    contact: "Contáctanos",
    cards: [
      ["Soy entrenador", "Quiero llevar a mis alumnos a una semana de entrenamiento, partidos y sol, con pistas, hotel y logística resueltos."],
      ["Somos un grupo de amigos", "Queremos nuestras propias vacaciones de pickleball junto al mar: nuestras fechas, nuestro nivel y que otro se ocupe de los detalles."],
      ["Soy una empresa", "Busco un viaje de team building que combine deporte, cocina mediterránea y tiempo juntos lejos de la oficina."],
      ["Soy una agencia de viajes", "Quiero ofrecer a mis clientes unas vacaciones de pickleball con anfitrión en la costa de Barcelona, en un hotel 4★ en primera línea."],
      ["Soy un club", "Quiero organizar un viaje, un campus o una gira para nuestros socios, con entrenamientos y partidos amistosos contra jugadores catalanes."],
      ["Organizo eventos", "Quiero celebrar un torneo, un campus o un evento de pickleball en la Costa Daurada, con pistas, alojamiento y socios locales ya listos."],
    ],
  },
  enquiry: {
    eyebrow: "Plazas limitadas · máx. 16 jugadores",
    bullets: ["Programa completo, fechas y precios", "Respuesta personal en 24 horas", "Sin compromiso y sin spam"],
    whatsapp: "¿Prefieres hablar? Escríbenos por WhatsApp",
    whatsappMessage: "¡Hola, Dink Abroad! Me gustaría saber más sobre vuestros viajes de pickleball.",
  },
  form: {
    firstName: "Nombre",
    lastName: "Apellidos",
    email: "Correo electrónico",
    countryCode: "Prefijo",
    phone: "Teléfono",
    retreat: "Retiro",
    whichRetreat: "¿Qué retiro?",
    notSure: "Aún no lo sé",
    level: "Nivel de juego",
    yourLevel: "Tu nivel",
    levels: ["Nuevo en el pickleball", "Principiante (2.0–2.5)", "Intermedio (3.0–3.5)", "Avanzado (4.0+)"],
    people: "Número de personas",
    howMany: "¿Cuántos sois?",
    groupSizes: ["Solo yo", "2 personas", "3–4 personas", "5+ (grupo o club)"],
    anythingElse: "¿Algo más?",
    message: "¿Algo que debamos saber? (opcional)",
    sending: "Enviando…",
    submit: "Envíame toda la información",
    smallPrint: "🔒 Sin compromiso · sin spam · tus datos no salen de aquí",
    thanksFallback: "Gracias, nos pondremos en contacto.",
    inbox: "Revisa tu bandeja de entrada (y la carpeta de spam, por si acaso).",
    toast: "Hemos recibido tu solicitud. ¡Te responderemos pronto!",
    startDates: "Fechas de inicio preferidas (opcional)",
    startDatesHelp: "Todos los viajes empiezan en viernes. Toca cada fecha que te venga bien y toca dos veces tus favoritas por orden de preferencia.",
    startDatesAny: "Me viene bien",
    startDatesPreferred: "Preferencia",
    startDatesClear: "Borrar fechas",
    startDatesBooked: "Completo",
  },
};

const fr: Ui = {
  home: "/fr",
  homeLabel: "Accueil",
  nav: [
    { href: "/fr/vacances-pickleball-barcelone", label: "Local Dink" },
    { href: "/fr/voyage-pickleball-barcelone", label: "Long-Haul Lob" },
    { href: "/fr#coma-ruga", label: "Coma-ruga" },
    { href: "/fr#hotel", label: "Hôtel de luxe" },
    { href: "/fr#faq", label: "FAQ" },
  ],
  headerCta: "Infos gratuites",
  openMenu: "Ouvrir le menu",
  homeAria: "Accueil Dink Abroad",
  switcherAria: "Langue",
  footer: {
    about:
      "Séjours de pickleball en petit groupe à Coma-ruga, sur la Costa Daurada, à une heure de Barcelone par un train longeant la mer.",
    retreats: "Séjours",
    links: [
      { href: "/fr/vacances-pickleball-barcelone", label: "Local Dink : vacances pickleball (5 jours)" },
      { href: "/fr/voyage-pickleball-barcelone", label: "Long-Haul Lob : voyage pickleball (9 jours)" },
    ],
    baseCamp: "Notre camp de base",
    country: "Espagne",
    rights: "© 2026 Dink Abroad. Tous droits réservés.",
    credits: "Crédits photos",
  },
  hero: {
    completeFrom: "Forfait complet à partir de",
    cta: "Contactez-nous",
    seeIncluded: "Voir ce qui est inclus",
  },
  pricing: {
    eyebrow: "Tarifs",
    title: "Combien ça coûte ?",
    included: "Inclus",
    notIncluded: "Non inclus :",
    cta: "Oui, envoyez-moi toutes les infos",
  },
  card: { from: "À partir de", pp: "/pers.", explore: "Découvrir le séjour →" },
  fx: {
    rates: "taux du",
    approx: "taux approximatifs",
    converted: "Les prix sont fixés en euros : ce montant varie donc avec le taux de change.",
    dateLocale: "fr-FR",
  },
  comaRuga: {
    imageAlt: "La baie de Coma-ruga, son eau turquoise et calme et la ville derrière la plage",
    gettingHere: "Comment venir",
    depart: "départ",
    alongCoast: "Le long de la côte du Garraf",
    duration: "≈ 1 h, direct",
    arrive: "arrivée",
    eyebrow: "La destination",
    titleBefore: "Coma-ruga : la côte ",
    titleEm: "paisible",
    titleAfter: " de Barcelone",
    intro:
      "Coma-ruga se trouve sur la Costa Daurada (la « Côte dorée »), avec de grandes plages de sable, des promenades bordées de palmiers et le rythme détendu de la Catalogne. Le soleil et la mer sans la foule de la ville, et Barcelone reste assez proche pour une journée d’excursion.",
    facts: [
      ["1 heure", "En train direct depuis le centre de Barcelone, le long du littoral"],
      ["Bord de mer", "Notre hôtel est à quelques pas du sable de la plage de Coma-ruga"],
      ["30 km", "Jusqu’à Tarragone la romaine, classée au patrimoine mondial de l’UNESCO"],
      ["Penedès", "Le pays du cava, juste à côté"],
    ],
  },
  hotel: {
    eyebrow: "Votre camp de base",
    titleBefore: "Estival Maramar, un hôtel ",
    titleEm: "4★",
    titleAfter: " les pieds dans l’eau",
    intro:
      "Un hôtel moderne et soigné sur le front de mer de Coma-ruga, dans le haut de gamme des 4 étoiles, noté « Superbe » par plus de 900 clients sur Booking.com. Après une matinée sur le terrain, la piscine sur le toit vous attend.",
    imageAlt: "Hôtels et palmiers sur le front de mer de la plage de Coma-ruga",
    website: "Voir le site de l’hôtel",
    features: [
      ["Sur la plage", "Vous sortez de l’hôtel directement sur le sable de la plage de Coma-ruga."],
      ["Piscine sur le toit", "Une piscine et un lounge réservés aux adultes, avec vue sur la Méditerranée."],
      ["Spa et bien-être", "Sauna, hammam, hydrothérapie et massages pour les jambes fatiguées."],
      ["Deux restaurants", "Un buffet méditerranéen et un restaurant à la carte pour le dîner."],
      ["Chambres avec balcon", "Lumineuses, spacieuses et climatisées, beaucoup avec vue sur la mer."],
      ["Salle de sport", "Pour s’échauffer, récupérer ou ajouter une séance."],
    ],
  },
  groups: {
    eyebrow: "Venez avec votre groupe",
    title: "Séjours pickleball privés pour clubs, entreprises et groupes",
    intro: "Clubs, coachs, entreprises ou amis : nous construisons un séjour pickleball privé autour de votre groupe, de vos dates et de votre niveau.",
    contact: "Contactez-nous",
    cards: [
      ["Je suis coach", "Je veux emmener mes élèves pour une semaine d’entraînement, de matchs et de soleil, avec terrains, hôtel et logistique gérés."],
      ["Nous sommes un groupe d’amis", "Nous voulons nos propres vacances pickleball au bord de la mer : nos dates, notre niveau, et quelqu’un d’autre pour les détails."],
      ["Je suis une entreprise", "Je cherche un séjour team building qui mêle sport, cuisine méditerranéenne et moments partagés loin du bureau."],
      ["Je suis une agence de voyages", "Je veux proposer à mes clients des vacances pickleball accompagnées sur la côte de Barcelone, dans un hôtel 4★ en bord de plage."],
      ["Je suis un club", "Je veux organiser un voyage, un stage ou une tournée pour nos membres, avec entraînements et matchs amicaux contre des joueurs catalans."],
      ["J’organise des événements", "Je veux organiser un tournoi, un stage ou un événement pickleball sur la Costa Daurada, avec terrains, hébergement et partenaires locaux en place."],
    ],
  },
  enquiry: {
    eyebrow: "Places limitées · 16 joueurs max.",
    bullets: ["Programme complet, dates et tarifs", "Réponse personnelle sous 24 heures", "Sans engagement, sans spam"],
    whatsapp: "Envie d’échanger ? Écrivez-nous sur WhatsApp",
    whatsappMessage: "Bonjour Dink Abroad ! J’aimerais en savoir plus sur vos séjours pickleball.",
  },
  form: {
    firstName: "Prénom",
    lastName: "Nom",
    email: "Adresse e-mail",
    countryCode: "Indicatif",
    phone: "Téléphone",
    retreat: "Séjour",
    whichRetreat: "Quel séjour ?",
    notSure: "Je ne sais pas encore",
    level: "Niveau de jeu",
    yourLevel: "Votre niveau",
    levels: ["Débutant complet", "Débutant (2.0–2.5)", "Intermédiaire (3.0–3.5)", "Avancé (4.0+)"],
    people: "Nombre de personnes",
    howMany: "Combien serez-vous ?",
    groupSizes: ["Moi seul(e)", "2 personnes", "3–4 personnes", "5+ (groupe ou club)"],
    anythingElse: "Autre chose ?",
    message: "Quelque chose à nous dire ? (facultatif)",
    sending: "Envoi…",
    submit: "Envoyez-moi toutes les infos",
    smallPrint: "🔒 Sans engagement · sans spam · vos données restent chez nous",
    thanksFallback: "Merci, nous revenons vers vous très vite.",
    inbox: "Surveillez votre boîte de réception (et vos spams, au cas où).",
    toast: "Votre demande a bien été envoyée. Nous vous répondons très vite !",
    startDates: "Dates de départ souhaitées (facultatif)",
    startDatesHelp: "Chaque séjour commence un vendredi. Touchez chaque date qui vous convient, puis touchez deux fois vos préférées par ordre de préférence.",
    startDatesAny: "Me convient",
    startDatesPreferred: "Préférence",
    startDatesClear: "Effacer les dates",
    startDatesBooked: "Complet",
  },
};

const de: Ui = {
  home: "/de",
  homeLabel: "Startseite",
  nav: [
    { href: "/de/pickleball-urlaub-barcelona", label: "Local Dink" },
    { href: "/de/pickleball-reise-barcelona", label: "Long-Haul Lob" },
    { href: "/de#coma-ruga", label: "Coma-ruga" },
    { href: "/de#hotel", label: "Luxushotel" },
    { href: "/de#faq", label: "FAQ" },
  ],
  headerCta: "Infos anfordern",
  openMenu: "Menü öffnen",
  homeAria: "Dink Abroad Startseite",
  switcherAria: "Sprache",
  footer: {
    about:
      "Pickleball-Reisen in kleinen Gruppen in Coma-ruga an der Costa Daurada, eine Stunde mit dem Zug entlang der Küste von Barcelona entfernt.",
    retreats: "Reisen",
    links: [
      { href: "/de/pickleball-urlaub-barcelona", label: "Local Dink: Pickleball-Urlaub (5 Tage)" },
      { href: "/de/pickleball-reise-barcelona", label: "Long-Haul Lob: Pickleball-Reise (9 Tage)" },
    ],
    baseCamp: "Unser Basislager",
    country: "Spanien",
    rights: "© 2026 Dink Abroad. Alle Rechte vorbehalten.",
    credits: "Bildnachweise",
  },
  hero: {
    completeFrom: "Komplettpaket ab",
    cta: "Kontaktieren Sie uns",
    seeIncluded: "Leistungen ansehen",
  },
  pricing: {
    eyebrow: "Preise",
    title: "Was kostet es?",
    included: "Inklusive",
    notIncluded: "Nicht inklusive:",
    cta: "Ja, schicken Sie mir alle Infos",
  },
  card: { from: "Ab", pp: "p. P.", explore: "Zur Reise →" },
  fx: {
    rates: "Kurs vom",
    approx: "ungefährer Kurs",
    converted: "Die Preise werden in Euro festgelegt, daher ändert sich dieser Betrag mit dem Wechselkurs.",
    dateLocale: "de-DE",
  },
  comaRuga: {
    imageAlt: "Die Bucht von Coma-ruga mit ruhigem, türkisfarbenem Wasser und dem Ort hinter dem Strand",
    gettingHere: "Anreise",
    depart: "Abfahrt",
    alongCoast: "Entlang der Garraf-Küste",
    duration: "≈ 1 Std., direkt",
    arrive: "Ankunft",
    eyebrow: "Das Reiseziel",
    titleBefore: "Coma-ruga: Barcelonas ",
    titleEm: "ruhigere",
    titleAfter: " Küste",
    intro:
      "Coma-ruga liegt an der Costa Daurada, der „Goldküste“, mit breiten Sandstränden, palmengesäumten Promenaden und entspanntem katalanischem Lebensgefühl. Sonne und Meer ohne Großstadttrubel, und Barcelona ist trotzdem nah genug für einen Tagesausflug.",
    facts: [
      ["1 Stunde", "Mit dem Direktzug vom Zentrum Barcelonas, immer an der Küste entlang"],
      ["Strandlage", "Unser Hotel liegt nur wenige Schritte vom Sandstrand von Coma-ruga entfernt"],
      ["30 km", "Bis ins römische Tarragona, UNESCO-Weltkulturerbe"],
      ["Penedès", "Kataloniens Cava-Region direkt vor der Haustür"],
    ],
  },
  hotel: {
    eyebrow: "Ihre Unterkunft",
    titleBefore: "Estival Maramar, ein ",
    titleEm: "4★",
    titleAfter: "-Hotel direkt am Strand",
    intro:
      "Ein modernes, top gepflegtes Hotel an der Strandpromenade von Coma-ruga, am luxuriösen Ende der 4-Sterne-Kategorie und von über 900 Gästen auf Booking.com mit „Hervorragend“ bewertet. Nach einem Vormittag auf dem Court wartet der Pool auf dem Dach.",
    imageAlt: "Hotels und Palmen an der Strandpromenade von Coma-ruga",
    website: "Zur Website des Hotels",
    features: [
      ["Direkt am Strand", "Vom Hotel geht es direkt auf den Sand des Strandes von Coma-ruga."],
      ["Pool auf dem Dach", "Pool und Lounge nur für Erwachsene mit Blick aufs Mittelmeer."],
      ["Spa & Wellness", "Sauna, Dampfbad, Hydrotherapie und Massagen für müde Pickleball-Beine."],
      ["Zwei Restaurants", "Ein mediterranes Buffet und ein À-la-carte-Restaurant fürs Abendessen."],
      ["Zimmer mit Balkon", "Hell, geräumig und klimatisiert, viele mit Meerblick."],
      ["Fitnessstudio", "Zum Aufwärmen, Auslaufen oder für eine Extra-Einheit."],
    ],
  },
  groups: {
    eyebrow: "Kommen Sie mit Ihrer Gruppe",
    title: "Private Pickleball-Reisen für Vereine, Firmen & Gruppen",
    intro: "Vereine, Trainer, Unternehmen und Freundeskreise: Wir stellen eine private Pickleball-Reise rund um Ihre Gruppe, Ihre Termine und Ihr Niveau zusammen.",
    contact: "Kontakt aufnehmen",
    cards: [
      ["Ich bin Trainer", "Ich möchte mit meinen Schülern eine Woche voller Training, Matches und Sonne verbringen, mit Plätzen, Hotel und Organisation aus einer Hand."],
      ["Wir sind ein Freundeskreis", "Wir wünschen uns unseren eigenen Pickleball-Urlaub am Meer: unsere Termine, unser Niveau, und jemand anderes kümmert sich um die Details."],
      ["Ich bin ein Unternehmen", "Ich suche eine Teambuilding-Reise, die Sport, mediterrane Küche und gemeinsame Zeit fern vom Büro verbindet."],
      ["Ich bin ein Reisebüro", "Ich möchte meinen Kunden einen betreuten Pickleball-Urlaub an der Küste von Barcelona anbieten, in einem 4★-Strandhotel."],
      ["Ich bin ein Verein", "Ich möchte eine Vereinsreise, ein Trainingslager oder eine Tour für unsere Mitglieder organisieren, mit Training und Freundschaftsspielen gegen katalanische Spieler."],
      ["Ich organisiere Events", "Ich möchte ein Turnier, Camp oder Pickleball-Event an der Costa Daurada veranstalten, mit Plätzen, Unterkunft und lokalen Partnern vor Ort."],
    ],
  },
  enquiry: {
    eyebrow: "Begrenzte Plätze · max. 16 Spieler",
    bullets: ["Komplettes Programm, Termine und Preise", "Persönliche Antwort innerhalb von 24 Stunden", "Unverbindlich und ohne Spam"],
    whatsapp: "Lieber chatten? Schreiben Sie uns auf WhatsApp",
    whatsappMessage: "Hallo Dink Abroad! Ich möchte gern mehr über Ihre Pickleball-Reisen erfahren.",
  },
  form: {
    firstName: "Vorname",
    lastName: "Nachname",
    email: "E-Mail-Adresse",
    countryCode: "Vorwahl",
    phone: "Telefonnummer",
    retreat: "Reise",
    whichRetreat: "Welche Reise?",
    notSure: "Noch unentschlossen",
    level: "Spielniveau",
    yourLevel: "Ihr Niveau",
    levels: ["Neu im Pickleball", "Anfänger (2.0–2.5)", "Fortgeschritten (3.0–3.5)", "Sehr erfahren (4.0+)"],
    people: "Anzahl der Personen",
    howMany: "Wie viele Personen?",
    groupSizes: ["Nur ich", "2 Personen", "3–4 Personen", "5+ (Gruppe oder Verein)"],
    anythingElse: "Sonst noch etwas?",
    message: "Möchten Sie uns noch etwas mitteilen? (optional)",
    sending: "Wird gesendet…",
    submit: "Alle Infos anfordern",
    smallPrint: "🔒 Unverbindlich · kein Spam · Ihre Daten bleiben bei uns",
    thanksFallback: "Danke, wir melden uns bei Ihnen.",
    inbox: "Behalten Sie Ihr Postfach im Blick (und sicherheitshalber auch den Spam-Ordner).",
    toast: "Ihre Anfrage wurde gesendet. Wir melden uns bald!",
    startDates: "Gewünschte Starttermine (optional)",
    startDatesHelp: "Jede Reise beginnt an einem Freitag. Tippen Sie alle Termine an, die für Sie passen, und tippen Sie Ihre Favoriten in der gewünschten Reihenfolge doppelt an.",
    startDatesAny: "Passt mir",
    startDatesPreferred: "Favorit",
    startDatesClear: "Termine löschen",
    startDatesBooked: "Ausgebucht",
  },
};

const nl: Ui = {
  home: "/nl",
  homeLabel: "Home",
  nav: [
    { href: "/nl/pickleball-vakantie-barcelona", label: "Local Dink" },
    { href: "/nl/pickleball-reis-barcelona", label: "Long-Haul Lob" },
    { href: "/nl#coma-ruga", label: "Coma-ruga" },
    { href: "/nl#hotel", label: "Luxe hotel" },
    { href: "/nl#faq", label: "FAQ" },
  ],
  headerCta: "Vraag info aan",
  openMenu: "Menu openen",
  homeAria: "Dink Abroad home",
  switcherAria: "Taal",
  footer: {
    about:
      "Pickleballreizen in kleine groepen in Coma-ruga aan de Costa Daurada, een uur met de trein langs de kust vanaf Barcelona.",
    retreats: "Reizen",
    links: [
      { href: "/nl/pickleball-vakantie-barcelona", label: "Local Dink: pickleballvakantie (5 dagen)" },
      { href: "/nl/pickleball-reis-barcelona", label: "Long-Haul Lob: pickleballreis (9 dagen)" },
    ],
    baseCamp: "Onze uitvalsbasis",
    country: "Spanje",
    rights: "© 2026 Dink Abroad. Alle rechten voorbehouden.",
    credits: "Fotoverantwoording",
  },
  hero: {
    completeFrom: "Compleet pakket vanaf",
    cta: "Neem contact met ons op",
    seeIncluded: "Bekijk wat inbegrepen is",
  },
  pricing: {
    eyebrow: "Prijzen",
    title: "Wat kost het?",
    included: "Inbegrepen",
    notIncluded: "Niet inbegrepen:",
    cta: "Ja, stuur me alle info",
  },
  card: { from: "Vanaf", pp: "p.p.", explore: "Bekijk de reis →" },
  fx: {
    rates: "koers van",
    approx: "geschatte koers",
    converted: "De prijzen zijn vastgesteld in euro, dus dit bedrag verandert mee met de wisselkoers.",
    dateLocale: "nl-NL",
  },
  comaRuga: {
    imageAlt: "De baai van Coma-ruga met rustig turquoise water en het dorp achter het strand",
    gettingHere: "Zo kom je er",
    depart: "vertrek",
    alongCoast: "Langs de kust van Garraf",
    duration: "≈ 1 uur, direct",
    arrive: "aankomst",
    eyebrow: "De bestemming",
    titleBefore: "Coma-ruga: de ",
    titleEm: "rustige",
    titleAfter: " kust van Barcelona",
    intro:
      "Coma-ruga ligt aan de Costa Daurada, de ‘Gouden Kust’, met brede zandstranden, boulevards vol palmbomen en het ontspannen Catalaanse tempo. Zon en zee zonder de drukte van de stad, en Barcelona is nog altijd dichtbij genoeg voor een dagje uit.",
    facts: [
      ["1 uur", "Met de directe trein vanuit het centrum van Barcelona, de hele weg langs de kust"],
      ["Aan het strand", "Ons hotel ligt op een paar stappen van het zandstrand van Coma-ruga"],
      ["30 km", "Naar het Romeinse Tarragona, UNESCO-werelderfgoed"],
      ["Penedès", "De cavastreek van Catalonië ligt om de hoek"],
    ],
  },
  hotel: {
    eyebrow: "Jouw uitvalsbasis",
    titleBefore: "Estival Maramar, een ",
    titleEm: "4★",
    titleAfter: "-hotel aan het strand",
    intro:
      "Een modern, prachtig onderhouden hotel aan de boulevard van Coma-ruga, aan de luxe kant van de 4 sterren en door meer dan 900 gasten op Booking.com beoordeeld met ‘Uitstekend’. Na een ochtend op de baan wacht het zwembad op het dak.",
    imageAlt: "Hotels en palmbomen aan de boulevard van het strand van Coma-ruga",
    website: "Bekijk de website van het hotel",
    features: [
      ["Direct aan het strand", "Vanuit het hotel loop je zo het zand van het strand van Coma-ruga op."],
      ["Zwembad op het dak", "Een zwembad en lounge op het dak, alleen voor volwassenen, met uitzicht op de Middellandse Zee."],
      ["Spa & wellness", "Sauna, stoombad, hydrotherapie en massages voor vermoeide pickleballbenen."],
      ["Twee restaurants", "Een mediterraan buffet en een à-la-carterestaurant voor het diner."],
      ["Kamers met balkon", "Licht, ruim en met airco, veel met zeezicht."],
      ["Fitnessruimte", "Om op te warmen, uit te lopen of een extra sessie in te passen."],
    ],
  },
  groups: {
    eyebrow: "Kom met je eigen groep",
    title: "Privé pickleballreizen voor clubs, bedrijven & groepen",
    intro: "Clubs, trainers, bedrijven en vriendengroepen: we stellen een privé pickleballreis samen rond jouw groep, jouw data en jouw niveau.",
    contact: "Neem contact op",
    cards: [
      ["Ik ben trainer", "Ik wil met mijn leerlingen een week trainen, wedstrijden spelen en genieten van de zon, met banen, hotel en logistiek geregeld."],
      ["Wij zijn een vriendengroep", "We willen onze eigen pickleballvakantie aan zee: onze data, ons niveau, en iemand anders die de details regelt."],
      ["Ik ben een bedrijf", "Ik zoek een teambuildingreis die sport, mediterraan eten en tijd samen buiten kantoor combineert."],
      ["Ik ben een reisbureau", "Ik wil mijn klanten een begeleide pickleballvakantie aan de kust van Barcelona aanbieden, in een 4★-hotel aan het strand."],
      ["Ik ben een club", "Ik wil een clubreis, trainingskamp of tour voor onze leden organiseren, met training en vriendschappelijke wedstrijden tegen Catalaanse spelers."],
      ["Ik organiseer evenementen", "Ik wil een toernooi, kamp of pickleballevenement aan de Costa Daurada houden, met banen, accommodatie en lokale partners al geregeld."],
    ],
  },
  enquiry: {
    eyebrow: "Beperkt aantal plekken · max. 16 spelers",
    bullets: ["Volledig programma, data en prijzen", "Persoonlijk antwoord binnen 24 uur", "Vrijblijvend en zonder spam"],
    whatsapp: "Liever chatten? Stuur ons een bericht op WhatsApp",
    whatsappMessage: "Hoi Dink Abroad! Ik wil graag meer weten over jullie pickleballreizen.",
  },
  form: {
    firstName: "Voornaam",
    lastName: "Achternaam",
    email: "E-mailadres",
    countryCode: "Landcode",
    phone: "Telefoon",
    retreat: "Reis",
    whichRetreat: "Welke reis?",
    notSure: "Weet ik nog niet",
    level: "Speelniveau",
    yourLevel: "Jouw niveau",
    levels: ["Nieuw in pickleball", "Beginner (2.0–2.5)", "Gevorderd (3.0–3.5)", "Ervaren (4.0+)"],
    people: "Aantal personen",
    howMany: "Met hoeveel ben je?",
    groupSizes: ["Alleen ik", "Met z’n tweeën", "3–4 personen", "5+ (groep of club)"],
    anythingElse: "Nog iets?",
    message: "Is er iets wat we moeten weten? (optioneel)",
    sending: "Bezig met verzenden…",
    submit: "Stuur me alle info",
    smallPrint: "🔒 Vrijblijvend · geen spam · je gegevens blijven bij ons",
    thanksFallback: "Bedankt, we nemen contact met je op.",
    inbox: "Houd je inbox in de gaten (en voor de zekerheid ook je spammap).",
    toast: "Je aanvraag is verzonden. We reageren snel!",
    startDates: "Gewenste startdata (optioneel)",
    startDatesHelp: "Elke reis begint op een vrijdag. Tik op elke datum die je uitkomt en dubbeltik je favorieten in volgorde van voorkeur.",
    startDatesAny: "Komt me uit",
    startDatesPreferred: "Voorkeur",
    startDatesClear: "Data wissen",
    startDatesBooked: "Volgeboekt",
  },
};

const dictionaries: Record<Lang, Ui> = { "en-GB": en, "en-US": enUS, es, fr, de, nl };

export function ui(lang: Lang): Ui {
  return dictionaries[lang];
}

// Each page in every language, for hreflang, the sitemap and the language switcher.
export type PageSet = Record<Site, string>;

export const pageSets: PageSet[] = [
  { en: "/", es: "/es", fr: "/fr", de: "/de", nl: "/nl" },
  {
    en: "/pickleball-holiday-barcelona",
    es: "/es/vacaciones-pickleball-barcelona",
    fr: "/fr/vacances-pickleball-barcelone",
    de: "/de/pickleball-urlaub-barcelona",
    nl: "/nl/pickleball-vakantie-barcelona",
  },
  {
    en: "/pickleball-vacation-barcelona",
    es: "/es/viaje-pickleball-barcelona",
    fr: "/fr/voyage-pickleball-barcelone",
    de: "/de/pickleball-reise-barcelona",
    nl: "/nl/pickleball-reis-barcelona",
  },
];

export function counterpart(path: string): PageSet | undefined {
  return pageSets.find((set) => Object.values(set).includes(path));
}
