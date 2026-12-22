/** Problems I hit in each project, taken from its commits, docs and test logs. Newest project first. */

export const kinds = ['Models', 'Data', 'Speed', 'Sound', 'Phones', 'Deploying', 'Code'] as const;
export type Kind = (typeof kinds)[number];

export interface Problem {
  title: string;
  kind: Kind;
  date: string;
  wrong: string;
  /** Left out when the repo doesn't show the cause. */
  why?: string;
  fix: string;
  /** Not solved yet: `fix` then says where it stands. */
  open?: boolean;
  /** Where it can be checked: a commit, or a file in the repo. */
  source: { commit: string } | { file: string };
}

export interface Note {
  slug: string;
  name: string;
  repo: string;
  /** The project's page on this site, if it has one. */
  project?: string;
  from: string;
  to: string;
  text: string;
  /** A longer piece on the same project. */
  read?: { slug: string; title: string };
  problems: Problem[];
}

const c = (commit: string) => ({ commit });
const f = (file: string) => ({ file });

export const notes: Note[] = [
  {
    slug: 'pookie-boy-advance',
    name: 'Pookie Boy Advance',
    repo: 'PookieBoyAdvance',
    project: 'pookie-boy-advance',
    from: '2026-03-31',
    to: '2026-12-23',
    text: 'A Game Boy Advance in a browser tab. The hard parts were time, sound and thumbs: running at the right speed, never dropping a note, and buttons that work on glass.',
    problems: [
      {
        title: 'On-screen buttons did nothing',
        kind: 'Phones', date: '2026-03-31', source: c('0317a55'),
        wrong: 'The keyboard worked, but tapping the buttons on a phone had no effect in the game.',
        why: 'The touch buttons called keyDown and keyUp on the emulator’s keypad. Those two methods didn’t exist.',
        fix: 'I added both methods to the keypad, so touch and keyboard now press the same keys.',
      },
      {
        title: 'Save states came back broken',
        kind: 'Data', date: '2026-03-31', source: c('26eaae5'),
        wrong: 'Saving looked fine. Loading the save did not bring the game back.',
        why: 'I saved the state as JSON. The console’s memory is raw binary, and JSON can’t hold it.',
        fix: 'I packed the state into a binary file first, then encoded that for storage.',
      },
      {
        title: 'The sound cracked',
        kind: 'Sound', date: '2026-03-31', source: c('94def69'),
        wrong: 'Games played with a cracking noise.',
        fix: 'I made sure the browser’s audio was awake before playing. The lasting fix came in December, when sound got a thread of its own.',
      },
      {
        title: 'The game loop drifted on phones',
        kind: 'Speed', date: '2026-03-31', source: c('cd9d50b'),
        wrong: 'Frames came at uneven times, so movement looked rough.',
        why: 'The loop ran on a timer, which knows nothing about when the screen draws.',
        fix: 'I moved it to requestAnimationFrame, which runs once for every screen refresh.',
      },
      {
        title: 'The D-pad stretched after using the joystick',
        kind: 'Phones', date: '2026-03-31', source: c('43e4b4e'),
        wrong: 'Switching from the joystick back to the D-pad left it out of shape.',
        why: 'The D-pad had no fixed size of its own, so its shape depended on the layout around it.',
        fix: 'I gave it a fixed size and scaled it as one piece.',
      },
      {
        title: 'The joystick knob would not move',
        kind: 'Phones', date: '2026-04-02', source: c('8ba45bb'),
        wrong: 'The joystick read your thumb, but its knob stayed still.',
        why: 'The code moved the knob with a CSS transform. A style rule marked !important was setting the same property, and it won every time.',
        fix: 'I centred the knob with its position instead and left the transform to the code.',
      },
      {
        title: 'Decoration slowed the game down',
        kind: 'Speed', date: '2026-04-02', source: c('5af4cd1'),
        wrong: 'Controls lagged on phones while a game was running.',
        why: 'Blurs, glows and looping animations were competing with the emulator for the same phone.',
        fix: 'All of them switch off while a game is running on a phone.',
      },
      {
        title: 'Controls were tiny on computers',
        kind: 'Code', date: '2026-04-02', source: c('804ede8'),
        wrong: 'The same buttons were a good size on a tablet and tiny on a computer.',
        why: 'Their sizes were CSS variables defined only inside the tablet rules. Everywhere else they were undefined.',
        fix: 'I set base sizes for every screen and let small screens override them.',
      },
      {
        title: 'My clever timing made it worse',
        kind: 'Speed', date: '2026-04-02', source: c('7fb0728'),
        wrong: 'I added frame skipping and a smaller sound buffer to reduce lag. The game got laggier and jammed.',
        fix: 'I took it out the same day and went back to the simple loop with a large buffer. The timing was solved properly in December.',
      },
      {
        title: 'One layout could not fit every hand',
        kind: 'Phones', date: '2026-04-03', source: c('3956cc6'),
        wrong: 'Each fix for one phone broke the layout on another. I rewrote it several times in two days.',
        why: 'I was choosing fixed positions for screens and hands I had never seen.',
        fix: 'Players can now drag, pinch and stretch every control and the screen. Portrait and landscape are remembered separately.',
      },
      {
        title: 'Save states were still missing parts',
        kind: 'Data', date: '2026-12-23', source: c('f9d4358'),
        wrong: 'A loaded game could continue in a slightly wrong state.',
        why: 'The snapshot covered most of the console, but not things like CPU mode, wait states, the clock and the save chip.',
        fix: 'Every part is now saved, with a version number. If a load fails, the game goes back to where it was.',
      },
      {
        title: 'Games ran too fast on good screens',
        kind: 'Speed', date: '2026-12-23', source: c('f9d4358'),
        wrong: 'On a screen faster than 60 Hz, the whole game sped up.',
        why: 'The loop ran one game frame for every screen refresh, so more refreshes meant more game.',
        fix: 'It now counts real time and runs a frame only when one is due, using the console’s own clock: 280,896 cycles a frame.',
      },
      {
        title: 'Crash Bandicoot crashed the emulator',
        kind: 'Code', date: '2026-12-23', source: c('f9d4358'),
        wrong: 'The game froze, with no message.',
        why: 'It uses a memory copy that repeats at once. My code started each repeat from inside the last one and never came back.',
        fix: 'I removed the endless repeat. A crashed game now says so.',
      },
      {
        title: 'Sound cut out whenever a frame was late',
        kind: 'Sound', date: '2026-12-23', source: c('d655f29'),
        wrong: 'Any small stutter in the picture was also a gap in the sound.',
        why: 'Sound was made on the same thread as the game, just in time. A late frame left nothing to play.',
        fix: 'Sound now plays from its own thread with a small reserve. It keeps its pitch in fast forward too.',
      },
    ],
  },
  {
    slug: 'this-portfolio',
    name: 'This portfolio',
    repo: 'dev-portfolio',
    from: '2026-02-24',
    to: '2026-12-23',
    text: 'The site you are reading. The first version looked finished, but parts of it led nowhere.',
    problems: [
      {
        title: 'Every link on the blog was broken',
        kind: 'Code', date: '2026-12-23', source: c('55319df'),
        wrong: 'Clicking a post opened a “not found” page.',
        why: 'The list and the posts lived in two files with different names for the same articles.',
        fix: 'Both now read from one file, so a link can’t exist without its page.',
      },
      {
        title: 'The contact form sent messages to nobody',
        kind: 'Deploying', date: '2026-12-23', source: c('55319df'),
        wrong: 'The form looked fine, but there was no working server behind it.',
        fix: 'It now opens your own email app with the message filled in. There is no server left to fail.',
      },
      {
        title: 'Safari blew the pictures up',
        kind: 'Code', date: '2026-12-23', source: c('dd5688e'),
        wrong: 'Project pictures were the right size in Chrome and enormous in Safari.',
        why: 'Safari ignores the column width for a drawing that has no width of its own.',
        fix: 'I gave the drawings a width, and now check every page in both browser engines.',
      },
      {
        title: 'The black hole looked flat',
        kind: 'Speed', date: '2026-12-23', source: c('e7a5e55'),
        wrong: 'The first version was a spinning flat drawing, like a game from the 1990s.',
        why: 'What makes a black hole look real is light bending around it, and a flat drawing has no light to bend.',
        fix: 'The graphics card now follows each ray of light around the hole. It still runs smoothly on a laptop’s built-in graphics.',
      },
    ],
  },
  {
    slug: 'sharingan',
    name: 'Sharingan',
    repo: 'Sharingan',
    project: 'sharingan',
    from: '2026-12-02',
    to: '2026-12-10',
    text: 'My fork of ClipKaro, which cuts long streams into clips. It chose clips by reading what was said. These are the problems from teaching it to look as well.',
    problems: [
      {
        title: 'A silent boss win was invisible',
        kind: 'Data', date: '2026-12-02', source: c('f1951c6'),
        wrong: 'The best moment of a stream could be missed because nobody said a word.',
        why: 'Clips were picked from the transcript alone.',
        fix: 'What is on screen is now written next to the words, so both are read together.',
      },
      {
        title: '“There is no combat” counted as combat',
        kind: 'Models', date: '2026-12-02', source: c('f1951c6'),
        wrong: 'The vision model said there was no fight, and the clipper could note a fight.',
        why: 'A search for the word “combat” also finds sentences that deny it. The model also repeats stock phrases.',
        fix: 'Denials are understood, repeats are ignored, and a stock phrase can support a note but never create one.',
      },
      {
        title: 'Clips with no speech were thrown away',
        kind: 'Code', date: '2026-12-02', source: c('f1951c6'),
        wrong: 'Even when a silent moment was chosen, the cutter dropped it.',
        why: 'Clip edges were matched to spoken words. With no words, there were no edges.',
        fix: 'A silent range now keeps its own start and end.',
      },
      {
        title: 'Some clips came out too quiet',
        kind: 'Sound', date: '2026-12-02', source: c('f1951c6'),
        wrong: 'Clips with a shout followed by silence missed the loudness target of -14 LUFS.',
        why: 'Correcting loudness in one pass has to guess, and a single shout spoils the guess.',
        fix: 'The result is measured. If it’s off, it’s mixed once more with the measured correction.',
      },
      {
        title: 'Quiet fights left no trace at all',
        kind: 'Data', date: '2026-12-02', source: c('522180f'),
        wrong: 'In Control, a fight can be quiet and look like walking around.',
        fix: 'Red dots on the game’s own minimap are checked once a second. It was right in all 5 windows I checked by hand.',
      },
      {
        title: 'One game’s rules were baked into the code',
        kind: 'Code', date: '2026-12-09', source: c('27ffd95'),
        wrong: 'Supporting a second game would have meant changing the program.',
        fix: 'Each game now has a folder with its guide, names and screen layout. The code knows nothing about any single game.',
      },
      {
        title: 'Silent clips gave viewers nothing to follow',
        kind: 'Data', date: '2026-12-09', source: c('ef176cb'),
        wrong: 'With no captions, a boss attempt was hard to understand.',
        fix: 'Short labels such as “ATTEMPT 8” or “BOSS 15%” fill the gaps and step aside when someone speaks.',
      },
      {
        title: 'Each run used too much Claude',
        kind: 'Models', date: '2026-12-09', source: c('8adbd5d'),
        wrong: 'The helper agents ran on the same model as the main session, however large it was.',
        fix: 'The helpers now run on Sonnet, a smaller model.',
      },
    ],
  },
  {
    slug: 'medusa',
    name: 'Medusa',
    repo: 'Medusa',
    project: 'medusa',
    from: '2026-12-02',
    to: '2026-12-10',
    text: 'Eyes for a coding agent. I tested each part before keeping it, first on 11 minutes of gameplay, then on two boss-fight streams of 4.5 hours in total.',
    read: { slug: 'finding-boss-fights', title: 'What 47 boss fights taught me about finding highlights' },
    problems: [
      {
        title: 'It missed 15 of 24 boss fights',
        kind: 'Sound', date: '2026-12-09', source: f('docs/findings.md'),
        wrong: 'On a 2-hour stream it found only 9 fights.',
        why: 'It listened for sudden jumps in loudness. A boss fight is loud from start to end, so there is no jump inside it.',
        fix: 'It now also looks for long loud stretches. The same stream gave 23 of 24 from sound alone.',
      },
      {
        title: 'Menus looked like action',
        kind: 'Data', date: '2026-12-09', source: f('docs/findings.md'),
        wrong: 'Many of the “events” were inventory, map and quest screens.',
        fix: 'A frame with 100 or more characters of text is dropped. In both streams that was always a menu.',
      },
      {
        title: 'A loud background hid the spikes',
        kind: 'Sound', date: '2026-12-02', source: f('docs/findings.md'),
        wrong: 'Clear bangs didn’t stand out when the stream was already loud and uneven.',
        why: 'I used a z-score, which grows with the background noise and buries the spike.',
        fix: 'Each second is compared with the median of the 30 seconds around it.',
      },
      {
        title: 'Loudness was measured over the wrong time',
        kind: 'Sound', date: '2026-12-02', source: f('docs/findings.md'),
        wrong: 'The values I asked for every second were not one second apart.',
        why: 'FFmpeg’s reset setting counts audio frames, not seconds.',
        fix: 'The sound is first cut into blocks of exactly one second, then measured.',
      },
      {
        title: 'Every scene scored the maximum for motion',
        kind: 'Data', date: '2026-12-02', source: f('docs/findings.md'),
        wrong: 'Walking and fighting got the same score.',
        why: 'I had capped the score at 1. In a 60 fps game, two frames a second apart always differ enough to hit it.',
        fix: 'I removed the cap.',
      },
      {
        title: 'Checking fewer frames saved no time',
        kind: 'Speed', date: '2026-12-02', source: f('docs/findings.md'),
        wrong: 'One frame every five seconds took as long as one every second.',
        why: 'The time goes into decoding the video, not into comparing frames.',
        fix: 'I kept motion as a second opinion for longer action and made sound the main detector: 1.4 seconds of work for 11 minutes of video.',
      },
      {
        title: 'The small video model made things up',
        kind: 'Models', date: '2026-12-02', source: f('docs/findings.md'),
        wrong: 'SmolVLM2 understood 0 of 3 test scenes and invented details.',
        fix: 'I dropped it for Qwen2-VL, which understood all 3. It’s slower, but still fits on a 6 GB card.',
      },
      {
        title: 'Florence-2 only half loaded',
        kind: 'Models', date: '2026-12-02', source: f('docs/findings.md'),
        wrong: 'The model started with parts of it missing.',
        why: 'The original download relies on code that no longer matches the current Transformers library.',
        fix: 'The community version works with the classes built into the library.',
      },
      {
        title: 'A visible weapon is not a fight',
        kind: 'Models', date: '2026-12-02', source: f('docs/findings.md'),
        wrong: 'Calm scenes were labelled as combat.',
        why: 'In many games the player always carries a weapon.',
        fix: 'It looks for a weapon being used: a sound spike, a flash or text on screen.',
      },
    ],
  },
  {
    slug: 'daredevil',
    name: 'Daredevil',
    repo: 'Daredevil',
    project: 'daredevil',
    from: '2026-12-09',
    to: '2026-12-10',
    text: 'Ears for a coding agent. It has one job: hear a person talking under a loud game. I measured it on one 20-second Hinglish sample, so these are small numbers.',
    problems: [
      {
        title: 'The transcript stopped halfway through a fight',
        kind: 'Sound', date: '2026-12-09', source: c('652f269'),
        wrong: 'With the game 5 dB louder than the voice, plain transcription caught 30% of the words.',
        why: 'The speech model hears one mixed sound, and the game wins.',
        fix: 'The voice is separated from the game, then each line is found, boosted and written down alone. That gave 52%.',
      },
      {
        title: 'It invents words when the game is very loud',
        kind: 'Models', date: '2026-12-09', open: true, source: f('README.md'),
        wrong: 'With the game 10 dB louder it catches 32% of the words, up from 18%, but it also makes more up.',
        fix: 'Every line now says how loud the voice and the game were, so you can judge how far to trust it.',
      },
      {
        title: 'At 15 dB nothing gets through',
        kind: 'Sound', date: '2026-12-09', open: true, source: f('README.md'),
        wrong: 'When the game is 15 dB louder, both methods catch 0%.',
        fix: 'This is the limit today. The benchmark is in the repo, so any new idea can be tested against it.',
      },
    ],
  },
  {
    slug: 'bharat-samvidhan-ai',
    name: 'Bharat Samvidhan AI',
    repo: 'Bharat-Samvidhan-Ai',
    project: 'bharat-samvidhan-ai',
    from: '2026-06-16',
    to: '2026-06-23',
    text: 'Questions and answers over the Constitution of India and the Indian Penal Code. First it had to find the right law. Then it had to survive being put online.',
    problems: [
      {
        title: 'Ten copies of one model filled the memory',
        kind: 'Speed', date: '2026-06-22', source: f('dev notes/task report.md'),
        wrong: 'With ten questions at once, Windows ran out of memory.',
        why: 'Each request loaded its own copy of the model that ranks results.',
        fix: 'One copy is now shared by all requests. My laptop handles four questions at once, and that limit is the hardware.',
      },
      {
        title: 'One long article pushed out the rest',
        kind: 'Models', date: '2026-06-22', source: f('dev notes/rag_review_report.md'),
        wrong: 'An answer could rest on a single article even when several mattered.',
        why: 'The model was given at most 450 words. One long article used them all.',
        fix: 'The limit is now 1,500 words.',
      },
      {
        title: 'Asking about Article 21 skipped 21A',
        kind: 'Data', date: '2026-06-22', source: f('dev notes/rag_review_report.md'),
        wrong: 'Neighbouring articles were fetched for context, but the right to education, 21A, was missed.',
        why: 'I found neighbours by adding and subtracting 1. The number after 21 is 22, but the next law is 21A.',
        fix: 'Neighbours now come from their position in the document, not from arithmetic.',
      },
      {
        title: 'A setting that did nothing',
        kind: 'Code', date: '2026-06-22', source: f('dev notes/rag_review_report.md'),
        wrong: 'Changing the embedding model in the settings had no effect.',
        why: 'Its name was also written directly into three other files.',
        fix: 'Every file now reads the one setting.',
      },
      {
        title: 'The database would not open online',
        kind: 'Deploying', date: '2026-06-22', source: c('baf9f65'),
        wrong: 'The server said a column was missing from the database.',
        why: 'The server was set to install a much older ChromaDB than the database needed.',
        fix: 'My first fix deleted the database when this happened, which hid the cause. The real fix was one line: the right version, 1.5.9.',
      },
      {
        title: 'The server could not write to its own folders',
        kind: 'Deploying', date: '2026-06-22', source: c('8c3d658'),
        wrong: 'It worked on my laptop and got “permission denied” on Hugging Face.',
        why: 'Hugging Face runs the app as an ordinary user, not as the administrator.',
        fix: 'The app’s folders are opened to that user when it’s built.',
      },
      {
        title: 'The Groq library broke twice in ten minutes',
        kind: 'Deploying', date: '2026-06-22', source: c('7b1c2c1'),
        wrong: 'First it failed to start. Then it rejected one of my settings.',
        why: 'It didn’t work with the newest httpx, and this version knows max_tokens, not max_completion_tokens.',
        fix: 'I fixed httpx to a version that works and used the older setting name.',
      },
      {
        title: 'One person’s details could reach another',
        kind: 'Data', date: '2026-06-23', source: c('078992f'),
        wrong: 'The app remembers facts you tell it. Everyone shared the same memory.',
        why: 'I built it for one user on one laptop, then put it online.',
        fix: 'Each fact is now stored with its chat session, and only that session can read it.',
      },
    ],
  },
  {
    slug: 'turboquant',
    name: 'TurboQuant',
    repo: 'TurboQuant',
    project: 'turboquant',
    from: '2026-04-29',
    to: '2026-04-29',
    text: 'It shrinks a language model’s short-term memory. The repo is a single commit, so this list comes from its report and code.',
    problems: [
      {
        title: 'Long prompts ran out of graphics memory',
        kind: 'Models', date: '2026-04-29', source: f('SUMMARY_REPORT.md.resolved'),
        wrong: 'The model’s cache grows with every token until a small card is full.',
        fix: 'Each token’s cache is stored in 8 bits instead of 16. In the stress test it went from 46.99 MB to 24.96 MB.',
      },
      {
        title: 'The cache kept changing shape',
        kind: 'Code', date: '2026-04-29', source: f('kv_quantizer.py'),
        wrong: 'The same code can’t read the cache from every version of Transformers.',
        why: 'The library has stored it in three different ways over time.',
        fix: 'The compressor checks which of the three it has been given and handles each.',
      },
      {
        title: 'Flat values would divide by zero',
        kind: 'Code', date: '2026-04-29', source: f('kv_quantizer.py'),
        wrong: 'If all of a token’s values are equal, its range is zero, and the scaling divides by that range.',
        fix: 'The scale has a tiny minimum, so it can never be zero.',
      },
    ],
  },
  {
    slug: 'cine-emoji',
    name: 'Cine Emoji',
    repo: 'Cine_emoji',
    project: 'cine-emoji',
    from: '2026-03-26',
    to: '2026-03-27',
    text: 'Guess the film from its emojis. It was built and put online in two days, and most of the trouble came from putting it online.',
    problems: [
      {
        title: 'The server would not install',
        kind: 'Deploying', date: '2026-03-26', source: c('6176a63'),
        wrong: 'The build failed on the hosting service.',
        why: 'The server used Python 3.14, and I had fixed the packages to versions older than it.',
        fix: 'I removed the fixed versions, so it installs ones that support the new Python.',
      },
      {
        title: 'The page crashed inside other apps',
        kind: 'Phones', date: '2026-03-26', source: c('40c96b1'),
        wrong: 'Opening the link from another app on Android crashed the page.',
        why: 'A grain texture was drawn with a heavy SVG filter, too much for those built-in browsers.',
        fix: 'I replaced it with a simple gradient.',
      },
      {
        title: 'The AI kept picking the same films',
        kind: 'Models', date: '2026-03-26', source: c('0d2dac3'),
        wrong: 'Asking for a random film gave the same few again and again.',
        why: 'Each request starts fresh, so the model doesn’t know what it said before.',
        fix: 'The game keeps a list of films already played and tells the model not to use them.',
      },
      {
        title: 'Anyone could use up my AI quota',
        kind: 'Deploying', date: '2026-03-27', source: c('02c0d71'),
        wrong: 'The address that creates a round was open to unlimited requests.',
        fix: 'The server now limits how often each visitor can ask.',
      },
      {
        title: 'Two hosts were one too many',
        kind: 'Deploying', date: '2026-03-27', source: c('8325e15'),
        wrong: 'The page was on Vercel and the server on Render, with extra code just to help them find each other.',
        fix: 'I moved the server to Vercel too, and that code went away.',
      },
      {
        title: 'After the move, the home page was a 404',
        kind: 'Deploying', date: '2026-03-27', source: c('71fa8ea'),
        wrong: 'The server worked, but the game itself was gone.',
        why: 'An old style of Vercel setting built only the server and ignored the page.',
        fix: 'I removed the old setting and pointed the home address at the page.',
      },
    ],
  },
  {
    slug: 'udaan',
    name: 'Udaan',
    repo: 'Udaan',
    project: 'udaan',
    from: '2025-07-04',
    to: '2026-03-07',
    text: 'A flight dashboard. Its server began as a small repo of its own in July 2025 and moved in here in March 2026.',
    problems: [
      {
        title: 'One comma stopped the server',
        kind: 'Code', date: '2025-07-04', source: c('8311b5e'),
        wrong: 'I removed an import I didn’t need, and the server no longer started.',
        why: 'I left the comma behind, which Python doesn’t allow there.',
        fix: 'I took out the comma one commit later. Run it before you push it.',
      },
      {
        title: 'The flight data ran out',
        kind: 'Data', date: '2026-03-06', source: f('backend/aviation_api.py'),
        wrong: 'Past its limit, the flight service sends back an empty list.',
        fix: 'The server falls back to sample data, so the dashboard still opens.',
      },
      {
        title: 'One missing value took down the page',
        kind: 'Code', date: '2026-03-06', source: c('37ad57e'),
        wrong: 'The whole dashboard crashed when a route came back incomplete.',
        why: 'The chart assumed every route had a name and numbers.',
        fix: 'Missing names show as “Unknown” and missing numbers as 0.',
      },
      {
        title: 'The server folder was empty on GitHub',
        kind: 'Deploying', date: '2026-03-07', source: c('6cdaa8e'),
        wrong: 'Everything was on my laptop, but the hosting service found an empty folder.',
        why: 'The folder was a Git repo of its own, so GitHub stored only a pointer to it.',
        fix: 'I removed the inner repo and added the files themselves.',
      },
      {
        title: 'Imports worked at home and failed online',
        kind: 'Deploying', date: '2026-03-07', source: c('52afa99'),
        wrong: 'The server couldn’t find its own files once deployed.',
        why: 'It ran from inside the folder on my laptop, and as a package online.',
        fix: 'I made the folder a proper package and used relative imports.',
      },
      {
        title: 'A small addition deleted an answer',
        kind: 'Code', date: '2026-03-07', source: c('a35f339'),
        wrong: 'Right after I added a health check, the AI insights came back empty.',
        why: 'My edit had replaced the line that returned them.',
        fix: 'I put the line back 28 seconds later.',
      },
    ],
  },
  {
    slug: 'real-achievements',
    name: 'Real Achievements',
    repo: 'Real_achivements',
    project: 'real-achievements',
    from: '2026-02-17',
    to: '2026-02-18',
    text: 'A goal tracker with a streak map. I moved it from my laptop to the cloud in a day and kept a log of what broke.',
    problems: [
      {
        title: 'A new database would have broken the page',
        kind: 'Data', date: '2026-02-17', source: f('context.md'),
        wrong: 'I moved from SQLite to MongoDB, which names every record’s ID differently.',
        fix: 'The server renames the ID before sending it, so the page didn’t have to change.',
      },
      {
        title: 'The live page was calling itself',
        kind: 'Deploying', date: '2026-02-17', source: c('713893b'),
        wrong: 'It worked at home, but online it had nowhere to get its goals from.',
        why: 'The page asked its own address for data. The server was on a different host.',
        fix: 'The server’s address is now a setting, different at home and online.',
      },
      {
        title: 'Four letters failed the build',
        kind: 'Deploying', date: '2026-02-17', source: c('1c27f81'),
        wrong: 'It ran on my laptop, but the build on Vercel stopped with an error.',
        why: 'One import ended in “.tsx”, which TypeScript doesn’t accept.',
        fix: 'I removed the ending.',
      },
      {
        title: 'The database refused a correct password',
        kind: 'Deploying', date: '2026-02-17', source: f('context.md'),
        wrong: 'Login failed, though the details looked right.',
        why: 'User names are case-sensitive, and mine started with the wrong case.',
        fix: 'One capital letter.',
      },
      {
        title: 'The free server fell asleep',
        kind: 'Deploying', date: '2026-02-17', source: f('developer.md'),
        wrong: 'After 15 quiet minutes the host shuts the server down, and the next visitor waits.',
        fix: 'A scheduled job calls a small health address every 10 minutes to keep it awake.',
      },
    ],
  },
  {
    slug: 'glove-compliance-detection',
    name: 'Glove Check',
    repo: 'glove-compliance-detection',
    project: 'glove-compliance-detection',
    from: '2026-01-14',
    to: '2026-01-14',
    text: 'It checks photos for bare hands on a factory floor. I built it for a job assessment.',
    problems: [
      {
        title: 'No graphics card to train on',
        kind: 'Speed', date: '2026-01-14', source: f('submission/Part_1_Glove_Detection/README.md'),
        wrong: 'CUDA wasn’t available on my setup, so training ran on the processor and was slow.',
        fix: 'I used the smallest YOLOv8, started from trained weights, took 4 images at a time and stopped after 10 rounds.',
      },
      {
        title: 'The labels had the wrong names',
        kind: 'Data', date: '2026-01-14', source: f('submission/Part_1_Glove_Detection/README.md'),
        wrong: 'The dataset said “gloves” and “no-gloves”. The task asked for “gloved_hand” and “bare_hand”.',
        fix: 'Names are swapped when results are written, so the original data stays untouched.',
      },
      {
        title: 'Thin gloves look like skin',
        kind: 'Models', date: '2026-01-14', open: true, source: f('submission/Part_1_Glove_Detection/README.md'),
        wrong: 'Skin-coloured gloves lower its confidence. Blurred or half-hidden hands are harder too.',
        fix: 'It’s listed as a known limit in the repo.',
      },
    ],
  },
  {
    slug: 'nolan-video-automation',
    name: 'NOLAN',
    repo: 'NOLAN-Prompt-To-Video-Module',
    project: 'nolan-video-automation',
    from: '2025-11-27',
    to: '2025-11-27',
    text: 'A script goes in and a finished video comes out, through several services in a row. The repo is a single commit, so these come from the workarounds in its code.',
    problems: [
      {
        title: 'Clips did not fit together',
        kind: 'Data', date: '2025-11-27', source: f('backend/core/renderer.py'),
        wrong: 'Joining clips of different shapes makes the picture jump.',
        fix: 'Every clip is scaled and padded to the size of the first one before they are joined.',
      },
      {
        title: 'Every scene looked the same',
        kind: 'Models', date: '2025-11-27', source: f('backend/core/scene_planner.py'),
        wrong: 'Prompts from the same script lead to very similar shots.',
        fix: 'Each scene gets its own camera angle, details and random seed.',
      },
      {
        title: 'Sora may refuse the reference picture',
        kind: 'Models', date: '2025-11-27', source: f('backend/core/sora_client.py'),
        wrong: 'A picture keeps the look consistent, but the service can reject the whole request because of it.',
        fix: 'If that happens, the request is sent again without the picture, so the video still gets made.',
      },
      {
        title: 'One failed call could waste the whole run',
        kind: 'Deploying', date: '2025-11-27', source: f('backend/core/retry_utils.py'),
        wrong: 'With so many services in a row, a short outage in one of them ends the job.',
        fix: 'Failed calls are tried again, with a longer wait each time.',
      },
      {
        title: 'Sometimes the scene plan came back empty',
        kind: 'Models', date: '2025-11-27', source: f('backend/core/scene_planner.py'),
        wrong: 'The language model can return nothing, or something that can’t be read.',
        fix: 'Simple code then splits the script into scenes by itself.',
      },
    ],
  },
  {
    slug: 'harvest-signal-trading',
    name: 'Harvest Signal',
    repo: 'trade_managment_git',
    project: 'harvest-signal-trading',
    from: '2025-09-18',
    to: '2025-10-18',
    text: 'Buy, hold and sell signals for futures. Building it was easier than finding out whether it was right.',
    problems: [
      {
        title: 'It said “hold” to almost everything',
        kind: 'Models', date: '2025-09-18', source: c('17e7ec5'),
        wrong: 'I made the training stricter to stop it. My commit message says “still same”.',
        fix: 'I later moved the decision to a language model that reads prices, news and a forecast. It still held on 7 of 8 markets in one run, then on none in the next.',
      },
      {
        title: 'I could not check my own predictions',
        kind: 'Data', date: '2025-10-06', source: c('00a0fe5'),
        wrong: 'The accuracy checker had nothing to compare with.',
        why: 'My prices stopped in September and the predictions were made in October.',
        fix: 'I updated the prices, then tested on past days: predict from one day, check against the next.',
      },
      {
        title: 'It was deciding on old data',
        kind: 'Data', date: '2025-10-16', source: f('ai_signals/refined_AI/TEST_RESULTS.md'),
        wrong: 'The prices and forecasts behind a signal could be a week old, and nothing said so.',
        why: 'The program read whatever was in the database without checking its age.',
        fix: 'Anything older than two hours is flagged. Automatic runs skip it.',
      },
      {
        title: 'It was wrong more often than right',
        kind: 'Models', date: '2025-10-08', open: true, source: f('ai_signals/docs/HISTORICAL_ACCURACY_RESULTS.md'),
        wrong: 'Across three test days it was right 25% of the time. My target was 70%.',
        fix: 'A newer version got 42% on one day’s signals. Getting the direction right is still the open problem.',
      },
    ],
  },
  {
    slug: 'yolov5-object-detection',
    name: 'YOLOv5 Face-off',
    repo: 'ObjectDetection-and-Comparison',
    project: 'yolov5-object-detection',
    from: '2025-07-14',
    to: '2025-07-14',
    text: 'Two sizes of the same model on the same ten pictures.',
    problems: [
      {
        title: 'The bigger model did not always win',
        kind: 'Models', date: '2025-07-14', source: f('Task3_ModelComparison/model_comparison_results.csv'),
        wrong: 'There was no clear winner. The small model found more objects overall, 195 to 177, yet found nothing in a picture where the nano model found one.',
        fix: 'I compared speed as well: 0.12 seconds a picture for nano, 0.18 for small. The choice depends on whether you need speed or detail.',
      },
      {
        title: 'Every frame was more than I needed',
        kind: 'Speed', date: '2025-07-14', source: f('Task1_DetectionSummary/README.md'),
        wrong: 'Frames next to each other in a video are nearly the same, so checking them all repeats work.',
        fix: 'It checks every fifth frame.',
      },
    ],
  },
];

export const problemId = (p: Problem) => p.title.toLowerCase().replace(/[“”’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const getNote = (slug: string) => notes.find((n) => n.slug === slug);
export const problemCount = notes.reduce((n, note) => n + note.problems.length, 0);

export function sourceLink(note: Note, { source }: Problem) {
  // Udaan's first server lives in its own repo.
  const repo = note.slug === 'udaan' && 'commit' in source && source.commit === '8311b5e' ? 'backend-flight-api' : note.repo;
  const base = `https://github.com/GauravGit-007/${repo}`;
  return 'commit' in source
    ? { href: `${base}/commit/${source.commit}`, label: `Commit ${source.commit}` }
    : { href: `${base}/blob/main/${source.file.split('/').map(encodeURIComponent).join('/')}`, label: source.file.split('/').pop()! };
}

const month = (d: string) => new Date(d).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
export const period = ({ from, to }: Note) => (month(from) === month(to) ? month(to) : `${month(from)} to ${month(to)}`);
