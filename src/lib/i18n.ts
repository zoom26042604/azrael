import type { FigureName } from "./figures";

export type Lang = "fr" | "en";

export const links = {
  cv: "https://cv.nathan-ferre.fr",
  cvAlternance: "https://cv.nathan-ferre.fr/alternance",
  github: "https://github.com/zoom26042604",
  linkedin: "https://www.linkedin.com/in/nathan-ferre",
  mail: "contact@nathan-ferre.fr",
};

export const routes = {
  home: { fr: "/", en: "/en/" },
  list: { fr: "/projets/", en: "/en/projects/" },
  legal: { fr: "/mentions-legales/", en: "/en/legal/" },
};

export const projectPath = (lang: Lang, slug: string) => `${routes.list[lang]}${slug}/`;

export function formatPeriod(lang: Lang, start: string, end?: string, ongoing = false) {
  const format = (value: string, year = true) =>
    new Intl.DateTimeFormat(lang, {
      month: "long",
      year: year ? "numeric" : undefined,
      timeZone: "UTC",
    }).format(new Date(`${value}-01T00:00:00Z`));
  if (ongoing) return lang === "fr" ? `depuis ${format(start)}` : `since ${format(start)}`;
  if (!end) return format(start);
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  const from = format(start, !sameYear);
  return lang === "fr"
    ? `${/^[ao]/.test(from) ? "d’" : "de "}${from} à ${format(end)}`
    : `${from} to ${format(end)}`;
}

const fr = {
  siteTitle: "Nathan Ferre, infrastructure et réseaux",
  siteDescription:
    "Étudiant en infrastructure et réseaux à Toulouse. Tous mes projets, rangés comme des couches de terrain, jusqu’au serveur qui fait tourner cette page.",
  skip: "Aller au contenu",
  headline: "Nathan Ferre",
  intro:
    "Étudiant en infrastructure et réseaux à Ynov Toulouse. En surface, des sites, des jeux et des applications. En dessous, ce qui les fait tourner.",
  looking: "Je cherche un stage dès maintenant, puis une alternance de deux ans à partir de septembre 2027.",
  seeCv: "Voir mon CV",
  goDown: "Voir mon infrastructure",
  otherLang: "English",
  lift: "Ascenseur",
  surface: "Surface",
  top: "Haut",
  bedrockShort: "Socle",
  contactFloor: "Contact",
  listLink: "Tous les projets en liste",
  projectsFloor: "Projets",
  galleryTitle: "Mes projets",
  galleryIntro: "Ils sont rangés par année, juste en dessous. Choisissez un thème pour ne garder que lui.",
  filters: "Filtrer les projets",
  theme: "Thème",
  year: "Année",
  themes: { infra: "Infrastructure", dev: "Développement", games: "Jeux", tools: "Outils et données" },
  allThemes: "Tous",
  allYears: "Toutes",
  found: { none: "Aucun projet", one: "1 projet", many: "{n} projets" },
  reset: "Tout afficher",
  years: {
    "2026":
      "L’année la plus chargée : un stage, un hackathon, beaucoup d’équipe, et l’infrastructure qui prend le dessus.",
    "2025": "Des sites, des petits jeux, un forum, et le début d’Asteria.",
    "2024": "Mes deux premiers projets à l’école.",
  } as Record<string, string>,
  bedrock: "Le socle",
  bedrockAbout: "Tout ce qui est au-dessus repose là-dessus, depuis 2024.",
  status: { ongoing: "En cours", done: "Terminé", stopped: "Arrêté" },
  open: "Ouvrir la salle",
  homelabLead: "C’est le serveur qui héberge cette page.",
  homelabLink: "Comment il est monté",
  toolsTitle: "Ce que je sais utiliser",
  tools: [
    [
      "Systèmes",
      "Linux (Debian, Ubuntu, CentOS, Arch), Windows Server 2025, Active Directory, GPO, DNS, DHCP, WSUS, Proxmox, VMware, VirtualBox",
    ],
    [
      "Réseaux et sécurité",
      "VLAN, DMZ, pfSense, VPN IPsec, WireGuard, Traefik, nginx, TLS, droits AGDLP et NTFS",
    ],
    ["Stockage et sauvegarde", "RAID, LVM, iSCSI, NAS Synology, Veeam, Windows Server Backup"],
    ["Déploiement", "Docker, Kubernetes (K3s), Helm, Argo CD, Ansible, Git, GitHub, GitLab"],
    ["Surveillance et données", "Grafana, Prometheus, Uptime Kuma, PostgreSQL, MySQL"],
    ["Code", "Bash, PowerShell, Python, Go, Java, JavaScript, TypeScript, PHP"],
  ],
  seasonPicker: "Saison",
  seasons: { spring: "Printemps", summer: "Été", autumn: "Automne", winter: "Hiver" },
  toNight: "Passer à la nuit",
  toDay: "Passer au jour",
  phases: [
    "nouvelle lune",
    "premier croissant",
    "premier quartier",
    "lune gibbeuse croissante",
    "pleine lune",
    "lune gibbeuse décroissante",
    "dernier quartier",
    "dernier croissant",
  ],
  pause: "Arrêter les animations",
  winkCount: "Clin d’œil trouvé, {n} sur {total}",
  winks: {
    burrow: {
      label: "Une maison creusée dans la colline, avec une chatière",
      text: "Clin d’œil au Hobbit. Six repas par jour, et aucune aventure avant le thé.",
    },
    snitch: {
      label: "Le Vif d’or, une petite balle dorée avec des ailes",
      text: "Clin d’œil à Harry Potter. Attrapé, cent cinquante points. Il reste dans sa boîte, en bas de l’écran : ouvrez-la pour le relâcher.",
    },
    platform: {
      label: "Un panneau 9¾ et un chariot à moitié rentré dans le mur, avec une chouette",
      text: "Clin d’œil à Harry Potter. Prenez de l’élan. Si ça fait mal, c’était le mur d’à côté.",
    },
    helmet: {
      label: "FUS RO DAH, un guerrier à cornes crie sur un dragon",
      text: "Clin d’œil à Skyrim. Fus Ro Dah : ma façon de fermer un ticket.",
    },
  },
  meFloor: "Moi",
  factsTitle: "En bref",
  facts: [
    ["Stage", "Dès maintenant, trois mois minimum"],
    ["Alternance", "Deux ans, à partir de septembre 2027"],
    ["Rythme", "Deux semaines en entreprise, une à l’école"],
    ["Diplôme préparé", "Administrateur systèmes, réseaux et bases de données (RNCP, niveau 6)"],
    ["Où", "Toulouse et alentours, permis B"],
    ["Langues", "Français, anglais B2"],
  ],
  internship: (company: string) => `Stage chez ${company}`,
  tags: "Type de projet",
  context: { personal: "Personnel", school: "Étudiant", work: "Professionnel" },
  team: { solo: "Individuel", duo: "Collectif, à deux", team: "Collectif, en équipe" },
  company: "Entreprise",
  aboutTitle: "Salut !",
  about: [
    "Je m’appelle Nathan FERRE. J’aime créer des projets intéressants quand j’ai du temps libre et apprendre de nouvelles choses pas forcément qu’en informatique.",
    "Actuellement étudiant à Ynov Campus Toulouse, je prépare un bachelor en infrastructure pour ensuite me diriger vers un master en infrastructure.",
    "En dehors de mes cours, j’aime passer du temps à faire du sport, jouer au tennis et lire des livres. Mais aussi réaliser des projets personnels en développement web et en devops. Et bien entendu jouer aux jeux vidéo (plutôt des jeux solo d’aventure ou d’exploration).",
  ],
  journeyTitle: "Mon parcours",
  journey: [
    {
      figure: "gears",
      tone: "lamp",
      when: "2021 à 2024",
      what: "Bac STI2D",
      where: "Lycée Saint-Exupéry, à Blagnac",
    },
    {
      figure: "racket",
      tone: "celadon",
      when: "Depuis septembre 2023",
      what: "Initiateur de tennis",
      where: "Trois groupes par semaine au Tennis Club Aussonne",
    },
    {
      figure: "cap",
      tone: "ember",
      when: "2024 à 2027",
      what: "Bachelor Infrastructure et réseaux",
      where: "Ynov Campus Toulouse, je suis en troisième année",
    },
    {
      figure: "shop",
      tone: "ember",
      when: "Été 2026",
      what: "Stage full-stack",
      where: "Chez Loud, sur L’Atelier de Camille",
    },
    {
      figure: "chair",
      tone: "lamp",
      when: "Dès maintenant",
      what: "Place libre pour un stage",
      where: "Trois mois minimum, deux semaines sur trois en entreprise",
    },
    {
      figure: "chair",
      tone: "lamp",
      when: "Septembre 2027",
      what: "Place libre pour une alternance",
      where: "Deux ans, au même rythme",
    },
  ],
  contactTitle: "Une petite carte ?",
  contact: "Un stage, une alternance, une question sur un projet, ou juste un bonjour.",
  cardHello: "Salut Nathan,",
  cardMessage: "Votre message",
  cardPlaceholder: "Écrivez ici…",
  cardName: "Votre nom",
  cardSend: "Poster la carte",
  cardMail: "Votre adresse mail",
  cardHelp: "Votre adresse me sert seulement à vous répondre.",
  cardSending: "La carte part…",
  cardSent: "Carte postée, merci !",
  cardSentMore: "Je vous réponds à",
  cardAgain: "En écrire une autre",
  cardFailed:
    "La carte n’est pas partie. Votre texte est toujours là : réessayez, ou écrivez-moi directement à l’adresse ci-dessus.",
  cardTooMany: "Trois cartes d’affilée, c’est le maximum. Réessayez dans dix minutes.",
  cardRefused: "Il manque quelque chose : vérifiez l’adresse mail et le message.",
  copy: "Copier l’adresse",
  copied: "Adresse copiée",
  copyFailed: "Copie refusée par le navigateur",
  shelf: "Sur l’étagère",
  cvStage: "CV stage",
  cvAlternance: "CV alternance",
  goUp: "Remonter à la surface",
  catWords: "Azrael, c’était mon chat. Ce portfolio porte son nom.",
  back: "Retour à l’accueil",
  myPart: "Ma part",
  when: "Quand",
  madeWith: "Technos utilisées",
  howItRuns: "Le chemin, dans l’ordre",
  code: "Voir le code",
  visit: "Ouvrir le site",
  privateCode: "Le code n’est pas public.",
  above: "Salle au-dessus",
  below: "Salle en dessous",
  listTitle: "Tous les projets",
  listIntro: "Tous mes projets au même endroit, du plus récent au plus ancien.",
  lostTitle: "Cette galerie est bouchée",
  lostText: "La page demandée n’existe pas, ou plus.",
  casket: {
    full: "Ouvrir la boîte et relâcher le Vif d’or",
    empty: "Rappeler le Vif d’or dans sa boîte",
    motto: "Je m’ouvre au terme.",
  },
  legalTitle: "Mentions légales",
  legalIntro: "Qui publie ce site, qui l’héberge, et ce que deviennent vos messages.",
  legal: [
    [
      "Qui publie ce site",
      "Ce site est personnel et non professionnel. Nathan Ferre en est l’éditeur et le directeur de la publication. Pour le joindre : contact@nathan-ferre.fr.",
    ],
    ["Qui l’héberge", "OVH SAS, 2 rue Kellermann, 59100 Roubaix, France. RCS Lille Métropole 424 761 419."],
    [
      "La carte postale",
      "Votre nom, votre adresse mail et votre message sont obligatoires : sans eux, je ne peux pas vous répondre. Ils me sont envoyés par mail et ne servent qu’à cela, sur la base de mon intérêt légitime à répondre aux personnes qui m’écrivent. Moi seul les lis, et OVH héberge ma boîte mail. Le site n’en garde pas de copie, et j’efface les échanges au plus tard six mois après le dernier message. Votre adresse IP reste quelques minutes en mémoire, pour bloquer les envois en série.",
    ],
    [
      "Vos droits",
      "Vous pouvez me demander de voir, corriger ou effacer ces données, d’en limiter l’usage ou de ne plus m’en servir : écrivez à contact@nathan-ferre.fr. Si ma réponse ne vous convient pas, vous pouvez adresser une réclamation à la CNIL, sur cnil.fr.",
    ],
    [
      "Les cookies",
      "Il n’y en a pas, et aucune mesure d’audience. La saison, la lumière et la pause que vous choisissez restent dans votre navigateur. Il retient aussi si vous avez attrapé le Vif d’or et, jusqu’à la fermeture de l’onglet, où sont le chat et lui.",
    ],
  ],
};

type Widen<T> = T extends (...input: never[]) => unknown
  ? T
  : T extends string
    ? string
    : T extends readonly (infer Item)[]
      ? Widen<Item>[]
      : T extends object
        ? { [Key in keyof T]: Widen<T[Key]> }
        : T;
type Step = { figure: FigureName; tone: string; when: string; what: string; where: string };
type Dictionary = Omit<Widen<typeof fr>, "journey"> & { journey: Step[] };

const en: Dictionary = {
  siteTitle: "Nathan Ferre, infrastructure and networks",
  siteDescription:
    "Infrastructure and networks student in Toulouse. All my projects, stacked like layers of ground, down to the server that runs this page.",
  skip: "Skip to content",
  headline: "Nathan Ferre",
  intro:
    "Infrastructure and networks student at Ynov Toulouse, France. On the surface, sites, games and applications. Underneath, what keeps them running.",
  looking: "I am looking for an internship now, then a two-year apprenticeship from September 2027.",
  seeCv: "See my CV",
  goDown: "See my infrastructure",
  otherLang: "Français",
  lift: "Lift",
  surface: "Surface",
  top: "Top",
  bedrockShort: "Bedrock",
  contactFloor: "Contact",
  listLink: "All projects as a list",
  projectsFloor: "Projects",
  galleryTitle: "My projects",
  galleryIntro: "They are sorted by year, just below. Pick a theme to keep only that one.",
  filters: "Filter the projects",
  theme: "Theme",
  year: "Year",
  themes: { infra: "Infrastructure", dev: "Development", games: "Games", tools: "Tools and data" },
  allThemes: "All",
  allYears: "All",
  found: { none: "No project", one: "1 project", many: "{n} projects" },
  reset: "Show everything",
  years: {
    "2026":
      "The busiest year: an internship, a hackathon, a lot of teamwork, and infrastructure taking over.",
    "2025": "Websites, small games, a forum, and the start of Asteria.",
    "2024": "My first two school projects.",
  },
  bedrock: "Bedrock",
  bedrockAbout: "Everything above has rested on this since 2024.",
  status: { ongoing: "In progress", done: "Finished", stopped: "Stopped" },
  open: "Open the room",
  homelabLead: "This server hosts this page.",
  homelabLink: "How it is built",
  toolsTitle: "What I can work with",
  tools: [
    [
      "Systems",
      "Linux (Debian, Ubuntu, CentOS, Arch), Windows Server 2025, Active Directory, GPO, DNS, DHCP, WSUS, Proxmox, VMware, VirtualBox",
    ],
    [
      "Networks and security",
      "VLAN, DMZ, pfSense, IPsec VPN, WireGuard, Traefik, nginx, TLS, AGDLP and NTFS rights",
    ],
    ["Storage and backup", "RAID, LVM, iSCSI, Synology NAS, Veeam, Windows Server Backup"],
    ["Deployment", "Docker, Kubernetes (K3s), Helm, Argo CD, Ansible, Git, GitHub, GitLab"],
    ["Monitoring and data", "Grafana, Prometheus, Uptime Kuma, PostgreSQL, MySQL"],
    ["Code", "Bash, PowerShell, Python, Go, Java, JavaScript, TypeScript, PHP"],
  ],
  seasonPicker: "Season",
  seasons: { spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter" },
  toNight: "Switch to night",
  toDay: "Switch to day",
  phases: [
    "new moon",
    "waxing crescent",
    "first quarter",
    "waxing gibbous",
    "full moon",
    "waning gibbous",
    "last quarter",
    "waning crescent",
  ],
  pause: "Stop the animations",
  winkCount: "Nod found, {n} of {total}",
  winks: {
    burrow: {
      label: "A house dug into the hill, with a cat flap",
      text: "A nod to The Hobbit. Six meals a day, and no adventure before tea.",
    },
    snitch: {
      label: "The Golden Snitch, a small golden ball with wings",
      text: "A nod to Harry Potter. Caught, one hundred and fifty points. It stays in its box, at the bottom of the screen: open it to let it go.",
    },
    platform: {
      label: "A 9¾ sign and a trolley halfway into the wall, with an owl",
      text: "A nod to Harry Potter. Take a run-up. If it hurts, it was the next wall.",
    },
    helmet: {
      label: "FUS RO DAH, a horned warrior shouts at a dragon",
      text: "A nod to Skyrim. Fus Ro Dah: my way of closing a ticket.",
    },
  },
  meFloor: "Me",
  factsTitle: "In short",
  facts: [
    ["Internship", "From now, three months minimum"],
    ["Apprenticeship", "Two years, from September 2027"],
    ["Rhythm", "Two weeks at work, one at school"],
    ["Degree in progress", "Systems, networks and databases administrator (RNCP, level 6)"],
    ["Where", "Toulouse and around, driving licence"],
    ["Languages", "French, English B2"],
  ],
  internship: (company: string) => `Internship at ${company}`,
  tags: "Kind of project",
  context: { personal: "Personal", school: "Student", work: "Professional" },
  team: { solo: "Individual", duo: "Group, two people", team: "Group, a team" },
  company: "Company",
  aboutTitle: "Hey!",
  about: [
    "My name is Nathan FERRE. I love creating interesting projects when I have free time and learning new things not necessarily only in computer science.",
    "Currently studying at Ynov Campus Toulouse, I am preparing a bachelor’s degree in infrastructure to then move towards a master’s degree in infrastructure.",
    "Outside of my classes, I like to spend time exercising, playing tennis and reading books. But also working on personal projects in web development and devops. And of course playing video games (mostly solo adventure or exploration games).",
  ],
  journeyTitle: "How I got here",
  journey: [
    {
      figure: "gears",
      tone: "lamp",
      when: "2021 to 2024",
      what: "STI2D technical baccalaureate",
      where: "Lycée Saint-Exupéry, Blagnac",
    },
    {
      figure: "racket",
      tone: "celadon",
      when: "Since September 2023",
      what: "Tennis coach",
      where: "Three groups a week at Tennis Club Aussonne",
    },
    {
      figure: "cap",
      tone: "ember",
      when: "2024 to 2027",
      what: "Bachelor in Infrastructure and networks",
      where: "Ynov Campus Toulouse, now in third year",
    },
    {
      figure: "shop",
      tone: "ember",
      when: "Summer 2026",
      what: "Full-stack internship",
      where: "At Loud, on L’Atelier de Camille",
    },
    {
      figure: "chair",
      tone: "lamp",
      when: "From now",
      what: "Free seat for an internship",
      where: "Three months minimum, two weeks out of three in the company",
    },
    {
      figure: "chair",
      tone: "lamp",
      when: "September 2027",
      what: "Free seat for work-study",
      where: "Two years, same rhythm",
    },
  ],
  contactTitle: "Send a postcard?",
  contact: "An internship, an apprenticeship, a question about a project, or just a hello.",
  cardHello: "Hi Nathan,",
  cardMessage: "Your message",
  cardPlaceholder: "Write here…",
  cardName: "Your name",
  cardSend: "Post the card",
  cardMail: "Your email address",
  cardHelp: "I only use your address to reply.",
  cardSending: "Posting the card…",
  cardSent: "Card posted, thank you!",
  cardSentMore: "I will reply to",
  cardAgain: "Write another one",
  cardFailed:
    "The card did not leave. Your text is still here: try again, or write to me directly at the address above.",
  cardTooMany: "Three cards in a row is the limit. Try again in ten minutes.",
  cardRefused: "Something is missing: check the email address and the message.",
  copy: "Copy the address",
  copied: "Address copied",
  copyFailed: "The browser refused to copy",
  shelf: "On the shelf",
  cvStage: "Internship CV, in French",
  cvAlternance: "Apprenticeship CV, in French",
  goUp: "Back to the surface",
  catWords: "Azrael was my cat. This portfolio carries his name.",
  back: "Back to the home page",
  myPart: "My part",
  when: "When",
  madeWith: "Technologies used",
  howItRuns: "The path, in order",
  code: "See the code",
  visit: "Open the site",
  privateCode: "The code is not public.",
  above: "Room above",
  below: "Room below",
  listTitle: "All projects",
  listIntro: "The same as the shaft, without the ride. From newest to oldest.",
  lostTitle: "This tunnel is blocked",
  lostText: "The page you asked for does not exist, or no longer does.",
  casket: {
    full: "Open the box and let the Snitch go",
    empty: "Call the Snitch back to its box",
    motto: "I open at the close.",
  },
  legalTitle: "Legal notice",
  legalIntro: "Who publishes this site, who hosts it, and what happens to your messages.",
  legal: [
    [
      "Who publishes this site",
      "This is a personal, non-professional site. Nathan Ferre is its publisher and publication director. To reach him: contact@nathan-ferre.fr.",
    ],
    ["Who hosts it", "OVH SAS, 2 rue Kellermann, 59100 Roubaix, France. RCS Lille Métropole 424 761 419."],
    [
      "The postcard",
      "Your name, email address and message are required: without them, I cannot reply. They are sent to me by email and used for nothing else, on the basis of my legitimate interest in answering the people who write to me. Only I read them, and OVH hosts my mailbox. The site keeps no copy, and I delete our messages at the latest six months after the last one. Your IP address stays in memory for a few minutes, to block repeated sending.",
    ],
    [
      "Your rights",
      "You can ask me to show, correct or erase this data, to limit how I use it or to stop using it: write to contact@nathan-ferre.fr. If my answer does not satisfy you, you can file a complaint with the CNIL, the French data protection authority, at cnil.fr.",
    ],
    [
      "Cookies",
      "There are none, and no audience tracking. The season, light and pause you choose stay in your browser. It also remembers whether you caught the Snitch and, until you close the tab, where it and the cat are.",
    ],
  ],
};

export const dictionary: Record<Lang, Dictionary> = { fr: fr as Dictionary, en };
