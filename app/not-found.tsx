import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap page">
      <header className="page-head">
        <h1>That page isn’t here</h1>
        <p className="lead">The link may be old, or mistyped.</p>
        <div className="actions"><Link className="button" href="/">Go to the homepage</Link><Link className="button button-quiet" href="/projects/">See projects</Link></div>
      </header>
    </section>
  );
}
