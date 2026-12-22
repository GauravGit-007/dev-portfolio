'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Clip } from '../clip';
import { ContactForm } from '../contact-form';
import { BlackHole, Worlds } from '../multiverse';
import { Problems } from '../notes';
import { PostBody } from '../post-body';
import { getNote, notes, period, problemCount } from '@/lib/data/notes';
import { posts } from '@/lib/data/posts';
import { education, jobs, profile, toolbox } from '@/lib/data/profile';
import { archiveProjects, getProject, mainProjects, projects } from '@/lib/data/projects';
import { formatDate } from '@/lib/utils';
import { Folder, Icon } from './icons';

export interface App {
  title: string;
  icon: JSX.Element;
  body: JSX.Element;
  /** Opening size in pixels. */
  size: [number, number];
}

const fileName = (slug: string) => `${slug}.txt`;

function ProjectsApp() {
  const [view, setView] = useState<'all' | 'main' | 'archive'>('all');
  const list = view === 'all' ? projects : view === 'main' ? mainProjects : archiveProjects;
  return (
    <div className="explorer">
      <div className="side" role="group" aria-label="Show">
        {([['all', 'Everything'], ['main', 'Main work'], ['archive', 'Experiments']] as const).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>{label}</button>
        ))}
      </div>
      <div className="files">
        {list.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="file" title={p.line}><Folder color={p.color} sprite={p.sprite} /><span>{p.name}</span></Link>
        ))}
      </div>
      <p className="status">{list.length} folders</p>
    </div>
  );
}

function ProjectApp({ slug }: { slug: string }) {
  const p = getProject(slug)!;
  return (
    <>
      <div className="toolbar">
        <Link href="/projects">All projects</Link>
        {p.live && <a href={p.live}>Run it live</a>}
        <a href={p.repo}>View the code</a>
        {getNote(slug) && <Link href={`/blog/${slug}`}>What went wrong</Link>}
      </div>
      <div className="doc">
        <header><Folder color={p.color} sprite={p.sprite} /><div><h1>{p.name}</h1><p>{p.kind}, {p.year}</p></div></header>
        <p className="big">{p.summary}</p>
        {p.media && <Clip media={p.media} />}
        {p.facts.length > 0 && (
          <table><tbody>{p.facts.map((f) => <tr key={f.label}><th scope="row">{f.value}</th><td>{f.label}</td></tr>)}</tbody></table>
        )}
        {p.factsNote && <p className="small">{p.factsNote}</p>}
        <h2>How it works</h2>
        <ul>{p.how.map((h) => <li key={h}>{h}</li>)}</ul>
        <h2>Built with</h2>
        <p>{p.stack.join(', ')}</p>
        {p.credit && <p className="small">{p.credit}</p>}
      </div>
    </>
  );
}

const ExperienceApp = () => (
  <div className="doc">
    {jobs.map((j) => (
      <section key={j.company}><h1>{j.role}</h1><p>{j.company}, {j.period}</p><ul>{j.points.map((x) => <li key={x}>{x}</li>)}</ul></section>
    ))}
    <h1>{education.degree}</h1>
    <p>{education.school}, {education.period}</p>
    <div className="award"><strong>{education.award}</strong><p>{education.awardNote}</p></div>
  </div>
);

const AboutApp = () => (
  <div className="doc">
    <header><Icon name="person" /><div><h1>{profile.name}</h1><p>{profile.role}, {profile.place}</p></div></header>
    <p className="big">I build AI that watches, listens and plays. I make language models fit on small GPUs, give coding agents eyes and ears, and run game consoles in browser tabs.</p>
    <p><a href={profile.github}>GitHub</a>, <a href={profile.linkedin}>LinkedIn</a>, <a href={profile.leetcode}>LeetCode</a></p>
    <h2>Installed tools</h2>
    <table><tbody>{toolbox.map((t) => <tr key={t.name}><th scope="row">{t.name}</th><td>{t.items.join(', ')}</td></tr>)}</tbody></table>
  </div>
);

const NotesApp = () => (
  <div className="files list">
    <p>{problemCount} problems from {notes.length} projects: what broke, why, and what fixed it.</p>
    {notes.map((n) => <Link key={n.slug} href={`/blog/${n.slug}`} className="file"><Icon name="text" /><span>{n.name}</span><small>{n.problems.length} problems, {period(n)}</small></Link>)}
    {posts.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="file"><Icon name="text" /><span>{p.title}</span><small>{formatDate(p.date)}</small></Link>)}
  </div>
);

const DisplayApp = () => (
  <div className="doc">
    <h1>Enter the multiverse</h1>
    <p>Change the portfolio’s design, or go back to where you started.</p>
    <Worlds current="desktop" />
  </div>
);

type Line = { text: string; mine?: boolean };

function TerminalApp({ open }: { open: (id: string) => void }) {
  const [lines, setLines] = useState<Line[]>([{ text: 'Type help to see what you can do.' }]);
  const [value, setValue] = useState('');
  const history = useRef<string[]>([]);
  const at = useRef(0);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.parentElement?.scrollTo(0, 1e6); }, [lines]);

  const run = (input: string): string | null => {
    const [command, ...rest] = input.trim().split(/\s+/);
    const arg = rest.join(' ').toLowerCase();
    switch (command.toLowerCase()) {
      case '': return '';
      case 'help': return 'ls            list projects\nopen <name>   open a project\nabout         who I am\nwork          where I have worked\ntools         what I work with\nmail          write to me\nclear         empty this window';
      case 'ls': return projects.map((p) => `${p.slug.padEnd(30)}${p.kind}`).join('\n');
      case 'open': {
        const p = arg && projects.find((x) => x.slug.includes(arg) || x.name.toLowerCase().includes(arg));
        if (!p) return arg ? `No project matches "${arg}". Try ls.` : 'Open what? Try: open medusa';
        open(`/projects/${p.slug}`);
        return `Opening ${p.name}`;
      }
      case 'about': case 'whoami': open('app:about'); return `${profile.name}, ${profile.role}, ${profile.place}`;
      case 'work': open('/experience'); return 'Opening Experience';
      case 'tools': return toolbox.map((t) => `${t.name}: ${t.items.join(', ')}`).join('\n');
      case 'mail': open('/contact'); return 'Opening Mail';
      case 'clear': return null;
      case 'sudo': return 'Nice try.';
      default: return `"${command}" is not a command. Type help.`;
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const out = run(value);
    if (value.trim()) history.current.push(value);
    at.current = history.current.length;
    setLines((l) => (out === null ? [] : [...l, { text: value, mine: true }, ...(out ? [{ text: out }] : [])]));
    setValue('');
  };
  const recall = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    at.current = Math.min(history.current.length, Math.max(0, at.current + (e.key === 'ArrowUp' ? -1 : 1)));
    setValue(history.current[at.current] ?? '');
  };

  return (
    <div className="term" onClick={(e) => !getSelection()?.toString() && e.currentTarget.querySelector('input')?.focus()}>
      <div role="log">{lines.map((l, i) => <pre key={i}>{l.mine ? `> ${l.text}` : l.text}</pre>)}</div>
      <form onSubmit={submit}><label htmlFor="command">&gt;</label><input id="command" aria-label="Command" value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={recall} autoComplete="off" autoCapitalize="off" spellCheck={false} /></form>
      <div ref={end} />
    </div>
  );
}

/** What a window shows. Page paths are windows too, so every link still works. */
export function getApp(id: string, open: (id: string) => void): App {
  const [, section, slug] = id.split('/');
  const project = section === 'projects' && slug ? getProject(slug) : undefined;
  const post = section === 'blog' && slug ? posts.find((p) => p.slug === slug) : undefined;
  if (project) return { title: project.name, icon: <Folder color={project.color} sprite={project.sprite} />, body: <ProjectApp slug={slug} />, size: [780, 600] };
  const note = section === 'blog' && slug ? getNote(slug) : undefined;
  if (note) return { title: `${fileName(note.slug)} - Notepad`, icon: <Icon name="text" />, body: <><div className="toolbar"><Link href="/blog">All notes</Link>{note.project && <Link href={`/projects/${note.project}`}>The project</Link>}</div><div className="doc"><h1>{note.name}</h1><p>{period(note)}</p><p className="big">{note.text}</p>{note.read && <p><Link href={`/blog/${note.read.slug}`}>{note.read.title}</Link></p>}<Problems note={note} /></div></>, size: [760, 620] };
  if (post) return { title: `${fileName(post.slug)} - Notepad`, icon: <Icon name="text" />, body: <div className="doc note"><h1>{post.title}</h1><p>{formatDate(post.date)}</p><PostBody content={post.content} /></div>, size: [680, 560] };
  switch (id) {
    case '/projects': return { title: 'Projects', icon: <Folder />, body: <ProjectsApp />, size: [820, 540] };
    case '/experience': return { title: 'Experience', icon: <Icon name="work" />, body: <ExperienceApp />, size: [700, 560] };
    case '/blog': return { title: 'Notes', icon: <Folder color="#8fc7ff" />, body: <NotesApp />, size: [680, 580] };
    case '/contact': return { title: 'New message', icon: <Icon name="mail" />, body: <div className="doc"><p>To: <a href={`mailto:${profile.email}`}>{profile.email}</a></p><ContactForm /></div>, size: [560, 600] };
    case 'app:about': return { title: 'About me', icon: <Icon name="person" />, body: <AboutApp />, size: [640, 540] };
    case 'app:terminal': return { title: 'Terminal', icon: <Icon name="terminal" />, body: <TerminalApp open={open} />, size: [680, 400] };
    case 'app:display': return { title: 'Multiverse', icon: <span className="ico"><BlackHole /></span>, body: <DisplayApp />, size: [560, 480] };
    default: return { title: 'File not found', icon: <Icon name="text" />, body: <div className="doc"><h1>There’s nothing here</h1><p>This page doesn’t exist, or it has moved.</p><p><Link href="/projects">Open Projects</Link></p></div>, size: [420, 240] };
  }
}
