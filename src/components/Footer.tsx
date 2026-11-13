import { profile } from "@/data/portfolio";
import { BackToTop } from "./BackToTop";
import { CurrentYear } from "./CurrentYear";
import { LinkedInIcon, MailIcon, WhatsAppIcon } from "./Icons";

const socials = [
  { label: "LinkedIn", href: profile.linkedinUrl, icon: <LinkedInIcon size={18} />, external: true },
  { label: "WhatsApp", href: profile.whatsappHref, icon: <WhatsAppIcon size={18} />, external: true },
  { label: "Email", href: `mailto:${profile.email}`, icon: <MailIcon size={18} />, external: false },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="monogram monogram--lg" aria-hidden="true">
            {profile.initials}
          </span>
          <div>
            <p className="footer__name">{profile.name}</p>
            <p className="footer__role">{profile.title}</p>
          </div>
        </div>

        <ul className="footer__social" aria-label="Social links">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                className="btn btn--icon"
                href={social.href}
                aria-label={social.external ? `${social.label} (opens in a new tab)` : social.label}
                {...(social.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {social.icon}
              </a>
            </li>
          ))}
        </ul>

        <BackToTop />
      </div>

      <div className="container footer__legal">
        <p>
          &copy; <CurrentYear /> {profile.name}. All rights reserved.
        </p>
        <p>Built with Next.js, React &amp; TypeScript.</p>
      </div>
    </footer>
  );
}
