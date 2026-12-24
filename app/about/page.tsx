import type { Metadata } from "next";
import Image from "next/image";
import { education } from "@/content/experience";
import { profile, skills } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Dinupa Devinda, an AI/ML and software engineer working across computer vision, language models, RAG, and applied machine learning.",
  alternates: { canonical: "/about/" }
};

export default function AboutPage() {
  return (
    <section className="wrap page">
      <div className="about-top">
        <header className="page-head">
          <h1>An engineer who came to machine learning through hardware</h1>
          <p className="lead">
            I studied electrical engineering at SLIIT, and computer science and mathematics at the University of
            Kelaniya, at the same time.
          </p>
          <p>
            I started with circuits, firmware and factory machines. The signals those produced got me interested in
            models that could make sense of them, first motion and sound, then images and language. I still like to
            build the whole thing: collect the data, train the model, and get it running somewhere real.
          </p>
          <p>
            Since September 2026 I’ve been a trainee software engineer (AI/ML) at Scicom MSC Berhad. Away from work I
            play chess, and I’ve had an international rating since 2016.
          </p>
          <div className="actions">
            <a className="button" href={profile.links.cv} download>Download CV</a>
            <a className="button button-quiet" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="button button-quiet" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </header>
        <div className="hero-portrait"><Image src={profile.portrait} alt="Dinupa Devinda" width={1254} height={1254} priority /></div>
      </div>

      <h2 className="section-title" id="education">Education</h2>
      <ol className="record-list">
        {education.map((item) => (
          <li key={item.title}><p className="record-when">{item.period}</p><div><h3>{item.title}</h3><p className="record-org">{item.institution}</p><p>{item.detail}</p></div></li>
        ))}
      </ol>

      <h2 className="section-title">Tools I’ve used</h2>
      <dl className="skill-list">
        {skills.map((group) => <div key={group.group}><dt>{group.group}</dt><dd>{group.items.join(", ")}</dd></div>)}
      </dl>
    </section>
  );
}
