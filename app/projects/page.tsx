import type { Metadata } from "next";
import { ProjectBrowser } from "@/components/project-browser";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Machine learning, LLM tools, AI assistant, embedded systems, backend, and full-stack projects by Dinupa Devinda.",
  alternates: { canonical: "/projects/" }
};

export default function ProjectsPage() {
  return (
    <section className="wrap page">
      <header className="page-head">
        <h1>Projects</h1>
        <p className="lead">Machine learning first, then the software, firmware and factory work that led to it.</p>
      </header>
      <ProjectBrowser projects={projects} />
    </section>
  );
}
