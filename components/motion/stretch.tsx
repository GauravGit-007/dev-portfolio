/** A line of type whose letters keep changing width, one after another. Read out as normal text. */
export function Stretch({ text, className = 'stretch' }: { text: string; className?: string }) {
  let n = 0;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className={className} aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span key={w} className="word">{word.split('').map((letter, i) => <i key={i} style={{ '--i': n++ } as React.CSSProperties}>{letter}</i>)}</span>
        ))}
      </span>
    </>
  );
}
