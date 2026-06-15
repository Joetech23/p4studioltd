export type ProjectCategory =
  | "Architecture & New Build"
  | "Campus & Site Infrastructure"
  | "Project Management"
  | "Refurbishment & Interiors";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  /** Completion year — leave empty when not confirmed. */
  year?: string;
  /** Client / commissioning body, shown on the detail page. */
  client?: string;
  description: string;
  scope: string[];
  /** Cover photo used on cards and the page hero. */
  image: string;
  /** Full photo gallery for the project page. */
  gallery: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "camp-ground-development-south-africa",
    title: "Camp Ground Development, South Africa",
    category: "Architecture & New Build",
    location: "South Africa",
    description:
      "Architecture and new-build design for a camp ground development in South Africa — a full concept-to-delivery commission spanning site organisation, building design and project management.",
    scope: [
      "Concept generation & sketch design",
      "3D visualisation",
      "Site layout & land-use organisation",
      "Project management",
      "Construction documentation",
    ],
    image: "/images/p4/proj-camp.jpg",
    gallery: ["/images/p4/gallery-04.jpg", "/images/p4/gallery-05.jpg"],
    featured: true,
  },
  {
    slug: "security-post-perimeter-fence-dlhs-campus",
    title: "Security Post & Perimeter Fence, DLHS Campus",
    category: "Campus & Site Infrastructure",
    location: "Nigeria",
    client: "DLHS",
    description:
      "Design and delivery of a security post and perimeter fence for the DLHS campus — combining architecture, campus and site infrastructure planning, and full project management to secure the institutional grounds.",
    scope: [
      "Architecture & new build",
      "Campus & site infrastructure planning",
      "Perimeter & access design",
      "Project management",
      "Construction supervision",
    ],
    image: "/images/p4/proj-security.jpg",
    gallery: ["/images/p4/gallery-03.jpg", "/images/p4/gallery-02.jpg"],
    featured: true,
  },
  {
    slug: "large-scale-infrastructure-collaboration",
    title: "Large-Scale Infrastructure & Building Projects",
    category: "Project Management",
    location: "Nigeria",
    description:
      "Teamwork and collaboration on large-scale infrastructure and building projects — coordinating consultants, contractors and programmes across complex, multi-stakeholder works.",
    scope: [
      "Consultants' coordination",
      "Programme monitoring",
      "Construction oversight",
      "Refurbishment & interiors input",
      "Transparent client reporting",
    ],
    image: "/images/p4/proj-teamwork.jpg",
    gallery: ["/images/p4/g-site1.jpg", "/images/p4/g-site2.jpg"],
    featured: true,
  },
  {
    slug: "mini-classroom-private-school-lokogoma",
    title: "Mini Classroom for a Private School, Lokogoma",
    category: "Architecture & New Build",
    location: "Lokogoma, FCT Abuja",
    description:
      "Architecture and new-build design for a mini classroom block at a private school in Lokogoma, FCT Abuja — efficient, durable learning space delivered with campus infrastructure planning and project management.",
    scope: [
      "Concept & sketch design",
      "Space planning",
      "Campus & site infrastructure",
      "Project management",
      "Construction supervision",
    ],
    image: "/images/p4/proj-classroom.jpg",
    gallery: [],
  },
  {
    slug: "multipurpose-office-complex-gaube",
    title: "Multipurpose Office Complex & Back-House, Gaube",
    category: "Architecture & New Build",
    location: "Gaube, FCT Abuja",
    description:
      "Architectural design and project management for a multipurpose office complex and back-house at Gaube, FCT Abuja — including animated 3D visualisation of the podium and massing for client review.",
    scope: [
      "Concept design & space planning",
      "Animated 3D visualisation",
      "Project documentation",
      "Project management",
      "Construction oversight",
    ],
    image: "/images/p4/proj-gaube.jpg",
    gallery: ["/images/p4/proj-gaube.jpg", "/images/p4/g-gaube2.jpg"],
    featured: true,
  },
  {
    slug: "kitchen-dining-facility-refurbishment",
    title: "Refurbishment of Kitchen & Dining Facility",
    category: "Refurbishment & Interiors",
    location: "Nigeria",
    description:
      "Refurbishment and interior works for a kitchen and dining facility — reworking layout, finishes and services to deliver a functional, well-detailed institutional space.",
    scope: [
      "Interior space planning",
      "Retrofitting & fit-out works",
      "Finishes & detailing",
      "Construction supervision",
      "Project coordination",
    ],
    image: "/images/p4/proj-kitchen.jpg",
    gallery: ["/images/p4/g-naowa1.jpg", "/images/p4/g-naowa2.jpg"],
  },
  {
    slug: "executive-conference-hall-dlbc",
    title: "Executive Conference Hall, DLBC",
    category: "Refurbishment & Interiors",
    location: "Abuja",
    client: "DLBC",
    description:
      "Refurbishment of the DLBC executive conference hall — a fully documented interior architecture commission where every detail was specified and every decision explained, delivering a finished space that exceeded expectations within budget.",
    scope: [
      "Interior architecture & space planning",
      "Retrofitting & fit-out works",
      "Lighting & finishes design",
      "Construction supervision",
      "Project management & coordination",
    ],
    image: "/images/p4/proj-conference.jpg",
    gallery: [
      "/images/p4/g-conf1.jpg",
      "/images/p4/g-conf2.jpg",
      "/images/p4/g-int1.jpg",
      "/images/p4/g-int2.jpg",
    ],
    featured: true,
  },
];

export const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Architecture & New Build",
  "Campus & Site Infrastructure",
  "Project Management",
  "Refurbishment & Interiors",
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
