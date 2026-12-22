export interface Post {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  content: string;
}

export const posts: Post[] = [
  {
    slug: 'finding-boss-fights',
    title: 'What 47 boss fights taught me about finding highlights',
    date: '2026-12-23',
    tags: ['Medusa', 'Audio', 'Computer vision'],
    content: `
Most highlight finders listen for a sudden loud moment. On my own streams that method missed more than half of the boss fights.

## The test

I used two Phantom Blade Zero streams, 2.5 and 2 hours long. The game's health bar gives every boss attempt exactly, 47 in total, so it served as the answer key.

- Sudden loud moments found 21 of 47
- Long loud stretches found 46 of 47
- Reading the health bar found all 47

## Why spikes fail

A spike needs a sudden jump. A boss fight is loud from start to end, so there is no jump inside it. The fix was to look for 15 seconds or more in the loudest 30% of the stream.

## What else I learned

- Compare loudness with the median of the surrounding 30 seconds. A z-score hides spikes when the background is loud and uneven.
- A frame with 100 or more characters on it was always a menu in these streams, never a fight.
- A visible weapon does not mean combat when the player always carries one.
- The best detector used no model at all. It reads four rows of pixels.

Two streams of one game is still a small test. The full numbers are in the Medusa repo, in docs/findings.md.
    `
  }
];
