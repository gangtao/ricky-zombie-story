// Timeline for "Doom's Island" — season 29 of a story by Ricky, age 8.
export const DUR = 207;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = "Doom's Island";
export const SUBTITLE = 'The Search for Mr. Moo Moo';
// when each narration line starts
export const L = {"v01": 0.6, "v02": 8.8, "v03": 15.77, "v04": 21.0, "v05": 27.06, "v06": 33.95, "v07": 41.97, "v08": 48.87, "v09": 55.01, "v10": 62.79, "v11": 69.26, "v12": 75.83, "v13": 83.06, "v14": 90.82, "v15": 100.81, "v16": 107.63, "v17": 113.83, "v18": 120.71, "v19": 130.01, "v20": 135.85, "v21": 141.6, "v22": 148.97, "v23": 156.08, "v24": 163.06, "v25": 170.14, "v26": 178.57, "v27": 186.48, "v28": 196.37};
export const VO = [
  { id: 'v01', t: 0.6 },
  { id: 'v02', t: 8.8 },
  { id: 'v03', t: 15.77 },
  { id: 'v04', t: 21.0 },
  { id: 'v05', t: 27.06 },
  { id: 'v06', t: 33.95 },
  { id: 'v07', t: 41.97 },
  { id: 'v08', t: 48.87 },
  { id: 'v09', t: 55.01 },
  { id: 'v10', t: 62.79 },
  { id: 'v11', t: 69.26 },
  { id: 'v12', t: 75.83 },
  { id: 'v13', t: 83.06 },
  { id: 'v14', t: 90.82 },
  { id: 'v15', t: 100.81 },
  { id: 'v16', t: 107.63 },
  { id: 'v17', t: 113.83 },
  { id: 'v18', t: 120.71 },
  { id: 'v19', t: 130.01 },
  { id: 'v20', t: 135.85 },
  { id: 'v21', t: 141.6 },
  { id: 'v22', t: 148.97 },
  { id: 'v23', t: 156.08 },
  { id: 'v24', t: 163.06 },
  { id: 'v25', t: 170.14 },
  { id: 'v26', t: 178.57 },
  { id: 'v27', t: 186.48 },
  { id: 'v28', t: 196.37 },
];
export const PLACES = [[0, "yard"], [26.36, "isle"], [33.25, "dock"], [48.17, "sea"], [62.09, "isle"], [82.36, "light"], [100.11, "deep"], [180.51, "isle"], [185.78, "yard"]];
export const CHAPTERS = [[8.5, "CHAPTER 1", "The Signal"], [33.25, "CHAPTER 2", "The Glass Submarine"], [62.09, "CHAPTER 3", "Doom's Island"], [100.11, "CHAPTER 4", "Below the Ocean"], [129.31, "CHAPTER 5", "The Final Wave"]];
// the moments things happen
export const T = {
 "title": [
  3.6,
  7.2
 ],
 "cake": 12.36,
 "beep": [
  16.91,
  17.21,
  17.51
 ],
 "signal": 18.16,
 "missing": 21.77,
 "where": 22.47,
 "moo": 23.55,
 "evil": 29.66,
 "team": 36.12,
 "work": 37.39,
 "cool": 38.86,
 "build": 41.47,
 "glass": 44.91,
 "down": [
  50.74,
  51.15,
  51.57
 ],
 "alien": 55.77,
 "fight": 57.11,
 "land": 62.79,
 "fin": 65.04,
 "king": 70.64,
 "endless": 71.49,
 "beat": [
  78.13,
  80.41
 ],
 "more": [
  78.75,
  80.86
 ],
 "kind": 84.82,
 "help": 87.34,
 "secret": 92.07,
 "core1": 93.68,
 "hidden": 95.01,
 "below": 98.52,
 "deadly": 103.69,
 "touch": 104.29,
 "fly": 109.14,
 "shoto": 114.01,
 "froze": 114.77,
 "walk": 115.43,
 "there": 121.73,
 "cage": 122.73,
 "found": 124.33,
 "bell": 126.45,
 "back": 131.15,
 "strong": 132.82,
 "web": 136.66,
 "stuck": 138.32,
 "cut": 142.25,
 "s": [
  144.55,
  145.3,
  145.94
 ],
 "kept": 149.66,
 "g": [
  151.17,
  151.97,
  152.81
 ],
 "king2": 158.2,
 "every": 159.31,
 "count": [
  165.3,
  165.81,
  166.17
 ],
 "blast": 166.6,
 "jump": 170.67,
 "hit": 173.71,
 "stop": 179.03,
 "nomore": 179.63,
 "dawn": 180.51,
 "took": 187.02,
 "fin2": 189.06,
 "nobody": 191.41,
 "see": 196.27,
 "end": 200.2
};
export const SHOTS = [
  [0, 8.1, 'open'],
  [8.1, 15.07, 'party'],
  [15.07, 20.3, 'beep'],
  [20.3, 22.67, 'who'],
  [22.67, 26.36, 'seat'],
  [26.36, 29.66, 'far'],
  [29.66, 33.25, 'evil'],
  [33.25, 41.27, 'team'],
  [41.27, 44.81, 'build'],
  [44.81, 48.17, 'glass'],
  [48.17, 54.31, 'dive'],
  [54.31, 56.81, 'alien'],
  [56.81, 62.09, 'fight'],
  [62.09, 64.74, 'land'],
  [64.74, 68.56, 'fin'],
  [68.56, 71.49, 'king'],
  [71.49, 75.13, 'endless'],
  [75.13, 82.36, 'beat'],
  [82.36, 84.82, 'light'],
  [84.82, 90.12, 'kind'],
  [90.12, 93.68, 'secret'],
  [93.68, 100.11, 'map'],
  [100.11, 103.59, 'down'],
  [103.59, 106.93, 'deadly'],
  [106.93, 113.13, 'fly'],
  [113.13, 114.62, 'shoto'],
  [114.62, 115.43, 'froze'],
  [115.43, 120.01, 'walk'],
  [120.01, 122.73, 'core'],
  [122.73, 129.31, 'cage'],
  [129.31, 132.72, 'back'],
  [132.72, 135.15, 'strong'],
  [135.15, 138.32, 'web'],
  [138.32, 140.9, 'stuck'],
  [140.9, 148.27, 'cut'],
  [148.27, 150.92, 'kept'],
  [150.92, 155.38, 'grow'],
  [155.38, 159.31, 'king2'],
  [159.31, 162.36, 'every'],
  [162.36, 166.5, 'count'],
  [166.5, 169.44, 'blast'],
  [169.44, 173.26, 'jump'],
  [173.26, 177.87, 'hit'],
  [177.87, 180.51, 'stop'],
  [180.51, 185.78, 'dawn'],
  [185.78, 191.21, 'home'],
  [191.21, 195.67, 'all'],
  [195.67, 200.2, 'see'],
  [200.2, 207, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
export const placeAt = t => PLACES.filter(p => t >= p[0]).pop()[1];
export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];
