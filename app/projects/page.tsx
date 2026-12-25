import { ProjectBrowser } from "@/components/project-browser";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/content/page-metadata";
import { PageHead } from "@/components/page-head";

export const metadata = pageMetadata(
  "Projects",
  "Machine learning, language model, backend and full-stack projects by Dinupa Devinda, with earlier work in electronics and embedded systems.",
  "/projects/"
);

export default function ProjectsPage() {
  return (
    <div>
      <PageHead title="Projects" lead="Machine learning first, then software, then the electronics I started with." />
      <section className="wrap page">
      <ProjectBrowser projects={projects} />
      </section>
    </div>
  );
}
