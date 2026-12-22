import { ContactForm } from '@/components/contact-form';
import { PageHead } from '@/components/page-head';
import { profile } from '@/lib/data/profile';
import { StyleId } from '@/lib/styles';

export const metadata = { title: 'Contact', description: 'Get in touch with Gaurav Jha.' };

export default function ContactPage({ params }: { params: { style: StyleId } }) {
  if (params.style === 'desktop') return null; // shown as a window instead
  return (
    <>
      <PageHead style={params.style} title="Say hello" text="A job, a project, or a game I should try. All welcome." />
      <section className="band">
        <div className="wrap split">
          <ContactForm />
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
