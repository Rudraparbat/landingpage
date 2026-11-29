import React from "react";
import PropTypes from "prop-types";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { ServiceIcon } from "./Icons";

const ServiceCard = React.forwardRef(({ title, desc, category, index = 0, number }, ref) => (
  <motion.article
    ref={ref}
    layout
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.97 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
    className="group relative flex h-full flex-col border-r border-b border-line bg-surface p-7 sm:p-8 transition-colors duration-500 hover:bg-bg"
  >
    {/* Top accent line on hover */}
    <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />

    <div className="flex items-start justify-between">
      <span className="grid h-14 w-14 place-items-center rounded-[4px] border border-line bg-brand-soft text-brand transition-all duration-500 group-hover:bg-brand group-hover:text-white group-hover:border-brand group-hover:-translate-y-1">
        <ServiceIcon title={title} className="w-6 h-6" />
      </span>
      {number ? (
        <span className="font-display text-sm font-bold tabular-nums text-muted/60">{String(number).padStart(2, "0")}</span>
      ) : null}
    </div>

    <h3 className="mt-8 font-display text-xl font-bold leading-snug tracking-tight text-fg transition-colors duration-300 group-hover:text-brand">
      {title}
    </h3>
    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{desc}</p>

    {category ? (
      <span className="mt-auto pt-6 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted/80">{category}</span>
    ) : null}
  </motion.article>
));

ServiceCard.displayName = "ServiceCard";

ServiceCard.propTypes = {
  title: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
  category: PropTypes.string,
  index: PropTypes.number,
  number: PropTypes.number,
};

export default ServiceCard;
