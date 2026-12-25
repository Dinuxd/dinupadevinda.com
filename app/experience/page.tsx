import { experience } from "@/content/experience";
import { pageMetadata } from "@/content/page-metadata";
import { PageHead } from "@/components/page-head";

export const metadata = pageMetadata(
  "Experience",
  "Dinupa Devinda's experience at Scicom MSC Berhad, Sri Lanka Telecom, and Variosystems, across AI/ML software engineering, embedded systems, and automation.",
  "/experience/"
);

export default function ExperiencePage() {
  return (
    <div>
      <PageHead title="Experience" lead="AI and software at Scicom now, after two internships in connected devices and factory automation." />
      <section className="wrap page">
      <ol className="record-list">
        {experience.map((item) => (
          <li key={item.organization}>
            <p className="record-when">{item.period}</p>
            <div>
              <h2>{item.organization}</h2>
              <p className="record-org">{item.role}. {item.location}.</p>
              <p>{item.summary}</p>
              <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              <p className="tools">{item.stack.join(", ")}</p>
            </div>
          </li>
        ))}
      </ol>
      </section>
    </div>
  );
}
