// ZEBIS prototype content.
// Edit categories and articles here. Every article below is dummy content
// for design preview only — replace it with real, checked content before launch.

export const SITE = {
  name: "ZEBIS",
  tagline: "Impact Beyond Boundaries",
  description:
    "ZEBIS is a non-profit initiative sharing research, facts and practical ideas on health, education, social justice, the environment and inclusive growth.",
  url: "https://zebis.org",
};

export const DOMAINS = [
  {
    slug: "country",
    name: "Country",
    description:
      "How national policy, public services and local conditions shape outcomes for whole communities.",
  },
  {
    slug: "individual",
    name: "Individual",
    description:
      "The choices, rights and daily realities of individual people, and what helps them move forward.",
  },
  {
    slug: "organization",
    name: "Organization",
    description:
      "How non-profits, public bodies and community groups plan, fund and measure their work.",
  },
];

export const CATEGORIES = [
  {
    slug: "health",
    image: "/images/health-workers.jpg",
    name: "Health",
    short: "Health",
    accent: "green",
    description:
      "Access to care, prevention and the everyday conditions that keep communities well.",
  },
  {
    slug: "education",
    image: "/images/school.jpg",
    name: "Education",
    short: "Education",
    accent: "blue",
    description:
      "Schools, skills and learning opportunities for children, young people and adults.",
  },
  {
    slug: "social-justice",
    image: "/images/peace.jpg",
    name: "Social justice",
    short: "Social justice",
    accent: "blue",
    description:
      "Fair access to rights, services and opportunity, whatever a person's background.",
  },
  {
    slug: "environment",
    image: "/images/climate.jpg",
    name: "Environment",
    short: "Environment",
    accent: "green",
    description:
      "Climate, clean energy, water, forests and oceans — and the communities that depend on them.",
  },
  {
    slug: "sustainable-communities",
    image: "/images/community.jpg",
    name: "Sustainable communities and infrastructure",
    short: "Sustainable communities",
    accent: "green",
    description:
      "Housing, transport, water and public spaces that make towns and cities work for everyone.",
  },
  {
    slug: "economic-growth",
    image: "/images/jobs.jpg",
    name: "Economic growth and poverty reduction",
    short: "Economic growth",
    accent: "blue",
    description:
      "Jobs, incomes and small enterprise, and how growth can reach people with the least.",
  },
  {
    slug: "gender-equality",
    image: "/images/women.jpg",
    name: "Gender equality and social inclusion",
    short: "Gender equality",
    accent: "blue",
    description:
      "Equal participation in education, work and public life, and removing barriers to inclusion.",
  },
];

// Each article: dummy content for design preview. Body paragraphs are
// placeholder text written for layout purposes, not published research.
const body = (topic, angle) => [
  `This is dummy content for design preview. It shows how a ZEBIS article on ${topic} would be laid out once real, checked content is ready to publish.`,
  `A finished article in this space would open with the main finding in plain language, explain where the information comes from, and set out why it matters for readers. ${angle}`,
  `The middle of the article would work through the evidence step by step: what is known, what is still uncertain, and how different communities are affected in different ways. Charts and short pull-out figures would sit alongside the text, each one labelled with its source and date.`,
  `It would close with practical next steps — what a reader, a community group or a local official could reasonably do next — and links to related ZEBIS articles so the topic can be followed across categories.`,
  `Until the real article is written and reviewed, this placeholder text, the date and the reading time are dummy content and should not be quoted or shared as fact.`,
];

export const ARTICLES = [
  {
    slug: "peace-and-prosperity-for-people-and-the-planet",
    image: "/images/peace.jpg",
    title: "Peace and Prosperity for People and the Planet",
    excerpt:
      "Peace, dignity and opportunity for every community — what that means in practice, and where progress is hardest.",
    category: "social-justice",
    domain: "country",
    date: "2026-12-24",
    readingTime: 5,
    tags: ["peace", "dignity", "opportunity", "communities"],
    featured: true,
    trending: true,
    body: body(
      "peace and prosperity",
      "It would look at how safety, fair services and a voice in local decisions support each other, rather than treating them as separate goals."
    ),
  },
  {
    slug: "tackling-climate-change-preserving-oceans-and-forests",
    image: "/images/ocean.jpg",
    title: "Tackling Climate Change, Preserving Oceans and Forests",
    excerpt:
      "Climate action protects our oceans, forests, farms and cities. A look at clean energy, conservation and community-led solutions.",
    category: "environment",
    domain: "country",
    date: "2026-12-23",
    readingTime: 6,
    tags: ["climate", "oceans", "forests", "clean energy"],
    featured: true,
    trending: true,
    body: body(
      "climate change, oceans and forests",
      "It would connect national climate plans with the local work of protecting coastlines, replanting trees and keeping water clean."
    ),
  },
  {
    slug: "education-and-health-for-stronger-communities",
    image: "/images/education-health.jpg",
    title: "Education and Health for Stronger Communities",
    excerpt:
      "Quality education and accessible health care open doors for everyone. Why the two services work best together.",
    category: "education",
    domain: "organization",
    date: "2026-12-22",
    readingTime: 5,
    tags: ["education", "health care", "access", "communities"],
    featured: true,
    trending: true,
    body: body(
      "education and health",
      "It would show how a child who is well nourished and treated early is more likely to stay in school, and how schools help families reach health services."
    ),
  },
  {
    slug: "clean-water-close-to-home",
    image: "/images/clean-water.jpg",
    title: "Clean Water Close to Home: What Changes First",
    excerpt:
      "When safe water is a short walk away, time, health and school attendance all change. The order of those changes matters.",
    category: "health",
    domain: "individual",
    date: "2026-12-21",
    readingTime: 4,
    tags: ["clean water", "prevention", "daily life"],
    trending: true,
    body: body(
      "clean water access",
      "It would follow one household's day before and after a reliable water point arrives, using interviews rather than general claims."
    ),
  },
  {
    slug: "community-health-workers-first-point-of-care",
    image: "/images/health-workers.jpg",
    title: "Community Health Workers as the First Point of Care",
    excerpt:
      "In many districts the nearest help is not a hospital. How community health workers are trained, supported and supervised.",
    category: "health",
    domain: "organization",
    date: "2026-12-20",
    readingTime: 6,
    tags: ["health workers", "primary care", "training"],
    body: body(
      "community health workers",
      "It would set out what these workers can and cannot do, and why supervision and supplies matter as much as training."
    ),
  },
  {
    slug: "keeping-girls-in-secondary-school",
    image: "/images/girls-school.jpg",
    title: "Keeping Girls in Secondary School, Year by Year",
    excerpt:
      "Drop-out rarely happens all at once. The points in the school year where support makes the most difference.",
    category: "education",
    domain: "individual",
    date: "2026-12-19",
    readingTime: 5,
    tags: ["girls' education", "secondary school", "retention"],
    trending: true,
    body: body(
      "girls' secondary education",
      "It would map the school year — fees, exams, transport, family work — and show where small, timed help keeps a student enrolled."
    ),
  },
  {
    slug: "legal-identity-and-access-to-services",
    image: "/images/legal-identity.jpg",
    title: "A Name on Paper: Legal Identity and Access to Services",
    excerpt:
      "Without documents, people can be turned away from clinics, schools and banks. What registration drives actually involve.",
    category: "social-justice",
    domain: "individual",
    date: "2026-12-18",
    readingTime: 5,
    tags: ["legal identity", "rights", "public services"],
    body: body(
      "legal identity",
      "It would explain the documents involved, the cost to families, and how mobile registration teams reach people far from an office."
    ),
  },
  {
    slug: "planting-trees-that-survive",
    image: "/images/trees.jpg",
    title: "Planting Trees That Survive Their First Three Years",
    excerpt:
      "A planting day is the easy part. Species choice, water and local ownership decide whether a woodland is still there later.",
    category: "environment",
    domain: "organization",
    date: "2026-12-17",
    readingTime: 4,
    tags: ["forests", "restoration", "local ownership"],
    body: body(
      "tree planting and restoration",
      "It would compare planting projects by survival after three years, not by seedlings put in the ground on day one."
    ),
  },
  {
    slug: "safe-routes-to-school-and-market",
    image: "/images/safe-routes.jpg",
    title: "Safe Routes to School and Market",
    excerpt:
      "Lighting, crossings and maintained footpaths sound minor. For daily journeys they decide who can travel at all.",
    category: "sustainable-communities",
    domain: "country",
    date: "2026-12-16",
    readingTime: 4,
    tags: ["transport", "safety", "public space"],
    body: body(
      "safe local routes",
      "It would audit one route on foot with residents and list the fixes in order of cost and effect."
    ),
  },
  {
    slug: "housing-that-stays-affordable",
    image: "/images/housing.jpg",
    title: "Housing That Stays Affordable After the Ribbon-Cutting",
    excerpt:
      "Building homes is one budget; maintaining them is another. How housing projects plan for the second decade, not just the first year.",
    category: "sustainable-communities",
    domain: "organization",
    date: "2026-12-15",
    readingTime: 6,
    tags: ["housing", "maintenance", "cities"],
    body: body(
      "affordable housing",
      "It would follow service charges, repairs and residents' associations over time, where many projects quietly succeed or fail."
    ),
  },
  {
    slug: "small-loans-and-steady-incomes",
    image: "/images/small-loans.jpg",
    title: "Small Loans, Steady Incomes: Reading the Fine Print",
    excerpt:
      "Credit can help a small business buy stock at the right time. It can also trap it. The terms that separate the two.",
    category: "economic-growth",
    domain: "individual",
    date: "2026-12-14",
    readingTime: 5,
    tags: ["small business", "credit", "income"],
    trending: true,
    body: body(
      "small business credit",
      "It would work through a real loan offer line by line — interest, fees, repayment dates — in language a first-time borrower can use."
    ),
  },
  {
    slug: "jobs-that-reach-young-people",
    image: "/images/jobs.jpg",
    title: "Jobs That Reach Young People Where They Live",
    excerpt:
      "Training only works when employers are involved from the start. Three models that link courses to actual vacancies.",
    category: "economic-growth",
    domain: "country",
    date: "2026-12-13",
    readingTime: 6,
    tags: ["youth employment", "skills", "training"],
    body: body(
      "youth employment",
      "It would compare training models by how many graduates are still in work a year later, not by enrolment numbers."
    ),
  },
  {
    slug: "women-in-local-decision-making",
    image: "/images/women.jpg",
    title: "Women in Local Decision-Making, Beyond the Quota",
    excerpt:
      "A seat at the table is a start. Speaking time, committee roles and budgets decide whether it changes anything.",
    category: "gender-equality",
    domain: "country",
    date: "2026-12-12",
    readingTime: 5,
    tags: ["representation", "local government", "inclusion"],
    body: body(
      "women in local decision-making",
      "It would look past headline seat counts to who chairs committees, who speaks, and whose proposals get funded."
    ),
  },
  {
    slug: "accessible-services-for-disabled-people",
    image: "/images/accessible.jpg",
    title: "Accessible Services Are a Design Choice",
    excerpt:
      "Ramps, large print, sign language and step-free counters are planned or they are absent. Auditing a public office, item by item.",
    category: "gender-equality",
    domain: "organization",
    date: "2026-12-11",
    readingTime: 4,
    tags: ["disability", "accessibility", "inclusion"],
    body: body(
      "accessible public services",
      "It would publish a plain checklist any office can use, with the cost of each fix stated next to it."
    ),
  },
];

// Category slug -> i18n dictionary key. Kept in this plain module (not
// lib/i18n.js, which is a client component module) so server components
// can read it during static rendering.
export const CAT_KEYS = {
  health: "cat_health", education: "cat_education",
  "social-justice": "cat_social", environment: "cat_environment",
  "sustainable-communities": "cat_sustainable",
  "economic-growth": "cat_economic", "gender-equality": "cat_gender",
};

export const categoryBySlug = (slug) => CATEGORIES.find((c) => c.slug === slug);
export const domainBySlug = (slug) => DOMAINS.find((d) => d.slug === slug);
export const articleBySlug = (slug) => ARTICLES.find((a) => a.slug === slug);
export const articlesInCategory = (slug) =>
  ARTICLES.filter((a) => a.category === slug);
export const articlesInDomain = (slug) => ARTICLES.filter((a) => a.domain === slug);
export const relatedArticles = (article, count = 3) =>
  ARTICLES.filter(
    (a) =>
      a.slug !== article.slug &&
      (a.category === article.category || a.domain === article.domain)
  ).slice(0, count);

export function formatDate(iso, lang = "en") {
  const locale = { en: "en-GB", fr: "fr-FR", es: "es-ES", ar: "ar-EG" }[lang] || "en-GB";
  return new Date(iso + "T00:00:00Z").toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Dummy figures for the insights chart only. Not real data.
export const DUMMY_CHART = {
  title: "Articles planned per category, first quarter",
  note: "Dummy data for design preview — not real figures.",
  bars: [
    { label: "Health", value: 18 },
    { label: "Education", value: 22 },
    { label: "Social justice", value: 14 },
    { label: "Environment", value: 20 },
    { label: "Communities", value: 12 },
    { label: "Economic growth", value: 16 },
    { label: "Gender equality", value: 15 },
  ],
};
