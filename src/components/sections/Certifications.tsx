import { certifications } from "@/data/portfolio";
import { AwardIcon, CertificationIcon } from "../Icons";
import { SectionHeading } from "../SectionHeading";

export function Certifications() {
  return (
    <section id="certifications" className="section section--tight" aria-labelledby="certifications-title">
      <div className="container">
        <SectionHeading
          id="certifications"
          eyebrow="Continuous learning"
          title="Certifications"
          intro="Recent courses focused on AI-assisted development and advanced frontend engineering."
        />

        <ol className="certs">
          {certifications.map((cert, index) => (
            <li key={cert.id} className={`cert cert--${cert.icon} reveal`}>
              <span className="cert__clip" aria-hidden="true">
                <span className="cert__watermark">
                  <CertificationIcon kind={cert.icon} size={180} />
                </span>
              </span>

              <div className="cert__badge" aria-hidden="true">
                <span className="cert__badge-inner">
                  <CertificationIcon kind={cert.icon} size={30} />
                </span>
              </div>

              <p className="cert__step">
                <span>Certification</span>
                <b>{String(index + 1).padStart(2, "0")}</b>
              </p>
              <h3 className="cert__title">{cert.title}</h3>

              <ul className="cert__topics" aria-label="Topics">
                {cert.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>

              <p className="cert__provider">
                <AwardIcon size={16} />
                <span>
                  <span className="visually-hidden">Provider: </span>
                  {cert.provider}
                </span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
