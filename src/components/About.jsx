import React from "react";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import Picture from "./Picture";

// Key facts restated from the About copy below, set as a visual summary.
const facts = [
  { value: "2019", label: "Established" },
  { value: "India", label: "Projects across" },
  { value: "Large-scale", label: "Developments" },
];

const About = () => {
  return (
    <section id="about" className="relative section-y overflow-hidden">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Image composition */}
        <Reveal className="relative lg:col-span-6 order-2 lg:order-1" y={40}>
          <div className="relative mr-10 sm:mr-20">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[6px] bg-surface-2">
              <Picture
                src="/civil3.avif"
                alt="Commercial Building Facade"
                width="963"
                height="1280"
                className="absolute inset-0"
                imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
            </div>
            <div className="group absolute -bottom-10 -right-10 sm:-right-20 w-1/2 aspect-[4/3] overflow-hidden rounded-[6px] border-[6px] border-bg shadow-2xl shadow-black/20 bg-surface-2">
              <Picture
                src="/civil2.avif"
                alt="Industrial Structure"
                width="1280"
                height="963"
                className="absolute inset-0"
                imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
            </div>
            {/* Established badge */}
            <div className="absolute -top-6 -left-4 sm:-left-6 bg-brand text-white px-5 py-4 rounded-[4px] shadow-xl shadow-brand/30">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] opacity-80">Est.</p>
              <p className="font-display text-3xl font-extrabold leading-none mt-1">2019</p>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="lg:col-span-6 order-1 lg:order-2">
          <SectionTitle index="01" label="About us" />

          <Reveal delay={0.1} className="mt-8 space-y-6">
            <p className="text-xl sm:text-2xl leading-snug text-fg font-medium">
              <strong className="font-extrabold text-brand">BB BENGAL & CO</strong> is a renowned Construction Leader established in{" "}
              <span className="font-bold">2019</span>, known for significant projects across India.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-muted">
              We focus on large-scale developments with a steadfast emphasis on{" "}
              <span className="text-fg font-semibold underline decoration-brand/40 decoration-2 underline-offset-4">quality</span> and{" "}
              <span className="text-fg font-semibold underline decoration-brand/40 decoration-2 underline-offset-4">professionalism</span>, ensuring every
              structure stands as a testament to our engineering excellence.
            </p>
          </Reveal>

          <Reveal delay={0.2} as="dl" className="mt-12 grid grid-cols-3 border-t border-line">
            {facts.map((f, i) => (
              <div key={f.label} className={`pt-6 ${i > 0 ? "pl-4 sm:pl-6 border-l border-line" : ""}`}>
                <dt className="text-[0.68rem] sm:text-xs font-bold uppercase tracking-[0.16em] text-muted">{f.label}</dt>
                <dd className="mt-2 font-display text-xl sm:text-3xl font-extrabold tracking-tight text-fg">{f.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
