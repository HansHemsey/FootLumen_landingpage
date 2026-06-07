export type CtaKind =
  | "discord"
  | "offers"
  | "competition"
  | "allAccess"
  | "methodology"
  | "glossary"
  | "responsible"
  | "implicitTool"
  | "combinedTool";

export type ContentSection = {
  title: string;
  body: string[];
  bullets?: string[];
};

export type SeoContentPage = {
  path: string;
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  sections: ContentSection[];
  ctas: { label: string; kind: CtaKind }[];
  related: { label: string; href: string }[];
};

export type ArticleContent = SeoContentPage & {
  date: string;
  category: string;
};

export const businessPages: SeoContentPage[] = [
  {
    path: "/discord",
    eyebrow: "Communauté",
    title: "Le centre de diffusion FootLumen est sur Discord",
    description:
      "Rejoignez le Discord FootLumen pour suivre les annonces, échanger autour du football et découvrir l’approche data du projet.",
    intro:
      "FootLumen est pensé Discord-first : la landing présente le projet, mais les annonces, les échanges et les contenus premium sont organisés dans les canaux Discord.",
    sections: [
      {
        title: "Un espace gratuit ouvert, mais volontairement limité",
        body: [
          "Le Discord gratuit sert à rejoindre la communauté, suivre les annonces et comprendre la méthode FootLumen.",
          "Il ne contient pas d’analyses gratuites ni de prédictions gratuites. Les contenus avancés restent réservés aux abonnés afin de garder une séparation claire entre découverte et premium."
        ],
        bullets: ["Annonces publiques", "Échanges football", "Informations générales", "Pas d’analyse premium dans les canaux gratuits"]
      },
      {
        title: "Pourquoi centraliser sur Discord ?",
        body: [
          "Discord permet de publier rapidement des informations structurées, de classer les sujets par compétition et de garder un lien direct avec la communauté.",
          "Cette approche évite de transformer FootLumen en application complexe alors que la valeur principale est l’analyse et la lecture data des matchs."
        ],
        bullets: ["Canaux par compétition", "Notifications", "Communauté", "Publications staff"]
      }
    ],
    ctas: [
      { label: "Rejoindre le Discord gratuit", kind: "discord" },
      { label: "Comparer les offres", kind: "offers" }
    ],
    related: [
      { label: "Voir les offres", href: "/offres" },
      { label: "Comprendre la méthode", href: "/methodologie" },
      { label: "Lire la FAQ", href: "/#faq" }
    ]
  },
  {
    path: "/fonctionnement",
    eyebrow: "Fonctionnement",
    title: "Comment fonctionne FootLumen",
    description:
      "Comprendre le parcours FootLumen : analyse des matchs, publication Discord, accès premium et abonnements Stripe.",
    intro:
      "FootLumen ne gère pas le paiement sur le site et ne lance pas d’application web utilisateur complète. Le site explique, oriente et renvoie vers Discord ou Stripe.",
    sections: [
      {
        title: "De la donnée à la publication",
        body: [
          "Les matchs sont d’abord lus avec une approche probabiliste : contexte, dynamique, signaux de marché, absences et niveau de confiance.",
          "Quand les signaux sont lisibles, une publication peut être préparée. Quand ils divergent, le statut No Bet permet d’écarter le match."
        ],
        bullets: ["Analyse du contexte", "Filtrage des signaux", "Confiance", "Publication Discord"]
      },
      {
        title: "Abonnement et accès",
        body: [
          "Les abonnements sont souscrits via Stripe. FootLumen Compétition donne accès à une compétition précise, tandis qu’All Access couvre l’ensemble des compétitions proposées.",
          "Le site ne collecte pas les informations de paiement et ne stocke pas de données bancaires."
        ],
        bullets: ["Stripe externe", "Discord premium", "Aucun paiement natif", "Accès selon l’offre active"]
      }
    ],
    ctas: [
      { label: "Voir les abonnements", kind: "offers" },
      { label: "Rejoindre le Discord", kind: "discord" }
    ],
    related: [
      { label: "Méthodologie", href: "/methodologie" },
      { label: "Offres", href: "/offres" },
      { label: "Jeu responsable", href: "/jeu-responsable" }
    ]
  },
  {
    path: "/methodologie",
    eyebrow: "Méthodologie",
    title: "Une méthode prudente pour lire les matchs",
    description:
      "Découvrez comment FootLumen structure ses analyses : contexte, signaux, confiance, No Bet et transparence.",
    intro:
      "La méthode FootLumen repose sur une idée simple : une analyse football sérieuse doit expliquer l’incertitude, pas la masquer.",
    sections: [
      {
        title: "Signaux, contexte et confiance",
        body: [
          "FootLumen croise les signaux statistiques, la forme récente, le contexte sportif et les informations disponibles avant de publier une analyse.",
          "Le niveau de confiance sert à qualifier la solidité d’une lecture. Il ne transforme jamais une estimation en certitude."
        ],
        bullets: ["Lecture 1X2", "Over/Under 2.5", "Contexte sportif", "Confiance"]
      },
      {
        title: "La place du No Bet",
        body: [
          "No Bet est une décision éditoriale. Elle intervient quand un match attire l’attention mais ne présente pas de signal suffisamment clair.",
          "Cette transparence permet de valoriser l’abstention et d’éviter les publications forcées."
        ],
        bullets: ["Signaux contradictoires", "Marché peu lisible", "Confiance insuffisante", "Abstention assumée"]
      }
    ],
    ctas: [
      { label: "Explorer le glossaire", kind: "glossary" },
      { label: "Voir les offres", kind: "offers" }
    ],
    related: [
      { label: "No Bet", href: "/glossaire/no-bet" },
      { label: "Cote implicite", href: "/glossaire/cote-implicite" },
      { label: "Probabilité implicite", href: "/outils/probabilite-implicite" }
    ]
  },
  {
    path: "/performance",
    eyebrow: "Transparence",
    title: "Transparence et limites de l’analyse",
    description:
      "FootLumen présente ses analyses comme des estimations probabilistes, avec un suivi responsable et sans annoncer l’issue des matchs.",
    intro:
      "FootLumen préfère parler de méthode, de suivi et de limites plutôt que d’entretenir une image de solution miracle.",
    sections: [
      {
        title: "Suivre sans surinterpréter",
        body: [
          "Les analyses peuvent être suivies, relues et discutées, mais elles restent dépendantes du football réel : composition, contexte, faits de match et variance.",
          "La transparence consiste à expliquer pourquoi une lecture existe, pourquoi elle peut être fragile et pourquoi des matchs sont écartés."
        ],
        bullets: ["Lecture probabiliste", "Suivi éditorial", "Limites visibles", "No Bet"]
      },
      {
        title: "Aucun chiffre inventé",
        body: [
          "Le site ne met pas en avant de performance, de ROI ou de taux de réussite non documenté.",
          "Les exemples affichés sont explicitement fictifs et servent uniquement à montrer le format des publications."
        ],
        bullets: ["Pas de ROI affiché", "Exemples fictifs", "Prudence", "Contexte"]
      }
    ],
    ctas: [
      { label: "Lire la méthodologie", kind: "methodology" },
      { label: "Jeu responsable", kind: "responsible" }
    ],
    related: [
      { label: "Méthodologie", href: "/methodologie" },
      { label: "No Bet", href: "/glossaire/no-bet" },
      { label: "Jeu responsable", href: "/jeu-responsable" }
    ]
  },
  {
    path: "/coupe-du-monde-2026",
    eyebrow: "CDM 2026",
    title: "Suivre la Coupe du Monde 2026 avec la data",
    description:
      "Suivi spécial CDM 2026 : contexte des groupes, matchs à enjeu, combinés prudents et No Bet assumés.",
    intro:
      "La Coupe du Monde 2026 demande une lecture spécifique : calendrier dense, groupes, rotations, pression des matchs à enjeu et écarts de niveau.",
    sections: [
      {
        title: "Une compétition à analyser différemment",
        body: [
          "Un tournoi international ne se lit pas comme un championnat. Les dynamiques courtes, les objectifs de qualification et les compositions peuvent changer rapidement.",
          "FootLumen traite la CDM 2026 avec la même prudence : signal, contexte, confiance et No Bet si l’incertitude domine."
        ],
        bullets: ["Groupes", "Calendrier", "Matchs à enjeu", "Rotations"]
      },
      {
        title: "Compétition unique ou All Access",
        body: [
          "Si votre priorité est uniquement la CDM 2026, l’offre Compétition unique est le format le plus direct.",
          "All Access reste adapté si vous souhaitez suivre aussi les autres compétitions couvertes."
        ],
        bullets: ["CDM dédiée", "Combinés prudents", "Canaux Discord", "Accès premium"]
      }
    ],
    ctas: [
      { label: "Choisir une compétition", kind: "competition" },
      { label: "Voir All Access", kind: "allAccess" }
    ],
    related: [
      { label: "Calendrier CDM 2026", href: "/coupe-du-monde-2026/calendrier" },
      { label: "Combinés CDM 2026", href: "/coupe-du-monde-2026/combine" },
      { label: "No Bet CDM", href: "/coupe-du-monde-2026/no-bet" }
    ]
  }
];

export const glossaryEntries: SeoContentPage[] = [
  {
    path: "/glossaire/probabilite-1x2",
    eyebrow: "Glossaire",
    title: "Probabilité 1X2",
    description: "Comprendre la probabilité 1X2 : victoire domicile, nul ou victoire extérieure dans une lecture football data.",
    intro: "Le 1X2 résume les trois issues principales d’un match : domicile, nul ou extérieur.",
    sections: [
      {
        title: "Ce que mesure le 1X2",
        body: [
          "Une probabilité 1X2 ne dit pas ce qui va arriver. Elle traduit une lecture relative des trois scénarios possibles.",
          "FootLumen utilise ce format pour contextualiser une issue, pas pour la présenter comme acquise."
        ],
        bullets: ["Domicile", "Nul", "Extérieur", "Contexte"]
      },
      {
        title: "Comment l’utiliser avec prudence",
        body: [
          "Un favori peut être logique sportivement mais mal valorisé par le marché.",
          "La probabilité doit donc être rapprochée du contexte, des absences et du prix observé."
        ]
      }
    ],
    ctas: [{ label: "Lire la méthodologie", kind: "methodology" }],
    related: [
      { label: "Cote implicite", href: "/glossaire/cote-implicite" },
      { label: "Expected value", href: "/glossaire/expected-value" },
      { label: "Offres", href: "/offres" }
    ]
  },
  {
    path: "/glossaire/over-under-2-5",
    eyebrow: "Glossaire",
    title: "Over/Under 2.5",
    description: "Définition de l’Over/Under 2.5 et rôle de ce format dans l’analyse football probabiliste.",
    intro: "Over/Under 2.5 sépare les matchs selon un seuil de buts : au moins trois buts ou deux buts maximum.",
    sections: [
      {
        title: "Un marché de rythme et de profils",
        body: [
          "Ce format invite à regarder le rythme, les profils offensifs, les transitions et la stabilité défensive.",
          "Il ne suffit pas qu’une équipe marque beaucoup : le contexte du match reste essentiel."
        ],
        bullets: ["Volume offensif", "Rythme", "Défense", "Contexte"]
      },
      {
        title: "Pourquoi FootLumen l’analyse séparément",
        body: [
          "Un match peut être intéressant en Over/Under sans l’être en 1X2, et inversement.",
          "La séparation des formats évite de mélanger des signaux qui ne mesurent pas la même chose."
        ]
      }
    ],
    ctas: [{ label: "Voir les offres", kind: "offers" }],
    related: [
      { label: "Analyse football data", href: "/glossaire/analyse-football-data" },
      { label: "No Bet", href: "/glossaire/no-bet" },
      { label: "Discord", href: "/discord" }
    ]
  },
  {
    path: "/glossaire/no-bet",
    eyebrow: "Glossaire",
    title: "No Bet",
    description: "Comprendre No Bet : une décision d’abstention quand les signaux ne sont pas assez lisibles.",
    intro: "No Bet signifie qu’un match est volontairement écarté de la sélection.",
    sections: [
      {
        title: "Une décision à part entière",
        body: [
          "No Bet n’est pas une absence de travail. C’est une conclusion lorsque le contexte, le prix ou les signaux ne convergent pas.",
          "Cette décision fait partie de la transparence FootLumen."
        ],
        bullets: ["Abstention", "Prudence", "Signaux faibles", "Transparence"]
      },
      {
        title: "Quand l’utiliser",
        body: [
          "Un match peut passer en No Bet si les compositions sont incertaines, si le marché bouge trop vite ou si la confiance reste insuffisante.",
          "L’objectif est d’éviter les publications forcées."
        ]
      }
    ],
    ctas: [{ label: "Découvrir la méthode", kind: "methodology" }],
    related: [
      { label: "Méthodologie", href: "/methodologie" },
      { label: "Jeu responsable", href: "/jeu-responsable" },
      { label: "CDM No Bet", href: "/coupe-du-monde-2026/no-bet" }
    ]
  },
  {
    path: "/glossaire/analyse-football-data",
    eyebrow: "Glossaire",
    title: "Analyse football data",
    description: "Ce que signifie une analyse football data-driven : données, contexte et interprétation responsable.",
    intro: "Une analyse football data-driven combine indicateurs, contexte et lecture humaine.",
    sections: [
      {
        title: "La data ne remplace pas le contexte",
        body: [
          "Les chiffres aident à structurer la lecture, mais ils ne suffisent pas seuls.",
          "FootLumen met en relation données, calendrier, absences, dynamique et enjeu du match."
        ],
        bullets: ["Données", "Contexte", "Lecture éditoriale", "Prudence"]
      },
      {
        title: "Une lecture probabiliste",
        body: ["La donnée sert à mieux décrire l’incertitude, pas à l’effacer."]
      }
    ],
    ctas: [{ label: "Rejoindre le Discord", kind: "discord" }],
    related: [
      { label: "Expected goals", href: "/glossaire/expected-goals-xg" },
      { label: "Indice de confiance", href: "/glossaire/confiance-football" },
      { label: "Blog", href: "/blog" }
    ]
  },
  {
    path: "/glossaire/combine-football",
    eyebrow: "Glossaire",
    title: "Combiné football",
    description: "Définition d’un combiné football et explication de l’approche prudente FootLumen.",
    intro: "Un combiné assemble plusieurs sélections dans une même lecture.",
    sections: [
      {
        title: "Pourquoi la sélection stricte compte",
        body: [
          "Plus un combiné ajoute de jambes, plus l’incertitude cumulée augmente.",
          "FootLumen privilégie les combinés seulement quand les signaux restent cohérents."
        ],
        bullets: ["Sélection", "Probabilité cumulée", "Contexte", "No Bet"]
      },
      {
        title: "Usage CDM 2026",
        body: ["Les combinés CDM 2026 doivent tenir compte des groupes, des rotations et des matchs à enjeu."]
      }
    ],
    ctas: [{ label: "CDM 2026", kind: "competition" }],
    related: [
      { label: "Probabilité combinée", href: "/outils/probabilite-combinee" },
      { label: "CDM combiné", href: "/coupe-du-monde-2026/combine" },
      { label: "No Bet", href: "/glossaire/no-bet" }
    ]
  },
  {
    path: "/glossaire/expected-goals-xg",
    eyebrow: "Glossaire",
    title: "Expected goals xG",
    description: "Comprendre les expected goals xG et leur place dans une analyse football data-driven.",
    intro: "Les expected goals, ou xG, évaluent la qualité moyenne des occasions créées.",
    sections: [
      {
        title: "Un indicateur de qualité d’occasions",
        body: [
          "Les xG ne résument pas tout un match, mais ils peuvent aider à distinguer domination réelle et simple score favorable.",
          "Ils doivent être complétés par le contexte, les styles de jeu et les informations récentes."
        ],
        bullets: ["Qualité d’occasion", "Volume", "Contexte", "Limites"]
      },
      {
        title: "Limites de l’indicateur",
        body: ["Un modèle xG varie selon les sources et ne capture pas toute la complexité d’un match."]
      }
    ],
    ctas: [{ label: "Lire la méthode", kind: "methodology" }],
    related: [
      { label: "Analyse football data", href: "/glossaire/analyse-football-data" },
      { label: "Over/Under 2.5", href: "/glossaire/over-under-2-5" },
      { label: "Confiance", href: "/glossaire/confiance-football" }
    ]
  },
  {
    path: "/glossaire/cote-implicite",
    eyebrow: "Glossaire",
    title: "Cote implicite",
    description: "Comprendre la cote implicite et convertir une cote décimale en probabilité estimée.",
    intro: "La cote implicite permet de convertir une cote décimale en probabilité théorique.",
    sections: [
      {
        title: "Formule simple",
        body: ["La formule pédagogique est : probabilité implicite = 1 / cote décimale.", "Elle donne un ordre de grandeur, à interpréter avec prudence."],
        bullets: ["Cote 2.00 = 50 %", "Cote 1.50 = 66,7 %", "Marge à considérer", "Comparaison au marché"]
      },
      {
        title: "Pourquoi c’est utile",
        body: ["Comparer une lecture probabiliste à une cote implicite aide à comprendre le prix proposé par le marché."]
      }
    ],
    ctas: [{ label: "Utiliser le calculateur", kind: "implicitTool" }],
    related: [
      { label: "Calculateur de probabilité implicite", href: "/outils/probabilite-implicite" },
      { label: "Expected value", href: "/glossaire/expected-value" },
      { label: "Probabilité 1X2", href: "/glossaire/probabilite-1x2" }
    ]
  },
  {
    path: "/glossaire/expected-value",
    eyebrow: "Glossaire",
    title: "Expected value",
    description: "Définition pédagogique de l’expected value appliquée à une lecture football responsable.",
    intro: "L’expected value compare une estimation de probabilité avec un prix observé.",
    sections: [
      {
        title: "Un concept de comparaison",
        body: [
          "L’expected value ne dit pas ce qui va se produire sur un match précis.",
          "Elle sert à analyser si une estimation semble cohérente avec le prix disponible."
        ],
        bullets: ["Probabilité estimée", "Cote implicite", "Marge", "Incertitude"]
      },
      {
        title: "À manipuler avec recul",
        body: ["Une estimation trop optimiste fausse immédiatement l’analyse. La prudence reste centrale."]
      }
    ],
    ctas: [{ label: "Lire la méthodologie", kind: "methodology" }],
    related: [
      { label: "Cote implicite", href: "/glossaire/cote-implicite" },
      { label: "Probabilité 1X2", href: "/glossaire/probabilite-1x2" },
      { label: "Jeu responsable", href: "/jeu-responsable" }
    ]
  },
  {
    path: "/glossaire/confiance-football",
    eyebrow: "Glossaire",
    title: "Indice de confiance football",
    description: "Comprendre l’indice de confiance FootLumen : un repère de solidité, pas une certitude.",
    intro: "L’indice de confiance qualifie la solidité relative d’une lecture.",
    sections: [
      {
        title: "Ce que l’indice exprime",
        body: [
          "Il synthétise la cohérence des signaux disponibles, le contexte et les limites identifiées.",
          "Il ne doit pas être lu comme une issue connue à l’avance."
        ],
        bullets: ["Cohérence", "Contexte", "Limites", "No Bet"]
      },
      {
        title: "Pourquoi le rendre visible",
        body: ["Afficher la confiance aide à comprendre pourquoi une analyse est publiée, surveillée ou écartée."]
      }
    ],
    ctas: [{ label: "Rejoindre le Discord", kind: "discord" }],
    related: [
      { label: "No Bet", href: "/glossaire/no-bet" },
      { label: "Analyse data", href: "/glossaire/analyse-football-data" },
      { label: "Offres", href: "/offres" }
    ]
  },
  {
    path: "/glossaire/comparaison-marche",
    eyebrow: "Glossaire",
    title: "Comparaison au marché",
    description: "Comprendre pourquoi FootLumen compare ses lectures probabilistes aux prix proposés par le marché.",
    intro: "Comparer au marché permet de replacer une lecture dans son environnement réel.",
    sections: [
      {
        title: "Le marché comme repère",
        body: [
          "Une analyse isolée peut paraître séduisante, mais elle doit être comparée au prix et aux mouvements observés.",
          "Cette comparaison aide à identifier les situations trop fragiles."
        ],
        bullets: ["Prix", "Mouvements", "Contexte", "Prudence"]
      },
      {
        title: "Lien avec No Bet",
        body: ["Si le marché ne correspond pas à la lecture ou si l’incertitude augmente, No Bet peut devenir la décision la plus cohérente."]
      }
    ],
    ctas: [{ label: "Découvrir No Bet", kind: "methodology" }],
    related: [
      { label: "No Bet", href: "/glossaire/no-bet" },
      { label: "Cote implicite", href: "/glossaire/cote-implicite" },
      { label: "Expected value", href: "/glossaire/expected-value" }
    ]
  }
];

export const cdmPages: SeoContentPage[] = [
  {
    path: "/coupe-du-monde-2026/calendrier",
    eyebrow: "CDM 2026",
    title: "Calendrier Coupe du Monde 2026 : lire le contexte avant les matchs",
    description: "Page pédagogique sur l’importance du calendrier CDM 2026 dans une analyse football responsable.",
    intro: "Le calendrier influence la récupération, la rotation, la pression et la lisibilité des matchs.",
    sections: [
      {
        title: "Un calendrier condensé change la lecture",
        body: ["Les écarts entre les matchs, les déplacements et les enjeux de classement modifient la manière d’interpréter les signaux."],
        bullets: ["Récupération", "Voyages", "Rotation", "Enjeu"]
      }
    ],
    ctas: [{ label: "Voir l’offre CDM", kind: "competition" }],
    related: [
      { label: "Groupes CDM 2026", href: "/coupe-du-monde-2026/groupes" },
      { label: "Analyse des groupes", href: "/coupe-du-monde-2026/analyse-groupes" },
      { label: "No Bet", href: "/coupe-du-monde-2026/no-bet" }
    ]
  },
  {
    path: "/coupe-du-monde-2026/groupes",
    eyebrow: "CDM 2026",
    title: "Groupes Coupe du Monde 2026 : enjeux et scénarios",
    description: "Comprendre comment les groupes de la CDM 2026 influencent les analyses FootLumen.",
    intro: "Les groupes créent des scénarios très différents selon le classement, le calendrier et les écarts de niveau.",
    sections: [
      {
        title: "Le classement change l’intensité",
        body: ["Un match de groupe peut être décisif, prudent ou ouvert selon la situation des équipes."],
        bullets: ["Qualification", "Différence de buts", "Rotation", "Gestion"]
      }
    ],
    ctas: [{ label: "Suivre la CDM 2026", kind: "competition" }],
    related: [
      { label: "Calendrier", href: "/coupe-du-monde-2026/calendrier" },
      { label: "Combinés CDM", href: "/coupe-du-monde-2026/combine" },
      { label: "Méthodologie", href: "/methodologie" }
    ]
  },
  {
    path: "/coupe-du-monde-2026/analyse-groupes",
    eyebrow: "CDM 2026",
    title: "Analyse des groupes CDM 2026 : prudence et contexte",
    description: "Approche FootLumen pour analyser les groupes de la Coupe du Monde 2026 avec la data.",
    intro: "L’analyse des groupes doit intégrer les niveaux, les calendriers et les objectifs évolutifs des équipes.",
    sections: [
      {
        title: "Des signaux évolutifs",
        body: ["Un signal valable avant la première journée peut perdre en clarté après un résultat ou une blessure."],
        bullets: ["Contexte", "Dynamique", "Informations récentes", "No Bet"]
      }
    ],
    ctas: [{ label: "Lire la méthode", kind: "methodology" }],
    related: [
      { label: "Groupes", href: "/coupe-du-monde-2026/groupes" },
      { label: "Confiance football", href: "/glossaire/confiance-football" },
      { label: "No Bet", href: "/glossaire/no-bet" }
    ]
  },
  {
    path: "/coupe-du-monde-2026/combine",
    eyebrow: "CDM 2026",
    title: "Combinés Coupe du Monde 2026 : sélection stricte",
    description: "Comprendre l’approche FootLumen des combinés CDM 2026 : prudence, contexte et sélection.",
    intro: "Les combinés CDM 2026 ne doivent pas être forcés : chaque sélection ajoute de l’incertitude.",
    sections: [
      {
        title: "Construire avec discipline",
        body: ["FootLumen retient un combiné uniquement si les lectures restent cohérentes entre elles."],
        bullets: ["Cohérence", "Probabilité combinée", "Contexte", "Abstention"]
      }
    ],
    ctas: [{ label: "Calculer une probabilité combinée", kind: "combinedTool" }],
    related: [
      { label: "Combiné football", href: "/glossaire/combine-football" },
      { label: "Calculateur", href: "/outils/probabilite-combinee" },
      { label: "Offres", href: "/offres" }
    ]
  },
  {
    path: "/coupe-du-monde-2026/no-bet",
    eyebrow: "CDM 2026",
    title: "No Bet en Coupe du Monde 2026",
    description: "Pourquoi FootLumen peut écarter des matchs de la Coupe du Monde 2026 malgré leur visibilité.",
    intro: "Les grands matchs ne sont pas toujours les plus lisibles. No Bet reste une décision centrale pendant un tournoi.",
    sections: [
      {
        title: "L’incertitude des matchs à enjeu",
        body: ["Rotation, pression, calendrier et scénarios de qualification peuvent rendre un match trop fragile à publier."],
        bullets: ["Rotation", "Pression", "Enjeu variable", "Signal incomplet"]
      }
    ],
    ctas: [{ label: "Découvrir No Bet", kind: "methodology" }],
    related: [
      { label: "No Bet", href: "/glossaire/no-bet" },
      { label: "Jeu responsable", href: "/jeu-responsable" },
      { label: "CDM 2026", href: "/coupe-du-monde-2026" }
    ]
  }
];

export const articles: ArticleContent[] = [
  {
    path: "/blog/analyse-football-no-bet",
    eyebrow: "Article",
    category: "Méthode",
    date: "2026-06-07",
    title: "Pourquoi une analyse football doit parfois conclure No Bet",
    description: "No Bet est une décision utile quand les signaux d’un match restent trop fragiles.",
    intro: "Publier moins peut parfois rendre une méthode plus lisible.",
    sections: [
      { title: "Le rôle de l’abstention", body: ["Un match populaire n’est pas forcément un bon support d’analyse. L’abstention permet de protéger la qualité éditoriale."] },
      { title: "Les signaux qui déclenchent No Bet", body: ["Composition incertaine, marché peu lisible, enjeu flou ou confiance insuffisante peuvent mener à No Bet."], bullets: ["Composition", "Marché", "Enjeu", "Confiance"] }
    ],
    ctas: [{ label: "Lire la méthodologie", kind: "methodology" }],
    related: [
      { label: "No Bet", href: "/glossaire/no-bet" },
      { label: "Confiance", href: "/glossaire/confiance-football" },
      { label: "Discord", href: "/discord" }
    ]
  },
  {
    path: "/blog/probabilite-1x2-football",
    eyebrow: "Article",
    category: "Data",
    date: "2026-06-07",
    title: "Comment lire une probabilité 1X2 sans la confondre avec une certitude",
    description: "Un guide pédagogique pour comprendre les probabilités 1X2 dans le football.",
    intro: "Le 1X2 donne un cadre, mais le football garde toujours une part d’incertitude.",
    sections: [
      { title: "Trois scénarios, pas une conclusion unique", body: ["Domicile, nul et extérieur doivent être lus comme des scénarios pondérés."] },
      { title: "Comparer au contexte", body: ["Le calendrier, les absences et le prix du marché peuvent changer la lecture."] }
    ],
    ctas: [{ label: "Voir le glossaire", kind: "glossary" }],
    related: [
      { label: "Probabilité 1X2", href: "/glossaire/probabilite-1x2" },
      { label: "Cote implicite", href: "/glossaire/cote-implicite" },
      { label: "Expected value", href: "/glossaire/expected-value" }
    ]
  },
  {
    path: "/blog/discord-first-footlumen",
    eyebrow: "Article",
    category: "Produit",
    date: "2026-06-07",
    title: "Discord-first : pourquoi FootLumen publie ses analyses sur Discord",
    description: "Pourquoi FootLumen privilégie Discord pour organiser communauté, annonces et contenus premium.",
    intro: "Discord permet de concentrer la diffusion sans construire une app web complète.",
    sections: [
      { title: "Rapidité et organisation", body: ["Les canaux permettent de séparer annonces, compétitions et échanges communautaires."] },
      { title: "Un gratuit clairement séparé du premium", body: ["Le Discord gratuit reste ouvert, mais les analyses sont réservées aux abonnés."] }
    ],
    ctas: [{ label: "Rejoindre le Discord", kind: "discord" }],
    related: [
      { label: "Discord", href: "/discord" },
      { label: "Offres", href: "/offres" },
      { label: "Fonctionnement", href: "/fonctionnement" }
    ]
  },
  {
    path: "/blog/over-under-2-5-football",
    eyebrow: "Article",
    category: "Data",
    date: "2026-06-07",
    title: "Over/Under 2.5 : ce que ce marché dit vraiment d’un match",
    description: "Lecture pédagogique du format Over/Under 2.5 dans une analyse football.",
    intro: "Over/Under 2.5 parle de rythme, de profils offensifs et de stabilité défensive.",
    sections: [
      { title: "Au-delà du simple total de buts", body: ["Le format doit intégrer le contexte et les comportements probables des équipes."] },
      { title: "Quand passer en watchlist", body: ["Une composition attendue ou un contexte variable peuvent justifier d’attendre."] }
    ],
    ctas: [{ label: "Lire le glossaire", kind: "glossary" }],
    related: [
      { label: "Over/Under 2.5", href: "/glossaire/over-under-2-5" },
      { label: "Expected goals", href: "/glossaire/expected-goals-xg" },
      { label: "No Bet", href: "/glossaire/no-bet" }
    ]
  },
  {
    path: "/blog/combines-football-selection-stricte",
    eyebrow: "Article",
    category: "Méthode",
    date: "2026-06-07",
    title: "Combinés football : pourquoi la sélection stricte compte",
    description: "Comprendre pourquoi FootLumen évite les combinés forcés et privilégie la cohérence.",
    intro: "Un combiné ajoute de l’incertitude à chaque jambe.",
    sections: [
      { title: "Moins de jambes, plus de cohérence", body: ["La qualité d’un combiné dépend de la cohérence globale, pas du nombre de matchs ajoutés."] },
      { title: "Le rôle de la probabilité combinée", body: ["La probabilité cumulée baisse mécaniquement quand les sélections s’ajoutent."] }
    ],
    ctas: [{ label: "Calculer une probabilité combinée", kind: "glossary" }],
    related: [
      { label: "Combiné football", href: "/glossaire/combine-football" },
      { label: "Probabilité combinée", href: "/outils/probabilite-combinee" },
      { label: "CDM 2026", href: "/coupe-du-monde-2026" }
    ]
  },
  {
    path: "/blog/cdm-2026-analyser-groupes",
    eyebrow: "Article CDM 2026",
    category: "CDM 2026",
    date: "2026-06-07",
    title: "Comment analyser les groupes de la Coupe du Monde 2026",
    description: "Lire les groupes de la CDM 2026 avec contexte, dynamique et prudence.",
    intro: "Les groupes créent des scénarios qui évoluent à chaque journée.",
    sections: [
      { title: "Classement et calendrier", body: ["Les besoins d’une équipe changent selon les résultats précédents et la différence de buts."] },
      { title: "Pourquoi le contexte domine", body: ["Un favori peut gérer, accélérer ou faire tourner selon la situation."] }
    ],
    ctas: [{ label: "Suivre la CDM 2026", kind: "competition" }],
    related: [
      { label: "Groupes", href: "/coupe-du-monde-2026/groupes" },
      { label: "Analyse groupes", href: "/coupe-du-monde-2026/analyse-groupes" },
      { label: "No Bet", href: "/coupe-du-monde-2026/no-bet" }
    ]
  },
  {
    path: "/blog/cdm-2026-matchs-a-enjeu",
    eyebrow: "Article CDM 2026",
    category: "CDM 2026",
    date: "2026-06-07",
    title: "Pourquoi les matchs à enjeu demandent plus de prudence",
    description: "Les matchs à enjeu peuvent rendre une analyse plus complexe pendant la Coupe du Monde.",
    intro: "Un enjeu fort peut produire un match fermé, ouvert ou très variable selon les équipes.",
    sections: [
      { title: "L’enjeu n’a pas un seul effet", body: ["Il peut augmenter l’intensité, mais aussi réduire la prise de risque."] },
      { title: "No Bet comme garde-fou", body: ["Quand plusieurs scénarios restent plausibles, l’abstention peut être la lecture la plus cohérente."] }
    ],
    ctas: [{ label: "Lire No Bet", kind: "methodology" }],
    related: [
      { label: "No Bet", href: "/glossaire/no-bet" },
      { label: "Jeu responsable", href: "/jeu-responsable" },
      { label: "CDM 2026", href: "/coupe-du-monde-2026" }
    ]
  },
  {
    path: "/blog/cdm-2026-rotations-contexte",
    eyebrow: "Article CDM 2026",
    category: "CDM 2026",
    date: "2026-06-07",
    title: "CDM 2026 : comprendre les rotations et le contexte",
    description: "Pourquoi les rotations et les informations d’équipe comptent dans une analyse CDM 2026.",
    intro: "La rotation peut modifier la force réelle d’une équipe sur un match précis.",
    sections: [
      { title: "Une donnée récente peut tout changer", body: ["Composition, fatigue et objectif de qualification changent la lecture d’un match."] },
      { title: "Attendre plutôt que forcer", body: ["FootLumen peut placer un match en watchlist si une information essentielle manque."] }
    ],
    ctas: [{ label: "Voir la méthode", kind: "methodology" }],
    related: [
      { label: "Calendrier", href: "/coupe-du-monde-2026/calendrier" },
      { label: "Confiance", href: "/glossaire/confiance-football" },
      { label: "Discord", href: "/discord" }
    ]
  },
  {
    path: "/blog/cdm-2026-combines-prudents",
    eyebrow: "Article CDM 2026",
    category: "CDM 2026",
    date: "2026-06-07",
    title: "Combinés CDM 2026 : approche prudente et limites",
    description: "Comment FootLumen aborde les combinés CDM 2026 sans forcer les sélections.",
    intro: "Un tournoi court demande une discipline particulière sur les combinés.",
    sections: [
      { title: "Le contexte avant l’empilement", body: ["Ajouter un match uniquement pour augmenter l’intérêt apparent fragilise la lecture globale."] },
      { title: "Probabilité combinée", body: ["La probabilité combinée doit être comprise avant toute interprétation."] }
    ],
    ctas: [{ label: "Calculateur combiné", kind: "combinedTool" }],
    related: [
      { label: "Combinés CDM", href: "/coupe-du-monde-2026/combine" },
      { label: "Combiné football", href: "/glossaire/combine-football" },
      { label: "Probabilité combinée", href: "/outils/probabilite-combinee" }
    ]
  },
  {
    path: "/blog/cdm-2026-no-bet-incertitude",
    eyebrow: "Article CDM 2026",
    category: "CDM 2026",
    date: "2026-06-07",
    title: "No Bet en Coupe du Monde : quand l’incertitude domine",
    description: "Pourquoi des matchs de Coupe du Monde doivent être écartés malgré leur visibilité.",
    intro: "Un match très médiatisé peut rester trop incertain pour une publication premium.",
    sections: [
      { title: "Visibilité ne veut pas dire lisibilité", body: ["Les grands matchs attirent l’attention mais peuvent présenter des signaux contradictoires."] },
      { title: "Décider de ne pas publier", body: ["No Bet protège la cohérence de la méthode lorsque les signaux ne suffisent pas."] }
    ],
    ctas: [{ label: "Lire No Bet", kind: "methodology" }],
    related: [
      { label: "No Bet CDM", href: "/coupe-du-monde-2026/no-bet" },
      { label: "No Bet", href: "/glossaire/no-bet" },
      { label: "Jeu responsable", href: "/jeu-responsable" }
    ]
  }
];
