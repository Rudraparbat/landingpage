import React from "react";
import { Link, useLocation } from "react-router-dom";
import SocialBar from "./SocialBar";
import { ADDRESS_LINES, COMPANY_NAME, EMAILS, PHONES } from "../constants/contact";
import { ArrowUp } from "./Icons";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Our Work", href: "#ourwork" },
  { label: "Services", href: "#services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  const { pathname } = useLocation();
  const onHome = pathname !== "/gallery";
  const linkCls = "link-underline text-on-ink-muted hover:text-white";

  const renderLink = (item) => {
    if (item.to) return <Link to={item.to} className={linkCls}>{item.label}</Link>;
    return onHome ? (
      <a href={item.href} className={linkCls}>{item.label}</a>
    ) : (
      <Link to={`/${item.href}`} className={linkCls}>{item.label}</Link>
    );
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative isolate overflow-hidden bg-ink text-on-ink">
      <div className="absolute inset-0 -z-10 blueprint [mask-image:linear-gradient(to_top,black,transparent)]" aria-hidden="true" />

      <div className="container-x pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3" aria-label={`${COMPANY_NAME}, home`}>
              <span className="h-12 w-12 overflow-hidden rounded-[4px] bg-white">
                <picture>
                  <source srcSet="/logo.avif" type="image/avif" />
                  <source srcSet="/logo.webp" type="image/webp" />
                  <img src="/logo.png" alt="BB BENGAL & CO logo" width="48" height="48" loading="lazy" className="h-full w-full object-cover" />
                </picture>
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight">{COMPANY_NAME}</span>
            </Link>
            <SocialBar tone="ink" className="mt-8" />
          </div>

          {/* Navigation */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#74b7f1]">Menu</h2>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {navItems.map((item) => (
                <li key={item.label}>{renderLink(item)}</li>
              ))}
            </ul>
          </nav>

          {/* Head office */}
          <div className="lg:col-span-3">
            <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#74b7f1]">Head Office</h2>
            <address className="mt-5 not-italic space-y-1 text-[0.95rem] text-on-ink-muted">
              {ADDRESS_LINES.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#74b7f1]">Contact</h2>
            <ul className="mt-5 space-y-2 text-[0.95rem]">
              {PHONES.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className={linkCls}>{p.label}</a>
                </li>
              ))}
              {EMAILS.map((e) => (
                <li key={e.href} className="break-all">
                  <a href={e.href} className={linkCls}>{e.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-on-ink-muted">© {new Date().getFullYear()} BB BENGAL & CO. All rights reserved.</p>
          <div className="flex items-center gap-6 text-sm">
            {onHome ? (
              <a href="#contact" className={linkCls}>Contact</a>
            ) : (
              <Link to="/#contact" className={linkCls}>Contact</Link>
            )}
            <button
              type="button"
              onClick={scrollTop}
              className="group inline-flex items-center gap-3 font-semibold text-white"
            >
              Back to top
              <span className="grid h-10 w-10 place-items-center rounded-[4px] border border-white/20 transition-all duration-300 group-hover:bg-white group-hover:text-ink group-hover:-translate-y-1">
                <ArrowUp />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
