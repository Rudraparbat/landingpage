import React from "react";
import { Link, useLocation } from "react-router-dom";
import { SocialBar } from "./";
import useTheme from "../hooks/useTheme";

const Navbar = ({ setActiveWorkFilter, setActiveServiceFilter }) => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const isGalleryPage = location.pathname === "/gallery";

  const workCats = [
    { label: "All", value: "All" },
    { label: "Home", value: "Home" },
    { label: "Civil Work", value: "civil work" },
    { label: "Interior", value: "Interior" }
  ];

  const serviceCats = [
    { label: "All", value: "All" },
    { label: "Residential", value: "Residential" },
    { label: "Modular", value: "Modular" },
    { label: "Renovation", value: "Renovation" }
  ];

  const NavLink = ({ href, children, ...props }) => {
    const isExternal = href.startsWith("#");
    if (isExternal && isGalleryPage) {
      return (
        <Link 
          to={`/${href}`}
          className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-all duration-300 hover:underline underline-offset-4"
          {...props}
        >
          {children}
        </Link>
      );
    }
    return (
      <a 
        href={href}
        className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-all duration-300 hover:underline underline-offset-4"
        {...props}
      >
        {children}
      </a>
    );
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-[#0a0f1e]/90 backdrop-blur-xl border-b border-blue-200/70 dark:border-blue-900/50 shadow-2xl">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="BB BENGAL & CO logo"
            className="h-11 w-11 rounded-full border border-blue-200/70 dark:border-blue-900/50 bg-white dark:bg-[#0a0f1e] p-1 shadow-lg"
          />
          <span className="font-bold tracking-tight text-slate-900 dark:text-white drop-shadow-sm text-2xl sm:text-xl leading-none">
            BB BENGAL & CO
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 text-sm">
          <NavLink href="#hero">Home</NavLink>
          <NavLink href="#about">About</NavLink>
          
          {/* Work Dropdown */}
          <div className="relative group">
            <NavLink 
              href="#ourwork" 
              onClick={() => setActiveWorkFilter && setActiveWorkFilter("All")}
              className="flex items-center gap-1 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-all duration-300 hover:underline underline-offset-4 py-2"
            >
              Our Work
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </NavLink>
            <div className="absolute left-0 mt-0 pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left z-50">
               <div className="bg-white dark:bg-[#0a0f1e] border border-blue-200/70 dark:border-blue-900/50 rounded-xl shadow-xl overflow-hidden">
                 {workCats.map(cat => (
                   <NavLink 
                     key={cat.value}
                     href="#ourwork"
                     onClick={() => setActiveWorkFilter && setActiveWorkFilter(cat.value)}
                     className="block px-4 py-3 text-slate-600 dark:text-gray-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-colors border-b border-gray-100 dark:border-gray-800 last:border-0"
                   >
                     {cat.label}
                   </NavLink>
                 ))}
               </div>
            </div>
          </div>

          {/* Services Dropdown */}
          <div className="relative group">
            <NavLink 
              href="#services" 
              onClick={() => setActiveServiceFilter && setActiveServiceFilter("All")}
              className="flex items-center gap-1 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-all duration-300 hover:underline underline-offset-4 py-2"
            >
              Services
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </NavLink>
            <div className="absolute left-0 mt-0 pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left z-50">
               <div className="bg-white dark:bg-[#0a0f1e] border border-blue-200/70 dark:border-blue-900/50 rounded-xl shadow-xl overflow-hidden">
                 {serviceCats.map(cat => (
                   <NavLink 
                     key={cat.value}
                     href="#services"
                     onClick={() => setActiveServiceFilter && setActiveServiceFilter(cat.value)}
                     className="block px-4 py-3 text-slate-600 dark:text-gray-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-colors border-b border-gray-100 dark:border-gray-800 last:border-0"
                   >
                     {cat.label}
                   </NavLink>
                 ))}
               </div>
            </div>
          </div>

          <Link 
            to="/gallery" 
            className={`transition-all duration-300 hover:underline underline-offset-4 ${
              isGalleryPage 
                ? "text-blue-600 dark:text-blue-400 font-semibold" 
                : "text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            Gallery
          </Link>

          <NavLink href="#contact">Contact</NavLink>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="h-9 w-9 rounded-full border-2 border-blue-500/40 bg-blue-500/10 dark:bg-blue-900/30 flex items-center justify-center text-xs backdrop-blur-sm hover:bg-blue-500/20 transition-all"
            title={theme === "dark" ? "Switch to light" : "Switch to dark"}
          >
            {theme === "dark" ? "🌙" : "☀"}
          </button>
          <NavLink href="#contact" className="px-6 py-2.5 rounded-full bg-blue-500 hover:bg-blue-600 text-sm font-medium text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            Get in touch
          </NavLink>
        </div>

        {/* Mobile menu */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="h-8 w-8 rounded-full border-2 border-blue-500/40 bg-blue-500/10 dark:bg-blue-900/30 flex items-center justify-center text-xs backdrop-blur-sm hover:bg-blue-500/20 transition-all"
          >
            {theme === "dark" ? "🌙" : "☀"}
          </button>
          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="h-9 w-9 rounded-full border-2 border-blue-500/40 bg-blue-500/10 dark:bg-blue-900/30 flex items-center justify-center backdrop-blur-sm hover:bg-blue-500/20 transition-all"
          >
            <div className="space-y-1">
              <span className={`block h-0.5 w-5 rounded bg-slate-900 dark:bg-white transition-transform ${mobileMenuOpen ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 rounded bg-slate-900 dark:bg-white transition-opacity ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 rounded bg-slate-900 dark:bg-white transition-transform ${mobileMenuOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-blue-200/70 dark:border-blue-900/50 bg-white/90 dark:bg-[#0a0f1e]/95 backdrop-blur-xl p-4 space-y-4 shadow-2xl">
          {["Home", "About", "Our Work", "Services", "Gallery", "Contact"].map((item) => {
            const href = `#${item.toLowerCase().replace(" ", "")}`;
            if (item === "Gallery") {
              return (
                <Link 
                  key={item} 
                  to="/gallery" 
                  onClick={() => setMobileMenuOpen(false)} 
                  className={`block py-2 transition-all duration-300 hover:scale-105 ${
                    isGalleryPage ? "text-blue-600 dark:text-blue-400 font-bold" : "text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                  }`}
                >
                  {item}
                </Link>
              );
            }
            return (
              <NavLink 
                key={item} 
                href={href} 
                onClick={() => setMobileMenuOpen(false)} 
                className="block py-2 text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-105"
              >
                {item}
              </NavLink>
            );
          })}
          <div className="flex items-center justify-between pt-2">
            <SocialBar />
            <NavLink href="#contact" onClick={() => setMobileMenuOpen(false)} className="px-4 py-1.5 rounded-full bg-blue-500 hover:bg-blue-600 text-xs text-white shadow-lg">
              Get in touch
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;