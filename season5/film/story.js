// Timeline for "Iron Man, the Stalker Mech & Spider-Man in the Dream World" — season 5 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 107;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Dream World';
export const SUBTITLE = 'Iron Man, the Stalker Mech & Spider-Man';
export const CHAPTERS = [
  [8.0, 'CHAPTER 1', 'The Cozy Bedroom & the Skeleton Army'],
  [32.0, 'CHAPTER 2', 'The Three Owners & the Dark Stalker Mech'],
  [55.4, 'CHAPTER 3', 'The Dream World & the One-Legged Upgrade'],
  [82.0, 'CHAPTER 4', 'Charge the Castle!'],
];
export const T = { title: [3.8, 7.6], type: 23.4, summon: 27.0, rise: 27.6, out: 32.6, gasp: 37.6, shadow: 40.5, mechIn: 43.6, jump: 47.8, fly: 48.6, fuse: 49.8, dark: 51.2,
  freeze: 55.8, bubble: 61.3, armor: 62.8, armorEnd: 65.0, ghost: 66.2, hit: 72.6, upgrade: 76.4, oneLeg: 77.6, upEnd: 78.8,
  go: 82.4, land: 83.7, charge: 85.0, meet: 87.6, hits: [91.6, 92.8, 94.0, 95.2, 96.4, 97.4], cont: 98.6, end: 101.5 };

export const VO = [
  { id: 'v01', t: 0.6, text: "Season five! Another story by Ricky." },
  { id: 'v02', t: 8.4, text: "Once upon a time, in a cozy bedroom, an epic adventure began." },
  { id: 'v03', t: 13.5, text: "There was a soft beige duvet, a bright green chair, and a little blue rug with stars." },
  { id: 'v04', t: 19.5, text: "This time, it wasn't Spider-Man making zombies." },
  { id: 'v05', t: 23.0, text: "Iron Man fired up his high-tech devices..." },
  { id: 'v06', t: 26.4, text: "and summoned a massive army of skeletons, right around the castle!" },
  { id: 'v07', t: 32.4, text: "Just then, the Three Owners came back, ready for another big adventure." },
  { id: 'v08', t: 37.3, text: "But they were facing a massive problem." },
  { id: 'v09', t: 40.5, text: "Suddenly, a mysterious shadow crept into the room." },
  { id: 'v10', t: 44.2, text: "It was Iron Man's Stalker Mech!" },
  { id: 'v11', t: 47.0, text: "Even more shocking, Iron Man fused with his armor..." },
  { id: 'v12', t: 51.0, text: "and transformed into Dark Stalker Iron Man!" },
  { id: 'v13', t: 55.8, text: "\u201cEveryone freeze!\u201d" },
  { id: 'v14', t: 57.6, text: "On the battlefield, Iron Man was the player." },
  { id: 'v15', t: 61.2, text: "But Spider-Man jumped straight into his heavy armor... in the Dream World!" },
  { id: 'v16', t: 66.1, text: "Dark Stalker Iron Man could creep into people's dreams, to haunt them." },
  { id: 'v17', t: 71.0, text: "But he couldn't get into the Dream World itself, to fight." },
  { id: 'v18', t: 75.0, text: "So instead, he upgraded... into a one-legged form, even more powerful than before!" },
  { id: 'v19', t: 82.4, text: "\u201cEveryone go! Go! Go!\u201d" },
  { id: 'v20', t: 85.0, text: "The Three Owners, and Spider-Man in his dream-world armor, charged straight toward the castle..." },
  { id: 'v21', t: 91.3, text: "to take on Dark Stalker Iron Man and his skeleton army..." },
  { id: 'v22', t: 95.8, text: "in one unforgettable showdown!" },
  { id: 'v23', t: 99.0, text: "To be continued!" },
];

export const SHOTS = [
  [0, 8, 'open'], [8, 13.4, 'room'], [13.4, 19.4, 'pan'], [19.4, 22.9, 'sleep'], [22.9, 26.3, 'iron'], [26.3, 32.0, 'skel'],
  [32.0, 37.2, 'owners'], [37.2, 40.4, 'problem'], [40.4, 44.1, 'shadow'], [44.1, 46.9, 'mech'], [46.9, 50.9, 'fuse'], [50.9, 55.4, 'dark'],
  [55.4, 57.5, 'freeze'], [57.5, 61.1, 'player'], [61.1, 66.0, 'armor'], [66.0, 70.9, 'haunt'], [70.9, 74.9, 'bounce'], [74.9, 82.0, 'upgrade'],
  [82.0, 84.9, 'go'], [84.9, 91.2, 'charge'], [91.2, 95.7, 'take'], [95.7, 98.9, 'showdown'], [98.9, T.end, 'pullback'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];
