import type { LayerId } from "./projects";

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
};

export const projectPath = (lang: Lang, slug: string) => `${routes.list[lang]}${slug}/`;

export function formatPeriod(lang: Lang, start: string, end?: string, ongoing = false) {
  const format = (value: string, year = true) =>
    new Intl.DateTimeFormat(lang, { month: "long", year: year ? "numeric" : undefined, timeZone: "UTC" }).format(new Date(`${value}-01T00:00:00Z`));
  if (ongoing) return lang === "fr" ? `depuis ${format(start)}` : `since ${format(start)}`;
  if (!end) return format(start);
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  return lang === "fr" ? `de ${format(start, !sameYear)} à ${format(end)}` : `${format(start, !sameYear)} to ${format(end)}`;
}

interface Layer { floor: string; name: string; years: string; about: string }

const fr = {
  siteTitle: "Nathan Ferre, infrastructure et réseaux",
  siteDescription: "Étudiant en infrastructure et réseaux à Toulouse. Tous mes projets, rangés comme des couches de terrain, jusqu’au serveur qui fait tourner cette page.",
  skip: "Aller au contenu",
  headline: "Nathan Ferre",
  intro: "Étudiant en infrastructure et réseaux à Ynov Toulouse. En surface, des sites, des jeux et des applications. En dessous, ce qui les fait tourner.",
  looking: "Je cherche un stage dès maintenant, puis une alternance de deux ans à partir de septembre 2027.",
  seeCv: "Voir mon CV",
  goDown: "Descendre",
  otherLang: "English",
  lift: "Ascenseur",
  surface: "Surface",
  contactFloor: "Contact",
  listLink: "Tous les projets en liste",
  layers: {
    b3: { floor: "−1", name: "Bachelor 3", years: "2026 et 2027", about: "L’année en cours. Je me spécialise dans l’infrastructure et les réseaux." },
    b2: { floor: "−2", name: "Bachelor 2", years: "2025 et 2026", about: "Beaucoup de projets d’équipe, un hackathon et mon premier stage." },
    b1: { floor: "−3", name: "Bachelor 1", years: "2024 et 2025", about: "Les débuts. Tout n’est pas propre, mais c’est là que ça commence." },
    base: { floor: "−4", name: "Le socle", years: "Depuis 2024", about: "Tout ce qui est au-dessus repose là-dessus." },
  } satisfies Record<LayerId, Layer>,
  open: "Ouvrir la salle",
  homelabLead: "Vous êtes au fond. Cette page sort de ce serveur.",
  homelabLink: "Comment il est monté",
  toolsTitle: "Ce que je sais utiliser",
  tools: [
    ["Systèmes", "Linux (Debian, Ubuntu, CentOS, Arch), Windows Server 2025, Active Directory, GPO, DNS, DHCP, WSUS, Proxmox, VMware, VirtualBox"],
    ["Réseaux et sécurité", "VLAN, DMZ, pfSense, VPN IPsec, WireGuard, Traefik, nginx, TLS, droits AGDLP et NTFS"],
    ["Stockage et sauvegarde", "RAID, LVM, iSCSI, NAS Synology, Veeam, Windows Server Backup"],
    ["Déploiement", "Docker, Kubernetes (K3s), Helm, Argo CD, Ansible, Git, GitHub, GitLab"],
    ["Surveillance et données", "Grafana, Prometheus, Uptime Kuma, PostgreSQL, MySQL"],
    ["Code", "Bash, PowerShell, Python, Go, Java, JavaScript, TypeScript, PHP"],
  ],
  aboutTitle: "Qui je suis",
  about: [
    "J’encadre trois groupes de tennis chaque semaine à Aussonne, près de Toulouse, depuis 2023.",
    "Le reste du temps : lire, cuisiner, jouer à des jeux d’aventure, et vivre avec Luigi, un chat qui dort dans des positions impossibles.",
  ],
  catHint: "Il s’est caché dans quatre salles.",
  contactTitle: "On en parle ?",
  contact: "Un stage, une alternance, une question sur un projet : écrivez-moi, je réponds.",
  mail: "M’écrire",
  cvStage: "CV pour un stage",
  cvAlternance: "CV pour une alternance",
  goUp: "Remonter à la surface",
  catLabel: "Luigi, le chat",
  catFound: "Luigi trouvé {n} fois sur {total}",
  catDone: "Les quatre ! Il est déjà reparti dormir ailleurs.",
  back: "Retour au puits",
  myPart: "Ma part",
  when: "Quand",
  madeWith: "Fait avec",
  howItRuns: "Le chemin, dans l’ordre",
  code: "Voir le code",
  visit: "Ouvrir le site",
  privateCode: "Le code n’est pas public.",
  above: "Salle au-dessus",
  below: "Salle en dessous",
  listTitle: "Tous les projets",
  listIntro: "La même chose que la coupe, sans la descente. Du plus récent au plus ancien.",
  lostTitle: "Cette galerie est bouchée",
  lostText: "La page demandée n’existe pas, ou plus.",
};

type Dictionary = typeof fr;

const en: Dictionary = {
  siteTitle: "Nathan Ferre, infrastructure and networks",
  siteDescription: "Infrastructure and networks student in Toulouse. All my projects, stacked like layers of ground, down to the server that runs this page.",
  skip: "Skip to content",
  headline: "Nathan Ferre",
  intro: "Infrastructure and networks student at Ynov Toulouse, France. On the surface, sites, games and applications. Underneath, what keeps them running.",
  looking: "I am looking for an internship now, then a two-year apprenticeship from September 2027.",
  seeCv: "See my CV",
  goDown: "Go down",
  otherLang: "Français",
  lift: "Lift",
  surface: "Surface",
  contactFloor: "Contact",
  listLink: "All projects as a list",
  layers: {
    b3: { floor: "−1", name: "Third year", years: "2026 and 2027", about: "The current year. I am specialising in infrastructure and networks." },
    b2: { floor: "−2", name: "Second year", years: "2025 and 2026", about: "Many team projects, a hackathon and my first internship." },
    b1: { floor: "−3", name: "First year", years: "2024 and 2025", about: "The beginnings. Not everything is tidy, but this is where it starts." },
    base: { floor: "−4", name: "Bedrock", years: "Since 2024", about: "Everything above rests on this." },
  },
  open: "Open the room",
  homelabLead: "You have reached the bottom. This page comes out of this server.",
  homelabLink: "How it is built",
  toolsTitle: "What I can work with",
  tools: [
    ["Systems", "Linux (Debian, Ubuntu, CentOS, Arch), Windows Server 2025, Active Directory, GPO, DNS, DHCP, WSUS, Proxmox, VMware, VirtualBox"],
    ["Networks and security", "VLAN, DMZ, pfSense, IPsec VPN, WireGuard, Traefik, nginx, TLS, AGDLP and NTFS rights"],
    ["Storage and backup", "RAID, LVM, iSCSI, Synology NAS, Veeam, Windows Server Backup"],
    ["Deployment", "Docker, Kubernetes (K3s), Helm, Argo CD, Ansible, Git, GitHub, GitLab"],
    ["Monitoring and data", "Grafana, Prometheus, Uptime Kuma, PostgreSQL, MySQL"],
    ["Code", "Bash, PowerShell, Python, Go, Java, JavaScript, TypeScript, PHP"],
  ],
  aboutTitle: "Who I am",
  about: [
    "I coach three tennis groups every week in Aussonne, near Toulouse, and have done so since 2023.",
    "The rest of the time: reading, cooking, playing adventure games, and living with Luigi, a cat who sleeps in impossible positions.",
  ],
  catHint: "He is hiding in four rooms.",
  contactTitle: "Shall we talk?",
  contact: "An internship, an apprenticeship, a question about a project: write to me, I will answer.",
  mail: "Write to me",
  cvStage: "CV for an internship (French)",
  cvAlternance: "CV for an apprenticeship (French)",
  goUp: "Back to the surface",
  catLabel: "Luigi the cat",
  catFound: "Luigi found {n} times out of {total}",
  catDone: "All four! He has already gone to sleep somewhere else.",
  back: "Back to the shaft",
  myPart: "My part",
  when: "When",
  madeWith: "Made with",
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
};

export const dictionary: Record<Lang, Dictionary> = { fr, en };
