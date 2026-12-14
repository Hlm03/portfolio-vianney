export const site = {
  name: "Hlm DESIGN",
  person: "H. Vianney HADONOU",
  title: "Designer 3D · UI/UX · Frontend",
  tagline: "De l'idée au produit — 3D, interfaces & web pour startups",
  location: "Cotonou, Bénin",
  rating: "4,9★ ComeUp",
  formspree: "https://formspree.io/f/mrenwdby",
  comeup: "https://comeup.com/fr/@vianney-hlm",
  url: "https://portfolio-vianney.vercel.app",
} as const;

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/#work", label: "Projets" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "À propos" },
  { href: "/#contact", label: "Contact" },
] as const;

export const services = [
  {
    id: "3d", num: "01", title: "Design 3D",
    subtitle: "Produit · Animation · VFX · Archviz",
    description: "Modélisation objet & produit, animation publicitaire 3D, intégration VFX dans des prises réelles, et visualisation architecturale pour faire briller votre offre.",
    tags: ["Modélisation", "Animation", "VFX", "Archviz"],
  },
  {
    id: "ux", num: "02", title: "Design UI/UX",
    subtitle: "Architecture · Wireframes · Interface · Proto",
    description: "Analyse et architecture UX, wireframing, design d'interface et prototypage — pour des produits clairs, utilisables et prêts à convaincre des utilisateurs et des investisseurs.",
    tags: ["UX", "Wireframes", "UI", "Prototype"],
  },
  {
    id: "web", num: "03", title: "Développement Web",
    subtitle: "Next.js · Tailwind · WebGL / Three.js",
    description: "Frontend sur mesure avec React, Next.js et Tailwind. Intégration web 3D (WebGL, Three.js) pour des expériences immersives qui différencient votre startup.",
    tags: ["Next.js", "Tailwind", "Three.js", "WebGL"],
  },
] as const;

export const processSteps = [
  { num: "01", title: "Brief", text: "On clarifie objectifs, audience et contraintes. Gratuit, sans engagement." },
  { num: "02", title: "Concept", text: "Direction créative, moodboards et architecture (UX ou 3D selon le besoin)." },
  { num: "03", title: "Design", text: "UI, 3D ou les deux — itérations jusqu'à validation claire." },
  { num: "04", title: "Build", text: "Intégration frontend / web 3D, optimisations performance." },
  { num: "05", title: "Livraison", text: "Mise en ligne, handoff et support post-lancement." },
] as const;
