/**
 * SOFTBRIDGE TECHNOLOGIES — Configuration centrale
 * -------------------------------------------------
 * Source de vérité pour les informations affichées sur le site.
 * Modifiez ce fichier pour mettre à jour coordonnées, offres, formations et contenus.
 *
 * IMPORTANT : ne pas inventer de statistiques, certifications, avis ou réalisations
 * non vérifiés. Utiliser uniquement les vraies informations du propriétaire.
 */

window.SITE_CONFIG = {
  brand: {
    name: "Softbridge Technologies",
    shortName: "Softbridge",
    academyName: "SoftBridge Academy",
    // Slogan (confirmé par le propriétaire) :
    slogan: "Votre partenaire de confiance",
    signature: "Votre partenaire technologique de confiance à Bukavu.",
    promise: "Nous réglons ça, vite et bien.",
    message: "SoftBridge est la solution à tous vos problèmes.",
    // Placer le vrai logo fourni par le propriétaire dans assets/logo.png (ou .svg).
    // Ne jamais redessiner ni modifier le logo.
    logoPath: "assets/logo.png",
    logoAlt: "Logo Softbridge Technologies"
  },

  contact: {
    city: "Bukavu",
    region: "Sud-Kivu",
    country: "RDC",
    address: "Hôtel de Poste, en face de la Banque Centrale",
    fullAddress: "Hôtel de Poste, en face de la Banque Centrale, commune d'Ibanda, Bukavu, Sud-Kivu, RDC",
    // À confirmer avec le propriétaire (deux adresses e-mail figurent dans les documents) :
    email: "softbridgetech2@gmail.com",
    emailAlt: "softbridgetech2@gmail.com",
    phones: [
      {
        display: "+243 845 755 989",
        displayLocal: "0845 755 989",
        tel: "+243845755989",
        whatsapp: "https://wa.me/243845755989",
        whatsappNumber: "243845755989",
        primary: true
      },
      {
        display: "+243 992 098 267",
        displayLocal: "0992 098 267",
        tel: "+243992098267",
        whatsapp: "https://wa.me/243992098267",
        whatsappNumber: "243992098267",
        primary: false
      }
    ],
    hours: "Toujours joignables, avec une prise en charge professionnelle de vos demandes.",
    social: {
      facebook: "https://www.facebook.com/profile.php?id=61596629535475",
      instagram: "https://www.instagram.com/softbridge_technologies/",
      linkedin: "https://www.linkedin.com/company/softbridge-technologies/?viewAsMember=true"
    }
  },

  founder: {
    name: "Josué Nyalundja Bin Lutota",
    title: "CEO & Founder",
    // Profil fourni : ne pas ajouter de titres non confirmés.
    profile: "Ingénieur en Réseaux et Télécommunications, Gestionnaire Informatique & Spécialiste MEAL."
  },

  // Politique de diagnostic (fournie par le propriétaire)
  repairPolicy: {
    diagnosticFeeUSD: 5,
    summary: "Le diagnostic est facturé à 5 USD. Si vous acceptez la réparation chez SoftBridge, ces 5 USD sont déduits du coût de la réparation. Si vous refusez de poursuivre, les frais de diagnostic restent dus."
  },

  // Catalogue matériel : exemples/modèle. Mettre à jour avec les vrais produits, prix et disponibilités.
  // Ne jamais inventer les prix, les stocks ou les garanties.
  products: [
    {
      name: "Ordinateurs portables",
      category: "Informatique",
      description: "Des ordinateurs adaptés à vos études, à votre travail et à vos projets. Nous vous aidons à choisir le modèle qui correspond à votre besoin et à votre budget.",
      availability: "Disponible sur demande",
      ctaLabel: "Demander les modèles disponibles",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Ordinateur portable sur un bureau de travail"
    },
    {
      name: "Téléphones & smartphones",
      category: "Mobile",
      description: "Des smartphones fiables pour rester connecté, travailler et communiquer. Accompagnement pour le choix et la configuration.",
      availability: "Disponible sur demande",
      ctaLabel: "Demander les modèles disponibles",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Smartphones modernes posés sur une surface"
    },
    {
      name: "Accessoires & périphériques",
      category: "Accessoires",
      description: "Chargeurs, câbles, claviers, souris, casques, stockage et autres accessoires essentiels pour votre équipement.",
      availability: "Disponible sur demande",
      ctaLabel: "Demander la disponibilité",
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Accessoires informatiques sur un bureau"
    },
    {
      name: "Équipements électroniques",
      category: "Électronique",
      description: "Autres appareils électroniques selon vos besoins. Contactez-nous pour vérifier la disponibilité et obtenir une orientation adaptée.",
      availability: "Disponible sur demande",
      ctaLabel: "Se renseigner sur WhatsApp",
      image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Équipements électroniques et accessoires"
    }
  ],

  // Formations : prix USD indicatifs et ajustables, durées en heures.
  // Catalogue corrigé (source: catalogue du propriétaire).
  trainings: [
    {
      id: "bureautique",
      number: "01",
      title: "Bureautique et Pack Office",
      audience: "Étudiants et stagiaires ; secrétaires et comptables ; ONG et entreprises.",
      items: [
        { name: "Windows et informatique de base — Utiliser l'ordinateur, gérer fichiers et dossiers, naviguer sur Internet", duration: "8 h", price: "30 $" },
        { name: "Microsoft Word — Lettres, rapports, mise en page, tableaux, sommaire automatique", duration: "12 h", price: "35 $" },
        { name: "Microsoft Excel (débutant à intermédiaire) — Formules, fonctions courantes, tris et filtres, graphiques", duration: "20 h", price: "45 $" },
        { name: "Microsoft PowerPoint — Présentations claires, modèles, images, animations simples", duration: "10 h", price: "35 $" },
        { name: "Outlook et e-mail professionnel — Messagerie, agenda, contacts, signature et organisation", duration: "6 h", price: "25 $" }
      ],
      pack: { name: "Pack Office", detail: "5 formations · 56 h · vous économisez 30 $", price: "140 $", note: "au lieu de 170 $" }
    },
    {
      id: "communication",
      number: "02",
      title: "Logiciels de communication",
      audience: "Professionnels, équipes et entrepreneurs.",
      items: [
        { name: "Réunions en ligne : Zoom, Teams, Google Meet — Animer une réunion, partager son écran, enregistrer", duration: "6 h", price: "30 $" },
        { name: "Google Workspace : Gmail, Drive, Docs, Sheets — Partager, commenter et stocker en ligne, à plusieurs", duration: "10 h", price: "35 $" },
        { name: "WhatsApp Business — Profil pro, catalogue produits, réponses rapides, étiquettes", duration: "6 h", price: "25 $" },
        { name: "Canva : affiches et visuels — Affiches, flyers et visuels pour les réseaux sociaux", duration: "12 h", price: "50 $" }
      ],
      pack: { name: "Pack Communication", detail: "4 formations · 34 h · vous économisez 25 $", price: "115 $", note: "au lieu de 140 $" }
    },
    {
      id: "ia",
      number: "03",
      title: "Intelligence artificielle",
      audience: "Toute personne souhaitant utiliser l'IA au quotidien et au travail.",
      items: [
        { name: "Initiation à l'IA : ChatGPT, Claude, Gemini — Poser de bonnes questions, vérifier les réponses, rester prudent", duration: "8 h", price: "30 $" },
        { name: "L'IA au travail — Rédiger, résumer, traduire et préparer ses présentations", duration: "12 h", price: "45 $" },
        { name: "L'IA pour Excel et les données — Formules, nettoyage et analyse des données assistés par l'IA", duration: "10 h", price: "75 $" }
      ],
      pack: { name: "Pack IA", detail: "3 formations · 30 h · vous économisez 30 $", price: "120 $", note: "au lieu de 150 $" }
    },
    {
      id: "suivi-evaluation",
      number: "04",
      title: "Suivi et évaluation des projets",
      audience: "Équipes ONG, gestionnaires de projets et professionnels du développement.",
      items: [
        { name: "Cadre logique et indicateurs — Chaîne des résultats, indicateurs SMART, sources de vérification", duration: "16 h", price: "60 $" },
        { name: "Plan et système de S&E, tableaux de bord — Plan de suivi, outils de collecte, tableaux de bord sous Excel", duration: "20 h", price: "80 $" },
        { name: "Évaluation et rapportage — Évaluations à mi-parcours et finale, rapports aux bailleurs", duration: "16 h", price: "80 $" }
      ],
      pack: { name: "Pack Suivi et évaluation", detail: "3 formations · 52 h · vous économisez 30 $", price: "190 $", note: "au lieu de 220 $" }
    },
    {
      id: "gestion-projet",
      number: "05",
      title: "Gestion de projet",
      audience: "Chefs de projet, ONG, entreprises et porteurs d'initiatives.",
      items: [
        { name: "Cycle de projet et montage — De l'idée au document de projet : objectifs, activités, budget", duration: "20 h", price: "80 $" },
        { name: "Planification et suivi : Gantt, MS Project, Trello — Calendrier, ressources, risques et suivi de l'avancement", duration: "20 h", price: "90 $" },
        { name: "Logistique, administration et finance de projet — Achats, stocks, véhicules, archivage et suivi budgétaire", duration: "20 h", price: "120 $" }
      ],
      pack: { name: "Pack Gestion de projet", detail: "3 formations · 60 h · vous économisez 30 $", price: "260 $", note: "au lieu de 290 $" }
    },
    {
      id: "collecte-donnees",
      number: "06",
      title: "Collecte des données",
      audience: "Enquêteurs, équipes MEAL, ONG et chercheurs.",
      items: [
        { name: "KoboToolbox et KoboCollect — Créer un formulaire, collecter sur smartphone, même hors connexion", duration: "16 h", price: "50 $" },
        { name: "Questionnaires et Google Forms — Concevoir de bonnes questions, recevoir les réponses dans Sheets", duration: "8 h", price: "45 $" },
        { name: "Collecte sur le terrain — Enquêteurs, échantillonnage, éthique et qualité des données", duration: "12 h", price: "50 $" }
      ],
      pack: { name: "Pack Collecte", detail: "3 formations · 36 h · vous économisez 25 $", price: "120 $", note: "au lieu de 145 $" }
    },
    {
      id: "analyse-donnees",
      number: "07",
      title: "Analyse des données",
      audience: "Analystes, étudiants, ONG et professionnels.",
      items: [
        { name: "Excel avancé pour l'analyse — Tableaux croisés dynamiques, fonctions avancées, validation", duration: "16 h", price: "50 $" },
        { name: "Statistiques de base et interprétation — Moyennes, fréquences, graphiques, lire et présenter les résultats", duration: "12 h", price: "40 $" },
        { name: "Power BI : tableaux de bord — Importer, modéliser et publier des tableaux de bord interactifs", duration: "20 h", price: "80 $" },
        { name: "SPSS : analyse de données d'enquête — Saisie, recodage, tableaux croisés et tests statistiques courants", duration: "20 h", price: "90 $" }
      ],
      pack: { name: "Pack Analyse", detail: "4 formations · 68 h · vous économisez 30 $", price: "230 $", note: "au lieu de 260 $" }
    }
  ],
  // Témoignages clients (retours authentiques). Vous pouvez en ajouter/modifier ici.
  testimonials: [
    {
      quote: "Mon ordinateur avait un problème de démarrage. L'équipe de SoftBridge a rapidement identifié la panne et m'a proposé une solution efficace. Très satisfait du service !",
      name: "Patrick Cizungu",
      service: "Réparation informatique",
      location: "Ibanda, Bukavu",
      rating: 5
    },
    {
      quote: "J'ai suivi une formation Excel et j'ai beaucoup amélioré mes compétences. Les explications sont claires, pratiques et adaptées à notre niveau.",
      name: "Grâce Muderhwa",
      service: "Formation Excel",
      location: "Kadutu, Bukavu",
      rating: 5
    },
    {
      quote: "J'ai acheté mon équipement informatique chez SoftBridge. J'ai apprécié les conseils, le sérieux et l'accompagnement dans le choix du matériel.",
      name: "David Bahati",
      service: "Achat de matériel informatique",
      location: "Panzi, Bukavu",
      rating: 5
    },
    {
      quote: "Une équipe professionnelle et disponible. J'ai bénéficié d'un accompagnement dans la collecte et le traitement des données. Je recommande leurs services.",
      name: "Espérance Cibalonza",
      service: "Collecte et analyse des données",
      location: "Bukavu",
      rating: 5
    }
  ]
};










