export const site = {
  name: "FootLumen",
  tagline: "Éclaire le match par la data.",
  description:
    "Prédictions, combinés, signaux de confiance et No Bet assumés. Une approche data-driven pour suivre les matchs avec plus de recul et une communication responsable.",
  navItems: [
    { label: "Offres", href: "/offres" },
    { label: "Discord", href: "/discord" },
    { label: "Méthode", href: "/methodologie" },
    { label: "CDM 2026", href: "/coupe-du-monde-2026" },
    { label: "Glossaire", href: "/glossaire" }
  ],
  hero: {
    badge: "FootLumen · football analytics",
    title: "Éclaire le match par la data, directement sur Discord.",
    dynamicWords: ["Prédictions", "Combinés", "No Bet", "Confiance", "Discord"],
    subtitle:
      "FootLumen transforme les signaux football en analyses probabilistes lisibles : prédictions, combinés, confiance et No Bet assumés, avec une diffusion Discord-first.",
    primaryCta: "Rejoindre le Discord gratuit",
    secondaryCta: "Voir les abonnements",
    note:
      "Le Discord gratuit donne accès à la communauté et aux annonces. Les analyses et prédictions sont réservées aux abonnés.",
    stats: [
      { label: "Formats suivis", value: 3, suffix: "" },
      { label: "Offres premium", value: 2, suffix: "" },
      { label: "Approche", value: 100, suffix: "% transparente" }
    ]
  },
  beta: {
    delayMs: 8000,
    eyebrow: "Invitation bêta fermée",
    title: "Testez FootLumen en All Access pendant 1 mois offert",
    subtitle:
      "On ouvre un petit nombre de places pour recueillir des retours concrets avant l’ouverture publique. En candidatant, tu t’engages à partager un retour d’expérience neutre et utile afin d’améliorer le projet.",
    badge: "Invitation bêta fermée",
    currentTesters: 2,
    totalTesterPlaces: 50,
    feedbackCommitment:
      "Le retour d’expérience est nécessaire pour participer à la bêta fermée : il doit rester neutre, factuel et utile. L’accès test concerne les contenus premium Discord, sans paiement sur le site.",
    accessNote:
      "All Access est offert automatiquement pendant la bêta fermée. Le choix est appliqué par défaut pour te permettre de tester l’ensemble de l’expérience.",
    submitCta: "Candidater à la bêta",
    laterCta: "Plus tard",
    unavailable:
      "Candidatures bientôt disponibles : l’endpoint de formulaire n’est pas encore configuré.",
    success:
      "Candidature reçue. Si ton profil correspond à la bêta fermée, la réponse sera envoyée par email ou Discord.",
    fields: {
      name: "Nom",
      email: "Email",
      discord: "Pseudo Discord",
      competitions: "Accès bêta proposé",
      usage: "Ton usage actuel",
      expectations: "Ce qui t’intéresse",
      message: "Besoin, motivation ou retour attendu"
    },
    competitions: ["All Access", "Compétition unique"],
    usages: ["Observateur", "Occasionnel", "Régulier"],
    expectations: [
      "Analyses statistiques détaillées",
      "Modèle prédictif 1X2",
      "Modèle prédictif Over/Under 2.5",
      "Échange communautaire"
    ]
  },
  sections: {
    problem: {
      eyebrow: "Le problème",
      title: "Trop de pronostics circulent sans contexte ni discipline.",
      description:
        "Un favori n’est pas toujours une bonne sélection. Un combiné ne devrait pas être forcé. Et un système sérieux doit parfois accepter de ne rien publier.",
      items: [
        {
          title: "Contexte absent",
          text: "Beaucoup de publications donnent une issue sans expliquer les signaux, les limites ou l’incertitude autour du match."
        },
        {
          title: "Combinés forcés",
          text: "Empiler des matchs fragiles augmente l’exposition. FootLumen privilégie une sélection plus stricte."
        },
        {
          title: "Favoris mal lus",
          text: "Une équipe favorite peut être surcotée, en rotation, ou dans un contexte sportif moins lisible qu’il n’y paraît."
        },
        {
          title: "No Bet ignoré",
          text: "Quand les conditions ne sont pas bonnes, l’absence de pick doit être une décision assumée, pas un vide à remplir."
        }
      ]
    },
    solution: {
      eyebrow: "La solution",
      title: "Une méthode lisible, prudente et publiée au bon endroit.",
      description:
        "FootLumen combine analyse probabiliste, niveau de confiance, comparaison au marché et informations récentes avant diffusion sur Discord.",
      items: [
        {
          title: "Analyse probabiliste",
          text: "Les matchs sont lus comme des scénarios avec degrés d’incertitude, pas comme des certitudes."
        },
        {
          title: "Indice de confiance",
          text: "Chaque publication met en avant la solidité relative du signal et les raisons de prudence."
        },
        {
          title: "Sélection stricte",
          text: "Les matchs ambigus peuvent être écartés, même lorsqu’ils attirent beaucoup d’attention."
        },
        {
          title: "Marché et infos récentes",
          text: "Les mouvements, compositions, absences et dynamiques récentes sont intégrés avant publication."
        },
        {
          title: "Diffusion Discord",
          text: "Les analyses, alertes et échanges premium sont centralisés dans les canaux adaptés."
        }
      ]
    },
    method: {
      eyebrow: "Fonctionnement",
      title: "De la donnée au canal Discord : une chaîne claire.",
      description:
        "La landing ne gère ni paiement direct ni accès automatique. Elle présente l’offre et redirige vers Discord ou Stripe selon le CTA.",
      steps: [
        {
          title: "Les matchs sont analysés",
          text: "La compétition, le calendrier, la dynamique des équipes et le contexte du match servent de premier filtre."
        },
        {
          title: "Les signaux sont filtrés",
          text: "1X2, Over/Under 2.5, marché, forme récente et informations disponibles sont croisés avant publication."
        },
        {
          title: "Les contenus sont publiés sur Discord",
          text: "La publication indique pourquoi le signal est retenu, surveillé ou écarté."
        },
        {
          title: "Le suivi est mis à jour",
          text: "Les abonnés consultent les analyses dans les canaux premium correspondant à leur offre."
        }
      ]
    },
    discord: {
      eyebrow: "Pourquoi Discord ?",
      title: "Un centre de diffusion rapide, organisé et communautaire.",
      description:
        "Discord permet de recevoir les annonces, suivre les publications premium et échanger autour du football sans transformer FootLumen en application web complexe.",
      leadTitle: "Le Discord gratuit est ouvert, mais restreint.",
      leadText:
        "Il donne accès à la communauté, aux annonces et aux informations générales. Les analyses, prédictions, combinés et contenus avancés sont réservés aux abonnés.",
      highlights: [
        { label: "Accès rapide", text: "Les publications sont consultables depuis les canaux Discord dédiés." },
        { label: "Notifications", text: "Les annonces importantes arrivent là où la communauté se trouve déjà." },
        { label: "Canaux par compétition", text: "Les contenus peuvent être organisés par championnat, tournoi ou accès premium." },
        { label: "Échanges", text: "Le Discord gratuit garde un espace communautaire pour parler football." }
      ]
    },
    features: {
      eyebrow: "Fonctionnalités",
      title: "Des formats utiles pour suivre le football avec plus de recul.",
      description:
        "FootLumen couvre les analyses clés, les signaux de confiance et les décisions d’abstention qui structurent une approche responsable.",
      items: [
        {
          title: "Prédictions 1X2",
          text: "Lecture des issues principales avec contexte, probabilité et niveau de confiance."
        },
        {
          title: "Over/Under 2.5",
          text: "Analyse des profils de matchs ouverts, fermés ou trop incertains."
        },
        {
          title: "Combinés CDM 2026",
          text: "Sélections dédiées au tournoi lorsque plusieurs signaux restent cohérents."
        },
        {
          title: "Indice de confiance",
          text: "Un repère clair pour comprendre la solidité relative d’une publication."
        },
        {
          title: "No Bet",
          text: "Une décision explicite lorsque les conditions d’analyse ne sont pas réunies."
        },
        {
          title: "Suivi des résultats",
          text: "Un retour structuré sur les publications pour conserver une lecture transparente."
        },
        {
          title: "Analyses premium",
          text: "Contenus réservés aux abonnés dans les canaux Discord adaptés."
        },
        {
          title: "Communauté Discord",
          text: "Annonces, échanges football et informations générales accessibles gratuitement."
        }
      ]
    },
    worldCup: {
      eyebrow: "Coupe du Monde 2026",
      title: "Un suivi spécial CDM 2026, sans surjouer l’incertitude.",
      description:
        "La Coupe du Monde 2026 demande une lecture différente : contexte des groupes, matchs à enjeu, rotations, écarts de niveau et calendrier condensé.",
      cardTitle: "Compétition unique ou All Access",
      cardText:
        "La CDM 2026 pourra être suivie via l’abonnement Compétition unique si c’est votre priorité, ou via All Access si vous suivez aussi d’autres compétitions couvertes.",
      moments: ["Groupes", "Matchs à enjeu", "Huitièmes", "Quarts", "Demi-finales", "Finale"],
      bullets: [
        "Matchs filtrés avant publication",
        "Combinés dédiés uniquement quand le contexte le permet",
        "Lecture des groupes et des scénarios de qualification",
        "Prudence renforcée sur les rencontres à enjeu variable"
      ]
    },
    examples: {
      eyebrow: "Exemples visuels",
      title: "Des cartes fictives pour montrer le format des publications.",
      description:
        "Exemples d’interface à titre illustratif. Ces cartes ne sont pas des matchs réels, ni des résultats passés.",
      items: [
        {
          match: "Atlético Nord vs Riviera FC",
          market: "1X2",
          signal: "Domicile à surveiller",
          confidence: 68,
          status: "Publié",
          tags: ["forme récente", "marché stable", "contexte clair"],
          note: "Exemple fictif, non prédictif."
        },
        {
          match: "Capital United vs Port City",
          market: "Over/Under 2.5",
          signal: "Over 2.5 étudié",
          confidence: 54,
          status: "Watchlist",
          tags: ["composition à attendre", "rythme variable", "signal incomplet"],
          note: "Exemple fictif, non prédictif."
        },
        {
          match: "Sierra XI vs Atlas Club",
          market: "Combiné CDM 2026",
          signal: "Signal insuffisant",
          confidence: 41,
          status: "No Bet",
          tags: ["enjeu incertain", "rotation probable", "prix non aligné"],
          note: "Exemple fictif, non prédictif."
        }
      ]
    },
    noBet: {
      eyebrow: "No Bet",
      title: "Le meilleur signal est parfois de ne pas jouer.",
      description:
        "L’absence de pick est volontaire lorsque les conditions ne sont pas bonnes : signaux contradictoires, informations manquantes, marché peu lisible ou confiance insuffisante.",
      leadTitle: "No Bet n’est pas un manque d’analyse.",
      leadText:
        "C’est une décision éditoriale. FootLumen préfère expliquer pourquoi un match est écarté plutôt que publier une sélection fragile.",
      cards: [
        { title: "Prudence visible", text: "Le statut No Bet rend explicite la décision d’abstention." },
        { title: "Transparence", text: "Les limites du signal sont expliquées au lieu d’être masquées." }
      ]
    },
    pricing: {
      eyebrow: "Offres",
      title: "Un Discord gratuit pour la communauté, deux abonnements pour les analyses.",
      description:
        "Les abonnements redirigent vers Stripe. Aucun paiement n’est traité directement sur le site.",
      plans: [
        {
          name: "Discord gratuit",
          price: "0 €",
          cadence: "accès libre",
          description:
            "Pour rejoindre la communauté, suivre les annonces et consulter les informations générales du projet.",
          features: ["Accès communauté", "Annonces du projet", "Échanges football", "Pas d’analyses ni prédictions gratuites"],
          cta: "Rejoindre le Discord",
          variant: "free" as const
        },
        {
          name: "Compétition unique",
          price: "2,99 €",
          cadence: "par mois",
          description:
            "Pour suivre une compétition précise, par exemple un championnat couvert ou la CDM 2026.",
          features: [
            "1 compétition au choix",
            "Analyses de la compétition",
            "Prédictions premium",
            "Alertes Discord",
            "Idéal pour suivre un championnat ou la CDM 2026"
          ],
          cta: "Choisir Compétition unique",
          variant: "standard" as const,
          badge: "Idéal CDM 2026"
        },
        {
          name: "All Access",
          price: "6,99 €",
          cadence: "par mois",
          description:
            "Pour accéder à toutes les compétitions couvertes et aux contenus premium disponibles.",
          features: [
            "Toutes les compétitions couvertes",
            "Analyses complètes",
            "Combinés",
            "Accès premium global",
            "Adapté si vous suivez plusieurs compétitions"
          ],
          cta: "Choisir All Access",
          variant: "featured" as const,
          badge: "Le plus complet"
        }
      ],
      comparison: [
        { label: "Communauté Discord", free: true, competition: true, allAccess: true },
        { label: "Annonces et informations générales", free: true, competition: true, allAccess: true },
        { label: "Analyses premium", free: false, competition: true, allAccess: true },
        { label: "Prédictions premium", free: false, competition: true, allAccess: true },
        { label: "Une compétition dédiée", free: false, competition: true, allAccess: true },
        { label: "Toutes les compétitions couvertes", free: false, competition: false, allAccess: true },
        { label: "Combinés CDM 2026", free: false, competition: true, allAccess: true }
      ]
    },
    faq: {
      eyebrow: "FAQ",
      title: "Les réponses avant de rejoindre FootLumen.",
      description:
        "Le modèle est volontairement simple : communauté gratuite, analyses premium sur Discord, paiement externe via Stripe.",
      items: [
        {
          question: "Est-ce que le Discord est gratuit ?",
          answer:
            "Oui. Le Discord gratuit permet de rejoindre la communauté, suivre les annonces et accéder aux informations générales."
        },
        {
          question: "Est-ce que les prédictions sont gratuites ?",
          answer:
            "Non. Les analyses, prédictions, combinés et contenus avancés sont réservés aux abonnés."
        },
        {
          question: "Où se passent les analyses ?",
          answer:
            "Les analyses sont publiées principalement sur Discord, dans les canaux correspondant à l’offre active."
        },
        {
          question: "Est-ce une application mobile ?",
          answer:
            "Non. FootLumen est un service Discord-first. La landing sert à présenter le projet et à orienter vers Discord ou Stripe."
        },
        {
          question: "Les résultats sont-ils prévisibles à l’avance ?",
          answer:
            "Non. Les publications sont des estimations probabilistes. Le football reste imprévisible et aucune analyse ne permet de connaître l’issue d’un match à l’avance."
        },
        {
          question: "Que signifie No Bet ?",
          answer:
            "No Bet signifie que le match est volontairement écarté parce que les signaux, le marché ou le contexte ne sont pas assez lisibles."
        },
        {
          question: "Quelle offre choisir ?",
          answer:
            "Compétition unique convient si vous suivez une seule compétition. All Access est plus adapté si vous suivez plusieurs compétitions couvertes."
        },
        {
          question: "Puis-je suivre uniquement la CDM 2026 ?",
          answer:
            "Oui, si la CDM 2026 est proposée comme compétition dédiée, l’offre Compétition unique est prévue pour ce type d’usage."
        },
        {
          question: "Comment se passe l’abonnement ?",
          answer:
            "La landing redirige vers Stripe. Le site ne collecte pas les informations de paiement et ne traite pas la transaction directement."
        },
        {
          question: "Puis-je résilier ?",
          answer:
            "La gestion de l’abonnement se fait via Stripe selon les modalités associées au lien de paiement utilisé."
        }
      ]
    },
    responsible: {
      eyebrow: "Jeu responsable",
      title: "Une analyse probabiliste reste une estimation.",
      description:
        "FootLumen ne promet aucun résultat. Le contenu s’adresse aux personnes majeures et doit être consulté avec modération.",
      text:
        "Ne pariez jamais de l’argent que vous ne pouvez pas perdre. Faites une pause si le jeu prend trop de place, et utilisez les outils de limitation ou d’aide disponibles dans votre pays.",
      cta: "Lire la page dédiée"
    },
    finalCta: {
      title: "Rejoignez la communauté ou choisissez l’accès premium adapté à votre suivi football.",
      description:
        "Le Discord gratuit permet de découvrir le projet. Les analyses et prédictions sont accessibles via les abonnements Stripe existants.",
      primaryCta: "Rejoindre le Discord",
      secondaryCta: "Voir les offres"
    }
  },
  seo: {
    title: "FootLumen — Analyses football probabilistes sur Discord",
    description:
      "Rejoignez une communauté football data-driven. Analyses, prédictions, combinés et signaux de confiance directement sur Discord, avec une approche transparente et responsable."
  },
  footer: {
    description:
      "Plateforme d’analyse football probabiliste publiée principalement sur Discord. Les contenus d’analyse sont réservés aux abonnés.",
    notice:
      "Service destiné aux personnes majeures. Les analyses restent probabilistes et ne permettent pas de connaître l’issue d’un match à l’avance.",
    links: [
      { label: "Discord", href: "/discord" },
      { label: "Offres", href: "/offres" },
      { label: "Méthodologie", href: "/methodologie" },
      { label: "Glossaire", href: "/glossaire" },
      { label: "Blog", href: "/blog" },
      { label: "CDM 2026", href: "/coupe-du-monde-2026" },
      { label: "Conditions", href: "/conditions" },
      { label: "Confidentialité", href: "/confidentialite" },
      { label: "Jeu responsable", href: "/jeu-responsable" },
      { label: "Contact", href: "/contact" }
    ]
  },
  legal: {
    minimumAge: "18+",
    contactPlaceholder: "contact à compléter"
  }
};
