export const serviceList = [
  {
    title: "All Type of Civil Finishing Work",
    desc:
      "Comprehensive civil finishing solutions including plastering, flooring, wall treatments, and final touches to deliver a polished, ready-to-use space.",
    category: "Civil",
  },
  {
    title: "Interior with Design",
    desc:
      "End-to-end interior design services combining aesthetic vision with functional planning to create beautiful, livable spaces tailored to your lifestyle.",
    category: "Interior",
  },
  {
    title: "Tiles Work",
    desc:
      "Professional tile installation for floors, walls, kitchens, and bathrooms using premium materials and precise craftsmanship for a flawless finish.",
    category: "Civil",
  },
  {
    title: "False Ceiling",
    desc:
      "Custom false ceiling designs including POP, gypsum, and modular ceilings to enhance aesthetics, hide wiring, and improve lighting integration.",
    category: "Interior",
  },
  {
    title: "Putty & Painting",
    desc:
      "Expert wall putty application and premium painting services with a range of finishes and textures for smooth, long-lasting, and vibrant walls.",
    category: "Civil",
  },
  {
    title: "Wooden Work",
    desc:
      "Custom wooden furniture, wardrobes, doors, window frames, and decorative woodwork crafted with quality timber and superior finishing.",
    category: "Interior",
  },
  {
    title: "CCTV Work",
    desc:
      "Complete CCTV surveillance system installation including camera setup, DVR/NVR configuration, cabling, and remote monitoring for security.",
    category: "Security",
  },
  {
    title: "Fire Alarm",
    desc:
      "Fire alarm system installation and maintenance with smoke detectors, heat sensors, and centralized control panels for building safety compliance.",
    category: "Security",
  },
];

export const workCards = [
  {
    tag: "Home",
    title: "Working Process in Interior",
    images: [
      { src: "/interior1.avif", alt: "Modern office interior with desks and lighting" },
      { src: "/interior2.avif", alt: "Open-plan office space with modern design" },
      { src: "/interior3.avif", alt: "Office meeting area with contemporary interior" },
    ],
  },
  {
    tag: "civil work",
    title: "Fire protection in buildings",
    images: [
      { src: "/civil1.avif", alt: "Retail showroom interior with product displays" },
      { src: "/civil4.avif", alt: "Modern retail store interior with shelving" },
      { src: "/civil3.avif", alt: "Showroom lighting and interior finishes" },
    ],
  },
  {
    tag: "Interior",
    title: "After interior design",
    images: [
      { src: "/room2.avif", alt: "Commercial interior renovation with modern finishes" },
      { src: "/room3.avif", alt: "Modern commercial space interior detailing" },
      { src: "/room4.avif", alt: "Contemporary commercial interior space" },
    ],
  },
];

// Filter options for "Our Work" (values match workCards[].tag)
export const workCategories = [
  { label: "All", value: "All" },
  { label: "Home", value: "Home" },
  { label: "Civil Work", value: "civil work" },
  { label: "Interior", value: "Interior" },
];

// Filter options for "Our Services" (derived from serviceList[].category)
export const serviceCategories = [
  "All",
  ...new Set(serviceList.map((s) => s.category)),
].map((c) => ({ label: c, value: c }));
