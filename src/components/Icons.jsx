import React from "react";

const base = {
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const ArrowRight = ({ className = "w-4 h-4" }) => (
  <svg className={className} {...base} strokeWidth={2}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowUpRight = ({ className = "w-4 h-4" }) => (
  <svg className={className} {...base} strokeWidth={2}><path d="M7 17L17 7M8 7h9v9" /></svg>
);
export const ArrowUp = ({ className = "w-4 h-4" }) => (
  <svg className={className} {...base} strokeWidth={2}><path d="M12 19V5M6 11l6-6 6 6" /></svg>
);
export const ChevronDown = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} {...base} strokeWidth={2}><path d="M6 9l6 6 6-6" /></svg>
);
export const ChevronLeft = ({ className = "w-4 h-4" }) => (
  <svg className={className} {...base} strokeWidth={2}><path d="M15 18l-6-6 6-6" /></svg>
);
export const ChevronRight = ({ className = "w-4 h-4" }) => (
  <svg className={className} {...base} strokeWidth={2}><path d="M9 18l6-6-6-6" /></svg>
);
export const SunIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} {...base}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
);
export const MoonIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} {...base}><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" /></svg>
);
export const CloseIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} {...base} strokeWidth={2}><path d="M18 6L6 18M6 6l12 12" /></svg>
);
export const MapPinIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} {...base}><path d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const PhoneIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} {...base}><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" /></svg>
);
export const MailIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} {...base}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
);
export const DocIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} {...base}><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg>
);
export const EyeIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} {...base}><path d="M2.46 12C3.73 7.94 7.52 5 12 5s8.27 2.94 9.54 7c-1.27 4.06-5.06 7-9.54 7S3.73 16.06 2.46 12z" /><circle cx="12" cy="12" r="3" /></svg>
);
export const TargetIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} {...base}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg>
);

/* Service icons, matched to each service title in constants/data.js */
export const ServiceIcon = ({ title, className = "w-6 h-6" }) => {
  const t = title.toLowerCase();
  if (t.includes("civil"))
    return <svg className={className} {...base}><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M3 9h18M3 14h18M9 4v5M15 9v5M9 14v6" /></svg>;
  if (t.includes("interior"))
    return <svg className={className} {...base}><path d="M4 18v-5a2 2 0 012-2h12a2 2 0 012 2v5M2 18h20M6 11V9a2 2 0 012-2h8a2 2 0 012 2v2M5 18v2M19 18v2" /></svg>;
  if (t.includes("tile"))
    return <svg className={className} {...base}><rect x="3" y="3" width="8" height="8" /><rect x="13" y="3" width="8" height="8" /><rect x="3" y="13" width="8" height="8" /><rect x="13" y="13" width="8" height="8" /></svg>;
  if (t.includes("ceiling"))
    return <svg className={className} {...base}><path d="M2 5h20M4 5v3h16V5M8 8v2h8V8M12 10v4M9 18a3 3 0 006 0z" /></svg>;
  if (t.includes("paint"))
    return <svg className={className} {...base}><rect x="3" y="3" width="15" height="6" rx="1" /><path d="M18 6h2a1 1 0 011 1v3a1 1 0 01-1 1h-8v3M10 14h4v7h-4z" /></svg>;
  if (t.includes("wood"))
    return <svg className={className} {...base}><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M12 3v18M9 12h.01M15 12h.01" /></svg>;
  if (t.includes("cctv"))
    return <svg className={className} {...base}><path d="M3 7l13 4-2 5L2 12zM16 11l3 1M14 16l1 3h5M20 15v6" /></svg>;
  if (t.includes("fire"))
    return <svg className={className} {...base}><path d="M12 22c4 0 7-2.7 7-6.5 0-4-3-6.5-4-10.5-2 2-3 4-3 6-1-1-2-2-2.5-3.5C7.5 10 5 12.5 5 15.5 5 19.3 8 22 12 22z" /><path d="M12 22c-1.7 0-3-1.2-3-2.8 0-1.8 1.5-2.7 3-4.7 1.5 2 3 2.9 3 4.7 0 1.6-1.3 2.8-3 2.8z" /></svg>;
  return <svg className={className} {...base}><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" /></svg>;
};
