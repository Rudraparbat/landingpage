import React from "react";
import PropTypes from "prop-types";
import Reveal from "./Reveal";

/**
 * Section heading: small numbered index + the section label set large.
 * `tone="ink"` is for the always-dark ink panels.
 */
const SectionTitle = ({ label, index, align = "left", tone = "default", className = "" }) => {
  const centered = align === "center";
  const onInk = tone === "ink";
  return (
    <Reveal className={`${centered ? "text-center" : ""} ${className}`}>
      {index && (
        <span className={`eyebrow tabular-nums ${onInk ? "text-[#74b7f1]" : ""}`} aria-hidden="true">
          {index}
        </span>
      )}
      <h2
        className={`${index ? "mt-4" : ""} font-display font-bold tracking-tight leading-[1.05] text-[2.25rem] sm:text-5xl lg:text-[3.5rem] ${
          onInk ? "text-on-ink" : "text-fg"
        }`}
      >
        {label}
      </h2>
    </Reveal>
  );
};

SectionTitle.propTypes = {
  label: PropTypes.string.isRequired,
  index: PropTypes.string,
  align: PropTypes.oneOf(["left", "center"]),
  tone: PropTypes.oneOf(["default", "ink"]),
  className: PropTypes.string,
};

export default SectionTitle;
