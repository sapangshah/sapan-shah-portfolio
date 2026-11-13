import { education } from "@/data/portfolio";
import { GraduationIcon, MapPinIcon } from "../Icons";
import { SectionHeading } from "../SectionHeading";

export function Education() {
  return (
    <section id="education" className="section section--tight" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading id="education" eyebrow="Academic background" title="Education" />

        <article className="edu reveal">
          <span className="edu__watermark" aria-hidden="true">
            {education.start.slice(-4)}
            <small>—</small>
            {education.end.slice(-4)}
          </span>

          <div className="edu__seal" aria-hidden="true">
            <GraduationIcon size={34} />
          </div>

          <div className="edu__body">
            <p className="edu__label">Degree</p>
            <h3 className="edu__degree">{education.degree}</h3>
            <p className="edu__school">{education.institution}</p>
            <p className="edu__meta">
              <span>
                {education.start} — {education.end}
              </span>
              <span className="edu__meta-loc">
                <MapPinIcon size={15} />
                {education.location}
              </span>
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
