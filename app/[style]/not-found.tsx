import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="band page-head">
      <div className="wrap">
        <h1>There’s nothing here</h1>
        <p>This page doesn’t exist, or it has moved.</p>
        <Link href="/projects" className="button">See all projects</Link>
      </div>
    </section>
  );
}
