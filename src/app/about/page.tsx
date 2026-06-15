import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { StatsStrip } from "@/components/home/StatsStrip";
import {
  IconArrowUpRight,
  IconCompass,
  IconLeaf,
  IconShield,
  IconCheck,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "About Us",
  alternates: { canonical: "/about" },
  description:
    "Learn about P4 Studio Limited — a design and project delivery practice in Abuja providing architecture, planning, project management and interior architecture, with direct senior-level involvement on every commission.",
};

const values = [
  {
    Icon: IconCompass,
    title: "Context First",
    body: "Every design responds uniquely to the client's brief, budget and a sustainable solution.",
  },
  {
    Icon: IconCheck,
    title: "Function as Foundation",
    body: "Functionality, structural integrity, economy and aesthetics — held in balance, every time.",
  },
  {
    Icon: IconShield,
    title: "Cost Awareness",
    body: "Designed around the client's budget, procurement efficiency and timely delivery.",
  },
  {
    Icon: IconLeaf,
    title: "Environmental Responsiveness",
    body: "Wellness and comfort in response to climate, culture, technology and sense of place.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A practice built on rigour, experience and excellence."
        subtitle="P4 Studio Limited is a design and project delivery practice in Abuja — providing practical, sustainable architecture and engineering solutions where rigour meets vision."
        image="/images/p4/gallery-03.jpg"
        crumb="About"
      />

      {/* Story */}
      <section className="section-pad">
        <div className="container-max grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative order-2 overflow-hidden rounded-3xl lg:order-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/p4/gallery-01.jpg"
              alt="Architectural work by P4 Studio Limited, Abuja"
              className="aspect-[4/3] w-full object-cover"
            />
          </Reveal>
          <div className="order-1 lg:order-2">
            <span className="eyebrow">Our Story</span>
            <Reveal>
              <h2 className="display-2 mt-5">
                A design partner Nigeria can build on.
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="lede mt-5 space-y-4">
                <p>
                  P4 Studio Limited is a registered design and project delivery
                  practice, founded on robust technical knowledge, practical
                  experience and a commitment to excellence in project delivery.
                </p>
                <p>
                  From our base in Abuja, we provide up-to-date, practical and
                  sustainable architectural and engineering solutions —
                  architecture, planning, project management and interior
                  architecture, all under one roof, from concept to completion.
                </p>
                <p>
                  What sets us apart is{" "}
                  <span className="font-semibold text-navy">
                    direct principal oversight
                  </span>{" "}
                  on every commission — senior-level involvement from the first
                  consultation through to post-completion.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/portfolio" className="btn-navy mt-8">
                See our work
                <IconArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <StatsStrip />

      {/* Mission & Vision */}
      <section className="section-pad bg-cloud">
        <div className="container-max grid gap-6 md:grid-cols-2">
          <Reveal className="card p-10">
            <span className="eyebrow">Our Mission</span>
            <p className="mt-5 font-heading text-2xl font-bold leading-snug text-navy">
              To evolve holistic design solutions that satisfy the needs of our
              clients with the highest ethical and professional standards — from
              concept to completion.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="card bg-navy p-10 text-white">
            <span className="eyebrow text-gold">Our Vision</span>
            <p className="mt-5 font-heading text-2xl font-bold leading-snug text-white">
              To be a trusted design and project delivery practice — where
              robust technical rigour meets vision, and every commission is
              delivered with direct senior oversight.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad">
        <div className="container-max">
          <SectionHeading
            eyebrow="What Drives Us"
            title="The values behind every project."
            align="center"
          />
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ Icon, title, body }) => (
              <Reveal
                key={title}
                className="group rounded-2xl border border-cloud-dark p-8 transition-all hover:border-gold hover:shadow-card"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-gold">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-heading text-lg font-bold text-navy">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-light">
                  {body}
                </p>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
