/** The home page headline. Each line is one project, in one sentence. */
export interface Line {
  slug: string;
  text: string;
  /** The same idea for the In motion design: a lead-in and three short words. */
  big: { lead: string; words: [string, string, string]; eyes?: boolean };
}

export const lines: Line[] = [
  { slug: 'sharingan', text: 'I teach AI to find the best minute in hours of video.', big: { lead: 'I build AI that', words: ['watches', 'listens', '& clips'], eyes: true } },
  { slug: 'medusa', text: 'I give coding agents eyes, so they can see the screen.', big: { lead: 'I give agents eyes that', words: ['see', 'read', '& report'], eyes: true } },
  { slug: 'daredevil', text: 'I pull human voices out from under roaring games.', big: { lead: 'I pull voices out of', words: ['noise', 'music', '& chaos'] } },
  { slug: 'turboquant', text: 'I make long AI prompts fit on small graphics cards.', big: { lead: 'I make AI memory', words: ['smaller', 'lighter', '& longer'] } },
  { slug: 'pookie-boy-advance', text: 'I put a whole game console inside a browser tab.', big: { lead: 'I run game consoles in', words: ['browsers', 'laptops', '& phones'] } },
  { slug: 'bharat-samvidhan-ai', text: 'I make the Constitution of India answer questions.', big: { lead: 'I make the law', words: ['findable', 'readable', '& cited'] } },
  { slug: 'nolan-video-automation', text: 'I turn a written script into a finished video.', big: { lead: 'I built a studio that', words: ['plans', 'shoots', '& edits'] } },
  { slug: 'harvest-signal-trading', text: 'I judge trading signals by what the market did next.', big: { lead: 'I build systems that', words: ['read', 'decide', '& check'] } },
  { slug: 'automation-workflows', text: 'I build workflows that do the boring work for you.', big: { lead: 'I build workflows that', words: ['listen', 'sort', '& reply'] } },
  { slug: 'omnitrix-os', text: 'I wrote a kernel to learn how a computer wakes up.', big: { lead: 'I wrote a kernel that', words: ['boots', 'prints', '& halts'] } },
];
