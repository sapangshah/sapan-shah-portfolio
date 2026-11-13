import { profile } from "@/data/portfolio";
import { ArrowRightIcon, DownloadIcon, LinkedInIcon, MapPinIcon } from "../Icons";
import { TechOrbit } from "../TechOrbit";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="badge hero__badge">
            <span className="badge__dot" aria-hidden="true" />
            Available for Opportunities
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__first">{profile.firstName}</span>
            <span className="hero__last text-gradient">{profile.lastName}</span>
          </h1>

          <p className="hero__role">
            <span className="hero__role-mark" aria-hidden="true">
              {"//"}
            </span>
            {profile.title}
          </p>

          <ul className="hero__stack" aria-label="Specialization">
            {profile.specialization.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="hero__intro">{profile.intro}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#contact">
              Contact Me
              <ArrowRightIcon size={18} />
            </a>
            <a className="btn btn--outline" href={profile.resumeUrl} download={profile.resumeFileName}>
              <DownloadIcon size={18} />
              Download Resume
            </a>
            <a
              className="btn btn--icon"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sapan Shah on LinkedIn (opens in a new tab)"
            >
              <LinkedInIcon size={20} />
            </a>
          </div>

          <p className="hero__meta">
            <MapPinIcon size={15} />
            {profile.locationShort}
            <span className="hero__meta-sep" aria-hidden="true" />
            {profile.relocation}
          </p>
        </div>

        <div className="hero__visual">
          <TechOrbit />
        </div>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to About section">
        <span />
      </a>
    </section>
  );
}
