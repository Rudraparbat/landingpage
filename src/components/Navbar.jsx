import React from "react";
import PropTypes from "prop-types";
import { Link, useLocation } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import SocialBar from "./SocialBar";
import useTheme from "../hooks/useTheme";
import { workCategories, serviceCategories } from "../constants/data";
import { ArrowRight, ChevronDown, CloseIcon, MoonIcon, SunIcon } from "./Icons";

const SECTION_IDS = ["hero", "about", "ourwork", "services", "contact"];

/** Hash link that routes back to the home page when used from /gallery. */
const NavLink = ({ href, onHome, children, ...props }) =>
  onHome ? (
    <a href={href} {...props}>
      {children}
    </a>
  ) : (
    <Link to={`/${href}`} {...props}>
      {children}
    </Link>
  );

NavLink.propTypes = {
  href: PropTypes.string.isRequired,
  onHome: PropTypes.bool,
  children: PropTypes.node,
};

const Dropdown = ({ label, href, items, onSelect, onHome, linkClass, active }) => (
  <div className="relative group">
    <NavLink
      href={href}
      onHome={onHome}
      onClick={() => onSelect("All")}
      className={`${linkClass} inline-flex items-center gap-1.5`}
      aria-haspopup="true"
      aria-current={active ? "true" : undefined}
    >
      {label}
      <ChevronDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
    </NavLink>
    <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3 w-52 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-300 z-50">
      <ul className="card overflow-hidden py-2 shadow-2xl shadow-black/20">
        {items.map((cat) => (
          <li key={cat.value}>
            <NavLink
              href={href}
              onHome={onHome}
              onClick={() => onSelect(cat.value)}
              className="group/item flex items-center justify-between px-4 py-2.5 text-sm font-medium text-muted hover:text-fg hover:bg-brand-soft transition-colors"
            >
              {cat.label}
              <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-300 text-brand" />
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

Dropdown.propTypes = {
  label: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string, value: PropTypes.string })).isRequired,
  onSelect: PropTypes.func.isRequired,
  onHome: PropTypes.bool,
  linkClass: PropTypes.string,
  active: PropTypes.bool,
};

const Navbar = ({ setActiveWorkFilter, setActiveServiceFilter }) => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("hero");
  const location = useLocation();
  const isGalleryPage = location.pathname === "/gallery";
  const onHome = !isGalleryPage;

  const setWork = React.useCallback((v) => setActiveWorkFilter && setActiveWorkFilter(v), [setActiveWorkFilter]);
  const setService = React.useCallback((v) => setActiveServiceFilter && setActiveServiceFilter(v), [setActiveServiceFilter]);

  // Solid header once the page is scrolled
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  React.useEffect(() => {
    if (!onHome) return undefined;
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  // Lock scroll + close on Escape while the mobile menu is open
  React.useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setMobileMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Over the dark page header (home hero / gallery header, top of page) the header is transparent with light text.
  const overHero = !scrolled && !mobileMenuOpen;

  const linkBase = "relative py-2 text-[0.9rem] font-semibold transition-colors duration-300";
  const linkColor = (active) =>
    overHero
      ? active
        ? "text-white"
        : "text-white/70 hover:text-white"
      : active
      ? "text-fg"
      : "text-muted hover:text-fg";
  const underline = (active) =>
    `after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:bg-brand after:transition-all after:duration-300 ${
      active ? "after:w-full" : "after:w-0 hover:after:w-full"
    }`;
  const navClass = (id) => {
    const active = onHome && activeSection === id;
    return `${linkBase} ${linkColor(active)} ${underline(active)}`;
  };

  const iconBtn = `grid place-items-center h-10 w-10 rounded-[4px] border transition-all duration-300 ${
    overHero ? "border-white/20 text-white hover:bg-white/10" : "border-line-strong text-fg hover:border-brand hover:text-brand"
  }`;

  const mobileItems = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Our Work", href: "#ourwork", onClick: () => setWork("All") },
    { label: "Services", href: "#services", onClick: () => setService("All") },
    { label: "Gallery", to: "/gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        overHero
          ? "bg-transparent border-b border-white/0"
          : "bg-bg/95 backdrop-blur-xl border-b border-line shadow-[0_8px_30px_-20px_rgba(0,0,0,0.35)]"
      }`}
    >
      <nav aria-label="Primary" className="container-x flex items-center justify-between h-[72px]">
        <Link to="/" className="flex items-center gap-3 group" aria-label="BB BENGAL & CO, home">
          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[4px] bg-white ring-1 ring-black/5 shadow-sm">
            <picture>
              <source srcSet="/logo.avif" type="image/avif" />
              <source srcSet="/logo.webp" type="image/webp" />
              <img
                src="/logo.png"
                alt="BB BENGAL & CO logo"
                width="44"
                height="44"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </picture>
          </span>
          <span
            className={`font-display font-extrabold tracking-tight text-lg sm:text-xl leading-none transition-colors duration-300 ${
              overHero ? "text-white" : "text-fg"
            }`}
          >
            BB BENGAL & CO
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden xl:flex items-center gap-8">
          <NavLink href="#hero" onHome={onHome} className={navClass("hero")}>
            Home
          </NavLink>
          <NavLink href="#about" onHome={onHome} className={navClass("about")}>
            About
          </NavLink>
          <Dropdown
            label="Our Work"
            href="#ourwork"
            items={workCategories}
            onSelect={setWork}
            onHome={onHome}
            linkClass={navClass("ourwork")}
            active={onHome && activeSection === "ourwork"}
          />
          <Dropdown
            label="Services"
            href="#services"
            items={serviceCategories}
            onSelect={setService}
            onHome={onHome}
            linkClass={navClass("services")}
            active={onHome && activeSection === "services"}
          />
          <Link
            to="/gallery"
            className={`${linkBase} ${linkColor(isGalleryPage)} ${underline(isGalleryPage)}`}
            aria-current={isGalleryPage ? "page" : undefined}
          >
            Gallery
          </Link>
          <NavLink href="#contact" onHome={onHome} className={navClass("contact")}>
            Contact
          </NavLink>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light" : "Switch to dark"}
            onClick={toggleTheme}
            className={iconBtn}
          >
            {theme === "dark" ? <MoonIcon /> : <SunIcon />}
          </button>
          <NavLink href="#contact" onHome={onHome} className="hidden xl:inline-flex btn btn-primary !py-2.5 !px-5">
            Get in touch
            <ArrowRight className="btn-arrow w-4 h-4" />
          </NavLink>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className={`xl:hidden ${iconBtn}`}
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${mobileMenuOpen ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-current transition-opacity duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${mobileMenuOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 72px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
            className="xl:hidden overflow-hidden border-t border-line bg-bg"
          >
            <div className="container-x flex h-full flex-col justify-between py-8 overflow-y-auto">
              <ul className="space-y-1">
                {mobileItems.map((item, i) => {
                  const active = item.to ? isGalleryPage : onHome && activeSection === item.href?.slice(1);
                  const cls = `flex items-center justify-between py-3.5 border-b border-line font-display text-2xl font-bold tracking-tight transition-colors ${
                    active ? "text-brand" : "text-fg hover:text-brand"
                  }`;
                  return (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + i * 0.05, duration: 0.4 }}
                    >
                      {item.to ? (
                        <Link to={item.to} onClick={() => setMobileMenuOpen(false)} className={cls}>
                          {item.label}
                          <span className="text-xs font-sans font-semibold text-muted tabular-nums">0{i + 1}</span>
                        </Link>
                      ) : (
                        <NavLink
                          href={item.href}
                          onHome={onHome}
                          onClick={() => {
                            item.onClick?.();
                            setMobileMenuOpen(false);
                          }}
                          className={cls}
                        >
                          {item.label}
                          <span className="text-xs font-sans font-semibold text-muted tabular-nums">0{i + 1}</span>
                        </NavLink>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-8">
                <SocialBar />
                <NavLink href="#contact" onHome={onHome} onClick={() => setMobileMenuOpen(false)} className="btn btn-primary">
                  Get in touch
                  <ArrowRight className="btn-arrow w-4 h-4" />
                </NavLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

Navbar.propTypes = {
  setActiveWorkFilter: PropTypes.func,
  setActiveServiceFilter: PropTypes.func,
};

export default Navbar;
