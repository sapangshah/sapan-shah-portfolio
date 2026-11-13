import { profile, profileFacts, stats, summary } from "@/data/portfolio";
import { LinkedInIcon, SparklesIcon } from "../Icons";
import { SectionHeading } from "../SectionHeading";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about" eyebrow="Who I am" title="About" accent="me" />

        <div className="about__grid">
          <div className="about__text reveal">
            <p className="about__lead">{summary.lead}</p>
            {summary.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <aside className="callout">
              <span className="callout__icon" aria-hidden="true">
                <SparklesIcon size={20} />
              </span>
              <p>{summary.aiNote}</p>
            </aside>
          </div>

          <article className="profile-card reveal" aria-label="Profile summary">
            <div className="profile-card__head">
              <span className="avatar" aria-hidden="true">
                {profile.initials}
              </span>
              <div>
                <h3 className="profile-card__name">{profile.name}</h3>
                <p className="profile-card__role">{profile.title}</p>
              </div>
            </div>

            <dl className="facts">
              {profileFacts.map((fact) => (
                <div key={fact.label} className="facts__row">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              <div className="facts__row">
                <dt>Status</dt>
                <dd className="facts__status">
                  <span className="badge__dot" aria-hidden="true" />
                  Available for Opportunities
                </dd>
              </div>
            </dl>

            <a
              className="btn btn--outline btn--block"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon size={18} />
              View LinkedIn profile
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </article>
        </div>

        <ul className="stats">
          {stats.map((stat) => (
            <li key={stat.label} className="stat reveal">
              <span className="stat__value text-gradient">{stat.value}</span>
              <span className="stat__label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
