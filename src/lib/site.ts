export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.novastudent.be").replace(/\/$/, "");

export const site = {
  name: "NOVA",
  legalName: "NOVA",
  tagline: "Par des étudiants, pour des étudiants",
  description:
    "NOVA, le collectif étudiant de Bruxelles, Namur et Louvain-la-Neuve : agenda des soirées étudiantes, événements, guides, bons plans et partenariats avec les marques.",
  locale: "fr_BE",
  email: "contact@novastudent.be",
  instagram: "https://www.instagram.com/novastudent.be/",
  instagramHandle: "@novastudent.be",
  linkedin: "https://www.linkedin.com/company/nova-bxl/",
  keywords: [
    "soirées étudiantes",
    "soirée étudiante Bruxelles",
    "soirée étudiante Namur",
    "soirée étudiante Louvain-la-Neuve",
    "agenda soirées étudiantes",
    "TD ULB",
    "guindaille",
    "cercles étudiants",
    "blocus",
    "Saint-V",
    "24h vélo",
    "marketing étudiant Belgique",
    "partenariat étudiant",
  ],
};

export const nav = [
  { href: "/agenda", label: "Agenda" },
  { href: "/blog", label: "Blog" },
  { href: "/actualites", label: "Actualités" },
  { href: "/partenaires", label: "Partenaires" },
  { href: "/a-propos", label: "L'équipe" },
  { href: "/contact", label: "Contact" },
];

export type VilleSlug = "bruxelles" | "namur" | "louvain-la-neuve";

export const villes: Record<
  VilleSlug,
  {
    slug: VilleSlug;
    name: string;
    short: string;
    title: string;
    metaDescription: string;
    intro: string;
    campus: string[];
    lieux: string;
    faq: { q: string; a: string }[];
    guide: { h: string; p: string }[];
    geo: { lat: number; lng: number };
  }
> = {
  bruxelles: {
    slug: "bruxelles",
    name: "Bruxelles",
    short: "BXL",
    title: "Soirées étudiantes à Bruxelles cette semaine : TD, cercles et clubs",
    metaDescription:
      "Les soirées étudiantes à Bruxelles (BXL) cette semaine : TD des cercles, soirées en club et événements autour de l'ULB, la VUB, Saint-Louis et Woluwe. Mis à jour chaque semaine.",
    intro:
      "Bruxelles (BXL) est la plus grande ville étudiante du pays. Entre les TD des cercles, les soirées en club et les grands rendez-vous comme la Saint-V, il se passe quelque chose presque tous les soirs. NOVA rassemble chaque semaine les soirées à ne pas rater, avec les cercles et les organisateurs.",
    campus: ["ULB (Solbosch, Plaine, Erasme)", "VUB", "UCLouvain Saint-Louis", "UCLouvain Woluwe", "Hautes écoles bruxelloises"],
    lieux:
      "Les soirées étudiantes bruxelloises se répartissent entre les salles des cercles, les TD en ville, les bars étudiants et les clubs du centre et d'Ixelles.",
    faq: [
      {
        q: "Où trouver les soirées étudiantes à Bruxelles cette semaine ?",
        a: "NOVA publie chaque semaine l'agenda des soirées étudiantes à Bruxelles sur cette page et en story à la une sur Instagram (@novastudent.be), avec les cercles et organisateurs identifiés.",
      },
      {
        q: "Quelles soirées étudiantes ce week-end à Bruxelles ?",
        a: "En semaine, ce sont surtout les TD des cercles. Le week-end, les grosses soirées se passent en club (Mirano, Jeux d'Hiver, C12…). Toutes les dates de la semaine et du week-end sont dans la liste ci-dessus.",
      },
      {
        q: "C'est quoi un TD ?",
        a: "Un TD (pour « Thé dansant ») est une soirée étudiante organisée par un cercle. C'est le format de soirée le plus courant dans la vie étudiante bruxelloise.",
      },
      {
        q: "Comment faire apparaître ma soirée dans l'agenda NOVA ?",
        a: "Envoie ton événement en message privé sur Instagram (@novastudent.be) ou par e-mail à contact@novastudent.be avec la date, l'heure, le lieu et l'organisateur.",
      },
      {
        q: "Quelles soirées étudiantes ce soir à Bruxelles ?",
        a: "Les soirées du jour sont en haut de cette page, dans la partie « Ce soir à Bruxelles ». L'agenda est mis à jour chaque semaine avec les TD et soirées des cercles.",
      },
    ],
    guide: [
      { h: "Quand sortir à Bruxelles quand on est étudiant ?", p: "La vie étudiante bruxelloise vit surtout du lundi au jeudi : c'est là que tombent les TD des cercles, les soirées à thème et les guindailles. Le week-end, beaucoup d'étudiants rentrent chez eux, et la fête se déplace vers les clubs et les grosses soirées organisées en ville." },
      { h: "Les TD des cercles", p: "Le TD (thé dansant) est la soirée étudiante typique à Bruxelles. Les cercles de l'ULB et de la VUB en organisent presque chaque semaine, souvent sur le campus du Solbosch ou de la Plaine. L'entrée est généralement gratuite ou à petit prix, et les boissons sont à prix étudiant." },
      { h: "Rentrer après une soirée", p: "Les métros et trams s'arrêtent vers minuit et demi. Pour rentrer après un TD, prévois un Villo, une trottinette partagée ou un taxi partagé. Avec le code NOVA, tu as -50 % sur tes deux premiers trajets Heetch." },
    ],
    geo: { lat: 50.8467, lng: 4.3525 },
  },
  namur: {
    slug: "namur",
    name: "Namur",
    short: "NAM",
    title: "Soirées étudiantes à Namur cette semaine : cercles, bars et clubs",
    metaDescription:
      "Les soirées étudiantes à Namur cette semaine : soirées de cercles, Petit Bitu, Bunker, guindailles et événements de l'UNamur et des hautes écoles. Mis à jour chaque semaine.",
    intro:
      "Namur a une vie étudiante intense pour une ville de sa taille, portée par l'UNamur, les hautes écoles et une tradition folklorique très vivante. NOVA rassemble chaque semaine les soirées étudiantes namuroises et les événements des cercles et des régionales.",
    campus: ["UNamur", "Hénallux", "HEAJ", "IMEP", "Hautes écoles namuroises"],
    lieux:
      "À Namur, les soirées étudiantes se concentrent autour du centre-ville et du quartier universitaire, entre salles de cercles, bars étudiants et clubs.",
    faq: [
      {
        q: "Où trouver les soirées étudiantes à Namur cette semaine ?",
        a: "NOVA publie chaque semaine l'agenda des soirées étudiantes à Namur sur cette page et en story à la une sur Instagram (@novastudent.be).",
      },
      {
        q: "Quelles écoles sont concernées ?",
        a: "L'agenda couvre les soirées des cercles de l'UNamur, des hautes écoles namuroises et des régionales.",
      },
      {
        q: "Comment proposer ma soirée ?",
        a: "Envoie-nous ton événement sur Instagram (@novastudent.be) ou à contact@novastudent.be.",
      },
      {
        q: "Quelles soirées à Namur ce soir ?",
        a: "Les soirées du jour sont en haut de cette page, dans la partie « Ce soir à Namur ». Le reste de la semaine suit, jour par jour.",
      },
      {
        q: "Quelles soirées à Namur ce week-end ?",
        a: "Le week-end, les soirées étudiantes sont plus rares à Namur. Celles qui ont lieu sont dans la partie « Ce week-end à Namur » de cette page.",
      },
    ],
    guide: [
      { h: "Quand sortir à Namur quand on est étudiant ?", p: "À Namur, les soirées étudiantes ont surtout lieu du lundi au jeudi, quand les étudiants de l'UNamur, de l'Hénallux et des hautes écoles sont en ville. Le mardi, le mercredi et le jeudi sont les grands soirs. Le week-end, la ville est plus calme côté étudiants : ce sont plutôt les bars et les soirées ouvertes à tous." },
      { h: "Les soirées des cercles", p: "Les cercles facultaires, les régionales et les comités organisent l'essentiel des soirées étudiantes namuroises : soirées à thème, TD, guindailles et grands rendez-vous comme la Saint-Nicolas des étudiants. Beaucoup se passent dans les bars étudiants du centre-ville, à deux pas de l'université." },
      { h: "Rentrer après une soirée", p: "La plupart des soirées sont dans le centre, accessible à pied depuis les kots. Pour rentrer plus loin, organise-toi avant la soirée : covoiturage avec des potes ou taxi." },
    ],
    geo: { lat: 50.4669, lng: 4.8675 },
  },
  "louvain-la-neuve": {
    slug: "louvain-la-neuve",
    name: "Louvain-la-Neuve",
    short: "LLN",
    title: "Soirées LLN cette semaine : les soirées étudiantes à Louvain-la-Neuve",
    metaDescription:
      "Les soirées à LLN cette semaine : casas et soirées des cercles et régionales, kots-à-projets et grands événements à Louvain-la-Neuve. Mis à jour chaque semaine.",
    intro:
      "Louvain-la-Neuve (LLN) est une ville pensée pour ses étudiants. Cercles, régionales, kots-à-projet et grands rendez-vous comme les 24h vélo rythment l'année. NOVA rassemble chaque semaine les soirées à ne pas manquer à LLN.",
    campus: ["UCLouvain (Louvain-la-Neuve)", "Hautes écoles du Brabant wallon"],
    lieux:
      "À Louvain-la-Neuve, la plupart des soirées se passent dans les salles des cercles et des régionales, au cœur de la ville piétonne, à quelques minutes à pied des kots.",
    faq: [
      {
        q: "Où trouver les soirées étudiantes à Louvain-la-Neuve cette semaine ?",
        a: "NOVA publie chaque semaine l'agenda des soirées étudiantes à LLN sur cette page et en story à la une sur Instagram (@novastudent.be).",
      },
      {
        q: "Où sortir à LLN ce soir ?",
        a: "La plupart des soirées étudiantes à Louvain-la-Neuve sont les casas et soirées des cercles et des régionales, dans le centre piéton. Toutes les soirées LLN de la semaine sont listées sur cette page, jour par jour.",
      },
      {
        q: "Quand ont lieu les 24h vélo ?",
        a: "Les 24h vélo de Louvain-la-Neuve ont lieu chaque automne. En 2026, la 50e édition se déroule les 21 et 22 octobre.",
      },
      {
        q: "Comment proposer ma soirée ?",
        a: "Envoie-nous ton événement sur Instagram (@novastudent.be) ou à contact@novastudent.be.",
      },
      {
        q: "Quelles soirées à LLN ce week-end ?",
        a: "La plupart des soirées étudiantes à Louvain-la-Neuve ont lieu en semaine. Les soirées du week-end, quand il y en a, sont dans la partie « Ce week-end à LLN » de cette page.",
      },
    ],
    guide: [
      { h: "Quand sortir à LLN quand on est étudiant ?", p: "À Louvain-la-Neuve, la fête se passe du lundi au jeudi. Le jeudi soir, beaucoup d'étudiants rentrent chez eux et la ville se vide le week-end. Les soirées de cercles, de régionales et de kots-à-projet remplissent toute la semaine, avec les grands rendez-vous comme les 24h vélo à l'automne." },
      { h: "Casas, cercles et régionales", p: "La casa, c'est le bar d'un cercle ou d'une régionale. On y fait les soirées, les guindailles et les afterworks étudiants. Tout est dans la ville piétonne, à quelques minutes à pied des kots, ce qui permet d'enchaîner plusieurs soirées le même soir." },
      { h: "Rentrer après une soirée", p: "À LLN, presque tout se fait à pied. Pour rentrer à Bruxelles ou à Namur après une soirée, il y a parfois des trains de nuit lors des gros événements (comme les 24h vélo). Sinon, organise ton retour avant la soirée." },
    ],
    geo: { lat: 50.6681, lng: 4.6118 },
  },
};

export const villeList = Object.values(villes);

export function villeName(slug?: string | null) {
  if (!slug || slug === "toutes") return "Bruxelles, Namur et LLN";
  return villes[slug as VilleSlug]?.name ?? slug;
}

export const team = [
  {
    name: "Nathan",
    photo: "/images/team/nathan.jpg",
    bio: "Démarche les marques et monte les partenariats. Quand il ne négocie pas un deal, il vérifie la cote d'une paire de sneakers.",
  },
  {
    name: "Rafael",
    photo: "/images/team/rafael.jpg",
    bio: "DJ et noctambule convaincu. Il sait ce qui fait vibrer une salle et imagine des soirées qui sortent de l'ordinaire.",
  },
  {
    name: "Arthur",
    photo: "/images/team/arthur.jpg",
    bio: "Des années à Louvain-la-Neuve : il connaît le folklore, les codes et les traditions mieux que personne.",
  },
];
