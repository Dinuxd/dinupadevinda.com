import Image from "next/image";
import { certifications, chessAchievements, honors } from "@/content/certifications";
import { pageMetadata } from "@/content/page-metadata";
import { PageHead } from "@/components/page-head";

export const metadata = pageMetadata(
  "Certifications",
  "Certifications, honors, machine learning training, embedded systems training, and awards for Dinupa Devinda.",
  "/certifications/"
);

/** Small preview; the link opens the full certificate. */
const thumb = (src: string) => src.replace(/\.\w+$/, "-thumb.webp");
const isCourse = (issuer: string) => issuer.startsWith("LinkedIn Learning");
const programmes = certifications.filter((item) => !isCourse(item.issuer));
const courses = certifications.filter((item) => isCourse(item.issuer));

export default function CertificationsPage() {
  return (
    <div>
      <PageHead title="Certifications and competitions" lead="Longer programmes first, then short courses, competitions and chess." />
      <section className="wrap page">

      <ul className="certificate-grid">
        {programmes.map((item) => (
          <li key={item.title}>
            <a href={item.image} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${item.title} certificate`}>
              <Image src={thumb(item.image)} alt="" width={900} height={640} />
            </a>
            <h2>{item.title}</h2>
            <p>{item.issuer}, {item.date.replace("Issued ", "")}</p>
            {item.credentialUrl ? <a className="more" href={item.credentialUrl} target="_blank" rel="noopener noreferrer">Verify</a> : null}
          </li>
        ))}
      </ul>

      <h2 className="section-title">Short courses</h2>
      <ul className="course-list">
        {courses.map((item) => (
          <li key={item.title}>
            <a href={item.credentialUrl} target="_blank" rel="noopener noreferrer">{item.title}</a>
            <span>{item.issuer}, {item.date.replace("Issued ", "")}</span>
          </li>
        ))}
      </ul>

      <h2 className="section-title">Competitions</h2>
      <ul className="certificate-grid">
        {honors.map((item) => (
          <li key={item.title}>
            <a href={item.image} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${item.title} certificate`}>
              <Image src={thumb(item.image)} alt="" width={900} height={640} />
            </a>
            <h3>{item.title}</h3>
            <p>{item.issuer}, {item.date}</p>
            <p>{item.detail}</p>
          </li>
        ))}
      </ul>

      <h2 className="section-title">Chess</h2>
      <ul className="plain-list">{chessAchievements.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
    </div>
  );
}
