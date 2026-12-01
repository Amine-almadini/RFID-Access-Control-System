export const fr = {
  meta: {
    title: 'Système d’accès RFID',
    subject: 'PE — Projet Encadré',
    level:
      '1ère année du Baccalauréat Sciences et Technologies Électriques (1STE)',
    levelShort: '1STE',
    languageName: 'Français',
    otherLanguageName: 'العربية',
    presentationDuration: '10 à 15 minutes',
  },
  common: {
    previous: 'Précédent',
    next: 'Suivant',
    backHome: 'Retour à l’accueil',
    startPresentation: 'Commencer la présentation',
    exploreSections: 'Explorer les sections',
    presentation: 'Présentation',
    exploration: 'Exploration',
    presentationMode: 'Mode présentation',
    explorationMode: 'Mode exploration',
    menuTitle: 'Menu des sections',
    openMenu: 'Ouvrir le menu des sections',
    closeMenu: 'Fermer le menu des sections',
    section: 'Section',
    of: 'sur',
    progress: 'Progression',
    skipToContent: 'Aller au contenu principal',
    toComplete: 'À compléter',
    optional: 'Optionnel',
    note: 'Remarque',
    method: 'Méthode',
    important: 'Important',
    demo: 'Démonstration',
    reset: 'Réinitialiser',
    imagePending: 'Emplacement réservé',
    expectedFile: 'Fichier attendu',
    seeSection: 'Voir la section',
    tableHint: 'Faites défiler le tableau horizontalement si nécessaire.',
    diagramHint: 'Sur petit écran, faites défiler le diagramme horizontalement.',
    status: 'État',
    planned: 'Prévu',
    toValidate: 'À valider',
    none: '—',
  },
  nav: {
    items: {
      home: 'Accueil',
      situation: 'Mise en situation',
      introduction: 'Introduction',
      need: 'Analyse du besoin',
      external: 'Analyse fonctionnelle externe',
      feasibility: 'Étude de faisabilité',
      internal: 'Analyse fonctionnelle interne',
      fast: 'Diagramme FAST',
      sadt: 'Diagramme SADT',
      chain: 'Chaîne fonctionnelle',
      components: 'Composants et solutions technologiques',
      operation: 'Principe de fonctionnement',
      simulation: 'Simulation et programmation',
      conclusion: 'Conclusion',
      team: 'Membres du groupe',
    },
  },
  header: {
    brandSubtitle: 'PE — Projet Encadré · 1STE',
    languageLabel: 'Langue',
    switchToArabic: 'Afficher la version arabe',
    switchToFrench: 'Afficher la version française',
    modeLabel: 'Mode de navigation',
    sectionPosition: 'Section {current} sur {total}',
    currentSection: 'Section actuelle',
    navHint: 'Choisissez librement une section.',
    homeLink: 'Retour à l’accueil',
  },
  footer: {
    project: 'Système d’accès RFID',
    subject: 'PE — Projet Encadré · 1STE',
    note:
      'Support de présentation pédagogique. Les éléments non fournis ou non validés sont signalés comme à compléter.',
    diagrams: 'Diagrammes réalisés en SVG et HTML/CSS.',
  },
  images: {
    hero: {
      title:
        'Image principale : système de contrôle d’accès RFID avec lecteur et badge',
    },
    arduino: { title: 'Carte électronique Arduino UNO — vue réelle' },
    rc522: { title: 'Module lecteur RFID RC522 — vue réelle' },
    card: { title: 'Carte ou badge RFID compatible — vue réelle' },
    servo: { title: 'Servomoteur utilisé dans le prototype — vue réelle' },
    ledGreen: { title: 'LED verte — vue réelle' },
    ledRed: { title: 'LED rouge — vue réelle' },
    buzzer: { title: 'Buzzer actif — vue réelle' },
    power: { title: 'Alimentation électrique du prototype — vue réelle' },
    lcd: { title: 'Écran LCD alphanumérique (composant optionnel) — vue réelle' },
    proteus: {
      title: 'Capture d’écran de la simulation ISIS Proteus du système RFID',
    },
  },
  home: {
    eyebrow: 'PE — Projet Encadré · 1STE',
    title: 'Système d’accès RFID',
    lead:
      'Étude et conception d’un système de contrôle d’accès par badge RFID, fondé sur un Arduino UNO et un lecteur RC522.',
    description:
      'Ce site présente la démarche complète du mini-projet : analyse du besoin, analyse fonctionnelle, solutions technologiques, principe de fonctionnement, simulation et programmation.',
    scopeTitle: 'Périmètre du projet',
    scopeText:
      'Le projet porte sur un prototype pédagogique. Il vérifie l’identifiant d’une carte RFID selon une liste programmée ; il ne garantit pas à lui seul une sécurité absolue.',
    metaSubject: 'Matière',
    metaLevel: 'Niveau',
    metaDuration: 'Présentation orale',
    metaSections: 'Parcours',
    metaSectionsValue: '15 sections',
    membersLabel: 'Membres du groupe',
    start: 'Commencer la présentation',
    explore: 'Explorer les sections',
    note:
      'Les images définitives seront ajoutées dans public/IMG. En leur absence, des emplacements réservés indiquent le fichier attendu.',
  },
  situation: {
    title: 'Mise en situation',
    lead: 'Un accès réservé doit être ouvert aux bonnes personnes, et uniquement à elles.',
    scenarioTitle: 'Situation concrète',
    scenarioText:
      'Dans un établissement, une salle de matériel, un local technique ou une zone réservée ne doit pas être accessible à tout le monde. Aujourd’hui, le contrôle peut se faire avec une clé, une personne qui surveille l’entrée, ou un simple verrou.',
    problemTitle: 'Les limites du contrôle actuel',
    problems: [
      {
        title: 'Clé perdue ou prêtée',
        text: 'Une clé peut être perdue, copiée ou transmise sans contrôle.',
      },
      {
        title: 'Contrôle humain',
        text: 'Une personne doit être disponible pour vérifier qui entre.',
      },
      {
        title: 'Absence de trace',
        text: 'Un accès par clé simple ne garde pas de trace automatique.',
      },
      {
        title: 'Décision lente',
        text: 'La vérification manuelle peut ralentir le passage.',
      },
    ],
    needTitle: 'Le besoin',
    needText:
      'Il faut un système capable de lire l’identifiant d’une carte présentée, de le comparer à une liste d’identifiants autorisés, puis de décider si l’accès peut être accordé.',
    questionTitle: 'Question directrice',
    questionText:
      'Comment concevoir un contrôle d’accès simple, automatisé et compréhensible, capable de distinguer une carte autorisée d’une carte non autorisée ?',
    limitsTitle: 'Ce que le système ne fait pas',
    limits: [
      'Il ne reconnaît pas l’identité civile d’une personne : il vérifie un identifiant de carte.',
      'Il ne garantit pas une sécurité absolue : une carte peut être perdue, prêtée ou copiée.',
      'Il ne remplace pas les règles de sécurité de l’établissement.',
    ],
    note:
      'Le système étudié est un prototype pédagogique ; son rôle est de comprendre la chaîne de décision, pas de sécuriser un bâtiment réel.',
  },
  introduction: {
    title: 'Introduction',
    lead: 'Comprendre la RFID et le rôle d’un contrôle d’accès automatisé.',
    rfidTitle: 'La technologie RFID',
    rfidDefinition:
      'La RFID (Radio Frequency Identification, identification par radiofréquence) est une technologie qui permet d’identifier un objet ou une personne porteuse d’une étiquette ou d’un badge, à distance, grâce à des ondes radio.',
    rfidPoints: [
      {
        title: 'Un badge ou une étiquette',
        text: 'Il contient un identifiant et, pour un badge passif, une petite antenne. Il n’a pas besoin de pile : il utilise l’énergie du champ du lecteur.',
      },
      {
        title: 'Un lecteur',
        text: 'Il émet un champ électromagnétique et interroge le badge. Le module RC522 travaille dans la bande 13,56 MHz (ISO/IEC 14443 A).',
      },
      {
        title: 'Un échange radio',
        text: 'Le badge répond en transmettant son identifiant. Le lecteur transmet ensuite cette information au microcontrôleur.',
      },
    ],
    accessTitle: 'Le contrôle d’accès',
    accessTermsTitle: 'Le contrôle d’accès et les notions clés',
    accessText:
      'Un système de contrôle d’accès compare l’identifiant lu à une liste de références autorisées. Il applique ensuite une règle : si l’identifiant est reconnu, l’accès est autorisé ; sinon, il est refusé. La décision est signalée à l’utilisateur.',
    objectiveTitle: 'Objectif du mini-projet',
    objectiveText:
      'Étudier et préparer un prototype capable de lire un badge RFID avec un Arduino UNO et un lecteur RC522, de prendre une décision programmée, puis de commander une signalisation et, si cette solution est retenue, un servomoteur.',
    scopeTitle: 'Point de vigilance',
    scopeText:
      'L’identifiant d’une carte n’est pas une preuve d’identité. Le système vérifie que la carte appartient à la liste programmée ; il ne sait pas qui la présente.',
    termsTitle: 'Trois notions à retenir',
    terms: [
      {
        term: 'UID',
        text: 'Identifiant unique transmis par la carte. Il est lu par le lecteur.',
      },
      {
        term: 'Microcontrôleur',
        text: 'Petit ordinateur intégré qui exécute le programme et commande les sorties.',
      },
      {
        term: 'Actionneur',
        text: 'Composant qui transforme une commande en action physique, par exemple un servomoteur.',
      },
    ],
  },
  need: {
    title: 'Analyse du besoin',
    lead: 'Formuler et valider le besoin avant de choisir une solution technique.',
    captureTitle: '1. Saisie du besoin',
    captureLead:
      'La saisie du besoin clarifie à qui le système rend service, sur quoi il agit et dans quel but.',
    captureCards: [
      {
        label: 'À qui rend-il service ?',
        text: 'Aux personnes autorisées à entrer et au responsable de l’espace réservé.',
      },
      {
        label: 'Sur quoi agit-il ?',
        text: 'Sur l’ouverture de l’accès et sur la signalisation de la décision.',
      },
      {
        label: 'Dans quel but ?',
        text: 'Réserver l’accès aux porteurs d’une carte dont l’identifiant est autorisé.',
      },
    ],
    statementTitle: '2. Énoncé du besoin',
    statementText:
      'Le système doit permettre de contrôler l’accès à un espace réservé en identifiant la carte RFID présentée, en la comparant à une liste programmée, puis en autorisant ou en refusant l’accès avec un signal compréhensible.',
    statementFormulaTitle: 'Formulation retenue',
    statementFormula:
      '« Permettre l’accès aux porteurs d’une carte autorisée et le refuser aux autres, de façon automatique et signalée. »',
    validationTitle: '3. Validation du besoin',
    validationLead:
      'Le besoin est validé si l’on peut répondre « oui » aux questions suivantes.',
    validationItems: [
      {
        title: 'Le besoin est-il réel ?',
        text: 'Oui : certains espaces doivent être réservés à des personnes autorisées.',
      },
      {
        title: 'Le besoin est-il satisfait autrement ?',
        text: 'Partiellement : une clé ou une surveillance humaine peuvent remplir une partie de la fonction, mais avec des limites.',
      },
      {
        title: 'Le besoin est-il durable ?',
        text: 'Oui dans son principe, mais le prototype reste un travail scolaire à valider.',
      },
    ],
    validationConclusion:
      'Conclusion : le besoin est validé pour un prototype pédagogique de contrôle d’accès. La validation finale du cahier des charges reste à faire avec l’enseignant.',
    note:
      'Ne pas confondre le besoin (« contrôler l’accès ») avec la solution (« utiliser un Arduino et un RC522 »). La solution technique est étudiée plus loin.',
  },
  external: {
    title: 'Analyse fonctionnelle externe',
    lead: 'Relier le système à son environnement et définir les services attendus.',
    environmentTitle: 'Le système dans son environnement',
    environmentText:
      'Le diagramme des interactions (diagramme pieuvre) relie le système aux éléments extérieurs. Les fonctions principales (FP) décrivent les services attendus ; les contraintes (FC) limitent la solution.',
    actors: {
      authorizedUser: 'Utilisateur autorisé',
      unauthorizedUser: 'Utilisateur non autorisé',
      door: 'Porte / point d’accès',
      userSignal: 'Utilisateur face au signal',
      power: 'Alimentation électrique',
      wiring: 'Liaison et communication',
      usability: 'Facilité d’usage',
      environment: 'Environnement d’installation',
      project: 'Cadre du projet',
    },
    legendFp: 'FP — fonction principale',
    legendFc: 'FC — contrainte',
    systemLabel: 'Système d’accès RFID',
    systemSub: 'Contrôle d’accès par badge',
    functionsTitle: 'Fonctions de service',
    functionsLead:
      'Une fonction de service décrit ce que le système doit rendre à son environnement. Elle ne nomme pas encore les composants.',
    constraintsTitle: 'Contraintes de service',
    fp: [
      {
        ref: 'FP1',
        title: 'Identifier la carte présentée',
        text: 'Lire l’identifiant de la carte RFID approchée du lecteur et le transmettre au microcontrôleur.',
      },
      {
        ref: 'FP2',
        title: 'Autoriser ou refuser l’accès',
        text: 'Comparer l’identifiant lu à la liste programmée, puis appliquer la règle de décision.',
      },
      {
        ref: 'FP3',
        title: 'Signaler la décision',
        text: 'Rendre la décision compréhensible par un signal lumineux et, si nécessaire, sonore.',
      },
    ],
    fc: [
      {
        ref: 'FC1',
        title: 'Être alimenté en énergie',
        text: 'Recevoir une alimentation compatible avec l’Arduino, le lecteur et les actionneurs.',
      },
      {
        ref: 'FC2',
        title: 'Communiquer correctement',
        text: 'Assurer une liaison fiable entre le lecteur, le microcontrôleur et les sorties.',
      },
      {
        ref: 'FC3',
        title: 'Être simple à utiliser',
        text: 'Permettre à l’utilisateur de présenter sa carte et de comprendre immédiatement le résultat.',
      },
      {
        ref: 'FC4',
        title: 'Fonctionner dans son environnement',
        text: 'Tenir compte du lieu d’installation, de l’électricité disponible et des conditions d’usage.',
      },
      {
        ref: 'FC5',
        title: 'Respecter le cadre du projet',
        text: 'Rester compatible avec les composants disponibles, le niveau 1STE, le budget et le temps du mini-projet.',
      },
    ],
    distinctionTitle: 'Fonction de service ou solution ?',
    distinctionText:
      '« Identifier la carte » est une fonction de service. « Utiliser un lecteur RC522 » est une solution technologique. Le tableau du cahier des charges décrit les fonctions ; les composants sont présentés dans la section 11.',
    cdcTitle: 'Cahier des charges fonctionnel',
    cdcLead:
      'Le tableau ci-dessous caractérise chaque fonction de service. Les niveaux marqués « À compléter » ne sont pas inventés : ils seront fixés après choix des cartes, essais et validation.',
    cdcColumns: {
      ref: 'Réf.',
      designation: 'Désignation',
      criteria: 'Critère d’appréciation',
      level: 'Niveau attendu',
      flexibility: 'Flexibilité',
    },
    cdcRows: [
      {
        ref: 'FP1',
        designation: 'Identifier la carte RFID présentée',
        criteria: 'Lecture complète de l’identifiant, sans erreur',
        level: 'UID lu et transmis au microcontrôleur (type de carte à préciser)',
        flexibility: 'Moyenne',
      },
      {
        ref: 'FP2',
        designation: 'Autoriser ou refuser l’accès',
        criteria: 'Décision conforme à la liste programmée',
        level: 'Décision binaire : autorisé / refusé',
        flexibility: 'Faible',
      },
      {
        ref: 'FP3',
        designation: 'Signaler la décision',
        criteria: 'Signal perceptible par l’utilisateur',
        level: 'LED verte + bip court / LED rouge + bip long (à valider)',
        flexibility: 'Moyenne',
      },
      {
        ref: 'FC1',
        designation: 'Être alimenté en énergie électrique',
        criteria: 'Tension et courant compatibles avec les composants',
        level: 'Alimentation stabilisée 5 V ; 3,3 V pour le RC522 (à confirmer)',
        flexibility: 'Faible',
      },
      {
        ref: 'FC2',
        designation: 'Communiquer entre les composants',
        criteria: 'Liaison lecteur–Arduino–sorties fonctionnelle',
        level: 'SPI pour le RC522 ; GPIO/PWM pour les sorties (à vérifier)',
        flexibility: 'Faible',
      },
      {
        ref: 'FC3',
        designation: 'Être simple à utiliser',
        criteria: 'Compréhension du signal et geste de présentation',
        level: 'À compléter après test utilisateur',
        flexibility: 'Moyenne',
      },
      {
        ref: 'FC4',
        designation: 'Fonctionner dans l’environnement prévu',
        criteria: 'Conditions du lieu d’installation',
        level: 'À compléter selon le lieu',
        flexibility: 'Moyenne',
      },
      {
        ref: 'FC5',
        designation: 'Respecter le cadre du mini-projet',
        criteria: 'Coût, composants, délai, niveau',
        level: 'À compléter (budget et planning)',
        flexibility: 'Faible',
      },
    ],
    cdcLegendTitle: 'Lecture de la flexibilité',
    cdcLegend:
      'Faible : la valeur est difficile à modifier. Moyenne : la valeur peut être ajustée. À définir : la valeur dépend des essais et des choix techniques.',
    cdcNote:
      'Les valeurs numériques absentes (temps de lecture, portée, budget, délai) restent à compléter. Elles ne doivent pas être présentées comme des résultats.',
  },
  feasibility: {
    title: 'Étude de faisabilité',
    lead: 'Vérifier que le projet est réalisable sur les plans technique, économique et pédagogique.',
    steps: [
      {
        number: '01',
        title: 'Identifier les fonctions de service',
        text: 'À partir du besoin et du diagramme des interactions, lister les services attendus : identifier, décider, signaler. Les contraintes sont ajoutées séparément.',
        deliverable: 'Livrable : liste FP1 à FP3 et FC1 à FC5.',
      },
      {
        number: '02',
        title: 'Caractériser les fonctions de service',
        text: 'Pour chaque fonction, définir un critère d’appréciation, un niveau attendu et une flexibilité. Les valeurs inconnues restent explicitement à compléter.',
        deliverable: 'Livrable : critères, niveaux et flexibilité.',
      },
      {
        number: '03',
        title: 'Rédiger le cahier des charges fonctionnel',
        text: 'Rassembler les fonctions et leurs caractéristiques dans un tableau unique. Ce tableau sert de référence pour choisir les solutions et vérifier le prototype.',
        deliverable: 'Livrable : tableau du CDC fonctionnel.',
      },
    ],
    stepsNote:
      'Le tableau complet du CDC est présenté dans la section 5, partie D. Les trois étapes ci-dessus décrivent la démarche suivie.',
    axesTitle: 'Trois axes de faisabilité',
    axes: [
      {
        title: 'Faisabilité technique',
        status: 'Favorable sous conditions',
        text: 'Les composants sont documentés et adaptés à un prototype : Arduino UNO, RC522, servomoteur, LED, buzzer. Il faut vérifier le câblage, la bibliothèque RC522 et les modèles Proteus.',
      },
      {
        title: 'Faisabilité économique',
        status: 'À chiffrer',
        text: 'Le coût dépend des composants réellement achetés. Aucun prix n’est inventé ici : le budget reste à compléter avec l’enseignant.',
      },
      {
        title: 'Faisabilité pédagogique',
        status: 'Favorable',
        text: 'Le projet mobilise l’analyse fonctionnelle, l’électronique et la programmation, avec un niveau adapté à la 1STE. Le planning et la répartition du travail restent à valider.',
      },
    ],
    conclusionTitle: 'Conclusion de l’étude de faisabilité',
    conclusionText:
      'Le projet est faisable sous forme de prototype pédagogique. La faisabilité définitive dépend de la disponibilité des composants, de la validation du câblage et de la réalisation de la simulation ISIS Proteus.',
    note:
      'Une étude de faisabilité ne prouve pas que le prototype fonctionne déjà. Elle vérifie que le projet est réalisable avec les moyens prévus.',
  },
  internal: {
    title: 'Analyse fonctionnelle interne',
    lead: 'Décomposer les fonctions de service en fonctions techniques et en solutions.',
    methodTitle: 'Passer du service à la technique',
    methodText:
      'L’analyse fonctionnelle interne décompose les fonctions de service en fonctions techniques, puis associe à chacune une solution. Elle répond à la question : « comment le système réalise-t-il ce qu’il doit faire ? »',
    functionsTitle: 'Fonctions techniques et solutions envisagées',
    functionsLead:
      'Le tableau met en relation chaque fonction technique avec une solution possible. Les composants ne sont pas encore déclarés assemblés.',
    columns: {
      ref: 'Réf.',
      function: 'Fonction technique',
      role: 'Rôle',
      solution: 'Solution envisagée',
      element: 'Élément',
    },
    functions: [
      {
        ref: 'FT1',
        title: 'Acquérir l’identifiant',
        role: 'Lire la carte présentée',
        solution: 'Lecteur RFID RC522 + badge',
        element: 'RC522, badge',
      },
      {
        ref: 'FT2',
        title: 'Traiter l’information',
        role: 'Exécuter le programme',
        solution: 'Microcontrôleur Arduino UNO',
        element: 'Arduino UNO',
      },
      {
        ref: 'FT3',
        title: 'Comparer à la liste',
        role: 'Décider si l’identifiant est autorisé',
        solution: 'Programme de comparaison',
        element: 'Code Arduino',
      },
      {
        ref: 'FT4',
        title: 'Commander l’ouverture',
        role: 'Actionner le point d’accès',
        solution: 'Servomoteur',
        element: 'Servomoteur',
      },
      {
        ref: 'FT5',
        title: 'Signaler visuellement',
        role: 'Afficher la décision',
        solution: 'LED verte et LED rouge',
        element: 'LED',
      },
      {
        ref: 'FT6',
        title: 'Signaler acoustiquement',
        role: 'Attirer l’attention',
        solution: 'Buzzer',
        element: 'Buzzer',
      },
      {
        ref: 'FT7',
        title: 'Alimenter le système',
        role: 'Fournir l’énergie',
        solution: 'Alimentation électrique',
        element: 'Alimentation',
      },
      {
        ref: 'FT8',
        title: 'Relier les composants',
        role: 'Transmettre les signaux',
        solution: 'Câblage et liaison SPI',
        element: 'Fils, broches',
      },
    ],
    stepsTitle: 'Les cinq étapes de l’analyse interne',
    steps: [
      {
        number: '1',
        title: 'Chercher les fonctions techniques',
        text: 'Transformer chaque fonction de service en fonctions techniques réalisables.',
      },
      {
        number: '2',
        title: 'Chercher les solutions technologiques',
        text: 'Associer à chaque fonction un composant ou un ensemble de composants.',
      },
      {
        number: '3',
        title: 'Construire le diagramme FAST',
        text: 'Relier la fonction principale, les fonctions techniques et les solutions.',
      },
      {
        number: '4',
        title: 'Construire le diagramme SADT',
        text: 'Représenter les entrées, contrôles, sorties et moyens du système.',
      },
      {
        number: '5',
        title: 'Décrire la chaîne fonctionnelle',
        text: 'Suivre l’information et l’énergie de l’acquisition jusqu’à l’action.',
      },
    ],
    note:
      'Une fonction technique décrit une action interne ; un composant est un moyen de la réaliser. Le FAST et le SADT ne sont pas de simples listes de composants.',
  },
  fast: {
    title: 'Diagramme FAST',
    lead: 'Relier la fonction principale aux fonctions techniques et aux solutions, avec la logique « Pourquoi ? » et « Comment ? ».',
    why: 'Pourquoi ?',
    how: 'Comment ?',
    mainLabel: 'Fonction principale',
    mainFunction: 'Contrôler l’accès à un espace réservé',
    functionsLabel: 'Fonctions techniques',
    solutionsLabel: 'Solutions techniques',
    functions: [
      {
        ref: 'FT1',
        label: 'Identifier la carte',
        solution: 'Lecteur RC522 + badge RFID',
      },
      {
        ref: 'FT2',
        label: 'Décider l’accès',
        solution: 'Arduino UNO + programme',
      },
      {
        ref: 'FT3',
        label: 'Signaler la décision',
        solution: 'LED verte / rouge + buzzer',
      },
      {
        ref: 'FT4',
        label: 'Alimenter le système',
        solution: 'Alimentation 5 V',
      },
      {
        ref: 'FT5',
        label: 'Transmettre les données',
        solution: 'Câblage + liaison SPI',
      },
    ],
    readingTitle: 'Lecture du diagramme',
    reading: [
      'Lecture « Pourquoi ? » : chaque fonction technique est justifiée par la fonction principale, située à sa gauche.',
      'Lecture « Comment ? » : la fonction principale est réalisée par les fonctions techniques, elles-mêmes réalisées par des solutions.',
      'Les solutions ne sont pas des fonctions : ce sont les moyens techniques choisis pour réaliser les fonctions.',
    ],
    note:
      'Le diagramme est construit en SVG. Il reste lisible dans les deux langues ; sur petit écran, il peut être fait défiler horizontalement.',
  },
  sadt: {
    title: 'Diagramme SADT',
    lead: 'Représenter la fonction globale A-0 avec ses entrées, contrôles, sorties et moyens.',
    functionLabel: 'Contrôler l’accès à un espace réservé',
    inputsLabel: 'Entrées',
    controlsLabel: 'Contrôles',
    outputsLabel: 'Sorties',
    mechanismsLabel: 'Moyens / mécanismes',
    inputs: ['Badge RFID présenté', 'Présence de l’utilisateur'],
    controls: [
      'Liste des identifiants autorisés',
      'Programme de décision',
      'Cahier des charges',
    ],
    outputs: [
      'Décision d’accès',
      'Signal lumineux et sonore',
      'Commande du servomoteur',
    ],
    mechanisms: [
      'Arduino UNO',
      'Lecteur RC522',
      'Alimentation 5 V',
      'Servomoteur, LED, buzzer',
    ],
    distinctionTitle: 'Contrôles ou moyens ?',
    distinctionText:
      'Un contrôle est une règle ou une information qui guide la fonction : la liste des cartes autorisées, le programme, le cahier des charges. Un moyen est une ressource qui exécute la fonction : l’Arduino, le lecteur, l’alimentation, les actionneurs.',
    note:
      'Convention SADT conservée dans les deux langues : entrées à gauche, contrôles en haut, sorties à droite, moyens en bas. Les libellés sont traduits.',
  },
  chain: {
    title: 'Chaîne fonctionnelle',
    lead: 'Suivre l’information et l’énergie depuis l’acquisition de la carte jusqu’à l’action.',
    infoTitle: 'Chaîne d’information',
    energyTitle: 'Chaîne d’énergie',
    acquire: {
      title: 'Acquérir',
      role: 'Lire le badge',
      detail: 'Le lecteur RC522 détecte la carte et lit son UID.',
    },
    process: {
      title: 'Traiter',
      role: 'Comparer et décider',
      detail: 'L’Arduino compare l’UID à la liste programmée.',
    },
    command: {
      title: 'Commander',
      role: 'Envoyer les ordres',
      detail: 'Les sorties reçoivent les signaux de décision.',
    },
    act: {
      title: 'Agir',
      role: 'Signaler et ouvrir',
      detail: 'LED, buzzer et servomoteur réalisent l’action.',
    },
    power: {
      title: 'Alimenter',
      role: 'Fournir l’énergie',
      detail: 'L’alimentation fournit les tensions nécessaires.',
    },
    distribute: {
      title: 'Distribuer',
      role: 'Répartir l’énergie',
      detail: 'La carte Arduino distribue l’énergie aux sorties compatibles.',
    },
    convert: {
      title: 'Convertir',
      role: 'Transformer l’énergie',
      detail: 'Le servomoteur convertit l’énergie électrique en mouvement.',
    },
    actionTitle: 'Point de convergence',
    actionText:
      'Le servomoteur reçoit à la fois une commande (information) et de l’énergie. Les LED et le buzzer reçoivent une commande électrique pour signaler la décision.',
    explanationTitle: 'Rôle des blocs',
    explanation: [
      {
        title: 'Acquisition',
        text: 'Le lecteur transforme la présence d’une carte en un identifiant numérique.',
      },
      {
        title: 'Traitement',
        text: 'Le programme applique la règle de décision et prépare les commandes.',
      },
      {
        title: 'Commande',
        text: 'Les signaux de sortie sont envoyés vers la signalisation et le servomoteur.',
      },
      {
        title: 'Action',
        text: 'L’utilisateur voit la LED, entend le buzzer et, si autorisé, observe l’ouverture simulée.',
      },
    ],
    note:
      'La chaîne est adaptée au prototype RFID retenu. Elle ne décrit pas un système industriel complet.',
  },
  components: {
    title: 'Composants et solutions technologiques',
    lead: 'Les composants envisagés, leur rôle et leur place dans le système.',
    introTitle: 'Une liste de composants envisagés',
    introText:
      'Les composants ci-dessous constituent la base technique du prototype. Ils sont présentés avec leur rôle et leur place dans le système ; leur assemblage reste à réaliser et à vérifier.',
    moreTitle: 'Signalisation, alimentation et option',
    roleLabel: 'Rôle',
    descriptionLabel: 'Description',
    placeLabel: 'Place dans le système',
    optionalLabel: 'Optionnel',
    items: {
      arduino: {
        name: 'Arduino UNO',
        role: 'Unité de traitement du système.',
        description:
          'Carte à microcontrôleur qui exécute le programme : lecture de l’identifiant, comparaison avec la liste, commande des sorties.',
        place: 'Cerveau du système, relié au lecteur RFID et aux actionneurs.',
      },
      rc522: {
        name: 'Lecteur RFID RC522',
        role: 'Lire l’identifiant des badges.',
        description:
          'Module lecteur RFID fonctionnant à 13,56 MHz (ISO/IEC 14443 A), relié à l’Arduino par une liaison SPI.',
        place: 'À l’entrée, près de la zone où l’utilisateur présente sa carte.',
      },
      card: {
        name: 'Carte ou badge RFID',
        role: 'Porter l’identifiant utilisé pour la décision.',
        description:
          'Badge compatible avec le lecteur. Son UID est lu puis comparé à la liste programmée.',
        place: 'Présenté par l’utilisateur devant le lecteur.',
      },
      servo: {
        name: 'Servomoteur',
        role: 'Commander l’ouverture de l’accès, si cette solution est retenue.',
        description:
          'Actionneur qui tourne d’un angle défini pour simuler l’ouverture d’une porte ou d’un verrou.',
        place: 'Sur la maquette, en sortie de la commande.',
      },
      ledGreen: {
        name: 'LED verte',
        role: 'Signaler un accès autorisé.',
        description:
          'Diode électroluminescente qui s’allume lorsque la décision est positive.',
        place: 'Sur le panneau de signalisation.',
      },
      ledRed: {
        name: 'LED rouge',
        role: 'Signaler un accès refusé.',
        description:
          'Diode électroluminescente qui s’allume lorsque la décision est négative.',
        place: 'Sur le panneau de signalisation.',
      },
      buzzer: {
        name: 'Buzzer',
        role: 'Ajouter un signal sonore à la décision.',
        description:
          'Composant sonore qui émet un bip court ou long selon le résultat.',
        place: 'Sur le panneau de signalisation, à proximité de l’utilisateur.',
      },
      power: {
        name: 'Alimentation électrique',
        role: 'Fournir l’énergie nécessaire au système.',
        description:
          'Source adaptée aux tensions requises : 5 V pour l’Arduino et 3,3 V pour le RC522, selon le module utilisé.',
        place:
          'Alimente l’ensemble du montage ; la distribution exacte reste à vérifier.',
      },
      lcd: {
        name: 'Écran LCD (optionnel)',
        role: 'Afficher des messages ou l’état de l’accès.',
        description:
          'Écran alphanumérique optionnel, non nécessaire au fonctionnement de base.',
        place:
          'Ajout possible sur le panneau, si le temps et les composants le permettent.',
      },
    },
    optionalTitle: 'Composant optionnel : l’écran LCD',
    optionalText:
      'Un écran LCD alphanumérique peut afficher des messages ou l’état de l’accès. Il n’est pas nécessaire au fonctionnement de base et ne doit pas être présenté comme obligatoire.',
    note:
      'Aucune photographie n’est générée ni remplacée par une illustration : les emplacements attendent les images réelles dans public/IMG.',
    statusNote:
      'Statut du montage : à assembler et à tester. Le site ne prétend pas que le prototype est déjà fonctionnel.',
  },
  operation: {
    title: 'Principe de fonctionnement',
    lead: 'La séquence de décision, de la carte présentée jusqu’au signal et à l’ouverture.',
    steps: [
      {
        number: '1',
        title: 'Présenter la carte',
        text: 'L’utilisateur approche son badge du lecteur RC522.',
      },
      {
        number: '2',
        title: 'Lire l’identifiant',
        text: 'Le lecteur détecte la carte et lit son UID.',
      },
      {
        number: '3',
        title: 'Transmettre au microcontrôleur',
        text: 'L’identifiant est envoyé à l’Arduino par la liaison SPI.',
      },
      {
        number: '4',
        title: 'Vérifier l’autorisation',
        text: 'Le programme compare l’UID à la liste des identifiants autorisés.',
      },
      {
        number: '5',
        title: 'Décider',
        text: 'Si l’identifiant est reconnu, l’accès est autorisé ; sinon, il est refusé.',
      },
      {
        number: '6',
        title: 'Signaler la décision',
        text: 'La LED verte ou rouge s’allume ; le buzzer émet un bip adapté.',
      },
      {
        number: '7',
        title: 'Commander le servomoteur',
        text: 'En cas d’accès autorisé, le servomoteur peut ouvrir l’accès pendant une durée définie.',
      },
    ],
    decisionTitle: 'Deux issues possibles',
    authorizedTitle: 'Accès autorisé',
    authorizedText:
      'L’UID est présent dans la liste. Le système signale l’autorisation et peut commander l’ouverture.',
    deniedTitle: 'Accès refusé',
    deniedText:
      'L’UID est absent de la liste. Le système signale le refus et laisse l’accès fermé.',
    identityTitle: 'Une précision importante',
    identityText:
      'Le système ne reconnaît pas l’identité réelle d’une personne. Il vérifie un identifiant de carte selon les règles programmées. Une carte perdue ou prêtée peut donc être utilisée par quelqu’un d’autre.',
    demo: {
      title: 'Démonstration interactive du système',
      lead:
        'Sélectionnez une carte de démonstration, puis lancez la simulation pour observer la vérification, la signalisation et l’état du servomoteur.',
      cardsTitle: 'Cartes de démonstration',
      cards: {
        authorized: 'Carte autorisée (démo)',
        denied: 'Carte non autorisée (démo)',
      },
      uidLabel: 'UID de démonstration',
      uidFictitious: 'UID fictif',
      readyHint: 'Carte sélectionnée. Lancez la démonstration.',
      present: 'Présenter la carte',
      reading: 'Lecture de l’identifiant…',
      idle: 'Sélectionnez une carte puis lancez la démonstration.',
      resultTitle: 'Résultat de la vérification',
      comparison: 'Comparaison avec la liste programmée',
      match: 'Identifiant trouvé dans la liste',
      noMatch: 'Identifiant absent de la liste',
      authorized: 'Accès autorisé',
      denied: 'Accès refusé',
      signalLabel: 'Signal',
      signalAuthorized: 'LED verte allumée + bip court',
      signalDenied: 'LED rouge allumée + bip long',
      servoLabel: 'Servomoteur',
      servoOpen: 'Ouvert — 90° (simulation)',
      servoClosed: 'Fermé — 0° (simulation)',
      greenLed: 'LED verte',
      redLed: 'LED rouge',
      buzzer: 'Buzzer',
      reset: 'Réinitialiser',
      disclaimer:
        'Simulation visuelle pédagogique : aucune connexion réelle à l’Arduino, au lecteur RC522 ou au servomoteur.',
      phaseIdle: 'En attente d’une carte',
      phaseReading: 'Lecture en cours',
      phaseDone: 'Décision rendue',
      selectHint: 'Choisissez d’abord une carte de démonstration.',
    },
  },
  simulation: {
    title: 'Simulation et programmation',
    lead: 'Préparer et vérifier le circuit et le programme avant le montage.',
    statusLabel: 'État de la simulation',
    statusValue: 'À réaliser',
    proteusTitle: 'Simulation ISIS Proteus',
    proteusText:
      'La simulation doit permettre de vérifier le circuit avant le montage. Elle est prévue avec ISIS Proteus, conformément aux exigences du travail scolaire.',
    proteusNote:
      'Aucune capture ni fichier de simulation n’est fourni à ce stade. L’emplacement image11.png reste réservé jusqu’à la réalisation de la simulation.',
    circuitTitle: 'Présentation du circuit',
    circuitLead:
      'Le tableau décrit le brochage proposé. Les numéros de broches doivent être vérifiés sur le montage réel et dans la simulation.',
    connectionsColumns: {
      from: 'Connexion',
      to: 'Composant / fonction',
      note: 'Remarque',
    },
    connections: [
      {
        from: '3,3 V',
        to: 'RC522 — VCC',
        note: 'Vérifier la tension acceptée par le module.',
      },
      { from: 'GND', to: 'RC522 — GND', note: 'Masse commune.' },
      { from: 'D10', to: 'RC522 — SDA / SS', note: 'Sélection SPI.' },
      { from: 'D13', to: 'RC522 — SCK', note: 'Horloge SPI.' },
      {
        from: 'D11',
        to: 'RC522 — MOSI',
        note: 'Données Arduino → RC522.',
      },
      {
        from: 'D12',
        to: 'RC522 — MISO',
        note: 'Données RC522 → Arduino.',
      },
      { from: 'D9', to: 'RC522 — RST', note: 'Réinitialisation.' },
      { from: 'D6', to: 'Servomoteur — signal', note: 'Commande PWM.' },
      { from: 'D7', to: 'LED verte', note: 'Résistance à prévoir.' },
      { from: 'D8', to: 'LED rouge', note: 'Résistance à prévoir.' },
      { from: 'D5', to: 'Buzzer', note: 'Sortie numérique.' },
    ],
    codeTitle: 'Programme proposé',
    codeLead:
      'Le programme lit l’UID, le compare à une carte de référence, puis commande les sorties.',
    codeStatus:
      'Code proposé — non compilé ni validé dans le cadre de ce site.',
    codeNote:
      'Les commentaires sont traduits avec le site. Le code doit être testé dans l’IDE Arduino et adapté au brochage réel.',
    codeComments: {
      pins: 'Broches utilisées',
      card: 'Carte de référence pour la démonstration',
      objects: 'Objets du lecteur et du servomoteur',
      setup: 'Initialisation',
      init: 'Démarrage de SPI, du lecteur et du servomoteur',
      wait: 'Attente d’une nouvelle carte',
      compare: 'Comparaison de l’UID avec la carte autorisée',
      authorized: 'Accès autorisé',
      denied: 'Accès refusé',
      halt: 'Fin du cycle',
    },
    stepsTitle: 'Principales étapes du programme',
    steps: [
      {
        title: 'Initialiser',
        text: 'Démarrer la liaison série, le bus SPI, le lecteur RC522 et le servomoteur.',
      },
      {
        title: 'Attendre une carte',
        text: 'Vérifier qu’une nouvelle carte est présente et lire son numéro de série (UID).',
      },
      {
        title: 'Comparer',
        text: 'Comparer les octets de l’UID à ceux de la carte autorisée.',
      },
      {
        title: 'Décider et agir',
        text: 'Allumer la bonne LED, faire sonner le buzzer et commander le servomoteur.',
      },
      {
        title: 'Terminer le cycle',
        text: 'Arrêter la communication avec la carte et revenir à l’attente.',
      },
    ],
    resultTitle: 'Résultat attendu',
    resultLead:
      'Si le programme et le circuit sont corrects, on doit observer les comportements suivants.',
    resultAuthorizedTitle: 'Carte autorisée',
    resultAuthorizedText:
      'LED verte allumée, bip court, servomoteur à 90° pendant la durée d’ouverture, puis retour à 0°.',
    resultDeniedTitle: 'Carte non autorisée',
    resultDeniedText:
      'LED rouge allumée, bip long, servomoteur maintenu à 0° ; l’accès reste fermé.',
    note:
      'Ces résultats décrivent le comportement attendu. Ils ne constituent pas une preuve de fonctionnement tant que la simulation et le montage n’ont pas été réalisés.',
  },
  conclusion: {
    title: 'Conclusion',
    lead: 'Bilan du projet, limites du prototype et perspectives.',
    problemTitle: 'Le problème étudié',
    problemText:
      'Un espace réservé doit être ouvert aux personnes autorisées, sans dépendre uniquement d’une clé ou d’une surveillance humaine.',
    solutionTitle: 'La solution proposée',
    solutionText:
      'Un contrôle d’accès par badge RFID : le lecteur lit l’identifiant, l’Arduino le compare à une liste programmée, puis le système autorise ou refuse l’accès et le signale.',
    functionsTitle: 'Les fonctions principales',
    functions: [
      'Identifier la carte présentée.',
      'Décider si l’accès est autorisé.',
      'Signaler la décision.',
      'Commander l’ouverture si la solution est retenue.',
    ],
    skillsTitle: 'Les connaissances mobilisées',
    skills: [
      {
        title: 'Analyse fonctionnelle',
        text: 'Besoin, fonctions de service, CDC, FAST, SADT et chaîne fonctionnelle.',
      },
      {
        title: 'Électronique',
        text: 'Arduino UNO, lecteur RC522, servomoteur, LED, buzzer et alimentation.',
      },
      {
        title: 'Programmation',
        text: 'Lecture d’un UID, comparaison, sorties numériques et commande PWM.',
      },
      {
        title: 'Simulation',
        text: 'Préparation du circuit dans ISIS Proteus et vérification du comportement.',
      },
    ],
    limitsTitle: 'Les limites du prototype',
    limits: [
      'Le système vérifie un identifiant de carte, pas l’identité d’une personne.',
      'La liste des cartes est programmée : sa mise à jour n’est pas automatisée.',
      'Aucun chiffrement ni mécanisme anti-copie n’est étudié dans cette version.',
      'Le prototype n’enregistre pas d’historique des passages.',
      'Le montage, la simulation et le code restent à assembler et à vérifier.',
    ],
    improvementsTitle: 'Améliorations envisageables',
    improvementsLead: 'Ces pistes ne sont pas réalisées dans le prototype actuel.',
    improvements: [
      'Ajouter un écran LCD pour afficher l’état et le nom de la carte.',
      'Enregistrer les passages sur une carte SD ou dans une base de données.',
      'Ajouter un mode administrateur pour gérer les cartes autorisées.',
      'Utiliser des cartes avec authentification ou chiffrement.',
      'Commander plusieurs accès ou intégrer le système à un réseau.',
      'Prévoir une alimentation de secours.',
    ],
    finalTitle: 'Bilan',
    finalText:
      'Le projet montre comment une chaîne simple — acquérir, traiter, décider, agir — permet de construire un contrôle d’accès automatisé. Le prototype reste perfectible, mais il constitue une base pédagogique claire pour comprendre la RFID et la programmation embarquée.',
    note:
      'Les améliorations sont des perspectives, pas des fonctionnalités déjà réalisées.',
  },
  presentation: {
    deckLabel: 'Mode présentation — Système d’accès RFID',
    exit: 'Quitter la présentation',
    fullscreen: 'Plein écran',
    previousSlide: 'Diapositive précédente',
    nextSlide: 'Diapositive suivante',
    slidePosition: 'Diapositive {current} sur {total}',
    slide: 'Diapositive',
    progressLabel: 'Progression du diaporama',
    end: 'Fin de la présentation',
    keyboardHint: 'Flèches · Espace · Home · End · Échap',
  },
  team: {
    title: 'Membres du groupe',
    lead: 'Projet réalisé dans le cadre de la matière PE — Projet Encadré, en 1STE.',
    projectLabel: 'Projet',
    subjectLabel: 'Matière',
    levelLabel: 'Niveau',
    memberLabel: 'Membre du groupe',
    thanks: 'Merci de votre attention.',
    questions: 'Questions ?',
    backHome: 'Revenir à l’accueil',
    note:
      'Aucun portrait fictif n’est utilisé. Les membres sont représentés par leur nom et un numéro.',
  },
};

export type Dictionary = typeof fr;
