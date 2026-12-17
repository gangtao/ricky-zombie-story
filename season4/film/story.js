// Timeline for "The Server Showdown: Ricky & Mr. Momo" — season 4 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 108;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Server Showdown';
export const SUBTITLE = 'Ricky & Mr. Momo';
export const CHAPTERS = [
  [8.0, 'CHAPTER 1', 'The First Sword'],
  [26.4, 'CHAPTER 2', 'The Owners Arrive'],
  [44.4, 'CHAPTER 3', 'Zero Casualties'],
  [68.8, 'CHAPTER 4', 'The Soul Shovel'],
];
export const T = { title: [3.8, 7.6], draw: 22.5, doors: 27.4, pop: [37.9, 38.9, 39.9], charge: 44.9, block: 47.9, zip: 49.0, toastUp: 50.4, bounce: 51.8,
  bonk: [54.0, 54.6, 55.2], zero: 59.4, retreat: 65.3, shut: 67.9, peek: 70.3, walk: 73.2, lift: 76.3, slam: 81.3, crack: 83.2, burst: 84.6, scoop: 86.9, seal: 90.8, shrink: 91.6, gone: 92.5, win: 92.6, party: 94.0, end: 102.0 };

export const VO = [
  { id: 'v01', t: 0.6, text: "Season four! Another story by Ricky." },
  { id: 'v02', t: 8.4, text: "This was it. The final clash between two servers." },
  { id: 'v03', t: 12.4, text: "On one side stood Ricky's team: Steve, Spider-Man, and Mr. Toast." },
  { id: 'v04', t: 17.8, text: "And of course, Ricky's pet, Mr. Momo." },
  { id: 'v05', t: 21.4, text: "Ricky drew the first sword." },
  { id: 'v06', t: 23.6, text: "Shing! The battle had begun!" },
  { id: 'v07', t: 26.8, text: "Across the bed, the rival server opened its gates." },
  { id: 'v08', t: 30.8, text: "Out marched four rival owners." },
  { id: 'v09', t: 33.6, text: "Four owners? Ricky's team could handle that." },
  { id: 'v10', t: 37.0, text: "But then came a fifth... a sixth... and a seventh!" },
  { id: 'v11', t: 40.6, text: "Seven owners, in an all-out server showdown!" },
  { id: 'v12', t: 44.8, text: "The rival owners charged." },
  { id: 'v13', t: 47.4, text: "Steve blocked. Spider-Man zipped. And Mr. Toast popped up, and bounced them right back!" },
  { id: 'v14', t: 53.8, text: "Bonk! Bonk! Bonk! One by one, rival owners got bonked out of the fight." },
  { id: 'v15', t: 59.2, text: "Ricky's team held the line, with zero casualties!" },
  { id: 'v16', t: 63.2, text: "Three rival owners were cleared out. The rest ran back inside their base." },
  { id: 'v17', t: 69.2, text: "Then Ricky spotted one more owner, hiding inside." },
  { id: 'v18', t: 73.2, text: "There was only one thing left to do." },
  { id: 'v19', t: 76.0, text: "Ricky lifted up Mr. Momo, high over his head..." },
  { id: 'v20', t: 80.0, text: "and slammed him down into the ground!" },
  { id: 'v21', t: 83.0, text: "Boom! The power of the soul shovel burst out!" },
  { id: 'v22', t: 86.4, text: "A giant glowing shovel scooped up the whole rival server..." },
  { id: 'v23', t: 90.6, text: "and sealed it, for good. Ricky's team won the battle!" },
  { id: 'v24', t: 99.5, text: "The end!" },
];

export const SHOTS = [
  [0, 8, 'open'], [8, 12.2, 'clash'], [12.2, 17.6, 'team'], [17.6, 21.2, 'momo'], [21.2, 23.5, 'sword'], [23.5, 26.4, 'begun'],
  [26.4, 30.6, 'gate'], [30.6, 33.4, 'march'], [33.4, 36.8, 'confident'], [36.8, 40.4, 'more'], [40.4, 44.4, 'showdown'],
  [44.4, 47.4, 'charge'], [47.4, 48.8, 'block'], [48.8, 50.2, 'zip'], [50.2, 53.6, 'toast'], [53.6, 59.0, 'bonk'], [59.0, 63.0, 'zero'], [63.0, 68.8, 'retreat'],
  [68.8, 72.9, 'window'], [72.9, 75.8, 'tomomo'], [75.8, 80.0, 'lift'], [80.0, 83.0, 'slam'], [83.0, 86.3, 'crack'], [86.3, 90.4, 'scoop'], [90.4, 94.0, 'seal'],
  [94.0, 99.4, 'party'], [99.4, T.end, 'pullback'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];
