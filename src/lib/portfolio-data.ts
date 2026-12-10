// Portfolio data for Mohamed Bakkouri
// Centralized so content is easy to update later

export const siteUrl = "https://www.bakkouri.me";

export const profile = {
  name: "Mohamed Bakkouri",
  firstName: "Mohamed",
  lastName: "Bakkouri",
  role: "Futur lauréat en marketing et action commerciale",
  headline:
    "Futur lauréat en marketing et action commerciale à l'ENCG Fès - ex-CPGEiste",
  location: "Fès, Maroc",
  email: "mo.bakkouri@gmail.com",
  phone: "+212 6 49 94 22 04",
  phoneHref: "tel:+212649942204",
  linkedin: "https://www.linkedin.com/in/mohamedbakkouri/",
  linkedinCerts:
    "https://www.linkedin.com/in/mohamedbakkouri/details/certifications/",
  github: "https://github.com/BakkouriMohamed",
  bioLead:
    "Futur lauréat en marketing et action commerciale à l'ENCG Fès - ex-CPGEiste. J'ai développé des compétences en communication digitale, création de contenu, SEO, SEA et gestion des réseaux sociaux.",
  bioMore:
    "Je souhaite mettre mes compétences au service d'une entreprise afin de renforcer sa visibilité, développer sa relation client et contribuer à la réussite de ses actions commerciales et digitales.",
  tagline: "SEO · Social Media · Analytics",
  portfolioPeriod: "2022 — 2027",
};

export const languages = [
  { name: "Arabe", level: "Langue maternelle", code: "AR" },
  { name: "Français", level: "Avancé", code: "FR" },
  { name: "Anglais", level: "Courant", code: "EN" },
];

export const education = [
  {
    degree: "5ème année — Marketing et action commerciale",
    school: "ENCG Fès",
    period: "2026 — 2027",
  },
  {
    degree: "Classe préparatoire aux grandes écoles — ECS",
    school: "CPGE ECS",
    period: "2022 — 2024",
  },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  tags: string[];
  description: string;
  metric: string | null;
  logo: string | null;
};

export const experiences: Experience[] = [
  {
    role: "Digital Marketing Intern — SEO, GEO & Lead Generation",
    company: "Phikra Creative",
    location: "Maroc",
    period: "Juil. — Nov. 2026",
    tags: ["SEO", "GEO", "Lead Generation", "Funnels"],
    description:
      "Optimisation SEO et GEO de sites web (e-commerce, importation B2B, santé) : recherche de mots-clés, optimisation on-page, SEO technique et amélioration de la visibilité organique. Mise en œuvre de stratégies de référencement naturel à partir de zéro et optimisation du SEO local d'une clinique, avec renforcement de sa présence digitale sur LinkedIn. Contribution à la création de funnels marketing et à la génération de leads.",
    metric: null,
    logo: "/logo-phikra.png",
  },
  {
    role: "Responsable marketing produit",
    company: "Marjane Group",
    location: "Fès",
    period: "Mai — Juil. 2026",
    tags: ["Marketing produit", "Retail", "Merchandising"],
    description:
      "Participation au suivi des produits du rayon Bazar et à leur mise en avant en magasin et gestion du stock. Observation de l'offre, des besoins clients et des pratiques terrain pour améliorer la présentation des articles. Collaboration avec les équipes sur site pour améliorer la visibilité des articles, faciliter le repérage des produits et mieux répondre aux attentes des clients.",
    metric: null,
    logo: "/logo-marjane.jpg",
  },
  {
    role: "Digital Marketing Manager",
    company: "Ghaiti Event",
    location: "Rabat",
    period: "Juil. — Août 2025",
    tags: ["Social Media", "Meta Ads", "Campagnes"],
    description:
      "Gestion des réseaux sociaux de l'entreprise : création de contenus, publication des posts et suivi des interactions. Lancement de campagnes publicitaires via Meta Ads, avec suivi du ciblage et des performances. Amélioration de la visibilité des pages de l'entreprise sur les réseaux sociaux.",
    metric: "+50% de visibilité",
    logo: "/logo-ghaiti.jpg",
  },
  {
    role: "Digital Marketing Specialist",
    company: "UrbanFlex",
    location: "Remote (Paris)",
    period: "Juin — Juil. 2025",
    tags: ["Social Media", "Google Business", "Conversion"],
    description:
      "Gestion des réseaux sociaux pour les projets clients de l'agence : création de contenus, publication et suivi des interactions. Gestion des Google Business Profile des clients. Création de contenus publicitaires orientés conversion pour promouvoir les offres des clients sur Instagram et Facebook. Amélioration de la visibilité des pages gérées.",
    metric: "+30 à 70% de visibilité",
    logo: null,
  },
];

export const skills = [
  { name: "SEO", category: "Acquisition" },
  { name: "SEA (Google & Meta Ads)", category: "Acquisition" },
  { name: "GEO / AEO", category: "Acquisition" },
  { name: "Social Media", category: "Community" },
  { name: "Content Marketing", category: "Création" },
  { name: "Analytics", category: "Données" },
];

export const tools = [
  "Google Analytics",
  "Meta Business Suite",
  "Google Ads",
  "Meta Ads",
  "Google Sheets",
  "Canva Pro",
  "WordPress",
  "Shopify",
  "Notion",
  "Google Search Console",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Adobe InDesign",
  "Adobe Premiere Pro",
  "Adobe After Effects",
  "Adobe Lightroom",
  "CapCut",
];

export const qualities = [
  "Esprit analytique",
  "Créativité",
  "Orienté résultats",
  "Vision stratégique",
  "Rigueur académique",
  "Adaptabilité",
];

export type ProjectImage = { src: string; alt: string };

export type Project = {
  name: string;
  subtitle: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  image: string | null;
  featured?: boolean;
  context?: string;
  link?: string;
  images?: ProjectImage[];
  mobileImage?: ProjectImage;
};

export const projects: Project[] = [
  {
    name: "OFFMAP",
    subtitle: "Agence de voyage mystère au Maroc",
    category: "Stratégie digitale · Site web · Branding",
    year: "2026",
    featured: true,
    context:
      "Digital Strategy Challenge — module Stratégie Marketing Digital (ENCG Fès)",
    description:
      "OFFMAP est une agence de voyage mystère : le voyageur choisit un univers — Atlas, Sahara ou La Mer — et l'équipe organise un séjour dont la destination reste scellée dans une enveloppe jusqu'à 30 minutes avant le départ. J'ai construit la marque, de son positionnement « OFF le quotidien, ON l'aventure » à un code couleur de billets propre à chaque univers. J'ai ensuite conçu le storytelling et le parcours utilisateur du site — 4 étapes Choisir → Planifier → Sceller → Partir, tableau des départs, carte cadeau, billet privé — puis je l'ai mis en ligne.",
    tags: ["Stratégie digitale", "Branding", "Site web", "UX copywriting"],
    link: "https://offmapagency.vercel.app",
    image: "/projects/offmap/hero.webp",
    images: [
      {
        src: "/projects/offmap/hero.webp",
        alt: "OFFMAP — page d'accueil du site",
      },
      {
        src: "/projects/offmap/univers.webp",
        alt: "OFFMAP — choix de l'univers : Atlas, Sahara ou La Mer",
      },
      {
        src: "/projects/offmap/etapes.webp",
        alt: "OFFMAP — les 4 étapes : Choisir, Planifier, Sceller, Partir",
      },
      {
        src: "/projects/offmap/departs.webp",
        alt: "OFFMAP — tableau des départs",
      },
    ],
    mobileImage: {
      src: "/projects/offmap/mobile.webp",
      alt: "OFFMAP — version mobile du site",
    },
  },
  {
    name: "Ghmoiya",
    subtitle: "Marque de Makeup",
    category: "Branding · Identité de marque",
    year: "2026",
    description:
      "Développement complet d'une marque de cosmétiques premium : positionnement haut de gamme autour de la Figue de Barbarie, identité visuelle raffinée et stratégie de marque complète — du naming au déploiement.",
    tags: ["Branding", "Positionnement", "Identité visuelle"],
    image: "/project-ghmoiya.jpg",
  },
  {
    name: "Ghaiti",
    subtitle: "Stratégie Événementielle",
    category: "Social Media · Événementiel",
    year: "2025",
    description:
      "Stratégie marketing pour une agence événementielle : recherche d'appels d'offres, confirmation, organisation des événements avec l'équipe du marketing événementiel. Campagnes social media, gestion de contenu et création d'engagement autour des événements. Activation multi-canal et suivi de performance.",
    tags: ["Social Media", "Campagnes", "Événementiel"],
    image: "/project-ghaiti.jpg",
  },
  {
    name: "UrbanFlex",
    subtitle: "Visibilité Digitale",
    category: "SEO & Contenu",
    year: "2025",
    description:
      "Contenus orientés conversion, optimisation SEO visuelle et technique pour maximiser la visibilité en ligne et générer des leads qualifiés. Travail en remote avec une équipe Parisienne.",
    tags: ["SEO", "Contenu", "Conversion"],
    image: "/project-urbanflex.jpg",
  },
];

export const certifications = [
  {
    name: "AI-Powered Shopping Ads",
    year: "2024",
    issuer: "Google",
    credentialId: "Skillshop",
  },
  {
    name: "Google Analytics",
    year: "2024",
    issuer: "Google",
    credentialId: "Skillshop",
  },
  {
    name: "Create and Optimize Google Display Ads Campaigns",
    year: "2025",
    issuer: "Google",
    credentialId: "Skillshop",
  },
  {
    name: "Attract and Engage Customers with Digital Marketing",
    year: "2025",
    issuer: "Google",
    credentialId: "Google",
  },
  {
    name: "Advertising with Meta",
    year: "2025",
    issuer: "Meta",
    credentialId: "Meta",
  },
];

/** French number word for small counts, used in section descriptions. */
export function countWord(n: number, capitalize = true): string {
  const words = [
    "zéro",
    "un",
    "deux",
    "trois",
    "quatre",
    "cinq",
    "six",
    "sept",
    "huit",
    "neuf",
    "dix",
  ];
  const w = words[n] ?? String(n);
  return capitalize ? w.charAt(0).toUpperCase() + w.slice(1) : w;
}

/** Unique issuers, e.g. "Google, Meta". */
export const certIssuers = Array.from(
  new Set(certifications.map((c) => c.issuer))
).join(", ");

export const navSections = [
  { label: "Profil", href: "#about", index: "01" },
  { label: "Expérience", href: "#experience", index: "02" },
  { label: "Compétences", href: "#skills", index: "03" },
  { label: "Projets", href: "#projects", index: "04" },
  { label: "Certifs", href: "#certs", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
];
