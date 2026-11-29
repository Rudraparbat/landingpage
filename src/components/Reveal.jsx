import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";

const EASE = [0.2, 0.7, 0.2, 1];

/**
 * Scroll-triggered fade/slide reveal.
 * Reduced-motion users get no transform animation (handled globally by
 * <MotionConfig reducedMotion="user"> in App).
 */
const Reveal = ({ as = "div", delay = 0, y = 28, x = 0, duration = 0.8, amount = 0.2, className, children, ...rest }) => {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  );
};

Reveal.propTypes = {
  as: PropTypes.string,
  delay: PropTypes.number,
  y: PropTypes.number,
  x: PropTypes.number,
  duration: PropTypes.number,
  amount: PropTypes.number,
  className: PropTypes.string,
  children: PropTypes.node,
};

export default Reveal;
