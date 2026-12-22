'use client';

import { FormEvent, useState } from 'react';
import { profile } from '@/lib/data/profile';

export default function ContactPage() {
  const [opened, setOpened] = useState(false);

  // No server: the form writes the email, the visitor's own mail app sends it.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get('subject')));
    const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <>
      <section className="band page-head">
        <div className="wrap">
          <h1>Say hello</h1>
          <p>A job, a project, or a game I should try. All welcome.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <form onSubmit={onSubmit}>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" autoComplete="name" required />
            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" required />
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={7} required />
            <button type="submit" className="button">Write it in my email app</button>
            <p role="status">{opened && <>Your email app should be open with the message ready. If nothing happened, write to {profile.email}.</>}</p>
          </form>
          <div className="contact-links">
            <h2>Or go direct</h2>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
            <p>{profile.place}</p>
          </div>
        </div>
      </section>
    </>
  );
}
