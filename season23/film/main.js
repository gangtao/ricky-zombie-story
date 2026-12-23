// The Perfect Ten — season 23 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, RATE, ROWS, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeDragon } from './figs4.js';
import { makePortal } from './figs7.js';
import { makeMoo, makeSnake } from './figs9.js';
import { makeConfettiAt } from './figs11.js';
import { makeBot } from './figs12.js';
import { makeNightSky } from './figs13.js';
import { makeMayor, makeSash, makeTopHat, NATURE } from './figs14m.js';
import { VILLAGER, DRAGON, WATER, FUSION, addNose, addHorns } from './figs16c.js';
import { makeLights, PLAYERS } from './figs17c.js';
import { makePal } from './figs18.js';
import { makePlush, CHILL, makeMoon } from './figs19.js';
import { makeMiniServer } from './figs20.js';
import { makePetLand, makeCoolLand, NORMAL, COOL, makeVisor, makeGift, makeHoverCar, makeSnow, makeSky } from './figs21.js';
import { makeTub } from './figs22.js';
import { makeHub, makeLongSign, makeNetherChunk, makePeace, makeTurret, makeCity, makeXmas, makeSantaHat, makePetDefense, makeDanger, PARK, NEO, makeObby, makeObbyDock, makeBridge, makeTubRoom, TFH, makeGiantTower, makeTeleporter } from './figs23.js';
import * as P from './props.js';
const QS = new URLSearchParams(location.search), LQ = QS.has('lq');
const W = 1920, H = 1080;
await document.fonts.load('600 46px Fredoka'); await document.fonts.load('700 104px Fredoka');
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(LQ ? 1 : 2); renderer.setSize(W, H);
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, W / H, .5, 4000);
const post = makePost(renderer, scene, camera, W, H, { ssaa: LQ ? 1 : 2, ao: true, aoRadius: 3.5, aoThickness: 3, aoAmt: .9 });
post.bloom.strength = .16; post.bloom.threshold = 1.2;
post.vig.uniforms.amt.value = .36; post.vig.uniforms.warm.value = -.1; post.vig.uniforms.contrast.value = .22; post.vig.uniforms.sat.value = 1.12;
const set = await buildSet(scene, renderer);
set.bigSword.visible = false; set.town.visible = false;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const inn = (t, a, b) => t >= a && t < b;
const HIDE = { x: 0, y: -500, z: -900, vis: false };
const PI = Math.PI;
const LINES = await (await fetch('lines.json')).json();
VO.forEach(v => v.text = LINES.find(l => l.id === v.id).text);
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };


// ============ places ============
const DESK = scene.children.filter(o => { let l = false; o.traverse(m => l ||= m.isLight || m.isCamera); return !l; });   // the real desk far below, hidden in the void
// Every server world is its own set at the same spot; only the one we are visiting is visible.
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const HERE = { day: 'home', night: 'home' }, WORLDS = ['peace', 'future', 'city', 'xmas', 'pets', 'danger', 'obby'];
const SETS = {}; for (const k of ['home', ...WORLDS, 'room']) { SETS[k] = new THREE.Group(); scene.add(SETS[k]); }
const put = (k, m, x, z, y = 0) => { const o = m.root || m; o.position.copy(N(x, z, y)); SETS[k].add(o); return m; };
const nsky = makeNightSky(318); nsky.position.copy(N(0, 0)); scene.add(nsky);
const BLUE = [[0, '#2f86e0'], [.45, '#8fd0ff'], [.55, '#e8f6ff'], [1, '#6a9ad0']];
const SKY = { day: makeSky(316, BLUE, 26), peace: makeSky(316, [[0, '#5ab0e8'], [.42, '#c8f0e0'], [.54, '#fff4d0'], [1, '#8ab88a']], 20), future: makeSky(316, [[0, '#0a0a26'], [.3, '#2a1a5e'], [.47, '#b03aa8'], [.54, '#ff8a8a'], [1, '#160f30']], 0, 420), xmas: makeSky(316, [[0, '#1a2a5a'], [.4, '#5a7ab8'], [.53, '#d8c8e8'], [1, '#8a9ac0']], 8, 200), pets: makeSky(316, [[0, '#7fc0ff'], [.35, '#c8e4ff'], [.52, '#ffd6ea'], [1, '#c8a8e8']], 28), danger: makeSky(316, [[0, '#2a2426'], [.35, '#5a4038'], [.5, '#b05a30'], [.56, '#e08a40'], [1, '#2a1c18']], 0), obby: makeSky(316, [[0, '#0c0824'], [.45, '#2a1a5a'], [.55, '#3a2472'], [1, '#07040f']], 0, 700) };
SKY.city = SKY.day; Object.values(SKY).forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
// the hub and what gets added to it
const hub = put('home', makeHub(), 0, -6), sign = put('home', makeLongSign(), 2, -11, 20), nether = put('home', makeNetherChunk(), 46, -6);
const dock = put('home', makeObbyDock(), 92, -6), bridge = put('home', makeBridge(), 52, -6);
const MINI = [[-104, -84, 24, '#a08a6c', '#7a7f86', '#6b4a2a'], [-40, -124, 40, '#8fd48a', '#ffd0dc', '#ff7a98'], [46, -124, 44, '#262c3e', '#2a3148', '#2ad4ff'], [118, -90, 34, '#eef4fa', '#d8b088', '#c91a09']]
  .map(([x, z, y, a, b, c], i) => { const g = makeMiniServer(a, b, c); g.userData = { x, z, y, i }; g.rotation.y = i * .5 - .7; g.scale.setScalar(1.2); SETS.home.add(g); return g; });
const moon = makeMoon(12); put('home', moon, 90, -190, 96);
const TX = 28, TZ = -15, tower = put('home', makeGiantTower(), TX, TZ), MX = -15, MZ = -4, machine = put('home', makeTeleporter(), MX, MZ);
// the seven server worlds, tiny, flying around the machine
const TINY = [['#7fc06a', '#cfae72', '#e4731b'], ['#262c3e', '#2a3148', '#2ad4ff'], ['#8a9098', '#c8583a', '#f4f4f1'], ['#eef4fa', '#d8b088', '#c91a09'], ['#8fd48a', '#ffd0dc', '#ff7a98'], ['#6a6258', '#4a4038', '#ff6a10'], ['#2a3a6a', '#f2cd37', '#d04ad0']].map(c => { const g = makeMiniServer(...c); SETS.home.add(g); return g; });
const TUBS = [[-33, false], [-1, false], [17, true], [35, true]].map(([x, c]) => put('home', makeTub(c), x, 3)), TW = 4.2;
const lights = [[-46, -14, -16, -17], [-16, -17, 16, -17], [16, -17, 48, -14], [-46, -14, -46, 24], [48, -14, 48, 24]].map(([a, b, c, d]) => { const l = makeLights(14); l.set(Nc(a, 17, b), Nc(c, 17, d)); SETS.home.add(l); return l; });
for (const [x, z] of [[-46, -14], [-16, -17], [16, -17], [48, -14], [-46, 24], [48, 24]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.6, 17, .6), plastic('#d8d2c4')); p.position.copy(N(x, z, 8.5)); SETS.home.add(p); lights.push(p); }
const peace = put('peace', makePeace(), 0, -6), city = put('city', makeCity(), 0, -6), xmas = put('xmas', makeXmas(), 0, -6), danger = put('danger', makeDanger(), 0, -6), obby = put('obby', makeObby(), 0, 0), room = put('room', makeTubRoom(), 0, 0);
const petLand = put('pets', makePetLand(), 0, -6), petDef = put('pets', makePetDefense(), 0, -6);
const future = new THREE.Group(), coolLand = makeCoolLand(); future.add(coolLand); future.scale.setScalar(.64); put('future', future, 0, -4); const turrets = [[-28, 8, .35], [28, 8, -.35], [-28, -14, .4], [28, -14, -.4]].map(([x, z, r]) => { const t = put('future', makeTurret('#ff4ad8'), x, z); t.rotation.y = r; return t; });
const cars = [makeHoverCar('#ff4ad8'), makeHoverCar('#f2cd37')]; cars.forEach(c => { c.scale.setScalar(.7); SETS.future.add(c); });
const portal = makePortal(5.2); portal.light.intensity = 60; scene.add(portal.root); const PH = 5.9;
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);

const snow = makeSnow(scene, 280);

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); const h = makeTopHat(); h.position.y = 2; f.head.add(h); f.body.add(makeSash()); reg('ricky', f); }
reg('mayor', makeMayor()); { const f = makeBot(); const h = makeTopHat(); h.position.y = 2; f.head.add(h); f.body.add(makeSash()); reg('bot0', f); }
const TRIO = ['ricky', 'mayor', 'bot0'];
reg('chill', makePlush(CHILL), 'plush'); reg('moo', makeMoo(.24), 'moo'); reg('snaky', makeSnake(), 'snake'); reg('toast', makeDragon(), 'plush'); const OURS = ['chill', 'moo', 'snaky', 'toast'];
// folks at home
const FOLK = [VILLAGER, DRAGON, WATER, FUSION, NORMAL[0], NORMAL[1], NORMAL[2], NORMAL[3], PLAYERS[1], PLAYERS[2]]; FOLK.forEach((s, i) => { const f = makeFig(s); if (i === 0) addNose(f); if (i === 1) addHorns(f); reg('f' + i, f, 'fig', { at: 'home', i }); });
// everybody else: [x, z, what they do]; i stand, w wave, W walk along x, c cheer, s sit
const NPC = {
  peace: [[-8, -4, 'w'], [9, -5, 'w'], [-21, 9, 'w'], [22, 10, 'i'], [-34, 14, 'W'], [34, 15, 'i']],
  future: [[-13, -3, 'w'], [-22, 4, 'i'], [-18, 11, 'c'], [15, 3, 'i'], [21, 8, 'w'], [14, 12, 'i'], [-7, -5, 'i'], [5, -4, 'w'], [11, -6, 'c'], [-25, 14, 'i'], [25, 0, 'i'], [23, 15, 'c'], [-13, 5, 'i'], [-20, -3, 'w']],
  city: [[-30, 5, 'W'], [30, 7.4, 'W'], [0, 3.6, 'W'], [-20, 3.6, 'W'], [23, 15, 'w'], [-20, 14, 'i'], [36, 5, 'W'], [-40, 7.4, 'W'], [20, 4, 'W'], [40, 22, 'i']],
  xmas: [[-9, 4, 'g'], [0, 3, 'g'], [9, 4, 'g'], [-20, 8, 'w'], [20, 8, 'w'], [-28, 14, 'c'], [27, 0, 'c'], [-31, 0, 'w']],
  danger: [[-12, -20, 'm'], [13, -20, 'm'], [-22, 14, 'm'], [23, 13, 'm']],
  obby: [[0, 0, 'P'], [0, 0, 'P'], [0, 0, 'P'], [0, 0, 'N'], [0, 0, 'N'], [0, 0, 'A'], [0, 0, 'B'], [-10, 13, 'w']],
};
const VIS = ['#ff4ad8', '#2ad4ff', '#5aff9a', '#ffd23a'];
Object.entries(NPC).forEach(([pl, L]) => L.forEach(([x, z, act], i) => {
  const c = ['#e4231b', '#2f8a4a'][i % 2], s = { peace: NATURE, future: COOL[i % 5], city: [...NORMAL, ...PLAYERS][(i * 3) % 10], xmas: { skin: ['#eac09b', '#8d5a3a', '#d9b08c'][i % 3], shirt: c, shirt2: c, sleeves: c, pants: '#f4f4f1', eyes: 'dots', shoes: '#1b1b22', belt: '#1b1b22', beard: i % 4 === 1 ? '#f4f4f1' : undefined }, danger: { skin: '#5a6068', hands: '#3a3e43', shirt: '#4a4038', shirt2: '#4a4038', sleeves: '#3a342c', arms: '#3a342c', pants: '#2a2622', eyes: 'dots', eyeCol: '#ff7a1a', shoes: '#1b1b22', belt: '#e4a01a' }, obby: PLAYERS[i % 6] }[pl];
  const f = makeFig(s); if (pl === 'future') { const v = makeVisor(VIS[i % 4]); v.position.y = 1.08; f.head.add(v); } if (pl === 'xmas') { const h = makeSantaHat(); h.position.y = 2.2; f.head.add(h); } if (pl === 'danger') addHorns(f, '#e4a01a');
  reg(pl + i, f, 'fig', { at: pl, i, spot: [x, z], act });
}));
const PETS = [['kitty', '#f2a53a', { stripes: '#c9701a', collar: '#1d6fd6' }, -18, 0], ['bunny', '#f4f4f1', {}, 25, 11], ['puppy', '#c98a4a', { collar: '#e4231b' }, -25, 14], ['piggy', '#ffb0c4', { col2: '#ffd0dc' }, 14, -8], ['kitty', '#55595f', { collar: '#ff9ab0' }, 31, 4], ['bunny', '#c9a06a', {}, -31, 5], ['puppy', '#f4f4f1', { ear: '#2a2d31', collar: '#2fbf4a' }, 2, -11], ['kitty', '#f4f4f1', { collar: '#f2cd37' }, -8, -14], ['puppy', '#6b4a2a', { ear: '#3a2a1a' }, 27, -12], ['bunny', '#ff9ad0', {}, -34, 18]];
PETS.forEach(([kind, col, o, x, z], i) => reg('p' + i, makePal({ kind, col, ...o, S: 1.05 }), 'pet', { at: 'pets', i, spot: [x, z] }));
const present = [['#e4231b', '#f2cd37'], ['#2fbf4a', '#f4f4f1'], ['#1d6fd6', '#f2cd37']].map(c => { const g = makeGift(...c, .85); scene.add(g); return g; });
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene, 120);

// ============ helpers ============
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const walkA = (p, t, k, amp = .6, f = 12) => { const s = Math.sin(t * f + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
const arc = (A, B, u, h) => { const v = A.clone().lerp(B, u); v.y += Math.sin(u * PI) * h; return v; };
const cheerA = (p, t, k) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y = (p.y || 0) + Math.abs(Math.sin(t * 6.5 + k)) * .6; return p; };
const glad = (p, n, t, k) => { const ty = ACT[n].type; if (ty === 'fig' || ty === 'plush') cheerA(p, t, k); else { p.y = (p.y || 0) + Math.abs(Math.sin(t * 8 + k)) * 1.0; p.rise = .8; } p.wag = t; p.flap = Math.sin(t * 9) * .6; return p; };
const up = (t, a, b) => ss(clamp(seg(t, a, b), 0, 1));
const pulse = (t, a, d) => { const u = seg(t, a, a + d); return u > 0 && u < 1 ? Math.sin(u * PI) : 0; };
const OFF = { vis: false };
// a timed path through the servers: [t, x, z]; gives the spot, the heading and if it is moving
function path(pts, t) {
  let i = pts.findIndex(p => p[0] > t); if (i < 0) return { x: pts.at(-1)[1], z: pts.at(-1)[2], mv: false }; if (i === 0) return { x: pts[0][1], z: pts[0][2], mv: false };
  const a = pts[i - 1], b = pts[i], u = ss(clamp(seg(t, a[0], b[0]), 0, 1)), d = Math.hypot(b[1] - a[1], b[2] - a[2]); return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), mv: d > .3, dir: Math.atan2(b[1] - a[1], b[2] - a[2]), u };
}

// where the three mayors stand in each server world
const MID = { peace: [0, 13], future: [0, 9], city: [0, 21], xmas: [0, 14], pets: [-8, 12], danger: [0, 13], obby: [0, 9] }, OFFT = { ricky: [0, 1], mayor: [-6, 0], bot0: [6, 0] };
const START = Object.fromEntries(PLACES.map(([t, k]) => [k, t]).reverse()), dayN = t => PLACES.filter(p => p[1] === 'day' && t >= p[0]).length;
const FSP = i => [-38 + i * 8.4, i % 2 ? -4 : 2];
const MZP = { A: [[5, 6], [5, 5], [7, 5], [7, 3], [9, 3], [9, 0], [9, -1]], B: [[3, 1], [1, 1], [1, 5], [5, 5], [7, 5], [7, 3]] };
const mazeAt = (i, j) => { const S = 4.4, v = V((i - 5) * S, 0, (j - 3) * S).applyEuler(new THREE.Euler(.12, 0, 0)); return [v.x, v.z - 27, v.y + 5]; };
function hopper(p, t, L, off, rate = .85) { const n = L.length, u = (t / rate + off) % (n + 1), i = Math.min(n - 1, Math.floor(u)), f = u - i, a = L[i], b = L[Math.min(n - 1, i + 1)], w = ss(clamp((f - .35) / .6, 0, 1)); if (i === n - 1) { [p.x, p.y, p.z] = a; return cheerA(p, t, off); } let mx = 0; if (L === NEO && i === 1) mx = 3 * Math.sin(w * PI); p.x = lerp(a[0], b[0], w) + mx; p.z = lerp(a[2], b[2], w); p.y = lerp(a[1], b[1], w) + Math.sin(w * PI) * 4; p.ry = Math.atan2(b[0] - a[0], b[2] - a[2]); if (w > 0 && w < 1) { p.armL = p.armR = [-2.4, .5]; p.legs = [.6, -.6]; } return p; }
const TUBP = { mayor: [-4.4, 3.4], ricky: [-1, 4.4], bot0: [2.6, 3.4] };   // the mayors in the middle hot tub
const shrug = (p, t, k) => { p.armL = p.armR = [-.55, .95 + Math.sin(t * 3 + k) * .08]; p.tilt = Math.sin(t * 2.4 + k) * .16; return p; };
const argh = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.look = Math.sin(t * 9 + k) * .35; p.lean = .12; return p; };
const headshake = (p, t, k) => { p.look = Math.sin(t * 8 + k) * .55; p.armL = p.armR = [-1.5, -.35 + Math.sin(t * 9 + k) * .25]; return p; };

function trio(n, t, p, k) {
  const pl = placeAt(t), R = n === 'ricky', o = OFFT[n], idx = TRIO.indexOf(n); p.look = Math.sin(t * .9 + k * 2) * .25;
  if (MID[pl]) {
    const [cx, cz] = MID[pl], s = START[pl], D = [cx + o[0], cz + o[1]], A = [cx - 15, cz - 3], u = up(t, s + .15 + idx * .18, s + 1.9 + idx * .18), r = RATE[pl]; p.x = lerp(A[0], D[0], u); p.z = lerp(A[1], D[1], u); if (u < 1) { p.ry = faceTo(A[0], A[1], ...D); p.scale = clamp((t - s - idx * .18) / .4, .05, 1); if (u > 0) walkA(p, t, k); return p; }
    p.ry = -D[0] * .01 + .06;
    const e = pl === 'pets' ? START.danger - 2.2 : 1e9;
    if (pl === 'pets' && t > L.v16) { if (t < T.already) { p.armL = p.armR = [-1.9 + Math.sin(t * 12 + k) * .1, .7]; p.y = pulse(t, L.v16 + .1, .5) * 2; if (t > L.v16 + 1.4) { p.armR = [-1.5, .5]; p.armL = [-.3, .3]; p.look = Math.sin(t * 3 + k) * .5; } } else if (t < T.already + 2.0) argh(p, t, k); else { p.ry = -1.2; walkA(p, t, k, .4, 9); } return p; }
    if (t > r[1]) { if (r[0] === '10') return cheerA(p, t, k); if (pl === 'xmas') { p.armL = p.armR = [-1.35, -.12]; p.tilt = Math.sin(t * 2.4 + k) * .2; p.look = Math.sin(t * 3 + k) * .3; return p; } return r[0][0] === '9' ? argh(p, t, k) : shrug(p, t, k); }
    if (pl === 'xmas') { const g = T.gifts + idx * .3; if (t > g) { p.armL = p.armR = [-1.35, -.12]; p.y = pulse(t, g, .5) * 1.4; } return p; }
    if (pl === 'danger') { p.armL = p.armR = [-1.3 + Math.sin(t * 16 + k) * .1, .4]; p.x += Math.sin(t * 38 + k) * .05; p.look = Math.sin(t * 5 + k) * .6; return p; }
    if (pl === 'obby') { if (inn(t, L.v18 + 4.6, L.v19 + 3)) p.ry = PI * .75 * (R ? 1 : -1); if (t > L.v19 + 4.2) { p.nod = .5; p.armL = p.armR = [-.9, .8]; p.lean = .18; } return p; }
    if (pl === 'pets' && t < L.v14 + 3.6) { p.armR = [-2.6 + Math.sin(t * 9 + k) * .3, .3]; return p; }
    if (t < s + 4.4) { p.armR = [-2.0 + (idx === 1 ? .4 : 0), .5]; p.look = idx ? -.4 : .4; p.y = Math.abs(Math.sin(t * 5 + k)) * .25; } else { p.armL = [-1.5, -.45]; p.armR = [-1.9, -.4]; p.nod = .08; } return p;   // look around, then think about the score
  }
  if (pl === 'room') { const D = { ricky: [-1, 5], mayor: [-9, 3], bot0: [8, 3] }[n]; p.x = D[0]; p.z = D[1]; p.y = -3 + Math.sin(t * 2 + k) * .25; p.armL = p.armR = [-1.7 + Math.sin(t * 5 + k) * .5, .9]; if (R) cheerA(p, t, k); return p; }
  if (pl === 'night') { if (t < L.v23 - 1) { p.x = [-9, -3, 4][idx] + Math.sin(t * 3 + k) * .6; p.z = 15; const s = Math.sin(t * 7.5 + k); p.armL = [-1.6 - s * 1.1, .4]; p.armR = [-1.6 + s * 1.1, .4]; p.roll = s * .1; p.y = Math.abs(s) * .8; p.ry = Math.sin(t * 2 + k) * .4; return p; }
    const D = TUBP[n]; p.x = D[0]; p.z = D[1]; p.y = .2 + Math.sin(t * 2 + k) * .12; p.ry = t > T.jump ? .75 : .1; if (t > L.v23 + 3.6) { headshake(p, t, k); p.ry = .4; } else p.armL = p.armR = [-1.9, .9]; return p; }
  // at home, by day
  if (dayN(t) === 1) {
    if (t < 8.4) { p.x = [0, -6.5, 6.5][idx]; p.z = 12 - (idx ? 1.5 : 0); if (inn(t, 1, 5)) p.armR = [-2.7 + Math.sin(t * 9 + k) * .3, .35]; return p; }
    if (t < L.v03 - .7) { p.x = [0, -7, 7][idx]; p.z = 12 - (idx ? 1 : 0); const a = T.names[idx]; if (t > a && t < a + 1.3) { p.armR = [-2.8 + Math.sin(t * 11) * .2, .35]; p.y = Math.abs(Math.sin((t - a) * 6)) * 1.2; } else if (n === 'mayor' && inn(t, a + 1.3, a + 4.4)) shrug(p, t, k); return p; }
    if (t < L.v04 - 1) { const c = up(t, T.squeeze, T.squeeze + .8); p.x = lerp([0, -9, 9][idx], [-14, -18.6, -9.6][idx], c) + Math.sin(t * 9 + k) * .25 * c; p.z = 11; p.roll = Math.sin(t * 8 + k) * .07 * c; p.armL = p.armR = [-.2 - c * 2.2, .2]; p.look = Math.sin(t * 4 + k) * .5 * c; if (c < 1 && c > 0) p.armL = p.armR = [-2, .8]; return p; }
    if (t < L.v05 - 1) { p.x = [0, -6, 6][idx] + 2; p.z = 13; if (t < T.sign) { p.armR = R ? [-2.4 + Math.sin(t * 6) * .3, .6] : [-.4, .3]; } else if (t < T.sign + .8) p.y = pulse(t, T.sign + .1, .5) * 1.5; else { const j = Math.floor((t - T.sign - 1) / 1.6) % 3; if (j === idx) { p.armL = p.armR = [-2.8, .4]; p.y = Math.abs(Math.sin(t * 7)) * .8; } } return p; }
    p.x = [-5, -11, 5][idx]; p.z = 10 - (idx === 2 ? -1 : 0); if (t < T.portal + 1.5) { p.ry = R ? .9 : 1; if (R) { p.armR = [-1.7, .3]; p.lean = -.05; } else if (t > T.portal) p.armL = p.armR = [-2.3, .7]; return p; }
    if (t < T.leap) { p.ry = .1; const j = T.rules.findIndex((r, i) => t >= r && t < (T.rules[i + 1] || 1e9)); if (R && j >= 0) { p.armR = [[-1.6, 1.3], [-2.5, .5], [-1.9, -.4], [-2.9, .2]][j]; if (j === 0) p.armL = [-1.6, 1.3]; } return p; }
    { const a = T.leap + idx * .22, u = clamp(seg(t, a, a + 1), 0, 1), v = arc(V(p.x, 0, p.z), V(15, 5, -1), u, 5); p.x = v.x; p.y = v.y; p.z = v.z; if (u > 0) { p.ry = 2.3; p.armL = p.armR = [-2.5, .5]; p.legs = [.6, -.6]; } p.scale = u > .85 ? Math.max(.02, (1 - u) * 6.6) : 1; if (u >= 1) p.vis = false; return p; }
  }
  if (dayN(t) === 2) { p.x = [20, 14, 26][idx]; p.z = 10; p.ry = t < T.dock + 2.2 ? 1.2 : .15; if (t > T.dock + 1.8) cheerA(p, t, k); else p.armR = [-1.5, .1]; return p; }
  if (t < L.v25 - 1) { p.x = [10, 4, 16][idx]; p.z = 11; p.ry = t < T.inside ? 2.6 : .2; if (t > T.tower) { p.nod = -.45; p.armL = p.armR = [-2.2 + Math.sin(t * 10 + k) * .15, .7]; p.y = Math.abs(Math.sin(t * 6 + k)) * .3; } return p; }
  if (t < T.keep - .7) { p.x = [0, -30, 5][idx] - (idx === 1 ? 0 : 0); p.z = idx ? 8 : 6; if (R) { p.x = -5.6; p.z = 5; p.ry = -.5; if (t > T.on - .8) { p.armR = [-1.4 - pulse(t, T.on - .5, .5) * .4, -.1]; } } else { p.ry = faceTo(p.x, p.z, MX, MZ + 6) * .7; if (t > T.on) cheerA(p, t, k); } return p; }
  p.x = [MX, -25.5, 3][idx]; p.z = idx ? 4 : 1.6; if (R) { p.y = 1.5; p.z = MZ + 2.4; p.ry = 0; if (t < T.fin) { p.armL = p.armR = [-1.5, .95]; p.tilt = Math.sin(t * 3) * .1; } else { p.armR = [-2.9, .3]; p.armL = [-.6, .9]; p.look = Math.sin(t) * .3; } } else { p.ry = p.x < MX ? .4 : -.3; if (t > T.fin) cheerA(p, t, k); else p.armL = p.armR = [-1.4, -.3 - Math.abs(Math.sin(t * 9)) * .2]; } return p;
}
function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, pl = placeAt(t), here = HERE[pl] || pl, i = A.i, d = dayN(t);
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0 };
  if (TRIO.includes(n)) return trio(n, t, p, k);
  // our own pets: they live at home, and they built the Pet Server World
  const own = OURS.indexOf(n), folk = n[0] === 'f' && A.at === 'home', ob = A.at === 'obby';
  if (own >= 0 || folk || (ob && here === 'home' && d > 1) || (ob && pl === 'room')) {
    if (own >= 0 && pl === 'pets') { const D = [[3.2, 13], [-18, 15], [12, 16], [30, -5]][own]; p.x = D[0]; p.z = D[1]; p.ry = n === 'chill' ? -.5 : -.2; if (t < L.v14 + 5) { if (n === 'chill') p.armR = [-2.5 + Math.sin(t * 8) * .35, .35]; else glad(p, n, t, k); return p; } if (t > T.already - .2 && t < T.already + 2) return glad(p, n, t, k); if (n === 'chill') p.armL = p.armR = [-.55, .8]; if (t > RATE.pets[1] && t < L.v16) glad(p, n, t, k); return p; }
    const j = own >= 0 ? own + 10 : ob ? 14 + i : i;
    if (pl === 'room') { if (n === 'chill') return OFF; const a = j * 2.4, r = 9 + (j % 11) * 2.2; p.x = Math.cos(a) * r * 1.02; p.z = -4 + Math.sin(a) * r * .42; if (Math.abs(p.x) < 13 && p.z > -3) p.z -= 9; p.y = (ty === 'fig' ? -3 : -1.6) + Math.sin(t * 2.2 + k) * .3; p.ry = -p.x * .02; if (j % 3 === 0) return glad(p, n, t, k); p.armL = p.armR = [-1.7 + Math.sin(t * 6 + k) * .6, .9]; return p; }
    if (here !== 'home') return OFF; if (ob && (d === 2 ? t < T.dock + 1.6 : false)) return OFF;
    if (pl === 'night') {
      if (n === 'chill') { if (t < L.v23 - 1) { p.x = 11; p.z = 14; return cheerA(p, t, k); } const u = clamp(seg(t, T.jump, T.jump + .9), 0, 1); if (u < 1) { const v = arc(V(9.5, 0, 14.5), V(17, .2, 3.6), u, 9); p.x = v.x; p.y = v.y; p.z = v.z; p.ry = .6; p.roll = u * PI * 2; if (u > 0) p.armL = p.armR = [-2.7, .5]; return p; } p.x = 17; p.z = 3.6; p.y = .2 + Math.sin(t * 2) * .15; p.ry = -.1; p.armL = p.armR = [-1.8, .95]; p.tilt = Math.sin(t * 1.8) * .12; if (t > L.v23 + 2.4 && t < L.v23 + 4) cheerA(p, t, k); return p; }
      const T1 = t < L.v23 - 1; if (T1 && j < 4) { p.x = [-36, -30.4, -3.6, 2][j]; p.z = 3.4; p.y = .2 + Math.sin(t * 2 + k) * .1; p.armL = p.armR = [-1.8, .9]; return p; }
      if (!T1 && j < 3) { p.x = [-36, -31.5, -33][j]; p.z = [2.6, 3.4, 5][j]; p.y = .2; p.armL = p.armR = [-1.8, .9]; return p; }
      const a = j - 4; p.x = -44 + a * 5; p.z = a % 2 ? -7 : -10; if (T1) { const s = Math.sin(t * 7.5 + k); p.armL = [-1.6 - s * 1.1, .4]; p.armR = [-1.6 + s * 1.1, .4]; p.y = Math.abs(s) * .8; return p; }
      p.x = 7 + (a % 9) * 3.7; p.z = a < 9 ? -5.5 : -10; p.ry = faceTo(p.x, p.z, 17, 4) * .7; if (ty !== 'fig') { p.x = 27 + own * 4.4; p.z = 11.5; } if (t > T.jump + 1.2) { p.x += Math.sin(t * 40 + k) * .06; headshake(p, t, k); } return p;
    }
    if (d === 1) {
      const S = own >= 0 ? [[14, 11], [-14, 14], [21, 14], [28, 7]][own] : FSP(i); p.x = S[0]; p.z = S[1]; p.ry = -S[0] * .01;
      if (t < 8.4) { if (inn(t, 1, 5)) { if (ty === 'fig') p.armR = [-2.7 + Math.sin(t * 8 + k) * .3, .35]; else glad(p, n, t, k); } return p; }
      if (inn(t, L.v03 - .7, L.v04 - 1)) { const c = up(t, T.squeeze, T.squeeze + .8), G = [-31 + (j % 7) * 4.4, 14 - Math.floor(j / 7) * 5 - (j % 2) * 1.2]; if (Math.floor(j / 7) === 0) G[1] = j % 2 ? 6.5 : 5.5; p.x = lerp(S[0], G[0], c) + Math.sin(t * 8 + k) * .3 * c; p.z = lerp(S[1], G[1] - 2, c); p.roll = Math.sin(t * 7 + k) * .08 * c; p.y += Math.abs(Math.sin(t * 6 + k)) * .4 * c; p.armL = p.armR = [-.2 - 2 * c, .15 + .3 * (j % 2)]; p.look = Math.sin(t * 3 + k) * .5; return p; }
      if (t >= L.v04 - 1 && t < L.v05 - 1) { const s = j < 7 ? -1 : 1, q0 = j % 7; p.x = 2 + s * (13 + q0 * 3.6); p.z = 13 - (q0 % 3) * 4.4; p.ry = -s * .6; if (t > T.sign + .5) { p.armL = p.armR = j % 3 ? [-1.5, -.3 - Math.abs(Math.sin(t * 9 + k)) * .2] : [-2.6 + Math.sin(t * 8 + k) * .2, .4]; p.y = Math.abs(Math.sin(t * 6 + k)) * .4; } return p; }
      if (t >= L.v05 - 1) { p.x = j < 8 ? -40 + j * 3.6 : 26 + (j - 8) * 4; p.z = j % 2 ? 3 : 9; if (own >= 0) p.z = 13; p.ry = faceTo(p.x, p.z, 8, 18) * .6; if (t > T.leap - .3) { p.armR = [-2.6 + Math.sin(t * 9 + k) * .35, .35]; if (ty !== 'fig') glad(p, n, t, k); } else if (t > T.portal && t < T.portal + 1.6) p.armL = p.armR = [-2.3, .6]; return p; }
      return p;
    }
    if (d === 2) {   // the docking
      if (ob) { const u = clamp(seg(t, T.dock + 1.6 + i * .16, T.cheer + 1 + i * .16), 0, 1); p.x = lerp(84 + i * 1.5, 34 + (i % 4) * 4.2, u); p.z = lerp(-6 + (i % 3 - 1) * 2.4, i < 4 ? 6 : 13, up(u, .5, 1)); p.ry = -PI / 2 * (1 - up(u, .85, 1)); if (u <= 0) return OFF; if (u < 1) return walkA(p, t, k); return cheerA(p, t, k); }
      p.x = -6 + (j % 7) * 3.6; p.z = 14 - Math.floor(j / 7) * 6; if (own >= 0) { p.x = -4 + own * 5; p.z = 18; } p.ry = t < T.dock + 2.2 ? 1.2 : .1; if (t > T.dock + 1.8) glad(p, n, t, k); return p;
    }
    // the tower and the machine
    if (t < L.v25 - .7) { p.x = j < 14 ? -34 + (j % 7) * 5.2 : 16 + (j - 14) * 4; p.z = j < 14 ? 6 + Math.floor(j / 7) * 7 : 6; if (j >= 14 && j % 2) p.z = 12; p.ry = faceTo(p.x, p.z, TX, TZ) * .8; if (t > T.tower) { p.nod = -.4; if (j % 2) p.armL = p.armR = [-2.4 + Math.sin(t * 9 + k) * .2, .6]; } if (ob && t < T.tower) { p.armR = [-1.8 + Math.sin(t * 9 + k) * .6, .1]; p.armL = [-.8, .1]; } return p; }
    const s = j % 2 ? 1 : -1, m = Math.floor(j / 2); p.x = MX + s * (17 + (m % 5) * 4) + (s > 0 ? 3 : 0); p.z = 9 - Math.floor(m / 5) * 7 - (m % 2) * 2; if (n === 'chill') { p.x = 4; p.z = 13; } if (p.x < -48) p.x += 7; p.ry = faceTo(p.x, p.z, MX, 14) * .6; if (t > T.on + .5) glad(p, n, t, k); return p;
  }
  if (A.at !== pl) return OFF;
  if (pl === 'pets') { const [X, Z] = A.spot; Object.assign(p, { x: X, z: Z, ry: Math.sin(i * 3) * .8, wag: t, look: Math.sin(t * 1.3 + i) * .4, hop: i % 3 === 0 ? Math.abs(Math.sin(t * 5 + i)) * 1.2 : 0, lie: i % 5 === 4 ? 1 : 0 }); if (i % 4 === 2) { const c = t * 1.1 + i; p.x += Math.cos(c) * 5; p.z += Math.sin(c) * 3.5; p.ry = Math.atan2(-Math.sin(c) * 5, Math.cos(c) * 3.5); p.run = t; p.hop = Math.abs(Math.sin(t * 9)) * .4; } if (t > RATE.pets[1] && t < L.v16) p.hop = Math.abs(Math.sin(t * 8 + i)) * 2; return p; }
  const [X, Z] = A.spot, a = A.act; p.x = X; p.z = Z; p.ry = -X * .02 + Math.sin(k * 2.2) * .3; p.look = Math.sin(t * 1.1 + k) * .4;
  if (a === 'P') return hopper(p, t, PARK, i * 2.9); if (a === 'N') { if (i === 4 && t >= T.fall - .1) { const u = t - T.fall; if (u > 2.2) return OFF; p.x = 11 + up(t, T.fall - .1, T.fall + .5) * 6; p.z = 13; p.y = Math.sin(clamp(u / .5, 0, 1) * PI) * 2 - Math.max(0, u - .4) ** 2 * 26; p.roll = -Math.max(0, u - .3) * 4; p.armL = p.armR = [-2.4 + Math.sin(t * 20) * .5, .8]; return p; } return hopper(p, t, NEO, i * 3.3); }
  if (a === 'A' || a === 'B') { const M = MZP[a], n0 = M.length - 1, u = (t * .62 + i) % (n0 * 2), v = u < n0 ? u : n0 * 2 - u, j = Math.min(n0 - 1, Math.floor(v)), f = v - j, c = mazeAt(lerp(M[j][0], M[j + 1][0], f), lerp(M[j][1], M[j + 1][1], f)); [p.x, p.z, p.y] = c; p.ry = Math.atan2(M[j + 1][0] - M[j][0], M[j + 1][1] - M[j][1]) + (u < n0 ? 0 : PI); return walkA(p, t, k); }
  if (a === 'W') { const s = i % 2 ? -1 : 1; p.x = ((t * 4.4 * s + X + 548) % 96) - 48; p.ry = s * PI / 2; return walkA(p, t, k, .45, 8); }
  if (a === 'g') { const g = T.gifts + [1, 0, 2][i] * .3 - .5, u = up(t, g - .6, g + .2); p.ry = 0; p.armL = p.armR = [-1.35, -.12]; p.z += u * 3.4; if (t > g + .5) { p.armR = [-2.5 + Math.sin(t * 9 + k) * .3, .3]; p.armL = [-.2, .2]; } return p; }
  if (a === 'm') { const s = i % 2 ? -1 : 1; p.x += Math.sin(t * 1.2 + i) * 4; p.ry = Math.cos(t * 1.2 + i) > 0 ? 1.3 : -1.3; p.armL = [-.6, .7]; p.armR = [-.6, .7]; p.legs = [Math.sin(t * 9) * .4, -Math.sin(t * 9) * .4]; return p; }
  if (a === 'c') return cheerA(p, t, k); if (a === 'w') p.armR = [-2.5 + Math.sin(t * 7 + k) * .3, .3]; return p;
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };

// ============ state ============
const LOOK = { day: ['#fff4e4', 2.5, 3.0, .62, .45], peace: ['#fff0d0', 2.5, 3.0, .6, .45], future: ['#c8b8ff', 1.5, 2.4, .42, .55], city: ['#fff4e4', 2.6, 3.0, .6, .4], xmas: ['#d8dcff', 1.7, 2.2, .46, .5], pets: ['#fff4ea', 2.5, 3.2, .66, .4], danger: ['#ffb070', 1.9, 2.1, .38, .5], obby: ['#e8e0ff', 2.1, 2.6, .5, .5], room: ['#ffe4c0', 1.6, 2.6, .5, .5], night: ['#b8c0ff', 1.1, 1.7, .32, .6] };
const TOWT = i => T.tower + i * .4;
function state(t0) {
  const t = q(t0), st = shotAt(t0), pl = placeAt(t0), here = HERE[pl] || pl, d = dayN(t0), night = pl === 'night', [kc, ki, sk, env, hl] = LOOK[pl];
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = sk; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  Object.entries(SETS).forEach(([k, g]) => g.visible = k === here); Object.values(SKY).forEach(m => m.visible = false); nsky.visible = night || pl === 'room'; if (SKY[pl]) SKY[pl].visible = true;
  DESK.forEach(o => o.visible = o.userData.v0 ??= o.visible); if (pl === 'obby') DESK.forEach(o => o.visible = false);
  if (here === 'home') {
    hub.flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * 3 + i) * .25); MINI.forEach(g => { const u = g.userData; g.position.copy(N(u.x, u.z, u.y + Math.sin(t0 * .6 + u.i * 2) * 1.5)); }); moon.visible = night;
    const sq = inn(t0, L.v03 - .7, L.v04 - 1); nether.root ? 0 : nether.visible = sq; if (sq) nether.position.copy(N(lerp(150, 28, up(t0, L.v03 - .2, T.squeeze + .8)), -6, 0));
    sign.visible = inn(t0, L.v04 - 1, L.v05 - .7); { const u = clamp(seg(t0, T.sign - .5, T.sign), 0, 1); sign.position.copy(N(2, -11, 19 + 50 * (1 - u * u) + pulse(t0, T.sign, .3) * 1)); }
    const D = d >= 2; dock.visible = bridge.visible = D; if (D) { const u = eo(clamp(seg(t0, L.v21 - .7, T.dock), 0, 1)); dock.position.copy(N(lerp(190, 91, d > 2 ? 1 : u), -6, lerp(26, 0, d > 2 ? 1 : u))); bridge.parts.forEach((b, i) => { const v = d > 2 ? 1 : eo(clamp(seg(t0, T.dock + i * .17, T.dock + i * .17 + .3), 0, 1)); b.visible = v > .01; b.scale.setScalar(Math.max(.01, v)); }); }
    TUBS.forEach(x => { x.root.visible = night; if (night) x.set(t0); }); lights.forEach(l => l.visible = night);
    const tw = d >= 3; tower.root.visible = tw; if (tw) tower.floors.forEach((f, i) => { const u = clamp(seg(t0, TOWT(i) - .45, TOWT(i)), 0, 1); f.visible = u > 0; f.position.y = f.userData.y + (1 - u * u) * 46; const b = pulse(t0, TOWT(i), .25) * .06; f.scale.set(1 + b, 1 - b, 1 + b); });
    const mu = clamp(seg(t0, T.machine - .5, T.machine), 0, 1); machine.visible = t0 > T.machine - .5; machine.position.copy(N(MX, MZ, (1 - mu * mu) * 50)); const on = up(t0, T.on, T.on + .8); machine.set(t0, on);
    TINY.forEach((g, i) => { const v = up(t0, T.on + .3 + i * .15, T.on + 1 + i * .15), a = t0 * .55 + i / 7 * PI * 2; g.visible = v > .01; const r = 19 * v; g.position.copy(N(MX + Math.cos(a) * r, MZ - 1 + Math.sin(a) * r * .55, lerp(9, 21 + Math.sin(a * 2 + i) * 1.2, v))); g.scale.setScalar(.3 * Math.max(.01, v)); g.rotation.y = t0 * .5 + i; });
  }
  if (pl === 'peace') peace.set(t0); if (pl === 'city') city.set(t0); if (pl === 'xmas') xmas.set(t0); if (pl === 'danger') danger.set(t0); if (pl === 'pets') petDef.set(t0); if (pl === 'room') room.set(t0);
  if (pl === 'future') { coolLand.holo.rotation.y = t0 * .8; turrets.forEach((c, i) => c.head.rotation.y = Math.sin(t0 * 1.2 + i * 2) * .5); cars.forEach((c, i) => { const s = i ? -1 : 1, u = (t0 * .2 + i * .4) % 1; c.position.copy(N(lerp(-60, 60, u) * s, -9 - i * 3, 15 + i * 6)); c.rotation.y = s > 0 ? 0 : PI; }); }
  // the portal: giant at home, then waiting behind us in every world for a moment
  { let s = 0, x = 15, z = -1, k = 1.55; if (inn(t0, T.portal, L.v07 - .7)) s = eo(clamp(seg(t0, T.portal, T.portal + .8), 0, 1)) * (1 + pulse(t0, T.portal + .5, .4) * .1); else if (MID[pl]) { [x, z] = [MID[pl][0] - 15, MID[pl][1] - 3]; k = .95; s = 1 - up(t0, START[pl] + 2.1, START[pl] + 2.6); } portal.root.visible = s > .01; const S = Math.max(.001, s * k); portal.root.position.copy(N(x, z, PH * S)); portal.root.scale.setScalar(S); portal.root.rotation.y = MID[pl] ? .5 : -.25; portal.disk.rotation.z = -t0 * 2.6; }
  fxLight.color.set(pl === 'danger' ? '#ff7a2a' : pl === 'future' ? '#ff6ae0' : pl === 'room' ? '#ffd8a0' : '#7ae0ff'); { const f = t0 >= T.on ? 1 : 0; fxLight.position.copy(f ? Nc(MX, 10, 10) : pl === 'danger' ? Nc(0, 7, -2) : Nc(0, 16, 14)); fxLight.intensity = f ? 90 * (1 + .2 * Math.sin(t0 * 6)) : { danger: 130 * (1 + .1 * Math.sin(t0 * 13)), future: 60, room: 110 }[pl] || 0; }
  snow.update(t0, pl === 'xmas', Nc(0, 0, 0));
  Object.entries(ACT).forEach(([n, a]) => { const p = W3(actorPose(n, t)); a.f.pose({ ...p, blink: p.blink || (blink(t, a.k) && a.type === 'fig') }); });
  present.forEach((g, i) => { g.visible = pl === 'xmas' && t0 > START.xmas + 1.5; const n = TRIO[i], a = T.gifts + i * .3, u = up(t, a - .5, a), [cx, cz] = MID.xmas, G = NPC.xmas[[1, 0, 2][i]], A = V(G[0], 0, G[1] + 1.9 + up(t, a - 1.1, a - .3) * 3.4), D = V(cx + OFFT[n][0], 0, cz + OFFT[n][1] + 2); const v = A.lerp(D, u); g.position.copy(N(v.x, v.z, 3.5 + Math.sin(u * PI) * 3 + pulse(t, a, .5) * 1.4)); });
  const cs = [[RATE.pets[1], L.v16 - .3, MID.pets], [RATE.obby[1], L.v21 - .7, [0, 6]], [T.cheer - 1, L.v22 - .7, [18, 6]], [T.fin, 999, [MX, 4]]].find(c => t0 >= c[0] && t0 < c[1]); confetti.update(t0, cs ? cs[0] : 0, !!cs, cs ? N(cs[2][0], cs[2][1], pl === 'obby' ? -2 : 0) : N(0, 0));
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.squeeze, N(8, 10, 1), 20, '#d8c8a8', 1.2); pf(T.sign, N(2, -9, 1), 16, '#d8c8a8', 1.2); pf(T.portal + .4, N(15, 2, 2), 22, '#d8b0ff', 1.3); for (let i = 0; i < 3; i++) pf(T.gifts + i * .3, N(MID.xmas[0] + OFFT[TRIO[i]][0], 18, 5), 7, '#ffd23a', .7);
  pf(T.dock, N(74, -6, 0), 22, '#ffffff', 1.4); for (let i = 0; i < 7; i++) pf(T.dock + i * .17 + .1, N(53.5 + i * 3, 0, .5), 5, '#ffffff', .8); pf(T.jump + .9, N(17, 5, 4), 24, '#a8e0ff', 1.1);
  for (let i = 0; i < 11; i++) { pf(TOWT(i), N(TX - 12, TZ + 9, i * TFH + 1), 6, '#e8dcc8', 1.2); pf(TOWT(i), N(TX + 12, TZ + 9, i * TFH + 1), 6, '#e8dcc8', 1.2); } pf(T.machine, N(MX, 5, 1), 22, '#d8c8a8', 1.3); pf(T.on, N(MX, 0, 9), 18, '#9af0ff', 1.1);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 55, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  // the usual close view on the three mayors, with room for the score card on the right
  const trioCam = (k, dy = 0) => { const [x, z] = MID[k]; pos = L2(Nc(x + 7, 8 + dy, z + 29), Nc(x + 6, 7.4 + dy, z + 26)); look = Nc(x + 6.4, 6.2 + dy * .5, z); fov = 46; focus = Nc(x, 5, z); aper = 8; };
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 8.2)); pos = Nc(-26, 58, 128).lerp(Nc(-1, 14, 47), w); look = Nc(0, 10, -10).lerp(Nc(0, 8, 0), w); span = 80; focus = Nc(0, 4, 8); aper = 5; break; }
    case 'three': pos = L2(Nc(-1, 8, 36), Nc(0, 7, 31)); look = Nc(0, 6.6, 6); focus = Nc(0, 5, 11); aper = 8; break;
    case 'squeeze': pos = L2(Nc(-6, 17, 52), Nc(-10, 15, 45)); look = L2(Nc(-2, 5, 0), Nc(-10, 5, 4)); fov = 48; focus = Nc(-12, 4, 8); aper = 5; span = 66; shake = sk([T.squeeze], .5, .6); break;
    case 'name': pos = L2(Nc(2, 13, 52), Nc(2, 13, 46)); look = L2(Nc(2, 9, 0), Nc(2, 12, 0)); fov = 50; focus = Nc(2, 7, 4); aper = 5; span = 66; shake = sk([T.sign], .4, .5); break;
    case 'portal': pos = L2(Nc(4, 9, 42), Nc(7, 8, 34)); look = L2(Nc(2, 7, 2), Nc(7, 8, 0)); fov = 50; focus = Nc(4, 6, 5); aper = 6; span = 62; shake = sk([T.portal], .5, .35); break;
    case 'rules': { const w = up(t, T.leap - .8, T.leap); pos = Nc(-3, 10, 45).lerp(Nc(3, 9, 40), w); look = Nc(-3, 11.6, 4).lerp(Nc(4, 7.5, 2), w); fov = 48; focus = Nc(-3, 5, 9); aper = 7; break; }
    case 'peaceA': pos = L2(Nc(-16, 26, 62), Nc(8, 17, 50)); look = L2(Nc(-8, 5, -8), Nc(4, 6, -6)); fov = 52; focus = Nc(0, 4, 0); aper = 4; span = 72; break;
    case 'peaceB': trioCam('peace'); break;
    case 'futA': pos = L2(Nc(16, 20, 54), Nc(-3, 13, 43)); look = L2(Nc(0, 9, -8), Nc(0, 7, -3)); fov = 50; focus = Nc(0, 4, 4); aper = 5; span = 60; break;
    case 'futB': trioCam('future', .6); break;
    case 'cityA': pos = L2(Nc(-30, 44, 92), Nc(8, 24, 68)); look = L2(Nc(0, 14, -30), Nc(2, 13, -14)); fov = 54; focus = Nc(0, 6, -4); aper = 4; span = 84; break;
    case 'cityB': trioCam('city'); break;
    case 'xmasA': pos = L2(Nc(-8, 26, 66), Nc(2, 16, 52)); look = L2(Nc(0, 14, -16), Nc(0, 11, -10)); fov = 52; focus = Nc(0, 5, 0); aper = 4; span = 72; break;
    case 'xmasB': trioCam('xmas'); break;
    case 'petA': pos = L2(Nc(12, 22, 60), Nc(0, 11, 44)); look = L2(Nc(0, 7, -8), Nc(-2, 6, 2)); fov = 50; focus = Nc(-2, 4, 8); aper = 5; span = 70; break;
    case 'petB': pos = L2(Nc(-12, 14, 38), Nc(4, 14, 45)); look = L2(Nc(-26, 6, 0), Nc(0, 7, -2)); fov = 50; focus = Nc(-18, 5, 4); aper = 5; span = 66; break;
    case 'petC': trioCam('pets'); break;
    case 'petD': pos = L2(Nc(-4, 8.5, 39), Nc(-3, 9, 43)); look = Nc(-3, 6.4, 8); fov = 48; focus = Nc(-4, 5, 11); aper = 7; break;
    case 'danA': pos = L2(Nc(14, 22, 58), Nc(2, 14, 48)); look = L2(Nc(0, 12, -18), Nc(0, 9, -10)); fov = 54; focus = Nc(0, 5, 0); aper = 5; span = 70; shake = .1; break;
    case 'danB': trioCam('danger'); shake = .05; break;
    case 'obA': pos = L2(Nc(24, 34, 62), Nc(6, 26, 48)); look = L2(Nc(0, 2, -14), Nc(0, 3, -14)); fov = 54; focus = Nc(0, 3, -4); aper = 4; span = 72; break;
    case 'obMaze': pos = L2(Nc(-8, 32, 8), Nc(4, 33, 4)); look = L2(Nc(-2, 5, -25), Nc(3, 5, -27)); fov = 50; focus = Nc(0, 6, -26); aper = 5; span = 52; break;
    case 'obPark': pos = L2(Nc(-26, 13, 32), Nc(-32, 15, 28)); look = L2(Nc(-31, 6, 0), Nc(-38, 9, -6)); fov = 50; focus = Nc(-33, 7, 0); aper = 6; span = 50; break;
    case 'obNeo': pos = L2(Nc(40, 13, 20), Nc(44, 13, 14)); look = L2(Nc(27, 5, -4), Nc(29, 5, -6)); fov = 48; focus = Nc(27, 5, -4); aper = 7; span = 48; break;
    case 'obVoid': pos = L2(Nc(4, 12, 46), Nc(-20, 40, 104)); look = L2(Nc(0, 4, 0), Nc(0, 0, -14)); fov = 54; focus = Nc(0, 3, 0); aper = 3; span = 84; break;
    case 'obFall': pos = L2(Nc(14, 12, 36), Nc(14, 13, 34)); look = Nc(11, 1, 10).lerp(Nc(12, -5, 10), up(t, T.fall + .3, T.fall + 1.6)); fov = 50; focus = Nc(10, 3, 12); aper = 6; span = 50; break;
    case 'obWin': trioCam('obby', 1); break;
    case 'dock': pos = L2(Nc(34, 18, 66), Nc(40, 16, 58)); look = L2(Nc(52, 8, -6), Nc(46, 6, 0)); fov = 54; focus = Nc(50, 4, 0); aper = 4; span = 80; shake = sk([T.dock], .4, .6); break;
    case 'cheer': pos = L2(Nc(18, 12, 48), Nc(20, 14, 54)); look = L2(Nc(20, 7, 4), Nc(26, 8, 0)); fov = 52; focus = Nc(20, 5, 9); aper = 5; span = 76; break;
    case 'party': pos = L2(Nc(-26, 14, 45), Nc(12, 14, 46)); look = L2(Nc(-18, 5, 0), Nc(12, 5, 0)); fov = 52; focus = L2(Nc(-18, 4, 6), Nc(12, 4, 6)); aper = 5; span = 64; break;
    case 'room': pos = L2(Nc(16, 15, 47), Nc(0, 12, 42)); look = L2(Nc(4, 5, -4), Nc(0, 6, -4)); fov = 56; focus = Nc(0, 2, 2); aper = 5; span = 60; break;
    case 'cold': pos = L2(Nc(13, 14, 36), Nc(15, 12.5, 28)); look = L2(Nc(12, 5, 5), Nc(16, 5, 4)); fov = 46; focus = Nc(15, 5, 5); aper = 7; break;
    case 'nobody': pos = L2(Nc(13, 14, 38), Nc(15, 14, 42)); look = L2(Nc(11, 5, 3), Nc(13, 5, 3)); fov = 50; focus = Nc(11, 5, 4); aper = 6; span = 60; break;
    case 'towA': pos = L2(Nc(4, 12, 48), Nc(8, 11, 45)); look = L2(Nc(6, 6, 0), Nc(14, 8, -6)); fov = 50; focus = Nc(10, 4, 6); aper = 6; span = 66; break;
    case 'towB': { const w = up(t, T.tower, T.tower + 4.2); pos = Nc(6, 10, 56).lerp(Nc(-14, 26, 118), w); look = Nc(24, 12, -10).lerp(Nc(22, 58, -14), w); fov = 54; focus = Nc(24, 12, 0).lerp(Nc(24, 50, -10), w); aper = 3; span = 100; shake = inn(t, T.tower, T.tower + 4.2) ? .22 : 0; break; }
    case 'towC': { const w = ss(u); pos = Nc(TX - 5, 10, TZ + 45).lerp(Nc(TX - 3, 108, TZ + 47), w); look = Nc(TX, 9, TZ).lerp(Nc(TX, 104, TZ), w); fov = 48; focus = look; aper = 7; span = 64; break; }
    case 'macA': pos = L2(Nc(-8, 11, 42), Nc(-10, 10, 36)); look = L2(Nc(-13, 8, 0), Nc(-13, 8.5, 0)); fov = 50; focus = Nc(-13, 7, 2); aper = 6; span = 60; shake = sk([T.machine], .4, .6); break;
    case 'macB': pos = L2(Nc(-11, 11, 40), Nc(-14, 15, 50)); look = L2(Nc(-13, 9, 0), Nc(-14, 14, -2)); fov = 52; focus = Nc(-14, 8, 0); aper = 5; span = 66; break;
    case 'keep': pos = L2(Nc(-13, 8, 30), Nc(-14, 8, 26)); look = Nc(-14, 7.6, 0); fov = 48; focus = Nc(-14, 6, 0); aper = 7; break;
    case 'fin': pos = L2(Nc(-10, 14, 48), Nc(-4, 24, 78)); look = L2(Nc(-11, 11, -2), Nc(2, 26, -8)); fov = 52; focus = Nc(-10, 8, 0); aper = 4; span = 84; break;
    case 'endcard': pos = Nc(-4, 24, 78).lerp(Nc(4, 50, 150), eio(u)); look = Nc(2, 26, -8).lerp(Nc(8, 46, -14), eio(u)); fov = 52; focus = Nc(0, 10, 0); aper = 3; span = 100; break;
  }
  if (shake > 0) { const fr = Math.floor(t * 24); pos.add(V(hash(fr) - .5, hash(fr + 99) - .5, 0).multiplyScalar(shake * .9)); }
  camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  const k = set.key, fc = focus || look;
  k.target.position.copy(fc); k.position.copy(fc).add(V(-60, 110, 50)); k.target.updateMatrixWorld();
  Object.assign(k.shadow.camera, { left: -span, right: span, top: span, bottom: -span }); k.shadow.camera.updateProjectionMatrix();
  post.dof.focus = camera.position.distanceTo(fc); post.dof.aper = aper; post.dof.maxCoc = 14;
}


// ============ 2D layer ============
const ov = document.getElementById('ov'), g = ov.getContext('2d');
let DURS = {};
try { const r = await fetch('voices/dur.json'); if (r.ok) DURS = await r.json(); } catch (e) { }
const voDur = v => DURS[v.id] ?? v.text.length * .065;
const proj = v => { camera.updateMatrixWorld(); const p = v.clone().project(camera); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H, p.z]; };
function brickIcon(x, y, s = 1, col = '#f2cd37') {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.roundRect(0, 8, 58, 26, 5); g.fill();
  g.beginPath(); g.roundRect(7, 0, 18, 10, 3); g.roundRect(33, 0, 18, 10, 3); g.fill(); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 28, 58, 6); g.restore();
}
function wrap(text, maxW) { const words = text.split(' '), lines = []; let cur = ''; for (const w of words) { const s = cur ? cur + ' ' + w : w; if (g.measureText(s).width > maxW && cur) { lines.push(cur); cur = w; } else cur = s; } lines.push(cur); return lines; }
function pill(text, yBottom) {
  g.font = '600 46px Fredoka'; const lines = wrap(text, 1300), tw = Math.max(...lines.map(l => g.measureText(l).width)), pw = tw + 150, ph = 30 + lines.length * 56, x = (W - pw) / 2, y = yBottom - ph;
  g.fillStyle = 'rgba(18,20,26,.62)'; g.beginPath(); g.roundRect(x, y, pw, ph, 40); g.fill();
  brickIcon(x + 30, y + ph / 2 - 17, 1, '#f2cd37');
  g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; lines.forEach((l, i) => g.fillText(l, x + 110, y + 15 + 28 + i * 56));
}
function stamp(t, t0, t1, text, col, w, y = 250) {
  if (!inn(t, t0, t1)) return;
  const u = seg(q(t), t0, t0 + .2), s = u < 1 ? 2.2 - 1.2 * u : 1, a = 1 - seg(t, t1 - .4, t1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, y); g.rotate(-.08); g.scale(s, s);
  g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.roundRect(-w / 2, -95, w, 190, 30); g.fill();
  g.lineWidth = 12; g.strokeStyle = col; g.stroke();
  g.fillStyle = col; g.font = '700 110px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 8); g.restore();
}
function burst(t, t0, x, y, text, fill = '#ffd23a', d = .9) {
  const u = seg(q(t), t0, t0 + d); if (u <= 0 || u >= 1) return;
  const s = u < .2 ? .4 + 3 * u : 1, a = 1 - seg(u, .75, 1);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(-.15 + hash(t0) * .3); g.scale(s, s);
  g.fillStyle = fill; g.strokeStyle = '#1b1b22'; g.lineWidth = 8; g.beginPath();
  for (let k = 0; k < 24; k++) { const r = k % 2 ? 86 : 150, an = k / 24 * PI * 2; g.lineTo(Math.cos(an) * r * 1.35, Math.sin(an) * r * .85); }
  g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#e4231b'; g.font = '700 74px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#fff'; g.strokeText(text, 0, 6); g.fillText(text, 0, 6); g.restore();
}
function star(x, y, r, fill) { g.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * .45 : r, a = -PI / 2 + k * PI / 5; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fillStyle = fill; g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke(); }
function fishIcon(x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, 40, 24, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-34, 0); g.lineTo(-62, -22); g.lineTo(-62, 22); g.closePath(); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(20, -6, 7, 0, 7); g.fill(); g.fillStyle = '#141414'; g.beginPath(); g.arc(22, -6, 3.5, 0, 7); g.fill(); g.restore(); }
function nameTag(t, t0, t1, text, wp, col) {
  if (!inn(t, t0, t1)) return;
  const [x, y] = proj(wp), u = seg(q(t), t0, t0 + .25), a = 1 - seg(t, t1 - .3, t1);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(eo(u), eo(u)); g.font = '700 46px Fredoka'; const w = g.measureText(text).width + 60;
  g.fillStyle = col; g.beginPath(); g.roundRect(-w / 2, -40, w, 80, 40); g.fill(); g.lineWidth = 5; g.strokeStyle = '#fff'; g.stroke();
  g.beginPath(); g.moveTo(-14, 38); g.lineTo(0, 62); g.lineTo(14, 38); g.fillStyle = col; g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 3); g.restore();
}
function bigWord(t, t0, d, text, col) {
  const u = seg(q(t), t0, t0 + d); if (u <= 0 || u >= 1) return;
  const s = u < .15 ? 2.2 - 8 * u : 1, a = 1 - seg(u, .75, 1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, H / 2 - 80); g.scale(s, s); g.font = '700 200px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 22; g.strokeStyle = '#1b1b22'; g.strokeText(text, 0, 0); g.fillStyle = col; g.fillText(text, 0, 0); g.restore();
}
function zzzAt(t, wp, k) {
  const [x, y, z] = proj(wp); if (z > 1 || x < 0 || x > W) return;
  g.save(); g.font = '700 40px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let j = 0; j < 3; j++) { const ph = ((t * .5 + j / 3 + k * .13) % 1); g.globalAlpha = Math.sin(ph * PI); g.lineWidth = 6; g.strokeStyle = '#1b1b22'; g.strokeText('z', x + ph * 40, y - ph * 80); g.fillStyle = '#fff'; g.fillText('z', x + ph * 40, y - ph * 80); }
  g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 23', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const headOf = (n, dy = 9.4) => ACT[n].f.root.position.clone().add(V(0, dy, 0));
const heart = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.6, y - r * .2, x - r * .8, y - r * 1.3, x, y - r * .4); g.bezierCurveTo(x + r * .8, y - r * 1.3, x + r * 1.6, y - r * .2, x, y + r); g.fill(); };
// a bright swirl wipe when we go through the portal
function wipe(t, c) { const u = seg(t, c - .35, c + .45); if (u <= 0 || u >= 1) return; const a = Math.sin(u * PI); g.save(); g.globalAlpha = Math.min(1, a * 1.5); const gr = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 1150); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, '#e0b0ff'); gr.addColorStop(1, '#6b2ad0'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.translate(W / 2, H / 2); g.rotate(t * 5); g.lineCap = 'round'; for (let k = 0; k < 6; k++) { g.strokeStyle = ['rgba(255,255,255,.7)', 'rgba(255,79,216,.6)', 'rgba(95,224,255,.6)'][k % 3]; g.lineWidth = 34; g.beginPath(); for (let q0 = .2; q0 < 5; q0 += .1) g.lineTo(Math.cos(q0 + k * 1.05) * q0 * 250, Math.sin(q0 + k * 1.05) * q0 * 250); g.stroke(); } g.restore(); }
// little drawn icons for the three challenges: how big, how cool, how strong
function icon(k, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = g.lineJoin = 'round';
  if (k === 0) { g.strokeStyle = '#1d9fe0'; g.lineWidth = 12; for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { g.beginPath(); g.moveTo(a * 12, b * 12); g.lineTo(a * 40, b * 40); g.moveTo(a * 40, b * 18); g.lineTo(a * 40, b * 40); g.lineTo(a * 18, b * 40); g.stroke(); } }
  if (k === 1) { g.fillStyle = '#1b1b22'; g.beginPath(); g.roundRect(-46, -18, 40, 34, 10); g.roundRect(6, -18, 40, 34, 10); g.fill(); g.fillRect(-14, -14, 28, 8); g.fillStyle = '#ff4ad8'; g.beginPath(); g.roundRect(-40, -12, 28, 14, 5); g.roundRect(12, -12, 28, 14, 5); g.fill(); star(0, -38, 15, '#ffd23a'); }
  if (k === 2) { g.fillStyle = '#e4231b'; g.beginPath(); g.moveTo(0, -46); g.lineTo(40, -32); g.quadraticCurveTo(40, 22, 0, 46); g.quadraticCurveTo(-40, 22, -40, -32); g.closePath(); g.fill(); g.lineWidth = 7; g.strokeStyle = '#f2cd37'; g.stroke(); star(0, 0, 20, '#ffd23a'); }
  g.restore();
}
const mark = (x, y, v, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); if (v) { g.strokeStyle = '#2fbf4a'; g.moveTo(-20, 2); g.lineTo(-6, 17); g.lineTo(22, -18); } else { g.strokeStyle = '#e4231b'; g.moveTo(-16, -16); g.lineTo(16, 16); g.moveTo(16, -16); g.lineTo(-16, 16); } g.stroke(); g.restore(); };
const RN = ['BIG', 'COOL', 'STRONG'], pop = (t, a, d = .25) => { const u = clamp((q(t) - a) / d, 0, 1); return u <= 0 ? 0 : u < 1 ? .4 + 1.0 * Math.sin(u * PI * .68) : 1; };
// the score card of the server world we are visiting
function scoreCard(t) {
  const pl = placeAt(t), r = RATE[pl]; if (!r) return; const s = START[pl], e = pl === 'pets' ? L.v16 - .3 : 1e9, big = { peace: 'peaceB', future: 'futB', city: 'cityB', xmas: 'xmasB', pets: 'petB', danger: 'danB', obby: 'obVoid' }[pl], t1 = SHOTS.find(x => x[2] === big)[0] + .15; if (t < t1 || t > e) return;
  const [score, ts, name, ...v] = r, w = 500, h = 560, u = eo(clamp((q(t) - t1) / .3, 0, 1)), full = score === '10';
  g.save(); g.translate(W - w - 70 + (1 - u) * 640, 120); g.fillStyle = 'rgba(18,20,26,.35)'; g.beginPath(); g.roundRect(10, 14, w, h, 36); g.fill(); g.fillStyle = '#fffaf0'; g.beginPath(); g.roundRect(0, 0, w, h, 36); g.fill(); g.lineWidth = 9; g.strokeStyle = full && t > ts ? '#2fbf4a' : '#f2a51a'; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1b1b22'; g.font = '700 50px Fredoka'; g.fillText(name, w / 2, 52, w - 50); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(36, 90, w - 72, 4);
  RN.forEach((n, i) => { const y = 142 + i * 84; icon(i, 80, y, .68); g.fillStyle = '#3a3e43'; g.textAlign = 'left'; g.font = '700 46px Fredoka'; g.fillText(n + '?', 138, y + 3); const k = pop(t, ROWS[pl][i]); if (v[i] !== null && t > ROWS[pl][i] && k) mark(w - 80, y, v[i], k * 1.1); });
  if (t > ts) { const k = q(t) < ts + .2 ? 2.2 - 6 * (q(t) - ts) : 1; g.translate(w / 2, 455); g.rotate(-.05); g.scale(k, k); g.fillStyle = full ? '#2fbf4a' : +score > 9 ? '#f2a51a' : '#e4231b'; g.beginPath(); g.roundRect(-190, -72, 380, 144, 40); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 108px Fredoka'; g.fillText(score + '/10', 0, 8, 350); }
  else { g.fillStyle = 'rgba(0,0,0,.18)'; g.textAlign = 'center'; g.font = '700 108px Fredoka'; g.fillText('?/10', w / 2, 462); }
  g.restore();
}
// the three rules, one big card each
function rules(t) {
  if (!inn(t, T.rules[0] - .1, T.leap - .1)) return; const Q = ['HOW BIG?', 'HOW COOL?', 'HOW STRONG?'], a = 1 - seg(t, T.leap - .4, T.leap - .1); g.save(); g.globalAlpha = a;
  Q.forEach((s, i) => { const k = pop(t, T.rules[i]); if (!k) return; g.save(); g.translate(W / 2 + (i - 1) * 460, 250); g.scale(k, k); g.rotate((i - 1) * .03); g.fillStyle = '#fffaf0'; g.beginPath(); g.roundRect(-205, -140, 410, 280, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = ['#1d9fe0', '#ff4ad8', '#e4231b'][i]; g.stroke(); icon(i, 0, -40, 1.45); g.fillStyle = '#1b1b22'; g.font = '700 56px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 88, 380); g.restore(); }); g.restore();
  stamp(t, T.rules[3], T.leap - .1, '10 / 10 ONLY!', '#2fbf4a', 900, 505);
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  flash(T.portal, .4, '220,180,255', .7); flash(T.on, .5, '160,240,255', .7);
  [['ricky', 'Mayor Ricky', 11.4, '#1d6fd6'], ['mayor', 'The Normal Mayor', 12.8, '#6b3fa0'], ['bot0', 'The Central Mayor', 11.4, '#1f8fb0']].forEach(([n, l, d, c], i) => nameTag(t, T.names[i], i === 1 ? T.names[2] - .1 : i ? L.v03 - .7 : T.names[1] - .1, l, headOf(n, d), c));
  nameTag(t, L.v14 + 2.9, L.v14 + 4.9, 'Chill Bro', headOf('chill', 9.6), '#8a5a33'); nameTag(t, L.v16 + 1.8, T.already, 'OUR pets!', headOf('chill', 9.6), '#e4231b');
  scoreCard(t); rules(t);
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(v.text, H - 70); }
  if (t >= T.title[0] && t < T.title[1]) {
    const u = seg(q(t), T.title[0], T.title[0] + .25), s = u < 1 ? .6 + .5 * Math.sin(u * PI * .75) : 1, a = 1 - seg(t, T.title[1] - .3, T.title[1]);
    g.save(); g.globalAlpha = a; g.translate(W / 2, 240); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(18,20,26,.55)'; g.beginPath(); g.roundRect(-760, -175, 1520, 330, 40); g.fill();
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 26; g.shadowOffsetY = 6; titleBlock(0, 1);
    g.shadowBlur = 0; g.shadowOffsetY = 0; g.font = '600 36px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, 116); g.restore();
  }
  const ch = CHAPTERS.find(c => t >= c[0] && t < c[0] + 3.2);
  if (ch) {
    const u = seg(q(t), ch[0], ch[0] + .25), a = 1 - seg(t, ch[0] + 2.8, ch[0] + 3.2), dx = (1 - eo(u)) * -500;
    g.save(); g.globalAlpha = a; g.translate(70 + dx, 70);
    g.font = '700 30px Fredoka'; const w1 = g.measureText(ch[1]).width; g.font = '600 44px Fredoka'; const w2 = g.measureText(ch[2]).width;
    g.fillStyle = 'rgba(18,20,26,.66)'; g.beginPath(); g.roundRect(0, 0, Math.max(w1, w2) + 120, 124, 26); g.fill(); brickIcon(26, 26, .8, '#ffae2a');
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f2cd37'; g.font = '700 30px Fredoka'; g.fillText(ch[1], 90, 40);
    g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(ch[2], 90, 88); g.restore();
  }
  burst(t, T.names[1] + 1.4, 420, 300, 'NORMAL', '#d8d8d8', 1.3); burst(t, T.names[1] + 2.6, 1480, 330, 'VERY NORMAL', '#d8d8d8', 1.4);
  burst(t, T.squeeze + .1, 1480, 300, 'SQUISH!', '#ff9a7a', 1); burst(t, T.squeeze + 1.4, 420, 280, 'OOF!', '#ffd23a', .9); stamp(t, L.v03 + 3.6, L.v04 - 1.05, 'SO SQUEEZY!', '#e4731b', 860, 190); burst(t, T.sign, 1560, 330, 'THUNK!', '#ffd23a', .8); stamp(t, L.v04 + 8.6, L.v05 - .75, 'PHEW! SO LONG!', '#6b3fa0', 960, 880 - 260); burst(t, T.portal + .1, 560, 280, 'WHOOSH!', '#e0b0ff', 1.1);
  burst(t, L.v08 + .8, 420, 260, 'HMM...', '#d8f0c0', 1.2); burst(t, L.v09 + 3.9, 430, 260, 'PEW PEW!', '#ff9ae8', 1); burst(t, L.v09 + 5.4, 380, 300, 'CROWDED!', '#d8e8ff', 1.2); burst(t, L.v10 + 1.0, 430, 260, 'ARGH!', '#ffd23a', 1.2); burst(t, L.v11 + 2, 400, 300, 'HONK!', '#ffd23a', .8); burst(t, L.v11 + 5.6, 420, 280, 'NO WALLS?', '#d8d8d8', 1.4);
  burst(t, T.gifts, 420, 280, 'FOR YOU!', '#a8f0a8', 1.3); burst(t, L.v13 + 1, 400, 280, 'AWW...', '#d8e8ff', 1.3); burst(t, L.v15 + 2.4, 420, 300, 'CANNONS!', '#ffc8dc', 1.4); burst(t, L.v16 + .1, 960, 230, 'WAIT!', '#ffd23a', 1.2); stamp(t, T.already, L.v17 - 1.1, 'ALREADY CONNECTED!', '#e4231b', 1240, 190); burst(t, L.v17 + 1.6, 420, 300, 'DANGER!', '#ff9a5a', 1); burst(t, L.v17 + 4.9, 420, 270, 'ARGH!', '#ffd23a', 1.3);
  burst(t, L.v18 + 2.2, 420, 300, 'MAZE!', '#7ff0ff', 1.2); burst(t, L.v18 + 4.0, 1480, 300, 'PARKOUR!', '#7dff7a', 1); burst(t, L.v18 + 5.1, 420, 300, 'NEO!', '#e0b0ff', 1.2); burst(t, T.fall + .5, 900, 690, 'AAAAH!', '#ffd23a', .9); burst(t, T.fall + 1.4, 960, 640, 'GAME OVER!', '#ff9a9a', 1.3); stamp(t, L.v20 + .9, L.v21 - .75, 'WINNER!', '#2fbf4a', 660, 800);
  burst(t, T.dock, 620, 300, 'CLICK!', '#7ff0ff', .9); stamp(t, T.cheer + .4, L.v22 - .75, 'CONNECTED!', '#2fbf4a', 860, 180); burst(t, L.v22 + .8, 1500, 260, 'AHHH!', '#ffc890', 1.1); burst(t, L.v22 + 5.0, 1500, 260, 'SPLASH!', '#7ff0ff', 1.2); burst(t, T.jump + .9, 1420, 270, 'SPLASH!', '#a8e8ff', 1); burst(t, L.v23 + 4.2, 430, 260, 'NO WAY!', '#ffd23a', 1.4); burst(t, L.v23 + 6.2, 1490, 270, 'BRRR!', '#d8f0ff', 1.3);
  burst(t, T.tower + .1, 420, 300, 'BOOM!', '#ffae2a', .8); burst(t, T.tower + 1.5, 520, 420, 'BOOM!', '#ffd23a', .8); burst(t, T.tower + 2.9, 440, 300, 'BOOM!', '#ff9a7a', .8); stamp(t, T.tower + 4.1, T.inside - .05, 'GIANT, GIANT, GIANT!', '#e4231b', 1300, 860); burst(t, T.machine, 1480, 300, 'KA-CHUNK!', '#d8e8ff', 1); burst(t, T.on, 480, 300, 'ZAP!', '#7ff0ff', 1);
  stamp(t, T.fin + .3, T.end - .1, 'WHERE NEXT?', '#6b3fa0', 900, 200);
  WORLDS.forEach(k => wipe(t, START[k])); [L.v21 - .7, L.v22 - .7, L.v22 + 3.0, L.v23 - .7, L.v24 - .7].forEach(x => wipe(t, x));
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 24!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b) => { for (let x = a; x < b; x += .26) A('step', x, { v: .6 }); };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); [...WORLDS.map(k => START[k]), L.v21 - .7, L.v22 - .7, L.v22 + 3, L.v23 - .7, L.v24 - .7].forEach(x => { A('suck', x - .5, { d: .6, v: .4 }); A('magic', x, { v: .55 }); A('whoosh', x + .05, { v: .5 }); }); WORLDS.forEach(k => W0(START[k] + .3, START[k] + 2));
  WORLDS.forEach(k => { const r = RATE[k]; ROWS[k].forEach((x, i) => { if (x && r[3 + i] !== null) A(r[3 + i] ? 'ding' : 'sad', x, { v: r[3 + i] ? .7 : .25 }); }); A('stamp', r[1]); if (r[0] === '10') { A('cheer', r[1] + .1, { d: 2.4, v: .7 }); A('horn', r[1] + .1, { v: .6 }); A('firework', r[1] + .7, { v: .4 }); } else A(r[0][0] === '9' ? 'groan' : 'sad', r[1] + .4, { v: .45 }); });
  T.names.forEach(x => { A('ding', x, { v: .6 }); A('boing', x + .1, { v: .4 }); }); A('sting', L.v03 - .3, { v: .6 }); A('rumble', L.v03, { d: 2.2, v: .8 }); A('thud', T.squeeze); A('boing', T.squeeze + .2); A('bonk', T.squeeze + 1.4, { v: .5 }); A('march', T.squeeze + .5, { d: 2.8, v: .4 }); A('stamp', L.v03 + 3.6, { v: .6 });
  A('fall', T.sign - .7, { v: .4 }); A('thud', T.sign); A('clack', T.sign + .1); A('cheer', T.sign + .8, { d: 3, v: .4 }); A('stamp', L.v04 + 8.6, { v: .6 }); A('power', T.portal - .5, { d: .8, v: .6 }); A('magic', T.portal); A('boom', T.portal, { v: .4 }); A('shimmer', T.portal + .2); T.rules.forEach((x, i) => A(i < 3 ? 'pop' : 'stamp', x)); T.rules.slice(0, 3).forEach(x => A('ding', x + .05, { v: .6 })); [0, .22, .44].forEach(x => A('boing', T.leap + x, { v: .7 })); A('cheer', T.leap, { d: 1.4, v: .4 });
  A('crackle', L.v07, { d: 9, v: .4 }); A('crickets', L.v07, { d: 5, v: .4 }); A('ship', L.v09, { d: 3, v: .5 }); [0, .22, .44].forEach(x => A('zip', L.v09 + 3.9 + x, { d: .25, v: .5 })); A('motor', L.v11 - .2, { d: 6, v: .5 }); A('horn', L.v11 + 2, { v: .3 }); for (let k = 0; k < 8; k++) A('ding', L.v12 - .2 + k * .5, { v: .3 }); [0, .3, .6].forEach(x => { A('pop', T.gifts + x); A('shimmer', T.gifts + x, { v: .4 }); });
  A('meow', L.v14 + 3, { v: .8 }); A('cheer', L.v14 + .6, { d: 2.5, v: .35 }); for (let k = 0; k < 6; k++) A('boing', L.v14 + k * .7, { v: .25 }); A('clunk', L.v15 + 2.2); A('clunk', L.v15 + 2.7); A('sting', L.v16 + .05, { v: .7 }); A('meow', L.v16 + 2, { v: .6 }); A('stamp', T.already); A('groan', T.already + .5, { v: .4 }); W0(T.already + 2, L.v17 - .8);
  A('rumble', L.v17 - .3, { d: 6, v: .7 }); A('propeller', L.v17, { d: 4.5, v: .4 }); A('clang', L.v17 + 1.6, { v: .4 }); for (let k = 0; k < 8; k++) A('boing', L.v18 + k * .85, { v: .3 }); A('wind', L.v19, { d: 5, v: .7 }); A('boing', T.fall); A('fall', T.fall + .3); A('sad', T.fall + 1.5, { v: .5 }); A('stamp', L.v20 + .9);
  A('ship', L.v21, { d: 2, v: .5 }); A('thud', T.dock); A('clack', T.dock + .05); for (let i = 0; i < 7; i++) A('pop', T.dock + i * .17 + .1, { v: .7 }); W0(T.dock + 1.7, T.cheer + 1); A('cheer', T.dock + 1.9, { d: 4, v: .8 }); A('stamp', T.cheer + .4); [.5, 1.5, 2.6].forEach(x => A('firework', T.cheer + x, { v: .5 }));
  A('bubble', L.v22 - .4, { d: 7.6, v: .8 }); A('cheer', L.v22, { d: 2.6, v: .4 }); A('splash', L.v22 + 5); A('splash', L.v22 + 3.7, { v: .6 }); A('splash', L.v22 + 6.3, { v: .6 }); A('whoosh', T.jump); A('boing', T.jump); A('splash', T.jump + .9); A('glass', T.jump + 1.1, { v: .5 }); A('meow', T.jump + 1.8, { v: .7 }); A('rattle', L.v23 + 6.2, { v: .7 }); A('bubble', L.v23, { d: 8, v: .4 }); A('groan', L.v23 + 4.2, { v: .3 });
  for (let k = 0; k < 6; k++) A('clack', L.v24 + .4 + k * .45, { v: .6 }); for (let i = 0; i < 11; i++) { A('thud', T.tower + i * .4, { v: .8 }); A('clack', T.tower + i * .4 + .04, { v: .6 }); } A('rumble', T.tower, { d: 4.6, v: .5 }); A('stamp', T.tower + 4.1); A('cheer', T.tower + 4.2, { d: 1.6, v: .6 }); A('shimmer', T.inside, { v: .8 }); [.6, 1.4, 2.2, 3, 3.8].forEach((x, i) => A(['bubble', 'ding', 'motor', 'boing', 'horn'][i], T.inside + x, { d: .9, v: .35 }));
  A('fall', T.machine - .7, { v: .4 }); A('thud', T.machine); A('clunk', T.machine + .1); A('click', T.on - .15); A('power', T.on - .1, { d: 1.2, v: .8 }); A('magic', T.on); for (let i = 0; i < 7; i++) A('pop', T.on + .4 + i * .15, { v: .5 }); A('shimmer', T.on + .6); A('stamp', T.fin + .3); A('cheer', T.fin + .2, { d: 5, v: .7 }); [.6, 1.8, 3.2, 5, 7.4].forEach(x => A('firework', T.fin + x, { v: .5 }));
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
