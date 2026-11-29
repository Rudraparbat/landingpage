import React, { useCallback, useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import Picture from "./Picture";
import { ArrowUpRight, ChevronLeft, ChevronRight, CloseIcon } from "./Icons";

const galleryImages = [
  { src: "/civil1.avif", alt: "Modern Office Complex", date: "Oct 2025", location: "Kolkata, WB" },
  { src: "/civil2.avif", alt: "Industrial Structure", date: "Dec 2025", location: "Howrah, WB" },
  { src: "/civil3.avif", alt: "Commercial Building Facade", date: "Jan 2026", location: "Salt Lake, Sector V" },
  { src: "/civil4.avif", alt: "Structural Reinforcement", date: "Nov 2025", location: "New Town, Rajarhat" },
  { src: "/civil5.avif", alt: "Warehouse Construction", date: "Feb 2026", location: "Durgapur, WB" },
  { src: "/interior1.avif", alt: "Luxury Living Room", date: "Sep 2025", location: "South City, Kolkata" },
  { src: "/interior2.avif", alt: "Minimalist Bedroom", date: "Oct 2025", location: "Lake Town, WB" },
  { src: "/interior3.avif", alt: "Modern Kitchen Design", date: "Nov 2025", location: "Ballygunge, Kolkata" },
  { src: "/interior4.avif", alt: "Executive Office Interior", date: "Jan 2026", location: "Park Street, Kolkata" },
  { src: "/interior5.avif", alt: "Stylish Dining Area", date: "Feb 2026", location: "Alipore, Kolkata" },
  { src: "/room1.avif", alt: "Master Suite Makeover", date: "Aug 2025", location: "Tollygunge, WB" },
  { src: "/room2.avif", alt: "Guest Room Transformation", date: "Oct 2025", location: "Behala, Kolkata" },
  { src: "/room3.avif", alt: "Kids Bedroom Design", date: "Dec 2025", location: "Garia, Kolkata" },
  { src: "/room4.avif", alt: "Home Office Setup", date: "Jan 2026", location: "Dum Dum, WB" },
  { src: "/room5.avif", alt: "Compact Apartment Interior", date: "Feb 2026", location: "Kasba, Kolkata" },
];

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const selectedImg = selectedIndex === null ? null : galleryImages[selectedIndex];

  const close = useCallback(() => setSelectedIndex(null), []);
  const step = useCallback(
    (d) => setSelectedIndex((i) => (i === null ? i : (i + d + galleryImages.length) % galleryImages.length)),
    []
  );

  // Keyboard controls + scroll lock while the lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex, close, step]);

  const ctrl =
    "grid place-items-center h-12 w-12 rounded-[4px] border border-white/20 text-white transition-all duration-300 hover:bg-white hover:text-ink";

  return (
    <section id="gallery" className="relative">
      {/* Page header */}
      <div className="relative isolate overflow-hidden bg-ink text-on-ink">
        <div className="absolute inset-0 -z-10 blueprint [mask-image:radial-gradient(ellipse_at_30%_50%,black_30%,transparent_80%)]" aria-hidden="true" />
        <div className="absolute -top-40 -left-40 -z-10 h-[460px] w-[460px] rounded-full bg-[#1769b8]/25 blur-[120px]" aria-hidden="true" />
        <div className="container-x pt-36 pb-16 md:pt-44 md:pb-20">
          <SectionTitle label="Project Gallery" tone="ink" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-ink-muted">
              Explore our portfolio of completed projects, showcasing our commitment to quality and excellence in every detail.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Masonry grid */}
      <div className="container-x section-y !pt-14">
        <ul className="columns-1 sm:columns-2 lg:columns-3 gap-5 [&>li]:mb-5">
          {galleryImages.map((img, index) => (
            <motion.li
              key={img.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="group relative block w-full overflow-hidden rounded-[6px] bg-surface-2 text-left"
                aria-label={`View ${img.alt}, ${img.location}, ${img.date}`}
              >
                <Picture
                  src={img.src}
                  alt={img.alt}
                  imgClassName="block w-full h-auto transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div className="translate-y-1 transition-transform duration-500 group-hover:translate-y-0">
                    <p className="font-display text-lg font-bold text-white">{img.alt}</p>
                    <p className="mt-1 text-xs font-medium text-white/70">
                      {img.location} <span aria-hidden="true">•</span> {img.date}
                    </p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[4px] bg-white text-slate-900 opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    <ArrowUpRight />
                  </span>
                </div>
                <span className="sr-only">View Project</span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={selectedImg.alt}
          >
            <div className="flex items-center justify-between p-4 sm:p-6 text-white" onClick={(e) => e.stopPropagation()}>
              <span className="text-sm font-semibold tabular-nums text-white/70">
                {String(selectedIndex + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}
              </span>
              <button type="button" onClick={close} aria-label="Close" className={ctrl} autoFocus>
                <CloseIcon />
              </button>
            </div>

            <div className="relative flex flex-1 min-h-0 items-center justify-center px-4 sm:px-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImg.src}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                  className="relative max-h-full max-w-5xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Picture
                    src={selectedImg.src}
                    alt={selectedImg.alt}
                    loading="eager"
                    imgClassName="max-h-[calc(100dvh-220px)] w-auto max-w-full object-contain rounded-[6px]"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous image"
                className={`${ctrl} absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 hidden sm:grid`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next image"
                className={`${ctrl} absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 hidden sm:grid`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-end justify-between gap-4 p-4 sm:p-8" onClick={(e) => e.stopPropagation()}>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">{selectedImg.alt}</h3>
                <p className="mt-1 text-sm text-[#74b7f1]">{selectedImg.location}</p>
              </div>
              <div className="flex items-center gap-3">
                <p className="text-sm font-medium text-white/60">{selectedImg.date}</p>
                <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={`${ctrl} sm:hidden`}>
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next image" className={`${ctrl} sm:hidden`}>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
