// Timeline for "The Galaxy Hulkbuster" — season 19 of a story by Ricky, age 8.
export const DUR = 146;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Galaxy Hulkbuster';
export const SUBTITLE = 'A Hundred Mega Hammers';
export const CHAPTERS = [
  [8.4, 'CHAPTER 1', 'Snaky vs. the Hulkbuster'],
  [40.4, 'CHAPTER 2', 'The Galaxy Mutation'],
  [60.4, 'CHAPTER 3', 'Chill Bro Grows'],
  [87.0, 'CHAPTER 4', 'A Hundred Mega Hammers'],
];
export const T = { title: [3.8, 7.6],
  shake: 12.6, land: 15.7, enter: 19.6, charge: 21.4, bonk: 22.9,
  beams: [25.6, 31.0], hands: 27.0, eyes: 28.2, knock: 29.8, down: 31.0,
  help: 33.8, chill: 37.2,
  mut: 41.2, galaxy: 43.4, hits: [46.0, 46.7, 47.4], heal: [48.0, 49.8], wave: 51.4, retreat: 53.0, ward: [56.0, 63.0],
  rise: 61.6, back: 63.0, grow: [64.0, 65.0, 66.0], wind: 71.0, punch: 72.7,
  toast: [75.6, 77.6], fire: [77.9, 79.0], howl: 79.8, leap: 82.4, crew: 83.2,
  spit: [88.4, 93.0], heal2: [94.0, 96.6], chest: [100.2, 111.4], eyes2: [104.6, 111.4], fire3: [108.2, 111.4],
  sky: [112.6, 116.6], rain: [117.6, 122.3], boom: 122.7, pop: 122.9, fly: 126.4, cheer: 131.4, end: 138.0 };
export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 9.0 }, { id: 'v03', t: 15.5 }, { id: 'v04', t: 20.4 }, { id: 'v05', t: 24.6 }, { id: 'v06', t: 33.8 },
  { id: 'v07', t: 40.8 }, { id: 'v08', t: 45.6 }, { id: 'v09', t: 50.6 }, { id: 'v10', t: 56.4 }, { id: 'v11', t: 60.9 }, { id: 'v12', t: 67.2 },
  { id: 'v13', t: 70.5 }, { id: 'v14', t: 75.5 }, { id: 'v15', t: 79.4 }, { id: 'v16', t: 83.4 }, { id: 'v17', t: 87.6 }, { id: 'v18', t: 93.7 },
  { id: 'v19', t: 98.7 }, { id: 'v20', t: 108.2 }, { id: 'v21', t: 112.2 }, { id: 'v22', t: 117.6 }, { id: 'v23', t: 122.8 }, { id: 'v24', t: 126.4 },
  { id: 'v25', t: 131.8 },
];
export const SHOTS = [
  [0, 8.4, 'open'], [8.4, 14.2, 'guard'], [14.2, 20.2, 'land'], [20.2, 24.4, 'charge'],
  [24.4, 29.2, 'beams'], [29.2, 33.6, 'knock'], [33.6, 37.0, 'help'], [37.0, 40.4, 'chill'],
  [40.4, 45.4, 'mutate'], [45.4, 50.4, 'heal'], [50.4, 56.0, 'retreat'], [56.0, 60.4, 'ward'],
  [60.4, 63.0, 'rise'], [63.0, 66.9, 'grow'], [66.9, 70.3, 'bigger'], [70.3, 75.4, 'punch'],
  [75.4, 79.2, 'toast'], [79.2, 83.2, 'howl'], [83.2, 87.0, 'crew'],
  [87.0, 93.4, 'spit'], [93.4, 98.2, 'heal2'], [98.2, 103.6, 'chest'], [103.6, 107.9, 'eyes'], [107.9, 111.8, 'all'],
  [111.8, 117.2, 'sky'], [117.2, 122.5, 'rain'], [122.5, 126.0, 'boom'], [126.0, 131.4, 'fly'], [131.4, T.end, 'cheer'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];
