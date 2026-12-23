// Timeline for "The Perfect Ten" — season 23 of a story by Ricky, age 8.
export const DUR = 217;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Perfect Ten';
export const SUBTITLE = 'The Search for New Server Worlds';
// when each narration line starts
export const L = {"v01": 0.6, "v02": 9.0, "v03": 18.95, "v04": 24.9, "v05": 35.25, "v06": 41.12, "v07": 52.27, "v08": 58.1, "v09": 63.62, "v10": 71.18, "v11": 75.45, "v12": 86.02, "v13": 92.4, "v14": 98.86, "v15": 104.56, "v16": 114.5, "v17": 124.08, "v18": 132.7, "v19": 140.1, "v20": 147.85, "v21": 152.64, "v22": 160.73, "v23": 168.98, "v24": 178.68, "v25": 193.52, "v26": 201.16};
export const VO = [
  { id: 'v01', t: 0.6 },
  { id: 'v02', t: 9.0 },
  { id: 'v03', t: 18.95 },
  { id: 'v04', t: 24.9 },
  { id: 'v05', t: 35.25 },
  { id: 'v06', t: 41.12 },
  { id: 'v07', t: 52.27 },
  { id: 'v08', t: 58.1 },
  { id: 'v09', t: 63.62 },
  { id: 'v10', t: 71.18 },
  { id: 'v11', t: 75.45 },
  { id: 'v12', t: 86.02 },
  { id: 'v13', t: 92.4 },
  { id: 'v14', t: 98.86 },
  { id: 'v15', t: 104.56 },
  { id: 'v16', t: 114.5 },
  { id: 'v17', t: 124.08 },
  { id: 'v18', t: 132.7 },
  { id: 'v19', t: 140.1 },
  { id: 'v20', t: 147.85 },
  { id: 'v21', t: 152.64 },
  { id: 'v22', t: 160.73 },
  { id: 'v23', t: 168.98 },
  { id: 'v24', t: 178.68 },
  { id: 'v25', t: 193.52 },
  { id: 'v26', t: 201.16 },
];
// the moment we land in each server world, and the moment it gets its score
const P = i => +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2);
export const PLACES = [[0, 'day'], [P(7), 'peace'], [P(9), 'future'], [P(11), 'city'], [P(12), 'xmas'], [P(14), 'pets'], [P(17), 'danger'], [P(18), 'obby'], [P(21), 'day'], [P(22), 'night'], [L.v22 + 3.0, 'room'], [P(23), 'night'], [P(24), 'day']];
export const CHAPTERS = [
  [8.4, 'CHAPTER 1', 'A Very Long Name'],
  [P(6), 'CHAPTER 2', 'The Three Challenges'],
  [P(14), 'CHAPTER 3', 'The Pet Surprise'],
  [P(18), 'CHAPTER 4', 'The Perfect Ten'],
  [P(22), 'CHAPTER 5', 'The Tub Party'],
  [P(24), 'CHAPTER 6', 'The Giant Tower'],
];
export const RATE = {   // server: [score, when, name, big, cool, strong] (1 yes, 0 no, null not said)
  peace: ['5', L.v08 + 2.1, 'PEACE', null, 0, null], future: ['9.9', L.v10 + .15, 'FUTURE', 0, 1, 1], city: ['7', L.v11 + 7.0, 'CITY', 1, 1, 0], xmas: ['3', L.v13 + 3.0, 'CHRISTMAS', 1, 0, 0],
  pets: ['10', L.v15 + 7.2, 'PETS', 1, 1, 1], danger: ['9.99', L.v17 + 3.9, 'DANGEROUS', 1, 0, null], obby: ['10', L.v20 + .15, 'OBBY', 1, 1, 1] };
export const ROWS = {   // when each row of the score card is filled in
  peace: [0, L.v08 + .6, 0], future: [L.v09 + 6.2, L.v09 + 2.4, L.v09 + 3.9], city: [L.v11 + 1.6, L.v11 + 3.6, L.v11 + 5.6], xmas: [L.v12 + 2.2, L.v13 + 2.0, L.v13 + .8],
  pets: [L.v15 + .5, L.v15 + 1.1, L.v15 + 2.2], danger: [L.v17 + 1.3, L.v17 + 3.0, 0], obby: [L.v19 + 2.6, L.v19 + 3.3, L.v19 + 4.3] };
export const T = { title: [3.8, 7.6], names: [L.v02 + 2.2, L.v02 + 3.6, L.v02 + 8.1], squeeze: L.v03 + 1.2, sign: L.v04 + 2.6, portal: L.v05 + 1.6, rules: [L.v06 + 1.5, L.v06 + 2.9, L.v06 + 5.0, L.v06 + 7.0], leap: L.v07 - 2.2,
  gifts: L.v12 + 3.6, already: L.v16 + 5.4, fall: L.v19 + 4.6, dock: L.v21 + 1.4, cheer: L.v21 + 3.4, jump: L.v23 + .7, tower: L.v24 + 3.6, inside: L.v24 + 8.7, machine: L.v25 + .5, on: L.v25 + 2.9, keep: L.v26, fin: L.v26 + 2.4, end: 209.7 };
export const SHOTS = [
  [0, 8.4, 'open'], [8.4, P(3), 'three'], [P(3), P(4), 'squeeze'], [P(4), P(5), 'name'], [P(5), P(6), 'portal'], [P(6), P(7), 'rules'],
  [P(7), L.v07 + 5.2, 'peaceA'], [L.v07 + 5.2, P(9), 'peaceB'], [P(9), L.v09 + 5.0, 'futA'], [L.v09 + 5.0, P(11), 'futB'], [P(11), L.v11 + 4.6, 'cityA'], [L.v11 + 4.6, P(12), 'cityB'],
  [P(12), L.v12 + 3.2, 'xmasA'], [L.v12 + 3.2, P(14), 'xmasB'], [P(14), L.v14 + 5.0, 'petA'], [L.v14 + 5.0, L.v15 + 5.6, 'petB'], [L.v15 + 5.6, P(16), 'petC'], [P(16), P(17), 'petD'],
  [P(17), L.v17 + 2.6, 'danA'], [L.v17 + 2.6, P(18), 'danB'], [P(18), L.v18 + 2.0, 'obA'], [L.v18 + 2.0, L.v18 + 3.9, 'obMaze'], [L.v18 + 3.9, L.v18 + 5.0, 'obPark'], [L.v18 + 5.0, P(19), 'obNeo'], [P(19), L.v19 + 4.0, 'obVoid'], [L.v19 + 4.0, P(20), 'obFall'], [P(20), P(21), 'obWin'],
  [P(21), T.cheer, 'dock'], [T.cheer, P(22), 'cheer'], [P(22), L.v22 + 3.0, 'party'], [L.v22 + 3.0, P(23), 'room'], [P(23), L.v23 + 3.6, 'cold'], [L.v23 + 3.6, P(24), 'nobody'],
  [P(24), T.tower - .1, 'towA'], [T.tower - .1, T.inside, 'towB'], [T.inside, P(25), 'towC'], [P(25), T.on, 'macA'], [T.on, P(26), 'macB'], [P(26), T.fin, 'keep'], [T.fin, T.end, 'fin'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
export const placeAt = t => PLACES.filter(p => t >= p[0]).pop()[1];
export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];
