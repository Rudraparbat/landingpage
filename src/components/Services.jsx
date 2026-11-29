import React from "react";
import PropTypes from "prop-types";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import ServiceCard from "./ServiceCard";
import FilterTabs from "./FilterTabs";
import Reveal from "./Reveal";
import { serviceList, serviceCategories } from "../constants/data";

const Services = ({ activeTab, setActiveTab }) => {
  const filteredServices = activeTab === "All" ? serviceList : serviceList.filter((s) => s.category === activeTab);

  return (
    <section id="services" className="relative section-y">
      <div className="absolute inset-x-0 top-0 h-[420px] -z-10 blueprint-light [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-60" aria-hidden="true" />
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle index="04" label="Our Services" />
          <Reveal delay={0.1}>
            <FilterTabs id="services" label="Filter services" items={serviceCategories} active={activeTab} onChange={setActiveTab} />
          </Reveal>
        </div>

        <motion.div layout className="mt-14 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((s, index) => (
              <ServiceCard key={s.title} title={s.title} desc={s.desc} category={s.category} index={index} number={serviceList.indexOf(s) + 1} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredServices.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted">No services found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

Services.propTypes = {
  activeTab: PropTypes.string.isRequired,
  setActiveTab: PropTypes.func.isRequired,
};

export default Services;
