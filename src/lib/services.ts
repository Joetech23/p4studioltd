export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  intro: string;
  features: string[];
  image: string;
};

export const services: Service[] = [
  {
    slug: "architectural-design",
    title: "Architectural Design",
    short:
      "Feasibility, concepts and documentation that turn a brief into a buildable design.",
    description:
      "Feasibility studies, concept generation, sketch designs and visualisations, space planning, project documentation, approval coordination with government agencies, and construction supervision with consultants' coordination.",
    intro:
      "Every design begins with rigour — a clear reading of your brief, budget and site — and ends with vision realised on the ground. We carry each commission from first sketch through full documentation to construction supervision.",
    features: [
      "Feasibility studies & concept generation",
      "Sketch designs & 3D visualisations",
      "Space planning & project documentation",
      "Approval coordination with government agencies",
      "Construction supervision",
      "Consultants' coordination",
    ],
    image: "/images/p4/gallery-04.jpg",
  },
  {
    slug: "urban-site-planning",
    title: "Physical Planning",
    short:
      "Layout, campus and land-use planning at every level of development.",
    description:
      "Physical planning at various levels — layout planning, campus and institutional planning, land-use organisation and development advisory for sites of every scale.",
    intro:
      "Good buildings sit within a considered whole. Our planning work organises land, movement and use into coherent, future-ready frameworks — from a single site to an entire campus.",
    features: [
      "Layout planning",
      "Campus & institutional planning",
      "Land-use organisation",
      "Development advisory",
      "Site constraints & opportunities analysis",
      "Planning regulation & approvals input",
    ],
    image: "/images/p4/proj-security.jpg",
  },
  {
    slug: "project-management",
    title: "Project Management & Contract Administration",
    short:
      "Clear briefs, tight programmes and accountable oversight from start to finish.",
    description:
      "Clarification of clients' briefs, scope definition, consultants' coordination, programme monitoring, procurement input and construction oversight — delivered with direct principal involvement.",
    intro:
      "A great design needs disciplined delivery. We manage scope, programme, procurement and contractors so your project lands on time, on budget and to specification, with transparent reporting throughout.",
    features: [
      "Clarification of clients' briefs",
      "Scope definition & consultants' coordination",
      "Programme monitoring",
      "Procurement input",
      "Construction oversight",
      "Contract administration",
    ],
    image: "/images/p4/proj-teamwork.jpg",
  },
  {
    slug: "interior-architecture",
    title: "Interior Architecture",
    short:
      "Workplace and institutional interiors, fit-out and retrofitting, fully managed.",
    description:
      "Interior design and space planning, workplace and institutional interiors, retrofitting and fit-out works, construction supervision, project management and coordination.",
    intro:
      "The interior is where a building meets the people who use it. We design and deliver functional, refined interiors — from concept and space planning to fit-out, supervision and handover.",
    features: [
      "Interior design & space planning",
      "Workplace & institutional interiors",
      "Retrofitting & fit-out works",
      "Construction supervision",
      "Project management & coordination",
      "Finishes, lighting & detailing",
    ],
    image: "/images/p4/g-int1.jpg",
  },
];

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);
