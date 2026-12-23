// The Great Server Tour — season 21 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeDragon } from './figs4.js';
import { makeIsland, makePortal, makeHacker } from './figs7.js';
import { makeMoo, makeSnake } from './figs9.js';
import { makeConfettiAt } from './figs11.js';
import { makeBot, makeTree } from './figs12.js';
import { makeNightSky } from './figs13.js';
import { makeMayor, makeSash, makeTopHat, makeBalcony, makeFlag, MINER } from './figs14m.js';
import { VILLAGER, DRAGON, WATER, FUSION, addNose, addHorns, makeTower } from './figs16c.js';
import { makePal } from './figs18.js';
import { makePlush, CHILL, WOLFY, makeMoon } from './figs19.js';
import { makeHandHammer, makeMiniServer } from './figs20.js';
import { makeMine, makePetLand, makeCoolLand, makeNormalLand, NORMAL, COOL, makeVisor, makeScarf, makePick, makeCampfire, makeGift, makePrizes, makeHoverCar, makeSnow, makeSky } from './figs21.js';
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
// Every server is its own set at the same spot; only the one we are visiting is visible.
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const SETS = {}; for (const k of ['home', 'mine', 'pets', 'cool', 'normal']) { SETS[k] = new THREE.Group(); scene.add(SETS[k]); }
const put = (k, m, x, z, y = 0) => { const o = m.root || m; o.position.copy(N(x, z, y)); SETS[k].add(o); return m; };
const nsky = makeNightSky(318); nsky.position.copy(N(0, 0)); scene.add(nsky);
const SKY = { day: makeSky(316, [[0, '#2f86e0'], [.45, '#8fd0ff'], [.55, '#e8f6ff'], [1, '#6a9ad0']], 26), mine: makeSky(316, [[0, '#3a4a78'], [.35, '#e09a5a'], [.52, '#ffd9a0'], [1, '#5a4636']], 12), pets: makeSky(316, [[0, '#7fc0ff'], [.35, '#c8e4ff'], [.52, '#ffd6ea'], [1, '#c8a8e8']], 28), cool: makeSky(316, [[0, '#0a0a26'], [.3, '#2a1a5e'], [.47, '#b03aa8'], [.54, '#ff8a8a'], [1, '#160f30']], 0, 420) };
SKY.normal = SKY.day; Object.values(SKY).forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const isl = makeIsland(104, 76, '#4f8a3a', '#3a3e43', COL.yellow); put('home', sh(isl), 0, -6);
const snowTop = makeIsland(100, 74, '#eef4fa', '#dfe8f0', null); put('home', sh(snowTop), 0, -6, .12);
put('home', makeBalcony(), 2, -30);
const flags = [[-20, -38, '#f2cd37'], [22, -38, '#1d6fd6'], [44, -30, '#2fbf4a'], [48, 20, '#e4231b']].map(([x, z, c]) => put('home', makeFlag(c), x, z));
[[-48, -34, 9], [-46, 26, 7], [36, -36, 10], [46, -18, 8], [-14, -36, 8], [47, 6, 7]].forEach(([x, z, h], i) => { const t = makeTree(h, i % 2 ? '#2f9e44' : '#2fbf4a'); put('home', t, x, z); t.scale.setScalar(1.3); });
const TX = -32, TZ = -22, tower = makeTower(); put('home', tower, TX, TZ);
const moon = makeMoon(12); put('home', moon, 105, -170, 92);
const MINI = [[-104, -84, 24, '#a08a6c', '#7a7f86', '#6b4a2a'], [-50, -118, 44, '#8fd48a', '#ffd0dc', '#ff7a98'], [58, -122, 40, '#262c3e', '#2a3148', '#2ad4ff'], [104, -86, 26, '#6aa84f', '#efe6d2', '#a0522d']]
  .map(([x, z, y, a, b, c], i) => { const g = makeMiniServer(a, b, c); g.userData = { x, z, y, i }; g.rotation.y = i * .5 - .7; g.scale.setScalar(1.25); SETS.home.add(g); return g; });
const mine = makeMine(), petLand = makePetLand(), coolLand = makeCoolLand(), normLand = makeNormalLand();
put('mine', mine, 0, -6); put('pets', petLand, 0, -6); put('cool', coolLand, 0, -6); put('normal', normLand, 0, -6);
const fire = makeCampfire(); put('home', fire, 0, 2);
const gifts = [...Array(8)].map((_, i) => put('home', makeGift(...[['#1d6fd6', '#f4f4f1'], ['#2fbf4a', '#f2cd37'], ['#a83fd0', '#ff9ab0'], ['#ff7a1a', '#f4f4f1']][i % 4], .8), 0, 0));
const PZ = [24.5, 1], prizes = makePrizes(); prizes.forEach(p => SETS.home.add(p.m));
const cars = [makeHoverCar('#ff4ad8'), makeHoverCar('#f2cd37'), makeHoverCar('#2a6cff')]; cars.forEach(c => SETS.cool.add(c));
const portal = makePortal(5.2); portal.light.intensity = 70; scene.add(portal.root); const PH = 5.9;
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);
const snow = makeSnow(scene, 300);

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type, place, o = {}) => ACT[name] = { f: add(f), k: kn++, type, place, ...o };
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); const h = makeTopHat(); h.position.y = 2; f.head.add(h); f.body.add(makeSash()); reg('ricky', f, 'fig'); }
reg('moo', makeMoo(.24), 'moo'); reg('snaky', makeSnake(), 'snake');
const ham = makeHandHammer(.32); ACT.ricky.f.arms[1].hand.add(ham);
// glasses and scarves the travellers put on
const visor = { ricky: makeVisor('#ffd23a'), moo: makeVisor('#ff4ad8', 2.1, 1.82), snaky: makeVisor('#5aff9a', 2.3, 1.3) }, scarf = {};
visor.ricky.position.y = 1.08; ACT.ricky.f.head.add(visor.ricky); visor.moo.scale.setScalar(4); visor.moo.position.y = 1.7; ACT.moo.f.head.add(visor.moo); visor.snaky.position.y = .58; ACT.snaky.f.head.add(visor.snaky);
const wear = (n, col) => { const a = ACT[n]; let s; if (a.type === 'moo') { s = makeScarf(col, 1.12, .95); s.scale.setScalar(6); s.position.set(0, 15, 1.4); a.f.head.parent.add(s); } else if (a.type === 'snake') { s = makeScarf(col, 1.0, 1.0); s.position.set(0, .25, 0); a.f.root.children[1].add(s); } else if (a.type === 'plush') { s = makeScarf(col, 1.6, 1.4); s.position.set(0, 4.7, .3); a.f.body.add(s); } else { s = makeScarf(col); s.position.set(0, 5.15, 0); a.f.body.add(s); } scarf[n] = s; s.userData.s = s.scale.x; };
// home
const HOME = ['mayor', 'bot0', 'steve', 'toast', 'villager', 'dragon', 'water', 'fusion'];
reg('mayor', makeMayor(), 'fig', 'home'); { const f = makeBot(); const h = makeTopHat(); h.position.y = 2; f.head.add(h); f.body.add(makeSash()); reg('bot0', f, 'fig', 'home'); }
reg('steve', makeFig(CAST.steve), 'fig', 'home'); reg('toast', makeDragon(), 'plush', 'home'); { const f = makeFig(VILLAGER); addNose(f); reg('villager', f, 'fig', 'home'); } { const f = makeFig(DRAGON); addHorns(f); reg('dragon', f, 'fig', 'home'); } reg('water', makeFig(WATER), 'fig', 'home'); reg('fusion', makeFig(FUSION), 'fig', 'home');
['ricky', 'moo', 'snaky', ...HOME].forEach((n, i) => wear(n, ['#e4231b', '#1d6fd6', '#f2cd37', '#2fbf4a', '#ff7a1a', '#a83fd0', '#e4231b', '#3ac4e8', '#ff4f8b', '#f2cd37', '#2fbf4a'][i]));
// miners: a grid of spots, and a tight crowd ring
const NM = 26, MSP = []; for (let i = 0; i < NM; i++) MSP.push(i < 8 ? [-38 + i * 9.6 + (i > 3 ? 6 : 0), -17 + (i % 2) * 3] : i < 17 ? [-40 + (i - 8) * 9.4 + (i > 12 ? 5 : 0), -6 + ((i * 5) % 3) * 2.4] : [-36 + (i - 17) * 9.2, i % 2 ? 4 : 19]);
for (let i = 0; i < NM; i++) { const c = [['#6b4a2a', '#f2cd37'], ['#1d6fd6', '#e4731b'], ['#c91a09', '#f4f4f1'], ['#2f9e44', '#f2cd37'], ['#55595c', '#e4231b']][i % 5]; const f = makeFig({ ...MINER, skin: ['#d9b08c', '#eac09b', '#8d5a3a', '#c68c5c'][i % 4], shirt: c[0], shirt2: c[0], sleeves: c[0], beanie: c[1], beard: i % 6 === 2 ? '#8a5a33' : i % 6 === 5 ? '#d8d2c4' : undefined }); f.arms[1].hand.add(makePick()); f.head.add((() => { const l = new THREE.Mesh(new THREE.CylinderGeometry(.36, .36, .2, 14), glow('#fff3b0', 1.6)); l.rotation.x = PI / 2; l.position.set(0, 2.1, 1.12); return l; })()); reg('m' + i, f, 'fig', 'mine', { i }); }
// pets
reg('chill', makePlush(CHILL), 'plush', 'pets'); reg('wolfy', makePlush(WOLFY), 'plush', 'pets');
const PETS = [['kitty', '#f2a53a', { stripes: '#c9701a', collar: '#1d6fd6' }, -14, 0], ['bunny', '#f4f4f1', {}, 22, 11], ['puppy', '#c98a4a', { collar: '#e4231b' }, -22, 14], ['piggy', '#ffb0c4', { col2: '#ffd0dc' }, 16, -6], ['kitty', '#55595f', { collar: '#ff9ab0' }, 30, 3], ['bunny', '#c9a06a', {}, -30, 4], ['puppy', '#f4f4f1', { ear: '#2a2d31', collar: '#2fbf4a' }, 2, -10], ['kitty', '#f4f4f1', { collar: '#f2cd37' }, -6, -14], ['kitty', '#9aa3a8', { robot: 1, eye: '#3af0ff' }, 36, 12], ['puppy', '#6b4a2a', { ear: '#3a2a1a' }, 26, -12], ['bunny', '#ff9ad0', {}, -34, 15], ['piggy', '#d89a7a', { col2: '#eac0a8' }, -24, -6]];
PETS.forEach(([kind, col, o], i) => reg('p' + i, makePal({ kind, col, ...o, S: 1.05 }), 'pet', 'pets', { i }));
// cool people (everybody wears glasses), robots, and the one who does not
const NC = 13; for (let i = 0; i < NC; i++) { const f = makeFig(COOL[i % 5]); const v = makeVisor(['#ff4ad8', '#2ad4ff', '#5aff9a', '#ffd23a'][i % 4]); v.position.y = 1.08; f.head.add(v); reg('c' + i, f, 'fig', 'cool', { i }); }
reg('botA', makeBot(), 'fig', 'cool'); reg('botB', makeBot(), 'fig', 'cool'); for (const n of ['botA', 'botB']) { const v = makeVisor('#2ad4ff'); v.position.y = 1.08; ACT[n].f.head.add(v); }
reg('villain', makeHacker(), 'fig', 'cool');
// normal people
const NN = 9; for (let i = 0; i < NN; i++) reg('n' + i, makeFig(NORMAL[i % 4]), 'fig', 'normal', { i });
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene, 110);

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
// where the portal stands, and when: [from, to, x, z]
const PORT = [[T.portal, 15.6, 14, -4], [15.6, 31.2, -28, 0], [31.2, 34.0, -20, -8], [42.6, 44, -20, -8], [44, 47.5, -30, -6], [72, 75.6, 30, -12], [96.6, 109.8, -38, 7], [109.8, 112.6, 30, -12]];
const RP = [[0, -4, 10], [12.7, -4, 10], [14.6, 14, -4], [15.6, 14, -4], [15.61, -28, 0], [16.2, -28, 0], [18.2, -7, 10], [28.7, -7, 10], [31.2, -28, 0], [31.21, -20, -8], [31.7, -20, -8], [33.6, -6, 9], [36.9, -6, 9], [38.3, 5.5, 10.4], [44, 5.5, 10.4], [44.01, -30, -6], [44.4, -30, -6], [46.4, -8, 9], [61.5, -8, 9], [62.9, 14.6, -2.4], [67.8, 14.6, -2.4], [67.81, 0, 10], [72, 0, 10], [72.01, 30, -12], [72.4, 30, -12], [74.8, 12, 10], [84.6, 12, 10], [84.61, 18.4, 9.5], [96.6, 18.4, 9.5], [96.61, -38, 7], [97.0, -38, 7], [99.4, -9, 12], [107.4, -9, 12], [109.4, -38, 7], [109.8, -38, 7], [109.81, 30, -12], [110.1, 30, -12], [112.4, 12, 12]];
const OFFS = { moo: [-5.6, 1.6, .25], snaky: [5.2, 2.2, .45] };
const INP = [[14.4, 15.8], [31.0, 31.4], [43.9, 44.25], [71.9, 72.3], [96.5, 96.9], [109.2, 110.0]];   // inside the portal
const ANG = i => (196 - i * 30.3) * PI / 180, FP = i => [Math.cos(ANG(i)) * 12.5, 2 - Math.sin(ANG(i)) * 9.5];
const VIL = [25.4, -14.2], VJ = [19.8, -4.6];

function traveller(n, t, p, k) {
  const o = OFFS[n] || [0, 0, 0], w = path(RP, t), w2 = path(RP, t - o[2]), cut = Math.hypot(w.x - w2.x, w.z - w2.z) > 14, a = cut ? w : w2; let ox = o[0], oz = o[1];
  if (inn(t, 61.5, 67.8) && n !== 'ricky') { p.x = -8 + o[0] + up(t, 61.8, 63.4) * 4; p.z = 9 + o[1]; p.ry = 1.1; if (n === 'snaky') p.rise = .9; return p; }
  const near = PORT.some(q => t >= q[0] && t < q[1] + .1 && Math.hypot(a.x - q[2], a.z - q[3]) < 9) ? .15 : 1; ox *= near; oz *= near;
  if (inn(t, 84.6, 96.6)) { ox = n === 'moo' ? -6.4 : n === 'snaky' ? 13 : 0; oz = n === 'ricky' ? 0 : 1; } if (inn(t, 36.9, 44)) { ox = n === 'moo' ? -6.6 : n === 'snaky' ? -11 : 0; oz = n === 'snaky' ? 4 : n === 'moo' ? .5 : 0; }
  p.x = a.x + ox; p.z = a.z + oz; p.ry = n === 'moo' ? .15 : n === 'snaky' ? -.2 : 0;
  for (const [s, e] of INP) if (t > s && t < e) return OFF; for (const [s, e] of INP) { p.scale = Math.min(p.scale ?? 1, t <= s ? clamp((s - t) / .35, .05, 1) : clamp((t - e) / .35, .05, 1)); }
  if (inn(t, 28.7, 31.2)) { const u = clamp(seg(t, 28.7 + o[2], 30.6 + o[2]), 0, 1), v = arc(V(-7 + o[0], 0, 10 + o[1]), V(-28, 2.6, 0), u, 13); p.x = v.x; p.y = v.y; p.z = v.z; p.ry = -2; p.scale = u > .9 ? Math.max(.02, (1 - u) * 10) : 1; p.vis = u < 1; p.armL = p.armR = [-2.5, .5]; p.legs = [.5, -.5]; p.phase = t * 9; return p; }
  if (a.mv) { p.ry = a.dir; p.phase = t * 13; if (n === 'moo') { p.y = Math.abs(Math.sin(t * 9)) * 1.1; p.roll = Math.sin(t * 9) * .1; } else if (n === 'ricky') walkA(p, t, k); return p; }
  return null;
}
const TRAV = ['ricky', 'moo', 'snaky'];
function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, pl = placeAt(t), here = { day: 'home', night: 'home' }[pl] || pl, i = A.i;
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0 };
  if (TRAV.includes(n)) {
    const r = traveller(n, t, p, k); if (r) return r; const R = n === 'ricky';
    p.look = Math.sin(t * .9 + k) * .35;
    if (t < 15.6) { if (R) { if (inn(t, 1, 4.6)) p.armR = [-2.7 + Math.sin(t * 9) * .3, .35]; if (inn(t, 8.8, 10.6)) { p.armR = [-2.5, .5]; p.look = .35; p.nod = -.25; } if (inn(t, T.portal - .5, 12.5)) { p.armR = [-1.6, .7]; p.ry = .9; } } else if (inn(t, 1, 5)) glad(p, n, t, k); return p; }
    if (pl === 'mine') { const c = up(t, 22.0, 23.6); if (R) { p.look = Math.sin(t * 2.4) * .8; p.armL = p.armR = [-.15 - c * .5, .15 - c * .1]; if (inn(t, 24.4, 26.4)) p.armL = p.armR = [-1.0, .75]; if (t > 26.6) { p.armL = [-1.5, .6]; p.ry = -1.0; p.look = Math.sin(t * 3) * .4; } } p.x += Math.sin(t * 8 + k) * .22 * c; p.roll = Math.sin(t * 7 + k) * .05 * c; return p; }
    if (pl === 'pets') { if (t < 36.9) { if (R) p.armR = [-2.6 + Math.sin(t * 9) * .3, .3]; else glad(p, n, t, k); return p; } if (R) { p.ry = PI / 2; const s = Math.sin((t - T.pet) * 5.2); if (t > T.pet - .5) { p.armL = [-2.3 + s * .28, -.12]; p.armR = [-.5, .1]; p.nod = -.12; p.look = .25; p.lean = .1; } } else { p.ry = .7; p.wag = t; p.rise = .9; p.look = 0; } return p; }
    if (pl === 'cool') {
      if (t > T.cheer1 - .2) { if (R) { p.armR = [-2.8 + Math.sin(t * 6) * .15, .3]; p.armL = [-.4, .6]; } else glad(p, n, t, k); return p; }
      if (R) { if (inn(t, T.glasses - .6, T.glasses + 2)) { const u = up(t, T.glasses - .6, T.glasses) * (1 - up(t, T.glasses + .9, T.glasses + 1.3)); p.armL = p.armR = [-2.0 * u, -.1]; if (t > T.glasses + 1.3) { p.armR = [-2.5, .5]; p.tilt = .1; } p.look = 0; } if (inn(t, T.spot, 61.5)) { p.ry = 1.05; p.look = .2; p.armR = [-1.55, .1]; }
        if (inn(t, 62.9, 67.8)) { p.ry = faceTo(p.x, p.z, ...VJ); const h = up(t, T.raise, T.raise + .5), s = up(t, T.bonk - .16, T.bonk); p.armR = [lerp(-.6, -2.9, h) + s * 1.65, .05]; p.lean = -.12 * h + .4 * s * (1 - up(t, T.gone, T.gone + .5)); p.look = 0; if (t > T.gone + .8) { p.armR = [-2.9, .2]; p.armL = [-2.6, .4]; p.lean = 0; p.ry = .5; } } }
      else if (t > T.spot) { p.ry = 1.0; p.rise = 1.0; p.y = pulse(t, T.spot, .5) * 1.4; }
      return p;
    }
    if (pl === 'normal') { if (t < 105) { p.look = Math.sin(t * 1.4 + k) * .6; if (R && inn(t, 101, 104.6)) { p.armL = p.armR = [-.5, .55]; p.tilt = Math.sin(t * 2) * .06; } } if (t > T.wave) { if (R) p.armR = [-2.7 + Math.sin(t * 10) * .3, .35]; else glad(p, n, t, k); } return p; }
    // the mayor's server at night
    if (t < 84.6) { if (t < T.fire - .3) { p.x += Math.sin(t * 40 + k) * .05; if (R) p.armL = p.armR = [-1.2, -.25]; } else if (R) { const u = up(t, T.fire - .5, T.fire) * (1 - up(t, 81.0, 81.4)); p.ry = lerp(0, -2.0, u) - .5; p.armL = p.armR = [-.15 - 2.3 * u, .2]; if (t > T.scarf - .3) { p.ry = -.6; p.armR = [-1.5 + Math.sin(t * 9) * .5, .5]; p.armL = [-1.5 - Math.sin(t * 9) * .5, .5]; } } else p.ry = n === 'moo' ? -.5 : -.7; return p; }
    if (t < 96.6) { if (t > T.mine + .6) { if (R) { if (t < 90) cheerA(p, t, k); else { p.armL = p.armR = t > T.kind ? [-2.75 + Math.sin(t * 7) * .12, .35] : [-.6, .45]; p.look = Math.sin(t * 1.3) * .3; } } else glad(p, n, t, k); } else if (R) p.look = -.3; return p; }
    if (t > T.back[0]) { if (R) p.armR = [-2.7 + Math.sin(t * 8) * .25, .35]; if (t > T.fin) glad(p, n, t, k); return p; }
    return p;
  }
  if (A.place !== here) return OFF;
  if (pl === 'day') { const h = HOME.indexOf(n), D = [[-15, 3], [24, 9], [-14.5, 14], [-21, 9], [-26, 3], [29, 4], [33, 10], [-11, -2]][h]; p.x = D[0]; p.z = D[1]; p.ry = -D[0] * .012; if (inn(t, 1, 5) || t > 12.2) { if (ty === 'plush') glad(p, n, t, k); else p.armR = [-2.7 + Math.sin(t * 8 + k) * .3, .35]; } if (t > 12.2) p.ry = faceTo(D[0], D[1], 14, -4) * .6; return p; }
  if (pl === 'mine') {
    const S = MSP[i], c = up(t, 21.2 + (i % 7) * .16, 23.4 + (i % 5) * .15), an = i * 2.39996 + .4, r = 5.6 + Math.sqrt(i) * 2.35, G = [-7 + Math.cos(an) * r * 1.35 + (Math.cos(an) < 0 ? -4 : 3), 11 + Math.sin(an) * r * .95]; if (G[1] > 27) G[1] = 27; const back = i < 8 && i % 2 === 0 ? 0 : 1, cc = c * back;
    p.x = lerp(S[0], G[0], cc); p.z = lerp(S[1], G[1], cc); if (cc > .02 && cc < .98) { p.ry = faceTo(S[0], S[1], ...G); walkA(p, t, k); p.armR = [-1.2, .1]; return p; }
    if (cc < .5) { const s = Math.sin(t * 6.5 + k * 1.7); p.ry = i < 8 ? PI : (i * 1.7) % 6.28; p.armR = [-1.75 - s * .85, .05]; p.armL = [-1.1 - s * .5, -.1]; p.lean = .12 - s * .12; return p; }
    p.ry = faceTo(p.x, p.z, -7, 10) * .5 + Math.sin(i * 5) * 1.4; p.x += Math.sin(t * 7 + k) * .3; p.z += Math.cos(t * 6 + k * 2) * .25; p.roll = Math.sin(t * 7 + k) * .06; p.y = Math.abs(Math.sin(t * 6 + k)) * .25; p.armR = [i % 3 ? -2.3 : -.8, .2]; p.look = Math.sin(t * 2 + k) * .5; if (t > 28.8) { p.nod = -.35; p.look = 0; } return p;
  }
  if (pl === 'pets') {
    if (n === 'chill') { p.x = 9.4; p.z = 9.6; p.ry = t < 37 ? .1 : -.75; const u = up(t, T.pet, T.pet + .5); p.wag = t * (.5 + u * .9); if (t < 34) p.armR = [-2.3 + Math.sin(t * 7) * .3, .3]; else p.armL = [-.5, .35]; if (u > 0) { p.tilt = .16 * u + Math.sin(t * 5.2) * .06; p.nod = -.08; p.lean = -.05; p.x += Math.sin(t * 34) * .035; p.bob = Math.sin(t * 5.2) * .1; } return p; }
    if (n === 'wolfy') { p.x = 17; p.z = 4; p.ry = -.3; p.armR = [-2.3 + Math.sin(t * 6 + 1) * .3, .3]; return p; }
    const [, , , X, Z] = PETS[i]; Object.assign(p, { x: X, z: Z, ry: Math.sin(i * 3) * .8, wag: t, look: Math.sin(t * 1.3 + i) * .4, hop: i % 3 === 0 ? Math.abs(Math.sin(t * 5 + i)) * 1.2 : 0, lie: i % 5 === 4 ? 1 : 0 });
    if (i % 4 === 2) { const c = t * 1.1 + i, R = 5; p.x += Math.cos(c) * R; p.z += Math.sin(c) * R * .7; p.ry = Math.atan2(-Math.sin(c) * R, Math.cos(c) * R * .7); p.run = t; p.hop = Math.abs(Math.sin(t * 9)) * .4; } return p;
  }
  if (pl === 'cool') {
    if (n === 'villain') { if (t < 57 || t > T.gone + 1.4) return OFF; const j = up(t, 60.9, 61.9), pk = up(t, 58.6, 59.2) * .9; p.x = lerp(VIL[0] - 1.4 + pk * 2.4, VJ[0], j); p.z = lerp(VIL[1], VJ[1], j); p.y = Math.sin(j * PI) * 4; p.ry = lerp(-.35, faceTo(...VJ, 14.6, -2.4), j); p.lean = pk > .1 && j < .1 ? .05 : 0; p.roll = j < .1 ? -.12 * pk : 0; p.armL = p.armR = j > 0 ? [-2.3 + Math.sin(t * 12) * .15, .6] : [-1.0, .1]; if (t > T.bonk) { p.scale = 1; p.tilt = Math.sin(t * 20) * .3; p.y = -pulse(t, T.bonk, .3) * .8; } if (t > T.gone) { const u = seg(t, T.gone, T.gone + 1.4), e = u * u; p.x += e * 34; p.z -= e * 60; p.y = e * 60; p.roll = u * PI * 6; p.lean = u * PI * 4; p.scale = 1 - u * .5; } return p; }
    const C = n === 'botA' ? [-20, 4] : n === 'botB' ? [12, 2] : [[-15, 0], [-3, 2], [5, 5], [-24, 9], [-32, 5], [11, 11], [-36, 13], [18, 14], [30, 8], [36, 13], [-10, -6], [3, -7], [33, -2]][i]; p.x = C[0]; p.z = C[1]; p.ry = Math.sin(k * 2.2) * .7; p.look = Math.sin(t * 1.1 + k) * .4;
    if (inn(t, 58.2, 67.8) && C[0] > 2 && C[0] < 25) return OFF; if (inn(t, 58.2, 67.8) && Math.abs(C[0] - 14) < 7 && C[1] > -4) { p.x += 14; p.z += 4; } if (n === 'c3') { p.ry = 1.6; p.armR = [-1.5 + Math.sin(t * 4) * .3, .2]; }
    if (t > T.gone + .5) { p.ry = faceTo(p.x, p.z, t > 67.8 ? 0 : 15, t > 67.8 ? 30 : 10) * .5; return glad(p, n, t, k); } if (t > T.spot + .3) { p.ry = faceTo(p.x, p.z, 22, -12); p.look = 0; p.armL = p.armR = [-1.9 + Math.sin(t * 12 + k) * .12, .7]; } else if (k % 3 === 0) p.armR = [-2.5 + Math.sin(t * 7 + k) * .3, .3]; return p;
  }
  if (pl === 'normal') {
    if (i < 4) { const d = i % 2 ? -1 : 1, X = ((t * 4.2 * d + i * 26 + 500) % 92) - 46; p.x = X; p.z = i % 2 ? -7.6 : -5.6; p.ry = d * PI / 2; walkA(p, t, k, .45, 8); return p; }
    const D = [[4, 8], [12, 11], [-27, -10], [20, 6], [30, 11]][i - 4]; p.x = D[0]; p.z = D[1]; p.ry = -.25; if (i === 8) { p.sit = 1; p.y = .6; p.z = 9.1; p.x = 28; p.ry = -.4; } if (i === 4) p.ry = 1.0; if (i === 5) p.ry = -1.0; if (inn(t, T.wave, 109.8) && i !== 8) { p.ry = faceTo(D[0], D[1], -30, 14) * .5; p.armR = [-2.4 + Math.sin(t * 5 + i) * .15, .3]; } return p;
  }
  // night at home: a ring around the fire, everybody cold until the fire is lit
  const h = HOME.indexOf(n), [X, Z] = FP(h); p.x = X; p.z = Z; const warm = t > T.fire + .4; p.ry = faceTo(X, Z, 0, 18) * .75;
  if (t < T.fire) { p.x += Math.sin(t * 42 + k) * .07; p.armL = p.armR = [-1.25 + Math.sin(t * 20 + k) * .04, -.25]; p.nod = .15; p.roll = Math.sin(t * 38 + k) * .012; return p; }
  if (inn(t, T.fire + .2, T.fire + 1.8) || inn(t, T.scarf + .5 + h * .2, 84.6)) glad(p, n, t, k); else if (warm && t < 84.6) p.armL = p.armR = [-1.35, .1];
  if (inn(t, 84.6, 96.6)) { const G = [[11, 3], [36, 3], [6.5, 9], [36, 12], [6, 3], [40, 8], [41, 1], [1, 7]][h]; p.x = G[0]; p.z = G[1]; p.ry = faceTo(G[0], G[1], 21, 26) * .8; if (t > T.others && t < T.mine) p.armL = p.armR = [-1.6, .1]; else if (t > T.mine + .5) glad(p, n, t, k); }
  if (t > T.back[0]) { glad(p, n, t, k); if (t < T.fin) p.ry = faceTo(X, Z, 26, 6) * .7; } return p;
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };

// ============ state ============
const LOOK = { day: ['#fff4e4', 2.5, 3.0, .62, .5], mine: ['#ffdcb0', 2.4, 2.6, .5, .55], pets: ['#fff4ea', 2.5, 3.2, .66, .45], cool: ['#c8b8ff', 1.5, 2.4, .42, .6], night: ['#a8b8ff', 1.2, 1.7, .3, .5], normal: ['#fff8ee', 2.6, 3.0, .64, .45] };
function state(t0) {
  const t = q(t0), st = shotAt(t0), pl = placeAt(t0), here = { day: 'home', night: 'home' }[pl] || pl, [kc, ki, sk, env, hl] = LOOK[pl], night = pl === 'night';
  const on = (a, b, r = .15) => clamp(seg(t0, a, a + r), 0, 1) * (1 - clamp(seg(t0, b - r, b), 0, 1));
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = sk; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  Object.entries(SETS).forEach(([k, g]) => g.visible = k === here); nsky.visible = night; moon.visible = snowTop.visible = night; fire.visible = night; Object.values(SKY).forEach(m => m.visible = false); if (!night) SKY[pl].visible = true;
  flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * 3 + i) * .25);
  MINI.forEach(g => { const u = g.userData; g.position.copy(N(u.x, u.z, u.y + Math.sin(t0 * .6 + u.i * 2) * 1.5)); });
  mine.carts.forEach((c, i) => { c.position.set(0, .5, i ? 20 + Math.sin(t0 * .9) * 6 : -13 + Math.sin(t0 * .7) * 7); }); coolLand.holo.rotation.y = t0 * .8;
  cars.forEach((c, i) => { const u = ((t0 * [.16, .13, .19][i] + i * .37) % 1), d = i % 2 ? -1 : 1; let x = lerp(-90, 90, u) * d, y = [17, 24, 13][i], z = [-16, -19, -13][i]; if (i === 0 && inn(t0, 50, 56)) { const v = seg(t0, T.car[0], T.car[1]); x = lerp(-60, 70, v); y = 13; z = -6; } c.position.copy(N(x, z, y + Math.sin(t0 * 3 + i) * .4)); c.rotation.set(0, d > 0 ? 0 : PI, Math.sin(t0 * 2 + i) * .05); c.visible = !(i === 0 && inn(t0, 50, T.car[0])) && !(inn(t0, 58.2, 67.8) && i === 2); });
  { const po = PORT.find(q0 => t0 >= q0[0] && t0 < q0[1]); portal.root.visible = !!po; if (po) { const s = Math.max(.001, (po[0] > 15 && po[0] % 1 < .7 && [15.6, 31.2, 44, 72, 96.6, 109.8].includes(po[0]) ? 1 : eo(clamp(seg(t0, po[0], po[0] + .7), 0, 1))) * (1 - up(t0, po[1] - .5, po[1]) * ([34.0, 47.5, 75.6, 112.6].includes(po[1]) ? 1 : 0))); portal.root.position.copy(N(po[2], po[3], PH * s)); portal.root.scale.setScalar(s); portal.root.rotation.y = -po[2] * .012; portal.disk.rotation.z = -t0 * 2.6; } }
  const fu = eo(clamp(seg(t0, T.fire, T.fire + 1.1), 0, 1)); fire.set(t0, fu * (1 + pulse(t0, T.fire, .9) * .5));
  fxLight.color.set(pl === 'cool' ? '#ff6ae0' : '#ff8a2a'); fxLight.position.copy(pl === 'cool' ? Nc(0, 16, 18) : Nc(0, 10.5, 6)); fxLight.intensity = night ? 210 * fu * (1 + .1 * Math.sin(t0 * 17) + .06 * Math.sin(t0 * 29)) : pl === 'cool' ? 60 : 0;
  snow.update(t0, night, Nc(0, 0, 4));
  gifts.forEach((g0, i) => { const G = [[11, 3], [36, 3], [6.5, 9], [36, 12], [6, 3], [40, 8], [41, 1], [1, 7]][i], a = T.others - .4 + i * .13, u = clamp(seg(t0, a, a + .5), 0, 1); g0.visible = inn(t0, a, 96.6); const s = [21, 26], L = Math.hypot(s[0] - G[0], s[1] - G[1]); g0.position.copy(N(G[0] + (s[0] - G[0]) / L * 2.4, G[1] + (s[1] - G[1]) / L * 2.4, 5.2 - .8 + 16 * (1 - u) * (1 - u) - up(t0, T.mine, T.mine + .4) * 4.4)); g0.scale.setScalar(.8); });
  prizes.forEach((o, i) => { const a = T.mine + i * .15, u = clamp(seg(t0, a, a + .4), 0, 1); o.m.visible = inn(t0, a, 109.8) || t0 >= 109.8; o.m.position.copy(N(PZ[0] + o.x, PZ[1] + o.z, o.y + 30 * (1 - u * u))); const b = 1 + pulse(t0, a + .4, .25) * .15; o.m.scale.setScalar((o.m.userData.s ??= o.m.scale.x) * b); });
  Object.entries(ACT).forEach(([n, a]) => { const p = W3(actorPose(n, t)); a.f.pose({ ...p, blink: p.blink || blink(t, a.k) }); if (n === 'ricky') { ham.rotation.x = -PI - (p.armR ? p.armR[0] : 0) + up(t, T.bonk - .16, T.bonk) * (1 - up(t, T.gone + .6, T.gone + .8)) * 1.5; const s = up(t, T.raise - .6, T.raise + .1) * (1 - up(t, 71, 71.5)); ham.visible = s > .01; ham.scale.setScalar(Math.max(.01, s) * (1 + pulse(t, T.raise + .1, .4) * .3)); } });
  Object.entries(visor).forEach(([n, v], i) => { const a = T.glasses + i * .5, u = clamp(seg(t, a - .5, a), 0, 1); v.visible = pl === 'cool' && t >= a - .5; const b = { ricky: 1.08, moo: 1.7, snaky: .58 }[n], m = n === 'moo' ? 4 : 1; v.position.y = b + (1 - eo(u)) * 7 * m; v.scale.setScalar(m * (1 + pulse(t, a, .3) * .3)); });
  Object.entries(scarf).forEach(([n, s], i) => { const a = T.scarf + i * .17, u = clamp(seg(t, a, a + .3), 0, 1); s.visible = t >= a && night; s.scale.setScalar(s.userData.s * (u < 1 ? 2.2 - 1.2 * eo(u) : 1)); });
  const cf = t0 < 72 ? T.cheer1 : t0 < 96.6 ? T.kind : T.fin; confetti.update(t0, cf, t0 >= cf && (pl === 'cool' || night), N(cf === T.kind ? 21 : 0, 4, 0));
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.portal + .3, N(14, -3, 2), 20, '#d8b0ff', 1.8); pf(T.bonk, N(VJ[0], VJ[1], 7), 18, '#ffd23a', 1.2); pf(T.gone, N(VJ[0], VJ[1], 3), 14, '#e8e8e8', 1); pf(61.9, N(VJ[0], VJ[1], .5), 14, '#8a8fa8', 1.6);
  pf(T.fire, N(0, 4, 2), 24, '#ffb84a', 2); prizes.slice(0, 5).forEach((o, i) => pf(T.mine + .4 + i * .15, N(PZ[0] + o.x, PZ[1] + o.z + 2, .5), 6, '#f4f8ff', 1.2));
  for (let i = 0; i < 10; i++) pf(16.4 + i * 1.3, N(MSP[i % 8][0], MSP[i % 8][1] - 2, 1), 7, '#b8a88a', 1);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 55, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 8.2)); pos = Nc(-6, 52, 122).lerp(Nc(-1, 16, 50), w); look = Nc(0, 10, -10).lerp(Nc(0, 7, 0), w); span = 80; focus = Nc(-4, 4, 8); aper = 5; break; }
    case 'start': pos = L(Nc(2, 5, 38), Nc(0, 5, 34)); look = L(Nc(2, 16, 0), Nc(4, 7, 0)); fov = 52; focus = Nc(-3, 5, 10); aper = 5; span = 70; break;
    case 'portal': pos = L(Nc(0, 9, 34), Nc(8, 8, 25)); look = L(Nc(4, 5, 3), Nc(13, 5.5, -3)); focus = L(Nc(0, 5, 8), Nc(13, 5, -2)); aper = 8; break;
    case 'mineA': pos = L(Nc(10, 24, 62), Nc(-2, 15, 48)); look = L(Nc(-2, 6, -8), Nc(-6, 6, -2)); fov = 50; focus = Nc(-8, 4, 4); aper = 5; span = 70; break;
    case 'mineB': pos = L(Nc(-6, 17, 40), Nc(-7, 24, 46)); look = L(Nc(-7, 5, 8), Nc(-6, 4, 8)); fov = 46; focus = Nc(-7, 4, 10); aper = 7; span = 60; break;
    case 'mineC': pos = L(Nc(-4, 17, 37), Nc(-10, 17, 42)); look = L(Nc(-7, 6, 9), Nc(-18, 8, 3)); fov = 46; focus = Nc(-10, 5, 9); aper = 7; span = 60; break;
    case 'petA': pos = L(Nc(8, 20, 56), Nc(2, 12, 45)); look = L(Nc(0, 6, -6), Nc(0, 5, 2)); fov = 50; focus = Nc(-2, 4, 6); aper = 5; span = 70; break;
    case 'petB': pos = L(Nc(1, 9, 38), Nc(8, 8, 27)); look = L(Nc(3, 5, 6), Nc(6.8, 5.6, 9)); fov = 42; focus = Nc(7, 5, 10); aper = 9; break;
    case 'coolA': pos = L(Nc(14, 14, 60), Nc(-2, 9, 45)); look = L(Nc(0, 14, -14), Nc(-5, 9, -4)); fov = 54; focus = Nc(-6, 5, 5); aper = 5; span = 72; break;
    case 'coolB': { const w = up(t, 54.0, 55.4); pos = Nc(-2, 7, 42).lerp(Nc(-5, 7, 25), w); look = Nc(0, 10, -6).lerp(Nc(-8, 6, 9), w); fov = 48; focus = Nc(-8, 5, 9); aper = 6; span = 66; break; }
    case 'hide': pos = L(Nc(17, 7.5, 14), Nc(21, 7, 8)); look = L(Nc(21, 6, -12), Nc(24.5, 5.5, -12)); fov = 44; focus = Nc(24, 5, -12); aper = 8; shake = sk([T.spot], .3, .3); break;
    case 'ban': { const w = up(t, T.gone, 67.6); pos = L(Nc(18, 8, 23), Nc(18.5, 8, 19.5)); look = Nc(17.2, 6, -4).lerp(Nc(22, 13, -14), w); fov = 46; focus = Nc(17, 5, -3); aper = 7; span = 60; shake = sk([T.bonk], .4, .8); break; }
    case 'coolC': pos = L(Nc(2, 9, 40), Nc(0, 11, 46)); look = L(Nc(0, 7, 2), Nc(0, 10, -4)); fov = 50; focus = Nc(0, 5, 9); aper = 6; span = 66; break;
    case 'snow': pos = L(Nc(-6, 20, 58), Nc(2, 12, 44)); look = L(Nc(2, 9, -8), Nc(1, 5, 2)); fov = 50; focus = Nc(0, 4, 4); aper = 5; span = 70; break;
    case 'fire': pos = L(Nc(4, 9, 36), Nc(-2, 10, 40)); look = L(Nc(4, 5.5, 3), Nc(3, 5.5, 3)); fov = 47; focus = Nc(1, 5, 5); aper = 7; span = 58; shake = sk([T.fire], .3, .2); break;
    case 'prize': pos = L(Nc(20, 10, 42), Nc(21, 11, 41)); look = L(Nc(21, 6, 4), Nc(21.5, 7, 2)); fov = 48; focus = Nc(22, 5, 8); aper = 7; span = 58; shake = inn(t, T.mine + .4, T.mine + 2.2) ? .12 : 0; break;
    case 'kind': pos = L(Nc(24, 6, 30), Nc(20, 7, 37)); look = L(Nc(22, 6.5, 6), Nc(21.5, 8, 4)); fov = 45; focus = Nc(22, 5, 9); aper = 8; break;
    case 'normA': pos = L(Nc(4, 17, 58), Nc(-2, 11, 46)); look = L(Nc(0, 7, -8), Nc(-1, 6, -2)); fov = 48; focus = Nc(-6, 4, 6); aper = 5; span = 70; break;
    case 'normB': pos = L(Nc(-6, 9, 42), Nc(-16, 10, 44)); look = L(Nc(-6, 6, 2), Nc(-20, 6, 4)); fov = 50; focus = L(Nc(-6, 5, 10), Nc(-22, 5, 9)); aper = 6; span = 64; break;
    case 'home': pos = L(Nc(12, 15, 52), Nc(4, 11, 45)); look = L(Nc(12, 6, -4), Nc(4, 6, 2)); fov = 50; focus = Nc(6, 5, 5); aper = 6; span = 66; break;
    case 'fin': pos = L(Nc(2, 9, 43), Nc(2, 13, 54)); look = L(Nc(4, 7, 4), Nc(4, 12, -2)); fov = 50; focus = Nc(2, 5, 9); aper = 6; span = 68; break;
    case 'endcard': pos = Nc(2, 13, 54).lerp(Nc(4, 38, 96), eio(u)); look = Nc(3, 12, -2).lerp(Nc(2, 14, -12), eio(u)); fov = 50; focus = Nc(2, 5, 8); aper = 5; span = 82; break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 21', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const headOf = (n, dy = 9.4) => ACT[n].f.root.position.clone().add(V(0, dy, 0));
const heart = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.6, y - r * .2, x - r * .8, y - r * 1.3, x, y - r * .4); g.bezierCurveTo(x + r * .8, y - r * 1.3, x + r * 1.6, y - r * .2, x, y + r); g.fill(); };
// a bright swirl wipe when we go through the portal
function wipe(t, c) { const u = seg(t, c - .35, c + .45); if (u <= 0 || u >= 1) return; const a = Math.sin(u * PI); g.save(); g.globalAlpha = Math.min(1, a * 1.5); const gr = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 1150); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, '#e0b0ff'); gr.addColorStop(1, '#6b2ad0'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.translate(W / 2, H / 2); g.rotate(t * 5); g.lineCap = 'round'; for (let k = 0; k < 6; k++) { g.strokeStyle = ['rgba(255,255,255,.7)', 'rgba(255,79,216,.6)', 'rgba(95,224,255,.6)'][k % 3]; g.lineWidth = 34; g.beginPath(); for (let q0 = .2; q0 < 5; q0 += .1) g.lineTo(Math.cos(q0 + k * 1.05) * q0 * 250, Math.sin(q0 + k * 1.05) * q0 * 250); g.stroke(); } g.restore(); }
// the tour card: which servers we have visited
function tour(t) { const S = [['Miner', 15.6], ['Pet', 31.2], ['Cool', 44], ["Mayor's", 72], ['Normal', 96.6]]; if (t < 19 || t >= T.end) return; const a = S.reduce((m, s) => Math.max(m, inn(t, s[1] + 3.3, s[1] + 7) ? Math.min(1, (t - s[1] - 3.3) * 4, (s[1] + 7 - t) * 3) : 0), 0) || (inn(t, 115, 120.8) ? Math.min(1, (t - 115) * 3, (120.8 - t) * 3) : 0); if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = '600 30px Fredoka'; g.textAlign = 'left'; g.textBaseline = 'middle'; const w = 240, x0 = W / 2 - w * 2.5; g.fillStyle = 'rgba(18,20,26,.62)'; g.beginPath(); g.roundRect(x0 - 24, 34, w * 5 + 48, 70, 35); g.fill(); S.forEach(([n, s], i) => { const d = t >= s, x = x0 + i * w + 26; g.fillStyle = d ? '#2fbf4a' : 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(x + 6, 69, 18, 0, 7); g.fill(); if (d) { g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 3, 69); g.lineTo(x + 4, 76); g.lineTo(x + 15, 61); g.stroke(); } g.fillStyle = d ? '#fff' : 'rgba(255,255,255,.5)'; g.fillText(n, x + 36, 71); }); g.restore(); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  if (inn(t, T.spot, T.spot + 1.6)) { g.fillStyle = `rgba(255,30,30,${.12 + .12 * Math.sin((t - T.spot) * 11)})`; g.fillRect(0, 0, W, H); }
  flash(T.bonk, .4, '255,255,255', .8); flash(T.fire, .4, '255,220,140', .55);
  nameTag(t, 1.6, 3.6, 'Mayor Ricky', headOf('ricky', 11.4), '#1d6fd6'); nameTag(t, 8.8, 10.6, 'Mr. Moo Moo', headOf('moo', 9), '#2a2627'); nameTag(t, 8.8, 10.6, 'Snaky', headOf('snaky', 6.4), '#2f9e44');
  nameTag(t, 37.4, 39.0, 'Chill Bro', headOf('chill', 9.6), '#8a5a33'); nameTag(t, 60.0, 62.2, 'NO GLASSES!', headOf('villain', 10), '#b3121b');
  if (inn(t, T.pet, 44)) { const [x, y] = proj(headOf('chill', 8.4)); for (let k = 0; k < 9; k++) { const ph = ((t - T.pet) * .55 + k / 9) % 1; if (t - T.pet < ph / .55) continue; g.globalAlpha = Math.sin(ph * PI); heart(x + Math.sin(k * 2.4 + ph * 4) * 150, y - ph * 260 + 40, 18 + (k % 3) * 7, ['#ff4f8b', '#ff9ab0', '#e4231b'][k % 3]); } g.globalAlpha = 1; }
  tour(t);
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
  burst(t, 23.6, 420, 300, 'OOF!', '#ffd23a', .9); burst(t, 24.4, 1480, 330, 'SQUEEZE!', '#d8e8ff', 1.1); burst(t, 25.4, 520, 270, 'BUMP!', '#ffae2a', .8); stamp(t, 23.0, 26.0, 'TOO CROWDED!', '#e4231b', 960, 190); burst(t, 28.8, 1180, 300, 'BOING!', '#7dff7a', .9);
  [39.4, 41.2, 42.7].forEach((x, i) => burst(t, x, [1420, 1560, 1420][i], [190, 220, 190][i], 'PURRR!', '#ffc8dc', 1.2)); burst(t, 52.4, 1380, 250, 'ZOOM!', '#7ff0ff', .9); stamp(t, T.glasses + .3, 58.0, 'SUPER COOL!', '#1f8fb0', 860, 200);
  burst(t, T.spot, 560, 300, 'VILLAIN!', '#ff9a9a', 1.2); burst(t, T.bonk, 1130, 330, 'BONK!', '#ffd23a', 1); stamp(t, T.gone + .25, 67.7, 'BANNED!', '#e4231b', 700, 230); stamp(t, 68.6, 71.6, 'RICKY SAVED THE DAY!', '#2fbf4a', 1330, 200);
  burst(t, 74.6, 480, 320, 'BRRR!', '#d8f0ff', 1.3); burst(t, 76.0, 1420, 340, 'BRRR!', '#d8f0ff', 1.2); burst(t, T.fire, 960, 250, 'WHOOSH!', '#ffae2a', 1.1); burst(t, 82.4, 1450, 300, 'SO WARM!', '#ffc890', 1.4);
  stamp(t, 88.3, 89.95, 'MOST PRIZES!', '#d99a10', 900, 150); stamp(t, T.kind, 96.5, 'KINDEST MAYOR!', '#e4231b', 1080, 190);
  burst(t, 101.4, 1450, 330, 'NORMAL', '#d8d8d8', 1.4); burst(t, 103.2, 470, 330, 'VERY NORMAL', '#d8d8d8', 1.4); burst(t, T.wave + .2, 1400, 300, 'BYE BYE!', '#ffd23a', 1.2); stamp(t, 111.6, 114.1, 'WELCOME HOME!', '#1d6fd6', 1080, 190);
  [31.2, 44, 72, 96.6, 109.8, 15.6].forEach(c => wipe(t, c));
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 22!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); [15.6, 31.2, 44, 72, 96.6, 109.8].forEach(x => { A('suck', x - .6, { d: .7, v: .5 }); A('magic', x, { v: .7 }); A('whoosh', x + .05, { v: .6 }); });
  A('ding', 8.9, { v: .6 }); A('power', T.portal - .3, { d: .8, v: .5 }); A('magic', T.portal); A('shimmer', T.portal + .2, { v: .8 }); const W0 = (a, b) => { for (let x = a; x < b; x += .26) A('step', x, { v: .6 }); }; [[12.7, 14.5], [16.3, 18.1], [31.8, 33.5], [37, 38.2], [44.5, 46.3], [61.6, 62.8], [72.5, 74.7], [97.1, 99.3], [107.5, 109.2], [110.2, 112.3]].forEach(w => W0(...w));
  for (let k = 0; k < 30; k++) { A('clang', 16.0 + k * .36 + (k % 3) * .07, { v: .16 + (k % 4) * .06 }); } for (let k = 0; k < 6; k++) A('ding', 17 + k * 1.05, { v: .3 }); A('march', 21.2, { d: 6.5, v: .5 }); [23.6, 24.9, 25.4, 26.3].forEach(x => A('bonk', x, { v: .6 })); A('stamp', 23.0); A('groan', 24.0, { v: .4 }); [0, .25, .45].forEach(x => A('boing', 28.7 + x, { v: .8 }));
  A('cheer', 32.4, { d: 2, v: .3 }); for (let k = 0; k < 7; k++) A('boing', 32.6 + k * .62, { v: .25 }); for (let k = 0; k < 4; k++) A('purr', T.pet + .1 + k * 1.3, { d: 1.2, v: .9 }); A('shimmer', T.pet + .4, { v: .5 });
  A('ship', T.car[0], { d: 3, v: .6 }); A('zip', 52.2, { d: .6, v: .5 }); A('ship', 45.5, { d: 2.5, v: .35 }); [46.5, 48.1, 49.7].forEach(x => A('ding', x, { v: .4 })); [0, .5, 1].forEach(x => { A('whoosh', T.glasses - .4 + x, { v: .4 }); A('shing', T.glasses + x, { v: .6 }); }); A('stamp', T.glasses + .3, { v: .7 });
  A('creep', 58.2, { d: 3, v: .7 }); A('sting', T.spot); A('whoosh', 61, { v: .6 }); A('thud', 61.9); A('shing', T.raise, { v: .7 }); A('whoosh', T.bonk - .25); A('bonk', T.bonk); A('boom', T.bonk, { v: .6 }); A('stamp', T.gone + .25); A('jet', T.gone, { d: 1.4, v: .6 }); A('fall', T.gone + .1, { v: .5 }); A('cheer', T.cheer1, { d: 3.8, v: .7 }); A('stamp', 68.6); A('firework', 69.4, { v: .4 }); A('firework', 70.6, { v: .4 });
  A('wind', 72.2, { d: 7, v: .8 }); [74.6, 76.0].forEach(x => A('rattle', x, { v: .6 })); A('whoosh', T.fire - .1); A('boom', T.fire, { v: .5 }); A('crackle', T.fire + .1, { d: 11, v: .8 }); A('cheer', T.fire + .5, { d: 1.6, v: .5 }); for (let i = 0; i < 11; i++) A('pop', T.scarf + i * .17, { v: .6 }); A('shimmer', T.scarf + .6, { v: .5 });
  A('horn', 84.7, { v: .5 }); for (let i = 0; i < 8; i++) A('pop', T.others + i * .13, { v: .5 }); for (let i = 0; i < prizes.length; i++) A('thud', T.mine + .4 + i * .15, { v: .5 }); A('stamp', 88.3); A('ding', 88.4); A('cheer', 88.4, { d: 2, v: .6 }); A('horn', T.kind - .1, { v: .6 }); A('stamp', T.kind); A('cheer', T.kind + .1, { d: 2.6, v: .7 }); A('shimmer', T.kind + .2, { v: .8 });
  for (let x = 97.5; x < 105; x += .5) A('step', x, { v: .4 }); A('sad', 101.4, { v: .3 }); A('ding', T.wave, { v: .5 }); A('pop', T.wave + .2);
  A('crackle', 110, { d: 16, v: .6 }); A('cheer', 110.4, { d: 3.4, v: .7 }); A('stamp', 111.6); A('cheer', T.fin, { d: 6, v: .6 }); [.6, 2, 3.6, 5.2, 7].forEach(x => A('firework', T.fin + x, { v: .5 }));
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
