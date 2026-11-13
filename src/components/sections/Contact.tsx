import type { ReactElement } from "react";
import { profile } from "@/data/portfolio";
import {
  ArrowUpRightIcon,
  DownloadIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "../Icons";
import { SectionHeading } from "../SectionHeading";

type ContactAction = {
  label: string;
  href: string;
  external?: boolean;
  tone?: "default" | "whatsapp";
};

type ContactItem = {
  id: string;
  label: string;
  value: string;
  actions?: ContactAction[];
  icon: ReactElement;
  badge?: ReactElement;
};

const items: ContactItem[] = [
  {
    id: "email",
    label: "Email",
    value: profile.email,
    actions: [{ label: "Send an email", href: `mailto:${profile.email}` }],
    icon: <MailIcon size={22} />,
  },
  {
    id: "phone",
    label: "Phone / WhatsApp",
    value: profile.phone,
    actions: [
      { label: "Call", href: profile.phoneHref },
      { label: "WhatsApp", href: profile.whatsappHref, external: true, tone: "whatsapp" },
    ],
    icon: <PhoneIcon size={22} />,
    badge: <WhatsAppIcon size={12} />,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "sapangshah",
    actions: [{ label: "View profile", href: profile.linkedinUrl, external: true }],
    icon: <LinkedInIcon size={22} />,
  },
  {
    id: "location",
    label: "Location",
    value: profile.location,
    icon: <MapPinIcon size={22} />,
  },
];

export function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact" eyebrow="Get in touch" title="Contact" />

        <div className="contact__grid">
          <div className="contact__pitch reveal">
            <h3 className="contact__headline">
              Have a role or a project in mind? Let&rsquo;s build something{" "}
              <span className="text-accent">exceptional</span> together.
            </h3>
            <p className="contact__copy">
              I&rsquo;m open to senior frontend roles, ready to relocate, and always happy to talk Angular, React,
              Next.js, architecture or UI engineering.
            </p>
            <div className="contact__actions">
              <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                <MailIcon size={18} />
                Email me
              </a>
              <a className="btn btn--outline" href={profile.resumeUrl} download={profile.resumeFileName}>
                <DownloadIcon size={18} />
                Download Resume
              </a>
            </div>
            <p className="badge contact__status">
              <span className="badge__dot" aria-hidden="true" />
              Status: Available for Opportunities
            </p>
          </div>

          <ul className="contact__list">
            {items.map((item) => (
              <li key={item.id} className="reveal">
                <div className="contact-card">
                  <span className={`contact-card__icon contact-card__icon--${item.id}`}>
                    {item.icon}
                    {item.badge ? <span className="contact-card__badge">{item.badge}</span> : null}
                  </span>
                  <span className="contact-card__text">
                    <span className="contact-card__label">{item.label}</span>
                    <span className="contact-card__value">{item.value}</span>
                  </span>
                  {item.actions ? (
                    <span className="contact-card__actions">
                      {item.actions.map((action) => (
                        <a
                          key={action.label}
                          className={`contact-card__action${action.tone === "whatsapp" ? " contact-card__action--whatsapp" : ""}`}
                          href={action.href}
                          {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {action.label}
                          <ArrowUpRightIcon size={14} />
                          {action.external ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
                        </a>
                      ))}
                    </span>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
