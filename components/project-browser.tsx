"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project, ProjectDomain } from "@/content/projects";
import { MediaButton } from "./media-button";

const filters: { label: string; domains: ProjectDomain[] }[] = [
  { label: "All", domains: [] },
  { label: "AI and ML", domains: ["AI Systems", "LLM Interpretability", "Edge AI", "Computer Vision", "Audio ML", "Sensor Fusion"] },
  { label: "Software", domains: ["Software", "Backend", "Full Stack"] },
  { label: "Embedded and IoT", domains: ["Embedded/IoT", "Hardware"] }
];

/** Wide diagrams are unreadable at thumbnail size, so only photos and video stills are shown. */
const hasStill = (project: Project) => project.media && project.media.fit !== "contain";

export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState(0);
  const visible = projects.filter((project) => selected === 0 || project.domains.some((domain) => filters[selected].domains.includes(domain)));

  return (
    <>
      <div className="filter-row">
        <div className="segmented" role="group" aria-label="Filter projects">
          {filters.map((filter, index) => (
            <button key={filter.label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{filter.label}</button>
          ))}
        </div>
        <p role="status">{visible.length} projects</p>
      </div>
      <ul className="project-index">
        {visible.map((project) => (
          <li key={project.slug} id={project.slug}>
            <div className="project-main">
              <h2>{project.caseStudy ? <Link href={`/projects/${project.slug}/`}>{project.title}</Link> : project.title}</h2>
              <p>{project.summary}</p>
              {project.result ? <p className="project-result">{project.result}</p> : null}
              <p className="project-stack">{project.stack.slice(0, 7).join(", ")}</p>
              <p className="project-links">
                {project.caseStudy ? <Link href={`/projects/${project.slug}/`}>Read the case study</Link> : null}
                {project.repoUrl ? <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">Code on GitHub</a> : null}
                {project.linkedinUrl ? <a href={project.linkedinUrl} target="_blank" rel="noopener noreferrer">Post on LinkedIn</a> : null}
              </p>
            </div>
            {hasStill(project) && project.media ? <MediaButton media={project.media} title={project.title} /> : null}
          </li>
        ))}
      </ul>
    </>
  );
}
