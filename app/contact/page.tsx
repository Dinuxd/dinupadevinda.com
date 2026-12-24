import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Dinupa Devinda for machine learning projects, R&D, embedded systems, automation, and technical collaborations.",
  alternates: { canonical: "/contact/" }
};

const elsewhere = [
  ["GitHub", profile.links.github],
  ["Kaggle", profile.links.kaggle],
  ["FIDE chess profile", profile.links.fide],
  ["X", profile.links.x],
  ["Instagram", profile.links.instagram],
  ["Facebook", profile.links.facebook]
];

export default function ContactPage() {
  return (
    <section className="wrap page">
      <header className="page-head">
        <h1>Say hello</h1>
        <p className="lead">Email is best for work and collaboration. I’m in Colombo, Sri Lanka (UTC+5:30).</p>
      </header>
      <dl className="contact-list">
        <div><dt>Email</dt><dd><a href={profile.links.email}>{profile.email}</a></dd></div>
        <div><dt>LinkedIn</dt><dd><a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/dinupadevinda</a></dd></div>
        <div><dt>Phone</dt><dd><a href={profile.links.phone}>{profile.phone}</a> or <a href={profile.links.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></dd></div>
        <div><dt>CV</dt><dd><a href={profile.links.cv} download>Download the PDF</a></dd></div>
        <div><dt>Elsewhere</dt><dd className="link-run">{elsewhere.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)}</dd></div>
      </dl>
    </section>
  );
}
