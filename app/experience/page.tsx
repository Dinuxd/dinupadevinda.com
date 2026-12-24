import type { Metadata } from "next";
import { experience } from "@/content/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Dinupa Devinda's experience at Scicom MSC Berhad, Sri Lanka Telecom, and Variosystems, across AI/ML software engineering, embedded systems, and automation.",
  alternates: { canonical: "/experience/" }
};

export default function ExperiencePage() {
  return (
    <section className="wrap page">
      <header className="page-head">
        <h1>Experience</h1>
        <p className="lead">From factory machines, to connected devices, to machine learning.</p>
      </header>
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
  );
}
