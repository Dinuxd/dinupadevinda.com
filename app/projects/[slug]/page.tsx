import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/page-head";
import { caseStudies } from "@/content/case-studies";
import { pageMetadata } from "@/content/page-metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  return study ? pageMetadata(study.title, study.lead, `/projects/${slug}/`) : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <article className="case">
      <PageHead title={study.title} lead={study.lead} panel={<p className="key-number"><strong>{study.key[0]}</strong>{study.key[1]}</p>} />
      <div className="wrap page">
      <dl className="case-facts">
        {study.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        <div>
          <dt>Links</dt>
          <dd>{study.links.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)}</dd>
        </div>
      </dl>
      <div className="case-body">{study.body}</div>
      <p className="case-next">Next: <Link href={`/projects/${next.slug}/`}>{next.title}</Link></p>
      </div>
    </article>
  );
}
