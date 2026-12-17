// Timeline for "Battle for the Bed Base" — season 2 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 110;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'Battle for the Bed Base';
export const CHAPTERS = [
  [8.0, 'CHAPTER 1', 'The Attack on the Base'],
  [31.0, 'CHAPTER 2', 'The Giant Raptor & the Pet Cow Rescue'],
  [64.9, 'CHAPTER 3', 'The Final Strike & the Permanent Ban'],
  [89.9, 'EPILOGUE', 'Rounding Up the Defeated'],
];
export const T = { title: [3.8, 7.6], ban: 82.7, end: 104.0 };

export const VO = [
  { id: 'v01', t: 0.6, text: 'Season two! Another story by Ricky.' },
  { id: 'v02', t: 8.4, text: 'Spider-Man was back, with a whole zombie crew.' },
  { id: 'v03', t: 12.2, text: 'They launched an all-out attack on the base that Steve and Ricky built, right on the bed!' },
  { id: 'v04', t: 17.9, text: 'The zombies swarmed the walls, and grew more powerful by the second.' },
  { id: 'v05', t: 22.7, text: 'But Steve and Ricky held the line.' },
  { id: 'v06', t: 25.8, text: 'Swish! Swoosh! Their swords sent the first wave flying!' },
  { id: 'v07', t: 31.4, text: 'Then the whole bed began to shake...' },
  { id: 'v08', t: 34.4, text: 'A giant raptor burst into the battle! Snap! Snap!' },
  { id: 'v09', t: 38.8, text: 'And at the back, a powerful new villain appeared, in a spiky black helmet.' },
  { id: 'v10', t: 43.9, text: "He cornered Steve and Ricky's pet cow, and tried to turn it into his minion!" },
  { id: 'v11', t: 49.0, text: 'Ricky raced over, and tackled the villain, just in time. The cow was saved!' },
  { id: 'v12', t: 54.7, text: 'Meanwhile, Steve took on the raptor.' },
  { id: 'v13', t: 57.5, text: 'He stacked up a tower of blocks to trick it...' },
  { id: 'v14', t: 60.5, text: 'then bonk! went his pickaxe. The raptor was down!' },
  { id: 'v15', t: 65.3, text: "Spider-Man's crew tried one final push." },
  { id: 'v16', t: 68.9, text: 'Ricky and Steve charged the villain together...' },
  { id: 'v17', t: 72.2, text: 'and sliced right through his helmet! The villain was finished.' },
  { id: 'v18', t: 76.4, text: 'When the rest of the crew tried to attack one last time...' },
  { id: 'v19', t: 80.3, text: 'the Owner of the game stepped in, and banned them all. Forever!' },
  { id: 'v20', t: 85.4, text: 'The base was safe. A complete victory for Steve and Ricky!' },
  { id: 'v21', t: 90.3, text: 'When the battle was over, everyone gathered together,' },
  { id: 'v22', t: 93.8, text: 'and rounded up all the zombies from the first battle.' },
  { id: 'v23', t: 98.4, text: "That's all for today's adventure." },
  { id: 'v24', t: 101.4, text: 'See you next time!' },
];

export const SHOTS = [
  [0, 8, 'open'], [8, 12, 'crew'], [12, 17.6, 'basewide'], [17.6, 22.5, 'swarm'], [22.5, 25.6, 'hold'], [25.6, 31, 'swing'],
  [31, 34.2, 'shake'], [34.2, 38.6, 'raptor'], [38.6, 43.7, 'villain'], [43.7, 48.8, 'cow'], [48.8, 54.5, 'tackle'],
  [54.5, 57.3, 'steve'], [57.3, 60.4, 'tower'], [60.4, 64.8, 'bonk'],
  [64.8, 68.7, 'regroup'], [68.7, 72, 'charge'], [72, 76.2, 'slice'], [76.2, 80.1, 'lastattack'], [80.1, 85.2, 'owner'], [85.2, 89.8, 'victory'],
  [89.8, 93.6, 'gather'], [93.6, 98.2, 'roundup'], [98.2, T.end, 'pullback'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];
