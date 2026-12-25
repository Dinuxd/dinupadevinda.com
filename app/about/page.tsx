import Image from "next/image";
import { PageHead } from "@/components/page-head";
import { education } from "@/content/experience";
import { profile, skills } from "@/content/profile";
import { pageMetadata } from "@/content/page-metadata";

export const metadata = pageMetadata(
  "About",
  "About Dinupa Devinda, an AI/ML and software engineer working across computer vision, language models, RAG, and applied machine learning.",
  "/about/"
);

export default function AboutPage() {
  return (
    <div>
      <PageHead
        title="Hi, I’m Dinupa"
        lead="I’m an AI/ML engineer and software developer in Colombo. I studied electrical and electronic engineering, and computer science with mathematics."
        panel={<Image className="hero-photo" src={profile.portrait} alt="Dinupa Devinda" width={1254} height={1254} priority />}
      >
        <div className="actions">
          <a className="button" href={profile.links.cv} download>Download CV</a>
          <a className="button button-quiet" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="button button-quiet" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </PageHead>
      <section className="wrap page">
      <div className="about-story">
        <p>
          Most of what I do is in Python and PyTorch. I train a model, find out where it fails, then put it behind
          an API or onto a device so that people can use it. I also build web apps and backends, mostly with Java,
          React and TypeScript.
        </p>
        <p>
          I came to this from electronics. My first projects were circuits, firmware and factory machines, and the
          signals they produced got me interested in models that could make sense of them: first motion and sound,
          then images and language.
        </p>
        <p>
          Since September 2026 I’ve been a trainee software engineer (AI/ML) at Scicom MSC Berhad, working on
          document OCR and face identification. I’m early in my career and still learning.
        </p>
        <p>
          Away from work I play chess, and I’ve had an international rating since 2016.
        </p>
      </div>

      <h2 className="section-title" id="education">Education</h2>
      <ol className="record-list">
        {education.map((item) => (
          <li key={item.title}><p className="record-when">{item.period}</p><div><h3>{item.title}</h3><p className="record-org">{item.institution}</p>{item.detail ? <p>{item.detail}</p> : null}</div></li>
        ))}
      </ol>

      <h2 className="section-title">Tools I’ve used</h2>
      <dl className="skill-list">
        {skills.map((group) => <div key={group.group}><dt>{group.group}</dt><dd>{group.items.join(", ")}</dd></div>)}
      </dl>
      </section>
    </div>
  );
}
