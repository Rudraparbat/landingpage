import React from "react";
import PropTypes from "prop-types";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

/** Segmented filter control with an animated active indicator. */
const FilterTabs = ({ items, active, onChange, label, id }) => (
  <div role="group" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-[6px] border border-line bg-surface p-1">
    {items.map((item) => {
      const isActive = active === item.value;
      return (
        <button
          key={item.value}
          type="button"
          onClick={() => onChange(item.value)}
          aria-pressed={isActive}
          className={`relative px-4 py-2 text-sm font-semibold rounded-[4px] transition-colors duration-300 ${
            isActive ? "text-white" : "text-muted hover:text-fg"
          }`}
        >
          {isActive && (
            <motion.span
              layoutId={`${id}-pill`}
              className="absolute inset-0 rounded-[4px] bg-brand"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          )}
          <span className="relative">{item.label}</span>
        </button>
      );
    })}
  </div>
);

FilterTabs.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string, value: PropTypes.string })).isRequired,
  active: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  label: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
};

export default FilterTabs;
