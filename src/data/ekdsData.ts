export type PageId =
  | 'accueil'
  | 'nous-connaitre'
  | 'politique-qualite'
  | 'batiment'
  | 'tp'
  | 'electricite'
  | 'aep'
  | 'contacts';

export type SectorCategory = 'batiment' | 'tp' | 'electricite' | 'aep';

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  city: string;
  category: SectorCategory;
  categoryLabel: string;
  subtitle?: string;
  description: string;
  technicalScope: string[];
  photoCount: number;
  image: string;
  year?: string;
}

export interface OfficeLocation {
  id: string;
  role: string;
  city: string;
  district: string;
  addressLines: string[];
  phone: string;
  fax?: string;
  hours: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_ekds_btp_1797030817067.jpg',
  batiment: '/src/assets/images/sector_batiment_ivorycoast_1797030816947.jpg',
  tp: '/src/assets/images/sector_tp_voirie_1797030817072.jpg',
  electricite: '/src/assets/images/sector_electricite_reseau_1797030817956.jpg',
  aep: '/src/assets/images/sector_aep_hydraulique_1797030818352.jpg',
  materiel: '/src/assets/images/qualite_materiel_btp_1797030818466.jpg',
} as const;

/**
 * Alias FormSubmit de l'adresse qui reçoit les demandes de devis du formulaire Contacts.
 * L'alias masque l'adresse réelle dans le code du site (adresse de test actuellement).
 * Pour changer de destinataire : activer la nouvelle adresse sur formsubmit.co
 * et remplacer cet alias par celui reçu par courriel.
 */
export const QUOTE_FORM_ALIAS = 'f2f04418b6727d7027c00d5b4f38d4e9';

export const COMPANY_INFO = {
  shortName: 'EKDS Nouvelle',
  fullName: 'Entreprise Koné Daouda Soukpafolo Nouvelle',
  legalForm: 'Société Anonyme Unipersonnelle (SAU)',
  foundedYear: '1997',
  email: 'ekdsnouvelle@yahoo.fr',
  dgQuote:
    'EKDS nouvelle est née de la volonté de son promoteur de combler le déficit d’entreprises locales dans le domaine du BTP. En effet, seules régnaient dans ce secteur, les entreprises étrangères.',
  historiqueParagraphs: [
    "Créée en 1997, l'Entreprise EKDS NOUVELLE est une entreprise familiale ivoirienne qui opère dans le domaine du Bâtiment et des Travaux Publics. Entreprise personnelle en 1997, elle évolue en SARL en 2004 puis en Société Anonyme Unipersonnelle (SAU) en 2006.",
    "EKDS Nouvelle est dirigée par un Directeur Général et un Conseil d’Administration qui définit les grands axes de son orientation politique et stratégique.",
    "De son siège social à Korhogo, elle rayonne sur l'ensemble de la Côte d'Ivoire. Pour des raisons d'efficacité opérationnelle et de proximité avec les maîtres d'ouvrage, sa Direction Générale est implantée aux Deux Plateaux, Le Vallon Cité Lemania à Abidjan.",
  ],
  ambitionText:
    'EKDS Nouvelle ambitionne de figurer au rang des meilleures entreprises sous-régionales du BTP. Pour cela, elle s’appuie sur ses atouts humains et matériels ainsi que sur sa politique volontariste de diversification de ses activités, de professionnalisation de ses métiers, d’internalisation d’un certain nombre de services connexes à ses activités et de certification de son système de management.',
  notreEntrepriseParagraphs: [
    "Forte de près de trois décennies d'expérience sur le terrain ivoirien, EKDS Nouvelle réunit des ingénieurs génie civil, conducteurs de travaux, techniciens supérieurs en électrification et hydraulique, et équipes de chantier qualifiées.",
    "Notre organisation s'articule autour de quatre pôles intégrés — Bâtiment, Travaux Publics, Électricité et Adduction d'Eau Potable — permettant d'exécuter des projets complexes clés en main dans le respect strict des délais et des cahiers des charges techniques.",
  ],
  notreMaterielParagraphs: [
    "Pour garantir l'autonomie et la réactivité de nos chantiers partout en Côte d'Ivoire, EKDS Nouvelle dispose d'un parc matériel propre régulièrement entretenu et renouvelé.",
    'Ce parc comprend des engins lourds de terrassement et de voirie (niveleuses, pelles hydrauliques, compacteurs vibrants, chargeuses, camions bennes), des centrales à béton, du matériel de topographie et des équipements spécialisés pour les réseaux électriques et hydrauliques.',
  ],
};

export const MILESTONES = [
  {
    year: '1997',
    title: 'Entreprise personnelle',
    detail: "Création à Korhogo par Daouda Koné pour doter la Côte d'Ivoire d'un acteur national compétitif dans le BTP.",
  },
  {
    year: '2004',
    title: 'Transformation en SARL',
    detail: "Structuration des équipes techniques, extension du parc d'engins et diversification vers les infrastructures routières.",
  },
  {
    year: '2006',
    title: 'Société Anonyme Unipersonnelle (SAU)',
    detail: "Renforcement de la gouvernance avec Conseil d'Administration, ouverture de la Direction Générale à Abidjan et grands projets nationaux.",
  },
];

export const SECTORS_META: {
  id: SectorCategory;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
}[] = [
  {
    id: 'batiment',
    number: '01',
    title: 'Bâtiment & Infrastructures',
    shortTitle: 'Bâtiment',
    tagline: 'Édifices publics, cités résidentielles et complexes industriels',
    description:
      "Construction clé en main d'édifices institutionnels, de logements collectifs, d'unités agro-industrielles et de cités de réinstallation sur l'ensemble du territoire national.",
    image: IMAGES.batiment,
    highlights: [
      'Édifices judiciaires et administratifs (Palais de Justice, MACA)',
      'Cités ouvrières et logements de réinstallation (Soubré)',
      'Unités industrielles et entrepôts (Usine d’anacarde)',
    ],
  },
  {
    id: 'tp',
    number: '02',
    title: 'Travaux Publics & Voirie',
    shortTitle: 'Travaux Publics',
    tagline: 'Bitumage, VRD, ouvrages d’art et assainissement',
    description:
      'Réalisation de routes bitumées, boulevards urbains, ponts, dalots hydrauliques, caniveaux, terrassements généraux et plateformes logistiques.',
    image: IMAGES.tp,
    highlights: [
      'Bitumage de voiries urbaines et stabilisation de fondation',
      'Construction de ponts, rampes d’accès et dalots 2x4x3',
      'Aménagements VRD, caniveaux et plateformes portuaires',
    ],
  },
  {
    id: 'electricite',
    number: '03',
    title: 'Électricité & Réseaux',
    shortTitle: 'Électricité',
    tagline: 'Électrification rurale, urbaine et éclairage public',
    description:
      'Déploiement de réseaux moyenne et basse tension, postes de transformation, raccordement de cités d’habitation et installation d’éclairage public.',
    image: IMAGES.electricite,
    highlights: [
      'Électrification complète de cités (Cité Ouvrière et Cité Exploitation)',
      'Postes HTA/BT et réseaux de distribution aériens et souterrains',
      'Éclairage public et raccordements conformes aux normes en vigueur',
    ],
  },
  {
    id: 'aep',
    number: '04',
    title: 'Adduction Eau Potable (AEP)',
    shortTitle: 'AEP',
    tagline: 'Réseaux hydrauliques, châteaux d’eau et bornes-fontaines',
    description:
      "Conception et réalisation d'ouvrages d'alimentation en eau potable, pose de canalisations, stations de pompage et bornes-fontaines pour les collectivités.",
    image: IMAGES.aep,
    highlights: [
      'Construction de bornes-fontaines et points d’eau communautaires',
      'Pose de réseaux d’adduction et de distribution d’eau potable',
      'Raccordements hydrauliques pour cités et localités rurales',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  // BÂTIMENT (7 projets)
  {
    id: 'bat-cite-koperagui',
    title: 'Cité Kopéragui',
    location: 'Soubré',
    city: 'Soubré',
    category: 'batiment',
    categoryLabel: 'Bâtiment',
    subtitle: 'Pour les sinistrés du barrage de Soubré',
    description:
      'Programme de construction de logements modernes et d’équipements communautaires destinés au relogement des populations affectées par l’aménagement hydroélectrique de Soubré.',
    technicalScope: ['Gros œuvre & maçonnerie', 'Charpente & couverture', 'Finitions & VRD de proximité'],
    photoCount: 10,
    image: IMAGES.batiment,
  },
  {
    id: 'bat-maca-sanpedro',
    title: 'MACA de San Pédro',
    location: 'San Pédro',
    city: 'San Pédro',
    category: 'batiment',
    categoryLabel: 'Bâtiment',
    subtitle: 'Infrastructure pénitentiaire régionale',
    description:
      'Travaux de construction et de réhabilitation de bâtiments sécurisés et d’infrastructures annexes pour la Maison d’Arrêt et de Correction de San Pédro.',
    technicalScope: ['Béton armé haute résistance', 'Ouvrages de sécurisation', 'Aménagements administratifs'],
    photoCount: 10,
    image: IMAGES.batiment,
  },
  {
    id: 'bat-usine-anacarde',
    title: 'Usine Anacarde',
    location: 'Yamoussoukro',
    city: 'Yamoussoukro',
    category: 'batiment',
    categoryLabel: 'Bâtiment',
    subtitle: 'Complexe agro-industriel de transformation',
    description:
      'Construction d’un complexe industriel dédié à la transformation de la noix de cajou : hangars métalliques de production, aires de stockage et bureaux techniques.',
    technicalScope: ['Dallages industriels lourds', 'Charpente métallique grande portée', 'Bâtiments techniques & bureaux'],
    photoCount: 10,
    image: IMAGES.batiment,
  },
  {
    id: 'bat-cite-ouvriere-soubre',
    title: 'Cité Ouvrière',
    location: 'Soubré',
    city: 'Soubré',
    category: 'batiment',
    categoryLabel: 'Bâtiment',
    subtitle: 'Base-vie et logements du personnel technique',
    description:
      'Réalisation complète des bâtiments d’habitation et des espaces collectifs de la Cité Ouvrière accompagnant les chantiers hydroélectriques de Soubré.',
    technicalScope: ['Bâtiments résidentiels', 'Second œuvre complet', 'Aménagements extérieurs'],
    photoCount: 10,
    image: IMAGES.batiment,
  },
  {
    id: 'bat-cite-kpehiri',
    title: 'Cité Kpéhiri',
    location: 'Soubré',
    city: 'Soubré',
    category: 'batiment',
    categoryLabel: 'Bâtiment',
    subtitle: 'Lotissement et logements clés en main',
    description:
      'Construction de logements collectifs et individuels à Kpéhiri (Soubré) dans le respect des normes architecturales et climatiques locales.',
    technicalScope: ['Fondations & élévation', 'Menuiserie & étanchéité', 'Raccordements multi-réseaux'],
    photoCount: 10,
    image: IMAGES.batiment,
  },
  {
    id: 'bat-palais-justice-sanpedro',
    title: 'Palais de Justice',
    location: 'San Pédro',
    city: 'San Pédro',
    category: 'batiment',
    categoryLabel: 'Bâtiment',
    subtitle: 'Édifice judiciaire institutionnel',
    description:
      'Édification du Palais de Justice de San Pédro incluant salles d’audience, cabinets des magistrats, greffes et façades institutionnelles durables.',
    technicalScope: ['Architecture institutionnelle', 'Salles d’audience acoustiques', 'Climatisation & lots techniques'],
    photoCount: 10,
    image: IMAGES.batiment,
  },
  {
    id: 'bat-cite-barrage-soubre',
    title: 'Cité Barrage',
    location: 'Soubré',
    city: 'Soubré',
    category: 'batiment',
    categoryLabel: 'Bâtiment',
    subtitle: 'Ensemble résidentiel d’exploitation',
    description:
      'Construction des bâtiments de la Cité Barrage à Soubré, offrant des logements fonctionnels et durables aux équipes d’exploitation.',
    technicalScope: ['Gros œuvre béton armé', 'Revêtements & peinture', 'Voies d’accès intérieures'],
    photoCount: 10,
    image: IMAGES.batiment,
  },

  // TRAVAUX PUBLICS (10 projets)
  {
    id: 'tp-akouedo-cocody',
    title: 'Bitumage Voirie — Akouédo',
    location: 'Akouédo (Cocody, Abidjan)',
    city: 'Abidjan',
    category: 'tp',
    categoryLabel: 'Travaux Publics',
    subtitle: 'Pose de Caniveaux aux Lauriers',
    description:
      'Travaux de voirie urbaine à Akouédo (Cocody) intégrant la pose de caniveaux préfabriqués aux Lauriers, le drainage des eaux pluviales et la chaussée bitumée.',
    technicalScope: ['Pose de caniveaux aux Lauriers', 'Assainissement pluvial', 'Revêtement bitumineux'],
    photoCount: 4,
    image: IMAGES.tp,
  },
  {
    id: 'tp-route-gueyo',
    title: 'Route Okrouyo–Mabéhiri–Grébo 2',
    location: 'Guéyo',
    city: 'Guéyo',
    category: 'tp',
    categoryLabel: 'Travaux Publics',
    subtitle: 'Construction d’un Dalot 2x4x3 & Travaux de Bitumage',
    description:
      'Aménagement et bitumage de l’axe Okrouyo-Mabéhiri-Grébo 2 à Guéyo avec construction d’un ouvrage hydraulique de type Dalot 2x4x3 pour le franchissement durable des cours d’eau.',
    technicalScope: ['Construction d’un Dalot 2x4x3', 'Terrassement & couche de base', 'Bitumage de la voirie'],
    photoCount: 10,
    image: IMAGES.tp,
  },
  {
    id: 'tp-voirie-sanpedro',
    title: 'Bitumage Voirie — San Pédro',
    location: 'San Pédro',
    city: 'San Pédro',
    category: 'tp',
    categoryLabel: 'Travaux Publics',
    subtitle: 'Mise en Œuvre de Revêtement sur la Voie 2',
    description:
      'Réhabilitation et renforcement des voiries structurantes de San Pédro incluant la mise en œuvre du revêtement bitumineux sur la Voie 2.',
    technicalScope: ['Préparation d’assise', 'Mise en œuvre du revêtement (Voie 2)', 'Signalisation horizontale'],
    photoCount: 7,
    image: IMAGES.tp,
  },
  {
    id: 'tp-voirie-cite-ouvriere',
    title: 'Bitumage Voirie — Cité Ouvrière',
    location: 'Cité Ouvrière (Soubré)',
    city: 'Soubré',
    category: 'tp',
    categoryLabel: 'Travaux Publics',
    subtitle: 'Réseau viaire interne bitumé',
    description:
      'Exécution des voies d’accès et de circulation internes bitumées desservant la Cité Ouvrière à Soubré, avec bordures et drainage latéral.',
    technicalScope: ['Couche de fondation & base', 'Enrobés bitumineux', 'Pose de bordures'],
    photoCount: 6,
    image: IMAGES.tp,
  },
  {
    id: 'tp-pont-kpehiri',
    title: 'Pont et Rampe d’Accès — Kpéhiri',
    location: 'Kpéhiri (Soubré)',
    city: 'Soubré',
    category: 'tp',
    categoryLabel: 'Travaux Publics',
    subtitle: 'Ouvrage d’art de franchissement',
    description:
      'Construction d’un pont en béton armé et de ses rampes d’accès aménagées à Kpéhiri (Soubré), désenclavant durablement les quartiers environnants.',
    technicalScope: ['Fondations profondes & culées', 'Tablier en béton armé', 'Rampes d’accès & garde-corps'],
    photoCount: 10,
    image: IMAGES.hero,
  },
  {
    id: 'tp-koute-yopougon',
    title: 'Bitumage Voirie — Kouté',
    location: 'Kouté (Yopougon, Abidjan)',
    city: 'Abidjan',
    category: 'tp',
    categoryLabel: 'Travaux Publics',
    subtitle: 'Stabilisation de la Couche de Fondation de la Voie 1',
    description:
      'Travaux de bitumage de la voirie de Kouté à Yopougon, comprenant la stabilisation rigoureuse de la couche de fondation de la Voie 1 et les ouvrages d’assainissement.',
    technicalScope: ['Stabilisation couche de fondation (Voie 1)', 'Compactage & essais géotechniques', 'Bitumage & drainage'],
    photoCount: 13,
    image: IMAGES.tp,
  },
  {
    id: 'tp-vrd-palmyre-bassam',
    title: 'VRD — Résidences Palmyre',
    location: 'Grand-Bassam',
    city: 'Grand-Bassam',
    category: 'tp',
    categoryLabel: 'Travaux Publics',
    subtitle: 'Mise en œuvre de l’Arase de Terrassement',
    description:
      'Travaux de Voirie et Réseaux Divers (VRD) pour les Résidences Palmyre à Grand-Bassam : terrassement général, mise en œuvre de l’arase et préparation des plateformes.',
    technicalScope: ['Arase de terrassement', 'Réseaux d’évacuation', 'Voirie structurante'],
    photoCount: 10,
    image: IMAGES.tp,
  },
  {
    id: 'tp-boulevard-ado-korhogo',
    title: 'Boulevard Alassane OUATTARA',
    location: 'Korhogo',
    city: 'Korhogo',
    category: 'tp',
    categoryLabel: 'Travaux Publics',
    subtitle: 'Artère majeure inaugurée officiellement',
    description:
      'Aménagement et bitumage du Boulevard Alassane OUATTARA à Korhogo, artère urbaine emblématique inaugurée lors d’une cérémonie officielle.',
    technicalScope: ['Voirie à grand gabarit', 'Terre-plein central & bordures', 'Ouvrages de drainage urbain'],
    photoCount: 10,
    image: IMAGES.hero,
  },
  {
    id: 'tp-voirie-cite-exploitation',
    title: 'Bitumage Voirie — Cité Exploitation',
    location: 'Cité Exploitation (Soubré)',
    city: 'Soubré',
    category: 'tp',
    categoryLabel: 'Travaux Publics',
    subtitle: 'Voirie et accès de la cité d’exploitation',
    description:
      'Réalisation du bitumage des voies de circulation et aires de stationnement de la Cité Exploitation à Soubré.',
    technicalScope: ['Terrassements de voirie', 'Revêtement bitumineux', 'Assainissement de surface'],
    photoCount: 10,
    image: IMAGES.tp,
  },
  {
    id: 'tp-plateforme-scanner-sanpedro',
    title: 'Plateforme Scanner',
    location: 'San Pédro',
    city: 'San Pédro',
    category: 'tp',
    categoryLabel: 'Travaux Publics',
    subtitle: 'Infrastructure logistique et portuaire',
    description:
      'Aménagement d’une plateforme technique haute charge pour les équipements de contrôle scanner à San Pédro.',
    technicalScope: ['Plateforme lourde portuaire', 'Drainage & génie civil', 'Voies de circulation poids lourds'],
    photoCount: 10,
    image: IMAGES.materiel,
  },

  // ÉLECTRICITÉ (2 projets)
  {
    id: 'elec-cite-ouvriere-soubre',
    title: 'Électrification Cité Ouvrière',
    location: 'Barrage de Soubré',
    city: 'Soubré',
    category: 'electricite',
    categoryLabel: 'Électricité',
    subtitle: 'Réseaux HTA/BT et éclairage public complet',
    description:
      'Étude et réalisation du réseau de distribution électrique, des postes de transformation et de l’éclairage public de la Cité Ouvrière du Barrage de Soubré.',
    technicalScope: ['Postes de transformation', 'Réseaux aériens et souterrains', 'Éclairage public LED/sodium'],
    photoCount: 16,
    image: IMAGES.electricite,
  },
  {
    id: 'elec-cite-exploitation-soubre',
    title: 'Électrification Cité Exploitation',
    location: 'Barrage de Soubré',
    city: 'Soubré',
    category: 'electricite',
    categoryLabel: 'Électricité',
    subtitle: 'Alimentation fiable et distribution résidentielle',
    description:
      'Déploiement complet de l’infrastructure électrique moyenne et basse tension et des candélabres publics pour la Cité Exploitation du Barrage de Soubré.',
    technicalScope: ['Ligne de distribution HTA/BT', 'Coffrets de comptage & protection', 'Candélabres d’éclairage public'],
    photoCount: 10,
    image: IMAGES.electricite,
  },

  // AEP (Adduction Eau Potable)
  {
    id: 'aep-bornes-fontaines-reseaux',
    title: 'Bornes-Fontaines & Réseaux AEP',
    location: 'Réseau National — Côte d’Ivoire',
    city: 'Korhogo & Intérieur',
    category: 'aep',
    categoryLabel: 'Adduction Eau Potable',
    subtitle: 'Infrastructure hydraulique et bornes-fontaines publiques',
    description:
      'Construction de bornes-fontaines publiques, pose de conduites d’adduction d’eau potable et raccordement de châteaux d’eau pour sécuriser l’accès à l’eau potable des localités et cités.',
    technicalScope: ['Bornes-fontaines communautaires', 'Pose de canalisations PEHD/PVC', 'Vannes, compteurs & réservoirs'],
    photoCount: 8,
    image: IMAGES.aep,
  },
];

export const QUALITY_PILLARS = [
  {
    number: '01',
    title: 'Diversification maîtrisée',
    description:
      'Déploiement coordonné de quatre spécialités complémentaires (Bâtiment, Travaux Publics, Électricité et AEP) pour offrir aux maîtres d’ouvrage un interlocuteur unique responsable.',
  },
  {
    number: '02',
    title: 'Professionnalisation des métiers',
    description:
      'Formation continue des ingénieurs, chefs de chantier et conducteurs d’engins afin de maintenir un standard d’exécution conforme aux exigences techniques nationales et internationales.',
  },
  {
    number: '03',
    title: 'Internalisation des services connexes',
    description:
      'Intégration en interne de la logistique lourde, du laboratoire de suivi, de la maintenance du parc matériel et du génie électrique pour éliminer les goulots d’étranglement.',
  },
  {
    number: '04',
    title: 'Certification du système de management',
    description:
      'Engagement structuré vers la certification qualité, la traçabilité des matériaux, la sécurité sur chantier et le respect rigoureux des délais contractuels.',
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    id: 'korhogo',
    role: 'Siège Social',
    city: 'KORHOGO',
    district: 'Korhogo Commerce',
    addressLines: ['Korhogo Commerce, près de la SGBCI', 'BP 193 Korhogo', 'Côte d’Ivoire'],
    phone: '(225) 27 36 86 05 89',
    fax: '(225) 27 36 86 19 32',
    hours: 'Lun – Ven : 08h00 – 17h30',
  },
  {
    id: 'cocody',
    role: 'Direction Générale — Bureaux d’Abidjan',
    city: 'ABIDJAN — COCODY',
    district: 'Deux Plateaux-Vallon',
    addressLines: [
      'Deux Plateaux-Vallon, Cité Lemania (entrée principale)',
      'Lot 1824, 3ème Tranche',
      '03 BP 325 Abidjan 03',
    ],
    phone: '(225) 27 22 01 72 00',
    hours: 'Lun – Ven : 08h00 – 17h30',
  },
  {
    id: 'treichville',
    role: 'Bureaux d’Abidjan',
    city: 'ABIDJAN — TREICHVILLE',
    district: 'Rue 10 Avenue 10',
    addressLines: ['Treichville, Rue 10 Avenue 10', 'Lot 247B', 'Abidjan, Côte d’Ivoire'],
    phone: '(225) 27 21 24 10 40',
    fax: '(225) 27 21 24 10 54',
    hours: 'Lun – Ven : 08h00 – 17h30',
  },
];
