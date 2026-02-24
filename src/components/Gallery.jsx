import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./SectionTitle";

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
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section id="gallery" className="relative py-20 px-4 overflow-hidden bg-slate-50 dark:bg-[#020617]">
      {/* Background Decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -z-10 animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto">
        <SectionTitle label="Project Gallery" />
        <p className="text-center text-slate-600 dark:text-slate-400 mt-4 max-w-2xl mx-auto mb-12">
          Explore our portfolio of completed projects, showcasing our commitment to quality and excellence in every detail.
        </p>

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer overflow-hidden rounded-2xl border border-white/20 shadow-lg"
              onClick={() => setSelectedImg(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                <p className="text-white font-semibold text-lg mb-1">{img.alt}</p>
                <div className="flex items-center gap-2 text-blue-200 text-xs mb-4">
                  <span>{img.location}</span>
                  <span>•</span>
                  <span>{img.date}</span>
                </div>
                <span className="text-white text-xs font-medium px-4 py-1.5 border border-white/40 rounded-full backdrop-blur-md">
                  View Project
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
            onClick={() => setSelectedImg(null)}
          >
            <motion.button
              className="absolute top-6 right-6 text-white text-4xl hover:text-blue-400 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedImg(null)}
            >
              &times;
            </motion.button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImg.src}
                alt={selectedImg.alt}
                className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl border border-white/10"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent rounded-b-xl">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <h3 className="text-white text-2xl font-bold">{selectedImg.alt}</h3>
                    <p className="text-blue-200 text-sm mt-1">{selectedImg.location}</p>
                  </div>
                  <p className="text-slate-400 text-sm font-medium">{selectedImg.date}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
