// Timeline for "The Secret Zombie Operation" — a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 150;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Secret Zombie Operation';
export const CHAPTERS = [
  [7.0, 1, 'The Secret Zombie Operation'],
  [25.0, 2, 'The Zombie Horse & the Orange'],
  [45.0, 3, 'The One-Wheeled Motorcycle'],
  [64.0, 4, 'The Zombie Cow & the Flying Submarine'],
  [88.0, 5, 'The Ghost Town & the Ravagers'],
  [123.0, 6, 'The Final Victory'],
];

export const T = {
  title: [2.6, 6.4],
  vanish: 90.6,
  end: 144.0,
};

// narration (a warm storyteller). t = start time
export const VO = [
  { id: 'v01', t: 0.6, text: 'This is a story by Ricky.' },
  { id: 'v02', t: 10.3, text: 'One day, Spider-Man sneaked into town, without making a sound.' },
  { id: 'v03', t: 15.3, text: "But he wasn't here to fight zombies. He was making them!" },
  { id: 'v04', t: 19.15, text: 'With Janda and his crew, he set up a secret zombie formula, and some very weird pots.' },
  { id: 'v05', t: 25.6, text: 'Test subject number one: a horse.' },
  { id: 'v06', t: 31.6, text: 'Zap! A zombie horse!' },
  { id: 'v07', t: 34.3, text: 'But then an orange bumped into it. The orange was the antidote!' },
  { id: 'v08', t: 39.4, text: 'The Owner of the game used his owner powers to keep the horse safe.' },
  { id: 'v09', t: 45.4, text: 'Next, the crew built a motorcycle with only one wheel.' },
  { id: 'v10', t: 51.3, text: "Mr. Momo's legendary sword joined the fight. But Mr. Momo kept it safely with him." },
  { id: 'v11', t: 57.6, text: 'The crew lured the zombies straight toward a wall...' },
  { id: 'v12', t: 61.3, text: 'Bonk!' },
  { id: 'v13', t: 64.4, text: 'Spider-Man brewed another batch, and turned a cow into a zombie cow.' },
  { id: 'v14', t: 70.3, text: "By the Owner's rules, no normal cow was ever made again." },
  { id: 'v15', t: 75.4, text: 'Then, a flying submarine appeared...' },
  { id: 'v16', t: 82.6, text: 'and the Owner sent it into the void. Nobody saw where it went.' },
  { id: 'v17', t: 88.4, text: 'Then Spider-Man held up his new power...' },
  { id: 'v18', t: 90.9, text: 'and everyone vanished!' },
  { id: 'v19', t: 94.0, text: 'The town was empty. A ghost town.' },
  { id: 'v20', t: 98.5, text: 'Steve and the Owner came back, and vacuumed the whole town. Squeaky clean!' },
  { id: 'v21', t: 105.3, text: 'But Spider-Man zapped a horse and a cow, and turned them into two giant Ravagers!' },
  { id: 'v22', t: 111.3, text: 'Ricky grabbed his sword, and jumped into his spaceship.' },
  { id: 'v23', t: 117.5, text: 'Ricky and Steve locked the Ravagers away. Click!' },
  { id: 'v24', t: 123.3, text: 'Spider-Man tried one last big move...' },
  { id: 'v25', t: 126.7, text: 'but his plan failed. He was out of the game!' },
  { id: 'v26', t: 130.4, text: 'Ricky plunged his sword into the ground. The battle was over.' },
  { id: 'v27', t: 137.2, text: 'Peace came back to the town, just in time for a good night’s sleep.' },
  { id: 'v28', t: 141.8, text: 'Good night!' },
];

// shots: [start, end, name]
export const SHOTS = [
  [0, 6.0, 'open'], [6.0, 10.0, 'townwide'],
  [10.0, 15.0, 'sneak'], [15.0, 19.0, 'spidercu'], [19.0, 25.0, 'lab'],
  [25.0, 30.0, 'horse'], [30.0, 34.0, 'zap'], [34.0, 39.0, 'orange'], [39.0, 45.0, 'owner'],
  [45.0, 51.0, 'unicycle'], [51.0, 57.0, 'momo'], [57.0, 64.0, 'wall'],
  [64.0, 70.0, 'cow'], [70.0, 75.0, 'rules'], [75.0, 82.0, 'sub'], [82.0, 83.6, 'point'], [83.6, 88.0, 'void'],
  [88.0, 93.0, 'power'], [93.0, 98.0, 'ghost'], [98.0, 105.0, 'vacuum'], [105.0, 111.0, 'ravagers'],
  [111.0, 117.0, 'ricky'], [117.0, 123.0, 'lock'], [123.0, 126.3, 'last'], [126.3, 130.0, 'fail'],
  [130.0, 136.0, 'sword'], [136.0, T.end, 'night'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood and desk lamp: Poly Haven, CC0 · voice: Kokoro TTS',
];
