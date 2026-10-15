// Données du catalogue de formations SNTECH GUARD (générées depuis le catalogue complet cybersécurité).

export interface Course {
  id: string;
  vendor: string;
  domain: string;
  title: string;
  level: string;
  target: string;
  cert: string;
  objective: string;
  benefit: string;
}

export interface PackInfo {
  id: string;
  head: string;
  tag: string;
  count: number;
  brands: string[];
}

export interface PackOption {
  id: string;
  ref: string;
  pack: string;
  vendor: string;
  title: string;
  duration: string;
  hook: string;
  target: string;
  cert: string;
  prereq: string;
  validity: string;
}

export const COURSES: Course[] = [
  {
    "id": "c01",
    "vendor": "Cisco",
    "domain": "Réseaux & cyberdéfense",
    "title": "Sécurisation des infrastructures réseau avec Cisco",
    "level": "Fondamental → intermédiaire",
    "target": "Administrateurs réseau, ingénieurs infrastructure, équipes IT",
    "cert": "Parcours Cisco Cybersecurity (CCST / CCNA / CCNP selon prérequis)",
    "objective": "Sécuriser les architectures réseau, les accès et les communications de l’organisation.",
    "benefit": "Réduction de la surface d’attaque et meilleure maîtrise des contrôles réseau."
  },
  {
    "id": "c02",
    "vendor": "Cisco",
    "domain": "Réseaux & cyberdéfense",
    "title": "Opérations de cybersécurité et défense des réseaux avec Cisco",
    "level": "Intermédiaire",
    "target": "SOC, analystes, réseau et sécurité opérationnelle",
    "cert": "Parcours Cisco Cybersecurity",
    "objective": "Structurer la surveillance, l’analyse des événements et les processus de réponse.",
    "benefit": "Amélioration de la visibilité et de la réactivité des équipes."
  },
  {
    "id": "c03",
    "vendor": "Cisco",
    "domain": "Réseaux & cyberdéfense",
    "title": "Ingénierie avancée de la cybersécurité avec Cisco",
    "level": "Avancé",
    "target": "Ingénieurs sécurité, architectes, responsables infrastructure",
    "cert": "Parcours avancé Cisco Cybersecurity",
    "objective": "Développer une vision d’architecture et de défense pour les environnements réseau complexes.",
    "benefit": "Renforcement de la résilience des infrastructures."
  },
  {
    "id": "c04",
    "vendor": "Fortinet",
    "domain": "Sécurité réseau, SASE & opérations",
    "title": "Administration et sécurisation des infrastructures avec FortiGate",
    "level": "Fondamental → intermédiaire",
    "target": "Administrateurs sécurité, réseau et infrastructure",
    "cert": "Parcours Fortinet associé au niveau et à la spécialité",
    "objective": "Administrer et renforcer les contrôles de sécurité des environnements FortiGate.",
    "benefit": "Protection renforcée des flux et des accès réseau."
  },
  {
    "id": "c05",
    "vendor": "Fortinet",
    "domain": "Sécurité réseau, SASE & opérations",
    "title": "Protection avancée des réseaux contre les cybermenaces",
    "level": "Intermédiaire → avancé",
    "target": "Ingénieurs sécurité, architectes réseau",
    "cert": "Parcours Fortinet Secure Networking",
    "objective": "Approfondir la protection des réseaux et la maîtrise des menaces évoluées.",
    "benefit": "Défense périmétrique plus robuste."
  },
  {
    "id": "c06",
    "vendor": "Fortinet",
    "domain": "Sécurité réseau, SASE & opérations",
    "title": "Sécurisation des accès et architectures SASE avec Fortinet",
    "level": "Avancé",
    "target": "Architectes, sécurité réseau, responsables transformation",
    "cert": "Parcours Fortinet SASE",
    "objective": "Concevoir des accès sécurisés pour les utilisateurs, les sites et les ressources distribuées.",
    "benefit": "Accès cohérents et contrôlés dans les environnements hybrides."
  },
  {
    "id": "c07",
    "vendor": "Fortinet",
    "domain": "Sécurité réseau, SASE & opérations",
    "title": "Supervision et opérations de sécurité avec Fortinet",
    "level": "Intermédiaire → avancé",
    "target": "SOC, analystes sécurité, responsables sécurité",
    "cert": "Parcours Fortinet Security Operations",
    "objective": "Améliorer la supervision, l’analyse des alertes et la réponse aux incidents.",
    "benefit": "Réduction du délai de détection et de réponse."
  },
  {
    "id": "c08",
    "vendor": "Fortinet",
    "domain": "Sécurité réseau, SASE & opérations",
    "title": "Sécurisation des environnements Cloud avec Fortinet",
    "level": "Intermédiaire → avancé",
    "target": "Cloud engineers, architectes, sécurité",
    "cert": "Parcours Fortinet Cloud Security",
    "objective": "Appliquer des contrôles de sécurité adaptés aux environnements cloud.",
    "benefit": "Meilleure visibilité et réduction des risques de configuration."
  },
  {
    "id": "c09",
    "vendor": "Palo Alto Networks",
    "domain": "Sécurité avancée & cyberdéfense",
    "title": "Administration des pare-feu Next-Generation Palo Alto",
    "level": "Fondamental → intermédiaire",
    "target": "Administrateurs sécurité, réseau et infrastructure",
    "cert": "Préparation aux certifications Palo Alto Networks selon parcours retenu",
    "objective": "Déployer et administrer des politiques de sécurité adaptées à l’entreprise.",
    "benefit": "Contrôle plus fin des flux et des applications."
  },
  {
    "id": "c10",
    "vendor": "Palo Alto Networks",
    "domain": "Sécurité avancée & cyberdéfense",
    "title": "Détection et réponse aux menaces avec Cortex",
    "level": "Intermédiaire → avancé",
    "target": "SOC, analystes, équipes cyberdéfense",
    "cert": "Parcours Palo Alto Cortex",
    "objective": "Renforcer la détection, l’investigation et la réponse aux incidents.",
    "benefit": "Investigations plus rapides et réponse mieux coordonnée."
  },
  {
    "id": "c11",
    "vendor": "Palo Alto Networks",
    "domain": "Sécurité avancée & cyberdéfense",
    "title": "Orchestration et automatisation de la réponse aux incidents",
    "level": "Avancé",
    "target": "SOC, CSIRT, ingénieurs sécurité",
    "cert": "Parcours Cortex et automatisation",
    "objective": "Structurer les processus et automatiser les tâches répétitives de traitement des incidents.",
    "benefit": "Réponse plus rapide et plus homogène."
  },
  {
    "id": "c12",
    "vendor": "Palo Alto Networks",
    "domain": "Sécurité avancée & cyberdéfense",
    "title": "Sécurisation des environnements Cloud avec Prisma Cloud",
    "level": "Avancé",
    "target": "Cloud security, DevSecOps, architectes",
    "cert": "Parcours Cloud Security Palo Alto",
    "objective": "Intégrer les contrôles de sécurité dans les environnements cloud et workloads modernes.",
    "benefit": "Réduction des erreurs de configuration et meilleure visibilité cloud."
  },
  {
    "id": "c13",
    "vendor": "Palo Alto Networks",
    "domain": "Sécurité avancée & cyberdéfense",
    "title": "Sécurisation des accès distants et architectures SASE",
    "level": "Avancé",
    "target": "Architectes sécurité, réseau et transformation",
    "cert": "Parcours Palo Alto SASE",
    "objective": "Définir des accès adaptés aux utilisateurs, appareils et ressources distribuées.",
    "benefit": "Réduction des risques liés aux accès distants."
  },
  {
    "id": "c14",
    "vendor": "Microsoft",
    "domain": "Windows Server, identité, Cloud & IA",
    "title": "Sécurisation des environnements Windows Server",
    "level": "Fondamental → intermédiaire",
    "target": "Administrateurs systèmes, infrastructure et sécurité",
    "cert": "Parcours Microsoft Windows Server",
    "objective": "Renforcer la sécurité des serveurs, des rôles, des accès et des configurations sensibles.",
    "benefit": "Réduction des risques liés aux systèmes serveurs."
  },
  {
    "id": "c15",
    "vendor": "Microsoft",
    "domain": "Windows Server, identité, Cloud & IA",
    "title": "Administration sécurisée des environnements Windows Server hybrides",
    "level": "Intermédiaire → avancé",
    "target": "Administrateurs systèmes, cloud et infrastructure",
    "cert": "Parcours Microsoft Windows Server / hybride",
    "objective": "Sécuriser les architectures combinant ressources locales et services cloud.",
    "benefit": "Meilleure maîtrise des identités, dépendances et contrôles hybrides."
  },
  {
    "id": "c16",
    "vendor": "Microsoft",
    "domain": "Windows Server, identité, Cloud & IA",
    "title": "Protection des identités et des environnements Microsoft",
    "level": "Intermédiaire",
    "target": "Administrateurs, IAM, sécurité, responsables IT",
    "cert": "Parcours Microsoft Security / Identity",
    "objective": "Renforcer la protection des identités, des accès et des ressources Microsoft.",
    "benefit": "Réduction du risque de compromission des comptes et accès privilégiés."
  },
  {
    "id": "c17",
    "vendor": "Microsoft",
    "domain": "Windows Server, identité, Cloud & IA",
    "title": "Sécurité Cloud avec Microsoft Azure",
    "level": "Intermédiaire → avancé",
    "target": "Cloud engineers, architectes, sécurité",
    "cert": "Parcours Microsoft Azure Security",
    "objective": "Déployer des contrôles de sécurité adaptés aux architectures Azure et hybrides.",
    "benefit": "Cloud mieux gouverné et contrôlé."
  },
  {
    "id": "c18",
    "vendor": "Microsoft",
    "domain": "Windows Server, identité, Cloud & IA",
    "title": "Détection et réponse aux menaces avec Microsoft Defender",
    "level": "Intermédiaire → avancé",
    "target": "SOC, analystes, responsables sécurité",
    "cert": "Parcours Microsoft Security / Defender",
    "objective": "Développer les capacités de détection, d’investigation et de réponse.",
    "benefit": "Amélioration de la visibilité et du délai de réaction."
  },
  {
    "id": "c19",
    "vendor": "Microsoft",
    "domain": "Windows Server, identité, Cloud & IA",
    "title": "Sécurité, conformité et identité dans l’écosystème Microsoft",
    "level": "Fondamental → intermédiaire",
    "target": "Professionnels IT, conformité, responsables sécurité",
    "cert": "Parcours de fondamentaux Microsoft Security, Compliance & Identity",
    "objective": "Comprendre les notions essentielles de sécurité, de conformité et d’identité.",
    "benefit": "Meilleure coordination entre IT, sécurité et conformité."
  },
  {
    "id": "c20",
    "vendor": "Microsoft",
    "domain": "Windows Server, identité, Cloud & IA",
    "title": "Sécurité des environnements et usages de l’intelligence artificielle",
    "level": "Sensibilisation → intermédiaire",
    "target": "Dirigeants, équipes IT, sécurité, data/IA",
    "cert": "Parcours de montée en compétence en sécurité de l’IA",
    "objective": "Identifier les risques liés aux données, aux accès et aux usages de l’IA, puis appliquer des principes de gouvernance.",
    "benefit": "Adoption de l’IA avec une meilleure maîtrise des risques."
  },
  {
    "id": "c21",
    "vendor": "F5",
    "domain": "Sécurité applicative, WAF & accès",
    "title": "Administration sécurisée des infrastructures F5 BIG-IP",
    "level": "Fondamental → intermédiaire",
    "target": "Administrateurs réseau, systèmes et sécurité",
    "cert": "Parcours F5 associé à la technologie",
    "objective": "Administrer les fonctions F5 dans une logique de disponibilité et de sécurité.",
    "benefit": "Protection et disponibilité renforcées des applications critiques."
  },
  {
    "id": "c22",
    "vendor": "F5",
    "domain": "Sécurité applicative, WAF & accès",
    "title": "Protection des applications Web avec F5 Advanced WAF",
    "level": "Intermédiaire → avancé",
    "target": "AppSec, sécurité, infrastructure",
    "cert": "Parcours F5 Application Security / WAF",
    "objective": "Renforcer la protection des applications web contre les attaques applicatives.",
    "benefit": "Réduction de l’exposition des applications critiques."
  },
  {
    "id": "c23",
    "vendor": "F5",
    "domain": "Sécurité applicative, WAF & accès",
    "title": "Sécurisation des accès aux applications",
    "level": "Intermédiaire → avancé",
    "target": "IAM, sécurité, architectes",
    "cert": "Parcours F5 Access / Application Security",
    "objective": "Contrôler les accès aux applications et renforcer les mécanismes de protection.",
    "benefit": "Accès mieux maîtrisés et réduction des risques d’exposition."
  },
  {
    "id": "c24",
    "vendor": "F5",
    "domain": "Sécurité applicative, WAF & accès",
    "title": "Protection des services applicatifs et du trafic critique",
    "level": "Avancé",
    "target": "Architectes applicatifs, sécurité et infrastructure",
    "cert": "Parcours F5 sécurité applicative",
    "objective": "Concevoir une protection cohérente du trafic et des services exposés.",
    "benefit": "Meilleure résilience des services numériques."
  },
  {
    "id": "c25",
    "vendor": "ISO/IEC 27001",
    "domain": "Gouvernance, risques & conformité",
    "title": "Piloter la mise en œuvre d’un SMSI — Lead Implementer",
    "level": "Intermédiaire → avancé",
    "target": "RSSI, DSI, consultants, responsables conformité",
    "cert": "ISO/IEC 27001 Lead Implementer (organisme certificateur à préciser)",
    "objective": "Concevoir, déployer et piloter un Système de Management de la Sécurité de l’Information.",
    "benefit": "Gouvernance sécurité structurée et démarche de conformité maîtrisée."
  },
  {
    "id": "c26",
    "vendor": "ISO/IEC 27001",
    "domain": "Gouvernance, risques & conformité",
    "title": "Auditer et évaluer un SMSI — Lead Auditor",
    "level": "Intermédiaire → avancé",
    "target": "Auditeurs, RSSI, conformité, consultants",
    "cert": "ISO/IEC 27001 Lead Auditor (organisme certificateur à préciser)",
    "objective": "Planifier, conduire et restituer des audits de SMSI.",
    "benefit": "Meilleure capacité à évaluer les écarts et suivre les améliorations."
  },
  {
    "id": "c27",
    "vendor": "ISO/IEC 27005",
    "domain": "Gouvernance, risques & conformité",
    "title": "Management des risques liés à la sécurité de l’information",
    "level": "Intermédiaire",
    "target": "RSSI, risk managers, DSI, conformité",
    "cert": "Parcours ISO/IEC 27005",
    "objective": "Identifier, analyser, traiter et suivre les risques de sécurité de l’information.",
    "benefit": "Décisions mieux priorisées selon les risques."
  },
  {
    "id": "c28",
    "vendor": "ISO/IEC 27001",
    "domain": "Gouvernance, risques & conformité",
    "title": "Gouvernance et pilotage de la cybersécurité",
    "level": "Intermédiaire → avancé",
    "target": "DSI, RSSI, managers, responsables conformité",
    "cert": "Parcours gouvernance sécurité / SMSI",
    "objective": "Aligner les politiques, les responsabilités et les indicateurs de sécurité sur les objectifs de l’organisation.",
    "benefit": "Meilleur pilotage, visibilité et responsabilité."
  },
  {
    "id": "c29",
    "vendor": "VMware",
    "domain": "Virtualisation & sécurité des infrastructures",
    "title": "Sécurisation des infrastructures virtualisées VMware",
    "level": "Intermédiaire",
    "target": "Administrateurs virtualisation, infrastructure et sécurité",
    "cert": "Parcours VMware orienté sécurité des infrastructures",
    "objective": "Appliquer les principes de sécurité aux environnements virtualisés et à leur administration.",
    "benefit": "Réduction des risques liés à la virtualisation."
  },
  {
    "id": "c30",
    "vendor": "VMware",
    "domain": "Virtualisation & sécurité des infrastructures",
    "title": "Sécurité réseau et micro-segmentation avec VMware NSX",
    "level": "Avancé",
    "target": "Architectes réseau, sécurité, infrastructure",
    "cert": "Parcours VMware NSX sécurité",
    "objective": "Renforcer l’isolation, la segmentation et la maîtrise des communications entre workloads.",
    "benefit": "Limitation des mouvements latéraux et meilleur cloisonnement."
  },
  {
    "id": "c31",
    "vendor": "Cyber Resilience",
    "domain": "Résilience, continuité & reprise",
    "title": "Stratégies de cyber-résilience des systèmes d’information",
    "level": "Intermédiaire → avancé",
    "target": "DSI, RSSI, responsables continuité et infrastructure",
    "cert": "Parcours métier Cyber Resilience",
    "objective": "Construire une capacité à résister, répondre, restaurer et apprendre après un incident.",
    "benefit": "Réduction de l’impact opérationnel et meilleure reprise."
  },
  {
    "id": "c32",
    "vendor": "Cyber Resilience",
    "domain": "Résilience, continuité & reprise",
    "title": "Protection et restauration des données critiques",
    "level": "Intermédiaire",
    "target": "Infrastructure, sauvegarde, sécurité, IT",
    "cert": "Parcours Cyber Resilience / Data Protection",
    "objective": "Structurer la protection, la sauvegarde, la restauration et la vérification des données critiques.",
    "benefit": "Meilleure capacité de récupération."
  },
  {
    "id": "c33",
    "vendor": "Cyber Resilience",
    "domain": "Résilience, continuité & reprise",
    "title": "Continuité d’activité et reprise après incident cyber",
    "level": "Intermédiaire → avancé",
    "target": "Direction, DSI, risk, continuité et sécurité",
    "cert": "Parcours métier Cyber Resilience",
    "objective": "Préparer l’organisation à maintenir ou rétablir ses activités essentielles après un incident majeur.",
    "benefit": "Réduction des interruptions et meilleure préparation."
  },
  {
    "id": "c34",
    "vendor": "Cyber Resilience",
    "domain": "Résilience, continuité & reprise",
    "title": "Gestion de crise et réponse aux incidents majeurs",
    "level": "Avancé",
    "target": "Comités de crise, DSI, RSSI, dirigeants",
    "cert": "Parcours métier Cyber Crisis Management",
    "objective": "Coordonner les rôles, les décisions et les communications lors d’incidents majeurs.",
    "benefit": "Décisions plus rapides et coordination améliorée."
  },
  {
    "id": "c35",
    "vendor": "Cyber Resilience",
    "domain": "Résilience, continuité & reprise",
    "title": "Architecture de sauvegarde résiliente",
    "level": "Intermédiaire → avancé",
    "target": "Infrastructure, sauvegarde, sécurité",
    "cert": "Parcours de résilience des données",
    "objective": "Concevoir une stratégie de sauvegarde alignée sur les exigences de restauration et de continuité.",
    "benefit": "Réduction du risque de perte durable des données."
  }
];

export const PACKS: PackInfo[] = [
  {
    "id": "SUTURA",
    "head": "Des infrastructures solides, des équipes opérationnelles",
    "tag": "Un réseau qui tombe, c’est une entreprise à l’arrêt. Formez ceux qui le font tourner.",
    "count": 2,
    "brands": [
      "Cisco",
      "Microsoft"
    ]
  },
  {
    "id": "TERANGA",
    "head": "Une longueur d’avance sur les attaquants",
    "tag": "Pour bien défendre, il faut savoir comment on attaque.",
    "count": 3,
    "brands": [
      "Cisco",
      "EC-Council",
      "Microsoft"
    ]
  },
  {
    "id": "FANGA",
    "head": "Des services toujours disponibles, toujours protégés",
    "tag": "Chaque minute d’indisponibilité coûte. Maîtrisez vos pare-feu et vos applications critiques.",
    "count": 2,
    "brands": [
      "F5",
      "Fortinet"
    ]
  },
  {
    "id": "YOON",
    "head": "Transformez la conformité en avantage concurrentiel",
    "tag": "Une norme reconnue rassure vos clients, vos partenaires et vos régulateurs.",
    "count": 2,
    "brands": [
      "PECB · ISO/IEC 27001"
    ]
  },
  {
    "id": "PALO ALTO",
    "head": "La référence mondiale du pare-feu nouvelle génération",
    "tag": "Du premier pas à l’expertise, choisissez votre niveau.",
    "count": 3,
    "brands": [
      "Palo Alto Networks"
    ]
  },
  {
    "id": "XAM-XAM",
    "head": "Vos collaborateurs, votre première ligne de défense",
    "tag": "La plupart des attaques démarrent par un simple clic. Un employé formé arrête l’attaque avant qu’elle ne commence.",
    "count": 2,
    "brands": [
      "SNTECH GUARD"
    ]
  },
  {
    "id": "KILIFA",
    "head": "Dirigez en connaissance de cause",
    "tag": "La cybersécurité est une décision de direction, pas seulement un sujet technique.",
    "count": 3,
    "brands": [
      "SNTECH GUARD"
    ]
  }
];

export const OPTIONS: PackOption[] = [
  {
    "id": "SUTURA-01",
    "ref": "SUTURA-01",
    "pack": "SUTURA",
    "vendor": "Cisco",
    "title": "Cisco CCNA",
    "duration": "80 h · 10 jours",
    "hook": "Devenez autonome sur les réseaux d’entreprise : configuration, dépannage, sécurité de base.",
    "target": "Techniciens et administrateurs réseau",
    "cert": "Cisco Certified Network Associate (CCNA), examen 200-301",
    "prereq": "Aucun prérequis officiel. Utile : notions de réseau, binaire/décimal. Sans bases : ~16 h d’initiation conseillées (test de positionnement de 30 min).",
    "validity": "3 ans"
  },
  {
    "id": "SUTURA-02",
    "ref": "SUTURA-02",
    "pack": "SUTURA",
    "vendor": "Microsoft",
    "title": "Microsoft AZ-802 (Windows Server)",
    "duration": "56 h · 7 jours",
    "hook": "Prenez la main sur vos serveurs Windows, en local comme en hybride : AD DS, Hyper-V, stockage, sécurité.",
    "target": "Administrateurs systèmes",
    "cert": "Windows Server Administrator Associate, examen AZ-802 (remplace AZ-800 et AZ-801)",
    "prereq": "Aucune certification exigée ; expérience Windows Server et Active Directory attendue ; bases réseau (niveau CCNA conseillé).",
    "validity": "1 an, renouvellement gratuit en ligne"
  },
  {
    "id": "TERANGA-01",
    "ref": "TERANGA-01",
    "pack": "TERANGA",
    "vendor": "EC-Council",
    "title": "Certified Ethical Hacker (CEH v13)",
    "duration": "40 h · 5 jours",
    "hook": "Pratiquez les techniques des pirates dans un cadre légal et repérez vos failles avant eux.",
    "target": "Profils sécurité, administrateurs, auditeurs techniques",
    "cert": "CEH v13 (EC-Council), examen 312-50 : 125 QCM, 4 h",
    "prereq": "Formation officielle agréée ou 2 ans d’expérience en sécurité (dossier d’éligibilité EC-Council). Niveau Network+/CCNA conseillé.",
    "validity": "3 ans"
  },
  {
    "id": "TERANGA-02",
    "ref": "TERANGA-02",
    "pack": "TERANGA",
    "vendor": "Cisco",
    "title": "Cisco CCNP Security ou Enterprise",
    "duration": "80 h · 10 jours",
    "hook": "Passez au niveau expert sur des réseaux complexes. Vous choisissez votre voie : Security ou Enterprise.",
    "target": "Ingénieurs réseau confirmés",
    "cert": "CCNP Security (350-701 + spécialisation) ou CCNP Enterprise (350-401 + spécialisation)",
    "prereq": "Aucun prérequis formel ; niveau CCNA ou 1 à 3 ans d’expérience conseillé. Choisir la voie avant l’inscription.",
    "validity": "3 ans"
  },
  {
    "id": "TERANGA-03",
    "ref": "TERANGA-03",
    "pack": "TERANGA",
    "vendor": "Microsoft",
    "title": "Microsoft SC-500 (sécurité cloud et IA)",
    "duration": "32 h · 4 jours",
    "hook": "Sécurisez votre cloud et vos usages d’IA, là où se déplacent vos données.",
    "target": "Ingénieurs cloud et sécurité",
    "cert": "Cloud and AI Security Engineer Associate, examen SC-500 (remplace AZ-500)",
    "prereq": "Pas de certification obligatoire ; expérience Azure attendue (niveau AZ-900, SC-900, AZ-104) et bonne maîtrise de Microsoft Entra ID.",
    "validity": "1 an, renouvellement gratuit en ligne"
  },
  {
    "id": "FANGA-01",
    "ref": "FANGA-01",
    "pack": "FANGA",
    "vendor": "Fortinet",
    "title": "Fortinet NSE 4 – FortiOS 7.6",
    "duration": "32 h · 4 jours",
    "hook": "Déployez et administrez vos pare-feu FortiGate avec précision, laboratoires à chaque module.",
    "target": "Administrateurs réseau et sécurité",
    "cert": "Fortinet NSE 4 – FortiOS 7.6 Administrator",
    "prereq": "Aucun prérequis formel ; TCP/IP, routage statique, filtrage, NAT et VPN. Le CCNA est un plus.",
    "validity": "2 ans"
  },
  {
    "id": "FANGA-02",
    "ref": "FANGA-02",
    "pack": "FANGA",
    "vendor": "F5",
    "title": "F5 BIG-IP Administrator",
    "duration": "40 h · 5 jours",
    "hook": "Assurez performance, équilibrage de charge et haute disponibilité de vos applications.",
    "target": "Ingénieurs réseau et infrastructures",
    "cert": "F5 Certified Administrator, BIG-IP (F5-CA) : 5 examens de 30 min",
    "prereq": "Aucun prérequis de certification ; TCP/IP solide, HTTP/HTTPS, DNS, notions de répartition de charge.",
    "validity": "24 mois"
  },
  {
    "id": "YOON-01",
    "ref": "YOON-01",
    "pack": "YOON",
    "vendor": "PECB · ISO/IEC 27001",
    "title": "ISO/IEC 27001 Lead Implementer",
    "duration": "40 h · 5 jours",
    "hook": "Construisez et déployez un système de management de la sécurité de l’information de A à Z.",
    "target": "RSSI, responsables qualité et conformité, chefs de projet",
    "cert": "PECB Certified ISO/IEC 27001 Lead Implementer (ou équivalent selon l’organisme), examen en fin de session",
    "prereq": "Aucune certification préalable ; le titre professionnel exige une expérience (à confirmer auprès de l’organisme). Foundation conseillée.",
    "validity": "Renouvelable, conditions à confirmer"
  },
  {
    "id": "YOON-02",
    "ref": "YOON-02",
    "pack": "YOON",
    "vendor": "PECB · ISO/IEC 27001",
    "title": "ISO/IEC 27001 Lead Auditor",
    "duration": "40 h · 5 jours",
    "hook": "Menez des audits rigoureux et préparez votre organisation à la certification.",
    "target": "Auditeurs internes et externes, consultants",
    "cert": "PECB Certified ISO/IEC 27001 Lead Auditor (ou équivalent selon l’organisme), examen en fin de session",
    "prereq": "Aucune certification préalable ; une expérience d’audit est exigée pour le titre. Foundation conseillée.",
    "validity": "Renouvelable, conditions à confirmer"
  },
  {
    "id": "PALO ALTO-01",
    "ref": "PALO ALTO-01",
    "pack": "PALO ALTO",
    "vendor": "Palo Alto Networks",
    "title": "Cybersecurity Practitioner",
    "duration": "24 h · 3 jours",
    "hook": "Posez des bases solides en cybersécurité et découvrez l’écosystème Palo Alto.",
    "target": "Débutants, reconversions, profils non techniques",
    "cert": "Cybersecurity Practitioner, niveau Fondamental (succède à PCCET)",
    "prereq": "Aucun prérequis : point d’entrée de tous les parcours.",
    "validity": "2 ans"
  },
  {
    "id": "PALO ALTO-02",
    "ref": "PALO ALTO-02",
    "pack": "PALO ALTO",
    "vendor": "Palo Alto Networks",
    "title": "NGFW Engineer (PAN-OS)",
    "duration": "80 h · 10 jours",
    "hook": "Déployez, configurez et exploitez les pare-feu nouvelle génération en production (3 modules programmables séparément).",
    "target": "Ingénieurs pare-feu",
    "cert": "NGFW Engineer, niveau Spécialiste (succède à PCNSE pour les ingénieurs pare-feu)",
    "prereq": "Aucun prérequis formel ; niveau CCNA et 2 à 3 ans de pratique sécurité conseillés.",
    "validity": "2 ans"
  },
  {
    "id": "PALO ALTO-03",
    "ref": "PALO ALTO-03",
    "pack": "PALO ALTO",
    "vendor": "Palo Alto Networks",
    "title": "Network Security Analyst (Strata Cloud Manager)",
    "duration": "16 h · 2 jours",
    "hook": "Administrez la sécurité réseau au quotidien : objets, politiques, profils et supervision centralisée.",
    "target": "Administrateurs et opérateurs sécurité",
    "cert": "Network Security Analyst, niveau Spécialiste",
    "prereq": "Aucun prérequis formel ; avoir déjà administré un pare-feu (Palo Alto de préférence).",
    "validity": "2 ans"
  },
  {
    "id": "XAM-XAM-01",
    "ref": "XAM-XAM-01",
    "pack": "XAM-XAM",
    "vendor": "SNTECH GUARD",
    "title": "Sensibilisation express (cyberhygiène)",
    "duration": "3 h · ½ jour",
    "hook": "Hameçonnage, faux appels, mobile money, WhatsApp : les bons réflexes en une demi-journée.",
    "target": "Tous les collaborateurs, groupes jusqu’à 50",
    "cert": "Attestation de participation",
    "prereq": "Aucun. Rappel annuel conseillé.",
    "validity": "—"
  },
  {
    "id": "XAM-XAM-02",
    "ref": "XAM-XAM-02",
    "pack": "XAM-XAM",
    "vendor": "SNTECH GUARD",
    "title": "Culture générale en cybersécurité",
    "duration": "16 h · 2 jours",
    "hook": "Comprenez les menaces, les risques et le cadre juridique sénégalais pour agir avec discernement.",
    "target": "Relais cybersécurité, juristes, DRH, chefs de projet, étudiants (8 à 25)",
    "cert": "Attestation de fin de formation, après QCM final",
    "prereq": "Aucun prérequis technique.",
    "validity": "—"
  },
  {
    "id": "KILIFA-01",
    "ref": "KILIFA-01",
    "pack": "KILIFA",
    "vendor": "SNTECH GUARD",
    "title": "Cybersécurité pour dirigeants",
    "duration": "4 h · ½ jour",
    "hook": "Enjeux, risques, responsabilités : l’essentiel pour décider, sans jargon.",
    "target": "DG, comité de direction, administrateurs (8 à 15)",
    "cert": "Attestation de participation",
    "prereq": "Aucun prérequis technique.",
    "validity": "—"
  },
  {
    "id": "KILIFA-02",
    "ref": "KILIFA-02",
    "pack": "KILIFA",
    "vendor": "SNTECH GUARD",
    "title": "Piloter la cybersécurité (DSI, responsables IT)",
    "duration": "16 h · 2 jours",
    "hook": "Bâtissez votre stratégie, arbitrez vos priorités et animez votre dispositif de sécurité.",
    "target": "DSI, responsables IT et sécurité, DPO (8 à 12)",
    "cert": "Attestation de fin de formation avec plan d’action personnalisé",
    "prereq": "Aucun prérequis de certification ; au moins 2 ans de responsabilité IT recommandés.",
    "validity": "—"
  },
  {
    "id": "KILIFA-03",
    "ref": "KILIFA-03",
    "pack": "KILIFA",
    "vendor": "SNTECH GUARD",
    "title": "Simulation de crise cyber",
    "duration": "4 h · ½ jour",
    "hook": "Vivez une cyberattaque en conditions réelles, sans les conséquences, et corrigez vos failles à froid.",
    "target": "Direction, DSI, cellule de crise (8 à 12)",
    "cert": "Attestation et compte rendu d’exercice (5 à 8 pages)",
    "prereq": "Aucun. Entretien préparatoire d’1 h avec l’animateur.",
    "validity": "—"
  }
];
