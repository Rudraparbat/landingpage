import React from "react";
import PropTypes from "prop-types";

/** Strip the extension and return AVIF/WebP siblings + JPEG fallback in /public. */
// eslint-disable-next-line react-refresh/only-export-components
export const deriveFormats = (path) => {
  if (!path) return { avif: null, webp: null, fallback: path };
  const base = path.replace(/\.(jpg|jpeg|png|avif|webp)$/i, "");
  return { avif: `${base}.avif`, webp: `${base}.webp`, fallback: `${base}.jpeg` };
};

/** <picture> with AVIF → WebP → JPEG fallbacks. */
const Picture = ({ src, alt, className, imgClassName, priority = false, fallback, ...imgProps }) => {
  const f = deriveFormats(src);
  return (
    <picture className={className}>
      <source srcSet={f.avif} type="image/avif" />
      <source srcSet={f.webp} type="image/webp" />
      <img
        src={fallback || f.fallback}
        alt={alt}
        className={imgClassName}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        {...imgProps}
      />
    </picture>
  );
};

Picture.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
  imgClassName: PropTypes.string,
  priority: PropTypes.bool,
  fallback: PropTypes.string,
};

export default Picture;
