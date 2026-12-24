// Timeline for "The King Phantom" — season 24 of a story by Ricky, age 8.
export const DUR = 206;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The King Phantom';
export const SUBTITLE = 'And the Giant Fusion Battle';
// when each narration line starts
export const L = {"v01": 0.6, "v02": 8.6, "v03": 15.42, "v04": 24.15, "v05": 32.26, "v06": 41.5, "v07": 49.13, "v08": 54.35, "v09": 63.25, "v10": 69.64, "v11": 74.46, "v12": 84.73, "v13": 89.02, "v14": 96.48, "v15": 105.49, "v16": 111.65, "v17": 118.22, "v18": 124.71, "v19": 134.18, "v20": 141.36, "v21": 149.71, "v22": 154.7, "v23": 160.01, "v24": 167.27, "v25": 172.48, "v26": 182.49, "v27": 187.03, "v28": 191.49};
export const VO = [
  { id: 'v01', t: 0.6 },
  { id: 'v02', t: 8.6 },
  { id: 'v03', t: 15.42 },
  { id: 'v04', t: 24.15 },
  { id: 'v05', t: 32.26 },
  { id: 'v06', t: 41.5 },
  { id: 'v07', t: 49.13 },
  { id: 'v08', t: 54.35 },
  { id: 'v09', t: 63.25 },
  { id: 'v10', t: 69.64 },
  { id: 'v11', t: 74.46 },
  { id: 'v12', t: 84.73 },
  { id: 'v13', t: 89.02 },
  { id: 'v14', t: 96.48 },
  { id: 'v15', t: 105.49 },
  { id: 'v16', t: 111.65 },
  { id: 'v17', t: 118.22 },
  { id: 'v18', t: 124.71 },
  { id: 'v19', t: 134.18 },
  { id: 'v20', t: 141.36 },
  { id: 'v21', t: 149.71 },
  { id: 'v22', t: 154.7 },
  { id: 'v23', t: 160.01 },
  { id: 'v24', t: 167.27 },
  { id: 'v25', t: 172.48 },
  { id: 'v26', t: 182.49 },
  { id: 'v27', t: 187.03 },
  { id: 'v28', t: 191.49 },
];
export const PLACES = [[0, "day"], [11.19, "corner"], [14.72, "day"], [20.62, "obby"], [40.8, "sky"], [88.32, "plaza"], [159.31, "night"]];
export const CHAPTERS = [[8.3, "CHAPTER 1", "Into the Void"], [40.8, "CHAPTER 2", "The King Phantom"], [95.78, "CHAPTER 3", "The Epic Fusion Battle"], [159.31, "CHAPTER 4", "The Enormous Birthday Party"]];
// the moments things happen
export const T = {
 "title": [
  3.6,
  7.2
 ],
 "corner": 11.19,
 "count": [
  18.71,
  19.13,
  19.43
 ],
 "zap": 19.72,
 "slip": 28.46,
 "team": 33.65,
 "nerve": 35.25,
 "made": 37.92,
 "king": 44.66,
 "pops": [
  49.93,
  50.8,
  52.0,
  52.45,
  52.95
 ],
 "ray": 57.0,
 "tur": 58.62,
 "thick": 59.69,
 "upg": 65.53,
 "fire": [
  69.84,
  70.84,
  71.94,
  73.04
 ],
 "spidey": 74.06,
 "grab": 78.63,
 "lock": 81.47,
 "down": 84.83,
 "statue": 90.17,
 "cheer": 92.94,
 "fuse": 99.68,
 "giant": 101.08,
 "web": 106.9,
 "iceT": 114.64,
 "punch": [
  118.72,
  119.52,
  120.32
 ],
 "throwT": 121.76,
 "power": 125.53,
 "crack": 128.62,
 "owners": 130.32,
 "smash": 139.06,
 "names": [
  144.08,
  144.87,
  145.66,
  146.16,
  146.66,
  147.73,
  148.52
 ],
 "cd": [
  151.5,
  152.02,
  152.4
 ],
 "blast": 152.77,
 "boom": 155.95,
 "bigger": 164.64,
 "cannon": 168.99,
 "cake": 175.14,
 "small": 177.53,
 "movie": 181.79,
 "steve": 187.03,
 "over": 190.79,
 "end": 199.4
};
export const SHOTS = [
  [0, 8, 'open'],
  [8, 11.19, 'expA'],
  [11.19, 14.72, 'corner'],
  [14.72, 20.62, 'macA'],
  [20.62, 24.45, 'obA'],
  [24.45, 28.06, 'obPark'],
  [28.06, 31.56, 'obSlip'],
  [31.56, 33.65, 'obHop'],
  [33.65, 35.25, 'obTeam'],
  [35.25, 37.92, 'obNerve'],
  [37.92, 40.8, 'obMade'],
  [40.8, 44.66, 'skyA'],
  [44.66, 48.43, 'kingIn'],
  [48.43, 53.65, 'pops'],
  [53.65, 58.22, 'rayA'],
  [58.22, 59.69, 'turA'],
  [59.69, 62.55, 'thick'],
  [62.55, 68.94, 'upg'],
  [68.94, 73.76, 'hard'],
  [73.76, 78.03, 'spidey'],
  [78.03, 84.03, 'grab'],
  [84.03, 88.32, 'down'],
  [88.32, 92.94, 'statue'],
  [92.94, 95.78, 'statueB'],
  [95.78, 100.88, 'villA'],
  [100.88, 104.79, 'giant'],
  [104.79, 110.95, 'webs'],
  [110.95, 117.52, 'icefire'],
  [117.52, 121.26, 'block'],
  [121.26, 124.01, 'throwS'],
  [124.01, 128.32, 'mayors'],
  [128.32, 130.32, 'crack'],
  [130.32, 133.48, 'owners'],
  [133.48, 138.56, 'combo'],
  [138.56, 140.66, 'comboHit'],
  [140.66, 149.01, 'lineup'],
  [149.01, 152.67, 'ready'],
  [152.67, 155.85, 'blast'],
  [155.85, 159.31, 'boom'],
  [159.31, 166.57, 'party'],
  [166.57, 171.78, 'cannons'],
  [171.78, 177.43, 'bday'],
  [177.43, 181.79, 'cakes'],
  [181.79, 186.53, 'movieA'],
  [186.53, 189.33, 'movieB'],
  [189.33, 190.79, 'faces'],
  [190.79, 199.4, 'sleep'],
  [199.4, 206, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
export const placeAt = t => PLACES.filter(p => t >= p[0]).pop()[1];
export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];
