import { profile } from "@/content/profile";
import { pageMetadata } from "@/content/page-metadata";
import { PageHead } from "@/components/page-head";

export const metadata = pageMetadata(
  "Contact",
  "Contact Dinupa Devinda for machine learning projects, R&D, embedded systems, automation, and technical collaborations.",
  "/contact/"
);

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
    <div>
      <PageHead title="Say hello" lead="Email is best for work and collaboration. I’m in Colombo, Sri Lanka (UTC+5:30)." />
      <section className="wrap page">
      <dl className="contact-list">
        <div><dt>Email</dt><dd><a href={profile.links.email}>{profile.email}</a></dd></div>
        <div><dt>LinkedIn</dt><dd><a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/dinupadevinda</a></dd></div>
        <div><dt>Phone</dt><dd><a href={profile.links.phone}>{profile.phone}</a> or <a href={profile.links.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></dd></div>
        <div><dt>CV</dt><dd><a href={profile.links.cv} download>Download the PDF</a></dd></div>
        <div><dt>Elsewhere</dt><dd className="link-run">{elsewhere.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)}</dd></div>
      </dl>
      </section>
    </div>
  );
}
