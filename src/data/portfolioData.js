// src/data/portfolioData.js
const BASE = import.meta.env.BASE_URL;

/* =======================
   PROJETS
   ======================= */
export const projects = [
 {
  title: "Dashboard interactif – Visualisation du trafic urbain & du bruit",
  description:
    "Tableau de bord avancé de visualisation urbaine intégrant plusieurs couches géographiques, une animation temporelle et une API backend optimisée pour explorer des données spatio-temporelles complexes. Exploitation de données de trafic et de bruit de Marina di Pisa (Italie) pour analyser la dynamique urbaine.",
  tech: ["Python", "NiceGUI", "MapLibre", "Deck.gl", "Données géospatiales", "Data Visualisation"],
  category: "Data Science / SIG",
  media: {
    type: "carousel",
    images: [
    
      `${BASE}images/A1.png`,
      `${BASE}images/A3.png`,
      `${BASE}images/A2.png`
    ]
  }
},
  {
    title: "Projet de Mastère – Modèle multitâche YOLOv8",
    description:
      "Conception et optimisation d’un modèle multitâche basé sur YOLOv8 pour la détection et la segmentation d’éléments critiques dans des images et des flux vidéo. Utilisation du transfert learning, fine-tuning et évaluation des performances.",
    tech: ["Python", "YOLOv8", "OpenCV", "Deep Learning"],
    category: "Vision par ordinateur",
    media: {
      type: "carousel",
      images: [
         `${BASE}images/c1.png`,
         `${BASE}images/C2.png`,
         `${BASE}images/c3.png`,
      ]
    }
  },
  {
    title: "ETK Portail – Gestion des accès avec authentification unique",
    description:
      "Application web full-stack pour la gestion des accès utilisateurs avec authentification unique (SSO). Développement du frontend en React, backend en Node.js et base de données PostgreSQL.",
    tech: ["React.js", "Node.js", "PostgreSQL"],
    category: "Développement Web",
    media: {
      type: "carousel",
      images: [
         `${BASE}images/B1.png`,
         `${BASE}images/B2.png`,
         `${BASE}images/B3.png`
      ]
    }
  },
 {
  title: "Projet Power BI – Dashboard Healthcare",
  description:
    "Conception et réalisation d’un tableau de bord Power BI pour l’analyse des listes d’attente dans le secteur de la santé. Mise en place de KPI, filtres interactifs, visualisations (courbes, histogrammes, donut), et analyse par type de cas, spécialité, tranche d’âge et période.",
  tech: ["Power BI", "DAX", "Power Query", "Data Visualization"],
  category: "Analyse de données",
  media: {
    type: "carousel",
    images: [
      `${BASE}images/D1.png`,
      `${BASE}images/D2.png`
    ]
  }
},
 
];

/* =======================
   EXPÉRIENCES
   ======================= */
export const experiences = [
  {
    company: "Centre de Formation de Tunis",
    role: "Instructrice en Informatique",
    period: "Octobre 2025 – Présent",
    description:
      "Enseignement du développement informatique et accompagnement des apprenants dans la réalisation de projets pratiques.",
    tech: ["Programmation", "Développement Web"],
    logo: `${BASE}images/logo_placeholder.png`
  },
  {
    company: "Laboratoire RIADI – ENSI Manouba",
    role: "Doctorante en Intelligence Artificielle",
    period: "2025 – Présent",
    description:
      "Travaux de recherche portant sur l’IA explicable et le traitement automatique du langage naturel pour la surveillance des événements zoosanitaires.",
    tech: ["NLP", "XAI", "Deep Learning"],
    logo: `${BASE}images/logo_placeholder.png`
  },
  {
    company: "Laboratoire CRISTAL – Pôle GRIFT",
    role: "Stagiaire chercheuse en Data Science (Projet de Mastère)",
    period: "Avril 2024 – Décembre 2024",
    description:
      "Développement d’un modèle multitâche YOLOv8 pour la détection et la segmentation. Prétraitement des données, entraînement, évaluation et rédaction scientifique.",
    tech: ["Python", "YOLOv8", "OpenCV"],
    logo: `${BASE}images/logo_placeholder.png`
  },
  {
    company: "Leader Solution Tactile",
    role: "Stagiaire en Développement Web (Projet de fin d’études)",
    period: "Janvier 2022 – Juin 2022",
    description:
      "Conception et développement de l’application web « ETK Portail » pour la gestion des accès utilisateurs avec authentification unique.",
    tech: ["React.js", "Node.js", "PostgreSQL"],
    logo: `${BASE}images/logo_placeholder.png`
  },
  {
    company: "TeamDoo",
    role: "Stagiaire en Développement Web",
    period: "Juillet 2021 – Août 2021",
    description:
      "Développement d’une application web de gestion scolaire en utilisant la plateforme Odoo.",
    tech: ["Odoo"],
    logo: `${BASE}images/logo_placeholder.png`
  },
  {
    company: "Softavera",
    role: "Stagiaire (Stage d’initiation)",
    period: "Janvier 2020 – Février 2020",
    description:
      "Création d’un site web dynamique avec HTML, CSS et Bootstrap.",
    tech: ["HTML", "CSS", "Bootstrap"],
    logo: `${BASE}images/logo_placeholder.png`
  }
];

/* =======================
   COMPÉTENCES
   ======================= */
export const skills = {
  "Recherche scientifique": [
    "Revue de littérature",
    "Conception expérimentale",
    "Collecte et analyse de données",
    "Rédaction scientifique"
  ],
  "Analyse de données": [
    "Python (Pandas, NumPy)",
    "Statistiques",
    "Visualisation",
    "Power BI"
  ],
  "Machine Learning / Deep Learning": [
    "scikit-learn",
    "TensorFlow",
    "PyTorch"
  ],
  "Vision par ordinateur": [
    "YOLOv8",
    "YOLOv5",
    "OpenCV"
  ],
  "Programmation": [
    "Python",
    "Java",
    "C++"
  ],
  "Développement Web": [
    "React.js",
    "Angular",
    "Spring Boot"
  ],
  "Bases de données": [
    "MySQL",
    "Oracle",
    "PostgreSQL"
  ],
  "Outils": [
    "Git",
    "LaTeX",
    "Power BI"
  ]
};

/* =======================
   FORMATION
   ======================= */
export const education = [
  {
    institution: "École Nationale des Sciences de l’Informatique (ENSI), Tunisie",
    degree: "Doctorat en Informatique (Science des données)",
    period: "2025 – Présent",
  
  },
  {
    institution: "École Nationale des Sciences de l’Informatique (ENSI), Tunisie",
    degree: "Mastère de recherche en Informatique (Science des données)",
    period: "2022 – 2025",
    
  },
  {
    institution: "Institut Supérieur des Études Technologiques de Béja (ISET Béja), Tunisie",
    degree: "Licence en Technologie de l’Informatique (Développement des Systèmes d’Information)",
    period: "2019 – 2022",
   
  }
];

/* =======================
   VIE ASSOCIATIVE (SUPPRIMÉE)
   ======================= */


export const certifications = [
  {
    title: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
    description:
      "Certification officielle Microsoft validant les compétences en analyse de données, modélisation, visualisation et création de tableaux de bord interactifs avec Power BI.",
    issuer: "Microsoft",
    date: "Août 2025",
    link: "https://learn.microsoft.com/fr-fr/users/doniamanai-6240/credentials/ac7d7eaa2c5dee57?ref=https%3A%2F%2Fwww.linkedin.com%2F",
    image: "images/E1.png"
  },
   {
    title: "AI CERTs – Business Intelligence (Attendance)",
    description:
      "Attestation de participation : “Think You Know Business Intelligence? AI Is About to Change That.”",
    issuer: "AI CERTs",
    date: "2025",
    link: "https://verify.certs365.io/?=CEEU5C0038",
    image: "images/E2.png"
  },
   {
    title: "Building RAG Agents with LLMs",
    description:
      "Atelier pratique de 4 heures sur la conception d’agents RAG basés sur les LLMs, couvrant l’architecture RAG, l’orchestration des agents et l’intégration des modèles de langage.",
    issuer: "Pistacia",
    date: "Avril 2025",
    link: "",
    image: "images/E3.jpg"
  }
];
