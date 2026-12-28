"use client";

// ZEBIS auto-translation (prototype).
// Shahbaz writes/publishes in ONE language (English). The site then shows
// itself in English / French / Spanish / Arabic automatically:
//  - UI chrome (nav, buttons, headings, categories, domains, footer) comes
//    from the hand-written dictionary below, so design-critical text is exact.
//  - Article/content text is auto-translated in the browser via a free
//    no-key translation API (MyMemory, Google Translate endpoint as backup),
//    chunked, cached in memory + localStorage, with English fallback if the
//    API is unavailable or rate-limited.
// Production note: move content translation to publish time on the server
// with a paid quality service and store each language version (see README).

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { PRETRANSLATED } from "./pretranslations";

export const LANGS = [
  { code: "en", label: "EN", name: "English", voice: "en-US", dir: "ltr" },
  { code: "fr", label: "Français", name: "Français", voice: "fr-FR", dir: "ltr" },
  { code: "es", label: "Español", name: "Español", voice: "es-ES", dir: "ltr" },
  { code: "ar", label: "العربية", name: "العربية", voice: "ar-SA", dir: "rtl" },
];
const STORAGE_KEY = "zebis-lang";
const CACHE_PREFIX = "zebis-tr:";

const DICT = {
  en: {
    skip: "Skip to content", tagline: "Impact Beyond Boundaries",
    home: "Home", latest: "Latest articles", categories: "Categories",
    category: "Category", domains: "Domains", domain: "Domain",
    country: "Country", individual: "Individual", organization: "Organization",
    about: "About", contact: "Contact", search: "Search", menu: "Menu",
    searchArticles: "Search articles", language: "Language",
    dummyPicture: "Dummy picture", dummyContent: "Dummy content",
    dummyData: "Dummy data", dummy: "Dummy", minRead: "min read",
    byTeam: "By ZEBIS Team", team: "ZEBIS Team",
    heroEyebrow: "ZEBIS · Impact Beyond Boundaries",
    heroTitleA: "Get facts and insights on", heroTitleB: "topics that matter",
    heroLede: "Research and practical ideas across health, education, social justice, the environment and inclusive growth — written plainly, with sources shown. Every article can also be listened to.",
    heroSearchPh: "Search topics, e.g. climate, schools, jobs",
    browseDomain: "Browse by domain:", categoriesLabel: "Categories:",
    chipCats: "7 categories", chipCatsSub: "health to gender equality",
    chipListen: "Listen to articles", chipListenSub: "audio on every story",
    trending: "Trending articles", allArticles: "All articles",
    statCats: "core categories",
    statDomains: "domains: country, individual, organization",
    daily: "Daily", statDaily: "new articles planned", open: "Open",
    statOpen: "free to read, with audio on every article",
    exploreCat: "Explore by category", allCategories: "All categories",
    readArticles: "Read articles", dummyArticles: "dummy articles · dummy picture",
    viewAll: "View all", insights: "Insights", chartTitle: "Articles planned per category, first quarter", chartNote: "Dummy data for design preview — not real figures.", popularTopics: "Popular topics",
    popularText: "Jump straight into a topic. Every article below is dummy content for design preview.",
    readLatest: "Read latest articles", aboutZebis: "About ZEBIS",
    aboutText: "ZEBIS is a non-profit initiative sharing daily insights and practical ideas across health, education, social justice, environment, sustainable communities, economic opportunity and inclusion.",
    moreAbout: "More about ZEBIS", contactUs: "Contact us",
    goal1T: "Peace and prosperity",
    goal1: "Communities where every person can live with dignity, health, learning, fairness and opportunity.",
    goal2T: "A living planet",
    goal2: "Climate action that protects oceans, forests, farms and cities for future generations.",
    goal3T: "Learning and care",
    goal3: "Education and health services that reach everyone, including people far from a city.",
    footerNote1: "Impact Beyond Boundaries. A non-profit initiative sharing facts, research and practical ideas on the goals that shape daily life.",
    footerNote2: "This is a design prototype. Articles marked dummy content are placeholders and are not published research.",
    footerBottom: "© 2026 ZEBIS. Prototype build — real content pending.",
    blogLede: "Every article below is dummy content for design preview, marked as such on each card. Real articles will replace them before launch.",
    categoriesLede: "ZEBIS publishes across seven categories. Articles in this prototype are dummy content for design preview.",
    otherCategories: "Other categories", otherDomains: "Other domains",
    contactZebis: "Contact ZEBIS",
    contactLede: "For questions about articles, categories or working with ZEBIS.",
    whatPublish: "What we publish", threeDomains: "Three domains",
    sevenCategories: "Seven categories", aboutPrototype: "About this prototype",
    related: "Related articles", browseCategories: "Browse categories",
    moreToRead: "More to read", filedUnder: "Filed under",
    imgCaption: "Dummy picture for design preview — a real, relevant photo will sit here at launch.",
    dummyNotice: "This is dummy content for design preview. The text, date and reading time are placeholders and are not published research.",
    listenTitle: "Listen to this article", ready: "Ready to play",
    playing: "Playing…", paused: "Paused", stop: "Stop", speed: "Speed",
    voiceLanguage: "Voice language",
    pressPlay: "Press play — the article will be read aloud",
    listened: "listened",
    listenNote: "The article is read aloud in the language you selected above. The voice comes from your own device or browser, so quality and the languages available depend on your device. Article text is dummy content in this prototype.",
    noVoice: "No matching voice was found on this device, so the default voice will be used.",
    usingVoice: "Using your device voice:",
    audioUnavailable: "Audio playback is not available in this browser. Please try a recent version of Chrome, Edge, Safari or Firefox.",
    playAudio: "Play article audio", pauseAudio: "Pause article audio",
    resumeAudio: "Resume listening",
    formNote: "Prototype form — messages are not sent or stored yet. This form shows the layout only.",
    yourName: "Your name", email: "Email address", subject: "Subject",
    message: "Message", sendMessage: "Send message",
    formSent: "Thank you. This is a dummy form in the prototype, so nothing was sent. Real contact details will be added before launch.",
    searchPh: "Search by topic, category or keyword",
    article: "article", articles: "articles", forWord: "for",
    searchDummyNote: "all dummy content in this prototype.",
    noResults: "No articles match that search. Try a shorter word, for example “water”, “school” or “jobs”.",
    loadingSearch: "Loading search…", translating: "Translating…",
    cat_health: "Health", cat_health_short: "Health",
    cat_health_d: "Access to care, prevention and the everyday conditions that keep communities well.",
    cat_education: "Education", cat_education_short: "Education",
    cat_education_d: "Schools, skills and learning opportunities for children, young people and adults.",
    cat_social: "Social justice", cat_social_short: "Social justice",
    cat_social_d: "Fair access to rights, services and opportunity, whatever a person's background.",
    cat_environment: "Environment", cat_environment_short: "Environment",
    cat_environment_d: "Climate, clean energy, water, forests and oceans — and the communities that depend on them.",
    cat_sustainable: "Sustainable communities and infrastructure",
    cat_sustainable_short: "Sustainable communities",
    cat_sustainable_d: "Housing, transport, water and public spaces that make towns and cities work for everyone.",
    cat_economic: "Economic growth and poverty reduction",
    cat_economic_short: "Economic growth",
    cat_economic_d: "Jobs, incomes and small enterprise, and how growth can reach people with the least.",
    cat_gender: "Gender equality and social inclusion",
    cat_gender_short: "Gender equality",
    cat_gender_d: "Equal participation in education, work and public life, and removing barriers to inclusion.",
    dom_country_d: "How national policy, public services and local conditions shape outcomes for whole communities.",
    dom_individual_d: "The choices, rights and daily realities of individual people, and what helps them move forward.",
    dom_organization_d: "How non-profits, public bodies and community groups plan, fund and measure their work.",
  },
  fr: {
    skip: "Aller au contenu", tagline: "Un impact sans frontières",
    home: "Accueil", latest: "Derniers articles", categories: "Catégories",
    category: "Catégorie", domains: "Domaines", domain: "Domaine",
    country: "Pays", individual: "Individu", organization: "Organisation",
    about: "À propos", contact: "Contact", search: "Rechercher", menu: "Menu",
    searchArticles: "Rechercher des articles", language: "Langue",
    dummyPicture: "Image fictive", dummyContent: "Contenu fictif",
    dummyData: "Données fictives", dummy: "Fictif", minRead: "min de lecture",
    byTeam: "Par l'équipe ZEBIS", team: "Équipe ZEBIS",
    heroEyebrow: "ZEBIS · Un impact sans frontières",
    heroTitleA: "Des faits et des analyses sur", heroTitleB: "les sujets qui comptent",
    heroLede: "Recherches et idées pratiques sur la santé, l'éducation, la justice sociale, l'environnement et la croissance inclusive — écrites simplement, sources à l'appui. Chaque article peut aussi être écouté.",
    heroSearchPh: "Rechercher un sujet : climat, écoles, emploi…",
    browseDomain: "Parcourir par domaine :", categoriesLabel: "Catégories :",
    chipCats: "7 catégories", chipCatsSub: "de la santé à l'égalité des sexes",
    chipListen: "Écouter les articles", chipListenSub: "audio sur chaque article",
    trending: "Articles populaires", allArticles: "Tous les articles",
    statCats: "catégories principales",
    statDomains: "domaines : pays, individu, organisation",
    daily: "Chaque jour", statDaily: "nouveaux articles prévus", open: "Ouvert",
    statOpen: "lecture gratuite, audio sur chaque article",
    exploreCat: "Explorer par catégorie", allCategories: "Toutes les catégories",
    readArticles: "Lire les articles", dummyArticles: "articles fictifs · image fictive",
    viewAll: "Tout voir", insights: "Analyses", chartTitle: "Articles prévus par catégorie, premier trimestre", chartNote: "Données fictives pour l'aperçu du design — pas des chiffres réels.", popularTopics: "Sujets populaires",
    popularText: "Allez directement à un sujet. Chaque article ci-dessous est un contenu fictif pour l'aperçu du design.",
    readLatest: "Lire les derniers articles", aboutZebis: "À propos de ZEBIS",
    aboutText: "ZEBIS est une initiative à but non lucratif qui partage chaque jour des analyses et des idées pratiques sur la santé, l'éducation, la justice sociale, l'environnement, les communautés durables, les opportunités économiques et l'inclusion.",
    moreAbout: "En savoir plus sur ZEBIS", contactUs: "Nous contacter",
    goal1T: "Paix et prospérité",
    goal1: "Des communautés où chacun peut vivre dans la dignité, la santé, l'apprentissage, l'équité et l'opportunité.",
    goal2T: "Une planète vivante",
    goal2: "Une action climatique qui protège les océans, les forêts, les fermes et les villes pour les générations futures.",
    goal3T: "Apprentissage et soins",
    goal3: "Des services d'éducation et de santé accessibles à tous, y compris loin des villes.",
    footerNote1: "Un impact sans frontières. Une initiative à but non lucratif qui partage des faits, des recherches et des idées pratiques sur les objectifs qui façonnent la vie quotidienne.",
    footerNote2: "Ceci est un prototype de design. Les articles marqués comme contenu fictif sont des exemples et ne sont pas des recherches publiées.",
    footerBottom: "© 2026 ZEBIS. Prototype — contenu réel à venir.",
    blogLede: "Chaque article ci-dessous est un contenu fictif pour l'aperçu du design, indiqué sur chaque carte. De vrais articles les remplaceront avant le lancement.",
    categoriesLede: "ZEBIS publie dans sept catégories. Les articles de ce prototype sont un contenu fictif pour l'aperçu du design.",
    otherCategories: "Autres catégories", otherDomains: "Autres domaines",
    contactZebis: "Contacter ZEBIS",
    contactLede: "Pour toute question sur les articles, les catégories ou une collaboration avec ZEBIS.",
    whatPublish: "Ce que nous publions", threeDomains: "Trois domaines",
    sevenCategories: "Sept catégories", aboutPrototype: "À propos de ce prototype",
    related: "Articles liés", browseCategories: "Parcourir les catégories",
    moreToRead: "À lire aussi", filedUnder: "Classé sous",
    imgCaption: "Image fictive pour l'aperçu du design — une vraie photo pertinente prendra cette place au lancement.",
    dummyNotice: "Ceci est un contenu fictif pour l'aperçu du design. Le texte, la date et le temps de lecture sont des exemples et ne sont pas des recherches publiées.",
    listenTitle: "Écouter cet article", ready: "Prêt à lire",
    playing: "Lecture…", paused: "En pause", stop: "Arrêter", speed: "Vitesse",
    voiceLanguage: "Langue de la voix",
    pressPlay: "Appuyez sur lecture — l'article sera lu à voix haute",
    listened: "écouté",
    listenNote: "L'article est lu à voix haute dans la langue sélectionnée ci-dessus. La voix vient de votre appareil ou navigateur ; la qualité et les langues disponibles en dépendent. Le texte de l'article est un contenu fictif dans ce prototype.",
    noVoice: "Aucune voix correspondante n'a été trouvée sur cet appareil ; la voix par défaut sera utilisée.",
    usingVoice: "Voix de votre appareil :",
    audioUnavailable: "La lecture audio n'est pas disponible dans ce navigateur. Essayez une version récente de Chrome, Edge, Safari ou Firefox.",
    playAudio: "Lire l'audio de l'article", pauseAudio: "Mettre l'audio en pause",
    resumeAudio: "Reprendre l'écoute",
    formNote: "Formulaire prototype — les messages ne sont pas encore envoyés ni enregistrés. Ce formulaire montre uniquement la mise en page.",
    yourName: "Votre nom", email: "Adresse e-mail", subject: "Objet",
    message: "Message", sendMessage: "Envoyer le message",
    formSent: "Merci. Ceci est un formulaire fictif du prototype, rien n'a donc été envoyé. Les vraies coordonnées seront ajoutées avant le lancement.",
    searchPh: "Rechercher par sujet, catégorie ou mot-clé",
    article: "article", articles: "articles", forWord: "pour",
    searchDummyNote: "contenu fictif dans ce prototype.",
    noResults: "Aucun article ne correspond à cette recherche. Essayez un mot plus court, par exemple « eau », « école » ou « emploi ».",
    loadingSearch: "Chargement de la recherche…", translating: "Traduction…",
    cat_health: "Santé", cat_health_short: "Santé",
    cat_health_d: "L'accès aux soins, la prévention et les conditions quotidiennes qui gardent les communautés en bonne santé.",
    cat_education: "Éducation", cat_education_short: "Éducation",
    cat_education_d: "Écoles, compétences et possibilités d'apprentissage pour les enfants, les jeunes et les adultes.",
    cat_social: "Justice sociale", cat_social_short: "Justice sociale",
    cat_social_d: "Un accès équitable aux droits, aux services et aux opportunités, quelle que soit l'origine de chacun.",
    cat_environment: "Environnement", cat_environment_short: "Environnement",
    cat_environment_d: "Climat, énergie propre, eau, forêts et océans — et les communautés qui en dépendent.",
    cat_sustainable: "Communautés et infrastructures durables",
    cat_sustainable_short: "Communautés durables",
    cat_sustainable_d: "Logement, transport, eau et espaces publics qui rendent les villes utiles à tous.",
    cat_economic: "Croissance économique et réduction de la pauvreté",
    cat_economic_short: "Croissance économique",
    cat_economic_d: "Emplois, revenus et petites entreprises, et comment la croissance peut atteindre les plus démunis.",
    cat_gender: "Égalité des sexes et inclusion sociale",
    cat_gender_short: "Égalité des sexes",
    cat_gender_d: "Participation égale à l'éducation, au travail et à la vie publique, et suppression des obstacles à l'inclusion.",
    dom_country_d: "Comment les politiques nationales, les services publics et les conditions locales façonnent les résultats pour des communautés entières.",
    dom_individual_d: "Les choix, les droits et les réalités quotidiennes des individus, et ce qui les aide à avancer.",
    dom_organization_d: "Comment les organisations à but non lucratif, les organismes publics et les groupes communautaires planifient, financent et mesurent leur travail.",
  },
  es: {
    skip: "Saltar al contenido", tagline: "Impacto más allá de las fronteras",
    home: "Inicio", latest: "Artículos recientes", categories: "Categorías",
    category: "Categoría", domains: "Ámbitos", domain: "Ámbito",
    country: "País", individual: "Individuo", organization: "Organización",
    about: "Acerca de", contact: "Contacto", search: "Buscar", menu: "Menú",
    searchArticles: "Buscar artículos", language: "Idioma",
    dummyPicture: "Imagen de ejemplo", dummyContent: "Contenido de ejemplo",
    dummyData: "Datos de ejemplo", dummy: "Ejemplo", minRead: "min de lectura",
    byTeam: "Por el equipo ZEBIS", team: "Equipo ZEBIS",
    heroEyebrow: "ZEBIS · Impacto más allá de las fronteras",
    heroTitleA: "Datos y análisis sobre", heroTitleB: "los temas que importan",
    heroLede: "Investigación e ideas prácticas sobre salud, educación, justicia social, medio ambiente y crecimiento inclusivo, escritas con claridad y con fuentes. Cada artículo también se puede escuchar.",
    heroSearchPh: "Buscar temas: clima, escuelas, empleo…",
    browseDomain: "Explorar por ámbito:", categoriesLabel: "Categorías:",
    chipCats: "7 categorías", chipCatsSub: "de la salud a la igualdad de género",
    chipListen: "Escuchar artículos", chipListenSub: "audio en cada artículo",
    trending: "Artículos populares", allArticles: "Todos los artículos",
    statCats: "categorías principales",
    statDomains: "ámbitos: país, individuo, organización",
    daily: "Cada día", statDaily: "nuevos artículos previstos", open: "Abierto",
    statOpen: "lectura gratuita, con audio en cada artículo",
    exploreCat: "Explorar por categoría", allCategories: "Todas las categorías",
    readArticles: "Leer artículos", dummyArticles: "artículos de ejemplo · imagen de ejemplo",
    viewAll: "Ver todo", insights: "Análisis", chartTitle: "Artículos previstos por categoría, primer trimestre", chartNote: "Datos ficticios para la vista previa del diseño, no cifras reales.", popularTopics: "Temas populares",
    popularText: "Ve directamente a un tema. Cada artículo siguiente es contenido de ejemplo para la vista previa del diseño.",
    readLatest: "Leer artículos recientes", aboutZebis: "Acerca de ZEBIS",
    aboutText: "ZEBIS es una iniciativa sin fines de lucro que comparte cada día análisis e ideas prácticas sobre salud, educación, justicia social, medio ambiente, comunidades sostenibles, oportunidades económicas e inclusión.",
    moreAbout: "Más sobre ZEBIS", contactUs: "Contáctanos",
    goal1T: "Paz y prosperidad",
    goal1: "Comunidades donde cada persona puede vivir con dignidad, salud, aprendizaje, equidad y oportunidades.",
    goal2T: "Un planeta vivo",
    goal2: "Acción climática que protege océanos, bosques, granjas y ciudades para las generaciones futuras.",
    goal3T: "Aprendizaje y cuidado",
    goal3: "Servicios de educación y salud que llegan a todas las personas, también lejos de la ciudad.",
    footerNote1: "Impacto más allá de las fronteras. Una iniciativa sin fines de lucro que comparte datos, investigación e ideas prácticas sobre los objetivos que dan forma a la vida diaria.",
    footerNote2: "Esto es un prototipo de diseño. Los artículos marcados como contenido de ejemplo son marcadores y no son investigación publicada.",
    footerBottom: "© 2026 ZEBIS. Prototipo: contenido real pendiente.",
    blogLede: "Cada artículo siguiente es contenido de ejemplo para la vista previa del diseño, marcado en cada tarjeta. Artículos reales los reemplazarán antes del lanzamiento.",
    categoriesLede: "ZEBIS publica en siete categorías. Los artículos de este prototipo son contenido de ejemplo para la vista previa del diseño.",
    otherCategories: "Otras categorías", otherDomains: "Otros ámbitos",
    contactZebis: "Contactar con ZEBIS",
    contactLede: "Para preguntas sobre artículos, categorías o trabajar con ZEBIS.",
    whatPublish: "Qué publicamos", threeDomains: "Tres ámbitos",
    sevenCategories: "Siete categorías", aboutPrototype: "Acerca de este prototipo",
    related: "Artículos relacionados", browseCategories: "Explorar categorías",
    moreToRead: "Más para leer", filedUnder: "Archivado en",
    imgCaption: "Imagen de ejemplo para la vista previa del diseño: una foto real y relevante ocupará este lugar en el lanzamiento.",
    dummyNotice: "Esto es contenido de ejemplo para la vista previa del diseño. El texto, la fecha y el tiempo de lectura son marcadores y no son investigación publicada.",
    listenTitle: "Escuchar este artículo", ready: "Listo para reproducir",
    playing: "Reproduciendo…", paused: "En pausa", stop: "Detener", speed: "Velocidad",
    voiceLanguage: "Idioma de la voz",
    pressPlay: "Pulsa reproducir: el artículo se leerá en voz alta",
    listened: "escuchado",
    listenNote: "El artículo se lee en voz alta en el idioma que seleccionaste arriba. La voz proviene de tu dispositivo o navegador, así que la calidad y los idiomas disponibles dependen de tu dispositivo. El texto del artículo es contenido de ejemplo en este prototipo.",
    noVoice: "No se encontró una voz adecuada en este dispositivo, se usará la voz predeterminada.",
    usingVoice: "Voz de tu dispositivo:",
    audioUnavailable: "La reproducción de audio no está disponible en este navegador. Prueba una versión reciente de Chrome, Edge, Safari o Firefox.",
    playAudio: "Reproducir audio del artículo", pauseAudio: "Pausar audio del artículo",
    resumeAudio: "Continuar escuchando",
    formNote: "Formulario prototipo: los mensajes aún no se envían ni se guardan. Este formulario solo muestra el diseño.",
    yourName: "Tu nombre", email: "Correo electrónico", subject: "Asunto",
    message: "Mensaje", sendMessage: "Enviar mensaje",
    formSent: "Gracias. Este es un formulario de ejemplo del prototipo, así que no se envió nada. Los datos de contacto reales se añadirán antes del lanzamiento.",
    searchPh: "Buscar por tema, categoría o palabra clave",
    article: "artículo", articles: "artículos", forWord: "para",
    searchDummyNote: "todo contenido de ejemplo en este prototipo.",
    noResults: "Ningún artículo coincide con esa búsqueda. Prueba una palabra más corta, por ejemplo «agua», «escuela» o «empleo».",
    loadingSearch: "Cargando búsqueda…", translating: "Traduciendo…",
    cat_health: "Salud", cat_health_short: "Salud",
    cat_health_d: "Acceso a la atención, prevención y las condiciones diarias que mantienen sanas a las comunidades.",
    cat_education: "Educación", cat_education_short: "Educación",
    cat_education_d: "Escuelas, habilidades y oportunidades de aprendizaje para niños, jóvenes y adultos.",
    cat_social: "Justicia social", cat_social_short: "Justicia social",
    cat_social_d: "Acceso justo a derechos, servicios y oportunidades, sea cual sea el origen de cada persona.",
    cat_environment: "Medio ambiente", cat_environment_short: "Medio ambiente",
    cat_environment_d: "Clima, energía limpia, agua, bosques y océanos, y las comunidades que dependen de ellos.",
    cat_sustainable: "Comunidades e infraestructura sostenibles",
    cat_sustainable_short: "Comunidades sostenibles",
    cat_sustainable_d: "Vivienda, transporte, agua y espacios públicos que hacen que pueblos y ciudades funcionen para todos.",
    cat_economic: "Crecimiento económico y reducción de la pobreza",
    cat_economic_short: "Crecimiento económico",
    cat_economic_d: "Empleo, ingresos y pequeñas empresas, y cómo el crecimiento puede llegar a quienes menos tienen.",
    cat_gender: "Igualdad de género e inclusión social",
    cat_gender_short: "Igualdad de género",
    cat_gender_d: "Participación igualitaria en la educación, el trabajo y la vida pública, eliminando barreras a la inclusión.",
    dom_country_d: "Cómo las políticas nacionales, los servicios públicos y las condiciones locales influyen en comunidades enteras.",
    dom_individual_d: "Las decisiones, los derechos y las realidades diarias de las personas, y qué les ayuda a avanzar.",
    dom_organization_d: "Cómo las organizaciones sin fines de lucro, los organismos públicos y los grupos comunitarios planifican, financian y miden su trabajo.",
  },
  ar: {
    skip: "تخطَّ إلى المحتوى", tagline: "تأثير يتجاوز الحدود",
    home: "الرئيسية", latest: "أحدث المقالات", categories: "الفئات",
    category: "فئة", domains: "المجالات", domain: "مجال",
    country: "الدولة", individual: "الفرد", organization: "المنظمة",
    about: "حولنا", contact: "اتصل بنا", search: "بحث", menu: "القائمة",
    searchArticles: "ابحث في المقالات", language: "اللغة",
    dummyPicture: "صورة تجريبية", dummyContent: "محتوى تجريبي",
    dummyData: "بيانات تجريبية", dummy: "تجريبي", minRead: "دقائق قراءة",
    byTeam: "بقلم فريق ZEBIS", team: "فريق ZEBIS",
    heroEyebrow: "ZEBIS · تأثير يتجاوز الحدود",
    heroTitleA: "حقائق ورؤى حول", heroTitleB: "المواضيع المهمة",
    heroLede: "أبحاث وأفكار عملية حول الصحة والتعليم والعدالة الاجتماعية والبيئة والنمو الشامل — مكتوبة بلغة بسيطة مع ذكر المصادر. ويمكن أيضًا الاستماع إلى كل مقال.",
    heroSearchPh: "ابحث عن موضوع: المناخ، المدارس، الوظائف…",
    browseDomain: "تصفح حسب المجال:", categoriesLabel: "الفئات:",
    chipCats: "7 فئات", chipCatsSub: "من الصحة إلى المساواة بين الجنسين",
    chipListen: "استمع إلى المقالات", chipListenSub: "صوت في كل مقال",
    trending: "المقالات الرائجة", allArticles: "كل المقالات",
    statCats: "فئات رئيسية",
    statDomains: "مجالات: الدولة، الفرد، المنظمة",
    daily: "يوميًا", statDaily: "مقالات جديدة مخطط لها", open: "مفتوح",
    statOpen: "قراءة مجانية، مع صوت في كل مقال",
    exploreCat: "استكشف حسب الفئة", allCategories: "كل الفئات",
    readArticles: "اقرأ المقالات", dummyArticles: "مقالات تجريبية · صورة تجريبية",
    viewAll: "عرض الكل", insights: "رؤى", chartTitle: "المقالات المخططة حسب الفئة، الربع الأول", chartNote: "بيانات تجريبية لمعاينة التصميم — ليست أرقامًا حقيقية.", popularTopics: "مواضيع شائعة",
    popularText: "انتقل مباشرة إلى موضوع. كل مقال أدناه محتوى تجريبي لمعاينة التصميم.",
    readLatest: "اقرأ أحدث المقالات", aboutZebis: "حول ZEBIS",
    aboutText: "ZEBIS مبادرة غير ربحية تشارك يوميًا رؤى وأفكارًا عملية حول الصحة والتعليم والعدالة الاجتماعية والبيئة والمجتمعات المستدامة والفرص الاقتصادية والإدماج.",
    moreAbout: "المزيد عن ZEBIS", contactUs: "اتصل بنا",
    goal1T: "السلام والازدهار",
    goal1: "مجتمعات يستطيع فيها كل شخص أن يعيش بكرامة وصحة وتعلّم وعدالة وفرص.",
    goal2T: "كوكب حي",
    goal2: "عمل مناخي يحمي المحيطات والغابات والمزارع والمدن للأجيال القادمة.",
    goal3T: "التعلّم والرعاية",
    goal3: "خدمات تعليم وصحة تصل إلى الجميع، بما في ذلك البعيدين عن المدن.",
    footerNote1: "تأثير يتجاوز الحدود. مبادرة غير ربحية تشارك الحقائق والأبحاث والأفكار العملية حول الأهداف التي تشكّل الحياة اليومية.",
    footerNote2: "هذا نموذج أولي للتصميم. المقالات المعلّمة كمحتوى تجريبي هي عناصر مؤقتة وليست أبحاثًا منشورة.",
    footerBottom: "© 2026 ZEBIS. نموذج أولي — المحتوى الحقيقي قيد الإعداد.",
    blogLede: "كل مقال أدناه محتوى تجريبي لمعاينة التصميم، وهو معلّم بذلك في كل بطاقة. ستحل مقالات حقيقية محلها قبل الإطلاق.",
    categoriesLede: "تنشر ZEBIS في سبع فئات. مقالات هذا النموذج محتوى تجريبي لمعاينة التصميم.",
    otherCategories: "فئات أخرى", otherDomains: "مجالات أخرى",
    contactZebis: "اتصل بـ ZEBIS",
    contactLede: "لأسئلة حول المقالات أو الفئات أو العمل مع ZEBIS.",
    whatPublish: "ما ننشره", threeDomains: "ثلاثة مجالات",
    sevenCategories: "سبع فئات", aboutPrototype: "حول هذا النموذج الأولي",
    related: "مقالات ذات صلة", browseCategories: "تصفح الفئات",
    moreToRead: "المزيد للقراءة", filedUnder: "مصنّف تحت",
    imgCaption: "صورة تجريبية لمعاينة التصميم — ستحل صورة حقيقية مناسبة محلها عند الإطلاق.",
    dummyNotice: "هذا محتوى تجريبي لمعاينة التصميم. النص والتاريخ ووقت القراءة عناصر مؤقتة وليست أبحاثًا منشورة.",
    listenTitle: "استمع إلى هذا المقال", ready: "جاهز للتشغيل",
    playing: "جارٍ التشغيل…", paused: "متوقف مؤقتًا", stop: "إيقاف", speed: "السرعة",
    voiceLanguage: "لغة الصوت",
    pressPlay: "اضغط تشغيل — سيُقرأ المقال بصوت عالٍ",
    listened: "تم الاستماع",
    listenNote: "يُقرأ المقال بصوت عالٍ باللغة التي اخترتها أعلاه. الصوت يأتي من جهازك أو متصفحك، لذا تعتمد الجودة واللغات المتاحة على جهازك. نص المقال محتوى تجريبي في هذا النموذج.",
    noVoice: "لم يتم العثور على صوت مناسب على هذا الجهاز، لذا سيُستخدم الصوت الافتراضي.",
    usingVoice: "صوت جهازك:",
    audioUnavailable: "تشغيل الصوت غير متاح في هذا المتصفح. جرّب إصدارًا حديثًا من Chrome أو Edge أو Safari أو Firefox.",
    playAudio: "تشغيل صوت المقال", pauseAudio: "إيقاف صوت المقال مؤقتًا",
    resumeAudio: "متابعة الاستماع",
    formNote: "نموذج أولي — الرسائل لا تُرسل ولا تُحفظ بعد. هذا النموذج يعرض التخطيط فقط.",
    yourName: "اسمك", email: "البريد الإلكتروني", subject: "الموضوع",
    message: "الرسالة", sendMessage: "إرسال الرسالة",
    formSent: "شكرًا لك. هذا نموذج تجريبي في النموذج الأولي، لذا لم يُرسل شيء. ستُضاف بيانات الاتصال الحقيقية قبل الإطلاق.",
    searchPh: "ابحث حسب الموضوع أو الفئة أو الكلمة المفتاحية",
    article: "مقال", articles: "مقالات", forWord: "عن",
    searchDummyNote: "كلها محتوى تجريبي في هذا النموذج.",
    noResults: "لا توجد مقالات تطابق هذا البحث. جرّب كلمة أقصر، مثل «الماء» أو «المدرسة» أو «الوظائف».",
    loadingSearch: "جارٍ تحميل البحث…", translating: "جارٍ الترجمة…",
    cat_health: "الصحة", cat_health_short: "الصحة",
    cat_health_d: "الوصول إلى الرعاية والوقاية والظروف اليومية التي تحافظ على صحة المجتمعات.",
    cat_education: "التعليم", cat_education_short: "التعليم",
    cat_education_d: "المدارس والمهارات وفرص التعلم للأطفال والشباب والبالغين.",
    cat_social: "العدالة الاجتماعية", cat_social_short: "العدالة الاجتماعية",
    cat_social_d: "وصول عادل إلى الحقوق والخدمات والفرص، مهما كانت خلفية الشخص.",
    cat_environment: "البيئة", cat_environment_short: "البيئة",
    cat_environment_d: "المناخ والطاقة النظيفة والمياه والغابات والمحيطات — والمجتمعات التي تعتمد عليها.",
    cat_sustainable: "المجتمعات والبنية التحتية المستدامة",
    cat_sustainable_short: "مجتمعات مستدامة",
    cat_sustainable_d: "السكن والنقل والمياه والأماكن العامة التي تجعل المدن تعمل لصالح الجميع.",
    cat_economic: "النمو الاقتصادي والحد من الفقر",
    cat_economic_short: "النمو الاقتصادي",
    cat_economic_d: "الوظائف والدخل والمشاريع الصغيرة، وكيف يمكن للنمو أن يصل إلى الأقل حظًا.",
    cat_gender: "المساواة بين الجنسين والإدماج الاجتماعي",
    cat_gender_short: "المساواة بين الجنسين",
    cat_gender_d: "مشاركة متساوية في التعليم والعمل والحياة العامة، وإزالة العوائق أمام الإدماج.",
    dom_country_d: "كيف تشكّل السياسات الوطنية والخدمات العامة والظروف المحلية النتائج لمجتمعات بأكملها.",
    dom_individual_d: "خيارات الأفراد وحقوقهم وواقعهم اليومي، وما يساعدهم على التقدم.",
    dom_organization_d: "كيف تخطط المنظمات غير الربحية والهيئات العامة والمجموعات المجتمعية لعملها وتموّله وتقيسه.",
  },
};

const LangContext = createContext({
  lang: "en", setLang: () => {}, t: (k) => DICT.en[k] || k,
  pending: 0, bumpPending: () => {},
});

export function useLang() {
  return useContext(LangContext);
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");
  const [pending, setPending] = useState(0);
  const bumpPending = useCallback((d) => {
    setPending((p) => Math.max(0, p + d));
  }, []);

  useEffect(() => {
    let initial = null;
    try {
      initial = window.localStorage.getItem(STORAGE_KEY);
    } catch {}
    if (!LANGS.some((l) => l.code === initial)) {
      const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
      initial = LANGS.some((l) => l.code === nav) ? nav : "en";
    }
    setLangState(initial);
  }, []);

  useEffect(() => {
    const meta = LANGS.find((l) => l.code === lang) || LANGS[0];
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
  }, [lang]);

  const setLang = useCallback((code) => {
    setLangState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {}
  }, []);

  const t = useCallback(
    (key) => (key && ((DICT[lang] && DICT[lang][key]) || DICT.en[key])) || "",
    [lang]
  );

  return (
    <LangContext.Provider value={{ lang, setLang, t, pending, bumpPending }}>
      {children}
      {pending > 0 && lang !== "en" ? (
        <div className="translating-pill" role="status" aria-live="polite">
          <span className="translating-spinner" aria-hidden="true" />
          {t("translating")}
        </div>
      ) : null}
    </LangContext.Provider>
  );
}

// Locale-aware date (Arabic/French/Spanish dates everywhere, incl. article header).
export function DateText({ iso }) {
  const { lang } = useLang();
  const locale = { en: "en-GB", fr: "fr-FR", es: "es-ES", ar: "ar-EG" }[lang] || "en-GB";
  const text = new Date(iso + "T00:00:00Z").toLocaleDateString(locale, {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
  return <time dateTime={iso}>{text}</time>;
}

// Dictionary text (UI chrome). Usable inside server components.
export function T({ k }) {
  const { t } = useLang();
  return <>{t(k)}</>;
}

export function SkipLink() {
  const { t } = useLang();
  return (
    <a className="skip-link" href="#main">
      {t("skip")}
    </a>
  );
}

// Pre-translated demo content (lib/pretranslations.js): instant, no API.
export function pretranslated(text, lang) {
  if (!text || lang === "en") return null;
  const entry = PRETRANSLATED[text];
  return (entry && entry[lang]) || null;
}

// ---- Content auto-translation engine -------------------------------------
const memCache = new Map();
const inflight = new Map();
const queue = []; // {text, lang, resolve}
let queueTimer = null;
let pendingHook = null;

function hash(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
function cacheGet(lang, text) {
  const key = `${lang}:${hash(text)}`;
  if (memCache.has(key)) return memCache.get(key);
  try {
    const v = window.localStorage.getItem(CACHE_PREFIX + key);
    if (v) {
      memCache.set(key, v);
      return v;
    }
  } catch {}
  return null;
}
function cacheSet(lang, text, value) {
  const key = `${lang}:${hash(text)}`;
  memCache.set(key, value);
  try {
    window.localStorage.setItem(CACHE_PREFIX + key, value);
  } catch {}
}

async function fetchMyMemory(text, lang) {
  const url =
    "https://api.mymemory.translated.net/get?q=" +
    encodeURIComponent(text) +
    "&langpair=en|" +
    lang;
  const res = await fetch(url);
  if (!res.ok) throw new Error("mymemory " + res.status);
  const data = await res.json();
  const out = data && data.responseData && data.responseData.translatedText;
  if (!out || /MYMEMORY WARNING|INVALID|QUERY LENGTH/i.test(out)) {
    throw new Error("mymemory quota/invalid");
  }
  return out;
}

async function fetchGoogle(text, lang) {
  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=" +
    lang +
    "&dt=t&q=" +
    encodeURIComponent(text);
  const res = await fetch(url);
  if (!res.ok) throw new Error("google " + res.status);
  const data = await res.json();
  const out = (data[0] || []).map((part) => part[0]).join("");
  if (!out) throw new Error("google empty");
  return out;
}

const SEP = "\n@@@\n";

async function translateChunk(items, lang) {
  // items: [{text, resolve}] joined under the ~500 char API limit.
  const joined = items.map((i) => i.text).join(SEP);
  let translated = null;
  try {
    translated = await fetchMyMemory(joined, lang);
  } catch {
    try {
      translated = await fetchGoogle(joined, lang);
    } catch {
      translated = null;
    }
  }
  if (translated) {
    const parts = translated.split(/@@@/);
    if (parts.length === items.length) {
      items.forEach((item, idx) => {
        const value = parts[idx].trim() || item.text;
        cacheSet(lang, item.text, value);
        item.resolve(value);
      });
      return;
    }
  }
  // Graceful fallback: show the English source, never break the page.
  items.forEach((item) => item.resolve(item.text));
}

function flushQueue() {
  queueTimer = null;
  const byLang = {};
  while (queue.length) {
    const item = queue.shift();
    (byLang[item.lang] = byLang[item.lang] || []).push(item);
  }
  Object.entries(byLang).forEach(([lang, items]) => {
    let chunk = [];
    let size = 0;
    const run = (c) => {
      if (pendingHook) pendingHook(1);
      translateChunk(c, lang).finally(() => {
        if (pendingHook) pendingHook(-1);
      });
    };
    items.forEach((item) => {
      const len = item.text.length + SEP.length;
      if (size + len > 450 && chunk.length) {
        run(chunk);
        chunk = [];
        size = 0;
      }
      // A single long paragraph: split by sentences under the limit.
      if (item.text.length > 450) {
        const sentences =
          item.text.match(/[^.!?؟]+[.!?؟]+|\S[^.!?؟]*$/g) || [item.text];
        const sub = sentences.map((s) => ({
          text: s.trim(),
          resolve: () => {},
        }));
        const results = new Array(sub.length);
        let done = 0;
        sub.forEach((s, idx) => {
          s.resolve = (v) => {
            results[idx] = v;
            done += 1;
            if (done === sub.length) {
              const value = results.join(" ");
              if (value.trim() && value !== item.text) {
                cacheSet(lang, item.text, value);
              }
              item.resolve(value || item.text);
            }
          };
        });
        // Recurse through the same chunking for the sentence pieces.
        sub.forEach((s) => queue.push({ ...s, lang }));
        if (!queueTimer) queueTimer = setTimeout(flushQueue, 30);
        return;
      }
      chunk.push(item);
      size += len;
    });
    if (chunk.length) run(chunk);
  });
}

export function translateText(text, lang) {
  if (!text || lang === "en") return Promise.resolve(text);
  const pre = pretranslated(text, lang);
  if (pre) return Promise.resolve(pre);
  const cached = cacheGet(lang, text);
  if (cached) return Promise.resolve(cached);
  const key = `${lang}:${hash(text)}`;
  if (inflight.has(key)) return inflight.get(key);
  const promise = new Promise((resolve) => {
    queue.push({ text, lang, resolve });
    if (!queueTimer) queueTimer = setTimeout(flushQueue, 60);
  }).then((value) => {
    inflight.delete(key);
    return value;
  });
  inflight.set(key, promise);
  return promise;
}

export async function translateTexts(texts, lang) {
  return Promise.all(texts.map((t) => translateText(t, lang)));
}

// Auto-translated content text (article titles, excerpts, body, tags…).
export function AutoText({ text }) {
  const { lang, bumpPending } = useLang();
  const [value, setValue] = useState(text);
  const bumpRef = useRef(bumpPending);
  bumpRef.current = bumpPending;
  pendingHook = bumpPending;

  useEffect(() => {
    let alive = true;
    if (lang === "en" || !text) {
      setValue(text);
      return;
    }
    const pre = pretranslated(text, lang);
    if (pre) {
      setValue(pre);
      return;
    }
    const cached = cacheGet(lang, text);
    if (cached) {
      setValue(cached);
      return;
    }
    setValue(text); // English while translating; layout never breaks.
    translateText(text, lang).then((v) => {
      if (alive) setValue(v);
    });
    return () => {
      alive = false;
    };
  }, [text, lang]);

  return <>{value}</>;
}
