import Link from "next/link";
import { PageHead } from "@/components/page-head";

export default function NotFound() {
  return (
    <PageHead title="That page isn’t here" lead="The link may be old, or mistyped.">
      <div className="actions"><Link className="button" href="/">Go to the homepage</Link><Link className="button button-quiet" href="/projects/">See projects</Link></div>
    </PageHead>
  );
}
