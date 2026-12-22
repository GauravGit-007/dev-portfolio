import { StyleId } from '@/lib/styles';
import { Stretch } from './motion/stretch';

export function PageHead({ style, title, text, children }: { style: StyleId; title: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="band page-head">
      <div className="wrap">
        <h1>{style === 'motion' ? <Stretch text={title} /> : title}</h1>
        <p>{text}</p>
        {children}
      </div>
    </section>
  );
}
