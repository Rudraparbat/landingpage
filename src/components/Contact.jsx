import React from "react";
import PropTypes from "prop-types";
import SectionTitle from "./SectionTitle";
import SocialBar from "./SocialBar";
import Reveal from "./Reveal";
import useContactForm from "../hooks/useContactForm";
import { ADDRESS_LINES, PHONES, EMAILS, TAX_DETAILS } from "../constants/contact";
import { ArrowRight, DocIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";

const InfoBlock = ({ icon, title, children }) => (
  <div className="flex gap-4">
    <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-[4px] bg-white/[0.06] text-[#74b7f1] ring-1 ring-white/10">{icon}</span>
    <div>
      <h3 className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-on-ink-muted">{title}</h3>
      <div className="mt-2 space-y-1 text-[0.95rem] leading-relaxed text-white/90">{children}</div>
    </div>
  </div>
);

InfoBlock.propTypes = {
  icon: PropTypes.node.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
};

const Field = ({ id, label, error, children, className = "" }) => (
  <div className={className}>
    <label htmlFor={id} className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-muted">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-2 text-xs font-medium text-red-600 dark:text-red-400" role="alert">
        {error}
      </p>
    )}
  </div>
);

Field.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  error: PropTypes.string,
  children: PropTypes.node,
  className: PropTypes.string,
};

const Contact = () => {
  const {
    contactName,
    setContactName,
    contactEmail,
    setContactEmail,
    contactMessage,
    setContactMessage,
    contactErrors,
    contactStatus,
    handleContactSubmit,
  } = useContactForm();

  const linkCls = "link-underline hover:text-white";

  return (
    <section id="contact" className="relative section-y">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionTitle index="05" label="Contact us" className="lg:col-span-7" />
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-muted">Ready to transform your space? Get in touch with our interior experts today.</p>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={40} className="mt-14 grid overflow-hidden rounded-[6px] border border-line shadow-[0_40px_80px_-50px_rgba(0,0,0,0.5)] lg:grid-cols-12">
          {/* Details panel */}
          <div className="relative isolate overflow-hidden bg-ink p-8 sm:p-10 lg:col-span-5 text-on-ink">
            <div className="absolute inset-0 -z-10 blueprint opacity-70" aria-hidden="true" />
            <div className="absolute -bottom-32 -left-32 -z-10 h-80 w-80 rounded-full bg-[#1769b8]/30 blur-[100px]" aria-hidden="true" />

            <div className="space-y-8">
              <InfoBlock icon={<MapPinIcon />} title="Head Office">
                <address className="not-italic">
                  {ADDRESS_LINES.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </address>
              </InfoBlock>

              <InfoBlock icon={<PhoneIcon />} title="Phone">
                {PHONES.map((p) => (
                  <p key={p.href}>
                    <a href={p.href} className={linkCls}>
                      {p.label}
                    </a>
                  </p>
                ))}
              </InfoBlock>

              <InfoBlock icon={<MailIcon />} title="Email">
                {EMAILS.map((e) => (
                  <p key={e.href} className="break-all">
                    <a href={e.href} className={linkCls}>
                      {e.label}
                    </a>
                  </p>
                ))}
              </InfoBlock>

              <InfoBlock icon={<DocIcon />} title="Tax Details">
                {TAX_DETAILS.map((t) => (
                  <p key={t} className="tabular-nums">
                    {t}
                  </p>
                ))}
              </InfoBlock>
            </div>

            <div className="mt-10 border-t border-white/10 pt-8">
              <SocialBar tone="ink" />
            </div>
          </div>

          {/* Form */}
          <form className="bg-surface p-8 sm:p-10 lg:p-12 lg:col-span-7 flex flex-col gap-6" onSubmit={handleContactSubmit} noValidate>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="contact-name" label="Name" error={contactErrors.name}>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="field"
                  placeholder="Your name"
                  aria-required="true"
                  aria-invalid={contactErrors.name ? "true" : undefined}
                  aria-describedby={contactErrors.name ? "contact-name-error" : undefined}
                  required
                />
              </Field>
              <Field id="contact-email" label="Email" error={contactErrors.email}>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="field"
                  placeholder="you@example.com"
                  aria-required="true"
                  aria-invalid={contactErrors.email ? "true" : undefined}
                  aria-describedby={contactErrors.email ? "contact-email-error" : undefined}
                  required
                />
              </Field>
            </div>
            <Field id="contact-message" label="Message" error={contactErrors.message} className="flex flex-1 flex-col">
              <textarea
                id="contact-message"
                rows={6}
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                className="field flex-1 min-h-40 resize-none"
                placeholder="Tell us about your project..."
                aria-required="true"
                aria-invalid={contactErrors.message ? "true" : undefined}
                aria-describedby={contactErrors.message ? "contact-message-error" : undefined}
                required
              />
            </Field>

            <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div id="contact-status" className="text-sm font-medium" aria-live="polite">
                {contactStatus === "success" && <span className="text-emerald-600 dark:text-emerald-400">Message sent successfully.</span>}
                {contactStatus === "error" && <span className="text-red-600 dark:text-red-400">Something went wrong. Please try again.</span>}
              </div>
              <button
                type="submit"
                className="btn btn-primary w-full sm:w-auto disabled:opacity-70 disabled:cursor-wait"
                aria-busy={contactStatus === "loading"}
                disabled={contactStatus === "loading"}
              >
                {contactStatus === "loading" ? "Sending..." : "Send message"}
                <ArrowRight className="btn-arrow w-4 h-4" />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
