import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconQuote, IconStar } from "@/components/icons";

const testimonials = [
  {
    quote:
      "Working with P4 Studio on our project office in Mowe was straightforward and professional. They delivered on time, communicated clearly, and produced documentation that our contractors could actually build from.",
    name: "Project Director",
    role: "DLICC Mowe",
  },
  {
    quote:
      "P4 Studio brought a level of professionalism to our conference hall refurbishment that we had not experienced before. Every detail was documented, every decision was explained, and the finished space exceeded what we imagined was possible within our budget.",
    name: "Facilities Director",
    role: "DLBC Abuja",
  },
];

export function Testimonials() {
  return (
    <section className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="Client Stories"
          title="Trusted by the people we deliver for."
          align="center"
        />
        <RevealGroup className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <Reveal
              key={t.name}
              as="article"
              className="card relative flex flex-col p-8"
            >
              <IconQuote className="h-9 w-9 text-gold/30" />
              <div className="mt-4 flex text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar key={i} className="h-4 w-4" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-charcoal-light">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-cloud-dark pt-5">
                <p className="font-heading font-bold text-navy">{t.name}</p>
                <p className="text-sm text-charcoal-light">{t.role}</p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
