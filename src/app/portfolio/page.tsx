import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { ClosingCTA } from "@/components/home/ClosingCTA";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Projects — Architecture & Delivery Portfolio",
  alternates: { canonical: "/portfolio" },
  description:
    "Selected projects by P4 Studio Limited: camp ground development in South Africa, DLHS campus security infrastructure, the Gaube office complex, the DLBC executive conference hall, and more across architecture, planning, project management and interiors.",
};

// ItemList structured data — tells Google about each project.
const projectsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Projects by P4 Studio Limited",
  numberOfItems: projects.length,
  itemListElement: projects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "CreativeWork",
      name: p.title,
      about: `${p.category} project`,
      locationCreated: { "@type": "Place", name: p.location },
      ...(p.year ? { dateCreated: p.year } : {}),
      creator: { "@id": `${site.url}/#organization` },
    },
  })),
};

export default function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
      />
      <PageHero
        eyebrow="Our Projects"
        title="Projects that speak for themselves."
        subtitle="Each project clearly identifies the scope of services, client type and our involvement — across architecture, planning, project management and interiors."
        image="/images/p4/gallery-04.jpg"
        crumb="Projects"
      />

      <section className="section-pad">
        <div className="container-max">
          <PortfolioGrid />
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
