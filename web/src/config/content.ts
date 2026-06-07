import {
  BarChart3,
  Bell,
  Bot,
  CheckCircle2,
  CircleDollarSign,
  Compass,
  Goal,
  Layers3,
  LineChart,
  LockKeyhole,
  MessageCircle,
  Radar,
  ShieldCheck,
  Sparkles,
  TimerReset,
  Trophy,
  UsersRound
} from "lucide-react";

export const navItems = [
  { label: "Méthode", href: "/#methode" },
  { label: "Discord", href: "/#discord" },
  { label: "Fonctionnalités", href: "/#features" },
  { label: "Offres", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" }
];

export const heroStats = [
  { label: "Formats d’analyse", value: 3, suffix: "" },
  { label: "Seuils de confiance", value: 4, suffix: "" },
  { label: "Approche", value: 100, suffix: "% transparente" }
];

export const methodSteps = [
  {
    title: "Les matchs sont analysés",
    text: "Forme récente, contexte, dynamique offensive et défensive sont regroupés avant publication.",
    icon: Radar
  },
  {
    title: "Les signaux sont pondérés",
    text: "Chaque signal est replacé dans une lecture probabiliste, sans survaloriser un seul indicateur.",
    icon: Layers3
  },
  {
    title: "Une confiance est attribuée",
    text: "La publication distingue les scénarios lisibles des situations trop incertaines.",
    icon: ShieldCheck
  },
  {
    title: "Si le signal est faible : No Bet",
    text: "L’absence de sélection fait partie de la méthode quand les données ne convergent pas.",
    icon: TimerReset
  }
];

export const features = [
  {
    title: "Prédictions 1X2",
    text: "Lecture structurée des issues principales avec contexte et niveau de confiance.",
    icon: Goal
  },
  {
    title: "Over/Under 2.5",
    text: "Analyse dédiée aux profils de matchs ouverts, fermés ou trop ambigus.",
    icon: BarChart3
  },
  {
    title: "Combinés sélectionnés",
    text: "Assemblages prudents autour de matchs cohérents, notamment pour les grands tournois.",
    icon: Sparkles
  },
  {
    title: "Niveaux de confiance",
    text: "Chaque publication indique la lecture du risque et les limites du signal.",
    icon: LineChart
  },
  {
    title: "Messages No Bet",
    text: "Un signal insuffisant peut mener à une recommandation d’abstention claire.",
    icon: ShieldCheck
  },
  {
    title: "Publications Discord",
    text: "Analyses, annonces et contenus premium sont organisés dans des espaces dédiés.",
    icon: MessageCircle
  }
];

export const analysisExamples = [
  {
    match: "Lyon vs Marseille",
    market: "Over/Under 2.5",
    signal: "Over 2.5",
    confidence: 72,
    decision: "Analyse premium",
    tags: ["volume offensif", "forme récente", "rythme élevé"],
    note: "Exemple fictif, non prédictif."
  },
  {
    match: "Paris vs Lille",
    market: "1X2",
    signal: "Victoire domicile",
    confidence: 64,
    decision: "Surveillance avant publication",
    tags: ["avantage terrain", "rotation possible", "cote à vérifier"],
    note: "Exemple fictif, non prédictif."
  },
  {
    match: "Portugal vs Uruguay",
    market: "Combiné CDM 2026",
    signal: "Sélection à confirmer",
    confidence: 58,
    decision: "No Bet si la valeur reste insuffisante",
    tags: ["tournoi", "contexte", "incertitude"],
    note: "Exemple fictif, non prédictif."
  }
];

export const pricingPlans = [
  {
    name: "Discord gratuit",
    price: "0 €",
    cadence: "accès libre",
    description: "Communauté, annonces et informations générales. Les analyses premium ne sont pas incluses.",
    features: ["Accès communauté", "Annonces du projet", "Discussions football", "Informations générales"],
    cta: "Rejoindre le Discord",
    variant: "free" as const,
    icon: UsersRound
  },
  {
    name: "Compétition unique",
    price: "2,99 €",
    cadence: "par mois",
    description: "Accès à une compétition précise, par exemple un championnat couvert ou la CDM 2026.",
    features: ["Une compétition au choix", "Analyses Discord premium", "1X2 et Over/Under 2.5", "Combinés liés à la compétition"],
    cta: "Choisir cette offre",
    variant: "standard" as const,
    icon: Trophy
  },
  {
    name: "All Access",
    price: "6,99 €",
    cadence: "par mois",
    description: "Accès à toutes les compétitions couvertes et aux publications premium disponibles.",
    features: ["Toutes les compétitions", "CDM 2026 incluse", "Analyses avancées", "Meilleur choix pour suivre plusieurs ligues"],
    cta: "Accéder à tout",
    variant: "featured" as const,
    icon: LockKeyhole
  }
];

export const planRows = [
  { label: "Communauté Discord", free: true, competition: true, allAccess: true },
  { label: "Annonces et informations générales", free: true, competition: true, allAccess: true },
  { label: "Analyses premium", free: false, competition: true, allAccess: true },
  { label: "Compétition dédiée", free: false, competition: true, allAccess: true },
  { label: "Toutes les compétitions couvertes", free: false, competition: false, allAccess: true },
  { label: "Combinés CDM 2026", free: false, competition: true, allAccess: true }
];

export const faqs = [
  {
    question: "Est-ce que le Discord gratuit contient des pronostics gratuits ?",
    answer: "Non. Il sert à rejoindre la communauté, suivre les annonces, comprendre le projet et échanger autour du football."
  },
  {
    question: "Est-ce que Soccer Pronos promet des résultats financiers ?",
    answer: "Non. Le service publie des analyses probabilistes et transparentes. Une analyse ne garantit jamais l’issue d’un match."
  },
  {
    question: "Où sont publiées les analyses ?",
    answer: "Sur Discord, dans les espaces réservés aux abonnés selon l’offre choisie."
  },
  {
    question: "Qu’est-ce qu’un No Bet ?",
    answer: "C’est une décision d’abstention lorsque les signaux sont trop faibles, contradictoires ou insuffisamment exploitables."
  },
  {
    question: "Le paiement est-il géré sur le site ?",
    answer: "Non. La landing redirige uniquement vers les liens Stripe configurés pour les abonnements existants."
  }
];

export const discordHighlights = [
  { label: "Communauté", text: "Échanges football et suivi des annonces.", icon: UsersRound },
  { label: "Staff", text: "Publications structurées dans les bons salons.", icon: Bell },
  { label: "Premium", text: "Analyses réservées aux abonnés actifs.", icon: LockKeyhole }
];

export const proofItems = [
  { title: "Probabilités avant intuition", text: "Chaque angle est présenté comme une lecture de signaux, pas comme une certitude.", icon: Compass },
  { title: "Sélection stricte", text: "La méthode accepte de ne rien publier quand le contexte n’est pas assez clair.", icon: CheckCircle2 },
  { title: "Accessible et cadré", text: "Deux abonnements simples, une communauté gratuite, un rappel constant de prudence.", icon: CircleDollarSign },
  { title: "Automatisation utile", text: "Les données assistent la décision éditoriale sans effacer le contexte sportif.", icon: Bot }
];
