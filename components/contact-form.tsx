'use client';

import { FormEvent, useState } from 'react';
import { profile } from '@/lib/data/profile';

export function ContactForm() {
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
  );
}
