import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import WorkCard from "./WorkCard";
import FilterTabs from "./FilterTabs";
import Reveal from "./Reveal";
import { ArrowUpRight } from "./Icons";
import { workCards, workCategories } from "../constants/data";

const Work = ({ activeTab, setActiveTab }) => {
  const filteredCards = activeTab === "All" ? workCards : workCards.filter((w) => w.tag === activeTab);

  return (
    <section id="ourwork" className="relative section-y bg-surface-2/60 border-y border-line">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle index="02" label="Civil & Interior Works" />
          <Reveal delay={0.1} className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:items-end lg:flex-col xl:flex-row xl:items-center">
            {setActiveTab && (
              <FilterTabs id="work" label="Filter works" items={workCategories} active={activeTab} onChange={setActiveTab} />
            )}
          </Reveal>
        </div>

        <motion.div layout className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredCards.map((w, i) => (
              <motion.div
                key={w.title}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <WorkCard tag={w.tag} title={w.title} images={w.images} index={workCards.indexOf(w)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-14 flex justify-center">
          <Link to="/gallery" className="btn btn-outline group">
            Gallery
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

Work.propTypes = {
  activeTab: PropTypes.string.isRequired,
  setActiveTab: PropTypes.func,
};

export default Work;
