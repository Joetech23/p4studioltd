import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { IconCompass, IconLeaf, IconShield } from "@/components/icons";

const pillars = [
  {
    Icon: IconCompass,
    title: "Context First",
    body: "Every design is handled uniquely in respect of the client's brief, budget and a sustainable solution — never a template.",
  },
  {
    Icon: IconShield,
    title: "Function as Foundation",
    body: "Efficient spatial planning that meets the timeless criteria of functionality, structural integrity, economy and aesthetics.",
  },
  {
    Icon: IconLeaf,
    title: "Environmental Responsiveness",
    body: "Wellness and comfort are designed in — responding to climate, culture, emerging technology and a genuine sense of place.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-pad">
      <div className="container-max grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/p4/gallery-02.jpg"
              alt="Architectural project delivered by P4 Studio Limited, Abuja"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          {/* floating accent card */}
          <div className="absolute -bottom-6 -right-2 hidden max-w-[230px] rounded-2xl bg-gold p-6 shadow-gold sm:block lg:-right-6">
            <p className="font-heading text-3xl font-extrabold text-white">94%</p>
            <p className="mt-1 text-sm font-medium text-white/90">
              Principal-led oversight across every stage of delivery.
            </p>
          </div>
        </Reveal>

        <div>
          <span className="eyebrow">Why P4 Studio</span>
          <Reveal>
            <h2 className="display-2 mt-5">
              Built on rigour. Defined by detail.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="lede mt-5">
              We&rsquo;re more than a design office. We evolve holistic design
              solutions that satisfy each client&rsquo;s needs to the highest
              ethical and professional standards — vision grounded in technical
              rigour.
            </p>
          </Reveal>

          <RevealGroup className="mt-10 space-y-6">
            {pillars.map(({ Icon, title, body }) => (
              <Reveal
                key={title}
                className="flex gap-5 rounded-2xl p-4 transition-colors hover:bg-cloud"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-navy">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal-light">
                    {body}
                  </p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
