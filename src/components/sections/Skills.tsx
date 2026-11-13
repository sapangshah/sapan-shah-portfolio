import { skillGroups } from "@/data/portfolio";
import { SectionHeading } from "../SectionHeading";
import { SkillIcon } from "../Icons";

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills"
          eyebrow="Toolbox"
          title="Skills &"
          accent="Expertise"
          intro="Grouped by what I use them for, not by how many bars they fill."
        />

        <ul className="skills">
          {skillGroups.map((group, index) => (
            <li
              key={group.id}
              className={`skill-card span-${group.span}${group.featured ? " skill-card--featured" : ""} reveal`}
            >
              <div className="skill-card__head">
                <span className="skill-card__icon">
                  <SkillIcon name={group.icon} size={22} />
                </span>
                <span className="skill-card__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="skill-card__title">{group.title}</h3>
              {group.description ? <p className="skill-card__desc">{group.description}</p> : null}
              <ul className="tags" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li key={skill} className="tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
