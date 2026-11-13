import type { ReactElement } from "react";
import { projectDisclaimer, projects } from "@/data/portfolio";
import type { Project, ProjectPreviewKind } from "@/types/portfolio";
import { CheckIcon } from "../Icons";
import { AdminPreview } from "../previews/AdminPreview";
import { AnalyticsPreview } from "../previews/AnalyticsPreview";
import { StorePreview } from "../previews/StorePreview";
import { SectionHeading } from "../SectionHeading";

const previews: Record<ProjectPreviewKind, { element: ReactElement; address: string; description: string }> = {
  store: {
    element: <StorePreview />,
    address: "storefront.concept",
    description: "Miniature storefront with navigation, category filters and a grid of product cards with prices.",
  },
  admin: {
    element: <AdminPreview />,
    address: "console.concept/dashboard",
    description: "Miniature enterprise dashboard with sidebar navigation, summary cards, a sales chart and an orders table.",
  },
  analytics: {
    element: <AnalyticsPreview />,
    address: "insights.concept/overview",
    description: "Miniature analytics dashboard with metric cards, a traffic trend chart, a source breakdown and an AI insight panel.",
  },
};

function ProjectCard({ project }: { project: Project }) {
  const preview = previews[project.preview];

  return (
    <article className={`project project--${project.preview} reveal`} aria-labelledby={`project-${project.id}`}>
      <div className="project__stage">
        <div className="project__frame" role="img" aria-label={preview.description}>
          <div className="project__chrome" aria-hidden="true">
            <span className="project__lights">
              <i />
              <i />
              <i />
            </span>
            <span className="project__address">{preview.address}</span>
            <span className="project__sample">Sample data</span>
          </div>
          <div className="project__viewport" aria-hidden="true">
            {preview.element}
          </div>
        </div>
      </div>

      <div className="project__body">
        <p className="project__kicker">
          <span className="project__index">{project.index}</span>
          <span className="badge badge--concept">Demo Concept</span>
        </p>
        <h3 id={`project-${project.id}`} className="project__title">
          {project.title}
        </h3>
        <p className="project__tagline">{project.tagline}</p>
        <p className="project__desc">{project.description}</p>

        <ul className="project__points">
          {project.demonstrates.map((point) => (
            <li key={point}>
              <CheckIcon size={16} />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <ul className="tags" aria-label="Technologies">
          {project.tech.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects"
          eyebrow="Showcase"
          title="Demo"
          accent="Concepts"
          intro={projectDisclaimer}
        />
        <div className="projects">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
