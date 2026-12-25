"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatScore, modelScores } from "@/content/model-scores";
import type { Project, ProjectDomain } from "@/content/projects";
import { MediaButton } from "./media-button";

const filters: { label: string; domains: ProjectDomain[] }[] = [
  { label: "All", domains: [] },
  { label: "AI and ML", domains: ["AI Systems", "LLM Interpretability", "Edge AI", "Computer Vision", "Audio ML", "Sensor Fusion"] },
  { label: "Software", domains: ["Software", "Backend", "Full Stack"] },
  { label: "Electronics", domains: ["Embedded/IoT", "Hardware"] }
];

/** Real output from each project, cropped from its case study figure. */
const figureStills: Record<string, string> = {
  "tinystories-gpt-story-generator": "/data/projects/figure-story.webp",
  "transformer-scope": "/data/projects/figure-heads.webp",
  "ai-portfolio-assistant-rag": "/data/projects/figure-retrieval.webp"
};

/** Coursework and small builds: listed in short form so the main work stands out. */
const small = new Set([
  "music-streaming-management-system", "public-transport-file-database", "music-player-app", "bandpass-filter-design", "ds1302-rtc-assembly"
]);

/** Stops "GPT-2" breaking after its hyphen. */
const keepTogether = (title: string) => title.replace(/-(?=\d)/g, "-\u2060");

const isDevice = (project: Project) => project.domains.some((domain) => domain === "Embedded/IoT" || domain === "Hardware");
const isModel = (project: Project) => modelScores.some((item) => item.slug === project.slug);

function Links({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.caseStudy ? <Link href={`/projects/${project.slug}/`}>Read the case study</Link> : null}
      {project.repoUrl ? <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">Code on GitHub</a> : null}
      {project.linkedinUrl ? <a href={project.linkedinUrl} target="_blank" rel="noopener noreferrer">Post on LinkedIn</a> : null}
      {small.has(project.slug) && project.media ? <MediaButton media={project.media} title={project.title} asText /> : null}
    </div>
  );
}

function Scores({ slug }: { slug: string }) {
  const scores = modelScores.filter((item) => item.slug === slug);
  return (
    <div className="mini-scores">
      {scores.map((item) => (
        <div key={item.name}>
          {scores.length > 1 ? <p>{item.name}</p> : null}
          <dl>
            {(["precision", "recall"] as const).map((kind) => (
              <div key={kind}>
                <dt>{kind === "precision" ? "Precision" : "Recall"}</dt>
                <dd><span className="bar" aria-hidden="true"><i style={{ width: `${item[kind] * 100}%` }} /></span>{formatScore(item[kind])}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

function Aside({ project }: { project: Project }) {
  const still = figureStills[project.slug];
  if (still) {
    return (
      <Link className="project-still" href={`/projects/${project.slug}/`} tabIndex={-1} aria-hidden="true">
        <Image src={still} alt="" width={640} height={432} />
      </Link>
    );
  }
  // Wide diagrams are unreadable at this size, so only photos and video stills are shown.
  return project.media && project.media.fit !== "contain" ? <MediaButton media={project.media} title={project.title} /> : null;
}

function Rows({ projects }: { projects: Project[] }) {
  return (
    <ul className="project-index">
      {projects.map((project) => (
        <li key={project.slug} id={project.slug}>
          <div className="project-main">
            <h3>{project.caseStudy ? <Link href={`/projects/${project.slug}/`}>{keepTogether(project.title)}</Link> : project.title}</h3>
            <p>{project.summary}</p>
            {project.result ? <p className="project-result">{project.result}</p> : null}
            <p className="project-stack">{project.stack.slice(0, 7).join(", ")}</p>
            <Links project={project} />
          </div>
          <Aside project={project} />
        </li>
      ))}
    </ul>
  );
}

function Compact({ projects }: { projects: Project[] }) {
  return (
    <ul className="small-projects">
      {projects.map((project) => (
        <li key={project.slug} id={project.slug}>
          <h3>{project.title}</h3>
          <p>{isModel(project) ? project.result : project.summary}</p>
          {isModel(project) ? <Scores slug={project.slug} /> : null}
          <Links project={project} />
        </li>
      ))}
    </ul>
  );
}

export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState(0);
  const visible = projects.filter((project) => selected === 0 || project.domains.some((domain) => filters[selected].domains.includes(domain)));
  const others = visible.filter((project) => !project.caseStudy && !isModel(project) && !small.has(project.slug));
  const groups = [
    { title: "Case studies", items: visible.filter((project) => project.caseStudy), List: Rows },
    { title: "Models inside the Black Box", items: visible.filter(isModel), List: Compact },
    { title: "Software", items: others.filter((project) => !isDevice(project)), List: Rows },
    { title: "Electronics and devices", items: others.filter(isDevice), List: Rows },
    { title: "Smaller and earlier work", items: visible.filter((project) => small.has(project.slug)), List: Compact }
  ];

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
      {groups.map(({ title, items, List }) =>
        items.length ? (
          <section key={title} className="project-group">
            <h2 className="section-title">{title}</h2>
            <List projects={items} />
          </section>
        ) : null
      )}
    </>
  );
}
