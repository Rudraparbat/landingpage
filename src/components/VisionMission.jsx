import React from "react";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { EyeIcon, TargetIcon } from "./Icons";

const missionItems = [
  {
    title: "Building with Precision",
    desc: "Executing complex civil foundations that stand the test of time.",
  },
  {
    title: "Integrating Intelligence",
    desc: "Implementing advanced electrical, CCTV, and telecom infrastructures that create smarter, safer environments.",
  },
  {
    title: "Designing with Elegance",
    desc: "Crafting immersive interiors—from sophisticated false ceilings to artisanal paint finishes—that reflect the unique identity of every project.",
  },
  {
    title: "Delivering with Integrity",
    desc: "Operating as a high-performance team that prioritizes transparency, technical skill, and client-centric innovation to ensure every project is built better, from the ground up.",
  },
];

const VisionMission = () => {
  return (
    <section id="vision-mission" className="relative isolate overflow-hidden bg-ink text-on-ink section-y">
      <div className="absolute inset-0 -z-10 blueprint [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
      <div className="absolute -right-40 top-1/3 -z-10 h-[460px] w-[460px] rounded-full bg-[#4a3db5]/20 blur-[120px]" aria-hidden="true" />

      <div className="container-x">
        <SectionTitle index="03" label="Our Vision & Mission" tone="ink" />

        {/* Vision */}
        <Reveal delay={0.1} className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-12 border-t border-white/10 pt-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-[4px] bg-[#3d9be9]/15 text-[#74b7f1] ring-1 ring-[#3d9be9]/30">
                <EyeIcon />
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Vision Statement</h3>
            </div>
          </div>
          <blockquote className="lg:col-span-8 relative">
            <span className="absolute -left-2 -top-8 font-display text-8xl leading-none text-[#3d9be9]/25 select-none" aria-hidden="true">
              &ldquo;
            </span>
            <p className="relative text-lg sm:text-xl lg:text-2xl leading-relaxed font-medium text-white/90">
              &quot;To be the definitive global benchmark for integrated building solutions, where architectural strength meets aesthetic brilliance. We envision a future
              where every structure we touch becomes a landmark of quality, seamlessly uniting robust civil engineering with intelligent technology and visionary interior
              artistry to redefine the modern living and commercial landscape.&quot;
            </p>
          </blockquote>
        </Reveal>

        {/* Mission */}
        <div className="mt-20 grid gap-8 lg:grid-cols-12 lg:gap-12 border-t border-white/10 pt-12">
          <Reveal className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-[4px] bg-[#7c6ff0]/15 text-[#a59cf6] ring-1 ring-[#7c6ff0]/30">
                <TargetIcon />
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Mission Statement</h3>
            </div>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-on-ink-muted">
              Our mission is to empower our clients through a masterful fusion of diverse disciplines. We are committed to delivering large-scale excellence by:
            </p>
          </Reveal>

          <ul className="lg:col-span-8 grid gap-px overflow-hidden rounded-[6px] bg-white/10 sm:grid-cols-2">
            {missionItems.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={0.1 + i * 0.08}
                className="group relative bg-ink-2 p-7 sm:p-8 transition-colors duration-500 hover:bg-[#121c2c]"
              >
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#3d9be9] to-[#7c6ff0] transition-transform duration-500 group-hover:scale-x-100" />
                <span className="font-display text-sm font-bold tabular-nums text-[#74b7f1]">{String(i + 1).padStart(2, "0")}</span>
                <strong className="mt-4 block font-display text-xl font-bold tracking-tight text-white">{item.title}</strong>
                <span className="mt-3 block leading-relaxed text-on-ink-muted">{item.desc}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
