// Timeline for "The Epic Gaming Day" — season 9 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 137;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Epic Gaming Day';
export const SUBTITLE = 'Mr. Toast, Snaky & Mr. Moo Moo';
export const CHAPTERS = [
  [15.0, 'CHAPTER 1', 'FishyMon'],
  [34.8, 'CHAPTER 2', 'Bed Wars'],
  [49.4, 'CHAPTER 3', 'The Fighting Ring'],
  [76.6, 'CHAPTER 4', "Don't Splash"],
  [104.2, 'CHAPTER 5', 'A Cozy Rest'],
];
export const T = { title: [3.8, 7.6],
  name1: 11.4, name2: 12.4, name3: 13.2, cast: 15.6, catch1: 20.4, catch2: 23.9, bite3: 26.4, catch3: 28.7, celebrate: 30.9,
  bed: 34.8, arrive: 35.4, crazy: 38.8, crazyEnd: 44.2, bedBoom: 44.9, dia: 45.6, diaWin: 47.4,
  ring: 49.4, r1: 54.6, fight1: 57.3, punch: 58.6, kick: 59.3, tail: 59.9, ko1: 60.9,
  r2: 63.3, fight2: 65.9, hits2: [66.4, 67.1, 67.8], comeback: 71.3, hits3: [71.8, 72.4, 73.0], ko2: 73.6,
  splash: 76.6, go: 81.0, hops: [81.0, 82.0, 83.0, 84.0], platFall: 84.3, slip: 87.6, slipEnd: 89.3, hop5: 89.6, hop6: 90.5, mooFall: 91.3, splashT: 91.95,
  revive: 94.5, pull: 95.6, pulled: 96.9, spring: 98.6, launch: 99.3, land: 100.7, clear: 102.4,
  home: 104.2, party: 110.6, yawn: 114.6, toBed: 115.4, coil: 117.8, mooBed: 120.6, sleep: 122.2, end: 131.5,
  levels: [83.4, 86.6, 89.9, 97.2, 100.8] };

export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 8.2 }, { id: 'v03', t: 15.0 }, { id: 'v04', t: 18.8 }, { id: 'v05', t: 22.2 }, { id: 'v06', t: 25.8 }, { id: 'v07', t: 30.8 },
  { id: 'v08', t: 35.2 }, { id: 'v09', t: 38.6 }, { id: 'v10', t: 43.8 },
  { id: 'v11', t: 49.8 }, { id: 'v12', t: 54.4 }, { id: 'v13', t: 58.4 }, { id: 'v14', t: 63.2 }, { id: 'v15', t: 66.8 }, { id: 'v16', t: 71.0 },
  { id: 'v17', t: 77.2 }, { id: 'v18', t: 83.6 }, { id: 'v19', t: 86.8 }, { id: 'v20', t: 91.0 }, { id: 'v21', t: 94.2 }, { id: 'v22', t: 98.4 },
  { id: 'v23', t: 104.6 }, { id: 'v24', t: 110.6 }, { id: 'v25', t: 113.8 }, { id: 'v26', t: 117.6 }, { id: 'v27', t: 120.2 }, { id: 'v28', t: 125.4 },
];

export const SHOTS = [
  [0, 8.2, 'open'], [8.2, 15, 'intro'], [15, 18.6, 'cast'], [18.6, 22, 'catch1'], [22, 25.6, 'catch2'], [25.6, 30.6, 'catch3'], [30.6, 34.8, 'celebrate'],
  [34.8, 38.6, 'bedOpen'], [38.6, 44.2, 'crazy'], [44.2, 49.4, 'diamonds'],
  [49.4, 54.4, 'ring'], [54.4, 58.2, 'r1'], [58.2, 63, 'r1fight'], [63, 66.6, 'r2'], [66.6, 71, 'r2low'], [71, 76.6, 'r2win'],
  [76.6, 83.4, 'splashOpen'], [83.4, 86.6, 'fallPlat'], [86.6, 90.8, 'slime'], [90.8, 94, 'mooFall'], [94, 98.2, 'revive'], [98.2, 104.2, 'bounce'],
  [104.2, 110.4, 'homeArrive'], [110.4, 113.6, 'party'], [113.6, 117.4, 'toastBed'], [117.4, 120, 'snakyBed'], [120, 125.2, 'mooBed'], [125.2, T.end, 'sleepWide'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];
