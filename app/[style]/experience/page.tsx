import { education, jobs, toolbox } from '@/lib/data/profile';

export const metadata = {
  title: 'Experience',
  description: 'Work experience, education and tools of Gaurav Jha, AI/ML engineer.',
};

export default function ExperiencePage() {
  return (
    <>
      <section className="band page-head">
        <div className="wrap">
          <h1>Experience</h1>
          <p>From full-stack training to shipping AI systems.</p>
          <a href="/resume.pdf" className="button">Resume (PDF)</a>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          {jobs.map((j) => (
            <article className="job" key={j.company}>
              <div><h2>{j.role}</h2><p>{j.company}<br />{j.period}</p></div>
              <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="band night">
        <div className="wrap split">
          <div>
            <h2>Education</h2>
            <h3>{education.degree}</h3>
            <p>{education.school}<br />{education.period}</p>
          </div>
          <div className="medal">
            <strong>{education.cgpa}</strong>
            <p>CGPA</p>
            <p>{education.award}</p>
          </div>
        </div>
      </section>
      <section className="band sky">
        <div className="wrap">
          <h2>What I work with</h2>
          <dl className="tools wide">
            {toolbox.map((t) => <div key={t.name}><dt>{t.name}</dt><dd>{t.items.join(', ')}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}
