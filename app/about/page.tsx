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
        title="An engineer who came to machine learning through hardware"
        lead="I studied electrical engineering at SLIIT, and computer science and mathematics at the University of Kelaniya."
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
          I started with circuits, firmware and factory machines. The signals those produced got me interested in
          models that could make sense of them, first motion and sound, then images and language. I still like to
          build the whole thing: collect the data, train the model, and get it running on a device or a server.
        </p>
        <p>
          Since September 2026 I’ve been a trainee software engineer (AI/ML) at Scicom MSC Berhad. Away from work I
          play chess, and I’ve had an international rating since 2016.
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
