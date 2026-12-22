/** Headings, lists, fenced code and paragraphs: all the posts use. */
function renderText(text: string) {
  return text.trim().split(/\n{2,}/).map((block, i) => {
    if (block.startsWith('### ')) return <h3 key={i}>{block.slice(4)}</h3>;
    if (block.startsWith('## ')) return <h2 key={i}>{block.slice(3)}</h2>;
    const lines = block.split('\n');
    const at = lines.findIndex((l) => /^(- |\d+\. )/.test(l));
    if (at >= 0) {
      const List = lines[at].startsWith('- ') ? 'ul' : 'ol';
      return (
        <div key={i}>
          {at > 0 && <p>{lines.slice(0, at).join(' ')}</p>}
          <List>{lines.slice(at).map((l) => <li key={l}>{l.replace(/^(- |\d+\. )/, '')}</li>)}</List>
        </div>
      );
    }
    return <p key={i}>{block}</p>;
  });
}

export function PostBody({ content }: { content: string }) {
  return (
    <>
      {content.split('```').map((part, i) =>
        i % 2 ? <pre key={i}><code>{part.replace(/^\w*\n/, '')}</code></pre> : <div key={i}>{renderText(part)}</div>
      )}
    </>
  );
}
