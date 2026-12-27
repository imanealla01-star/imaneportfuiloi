export interface ContentBlock {
  type: "p" | "h2" | "quote" | "list";
  text?: string;
  items?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  thumbnail: string;
  category: string;
  excerpt: string;
  slug: string;
  location?: string;
  content?: ContentBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "4",
    title:
      "RallyIA Future Lab : l'intelligence artificielle au service du social",
    date: "2026-12-27",
    thumbnail: "/images/blog-rallyia.png",
    category: "Intelligence Artificielle",
    location: "Merzouga, Région Drâa-Tafilalet",
    excerpt:
      "Retour sur ma participation au RallyIA Future Lab, une rencontre nationale de la jeunesse marocaine autour de l'intelligence artificielle, organisée dans le cadre du Ministère de la Transition Numérique et de la Réforme de l'Administration.",
    slug: "rallyia-future-lab-ia-social",
    content: [
      {
        type: "p",
        text: "Dans le cadre des initiatives du Ministère de la Transition Numérique et de la Réforme de l'Administration, j'ai eu l'honneur de participer au RallyIA Future Lab, organisé sous le Haut Patronage de Sa Majesté le Roi Mohammed VI, avec le Jazari Institute, à Merzouga, dans la région Drâa-Tafilalet.",
      },
      {
        type: "p",
        text: "Cette rencontre a réuni des jeunes venus de toutes les régions du Maroc autour d'une même question : comment l'intelligence artificielle peut-elle accompagner le développement de nos territoires et transformer nos manières de travailler ?",
      },
      { type: "h2", text: "Un espace d'échange entre tous les secteurs" },
      {
        type: "p",
        text: "L'objectif principal était le partage d'expériences. Ingénieurs, chercheurs, entrepreneurs, acteurs associatifs et professionnels de l'administration se sont retrouvés pour confronter leurs pratiques. Chaque domaine apportait sa vision, ses usages et ses défis face à l'IA.",
      },
      {
        type: "quote",
        text: "Un Maroc qui anticipe, des territoires qui innovent, une IA qui transforme.",
      },
      { type: "h2", text: "Ce que j'en retiens" },
      {
        type: "p",
        text: "La leçon la plus forte pour moi, en tant que doctorante en sociologie et professionnelle du travail social, est que l'intelligence artificielle peut être déployée dans tous les domaines, y compris le social. Elle n'est pas réservée aux métiers techniques.",
      },
      {
        type: "list",
        items: [
          "Mieux comprendre les besoins des populations grâce à l'analyse de données sociales.",
          "Faciliter l'accès des citoyens aux services et à l'information.",
          "Alléger les tâches administratives pour laisser plus de temps à l'accompagnement humain.",
          "Soutenir la conception de politiques publiques plus inclusives et mieux ciblées.",
        ],
      },
      {
        type: "p",
        text: "L'IA reste un outil : sa valeur dépend de l'éthique, de la proximité et de l'humanité de celles et ceux qui l'utilisent. Le travail social a toute sa place dans cette transformation, pour veiller à ce qu'elle profite à tous, et en priorité aux plus vulnérables.",
      },
      {
        type: "p",
        text: "Je repars de Merzouga avec de nouvelles idées, de belles rencontres et la conviction que la jeunesse marocaine est prête à faire de l'IA un levier de développement social.",
      },
    ],
  },
  {
    id: "1",
    title: "Le rôle du travail social dans les politiques publiques au Maroc",
    date: "2026-03-15",
    thumbnail: "/images/blog-1.jpg",
    category: "Politiques Publiques",
    excerpt:
      "Comment le travail social peut-il contribuer à la conception et à la mise en œuvre de politiques publiques plus inclusives et adaptées aux réalités sociales marocaines ?",
    slug: "travail-social-politiques-publiques-maroc",
  },
  {
    id: "2",
    title: "Leadership féminin et engagement communautaire : enjeux et perspectives",
    date: "2026-02-28",
    thumbnail: "/images/blog-2.jpg",
    category: "Leadership",
    excerpt:
      "Réflexion sur le leadership féminin dans le secteur social au Maroc et dans le monde arabe, à travers l'expérience de terrain et l'engagement associatif.",
    slug: "leadership-feminin-engagement-communautaire",
  },
  {
    id: "3",
    title: "Prise en charge des violences faites aux femmes : retour d'expérience",
    date: "2026-01-20",
    thumbnail: "/images/blog-3.jpg",
    category: "Travail Social",
    excerpt:
      "Retour d'expérience sur l'accompagnement des femmes et enfants victimes de violences en milieu hospitalier, entre défis institutionnels et résilience humaine.",
    slug: "prise-en-charge-violences-femmes",
  },
];

export function formatPostDate(date: string) {
  return new Date(date).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
