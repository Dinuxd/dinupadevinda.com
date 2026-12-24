import { ProjectBrowser } from "@/components/project-browser";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/content/page-metadata";
import { PageHead } from "@/components/page-head";

export const metadata = pageMetadata(
  "Projects",
  "Machine learning, LLM tools, AI assistant, embedded systems, backend, and full-stack projects by Dinupa Devinda.",
  "/projects/"
);

export default function ProjectsPage() {
  return (
    <div>
      <PageHead title="Projects" lead="Machine learning first, then the software, firmware and factory work that led to it." />
      <section className="wrap page">
      <ProjectBrowser projects={projects} />
      </section>
    </div>
  );
}
