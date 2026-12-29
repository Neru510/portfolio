export const masteryLevels = {
  1: "À consolider",
  2: "À confirmer",
  3: "Confirmé",
  4: "Maîtrisé",
};

export const subskills = {
  1: {
    nom: "Analyser",
    items: [
      {
        id: "def_besoin",
        nom: "Définition du besoin",
        descr: "Définir les périmètres du besoin et repérer les sources de données utiles pour un projet informatique ou de SI",
      },
      {
        id: "modelisation",
        nom: "Modélisation",
        descr: "Modéliser les besoins métier et établir les exigences fonctionnelles générales d'une solution informatique",
      },
      {
        id: "specifications",
        nom: "Spécifications",
        descr: "Spécifier les exigences fonctionnelles, techniques, organisationnelles et sociétales dans le cahier des charges",
      },
    ],
  },
  2: {
    nom: "Élaborer",
    items: [
      {
        id: "modeles",
        nom: "Modèles",
        descr: "Exprimer la solution informatique sous la forme de modèles en exploitant les standards pertinents",
      },
      {
        id: "solutions",
        nom: "Solutions techniques",
        descr: "Formaliser les solutions techniques adaptées aux besoins du projet/SI à partir d'un état de l'art",
      },
      {
        id: "evaluation",
        nom: "Évaluation",
        descr: "Évaluer la qualité du modèle pour la conception de la solution en le confrontant aux règles de l'art et aux besoins",
      },
      {
        id: "traduction",
        nom: "Traduction",
        descr: "Traduire le modèle validé en une architecture complète, cohérente et extensible (spécifications détaillées)",
      },
    ],
  },
  3: {
    nom: "Concrétiser",
    items: [
      {
        id: "env_dev",
        nom: "Environnement de développement",
        descr: "Mettre en place un environnement de développement favorable à la concrétisation d'une solution informatique",
      },
      {
        id: "prototype",
        nom: "Prototypage",
        descr: "Prototyper et évaluer une solution logicielle en situation, en tenant compte des enjeux et des besoins du SI",
      },
      {
        id: "integration",
        nom: "Intégration / Recette",
        descr: "Intégrer et recetter une solution informatique pour préparer son déploiement",
      },
    ],
  },
  4: {
    nom: "Accompagner",
    items: [
      {
        id: "tactique",
        nom: "Tactique de transformation",
        descr: "Analyser l'organisation et définir une tactique de transformation des usages d'une solution/SI",
      },
      {
        id: "deploiement",
        nom: "Déploiement & accompagnement",
        descr: "Déployer une solution/SI en mettant en œuvre une démarche d'accompagnement du changement",
      },
      {
        id: "evolution",
        nom: "Évolution continue",
        descr: "Concevoir et mettre en place une stratégie d'évolution continue d'un système d'information",
      },
    ],
  },
  5: {
    nom: "Piloter / Sécuriser",
    items: [
      {
        id: "cadrage",
        nom: "Cadrage",
        descr: "Cadrer un projet informatique en analysant l'alignement de la solution aux enjeux de l'organisation",
      },
      {
        id: "elaboration",
        nom: "Organisation & planification",
        descr: "Élaborer un mode d'organisation, de collaboration et une planification pour un projet informatique",
      },
      {
        id: "suivi",
        nom: "Suivi & livraison",
        descr: "Assurer le suivi d'un projet informatique, du lancement à la livraison, en garantissant les objectifs fixés",
      },
    ],
  },
};
