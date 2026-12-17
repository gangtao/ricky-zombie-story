// Timeline for "The Three Owners and the Hacker Patrol" — season 3 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 121;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Three Owners';
export const SUBTITLE = 'and the Hacker Patrol';
export const CHAPTERS = [
  [8.0, 'CHAPTER 1', 'The Admin Challenge'],
  [37.8, 'CHAPTER 2', 'The Final Challenge'],
  [57.9, 'CHAPTER 3', 'The Three Owners'],
  [66.4, 'CHAPTER 4', 'The Hacker Patrol'],
  [77.2, 'CHAPTER 5', "Spider-Man's Investigation"],
  [98.0, 'CHAPTER 6', 'A Safe Server'],
];
export const T = { title: [3.8, 7.6], ban1: 74.4, ban2: 101.6, safe: 103.6, end: 115.0 };

export const VO = [
  { id: 'v01', t: 0.6, text: 'Season three! Another story by Ricky.' },
  { id: 'v02', t: 8.4, text: 'Today, there was a big contest. Who would become an admin on the server?' },
  { id: 'v03', t: 13.6, text: 'Challenge one: kick out the bad players!' },
  { id: 'v04', t: 19.4, text: 'Challenge two: be a nice player.' },
  { id: 'v05', t: 25.0, text: 'Challenge three: build a giant place full of swords, ready for battle in case of an invasion.' },
  { id: 'v06', t: 33.0, text: 'One player fell way behind. Zero points!' },
  { id: 'v07', t: 38.2, text: 'The final challenge: build the most precious thing.' },
  { id: 'v08', t: 42.0, text: 'Ricky went first. He built... a giant tower!' },
  { id: 'v09', t: 45.8, text: 'Up, and up, and up it went.' },
  { id: 'v10', t: 49.8, text: 'Everyone said it was the most beautiful thing ever!' },
  { id: 'v11', t: 53.6, text: 'Ricky won the challenge, and became a new owner!' },
  { id: 'v12', t: 58.4, text: 'Now the server had three owners, working together as a team.' },
  { id: 'v13', t: 63.2, text: 'Their first job: find the hackers.' },
  { id: 'v14', t: 66.8, text: 'One by one, the owners checked every player.' },
  { id: 'v15', t: 70.4, text: 'Beep! Beep! Beep! One of their own friends was a hacker!' },
  { id: 'v16', t: 74.4, text: 'Banned!' },
  { id: 'v17', t: 77.6, text: 'Next, they questioned Spider-Man.' },
  { id: 'v18', t: 80.4, text: "\u201CI'm not a hacker!\u201D he said." },
  { id: 'v19', t: 82.9, text: 'But everyone was suspicious. In the last two stories, he made zombies, and tried to invade the town!' },
  { id: 'v20', t: 90.0, text: 'So the owners checked him very, very closely...' },
  { id: 'v21', t: 93.6, text: 'False alarm! Spider-Man was not a hacker after all.' },
  { id: 'v22', t: 98.4, text: 'Then they found the very last hacker...' },
  { id: 'v23', t: 101.6, text: 'Banned!' },
  { id: 'v24', t: 103.4, text: 'All the hackers were gone. The server was safe and secure!' },
  { id: 'v25', t: 107.8, text: 'Time for a big celebration!' },
  { id: 'v26', t: 112.5, text: 'See you next time!' },
];

export const SHOTS = [
  [0, 8, 'open'], [8, 13.4, 'contest'], [13.4, 19.0, 'kick'], [19.0, 24.8, 'nice'], [24.8, 30.8, 'armory'], [30.8, 32.6, 'bobpile'], [32.6, 37.8, 'zero'],
  [37.8, 41.8, 'final'], [41.8, 45.6, 'rickygo'], [45.6, 49.6, 'up'], [49.6, 53.4, 'wow'], [53.4, 57.9, 'crown'],
  [57.9, 62.9, 'podium'], [62.9, 66.4, 'job'],
  [66.4, 70.3, 'patrol'], [70.3, 74.2, 'alarm'], [74.2, 77.2, 'ban1'],
  [77.2, 80.2, 'spidey'], [80.2, 82.7, 'deny'], [82.7, 89.8, 'flashback'], [89.8, 93.4, 'scan'], [93.4, 98.0, 'clear'],
  [98.0, 101.3, 'last'], [101.3, 103.2, 'ban2'], [103.2, 107.6, 'safe'], [107.6, 112.3, 'party'], [112.3, T.end, 'pullback'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];
