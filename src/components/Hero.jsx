import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import Picture from "./Picture";
import { ArrowRight } from "./Icons";
import { serviceList } from "../constants/data";

const EASE = [0.2, 0.7, 0.2, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

const Hero = () => {
  return (
    <section id="hero" className="relative isolate overflow-hidden bg-ink text-on-ink">
      {/* Blueprint grid + soft brand glow */}
      <div className="absolute inset-0 -z-10 blueprint [mask-image:radial-gradient(ellipse_at_30%_40%,black_30%,transparent_80%)]" aria-hidden="true" />
      <div className="absolute -top-40 -left-40 -z-10 h-[520px] w-[520px] rounded-full bg-[#1769b8]/25 blur-[120px]" aria-hidden="true" />

      <div className="container-x pt-32 pb-16 md:pt-40 lg:pt-44 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.p {...rise(0.1)} className="eyebrow text-[#74b7f1]">
              BB BENGAL & CO – Commercial Interior Design Experts
            </motion.p>

            <motion.h1
              {...rise(0.2)}
              className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.98] text-[2.75rem] sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
            >
              Developing &amp;{" "}
              <span className="block bg-gradient-to-r from-[#74b7f1] via-[#3d9be9] to-[#8f84f5] bg-clip-text text-transparent pb-2">
                Civil Construction
              </span>
            </motion.h1>

            <motion.p {...rise(0.35)} className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-on-ink-muted">
              Smart interior solutions for modern businesses—designed to enhance functionality, aesthetics, and brand identity.
            </motion.p>

            <motion.div {...rise(0.5)} className="mt-10 flex flex-wrap gap-3">
              <a href="#contact" className="btn btn-primary">
                Talk to us
                <ArrowRight className="btn-arrow w-4 h-4" />
              </a>
              <a href="#services" className="btn btn-outline-ink">
                View services
              </a>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="corner-marks mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5] overflow-hidden rounded-[6px] ring-1 ring-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
                <Picture
                  src="/civil1.avif"
                  alt="Commercial interior design and civil engineering concept"
                  priority
                  width="963"
                  height="1280"
                  className="absolute inset-0"
                  imgClassName="h-full w-full object-cover animate-[heroZoom_18s_ease-out_both]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Services ticker (titles from the services list) */}
      <div className="relative border-t border-white/10 bg-white/[0.02] overflow-hidden" aria-hidden="true">
        <div className="flex w-max animate-marquee py-5 hover:[animation-play-state:paused]">
          {[...serviceList, ...serviceList].map((s, i) => (
            <span key={i} className="flex items-center gap-6 px-6 font-display text-sm sm:text-base font-semibold uppercase tracking-[0.18em] text-white/55 whitespace-nowrap">
              {s.title}
              <span className="h-1.5 w-1.5 rotate-45 bg-[#3d9be9]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
