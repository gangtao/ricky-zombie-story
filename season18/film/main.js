// The Pet Party — season 18 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeArch } from './figs6.js';
import { makeIsland, makePortal } from './figs7.js';
import { makeMoo, makeBed, makeSnake } from './figs9.js';
import { makeBigBeam, makeConfettiAt } from './figs11.js';
import { makeBot, makeDigiSky, makeLanes, makeTree, makeStreak, RIVAL } from './figs12.js';
import { makeNightSky } from './figs13.js';
import { makeMayor, makeSash, makeTopHat, makeBatman, makeBalcony, makeFlag } from './figs14m.js';
import { makeBag } from './figs15c.js';
import { HEROES, DRAGON, FUSION, HACKER, addHorns, makeTower } from './figs16c.js';
import { makeDarkHero, PLAYERS, makeLights } from './figs17c.js';
import { makePal, KITTY, makeAuraFx, makeBadPet, makeDonut, makeBill, makeCoin, makeSteak, makeFoodTable, makeTrophy, makeVine, makePetBed } from './figs18.js';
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
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const dsky = makeDigiSky(320); dsky.position.copy(N(0, 0)); scene.add(dsky);
const nsky = makeNightSky(318); nsky.position.copy(N(0, 0)); scene.add(nsky);
const isl = makeIsland(96, 76, '#4f8a3a', '#3a3e43', COL.yellow); isl.position.copy(N(0, -6)); scene.add(sh(isl));
const balc = makeBalcony(); balc.root.position.copy(N(0, -26)); scene.add(balc.root);
const flags = [];
[[-40, -30, '#e4231b'], [-20, -36, '#f2cd37'], [20, -36, '#1d6fd6'], [40, -30, '#2fbf4a'], [-44, 20, '#1d6fd6'], [44, 24, '#e4231b'], [-44, -6, '#f2cd37']]
  .forEach(([x, z, c]) => { const f = makeFlag(c); f.position.copy(N(x, z)); f.rotation.y = x < 0 ? .3 : -.3; scene.add(f); flags.push(f); });
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 190, 160], [Nc(24, 26, 30), '#ffd0a0', 90, 120], [Nc(-32, 50, 14), '#ffe8d0', 60, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 60, 1.2); scene.add(fxLight);
const TW = N(-32, -20);
const tower = makeTower(); tower.root.position.copy(TW); scene.add(tower.root);
const DK = tower.top, TX = -32, TZ = -20;
const portal = makePortal(5); portal.root.position.copy(N(41, 2, 5.6)); portal.root.rotation.y = -PI / 2; scene.add(portal.root);
const PORT = [40, 2], DOOR = [-32, -12.5];
// the party
const strings = [0, 1].map(() => { const l = makeLights(18); scene.add(l); return l; });
strings[0].set(N(-27, -13, 13), N(27, -13, 13)); strings[1].set(N(-27, -15, 11), N(27, -15, 11));
const poles = [[-27, -14], [27, -14]].map(([x, z]) => { const p = brick(1, 1, '#d8d2c4', { h: 13.5 }); p.position.copy(N(x, z)); scene.add(sh(p)); return p; });
const table = makeFoodTable(); table.position.copy(N(-17, 4)); table.rotation.y = .25; scene.add(table);
const steaks = [-4.4, -1.5, 1.5, 4.4].map(x => { const s = makeSteak(); s.position.set(x, 3.45, .3); table.add(s); return s; });
const bag = makeBag(); bag.position.copy(N(14, 3)); scene.add(bag);
const bagBits = [...Array(26)].map((_, i) => { const b = brick(1 + i % 2, 1, i % 3 ? '#c91a09' : '#e8cf8a', { h: BRICK * .6 }); scene.add(sh(b)); return b; });
const trophy = makeTrophy(); scene.add(trophy);
const tped = brick(3, 3, '#6b3fa0', { h: 3 }); tped.position.copy(N(-7, 2)); scene.add(sh(tped));
const BEDS = [['snaky', -21, 5.4, 7, '#2f9e44', 1], ['moo', -13, 5.4, 7, '#1d6fd6', 1], ['toast', -3.6, 7, 10, '#6b3fa0', 1], ['kitty', 5.6, 5.4, 7, '#e4231b', 1], ['aura', 13.2, 5.4, 7, '#3ac4e8', 1], ['pet_steve', 20.8, 5.4, 7, '#f2cd37', 1]]
  .map(([n, x, w, d, c]) => { const b = makePetBed(c, w, d); b.position.copy(N(x, 6)); scene.add(b); return { n, x, w, d, o: b }; });

// Bed Wars for pets
const BWp = V(-700, 140, 0), BY0 = BWp.y - 10;
const Bq = (x, z, y = 0) => V(BWp.x + x, BY0 + y, BWp.z + z);
const bsky = makeNightSky(150); bsky.position.copy(Bq(0, 0)); scene.add(bsky);
const bI1 = makeIsland(16, 16, '#4f8a3a', '#55595c', '#1d6fd6'); bI1.position.copy(Bq(-16, 0)); scene.add(sh(bI1));
const bI2 = makeIsland(16, 16, '#4f8a3a', '#55595c', '#e4231b'); bI2.position.copy(Bq(16, 0)); scene.add(sh(bI2));
for (let x = -7; x <= 7; x += 2) { const p = plate(2, 4, x % 4 ? '#f4f4f1' : '#e8cf8a'); p.position.copy(Bq(x, 0, -PLATE)); scene.add(sh(p)); }
const bedB = makeBed('#1d6fd6'); bedB.position.copy(Bq(-20, 0)); bedB.rotation.y = PI / 2; scene.add(bedB);
const bedR = makeBed('#e4231b'); bedR.position.copy(Bq(18, 0)); bedR.rotation.y = -PI / 2; scene.add(bedR);
const bwL = new THREE.PointLight('#ffffff', 420, 90, 1.1); bwL.position.copy(Bq(0, 20, 20)); scene.add(bwL);

// the vine area
const SH = V(700, 140, 0), SHY = SH.y - 10;
const S = (x, z, y = 0) => V(SH.x + x, SHY + y, SH.z + z);
const vsky = makeDigiSky(160); vsky.position.copy(S(0, 0)); scene.add(vsky);
const visl = makeIsland(46, 36, '#3a7a35', '#6b4a2a', '#2fbf4a'); visl.position.copy(S(0, 0)); scene.add(sh(visl));
[[-19, -12, 9], [-11, -14, 11], [-2, -15, 10], [8, -14, 12], [18, -12, 10], [20, 0, 9], [-20, 2, 8]].forEach(([x, z, h], i) => { const t = makeTree(h, i % 2 ? '#2f9e44' : '#2fbf4a'); t.position.copy(S(x, z)); t.scale.setScalar(1.25); scene.add(t); });
const vbeam = [[-9, 46], [-4, 40]].map(([z, w], i) => { const b = brick(w, 1, '#6b4a2a', { h: BRICK }); b.position.copy(S(0, z, 17 + i * 2)); scene.add(sh(b)); return b; });
const vines = [...Array(17)].map((_, i) => { const v = makeVine(7 + (i * 5) % 7, i); v.position.copy(S(-20 + i * 2.5, i % 2 ? -4 : -9, i % 2 ? 19 : 17)); scene.add(v); return v; });
[[-14, 9, '#ff4f8b'], [-8, 12, '#f2cd37'], [13, 10, '#ff4f8b'], [17, 6, '#f4f4f1'], [-16, -4, '#f2cd37']].forEach(([x, z, c]) => { const f = brick(1, 1, '#2fbf4a', { h: 1 }); f.position.copy(S(x, z)); const h = plate(2, 2, c); h.position.y = 1; f.add(h); scene.add(sh(f)); });
const vL = new THREE.PointLight('#fff4d8', 480, 100, 1.1); vL.position.copy(S(-4, 16, 22)); scene.add(vL);

// the race track
const KP = V(0, 140, -520), KY = KP.y - 10;
const K = (x, z, y = 0) => V(KP.x + x, KY + y, KP.z + z);
const ksky = makeDigiSky(200); ksky.position.copy(K(0, 0)); scene.add(ksky);
const kisl = makeIsland(104, 34, '#3a6ad0', '#55595c', '#f4f4f1'); kisl.position.copy(K(0, 0)); scene.add(sh(kisl));
const lanes = makeLanes(96, [-12, 0, 12]); lanes.position.copy(K(0, 0)); scene.add(lanes);
const arch = makeArch(26, 12, 'FINISH'); arch.position.copy(K(36, 0)); scene.add(arch);
const kL = [[-34, 20], [34, 20]].map(([x, z]) => { const l = new THREE.PointLight('#ffffff', 380, 90, 1.1); l.position.copy(K(x, z, 22)); scene.add(l); return l; });

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const hatOn = (f, y = 2) => { const h = makeTopHat(); h.position.y = y; f.head.add(h); f.body.add(makeSash()); return h; };
const rickyFig = () => { const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); hatOn(f); return add(f); };
const dragonFig = () => { const f = makeFig(DRAGON); addHorns(f); return f; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig') => ACT[name] = { f: f.pose && !f.added ? add(f) : f, k: kn++, type };
const PUP = { col: '#b5793f', col2: '#f4e4c8', kind: 'puppy', eye: null, collar: '#e4231b', S: .85 };
// owner, spot, pet
const OW = [
  ['steve', makeFig(CAST.steve), [-21, -7], PUP],
  ['botA', makeBot(), [-15.5, -9.5], { col: '#e8ecef', col2: '#3ac4e8', kind: 'puppy', ear: '#3ac4e8', eyeBg: '#141820', eye: '#3af0ff', robot: true, S: .8 }],
  ['fus', makeFig(FUSION), [-10, -11.5], { col: '#a83fd0', col2: '#ffd8a0', kind: 'bunny', S: .8 }],
  ['spider', makeFig(CAST.spider), [-5, -12.5], { col: '#c91a09', col2: '#1d4fa0', kind: 'bunny', collar: '#1d4fa0', S: .75 }],
  ['mayor', makeMayor(), [5, -12.5], { col: '#f4f4f1', col2: '#d8d2c4', kind: 'bunny', collar: '#6b3fa0', S: .8 }],
  ['drag', dragonFig(), [10, -11.5], { col: '#e4731b', col2: '#f2cd37', kind: 'puppy', ear: '#c91a09', horns: true, S: .85 }],
  ['pl0', makeFig(PLAYERS[2]), [15.5, -9.5], { col: '#ff9ab0', col2: '#ffd0dc', kind: 'piggy', S: .85 }],
  ['pl1', makeFig(PLAYERS[3]), [21, -7], { col: '#2fbf4a', col2: '#f2f7d8', kind: 'puppy', ear: '#1d6f2a', S: .8 }],
];
reg('ricky', rickyFig()); ACT.ricky.f.added = true;
OW.forEach(([n, f, , pet]) => { reg(n, f); reg('pet_' + n, makePal(pet), 'pet'); });
const SPOT = Object.fromEntries(OW.map(o => [o[0], o[2]])); SPOT.ricky = [0, -10];
const GUESTS = ['botA', 'fus', 'spider', 'drag', 'pl0', 'pl1', 'mayor'];
reg('kitty', makePal(KITTY), 'pet'); reg('snaky', makeSnake(), 'snake'); reg('moo', makeMoo(.24), 'moo'); reg('toast', makeDragon(), 'toast');
const AURA = { col: '#7ff0ff', col2: '#ffffff', kind: 'kitty', eye: '#a83fd0', collar: '#f2cd37', S: .95 };
reg('aura', makePal(AURA), 'pet');
const lids = [-1, 1].map(k => { const m = new THREE.Mesh(new THREE.SphereGeometry(.72, 20, 14), new THREE.MeshStandardMaterial({ color: '#7d8186', roughness: .95 })); m.position.set(k * .74, 1.72, .92); m.scale.set(1, 1.15, .82); ACT.toast.f.head.add(m); return m; });
const bad = makeBadPet(1.75); reg('bad', bad, 'bad');
const iron = makeIron(), batman = makeBatman(); reg('iron', iron); reg('batman', batman);
HEROES.forEach((h, i) => reg('dark' + i, makeDarkHero(h))); [0, 1].forEach(i => reg('hack' + i, makeFig(HACKER)));
// away copies
const bwK = add(makePal(KITTY)), bwP = add(makePal(PUP)), bwE = [{ col: '#c91a09', col2: '#ffd0c8', kind: 'bunny', S: .85 }, { col: '#8a0f15', col2: '#f2cd37', kind: 'piggy', S: .85 }].map(o => add(makePal(o)));
const bwRicky = rickyFig(), bwSteve = add(makeFig(CAST.steve));
const vR = rickyFig(), vA = add(makePal(AURA)), auraP = makeAuraFx('#7ff0ff', 3.4), auraR = makeAuraFx('#7ff0ff', 4.6); scene.add(auraP, auraR);
const riv = RIVAL.map(s => add(makeFig(s))), rivP = [{ col: '#8f9497', col2: '#d8d2c4', kind: 'puppy', S: .8 }, { col: '#a83fd0', col2: '#e8d0f4', kind: 'bunny', S: .8 }].map(o => add(makePal(o)));
const streak = makeStreak('#7ff0ff'); scene.add(streak);
// effects
const donuts = OW.length + 1, dnt = [...Array(donuts)].map((_, i) => { const d = makeDonut(['#ff7ab0', '#7a4a2a', '#f2cd37', '#3ac4e8'][i % 4]); scene.add(d); return d; });
const bills = [...Array(44)].map((_, i) => { const b = i % 3 === 2 ? makeCoin() : makeBill(); scene.add(b); return b; });
const drips = [...Array(6)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.28, 10, 8), plastic('#d0101a')); scene.add(m); return m; });
const fire1 = makeBigBeam('#ff7a1a', 1.3); scene.add(fire1);
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene, 110);

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const walkA = (p, t, k, amp = .6, f = 12) => { const s = Math.sin(t * f + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
const arc = (A, B, u, h) => { const v = A.clone().lerp(B, u); v.y += Math.sin(u * PI) * h; return v; };
const cheerA = (p, t, k) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y = (p.y || 0) + Math.abs(Math.sin(t * 6.5 + k)) * .6; return p; };
const isFig = n => ACT[n].type === 'fig';
// glad: people wave their arms, pets hop
const glad = (p, n, t, k) => { if (isFig(n)) cheerA(p, t, k); else { p.y = (p.y || 0) + Math.abs(Math.sin(t * 8 + k)) * 1.0; p.wag = t; p.flap = Math.sin(t * 9) * .5 + .3; p.rise = .8; } return p; };
const move = (p, n, A, B, t, t0, t1, k) => { const u = clamp(seg(t, t0, t1), 0, 1); p.x = lerp(A[0], B[0], u); p.z = lerp(A[1], B[1], u); if (u > 0 && u < 1) { p.ry = faceTo(A[0], A[1], B[0], B[1]); if (isFig(n)) walkA(p, t, k, .75, 15); else { p.run = t; p.phase = t * 12; p.y = (p.y || 0) + Math.abs(Math.sin(t * 11 + k)) * .4; p.legs = [Math.sin(t * 13) * .6, -Math.sin(t * 13) * .6]; } } return u; };
const OFF = { vis: false };
const petAt = n => { const o = n.slice(4), s = SPOT[o]; return [s[0] + (s[0] < 0 ? .4 : -.4), s[1] + 4.6]; };
const JOY = [[8.8, 11, 0], [35.4, 38.8], [42.0, 45.4], [49.4, 52.0], [52.8, 57.0], [97.8, 101], [157.0, 160.2]];
const BADC = [1, 6];
const DEF = { ricky: [-9, 3], steve: [-13, -3], botA: [-12, 9], fus: [-17, 4], spider: [-8, -4], mayor: [-19, -3], drag: [-17, 11], pl0: [-22, 7], pl1: [-23, 0],
  kitty: [-5, 6], snaky: [-8, 13], moo: [-13, 14], toast: [-15, 0], aura: [-6, 10] };
const DEFP = n => { const d = DEF[n.slice(4)]; return [d[0] + 3, d[1] + 3]; };
const BADT = { iron: [21, -4, 9], batman: [21, 8, 9], dark0: [17, -8], dark1: [16, -1], dark2: [16, 5], dark3: [17, 12], hack0: [25, -10], hack1: [25, 14] };
const deckAt = (an, r = 5) => [TX + Math.cos(an) * r, TZ + Math.sin(an) * r];
const DECKP = { ricky: -PI * .5, kitty: -PI * .82, moo: -PI * .18, snaky: PI * .98, pet_steve: PI * .02 };
const DECK2 = { steve: [-5.6, 3], spider: [-5.8, -2], mayor: [-3, -5.5], ricky: [-3.2, 5.2] };
const FLING = { moo: [T.hits[0], [-5, 7], [-24, 17]], snaky: [T.hits[1], [-5, 6], [-19, 20]], pet_steve: [T.hits[2], [-5, 5], [-26, 11]], kitty: [T.hits[3], [-6, 6], [-15, 15]] };
const TOASTG = [16, 7], HOVER = [-13, 1, 10], RIDE = V(0, 5.0, -1.9);
const toastSeat = tp => { const v = RIDE.clone().applyAxisAngle(V(1, 0, 0), tp.lean || 0).applyAxisAngle(V(0, 1, 0), tp.ry || 0); return [tp.x + v.x, tp.z + v.z, (tp.y || 0) + (tp.bob || 0) + v.y]; };

// where everybody is on the home island
function homePose(n, t) {
  const a = ACT[n], k = a.k, p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.2, .1], armR: [-.2, .1], legs: [0, 0], vis: true };
  if (n === 'bad') return badPose(p, t);
  if (BADT[n]) return foePose(n, p, t, k);
  if (n === 'toast') return toastPose(p, t, k);
  if (n === 'kitty') { const r = kittyPose(p, t, k); if (r) return r; }
  if (n === 'aura' && t < 124) return OFF;
  const own = n.startsWith('pet_') ? n.slice(4) : n, isPet = !isFig(n), guest = GUESTS.includes(own);
  const home = n === 'snaky' ? [-3.8, -4.0] : n === 'moo' ? [4.8, -3.6] : n === 'kitty' ? [0, -4] : n === 'aura' ? [0, -2.5] : isPet ? petAt(n) : SPOT[n];
  // ---- bedtime
  if (t >= T.night) {
    const bi = BEDS.findIndex(b => b.n === n);
    if (n === 'ricky') { Object.assign(p, { x: 27, z: 3, ry: -PI * .3 }); if (t > 169) p.armR = [-2.4 + Math.sin(t * 5) * .25, .3]; return p; }
    if (bi < 0) return OFF;
    return bedPose(n, p, t, k, bi);
  }
  // ---- the guests go home
  if (t >= T.home) {
    Object.assign(p, { x: home[0], z: home[1] });
    if (guest) { const i = GUESTS.indexOf(own), tl = T.home + i * .18 + (isPet ? .25 : 0); const u = move(p, n, home, PORT, t, tl, tl + 2.6, k); return u >= 1 ? OFF : p; }
    p.ry = .9; if (isPet) { p.wag = t; } else p.armR = [-2.6 + Math.sin(t * 9 + k) * .3, .3]; return p;
  }
  // ---- chapter 4: attack, back into the tower, victory
  if (t >= 124 && t < T.cheer) {
    const D = DEF[n] || DEFP(n); Object.assign(p, { x: D[0], z: D[1], ry: PI / 2 });
    if (t < T.retreat) { p.armL = p.armR = t > 126 ? [-1.0, .4] : [-.3, .1]; p.y = Math.abs(Math.sin(t * 5 + k)) * .15; return p; }
    if (t < T.climb) { const tl = T.retreat + (k * 7 % 9) * .32; const u = move(p, n, D, DOOR, t, tl, tl + 2.4 + (k % 3) * .2, k); return u >= 1 ? OFF : p; }
    if (t < T.runAway) { if (!DECK2[n]) return OFF; const [dx, dz] = DECK2[n]; Object.assign(p, { x: TX + dx, z: TZ + dz, y: DK, ry: PI / 2 }); if (t >= T.climbed) cheerA(p, t, k); else p.armR = [-1.5, .2]; return p; }
    if (n === 'kitty') Object.assign(p, { x: -1, z: 5 });
    return glad(p, n, t, k);
  }
  // ---- up on the tower: the plan, the healing, the thinking
  if (DECKP[n] != null && ((t >= T.deck && t < T.charge) || (t >= T.heal && t < T.idea2 + .2))) {
    const [x, z] = deckAt(DECKP[n]); Object.assign(p, { x, z, y: DK, ry: faceTo(x, z, TX, TZ + 1.5) });
    if (n === 'ricky') { p.armR = t < T.charge ? [-1.5 + Math.sin(t * 4) * .2, .1] : [-1.2, .3]; p.nod = t < T.charge ? .2 : 0; if (t >= T.remember) { p.nod = -.25; p.armR = [-2.3, -.35]; } }
    if (t >= T.heal) { p.hurt = true; if (isPet) { p.nod = .25; p.lie = t < 83.6 && a.type === 'pet' ? 1 : 0; } } else if (isPet) { p.y += Math.abs(Math.sin(t * 5 + k)) * .25; p.wag = t; p.rise = .4; }
    if (n === 'snaky') p.scale = .75;
    return p;
  }
  // ---- the pets fight the bad pet
  if (FLING[n] && t >= T.charge && t < T.heal) {
    const [th, A, B] = FLING[n], i = Object.keys(FLING).indexOf(n), W = [-10 - i * 3, 2 + i * 3.4];
    if (t < th - .45) { move(p, n, [DOOR[0] + i * 1.5, DOOR[1] + 1], W, t, T.charge + i * .18, T.charge + 2.4 + i * .2, k); if (t > T.charge + 2.6 + i * .2) p.ry = PI / 2; return p; }
    if (t < th) { move(p, n, W, A, t, th - .45, th, k); p.ry = PI / 2; p.y += Math.sin(seg(t, th - .45, th) * PI) * 2; return p; }
    const u = seg(t, th, th + .8), c = Math.min(u, 1); Object.assign(p, { x: lerp(A[0], B[0], c), z: lerp(A[1], B[1], c), y: Math.sin(c * PI) * 8, ry: PI / 2, roll: c < 1 ? -c * PI * 2 : 0, blink: true });
    if (c >= 1) { p.lie = 1; p.roll = a.type === 'moo' ? .9 : .15; p.hurt = true; }
    return p;
  }
  // ---- the party
  const [x, z] = home; Object.assign(p, { x, z });
  if (guest) {
    if (t < T.portal && !(t > 990)) return OFF;
    const i = GUESTS.indexOf(own), ta = T.arrive[0] - .3 + i * .55 + (isPet ? .45 : 0); if (t < ta) return OFF;
    if (move(p, n, PORT, home, t, ta, ta + 2.6, k) < 1) return p; p.ry = 0;
  }
  if (n === 'ricky' && t < 21) { if (inn(t, 8.4, 11.6)) p.armR = [-2.6 + Math.sin(t * 8) * .3, .3]; if (inn(t, T.idea, T.portal)) cheerA(p, t, k); if (t < T.portal) { p.z = 2; } else move(p, n, [0, 2], home, t, 17, 18.6, k); if (t >= 18.6) p.ry = 0; }
  if (n === 'ricky' && inn(t, T.challenge, T.enter)) { p.armR = [-1.6 + Math.sin(t * 3) * .25, .4]; p.armL = [-1.0, .5]; }
  if (inn(t, T.donut + .9, T.money + .6) && !isPet) { p.armR = [-1.9, .05]; p.nod = Math.max(0, Math.sin(t * 7 + k)) * .25; }
  if (JOY.some(([j0, j1]) => inn(t, j0, j1)) && !(n === 'ricky' && inn(t, T.win - .2, T.win + 1.6))) glad(p, n, t, k);
  if (n === 'ricky' && inn(t, T.win - .8, 57)) { p.x = 3.2; p.z = 3; if (t < T.win + 1.4) { p.ry = -1.1; p.y = 0; p.armL = p.armR = [-1.7, .1]; } }
  // scared of the bad pet
  if (inn(t, T.crash - .8, T.deck + 12) || inn(t, T.heal, T.toast[0])) { const s = ss(seg(t, T.crash, T.crash + .5)); p.z -= s * 1.6; p.ry = faceTo(p.x, p.z, BADC[0], BADC[1]); if (t >= T.crash) { if (!isPet) { p.armL = p.armR = [-2.3 + Math.sin(t * 14 + k) * .12, .7]; p.lean = -.12; } else { p.lie = a.type === 'pet' ? .5 : 0; p.x += Math.sin(t * 26 + k) * .06; } } else p.nod = -.4; }
  if (inn(t, T.toast[0], T.slice)) { p.ry = faceTo(p.x, p.z, 4, 6); p.armL = p.armR = [-1.4, .5]; }
  if (isPet && !p.wag) p.wag = t * .6;
  return p;
}
function kittyPose(p, t, k) {
  if (t < T.enter) return OFF;
  p.wag = t;
  if (t < 31.2) { move(p, 'kitty', [30, 10], [0, 5], t, T.enter, 31.2, k); return p; }
  if (t < T.fly[0]) { Object.assign(p, { x: 0, z: 5, ry: 0 }); if (t >= T.donut - .3 && t < T.money + 3) { const u = Math.sin((t - T.donut) * 11); p.paw = 1.2 + u * .6; p.paw2 = 1.2 - u * .6; p.lean = -.25; } if (t > T.money + 3) p.y = Math.abs(Math.sin(t * 7)) * .6; return p; }
  if (t < T.land) {   // up, a big loop, and down next to the punching bag
    p.shades = true; p.fly = true; p.scale = 1 + .6 * ss(seg(t, T.fly[0], T.fly[0] + .9)) * (1 - ss(seg(t, T.fly[1], T.land))); const [f0, f1] = T.fly, R0 = 9, C = [0, 21];
    if (t < f0 + .9) { const u = ss(seg(t, f0, f0 + .9)); Object.assign(p, { x: 0, z: 5, y: u * 12, ry: PI / 2, lean: -u * .4 }); return p; }
    if (t < f1) { const an = seg(t, f0 + .9, f1 - .4) * PI * 4, c = Math.min(an, PI * 4); Object.assign(p, { x: C[0] + Math.sin(c) * R0, y: C[1] - Math.cos(c) * R0, z: 5, ry: PI / 2, lean: -c }); return p; }
    const u = ss(seg(t, f1, T.land)); Object.assign(p, { x: lerp(0, 9, u), z: 5, y: 12 * (1 - u * u), ry: PI / 2, lean: .3 * (1 - u) }); return p;
  }
  if (t < T.win - .8) { Object.assign(p, { x: 9, z: 4, ry: PI / 2 });
    for (const c of [...T.claws, T.rip - .02]) { const u = seg(t, c - .22, c + .2); if (u > 0 && u < 1) { p.x += Math.sin(u * PI) * 1.8; p.y = Math.sin(u * PI) * 1.8; p.paw = 1.9; p.paw2 = 1.2; p.lean = -.45; } }
    if (t > T.rip + .5) { p.ry = 0; p.y = Math.abs(Math.sin(t * 8)) * 1.0; } return p; }
  if (t < 57) { Object.assign(p, { x: -1, z: 5, ry: 0, y: 0 }); if (t > T.win + 1) p.y = Math.abs(Math.sin(t * 7)) * .9; return p; }
  if (t >= T.climb && t < T.runAway) {
    const tp = toastPose({ x: 0, z: 0, y: 0 }, t, 0), seat = toastSeat(tp), from = [TX + 4.5, TZ + 5.6];
    if (t < T.climbed) { const u = ss(seg(t, T.climbed - 1.0, T.climbed)); Object.assign(p, { x: lerp(from[0], seat[0], u), z: lerp(from[1], seat[1], u), y: lerp(DK, seat[2], u) + Math.sin(u * PI) * 3, ry: lerp(-PI * .8, PI / 2, u), scale: .85 }); if (t < T.climbed - 1.2) { p.ry = -PI * .8; } return p; }
    const a2 = foePose('iron', { x: 0, z: 0, y: 0 }, T.pounce[0] - .02, 0), b2 = foePose('batman', { x: 0, z: 0, y: 0 }, T.pounce[1] - .02, 0);
    if (t < T.leap) { Object.assign(p, { x: seat[0], z: seat[1], y: seat[2], ry: tp.ry, scale: .85 }); return p; }
    p.shades = false; p.scale = 1; p.fly = true;
    if (t < T.pounce[0]) { const v = arc(V(...[seat[0], seat[2], seat[1]]), V(a2.x - 1.6, a2.y + 3, a2.z), seg(t, T.leap, T.pounce[0]), 2); return Object.assign(p, { x: v.x, y: v.y, z: v.z, ry: PI / 2, lean: .1 }); }
    if (t < T.pounce[1]) { const v = arc(V(a2.x - 1.6, a2.y + 3, a2.z), V(b2.x - 1.6, b2.y + 3, b2.z), ss(seg(t, T.pounce[0] + .25, T.pounce[1])), 3); return Object.assign(p, { x: v.x, y: v.y, z: v.z, ry: PI / 4, paw: 1.8, lean: seg(t, T.pounce[0] + .25, T.pounce[1]) * PI * 2 }); }
    const v = arc(V(b2.x - 1.6, b2.y + 3, b2.z), V(-1, 0, 5), ss(seg(t, T.pounce[1] + .2, T.pounce[1] + 1.0)), 4); p.fly = t < T.pounce[1] + 1; return Object.assign(p, { x: v.x, y: v.y, z: v.z, ry: PI / 2 });
  }
  return null;
}
function toastPose(p, t, k) {
  p.flap = Math.sin(t * 3) * .15;
  if (t < T.toast[0]) return OFF;
  const fly = () => { p.flap = Math.sin(t * 16) * .9; };
  if (t < T.toast[1]) { const u = ss(seg(t, T.toast[0], T.toast[1])); Object.assign(p, { x: lerp(38, TOASTG[0], u), z: lerp(-18, TOASTG[1], u), y: 28 * (1 - u) + Math.sin(u * PI) * 3, ry: -PI / 2 + (1 - u) * .5, lean: .25 * (1 - u) }); fly(); return p; }
  if (t < 101) {
    Object.assign(p, { x: TOASTG[0], z: TOASTG[1], ry: -PI / 2 });
    if (inn(t, T.toast[1], T.fire[0])) { p.nod = -.25; p.armL = p.armR = [-1.2, .5]; p.flap = .5; }
    if (inn(t, T.fire[0] - .4, T.fire[1] + .1)) { p.lean = .12; p.nod = .1; p.flap = .4; }
    if (t >= T.slice - .9) { const u = ss(seg(t, T.slice - .35, T.slice + .3)); p.x = lerp(TOASTG[0], -13, u); p.y = Math.sin(seg(t, T.slice - .9, T.slice + .7) * PI) * 3.4; p.lean = .5 * Math.sin(seg(t, T.slice - .9, T.slice + .7) * PI); p.flap = 1.1; p.roll = Math.sin(u * PI) * .5; }
    if (t >= T.slice + .8) { p.ry = .3; p.x = -13; p.y = Math.abs(Math.sin(t * 7)) * .7; p.lean = 0; p.roll = 0; p.armL = p.armR = [-2.2, .5]; p.flap = Math.sin(t * 9) * .6; }
    return p;
  }
  if (t < T.climb) { const D = DEF.toast; Object.assign(p, { x: D[0], z: D[1], ry: PI / 2 }); if (t >= T.retreat) { const u = ss(seg(t, T.retreat + .4, T.climb - .6)); Object.assign(p, { x: lerp(D[0], TX + 1, u), z: lerp(D[1], TZ + 2.5, u), y: DK * u + Math.sin(u * PI) * 6 }); fly(); } return p; }
  const A = [TX + 1.5, TZ + 2.6, DK];
  if (t < T.runAway) {
    const u = ss(seg(t, T.launch, T.launch + 1.0)); Object.assign(p, { x: lerp(A[0], HOVER[0], u), z: lerp(A[1], HOVER[1], u), y: lerp(A[2], HOVER[2], u) + Math.sin(u * PI) * 4, ry: PI / 2 });
    if (t >= T.launch - .4) fly(); if (u >= 1) { p.y += Math.sin(t * 4) * .5; } if (inn(t, T.fire2[0] - .2, T.fire2[1])) { p.nod = .3; } return p;
  }
  if (t < T.night) { const H = t < T.cheer ? [-13, 1] : [-13.5, 1]; Object.assign(p, { x: H[0], z: H[1], ry: t < T.cheer ? PI / 2 : .3 }); p.y = Math.abs(Math.sin(t * 7)) * .8 * (t < T.home ? 1 : 0); p.flap = Math.sin(t * 9) * .6; p.armL = p.armR = [-2.0, .5]; return p; }
  return bedPose('toast', p, t, k, 2);
}
function bedPose(n, p, t, k, bi) {
  const b = BEDS[bi], order = [0, 1, 5, 4, 2, 3].indexOf(bi), tb = T.beds + .2 + order * .75, S0 = [b.x + (bi % 2 ? 1 : -1), 16 + (bi % 3) * 1.2];
  Object.assign(p, { x: S0[0], z: S0[1], ry: 0 });
  const ty = ACT[n].type;
  if (t < tb) { p.nod = .25 + Math.sin(t * 1.6 + k) * .2; p.blink = Math.sin(t * 1.6 + k) > .1; p.roll = Math.sin(t * 1.2 + k) * .06; p.wag = 0; if (n === 'snaky') p.coil = 0; return p; }
  const u = ss(seg(t, tb, tb + .9)), Y = 2.0, B = { pet: [b.x, 6.6, Y], snake: [b.x, 6.8, Y], moo: [b.x, 6.0, Y], toast: [b.x, 2.6, Y + .6] }[ty];
  Object.assign(p, { x: lerp(S0[0], B[0], u), z: lerp(S0[1], B[1], u), y: B[2] * u + Math.sin(u * PI) * 3.5 });
  if (u > .7) p.blink = true; const v = ss(seg(t, tb + .8, tb + 1.5)), br = Math.sin(t * 2.2 + k) * .02;
  if (ty === 'pet') { p.lie = v; p.scale = 1 + br; } else if (ty === 'snake') { p.coil = v; p.scale = lerp(1, .74, u) + br; } else if (ty === 'moo') { p.nod = .35 * v; p.scale = 1 + br; }
  else { p.lean = u * 1.42; p.nod = -1.25 * u; p.scale = lerp(1, .92, u) + br; p.flap = -.6 * u; }
  return p;
}
function badPose(p, t) {
  if (t < T.crash - .8 || t >= 101) return OFF;
  const [x, z] = BADC; Object.assign(p, { x, z, ry: 0, jaw: .25 + Math.max(0, Math.sin(t * 6)) * .25, flap: Math.sin(t * 4) * .3 });
  if (t < T.crash) { const u = seg(t, T.crash - .8, T.crash); p.y = 44 * (1 - u * u); p.flap = 1; return p; }
  if (t < T.toTable) { p.look = Math.sin(t * 1.8) * .5; p.squash = Math.sin(clamp(seg(t, T.crash, T.crash + .4), 0, 1) * PI) * .5; if (inn(t, 61.4, 64.2)) { p.jaw = .75; p.look = Math.sin(t * 24) * .04; p.lean = .08; } return p; }
  const TB = [-9, 7];
  if (t < T.charge) { const u = clamp(seg(t, T.toTable, T.toTable + 1), 0, 1); p.x = lerp(x, TB[0], u); p.z = lerp(z, TB[1], u); p.ry = -PI / 2; if (u < 1) p.run = t; else { p.lean = .12; const c = T.chomps.some(c => inn(t, c - .25, c)); p.nod = c ? .35 : .05; p.jaw = c ? .9 : Math.max(0, Math.sin(t * 18)) * .4; p.ry = -PI / 2 - .25; } return p; }
  { const u = clamp(seg(t, T.charge + .3, T.charge + 1.3), 0, 1); p.x = lerp(TB[0], x, u); p.z = lerp(TB[1], z, u); p.ry = u < 1 && u > 0 ? PI / 2 : -PI / 2; if (u > 0 && u < 1) p.run = t; }
  if (t < T.toast[0]) { for (const h of T.hits) { const u = seg(t, h - .2, h + .25); if (u > 0 && u < 1) { p.lean = .3 * Math.sin(u * PI); p.x -= Math.sin(u * PI) * 2.4; p.look = Math.sin(u * PI * 2) * .9; p.jaw = .8; } } if (t > T.hits[3] + .4) { p.lean = -.2; p.jaw = .9; p.flap = Math.sin(t * 8) * .8; } return p; }
  p.ry = PI / 2; p.jaw = .5;
  if (t < T.fire[0]) return p;
  const u = seg(t, T.fire[0] + .2, T.fire[1]); p.heat = clamp(u * 2, 0, 1) * (1 - clamp(seg(t, T.fire[1], T.slice), 0, 1)); p.char = ss(clamp(u, 0, 1)); p.squash = ss(clamp(seg(t, T.fire[0] + 1.4, T.fire[1] + .4), 0, 1)) * .75; p.look = u < 1 ? Math.sin(t * 20) * .3 : 0; p.nod = u >= 1 ? .4 : 0;
  p.split = ss(clamp(seg(t, T.slice, T.slice + .6), 0, 1)); if (p.split) { p.squash = .35; p.flap = 0; p.nod = .3; p.jaw = .6; }
  return p;
}
function foePose(n, p, t, k) {
  const flyer = n === 'iron' || n === 'batman', B = BADT[n];
  // first they only drop off their bad pet
  if (flyer && inn(t, 57.4, 64.4)) { const sx = n === 'iron' ? -1 : 1, u = ss(seg(t, 57.4, 58.6)); Object.assign(p, { x: sx * 8, z: -20 - (1 - u) * 24, y: 17 + (1 - u) * 14 + Math.sin(t * 2.5 + k) * .4, ry: 0, armL: [-1.4, .5], armR: [-1.4, .5] }); return p; }
  if (t < T.attack - .6 || t > T.runAway + 3.4) return OFF;
  const X0 = 47, u = clamp(seg(t, T.attack + (k % 3) * .15, T.attack + 3 + (k % 3) * .15), 0, 1), w = clamp(seg(t, T.retreat + .4, T.climb - .4), 0, 1), adv = 12;
  Object.assign(p, { x: lerp(X0, B[0], u) - w * adv, z: B[1], y: (B[2] || 0) + (flyer ? Math.sin(t * 2.5 + k) * .4 : 0), ry: -PI / 2, armL: [-.6, .3], armR: [-1.5, .1] });
  if (((u > 0 && u < 1) || (w > 0 && w < 1)) && !flyer) { walkA(p, t, k, .7, 13); p.armR = [-1.5, .1]; }
  if (flyer && (u < 1 || (w > 0 && w < 1))) p.lean = .35;
  if (inn(t, T.fire2[0] + .3, T.runAway) && !flyer) { p.armL = p.armR = [-2.7, .5]; p.y += Math.abs(Math.sin(t * 12 + k)) * 1.2; p.x += seg(t, T.fire2[0] + .3, T.runAway) * 4; p.lean = -.15; }
  if (inn(t, T.fire2[0] + .3, T.pounce[0]) && flyer) p.x += ss(seg(t, T.fire2[0] + .3, T.fire2[1])) * 2;
  if (flyer) { const h = n === 'iron' ? T.pounce[0] : T.pounce[1]; if (t >= h) { const f = clamp(seg(t, h, h + .7), 0, 1); p.x += 2 + f * 4; p.y = lerp(B[2], 0, f * f); p.lean = -.9 * Math.sin(f * PI) - .15; p.armL = p.armR = [-2.7, .8]; p.legs = [-.6, .4]; } }
  if (t >= T.runAway) { const s = [p.x, p.z]; p.lean = 0; p.y = 0; move(p, n, s, [56, s[1]], t, T.runAway + (k % 4) * .12, T.runAway + 3 + (k % 4) * .1, k); p.armL = p.armR = [-2.7, .5]; if (p.x > 48) return OFF; }
  return p;
}
// ============ away scenes ============
const abs = (v, o) => ({ x: v.x, y: v.y + (o.y || 0), z: v.z, ...o, ...{ y: v.y + (o.y || 0) } });
const HIDDEN = { x: 0, y: -500, z: -900, vis: false };
function away(t) {
  const on = (f, p) => f.pose(p ? { ...p, blink: p.blink || blink(t, f.root.id % 17) } : HIDDEN);
  // Bed Wars for pets
  const bw = inn(t, T.bw[0] - .2, T.bw[1]);
  if (bw) {
    const run = (f, z, x1, d) => { const u = clamp(seg(t, T.bw[0] + .5 + d, T.bedHit - .7 + d * .6), 0, 1), x = lerp(-14, x1, u); return [x, z, u]; };
    { const [x, z, u] = run(bwK, 0, 11, 0), j = seg(t, T.bedHit - .7, T.bedHit); let p;
      if (j <= 0) p = abs(Bq(x, z), { ry: PI / 2, run: u > 0 && u < 1 ? t : undefined, y: Math.abs(Math.sin(t * 11)) * .4 }); else if (j < 1) p = abs(Bq(lerp(11, 18, j), 0), { ry: PI / 2, y: Math.sin(j * PI) * 5, fly: true }); else p = abs(Bq(18, 0), { ry: 0, y: Math.abs(Math.sin(t * 8)) * 1.2, wag: t }); on(bwK, p); }
    { const [x, z, u] = run(bwP, 1.2, 10, .5); on(bwP, abs(Bq(x, z + (u >= 1 ? 1.5 : 0)), { ry: u < 1 ? PI / 2 : .4, run: u > 0 && u < 1 ? t : undefined, y: Math.abs(Math.sin(t * 9)) * .5, wag: t })); }
    bwE.forEach((f, i) => { const s = t >= T.bedHit - .5; on(f, abs(Bq(14 + i * 6, i ? 5.5 : -5), { ry: s ? faceTo(14 + i * 6, i ? 5.5 : -5, 18, 0) : -PI / 2, y: s ? Math.abs(Math.sin(t * 14 + i)) * .5 : 0, lie: s ? 0 : 0 })); });
    [[bwRicky, -19, -4.5], [bwSteve, -15, -5.5]].forEach(([f, x, z], i) => { const p = abs(Bq(x, z), { ry: PI / 3, armL: [-.4, .2], armR: [-1.6, .1] }); if (t > T.bedHit) cheerA(p, t, i); on(f, p); });
  } else [bwK, bwP, ...bwE, bwRicky, bwSteve].forEach(f => on(f));
  bedR.visible = !(bw && t >= T.bedHit);
  // the vine area and the race share Ricky and the aura pet
  let pA = null, aA = 0, aR = 0; streak.visible = false;
  if (inn(t, T.vine[0] - .1, T.vine[1])) {
    const u = clamp(seg(t, T.vine[0], T.vine[0] + 2.4), 0, 1), p = abs(S(lerp(-20, -6, u), 3), { ry: u < 1 ? PI / 2 : 1.35, armL: [-.3, .1], armR: [-.3, .1] });
    if (u < 1) walkA(p, t, 0, .6, 11); else if (t < T.give) { p.armL = p.armR = [-1.7, .5]; } else { p.ry = .5; cheerA(p, t, 0); }
    on(vR, p);
    const v = ss(seg(t, T.found - 1.0, T.found)); pA = abs(S(lerp(9, 2, v), lerp(-8, 3, v)), { ry: lerp(0, -1.1, v), y: Math.sin(v * PI) * 3 + (v >= 1 ? Math.abs(Math.sin(t * 5)) * .5 : 0), wag: t }); if (v <= 0) pA.vis = true;
    aA = .35 + .65 * v; aR = ss(seg(t, T.give, T.give + .6));
  } else if (inn(t, T.race[0], T.race[1])) {
    const s = clamp(seg(t, T.step, T.step + .35), 0, 1), x0 = -40, x1 = 42, x = lerp(x0, x1, s), z = -6;
    const p = abs(K(x, z), { ry: PI / 2, armL: [-.8, .2], armR: [.6, .2], lean: t < T.step ? .2 : 0, legs: t < T.step ? [-.4, .4] : [0, 0] });
    if (s > 0 && s < 1) { p.legs = [-1.4, 1.2]; p.lean = .35; p.y += 1; } if (s >= 1) { p.ry = -.2; p.lean = 0; cheerA(p, t, 0); }
    on(vR, p); aR = 1; aA = 1;
    const s2 = clamp(seg(t, T.step + .1, T.step + .45), 0, 1); pA = abs(K(lerp(x0 + 1, x1 + 1, s2), z + 4.6), { ry: s2 >= 1 ? -.2 : PI / 2, fly: s2 > 0 && s2 < 1, y: s2 >= 1 ? Math.abs(Math.sin(t * 8)) * 1.2 : 0, wag: t });
    if (s > 0) { streak.position.copy(K(x, z)); streak.set((x - x0) * (1 - seg(t, T.step + .7, T.step + 1.5)), 1 - seg(t, T.step + .7, T.step + 1.5)); }
  } else on(vR);
  on(vA, pA);
  auraP.visible = aA > 0; if (pA) { auraP.position.set(pA.x, pA.y + 2.4, pA.z); auraP.set(t, aA); }
  auraR.visible = aR > 0; if (aR) { auraR.position.copy(vR.root.position).add(V(0, 4, 0)); auraR.set(t, aR); }
  const rc = inn(t, T.race[0], T.race[1]);
  riv.forEach((f, i) => { if (!rc) return on(f); const g0 = T.go + .2 + i * .1, x = -40 - i * .5 + Math.max(0, t - g0) * (7 + i * .6), z = 3 + i * 3.3; const p = abs(K(x, z), { ry: PI / 2, armL: [-.8, .2], armR: [.6, .2], lean: .2 }); if (t > g0) walkA(p, t, i, .9, 17); on(f, p); });
  rivP.forEach((f, i) => { if (!rc) return on(f); const g0 = T.go + .3 + i * .1, x = -36 + Math.max(0, t - g0) * (7.2 + i * .5); on(f, abs(K(x, 4.6 + i * 3.6), { ry: PI / 2, run: t > g0 ? t : undefined })); });
}

// ============ state ============
const W3 = p => { if (p.vis === false) return HIDDEN; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const LOOPN = (i, n) => i / n;
function state(t0) {
  const t = q(t0), st = shotAt(t0);
  const night = t >= T.night ? 1 : 0;
  setDusk(set, scene, night ? 1 : .25); set.sky.key.color.set('#fff4e8'); if (!night) { set.sky.key.intensity = 2.3; set.sky.softKey.intensity = 3.2; } if (night) { set.sky.key.intensity = .9; set.sky.key.color.set('#9ab0ff'); set.sky.softKey.intensity = 2; }
  scene.environmentIntensity = night ? .22 : .42; HL.forEach(l => l.intensity = l.userData.i * (night ? .3 : 1));
  dsky.visible = !night; nsky.visible = !!night;
  flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * 3 + i) * .25);
  Object.entries(ACT).forEach(([n, a]) => { const p = W3(homePose(n, t)); a.f.pose({ ...p, blink: p.blink || blink(t, a.k) }); });
  away(t); lids.forEach(m => m.visible = t > T.beds + .2 + 4 * .75 + .7);
  // the party things
  strings.forEach((s, i) => s.children.forEach((b, j) => { if (b.geometry?.type === 'SphereGeometry') b.scale.setScalar(.8 + .4 * ((Math.floor(t0 * 4) + j + i) % 3 === 0)); }));
  const ground = t < 124 || t >= T.cheer && t < T.night; table.visible = t < 101; steaks.forEach((s, i) => s.visible = t < T.chomps[3 - i]);
  void ground; BEDS.forEach((b, i) => { b.o.visible = !!night; const order = [0, 1, 5, 4, 2, 3].indexOf(i); b.o.blanket.position.y = (b.n === 'toast' ? 1.9 : 1.3) * ss(seg(t, T.beds + 1.0 + order * .75, T.beds + 1.6 + order * .75)); b.o.blanket.position.z = (1 - ss(seg(t, T.beds + 1.2 + order * .75, T.beds + 1.9 + order * .75))) * -1.6; b.o.blanket.scale.z = lerp(.35, 1, ss(seg(t, T.beds + 1.2 + order * .75, T.beds + 1.9 + order * .75))); });
  bag.visible = t < T.crash - 2; bag.piv.visible = t < T.rip; bag.piv.rotation.z = T.claws.reduce((s, c) => s + (t > c ? Math.sin((t - c) * 11) * Math.exp(-(t - c) * 2.5) * .35 : 0), 0);
  bagBits.forEach((b, i) => { const u = t0 - T.rip; b.visible = u > 0 && t < T.crash - 2; if (!b.visible) return; const an = hash(i) * PI * 2, sp = 5 + hash(i + 50) * 9, vy = 9 + hash(i + 90) * 12, y0 = 4 + hash(i + 20) * 5, y = Math.max(.1, y0 + vy * u - 17 * u * u), tl = y > .1 ? u : (vy + Math.sqrt(vy * vy + 68 * y0)) / 34, l = Math.min(u, tl); b.position.copy(N(14 + Math.cos(an) * sp * l, 3 + Math.abs(Math.sin(an)) * sp * l * .8, y)); b.rotation.set(l * 6 + i, l * 5, y > .1 ? l * 4 : 0); if (y <= .1) b.rotation.set(0, i, 0); });
  { const u = ss(seg(t, T.win, T.win + .8)), on = inn(t, T.prize - 5.8, 57); trophy.visible = on; tped.visible = on; const A = N(-7, 2, 3), B = N(1.4, 6.6, 0); trophy.position.copy(arc(A, B, u, 6)); trophy.rotation.y = t0 * 1.2; if (t > T.win + .8) trophy.position.y = NY + Math.abs(Math.sin(t0 * 3)) * .3; }
  const pOn = Math.max(ss(seg(t, T.portal - .4, T.portal + .2)) * (1 - ss(seg(t, 21.0, 21.6))), ss(seg(t, T.home - .6, T.home)) * (1 - ss(seg(t, 163.6, 164))));
  portal.root.visible = pOn > 0; portal.root.scale.setScalar(Math.max(pOn, .001)); portal.disk.rotation.z = -t0 * 2;
  Object.values(ACT).forEach(a => a.f.root.updateMatrixWorld(true));
  const headW = n => ACT[n].f.head.getWorldPosition(V());
  // donuts and money
  dnt.forEach((d, i) => { const n = ['ricky', ...OW.map(o => o[0])][i], tt = T.donut + i * .17; const on = inn(t0, tt, T.fly[0]); d.visible = on; if (!on) return; const h = ACT[n].f.arms[1].hand.getWorldPosition(V()).add(V(0, .3, .5)), u = clamp(seg(t0, tt, tt + .8), 0, 1); d.position.copy(arc(N(0, 6.5, 4), h, u, 6)); d.rotation.set(0, u < 1 ? t0 * 9 : 0, 0); });
  bills.forEach((b, i) => { const tt = T.money + (i % 22) * .09 + (i > 21 ? .6 : 0), u = seg(t0, tt, tt + 2.6), on = u > 0 && t0 < T.fly[0]; b.visible = on; if (!on) return; const an = hash(i * 1.3) * PI * 2, r = 6 + hash(i + 7) * 17, X = Math.cos(an) * r, Z = -4 + Math.sin(an) * 9, c = Math.min(u, 1); const v = arc(N(0, 6.5, 4), N(X, Z, .1), c, 13 + hash(i) * 6); b.position.copy(v); if (c < 1) b.rotation.set(t0 * 5 + i, t0 * 4 + i, Math.sin(t0 * 6 + i)); else b.rotation.set(0, i, 0); });
  // sauce drips from the bad pet
  drips.forEach((d, i) => { const on = inn(t0, T.crash + .4, T.toast[0]) && ACT.bad.f.root.visible; d.visible = on; if (!on) return; const ph = ((t0 * 1.1 + i / 6) % 1), m = V((i % 3 - 1) * .5, -.3, 2.2); ACT.bad.f.head.localToWorld(m); d.position.copy(m); const y0 = m.y, gy = NY + .12; d.position.y = lerp(y0, gy, ph * ph); d.scale.set(ph > .9 ? 2 : .8, ph > .9 ? .3 : 1.2, ph > .9 ? 2 : .8); });
  // dragon fire
  const f1 = ss(seg(t0, T.fire[0], T.fire[0] + .2)) * (1 - ss(seg(t0, T.fire[1] - .2, T.fire[1]))), f2 = ss(seg(t0, T.fire2[0], T.fire2[0] + .2)) * (1 - ss(seg(t0, T.fire2[1] - .2, T.fire2[1])));
  const mouth = ACT.toast.f.head.localToWorld(V(0, .7, 2.6));
  if (f1 > 0) fire1.update(mouth, N(BADC[0] + 1.5, BADC[1], 3.2 - 2 * seg(t0, T.fire[0] + 1, T.fire[1])), f1, t0); else if (f2 > 0) fire1.update(mouth, N(9, lerp(-9, 13, seg(t0, T.fire2[0], T.fire2[1])), 1), f2, t0); else fire1.update(V(), V(1, 0, 0), 0);
  fxLight.intensity = 320 * Math.max(f1, f2) * (1 + .2 * Math.sin(t0 * 40)); fxLight.position.copy(f2 > 0 ? N(4, 10, 14) : N(7, 14, 11));
  confetti.update(t0, t0 < 100 ? T.win : t0 < 150 ? 124 : T.cheer - .6, inn(t0, T.win, 57) || inn(t0, T.cheer - .6, T.home + 1), N(0, -2, 0));
  puffs.update(t);
  void headW; return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  T.claws.forEach(c => pf(c, N(12.5, 4, 6), 8, '#f4f4f1', .9)); pf(T.rip, N(14, 3, 6), 26, '#e8cf8a', 2.2); pf(T.land, N(9, 5, .5), 12, '#e8e8e8', 1.3);
  for (let i = 0; i < 26; i++) { const c = i / 26 * PI * 4; pf(T.fly[0] + .9 + i / 26 * (T.fly[1] - T.fly[0] - 1.3), N(Math.sin(c) * 9, 4, 21 - Math.cos(c) * 9), 4, i % 2 ? '#ffd23a' : '#7ff0ff', .7); }
  pf(T.crash, N(BADC[0], BADC[1], .5), 30, '#c98a6a', 2.6); T.chomps.forEach((c, i) => pf(c, N(-12.6 - i * 2.9, 4.4, 4), 8, '#8a3a22', .8));
  T.hits.forEach(h => pf(h, N(-4, 6, 4), 16, '#ffd23a', 1.6)); Object.values(FLING).forEach(([h, , B]) => pf(h + .8, N(B[0], B[1], .5), 12, '#e8e8e8', 1.3));
  pf(T.toast[1], N(TOASTG[0], TOASTG[1], .5), 20, '#e8e8e8', 1.9); pf(T.fire[1], N(BADC[0], BADC[1], 1), 26, '#55595c', 2.2); pf(T.slice, N(BADC[0], BADC[1], 3), 26, '#ffd23a', 2);
  pf(T.bedHit, Bq(18, 0, 2), 26, '#e4231b', 2); pf(T.found, S(2, 3, 2), 16, '#7ff0ff', 1.4); pf(T.give + .2, S(-6, 3, 4), 20, '#7ff0ff', 1.7); pf(T.step, K(-40, -6, 1), 24, '#f4f4f1', 2); pf(T.step + .4, K(42, -6, 1), 20, '#7ff0ff', 2);
  pf(T.climbed, N(TX, TZ + 2, DK + 6), 12, '#ffd23a', 1.1); [0, .7, 1.4].forEach((d, i) => pf(T.fire2[0] + .4 + d, N(9, -7 + i * 8, 1), 18, '#ff9a3a', 1.8));
  pf(T.pounce[0], N(11, -4, 11), 20, '#ffd23a', 1.8); pf(T.pounce[1], N(11, 8, 11), 20, '#ffd23a', 1.8); pf(T.pounce[0] + .7, N(17, -4, 1), 14, '#e8e8e8', 1.4); pf(T.pounce[1] + .7, N(17, 8, 1), 14, '#e8e8e8', 1.4);
}

// ============ camera ============
const Kc = v => V(KP.x + v.x, KY + v.y, KP.z + v.z), Sc = v => V(SH.x + v.x, SHY + v.y, SH.z + v.z), Bc = v => V(BWp.x + v.x, BY0 + v.y, BWp.z + v.z);
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 46, focus = null, aper = 20, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .25) => list.some(h => inn(t, h, h + d)) ? a : 0;
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 8.2)); pos = Nc(0, 60, 116).lerp(Nc(0, 24, 58), w); look = Nc(0, 5, -8); fov = 44; focus = Nc(0, 4, 0); aper = 15; span = 80; break; }
    case 'invite': pos = L(Nc(4, 8, 24), Nc(2, 8, 20)); look = Nc(0, 6, 0); focus = Nc(0, 5, 2); aper = 25; break;
    case 'arrive': pos = L(Nc(8, 14, 30), Nc(2, 15, 32)); look = L(Nc(20, 4, -2), Nc(8, 4, -6)); focus = Nc(16, 4, 0); aper = 12; span = 60; break;
    case 'challenge': pos = L(Nc(0, 13, 36), Nc(0, 12, 31)); look = Nc(0, 5, -5); focus = Nc(0, 4, -5); aper = 12; span = 55; break;
    case 'donuts': pos = L(Nc(9, 9, 25), Nc(6, 9, 24)); look = Nc(0, 4.5, -2); focus = Nc(0, 3, 3); aper = 14; span = 50; break;
    case 'money': pos = L(Nc(-6, 13, 30), Nc(-3, 14, 31)); look = Nc(0, 7, -3); focus = Nc(0, 4, 0); aper = 12; span = 50; break;
    case 'fly': pos = L(Nc(-7, 11, 34), Nc(-3, 11, 36)); look = Nc(0, 18, 2); fov = 50; focus = Nc(0, 18, 5); aper = 12; span = 55; break;
    case 'bag': pos = L(Nc(8, 9, 26), Nc(9, 9, 25)); look = Nc(11, 5.5, 2); focus = Nc(12, 5, 4); aper = 25; shake = sk([T.rip], .4, .35); break;
    case 'win': pos = L(Nc(0, 9, 25), Nc(0, 9, 22)); look = Nc(0, 5, 1); focus = Nc(0, 4, 5); aper = 20; break;
    case 'crash': pos = L(Nc(0, 13, 38), Nc(0, 11, 34)); look = Nc(0, 8, -4); focus = Nc(0, 6, 3); aper = 12; span = 55; shake = sk([T.crash], .5, .7); break;
    case 'badface': pos = L(Nc(6, 6, 27), Nc(4, 6, 24.5)); look = Nc(1, 6.6, 6); focus = Nc(1, 6, 9); aper = 30; span = 40; shake = .08; break;
    case 'steak': pos = L(Nc(-8, 11, 26), Nc(-10, 10, 24)); look = Nc(-13, 4.5, 5); focus = Nc(-12, 5, 6); aper = 22; span = 40; shake = sk(T.chomps, .15, .15); break;
    case 'plan': case 'heal': case 'think': pos = L(Nc(TX + 5, DK + 11, TZ + 19), Nc(TX + 4, DK + 10.5, TZ + 18)); if (name === 'think') pos = L(Nc(TX + 1, DK + 7, TZ + 15), Nc(TX + 1, DK + 7, TZ + 13)); look = Nc(TX, DK + (name === 'think' ? 6 : 3.5), TZ - 1); fov = 42; focus = Nc(TX, DK + 3, TZ); aper = 35; span = 30; break;
    case 'charge': pos = L(Nc(-10, 12, 33), Nc(-8, 11, 31)); look = Nc(-9, 4, 2); focus = Nc(-12, 3, 3); aper = 15; break;
    case 'beat': pos = L(Nc(-9, 13, 33), Nc(-10, 13, 34)); look = Nc(-9, 5, 6); focus = Nc(-7, 4, 7); aper = 14; shake = sk(T.hits, .25, .35); break;
    case 'toastIn': pos = L(Nc(13, 9, 33), Nc(12, 9, 30)); look = L(Nc(18, 14, -2), Nc(10, 5.5, 5)); focus = Nc(14, 6, 5); aper = 14; shake = sk([T.toast[1]], .3, .3); break;
    case 'fire': pos = L(Nc(8, 9, 29), Nc(7, 9, 27)); look = Nc(8, 4.6, 5); focus = Nc(8, 4, 6); aper = 20; shake = inn(t, T.fire[0], T.fire[1]) ? .15 : 0; break;
    case 'slice': pos = L(Nc(-2, 9, 27), Nc(-3, 9, 25)); look = Nc(-3, 4.5, 4); focus = Nc(0, 4, 6); aper = 18; shake = sk([T.slice], .3, .4); break;
    case 'bw': pos = Bc(L(V(-3, 13, 30), V(6, 11, 27))); look = Bc(L(V(0, 2.5, 0), V(10, 2.5, 0))); focus = Bc(V(8, 3, 0)); aper = 15; span = 40; break;
    case 'vine': pos = Sc(L(V(-5, 7, 25), V(-2, 6.5, 19))); look = Sc(L(V(-4, 6, -2), V(-1.5, 5, 0))); focus = Sc(V(-2, 4, 3)); aper = 20; span = 40; break;
    case 'race1': pos = Kc(L(V(-14, 9, 4), V(-19, 8, 3))); look = Kc(V(-39, 4, 1.5)); focus = Kc(V(-39, 4, 0)); aper = 20; span = 45; break;
    case 'race2': { const w = eio(clamp(seg(t, T.step - .05, T.step + .6), 0, 1)); pos = Kc(V(-14, 13, 33).lerp(V(60, 9, 15), w)); look = Kc(V(-28, 3, -2).lerp(V(41, 5.5, -3), w)); focus = look; aper = 14; span = 60; break; }
    case 'attack': pos = L(Nc(4, 16, 42), Nc(4, 14, 38)); look = Nc(5, 5, 0); focus = Nc(6, 4, 2); aper = 10; span = 62; break;
    case 'faces': pos = L(Nc(-2, 5.5, 14), Nc(-1, 5.5, 13)); look = Nc(20, 7.5, 1); focus = Nc(18, 6, 1); aper = 18; break;
    case 'retreat': pos = L(Nc(-6, 17, 30), Nc(-12, 18, 26)); look = L(Nc(-14, 3, 0), Nc(-22, 8, -8)); focus = Nc(-18, 4, -2); aper = 12; span = 60; break;
    case 'combo': pos = L(Nc(TX + 12, DK + 10, TZ + 26), Nc(TX + 11, DK + 10, TZ + 24)); look = Nc(TX + 1, DK + 6.8, TZ + 1); fov = 42; focus = Nc(TX + 1, DK + 4, TZ + 3); aper = 30; span = 30; break;
    case 'fire2': pos = L(Nc(-6, 17, 34), Nc(-4, 16, 33)); look = Nc(0, 8, 0); focus = Nc(0, 7, 1); aper = 10; span = 60; break;
    case 'pounce': pos = L(Nc(0, 13, 36), Nc(4, 12, 34)); look = L(Nc(1, 10, 1), Nc(7, 8.5, 1)); focus = Nc(9, 8, 2); aper = 14; shake = sk(T.pounce, .3, .45); break;
    case 'run': pos = L(Nc(8, 13, 36), Nc(6, 14, 38)); look = Nc(12, 4, 0); focus = Nc(10, 4, 2); aper = 10; span = 62; break;
    case 'cheer': pos = L(Nc(0, 13, 36), Nc(0, 12, 33)); look = Nc(0, 5, -5); focus = Nc(0, 4, -5); aper = 12; span = 55; break;
    case 'bye': pos = L(Nc(4, 14, 32), Nc(8, 15, 34)); look = L(Nc(8, 4, -4), Nc(20, 4, -2)); focus = Nc(16, 4, -2); aper = 12; span = 60; break;
    case 'sleepy': pos = L(Nc(-3, 8, 38), Nc(-1, 8, 36)); look = Nc(0, 3.5, 10); focus = Nc(0, 3, 15); aper = 16; span = 45; break;
    case 'beds': pos = L(Nc(0, 14, 34), Nc(0, 11.5, 28)); look = Nc(0, 2.5, 6); focus = Nc(0, 3, 9); aper = 14; span = 45; break;
    case 'endcard': pos = Nc(0, 11.5, 28).lerp(Nc(0, 30, 62), eio(u)); look = Nc(0, 2.5, 6).lerp(Nc(0, 12, -6), eio(u)); focus = Nc(0, 3, 9); aper = 10; span = 60; break;
    default: pos = Nc(0, 18, 50); look = Nc(0, 5, 0);
  }
  if (shake > 0) { const fr = Math.floor(t * 24); pos.add(V(hash(fr) - .5, hash(fr + 99) - .5, 0).multiplyScalar(shake * .9)); }
  camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  const k = set.key, fc = focus || look;
  k.target.position.copy(fc); k.position.copy(fc).add(V(-60, 110, 50)); k.target.updateMatrixWorld();
  Object.assign(k.shadow.camera, { left: -span, right: span, top: span, bottom: -span }); k.shadow.camera.updateProjectionMatrix();
  post.dof.focus = camera.position.distanceTo(fc); post.dof.aper = aper; post.dof.maxCoc = 16;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 18', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const headOf = (n, dy = 9.4) => ACT[n].f.root.position.clone().add(V(0, dy, 0));
const AWARD = [['KINDEST', '#ff4f8b', T.donut + .4], ['COOLEST', '#1d8ac9', T.fly[1] - 1.2], ['STRONGEST', '#e4731b', T.rip + .3]];
function awardIcon(i, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#fff';
  if (i === 0) { g.beginPath(); g.moveTo(0, 26); g.bezierCurveTo(-48, -8, -26, -42, 0, -18); g.bezierCurveTo(26, -42, 48, -8, 0, 26); g.fill(); }
  if (i === 1) { g.beginPath(); g.roundRect(-40, -14, 34, 28, 9); g.roundRect(6, -14, 34, 28, 9); g.fill(); g.fillRect(-10, -12, 20, 6); }
  if (i === 2) { g.fillRect(-26, -5, 52, 10); for (const k of [-1, 1]) { g.beginPath(); g.roundRect(k * 32 - 9, -26, 18, 52, 6); g.fill(); } }
  g.restore();
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  flash(T.crash, .35, '255,120,80', .4); flash(T.slice, .4, '255,255,255', .7); flash(T.give, .5, '160,240,255', .5); flash(T.step + .3, .3, '255,255,255', .6); T.pounce.forEach(h => flash(h, .25, '255,240,180', .4));
  // the three awards: big cards, then a small score in the corner
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (inn(t, T.cards[0], 29)) T.cards.forEach((tc, i) => { const j = [1, 0, 2][i], [lab, col] = AWARD[j]; if (t < tc) return; const u = eo(seg(q(t), tc, tc + .3)), a = 1 - seg(t, 28.6, 29); g.save(); g.globalAlpha = a; g.translate(W / 2 + (i - 1) * 440, 200); g.scale(u, u); g.fillStyle = col; g.beginPath(); g.roundRect(-190, -110, 380, 220, 36); g.fill(); g.lineWidth = 8; g.strokeStyle = '#fff'; g.stroke(); awardIcon(j, 0, -28, 1.6); g.fillStyle = '#fff'; g.font = '700 56px Fredoka'; g.fillText(lab, 0, 62); g.restore(); });
  if (inn(t, 29, 52.4)) AWARD.forEach(([lab, col, ta], i) => { const got = t >= ta, x = W - 340, y = 70 + i * 92; g.save(); g.translate(x + 140, y + 34); const b = got ? 1 + .25 * Math.max(0, 1 - seg(t, ta, ta + .4)) : 1; g.scale(b, b); g.fillStyle = got ? col : 'rgba(18,20,26,.55)'; g.beginPath(); g.roundRect(-150, -38, 300, 76, 24); g.fill(); g.lineWidth = 4; g.strokeStyle = got ? '#fff' : 'rgba(255,255,255,.35)'; g.stroke(); awardIcon(i, -108, 0, .8); g.fillStyle = '#fff'; g.font = '700 34px Fredoka'; g.fillText(lab, 22, 2); g.restore(); });
  // name tags
  const PT = [['pet_botA', 'Robo pup', '#3a8fb0'], ['pet_fus', 'Fusion bunny', '#a83fd0'], ['pet_spider', "Spider-Man's bunny", '#c91a09'], ['pet_drag', 'Dragon pup', '#e4731b'], ['pet_pl0', 'Piggy', '#e0608a']];
  PT.forEach(([n, l, c]) => { const ta = T.arrive[0] - .3 + GUESTS.indexOf(n.slice(4)) * .55 + 1.4; nameTag(t, ta, ta + 1.7, l, headOf(n, 6), c); });
  nameTag(t, T.enter + .8, T.enter + 3.4, "Ricky's kitty", headOf('kitty', 6.6), '#e4731b');
  nameTag(t, 57.8, 61.2, 'Iron Man', headOf('iron', 8.6), '#b3121b'); nameTag(t, 58.0, 61.2, 'Batman', headOf('batman', 8.6), '#2a2d31');
  nameTag(t, T.toast[1] - .6, T.toast[1] + 1.4, 'Mr. Toast', headOf('toast', 10), '#55595f');
  if (inn(t, T.found, T.give + 1.4)) { const p = vA.root.position.clone().add(V(1, 7.6, 0)); nameTag(t, T.found + .2, T.give + 1.4, 'Aura pet', p, '#1d8ac9'); }
  nameTag(t, 126.4, 128.8, 'Superheroes', headOf('dark1'), '#55306a'); nameTag(t, 126.8, 128.8, 'Hackers', headOf('hack1'), '#1b1b22'); nameTag(t, 126, 127.3, 'Iron Man', headOf('iron', 8.6), '#b3121b'); nameTag(t, 127.4, 128.8, 'Batman', headOf('batman', 8.6), '#2a2d31');
  // healing hearts and plus signs
  if (inn(t, T.heal, T.remember)) ['kitty', 'moo', 'snaky', 'pet_steve'].forEach((n, i) => { const [x, y] = proj(headOf(n, 4)); for (let j = 0; j < 2; j++) { const ph = ((t * .6 + j / 2 + i * .23) % 1); g.save(); g.globalAlpha = Math.sin(ph * PI); g.translate(x + (j ? 26 : -26), y - ph * 110); g.fillStyle = '#3aff7a'; g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.rect(-7, -22, 14, 44); g.rect(-22, -7, 44, 14); g.stroke(); g.fill(); g.restore(); } });
  // Ricky's thought: the real strongest pet
  if (inn(t, T.remember + .6, T.idea2 + .2)) { const u = eo(seg(q(t), T.remember + .6, T.remember + .9)), x = 1360, y = 250, known = t >= T.remember + 2.9; g.save(); g.translate(x, y); g.scale(u, u); g.fillStyle = 'rgba(255,255,255,.95)'; for (const [a, b, r] of [[-130, 10, 90], [0, -40, 120], [130, 0, 100], [60, 60, 90], [-60, 60, 90], [-250, 170, 26], [-300, 220, 15]]) { g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); }
    if (!known) { g.fillStyle = '#e4731b'; g.font = '700 170px Fredoka'; g.fillText('?', 0, 10); } else { g.fillStyle = '#8d9196'; g.beginPath(); g.ellipse(0, -30, 74, 66, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, 10, 56, 38, 0, 0, 7); g.fill(); for (const k of [-1, 1]) { g.fillStyle = '#d8b06a'; g.beginPath(); g.moveTo(k * 24, -88); g.lineTo(k * 44, -140); g.lineTo(k * 56, -76); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(k * 32, -44, 22, 26, 0, 0, 7); g.fill(); g.fillStyle = '#2f7fd8'; g.beginPath(); g.arc(k * 32, -40, 13, 0, 7); g.fill(); g.fillStyle = '#141414'; g.beginPath(); g.arc(k * 32, -40, 6, 0, 7); g.fill(); g.beginPath(); g.ellipse(k * 16, 4, 5, 8, 0, 0, 7); g.fill(); } g.fillStyle = '#55595f'; g.font = '700 44px Fredoka'; g.fillText('MR. TOAST!', 0, 92); } g.restore(); }
  // the speed run clock and the race count
  if (inn(t, T.retreat - .2, T.climb)) { const s = Math.min(t, T.climb - .8) - T.retreat; g.save(); g.fillStyle = 'rgba(18,20,26,.7)'; g.beginPath(); g.roundRect(W - 470, 60, 400, 130, 30); g.fill(); g.fillStyle = '#f2cd37'; g.font = '700 38px Fredoka'; g.fillText('PET SPEED RUN', W - 270, 94); g.fillStyle = '#fff'; g.font = '700 54px Fredoka'; g.fillText('0:0' + Math.max(0, s).toFixed(2), W - 270, 152); g.restore(); }
  [['3', 116.2], ['2', 116.8], ['1', 117.4], ['GO!', T.go]].forEach(([w, a]) => bigWord(t, a, w === 'GO!' ? .9 : .58, w, w === 'GO!' ? '#7dff7a' : '#ffd23a'));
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
  stamp(t, T.idea, T.portal, 'PET PARTY!', '#e4731b', 860, 250);
  T.claws.forEach((c, i) => burst(t, c, 760 + i * 120, 260 + (i % 2) * 90, 'SWIPE!', '#ff9a9a', .5)); burst(t, T.rip, 1120, 330, 'RIIIP!', '#ffd23a', 1.2);
  stamp(t, T.win + .7, 56.8, 'THE WINNER!', '#d9a31a', 1000, 230);
  burst(t, T.crash, 1300, 320, 'CRASH!', '#ffae2a', 1.2); stamp(t, 61.8, 64.1, 'THE BAD PET!', '#b3121b', 1000, 210);
  T.chomps.forEach((c, i) => burst(t, c, 560 + (i % 2) * 560, 290 + (i % 2) * 60, 'CHOMP!', '#ffb0a0', .6));
  T.hits.forEach((h, i) => burst(t, h, 760 + (i % 2) * 420, 270 + (i % 2) * 70, ['BONK!', 'WHACK!', 'BOP!', 'POW!'][i], '#ffd23a', .75));
  burst(t, T.fire[0] + .3, 1250, 270, 'ROAR!', '#ffae2a', 1.3); burst(t, T.slice, 960, 300, 'SLICE!', '#7ff0ff', 1.1); stamp(t, T.slice + 1.3, 100.9, 'THE STRONGEST PET!', '#2f9e44', 1260, 240);
  burst(t, T.bedHit, 1300, 300, 'CRACK!', '#ffd23a', .8); stamp(t, T.bedHit + .6, T.bw[1], 'BED BROKEN!', '#e4231b', 960, 230);
  stamp(t, T.give + .1, T.vine[1], 'SUPER SPEED!', '#1d8ac9', 1060, 230); burst(t, T.step, 700, 330, 'ZOOM!', '#7ff0ff', .8); stamp(t, T.step + .8, T.race[1], 'ONE STEP WINS!', '#2fbf4a', 1160, 230);
  stamp(t, T.climbed + .2, T.launch - .2, 'SUPER COMBO!', '#6b3fa0', 1420, 170); burst(t, T.fire2[0] + .2, 620, 280, 'ROAR!', '#ffae2a', 1.2);
  burst(t, T.pounce[0], 820, 230, 'POW!', '#ffd23a', .8); burst(t, T.pounce[1], 1420, 230, 'BAM!', '#ff9a9a', .8); stamp(t, T.runAway + .6, T.cheer - .2, 'IT WORKED!', '#2fbf4a', 900, 230);
  if (t >= T.beds) BEDS.forEach((b, i) => { const order = [0, 1, 5, 4, 2, 3].indexOf(i); if (t > T.beds + 1.9 + order * .75) zzzAt(t, N(b.x + 1, 8.5, b.n === 'toast' ? 7.2 : 5.6), i); });
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 19!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0]));
  A('stamp', T.idea); A('cheer', T.idea + .1, { d: 1.6, v: .4 }); A('magic', T.portal - .4, { v: .6 }); GUESTS.forEach((n, i) => A('pop', T.arrive[0] - .3 + i * .55, { v: .4 }));
  T.cards.forEach(c => A('ding', c, { v: .6 })); A('shimmer', T.prize, { v: .6 });
  for (let k = 0; k < 7; k++) A('step', T.enter + k * .28, { v: .4 }); dnt.forEach((d, i) => { A('whoosh', T.donut + i * .17, { v: .25 }); A('pop', T.donut + i * .17 + .8, { v: .4 }); });
  A('ding', AWARD[0][2]); A('cheer', 33.4, { d: 1.4, v: .3 }); for (let k = 0; k < 9; k++) A('ding', T.money + k * .16, { v: .35 }); A('cheer', T.money + .8, { d: 3, v: .5 });
  A('whoosh', T.fly[0]); A('jet', T.fly[0] + .3, { d: 1.6, v: .4 }); A('whoosh', T.fly[0] + 2.2, { v: .6 }); A('whoosh', T.fly[0] + 3.7, { v: .6 }); A('ding', AWARD[1][2]); A('cheer', T.fly[1] - 1.8, { d: 2, v: .4 });
  A('thud', T.land, { v: .5 }); T.claws.forEach(c => { A('whoosh', c - .15, { v: .4 }); A('thwack', c, { v: .6 }); }); A('crack', T.rip, { d: .8, v: .8 }); A('boom', T.rip, { v: .5 }); A('ding', AWARD[2][2]); A('cheer', T.rip + .4, { d: 2.4, v: .5 });
  A('shimmer', T.win, { v: .7 }); A('stamp', T.win + .7); A('cheer', T.win + .8, { d: 3.2, v: .6 }); A('firework', T.win + 1.2, { v: .5 });
  A('sting', 57.6, { v: .7 }); A('fall', T.crash - .8, { v: .5 }); A('boom', T.crash); A('crash', T.crash + .05, { v: .7 }); A('roar', T.crash + 1.0, { v: .8 }); A('roar', 61.8, { v: 1 }); A('stamp', 61.8); A('creep', T.crash, { d: 5, v: .4 });
  A('splat', 63.2, { v: .4 }); T.chomps.forEach(c => A('chomp', c)); A('groan', T.chomps[3] + .5, { v: .3 });
  A('march', T.charge + .2, { d: 2.4, v: .5 }); T.hits.forEach((h, i) => { A('whoosh', h - .2, { v: .5 }); A(i % 2 ? 'bonk' : 'thwack', h); A('fall', h + .1, { v: .3 }); A('thud', h + .8, { v: .6 }); }); A('roar', T.hits[3] + .6, { v: .8 }); A('sad', 80.4 + .4, { v: .4 });
  A('shimmer', T.heal + .8, { v: .5 }); A('shimmer', T.heal + 2.2, { v: .4 }); A('ding', T.remember + .6, { v: .5 }); A('magic', T.remember + 2.9, { v: .6 });
  A('horn', T.toast[0], { v: .6 }); A('whoosh', T.toast[0] + .5); A('whoosh', T.toast[0] + 1.3); A('thud', T.toast[1]); A('roar', T.fire[0] - .3, { v: .8 }); A('beam', T.fire[0], { d: T.fire[1] - T.fire[0], v: .8 }); A('boom', T.fire[0] + .3, { v: .6 }); A('boom', T.fire[1], { v: .4 });
  A('whoosh', T.slice - .4); A('shing', T.slice); A('crack', T.slice + .1, { d: .5, v: .6 }); A('stamp', T.slice + 1.3); A('cheer', T.slice + .8, { d: 3, v: .6 });
  A('march', T.bw[0] + .6, { d: 3.4, v: .35 }); A('boing', T.bedHit - .7, { v: .6 }); A('crack', T.bedHit, { d: .7, v: .8 }); A('stamp', T.bedHit + .6); A('cheer', T.bedHit + .5, { d: 2, v: .45 });
  A('crickets', T.vine[0], { d: 3, v: .3 }); A('shimmer', T.found - .4); A('power', T.give, { d: 1.4, v: .6 }); A('magic', T.give); A('stamp', T.give + .1);
  [116.2, 116.8, 117.4].forEach(c => A('click', c, { v: .9 })); A('horn', T.go, { v: .7 }); A('zip', T.step, { v: 1 }); A('boom', T.step + .35, { v: .5 }); A('stamp', T.step + .8); A('cheer', T.step + .9, { d: 3, v: .5 });
  A('alarm', T.attack, { d: 2, v: .5 }); A('march', T.attack + .2, { d: 3.2, v: .6 }); A('creep', T.attack, { d: 6, v: .4 }); A('horn', 128.9, { v: .5 });
  A('march', T.retreat, { d: 4, v: .7 }); A('whoosh', T.retreat + .4, { v: .6 }); for (let k = 0; k < 5; k++) A('click', T.retreat + k, { v: .5 }); A('creak', T.climb - 1, { d: .7, v: .5 });
  A('boing', T.climbed - 1, { v: .7 }); A('stamp', T.climbed + .2); A('power', T.climbed, { d: 2.2, v: .5 }); A('whoosh', T.launch); A('roar', T.fire2[0] - .3, { v: .8 }); A('beam', T.fire2[0], { d: 2.2, v: .8 }); A('boom', T.fire2[0] + .4, { v: .6 }); A('boom', T.fire2[0] + 1.2, { v: .5 });
  A('zip', T.leap, { v: .7 }); T.pounce.forEach(h => { A('thwack', h); A('boom', h, { v: .5 }); A('fall', h + .1, { v: .4 }); A('thud', h + .7, { v: .7 }); });
  A('march', T.runAway, { d: 3, v: .5 }); A('stamp', T.runAway + .6); A('cheer', T.runAway + .8, { d: 3, v: .5 }); A('cheer', T.cheer, { d: 3, v: .6 }); A('firework', T.cheer + .2, { v: .5 }); A('firework', T.cheer + 1.3, { v: .4 });
  A('magic', T.home - .4, { v: .5 }); GUESTS.forEach((n, i) => A('pop', T.home + i * .18 + 2.6, { v: .3 }));
  A('crickets', T.night, { d: 12, v: .35 }); [0, 1, 2, 3, 4, 5].forEach(i => { A('boing', T.beds + .2 + i * .75, { v: .3 }); A('poof', T.beds + 1.1 + i * .75, { v: .4 }); });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
