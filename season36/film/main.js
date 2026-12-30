// The Christmas Hulkbuster — season 36 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { glow, makeFig, makeSword, CAST } from './figs.js';
import { makeStars } from './figs2.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeSnake, makeMoo } from './figs9.js';
import { makeGon, makeGoku } from './figs10.js';
import { makeOPM, makeHulk, makeBigBeam } from './figs11.js';
import { makeBatman } from './figs14m.js';
import { makeVenom } from './figs17c.js';
import { makeAuraFx } from './figs18.js';
import { makePlush, CHILL } from './figs19.js';
import { makeGift, makeSnow, makeSky } from './figs21.js';
import { makeShieldSoldier, makeConfettiBlast } from './figs22.js';
import { makeSantaHat } from './figs23.js';
import { makeHulkFig } from './figs25.js';
import { makeSlash, makeChampCrown } from './figs26.js';
import { makeCore, addSuitParts, makeComet, curve, makeExitDoor } from './figs27.js';
import { openSuit, makeWrap, makeCube } from './figs28.js';
import { makeDooms, KING, makeDoomKing } from './figs29.js';
import { makeHero } from './figs31.js';
import { makeBackpack, makeBedServer, makeVoid, makeAntiVenom, makeGrinch, makeBigGift, dressDouble, makeTrail, makeBadges5, makeSplat, makeWild } from './figs36.js';
import { makeWicky } from './figs34.js';
import { makeThePower } from './figs35.js';
import * as P from './props.js';
const QS = new URLSearchParams(location.search), LQ = QS.has('lq');
const W = 1920, H = 1080;
await document.fonts.load('600 46px Fredoka'); await document.fonts.load('700 104px Fredoka');
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(LQ ? +QS.get("lq") || 1 : 2); renderer.setSize(W, H);
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, W / H, .5, 4000);
const post = makePost(renderer, scene, camera, W, H, { ssaa: LQ ? +QS.get("lq") || 1 : 2, ao: true, aoRadius: 3.5, aoThickness: 3, aoAmt: .9 });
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
const RC8 = ['#ff4f6a', '#ff9a2a', '#ffd83a', '#3fd05a', '#2a9aff', '#a85aff', '#ff6ad0'];
const DESK = scene.children.filter(o => { let l = false; o.traverse(m => l ||= m.isLight || m.isCamera); return !l; });   // the real desk far below, hidden here
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const PP = [...Array(40)].map((_, i) => i && i < 36 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const FALLT = T.boom, WILD = T.wildcut, WORLD = {}, put = (pl, m, x, z, y = 0) => { const o = m.root || m; if (!WORLD[pl]) { WORLD[pl] = new THREE.Group(); WORLD[pl].position.copy(N(0, 0)); scene.add(WORLD[pl]); } o.position.set(x, y, z); WORLD[pl].add(o); return m; };
const voidS = makeSky(480, [[0, '#120a34'], [.35, '#2a1a68'], [.55, '#5a3a9a'], [.7, '#2a1658'], [1, '#0a0618']], 0, 260), eve = makeSky(480, [[0, '#3a4aa0'], [.35, '#c87ab0'], [.5, '#ffb46a'], [.56, '#ffd89a'], [1, '#c88a5a']], 16);
[voidS, eve].forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const bedW = put('bed', makeBedServer(), 0, 0), voidW = put('bed', makeVoid(), 0, 0), DOOR = [28, 0], door = put('bed', makeExitDoor(), ...DOOR), GIFT = [13, 6], gift = put('bed', makeBigGift(), ...GIFT);
put('wild', makeWild(), 0, 0); const wsign = null; void wsign;
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const crownC = makeChampCrown(), pack = makeBackpack(); { const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); pack.position.set(0, 3.9, -1.25); pack.scale.setScalar(1.15); f.body.add(pack); reg('ricky', f); }
reg('steve', makeFig(CAST.steve)); reg('spider', makeFig(CAST.spider)); reg('goku', makeGoku()); reg('gon', makeGon()); reg('opm', makeOPM()); reg('anti', makeAntiVenom()); reg('venom', makeVenom()); reg('grinch', makeGrinch());
reg('moo', makeMoo(.24), 'moo'); reg('toast', makeDragon(), 'plush'); reg('snaky', makeSnake(), 'snake'); reg('chill', makePlush(CHILL), 'plush'); reg('wicky', makeWicky());
for (let i = 0; i < 3; i++) reg('z' + i, makeFig(CAST.zombie)); reg('king', makeDoomKing()); ACT.king.sc = 1.35;
reg('iron', makeIron()); reg('cap', makeShieldSoldier()); reg('green', makeHulkFig()); ['av0', 'av1', 'av2'].forEach(k => reg(k, makeHero(k))); reg('bat', makeBatman()); ['dc0', 'dc1', 'dc2', 'dc3'].forEach(k => reg(k, makeHero(k)));
const AV = { cap: [20, 0], green: [30, -7], av0: [27, 3], av1: [34, 1], av2: [14, -3] }, DC = { bat: [42, 3], dc0: [48, 0], dc1: [54, 3], dc2: [46, -8], dc3: [54, -7] }, HEROT = { iron: [37, 11], ...AV, ...DC };
const PETS = ['snaky', 'chill', 'moo', 'toast', 'wicky'], CREW = ['spider', 'goku', 'gon', 'opm', 'anti', 'grinch'], BADDY = ['z0', 'z1', 'z2', 'king'];
const hatOn = (n, y, s, par) => { const h = makeSantaHat(); h.scale.setScalar(s); h.position.y = y; (par || ACT[n].f.head).add(h); return h; }; ['goku', 'z1'].forEach(n => 0 && hatOn(n, 2.3, 1)); hatOn('z0', 2.1, 1.05); hatOn('z2', 2.1, 1.05); hatOn('opm', 2.15, 1.02); hatOn('steve', 2.35, 1.05);
const dooms = add(makeDooms(24));
reg('hulk', makeHulk(), 'hulk'); const suit = openSuit(ACT.hulk.f), dress = dressDouble(ACT.hulk.f, suit), crk = addSuitParts(ACT.hulk.f), webWrap = makeWrap(); ACT.hulk.f.body.add(webWrap);
const HX = 24, HZ = -8, HS = 2.2;
// the things on the armor: goo, ice, milk, sticky web, Anti-Venom's venom
const SPL = [['#f4f4f1', 0, 0, 12.6, 1], ['#17171c', 0, 1.4, 9.2, .8], ['#7ad83a', 0, -1.8, 9.6, .85], ['#bff4ff', 1, -1.6, 9.8, 1], ['#ffffff', 0, 1.6, 7.2, .9]].map(([c, ice, x, y, s]) => { const m = makeSplat(c, ice); m.position.set(x, y, 3.1); m.userData.s = s; m.scale.setScalar(s * .75); ACT.hulk.f.body.add(m); return m; });
const first = makeSword(true); first.scale.setScalar(1.7); first.rotation.x = PI / 2 + .3; ACT.ricky.f.arms[1].hand.add(first); const planted = add(makeSword(true)); planted.scale.setScalar(1.7); planted.rotation.x = PI; const thePow = add(makeThePower());
const cubes = ['#7ad84a', '#5ac8ff', '#ff9ad0'].map(c => { const q = add(makeCube(c)); const b = q.root.children[0]; b.children[3].visible = b.children[5].visible = false; return q; });
// effects
const comet = add(makeComet('#c86aff', 1.45)), goo = add(makeComet('#e8f4ff', 1.5)), venomC = add(makeComet('#7ad83a', 1.3)), core = add(makeCore('#ff8a2a', '#ffd23a', 1)), badges = makeBadges5().map(add), trail36 = add(makeTrail(460)), slash = add(makeSlash()), gifts = [...Array(9)].map((_, i) => add(makeGift(...[['#e4231b', '#f2cd37'], ['#2fbf4a', '#f4f4f1'], ['#1d6fd6', '#f2cd37'], ['#a83fd0', '#f2cd37']][i % 4], 1.25 + (i % 3) * .25)));
const heldG = makeGift('#f4f4f1', '#e4231b', .8); heldG.position.set(0, -1.4, .3); ACT.grinch.f.arms[1].hand.add(heldG);
const ORB = ['#2fa84a', '#a85aff', '#2a9aff', '#ff9a2a', '#ff4fa8', '#ffd23a'].map(c => { const m = add(makeCore(c, c, 1)); return m; });
const O3 = new THREE.Object3D(), auraR = makeAuraFx('#ffd23a', 6), auraB = makeAuraFx('#7ff0ff', 6); scene.add(auraR, auraB); [auraR, auraB].forEach(a => a.children[0].material.opacity = .06); const stars = add(makeStars()), starsI = add(makeStars());
const sun = new THREE.Group(); { [['#ffffff', 1, 1], ['#fff0a0', .5, 1.35], ['#ffb03a', .3, 1.8], ['#ff5a2a', .16, 2.4]].forEach(([c, o, r], i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 24), new THREE.MeshBasicMaterial({ color: c, transparent: i > 0, opacity: o, depthWrite: !i, blending: i ? THREE.AdditiveBlending : THREE.NormalBlending })); sun.add(m); }); scene.add(sun); }
const BM = [['#ffb02a', 1.3], ['#ffd23a', 1.8], ['#5ab8ff', .7], ['#ffd23a', .6], ['#ff8a3a', .6], ['#ffffff', .15], ['#ffffff', .15], ['#8ae8ff', .9], ['#ffffff', 1], ['#ff5a4a', .5], ['#2ad4ff', .5], ['#7dff7a', .5], ['#c86aff', .5]].map(([c, r]) => { const b = makeBigBeam(c, r); scene.add(b); return b; });
const MN = 130, motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.42, 1), glow('#ffe8b0', 2.2), MN); motes.frustumCulled = false; scene.add(motes);
const setI = (m, i, v, s) => { O3.position.copy(v); O3.scale.setScalar(Math.max(1e-4, s)); O3.updateMatrix(); m.setMatrixAt(i, O3.matrix); };
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']), blasts = [0, 1].map(() => makeConfettiBlast(scene, 480)), snow = makeSnow(scene, 300);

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



// ============ where everybody is ============
const scared = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.x += Math.sin(t * 38 + k) * .07; p.look = Math.sin(t * 7 + k) * .35; return p; };
const run = (p, t, k) => walkA(p, t * 1.7, k, .95), wave = (p, t, k) => { p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .35]; return p; }, champ = p => { p.armR = [-2.85, .2]; p.armL = [-.5, .95]; return p; };
const clap = (p, t, k) => { p.armL = p.armR = [-1.25 + Math.sin(t * 13 + k) * .12, -.5 + Math.abs(Math.sin(t * 13 + k)) * .3]; return p; }, crossed = p => { p.armL = p.armR = [-1.15, -.75]; return p; }, huh = p => { p.armL = p.armR = [-1.9, 1]; return p; };
const work = (p, t, k) => { const s = Math.abs(Math.sin(t * 7 + k)); p.armR = [-1.1 - 1.5 * s, -.1]; p.armL = [-1.1, -.3]; p.lean = .1; p.nod = .15; return p; };
const discoP = (p, t, k) => { const b = t * 7.8 + (k % 3), s = Math.sin(b); p.y = (p.y || 0) + Math.abs(Math.sin(b)) * .9; p.roll = (p.roll || 0) + s * .12; p.ry += Math.sin(b / 2) * .5; p.armL = [s > 0 ? -2.8 : -.6, .5]; p.armR = [s > 0 ? -.6 : -2.8, .5]; p.legs = [s * .3, -s * .3]; return p; };
const pl = t => placeAt(t), face = (p, x, z, k = 1) => { p.ry = lerp(0, faceTo(p.x, p.z, x, z), k); return p; }, atH = (p, t) => face(p, hulkX(t), HZ), aim1 = p => { p.armR = [-1.75, 0]; p.armL = [-.5, .85]; p.lean = .1; return p; }, both = p => { p.armL = p.armR = [-1.65, -.1]; p.lean = .12; return p; };
const raiseP = (p, t, k) => { p.armR = [-2.75 + Math.sin(t * 7 + k) * .12, .1]; p.armL = [-.5, .9]; p.y = (p.y || 0) + Math.abs(Math.sin(t * 7 + k)) * .4; return p; };
const flipA = (p, th) => { p.lean = th; p.y = (p.y || 0) + 4 - 4 * Math.cos(th); p.x -= Math.sin(p.ry) * 4 * Math.sin(th); p.z -= Math.cos(p.ry) * 4 * Math.sin(th); return p; };
const joy = (p, n, t, k) => ACT[n].type === 'fig' ? [cheerA, clap, wave, raiseP][k % 4](p, t, k) : glad(p, n, t, k), dance = (p, n, t, k) => ACT[n].type === 'fig' ? discoP(p, t, k) : (glad(p, n, t, k), p.roll = Math.sin(t * 7.8 + k) * .1, p);
const move = (p, a, b, t, t0, d, k, fig = 1, h = 0) => { const u = clamp(seg(t, t0, t0 + d), 0, 1), e = ss(u); p.x = lerp(a[0], b[0], e); p.z = lerp(a[1], b[1], e); if (u > 0 && u < 1) { p.ry = faceTo(...a, ...b); if (fig) run(p, t, k); else p.y = (p.y || 0) + Math.abs(Math.sin(t * 11 + k)) * 1.1; if (h) p.y = (p.y || 0) + Math.sin(u * PI) * h; } return u; };
const G1 = { ricky: [0, 14], steve: [8, 13], spider: [-9, 12], goku: [17, 9], gon: [24, 13], opm: [32, 8], moo: [-18, 16], toast: [-28, 13], snaky: [-22, 24], chill: [-11, 22], wicky: [14, 22], anti: [8, 13], grinch: [-4, 15] };
const BACK = { ricky: [0, -2], spider: [-9, -4], goku: [9, -4], gon: [17, -2], opm: [25, -5], moo: [-17, -2], toast: [-26, -3], snaky: [34, -2], chill: [42, -4], wicky: [-34, 2], anti: [-5, -9], grinch: [5, -9] };
const GF = { ricky: [-10, 15], spider: [-21, 9], anti: [-15, 5], goku: [-26, 15], gon: [-19, 20], opm: [-31, 8], grinch: [-34, 18], snaky: [-26, 24], chill: [-38, 25], moo: [-43, 19], toast: [-42, 11], wicky: [-31, 25], z0: [-37, 0], z1: [-46, 6], z2: [-31, 1], king: [-50, -4] };
const PF = { snaky: [-5, 21], chill: [-14, 19], moo: [-22, 18], toast: [-31, 15], wicky: [4, 20] };
const DEF = { iron: [2, 2], cap: [4, -13], green: [-8, -22], av0: [8, -22], av1: [0, -20], av2: [-14, -14], bat: [41, 2], dc0: [48, -4], dc1: [47, 7], dc2: [55, 0], dc3: [40, -22] }, DEF2 = { cap: [-13, -24], green: [-23, -30], av0: [-6, -26], av1: [1, -24], av2: [-19, -21], bat: [6, -27], dc0: [-10, -31], dc1: [-1, -31], dc2: [4, -33], dc3: [-16, -31] };
const WIN = { ricky: [0, 15], spider: [-7.5, 13], anti: [7.5, 13], grinch: [15, 14], goku: [21.5, 10], gon: [28, 14], opm: [-14.5, 10], moo: [-21, 16], toast: [-30, 13], snaky: [-16, 24], chill: [17, 23], wicky: [-7, 24], iron: [34.5, 10], cap: [41, 13], bat: [47.5, 9], dc0: [53.5, 13], av0: [-37, 9], av1: [-44, 13], av2: [-50.5, 8], dc1: [38, 3], dc2: [45, 1], dc3: [51.5, 3], green: [29, 0], king: [-24, 1], z0: [-34, 2], z1: [-40, 1], z2: [-46, 2] };
const hulkX = t => { let x = HX; x += 13 * eo(clamp(seg(t, T.slid, T.slid + .7), 0, 1)); x += 12 * eo(clamp(seg(t, T.slid + 1.0, T.slid + 1.8), 0, 1)); x += 9.5 * up(t, T.fall - .5, T.fall + .1); return lerp(x, HX, up(t, T.almost + 1.5, T.almost + 2.6)); };
const TH = t => { const u = clamp(seg(t, T.circ - .1, PP[30] + .1), 0, 1); return 2.75 - (u * u * .55 + u * .45) * PI * 2 * 5; }, ringP = (a, r = 1, y = 0) => N(HX + Math.cos(a) * 24 * r, HZ + 1 + Math.sin(a) * 19 * r, y), TH0 = 2.75;
function rickyBed(p, t, k) {
  const S = (x, z) => { p.x = x; p.z = z; return p; }, H_ = () => atH(p, t);
  if (t < PP[2]) { S(0, 15); champ(p); p.y = Math.abs(Math.sin(t * 6.5)) * .7; return p; }
  if (t < PP[3]) { S(0, 14); return t < T.cel ? wave(p, t, k) : discoP(p, t, k); }
  if (t < PP[4]) { S(6, 14); face(p, DOOR[0], DOOR[1] + 6, .8); return t > T.bye - .2 ? wave(p, t, k) : p; }
  if (t < T.like - .1) { S(0, 14); if (t < T.here) { p.look = Math.sin(t * 3) * .6; return huh(p); } face(p, GIFT[0], GIFT[1], .7); if (t < T.anti - .1) { p.armL = p.armR = [-2.2, -.3]; return p; } return cheerA(p, t, k); }
  if (t < PP[5]) { S(1, 13); face(p, 12, 15, .8); return huh(p); }
  if (t < PP[6]) { S(-23, 10); p.ry = .5; return t < T.v2h ? huh(p) : clap(p, t, k); }
  if (t < PP[7]) { S(5, 15); face(p, -4, 15, .75); if (t < T.grinch) { p.armL = p.armR = [-2.2, .3]; return p; } if (t < T.ours) return wave(p, t, k); p.armR = [-2.4, .5]; p.armL = [-.5, .8]; p.y = 1.4 * pulse(t, T.ours + .2, .5); return p; }
  if (t < PP[8]) { S(...BACK.ricky); return cheerA(p, t, k); }
  if (t < PP[9]) { S(-3, 14); const g = T.defeat + .15; face(p, 9, 14, t < T.joins ? .85 : .35); if (t < T.rule + .2) return p; if (t < g) { const a = up(t, g - .7, g - .25), b = up(t, g - .18, g); p.armR = p.armL = [lerp(lerp(-.4, -3, a), -1.2, b), 0]; p.x += 4 * b; p.lean = -.1 * a + .3 * b; return p; } p.x = 1; if (t < T.joins) return champ(p); p.x = lerp(1, -3, up(t, T.joins, T.joins + .3)); return t > T.helps ? cheerA(p, t, k) : clap(p, t, k); }
  if (t < PP[11]) { S(...GF.ricky); face(p, t < T.dc ? 24 : 40, 0); if (inn(t, T.dbl, PP[11])) { p.nod = -.3; return scared(p, t, k); } return t > T.av ? huh(p) : p; }
  if (t < PP[12]) { S(...(inn(t, T.goku - .25, T.all - .15) ? [-24, 9] : GF.ricky)); H_(); if (t < T.goku) { p.ry = -.2; p.armR = [-2.9 + Math.sin(t * 9) * .2, .2]; p.armL = [-.5, .8]; return p; } if (t > T.atk - .3) { aim1(p); p.x += Math.sin(t * 40) * .07; } return p; }
  if (t < PP[13]) { S(-3, 15); p.ry = .12; if (t < T.sword) { const u = up(t, PP[12] + .2, T.sword); p.armR = [-1.35 + .1 * Math.sin(t * 30) * u, 0]; p.armL = [-1.1, -.5]; p.lean = .15; p.ry = .5; return p; } const v = up(t, T.sword, T.sword + .35); p.armR = [lerp(-1.3, -2.9, v), .08]; p.armL = [-.5, .95]; p.y = 1.8 * pulse(t, T.sword, .5); return p; }
  if (t < PP[15]) { const a = T.stab - .75, C = [15.5, .4, 18.2], b = T.stable - .35, u = clamp(seg(t, a, T.stab), 0, 1), d = clamp(seg(t, b, b + .8), 0, 1); if (t < a) { const w = up(t, PP[13], a); S(lerp(-22, -8, w), 15); H_(); run(p, t, k); p.armR = [-2.9, .1]; return p; } if (d <= 0) { S(lerp(-8, C[0], u), lerp(15, C[1], u)); p.y = lerp(0, C[2], u) + Math.sin(u * PI) * 9; H_(); p.armR = p.armL = [lerp(-3.05, -1.7, up(t, T.stab - .2, T.stab)), 0]; p.lean = .2; p.legs = [.5, -.5]; if (t > T.stab) { p.x += Math.sin(t * 50) * .15; p.legs = [Math.sin(t * 12) * .4, -Math.sin(t * 12) * .4]; } return p; } S(lerp(C[0], -7, d), lerp(C[1], 15, d)); p.y = lerp(C[2], 0, d) + Math.sin(d * PI) * 6; H_(); if (d < 1) { flipA(p, -d * PI * 2); p.armL = p.armR = [-2.5, .7]; return p; } return t > b + 1.4 ? huh(p) : p; }
  if (t < PP[16]) { const w = up(t, T.slid, T.slid + 1.8); S(lerp(-8, 8, w), 14); H_(); if (t < T.core - .1) { p.armR = [-2.75, .1]; p.armL = [-.5, .8]; return p; } if (t < T.slid + 2.1) { p.armR = [-1.75, 0]; p.armL = [-1.55, -.2]; p.lean = .2; p.legs = [.5, -.5]; p.x += Math.sin(t * 44) * .08; return p; } return cheerA(p, t, k); }
  if (t < PP[17]) { S(12, 14); H_(); return t < T.almost + 1 ? raiseP(p, t, k) : huh(p); }
  if (t < PP[21]) { S(...(t < PP[18] ? [-10, 5] : t > PP[20] ? [-17, 11] : GF.ricky)); H_(); return t > T.webs && t < T.out - .2 || t > T.bonk[0] ? cheerA(p, t, k) : p; }
  if (t < PP[22]) { const u = move(p, GF.ricky, [-4, 15], t, PP[21] + .1, 1.6, k); if (u < 1) return p; if (t < T.watch) { p.ry = .1; return champ(p); } if (t < T.mc) { H_(); return p; } p.ry = .05; if (t < T.emb) return champ(p); p.look = Math.sin(t * 5) * .5; p.armR = [-2.2 + Math.sin(t * 14) * .1, -.55]; p.armL = [-.6, .5]; return p; }
  if (t < PP[23]) { S(-6, 15); H_(); if (t < T.blast - .3) { p.armL = p.armR = [-2.6 + Math.sin(t * 24) * .08, .9]; p.y = 2.4 * up(t, T.energy - .2, T.blast - .5); p.ry = .15; return p; } if (t < T.blast + 1.8) { both(p); p.y = 2.4; p.x += Math.sin(t * 44) * .08; return p; } return cheerA(p, t, k); }
  if (t < PP[25]) { S(-14, 18); H_(); return t > T.n84 || t > T.err[0] ? cheerA(p, t, k) : p; }
  if (t < PP[27]) { S(-6, 15); H_(); if (t < T.homing) { p.armR = [-2.75, .1]; p.armL = [-.5, .8]; return p; } if (t < T.homing + .8) return aim1(p); if (t < T.hit) { crossed(p); p.ry = .2; p.nod = .1 * Math.sin(t * 6); return p; } return t < T.arm ? cheerA(p, t, k) : (p.armR = [-1.6, .1], p); }
  if (t < PP[29]) { S(-3, 15); p.ry = .06; if (t < T.champ) { const i = T.bad.findIndex(x => inn(t, x, x + .5)); p.armR = [-2.6, .5]; p.armL = [-.6, .7]; if (i >= 0) p.y = 1.1 * pulse(t, T.bad[i], .4); return p; } if (t < T.absorb - .5) { champ(p); p.y = Math.abs(Math.sin(t * 6.5)) * .6; return p; } p.armR = [-2.95, .06]; p.armL = [-.5, .95]; p.y = 2 * up(t, T.absorb, T.absorb + 1); return p; }
  if (t < PP[30]) { if (t < T.circ - .1) { S(lerp(-3, HX + Math.cos(TH0) * 24, up(t, PP[29], T.circ)), lerp(15, HZ + 1 + Math.sin(TH0) * 19, up(t, PP[29], T.circ))); H_(); return run(p, t, k); } const a = TH(t); p.x = HX + Math.cos(a) * 24; p.z = HZ + 1 + Math.sin(a) * 19; p.ry = Math.atan2(Math.sin(a) * 24, -Math.cos(a) * 19); run(p, t * 1.5, k); p.lean = .35; p.armR = [.9, .3]; return p; }
  if (t < PP[32]) { const a = TH(PP[30]), S0 = [HX + Math.cos(a) * 24, HZ + 1 + Math.sin(a) * 19], C = [4, 14, 25], u = up(t, PP[30], T.swing), b = clamp(seg(t, T.blow - .28, T.blow), 0, 1), d = clamp(seg(t, T.blow + .15, T.blow + .8), 0, 1); if (d <= 0) { S(lerp(S0[0], C[0], u), lerp(S0[1], C[1], u)); p.y = C[2] * u - 4 * b; H_(); p.armR = p.armL = [lerp(-3.1, -1.1, b), 0]; p.lean = lerp(-.25, .4, b); p.legs = [.6, -.6]; return p; } S(lerp(C[0], -8, d), lerp(C[1], 16, d)); p.y = 21 * (1 - d * d); H_(); if (d < 1) { p.armR = [-.6, .4]; return p; } if (t < T.snap) { p.ry = .2; return champ(p); } if (t < FALLT) return raiseP(p, t, k); p.lean = -.12 * pulse(t, FALLT, 1); return cheerA(p, t, k); }
  if (t < PP[33]) { S(...WIN.ricky); champ(p); p.y = Math.abs(Math.sin(t * 6.5)) * .8; return p; }
  if (t < PP[34]) { S(0, 15); p.y = 3 * up(t, PP[33] + .2, T.handle) * (1 - up(t, PP[34] - .7, PP[34] - .1)) + Math.sin(t * 2) * .3; p.armL = p.armR = [-1.4 - .2 * Math.sin(t * 2), 1.15]; p.look = 0; return p; }
  { const u = move(p, [8, 14], [DOOR[0], DOOR[1] + 5], t, PP[34] + .1, 1.35, k); if (u >= 1) { const v = up(t, PP[34] + 1.4, WILD); p.x = DOOR[0]; p.z = lerp(DOOR[1] + 5, DOOR[1] + 1, v); p.ry = .3 * (1 - v) + PI * v; if (t < PP[34] + 1.9) wave(p, t, k); else p.scale = Math.max(.02, 1 - up(t, WILD - .3, WILD)); } return p; }
}
function wildPose(p, n, t, k) {
  if (n !== 'ricky') return OFF; if (t > PP[35]) { p.x = 0; p.z = 12; p.ry = .05; p.armL = [-.4, .5]; return wave(p, t, k); }
  if (t < T.jour - .1) { p.x = -1; p.z = lerp(-12, 6, seg(t, WILD, T.jour)); p.ry = .05; return walkA(p, t * .8, k, .7); }
  const u = seg(t, T.jour - .1, PP[35]); p.x = 1.5; p.z = lerp(18, -8, u); p.ry = PI; walkA(p, t * .8, k, .7); if (t > T.friends + .3) { p.armR = [-2.6 + Math.sin(t * 8) * .3, .35]; } return p;
}
function crewPose(p, n, t, k) {
  const fig = ACT[n].type === 'fig', S = a => { p.x = a[0]; p.z = a[1]; return p; }, H_ = () => atH(p, t), J = () => joy(p, n, t, k), pet = PETS.indexOf(n);
  if (n === 'steve') { if (t > PP[4]) return OFF; if (t < PP[3]) { S(G1.steve); return t > T.cel ? dance(p, n, t, k) : wave(p, t, k); } const D2 = [DOOR[0], DOOR[1] + 5], u = move(p, G1.steve, D2, t, PP[3] + .1, T.bye - PP[3] - .5, k); if (u < 1) return p; const v = up(t, T.bye + 1.4, PP[4] - .9); p.z = lerp(D2[1], DOOR[1] - .4, v); p.ry = lerp(0, PI, up(t, T.bye + 1.1, T.bye + 1.5)); if (t < T.bye + 1.2) return wave(p, t, k); p.scale = Math.max(.02, 1 - up(t, PP[4] - 1.3, PP[4] - .9)); return run(p, t * .6, k); }
  if (n === 'venom') { if (!inn(t, T.color - .1, PP[6])) return OFF; if (t < PP[5]) { S([18, 15]); p.y = 3 * pulse(t, T.color - .1, .5); p.scale = eo(clamp(seg(t, T.color - .1, T.color + .25), 0, 1)); p.armL = p.armR = [-1.2, .9]; return p; } S([-15.5, 14]); if (t < T.v2h) return crossed(p); return cheerA(p, t, k); }
  if (n === 'anti') { if (t < T.anti - .15) return OFF; if (t < PP[5]) { const u = clamp(seg(t, T.anti - .15, T.anti + .6), 0, 1); S([lerp(GIFT[0], 9, u), lerp(GIFT[1], 16, u)]); p.y = 4 * (1 - u) + Math.sin(u * PI) * 13; if (u < 1) { p.armL = p.armR = [-2.7, .8]; return p; } if (t < T.like + .2) { p.armL = p.armR = [-1.5, 1.1]; p.y = 0; return p; } p.armL = p.armR = [-1.2, .9]; return p; } if (t < PP[6]) { S([-8, 14]); if (t < T.v2h) return crossed(p); return cheerA(p, t, k); } if (t < PP[7]) { S([13, 9]); return J(); } }
  if (n === 'grinch') { if (t < PP[6]) return OFF; heldG.visible = t < PP[9]; if (t < PP[7]) { const u = move(p, [-31, -6], [-4, 15], t, PP[6] + .15, T.grinch - PP[6] - .1, k); if (u < 1) return p; p.ry = .25; if (t < T.ours - .1) { p.armL = p.armR = [-1.3, 1]; p.y = 1.6 * pulse(t, T.grinch + .1, .4); return p; } p.armR = [-1.7, .1]; p.armL = [-2.5 + Math.sin(t * 9) * .3, .4]; return p; } }
  if (t < PP[2]) { S(G1[n]); return fig ? wave(p, t, k) : glad(p, n, t, k); }
  if (t < PP[3]) { S(G1[n]); return t > T.cel ? dance(p, n, t, k) : J(); }
  if (t < PP[4]) { S(G1[n]); if (n === 'wicky') S([-3, 22]); if (n === 'goku' || n === 'gon' || n === 'opm') S([{ goku: 41, gon: 47.5, opm: 54 }[n], 9]); face(p, DOOR[0], DOOR[1] + 6, .7); return t > T.bye && fig ? wave(p, t, k) : p; }
  if (t < PP[5]) { S(G1[n]); if (n === 'wicky') S([-3, 23]); if (n === 'goku' || n === 'gon') S([n === 'goku' ? 27 : 34, 10]); if (n === 'opm') S([41, 8]); face(p, GIFT[0], GIFT[1] + 4, .7); return t > T.anti ? J() : t < T.here && fig ? huh(p) : p; }
  if (t < PP[6]) { if (n === 'spider') { S([0, 15]); if (t < T.same) return p; p.y = 1.5 * pulse(t, T.same, .4); p.armR = [-2.5, .25]; p.armL = [-.6, .9]; return p; } S(BACK[n] || [0, -4]); if (n === 'opm') S([30, 4]); return t > T.v2h && !fig ? glad(p, n, t, k) : p; }
  if (t < PP[7]) { S(G1[n]); if (n === 'spider') S([-13, 11]); if (n === 'opm') S([33, 9]); if (n === 'wicky') S([16, 21]); face(p, -4, 15, .7); return t > T.ours ? J() : t > T.grinch - .4 && t < T.ours && fig ? scared(p, t, k) : p; }
  if (t < PP[9]) { S(BACK[n]); return t < PP[8] || t > T.joins ? J() : p; }
  if (t < PP[11]) { S(GF[n]); face(p, t < T.dc ? 24 : 44, 0); if (inn(t, T.dbl, PP[11])) { p.nod = -.3; return fig ? scared(p, t, k) : p; } return fig && t > T.av && k % 2 ? huh(p) : p; }
  if (t < PP[12]) { const Q = GF[n], a = PP[11] + .1 + (k % 6) * .1, u = move(p, [Q[0] - 24, Q[1]], Q, t, a, 1.3, k, fig); if (n === 'goku' || n === 'gon') { if (inn(t, T.goku - .25, T.all - .15)) { S(n === 'goku' ? [-14, 16] : [-6, 17]); p.ry = .1; const x = n === 'goku' ? T.goku : T.gon; if (t > x - .05) { p.y = 1.8 * pulse(t, x - .05, .45); return n === 'goku' ? champ(p) : cheerA(p, t, k); } return p; } } if (n === 'wicky' && inn(t, T.goku - .25, T.all - .15)) S([-36, 14]); if (u < 1) return p; H_(); if (t > T.atk - .4) { if (fig) aim1(p); p.x += Math.sin(t * 40 + k) * .07; if (!fig) p.y = Math.abs(Math.sin(t * 12 + k)); } return p; }
  if (t < PP[13]) { S(GF[n]); if (n === 'gon') S([-22, 9]); if (n === 'wicky' || n === 'snaky') S([-24 - k % 2 * 7, 1]); return t > T.sword ? J() : p; }
  if (t < PP[15]) { S(GF[n]); H_(); return inn(t, T.stab, T.stable - .4) ? J() : t > T.stable && fig ? huh(p) : p; }
  if (t < PP[17]) { S(GF[n]); H_(); if (t > T.slid - .1) { p.x += 8 * up(t, T.slid, T.slid + 1.8); H_(); return t < T.almost + 1.2 ? J() : fig ? huh(p) : p; } return p; }
  if (pet >= 0) {
    if (t < PP[21]) { if (t > PP[20]) { S(GF[n]); H_(); return t > T.bonk[0] ? J() : p; } const x = T.pets[pet] - .35, u = clamp(seg(t, x, x + .6), 0, 1), A = GF[n], B = PF[n]; S([lerp(A[0], B[0], u), lerp(A[1], B[1], u)]); p.y = Math.sin(u * PI) * 8; H_(); if (u > 0 && u < 1) { p.roll = u * PI * 2 * (fig ? 0 : 1); if (fig) p.armL = p.armR = [-2.7, .5]; return p; } if (u >= 1 && t < x + 1.6) { p.y = 1.2 * Math.abs(Math.sin((t - x) * 8)); if (fig) p.armR = [-2.8, .1]; return p; } return t > T.webs && t < T.out || t > T.bonk[0] ? J() : p; }
    if (t < PP[24]) { S(GF[n]); H_(); return inn(t, T.n90, PP[23]) || t > T.n84 ? J() : p; }
    if (t < PP[25]) { const Q = { snaky: [-13, 17], chill: [-4, 18], moo: [5, 16], toast: [-30, 10], wicky: [-22, 21] }[n], x = [T.vthrow, T.freeze, T.milk][pet]; S(Q); H_(); if (x && inn(t, x - .3, x + 1)) { p.lean = -.15 + .35 * up(t, x - .15, x); p.y = 1.4 * pulse(t, x - .3, .4); if (fig) aim1(p); else p.armL = p.armR = [-1.7, 0]; return p; } return t > T.err[0] ? J() : p; }
  }
  if (t < PP[18]) { S(GF[n]); p.z -= 11; if (n === 'grinch') p.x -= 4; H_(); return t > T.pets[0] ? J() : p; }
  if (t < PP[19]) { if (n === 'spider' || n === 'anti') { const s = n === 'spider' ? 1 : -1, a0 = T.webs - .7, u = clamp(seg(t, a0, T.st2), 0, 1); if (t < a0) { S(GF[n]); H_(); return p; } if (u < 1) { const a = 2.8 - s * u * PI * 4 + (s < 0 ? .4 : 0); p.x = HX + Math.cos(a) * 23; p.z = HZ + 2 + Math.sin(a) * 17; p.y = 6 + 26 * Math.sin(u * PI) ** .6 * (s > 0 ? 1 : .72) + 3 * Math.sin(u * 20); p.ry = Math.atan2(Math.sin(a) * s, -Math.cos(a) * s); p.armR = [-2.9, .1]; p.armL = [-1.4, .4]; p.legs = [.7, -.4]; p.lean = .3; const q = Math.min(1, u * 9, (1 - u) * 9), G = s > 0 ? [-1, 12] : [-4, 4]; p.x = lerp(u < .5 ? GF[n][0] : G[0], p.x, q); p.z = lerp(u < .5 ? GF[n][1] : G[1], p.z, q); p.y *= q; return p; } S(s > 0 ? [-1, 12] : [-4, 4]); H_(); const y = t > T.sq ? Math.abs(Math.sin((t - T.sq) * 8)) : 0; p.armL = p.armR = [-1.5 + Math.sin(t * 20) * .08, -.1]; p.lean = -.2 - .15 * y; p.x -= y; return p; } S(GF[n]); H_(); return t > T.webs ? J() : p; }
  if (t < PP[20]) { if (n === 'spider' || n === 'anti') { const G = n === 'spider' ? [-1, 12] : [-4, 4], u = clamp(seg(t, T.out, T.out + .8), 0, 1); S([lerp(G[0], GF[n][0], u), lerp(G[1], GF[n][1], u)]); H_(); if (u > 0 && u < 1) { p.y = Math.sin(u * PI) * 9; p.armL = p.armR = [-2.5, .8]; return flipA(p, -u * PI * 2); } if (u >= 1 && t < T.out + 2.4) { p.sit = 1; p.look = Math.sin(t * 6 + k) * .5; return p; } p.armL = p.armR = [-1.5, -.1]; return p; } S(GF[n]); H_(); return t > T.out && fig ? scared(p, t, k) : p; }
  if (t < PP[21]) { if (n === 'grinch') { const u = move(p, GF.grinch, [0, 13], t, PP[20] + .1, T.throw - PP[20] - .4, k); if (u < 1) return p; H_(); const x = [...T.bonk, T.bonk[2] + .35, T.bonk[2] + .65, T.bonk[2] + .95].find(b => t < b - .4 + .2); if (x) { const a = clamp(seg(t, x - .75, x - .45), 0, 1), b = clamp(seg(t, x - .45, x - .3), 0, 1); p.armR = [lerp(-.6, lerp(-3, -1.1, b), a), .1]; p.armL = [-1.2, .3]; p.lean = lerp(-.1, .2, b); return p; } return cheerA(p, t, k); } S(GF[n]); H_(); return t > T.bonk[0] ? J() : p; }
  if (t < PP[23]) { S(GF[n]); H_(); if (t < T.mc) return t > T.turn + .3 ? J() : p; return inn(t, T.n90, PP[23]) ? J() : p; }
  if (t < PP[24]) { if (n === 'anti') { S([-4, 13]); H_(); if (t < T.venom - .5) { p.armL = p.armR = [-2.4, .7]; return p; } if (t < T.venom + 1.4) { both(p); p.x += Math.sin(t * 44) * .08; return p; } return cheerA(p, t, k); } S(GF[n]); H_(); return t > T.n84 ? J() : p; }
  if (t < PP[27]) { S(GF[n]); if (fig && n === 'gon') S([-30, 21]); H_(); const y = t < PP[25] ? t > T.err[0] : t < PP[26] ? t > T.hit : t < T.arm; return y ? J() : inn(t, T.homing + .6, T.hit - .3) && fig ? (p.look = Math.sin(t * 4) * .7, p) : p; }
  if (t < PP[29]) { S(GF[n]); if (n === 'gon') S([-30, 20]); if (pet >= 0) S([GF[n][0] - 3, GF[n][1] - 2]); if (n === 'wicky') S([-23, 3]); face(p, -3, 15, .8); return t > T.champ ? J() : fig ? clap(p, t, k) : p; }
  if (t < PP[32]) { S(GF[n]); H_(); if (t > FALLT - .1) { p.lean = -.2 * pulse(t, FALLT, .8); return t > FALLT + .6 ? J() : p; } return J(); }
  S(WIN[n] || [0, 0]); if (t < PP[33]) return dance(p, n, t, k); if (t < PP[34]) { face(p, 0, 15, .7); return J(); } if (p.x > 14 && p.x < 40) { p.x -= 34; p.z += 3; } face(p, ...DOOR, .7); return fig ? wave(p, t, k) : glad(p, n, t, k);
}
function baddyPose(p, n, t, k) {
  const i = BADDY.indexOf(n), S = a => { p.x = a[0]; p.z = a[1]; return p; }; p.scale = ACT[n].sc || 1; if (t < PP[7]) return OFF; const zz = q => { q.armL = q.armR = [-1.5 + Math.sin(t * 4 + k) * .15, .05]; q.roll = Math.sin(t * 4 + k) * .06; return q; };
  if (t < PP[8]) { if (n === 'king') { const u = move(p, [52, -4], [52, 12], t, T.dooms - .3, T.king - T.dooms + .2, k); if (u < 1) return p; p.armR = [-2.6, .3]; p.armL = [-.6, .9]; p.y = 1.8 * pulse(t, T.king + .1, .4); return p; } const a = [-23 + i * 7.5, 15 - (i % 2) * 2], u = seg(t, PP[7], T.zom + .4); p.x = a[0]; p.z = lerp(a[1] - 16, a[1], clamp(u, 0, 1)); if (u < 1) walkA(p, t * .8, k, .6); if (t > T.zom + .7) return wave(p, t, k); return zz(p); }
  if (t < PP[9]) { S(n === 'king' ? [26, 0] : [-22 - i * 7, 3]); return t > T.joins ? cheerA(p, t, k) : p; }
  if (t < PP[32]) { S(GF[n]); atH(p, t); const y = inn(t, T.dbl, PP[11]); if (y) return scared(p, t, k); if (inn(t, T.atk - .4, PP[12])) { p.armL = p.armR = [-1.7, 0]; p.x += Math.sin(t * 40 + k) * .08; return p; } if (inn(t, T.stab, T.stable - .4) || inn(t, T.slid, T.almost) || inn(t, T.webs, T.out) || inn(t, T.bonk[0], PP[21]) || inn(t, T.n90, PP[23]) || inn(t, T.n84, PP[24]) || inn(t, T.err[0], PP[25]) || inn(t, T.hit, T.arm) || t > T.champ) return n === 'king' ? raiseP(p, t, k) : cheerA(p, t, k); return n === 'king' ? crossed(p) : zz(p); }
  S(WIN[n]); return t < PP[34] ? joy(p, n, t, k) : wave(face(p, ...DOOR, .6), t, k);
}
function heroPose(p, n, t, k) {
  const i = Object.keys(HEROT).indexOf(n), iron = n === 'iron', dc = n in DC, S = a => { p.x = a[0]; p.z = a[1]; return p; };
  if (inn(t, PP[5], T.same - .2) && (iron || n === 'bat')) { S([iron ? 8 : 15.5, 14]); if (t < T.h2v) return champ(p); p.y = 1.2 * pulse(t, T.h2v, .4); p.ry = -.15; crossed(p); p.nod = .15; return p; }
  const t0 = iron ? T.iron - .55 : dc ? T.dc - .4 + (i - 6) * .1 : T.av - .55 + (i - 1) * .1; if (t < t0) return OFF; const H0_ = HEROT[n], u = clamp(seg(t, t0, t0 + .5), 0, 1);
  if (t < PP[10]) { S(H0_); p.y = 34 * (1 - u * u); p.ry = faceTo(p.x, p.z, -9, 17) * .55; if (u < 1) { p.armL = p.armR = [-2.5, .6]; return p; } if (t < t0 + .85) { p.legs = [.8, -.3]; p.lean = .25; return p; } if (iron) { p.armR = [-1.6, .1]; p.armL = [-.5, .9]; return p; } p.armL = p.armR = i % 3 === 0 ? [-1.15, -.75] : i % 3 === 1 ? [-.4, .95] : [-1.5, .2]; return p; }
  if (t < PP[11]) { S(DEF[n]); face(p, HX, HZ); if (iron) { const v = clamp(seg(t, T.dbl - 1, T.dbl - .3), 0, 1); if (v >= 1) return OFF; if (v > 0) { p.x = lerp(p.x, HX - 5, v); p.z = lerp(p.z, HZ + 5, v); p.y = lerp(0, 22, v) + Math.sin(v * PI) * 7; p.armL = p.armR = [.3, .3]; p.scale = 1 - .5 * v; return p; } } if (t < T.dbl) { p.armL = p.armR = [-1.9 + Math.sin(t * 8 + i) * .15, .05]; p.nod = -.2; return p; } return cheerA(p, t, k); }
  if (iron) { if (t < FALLT) return OFF; if (t < PP[32]) { const v = clamp(seg(t, FALLT, FALLT + 1.1), 0, 1); p.x = lerp(HX, 16, v); p.z = lerp(HZ, 13, v); p.y = lerp(18, 0, v) + Math.sin(v * PI) * 10; if (v < 1) { p.armL = p.armR = [-2.4, .8]; return flipA(p, v * PI * 4); } p.sit = 1; p.y = -.1; p.look = Math.sin(t * 5) * .55; return p; } }
  if (t < PP[32]) { S(DEF2[n] || [0, -24]); atH(p, t); if (t > FALLT) return huh(p); if (inn(t, T.stable, PP[15]) || inn(t, T.out, PP[20])) return cheerA(p, t, k); if (inn(t, T.slid, T.almost + 1) || t > T.err[0]) return scared(p, t, k); return crossed(p); }
  S(WIN[n]); if (t < PP[33]) return t < T.xmas ? clap(p, t, k) : joy(p, n, t, k); if (t < PP[34]) return clap(face(p, 0, 15, .6), t, k); if (p.x > 14 && p.x < 42) { p.z -= 14; p.x += p.x < 30 ? -34 : 14; } return wave(face(p, ...DOOR, .6), t, k);
}
const doomsAt = t => {
  const R = [], D = (x, z, o = {}) => R.push({ x, z, y: 0, ry: 0, ...o }); if (t < PP[7] || pl(t) === 'wild') return R; const C2 = ['#7a3fc0', '#9a4ad0', '#5a3ab0', '#b04a9a'], H_ = (x, z) => faceTo(x, z, hulkX(t), HZ);
  if (t < PP[8]) { if (t < T.alien - .3) return R; for (let i = 0; i < 4; i++) { const u = eo(clamp(seg(t, T.alien - .3 + i * .12, T.alien + .5 + i * .12), 0, 1)); D(1.5 + i * 6.6, 14 - (i % 2) * 3, { y: lerp(34, 5 + (i % 2) * 3 + Math.sin(t * 3 + i) * .7, u), pod: 1, col: ['#4aa84a', '#3a9ac0'][i % 2], arm: 2.6 + Math.sin(t * 9 + i) * .3 }); } for (let i = 0; i < 5; i++) { const u = clamp(seg(t, T.dooms - .5 + i * .06, T.dooms + .3 + i * .06), 0, 1); if (u > 0) D(25 + i * 4.6 - (i > 3 ? 1 : 0), lerp(-2, 15 - (i % 2) * 4, u), { col: C2[i % 4], walk: u < 1 ? t * 12 : 0, arm: u < 1 ? .4 : 2.6 + Math.sin(t * 9 + i) * .3, y: u < 1 ? 0 : Math.abs(Math.sin(t * 7 + i)) * .8 }); } return R; }
  if (t < PP[9]) { const g = T.defeat + .15, a = up(t, PP[8] + .1, g - .3); if (t < g) D(lerp(24, 8.6, a), 14, { ry: -1.2, col: '#a02a3a', walk: a < 1 ? t * 14 : 0, arm: 1.6 + Math.sin(t * 12) * .3, s: 1.35 }); else if (t < T.joins) { const u = clamp(seg(t, g, g + .7), 0, 1); D(lerp(8.6, 17, u), 14, { ry: -1.2, col: '#a02a3a', y: Math.sin(u * PI) * 5, lean: -1.4 * u, s: 1.35, arm: .2 }); } else { const u = up(t, T.joins, T.joins + .5); D(lerp(17, 5.5, u), 14.5, { ry: -.25 * (1 - u), col: '#7a3fc0', s: 1.35, y: Math.sin(u * PI) * 3 + (u >= 1 ? Math.abs(Math.sin(t * 7)) * .9 : 0), arm: 2.7 + Math.sin(t * 9) * .3, sad: 1 }); } for (let i = 0; i < 4; i++) D(16 + i * 6, 3 - (i % 2) * 4, { pod: 1, y: 5, col: '#4aa84a', arm: t > T.joins ? 2.6 : 0 }); return R; }
  if (t < PP[32]) { const y = inn(t, T.stab, T.stable - .4) || inn(t, T.slid, T.almost) || inn(t, T.webs, T.out) || inn(t, T.bonk[0], PP[21]) || inn(t, T.n90, PP[23]) || inn(t, T.err[0], PP[25]) || inn(t, T.hit, T.arm) || t > T.champ; for (let i = 0; i < 5; i++) { const x = -58 + i * 4.8, z = 13 + (i % 2) * 5 + 8; D(x, z, { ry: H_(x, z), col: C2[i % 4], arm: inn(t, T.atk - .3, PP[12]) ? 1.6 : y ? 2.7 + Math.sin(t * 9 + i) * .3 : 0, y: y ? Math.abs(Math.sin(t * 7 + i)) * .9 : 0 }); } for (let i = 0; i < 4; i++) { const x = -52 + i * 8, z = -10 + (i % 2) * 4; D(x, z, { ry: H_(x, z), pod: 1, y: 12 + (i % 2) * 3 + Math.sin(t * 2.4 + i) * .8, col: ['#4aa84a', '#3a9ac0'][i % 2], arm: y ? 2.7 : 1 }); } return R; }
  for (let i = 0; i < 4; i++) D(-54 + i * 4.8, 24 + (i % 2) * 3, { col: C2[i], arm: 2.6 + Math.sin(t * 9 + i) * .3, y: Math.abs(Math.sin(t * 7 + i)) * .9, ry: .4 }); for (let i = 0; i < 4; i++) D(-30 + i * 20, -8, { pod: 1, y: 19 + Math.sin(t * 2 + i) * 1.4, col: ['#4aa84a', '#3a9ac0'][i % 2], arm: 2.6 + Math.sin(t * 9 + i) * .3 }); return R;
};
function hulkPose(p, t) {
  if (t < T.made - .4 || t > FALLT) return OFF; p.x = hulkX(t); p.z = HZ; p.ry = -.72; p.scale = HS; p.armL = -.15 + Math.sin(t * 1.7) * .05; p.armR = -.15 + Math.sin(t * 1.7 + 1) * .05; p.bob = Math.sin(t * 2.1) * .12; p.breakU = 0; p.eyeOn = t > T.dbl - .3 && Math.floor(t * 6) % 23 !== 0; p.spread = .06; p.look = 0;
  const jolt = (x, d = .7, k = .22) => { p.lean = (p.lean || 0) - k * pulse(t, x, d); p.roll = (p.roll || 0) + Math.sin(t * 40) * .03 * (inn(t, x, x + d) ? 1 : 0); }, proud = (a, b) => { const k = up(t, a, a + .3) * (1 - up(t, b - .3, b)); p.armL = lerp(p.armL, -2.2 + Math.sin(t * 8) * .12, k); p.armR = lerp(p.armR, -2.2 + Math.sin(t * 8) * .12, k); p.spread += .7 * k; p.bob += Math.abs(Math.sin(t * 7)) * .4 * k; };
  if (t < T.dbl) { p.armL = p.armR = -.1; p.bob = 0; return p; } if (t < PP[12]) { proud(T.dbl + .1, PP[11]); if (t > T.atk) { p.armL = p.armR = -.5; p.spread = .5; [0, .4, .8, 1.2, 1.6].forEach(d => p.bob -= .15 * pulse(t, T.atk + d, .2)); proud(T.atk + 2.2, PP[12] + .3); } return p; }
  if (t < PP[15]) { jolt(T.stab, .9, .28); if (inn(t, T.stab, T.stable - .4)) p.roll = Math.sin(t * 34) * .02; if (t > T.stable - .4) { p.spread = .8 * pulse(t, T.stable - .4, .5); proud(T.stable, PP[15] + .2); } return p; }
  if (t < PP[17]) { const w = up(t, T.slid - .2, T.slid + .2), e = up(t, T.fall - .5, T.fall) * (1 - up(t, T.almost + 1.2, T.almost + 1.6)); p.lean = -.12 * w * (1 - up(t, T.slid + 1.8, T.slid + 2.4)) - e * (.3 + .13 * Math.sin((t - T.fall) * 3.6)); p.roll = Math.sin(t * 5) * .06 * e; p.armL = p.armR = lerp(-.3, -1.8, Math.max(w * (1 - up(t, T.slid + 1.8, T.slid + 2.2)) * .5, e)); if (e > .1) { p.armL += Math.sin(t * 14) * .7 * e; p.armR += Math.cos(t * 14) * .7 * e; p.spread = .7 * e; } const h = clamp(seg(t, T.almost + 1.5, T.almost + 2.6), 0, 1); p.y = Math.sin(h * PI) * 12; return p; }
  if (t < PP[19]) { if (t < T.webs) { p.armL = p.armR = -.7; p.spread = .4; T.pets.forEach((x, i) => p.look = lerp(p.look, [-.2, .1, -.1, .2, 0][i], up(t, x, x + .2))); } const w = up(t, T.webs - .2, T.webs + .8); if (t > T.webs - .2) { p.armL = lerp(-.7, 0, w); p.armR = lerp(-.7, 0, w); p.spread = lerp(.4, .02, w); p.roll = Math.sin(t * 24) * .025 * w; [0, .42, .84].forEach(d => p.sqz = (p.sqz || 0) + pulse(t, T.sq + d, .35)); } return p; }
  if (t < PP[20]) { p.spread = .02; p.roll = Math.sin(t * 40) * .04 * (t < T.out ? 1 : 0); if (t > T.out - .05) { p.spread = 1.1 * pulse(t, T.out - .05, 1.4); p.roll = 0; proud(T.out + 1.2, PP[20] + .2); } return p; }
  if (t < PP[21]) { p.armL = p.armR = -.6; p.spread = .3; [...T.bonk, ...[.35, .65, .95].map(d => T.bonk[2] + d)].forEach((x, i) => { jolt(x, .3, .1); p.nodH = (p.nodH || 0) + .35 * pulse(t, x, .3); p.look += (i % 2 ? .4 : -.4) * pulse(t, x, .3); }); return p; }
  if (t < PP[23]) { if (t < T.blast) proud(PP[21] + .3, PP[22]); jolt(T.blast + .15, 1.7, .2); if (inn(t, T.blast, T.blast + 1.7)) p.roll = Math.sin(t * 40) * .03; return p; }
  if (t < PP[24]) { p.armL = p.armR = -.4; jolt(T.venom + .35, 1.2, .22); return p; }
  if (t < PP[25]) { p.armL = p.armR = -.3; jolt(T.vthrow + .4, .6, .12); jolt(T.milk + .15, .6, .14); if (t > T.freeze + .3 && t < T.milk) p.bob = 0; if (t > T.err[0]) { p.roll = Math.sin(t * 9) * .06; p.look = Math.sin(t * 7) * .6; p.armL = -.4 + Math.sin(t * 11) * .5; p.armR = -.4 + Math.cos(t * 9) * .5; } return p; }
  const lim = up(t, T.hit + .3, T.hit + .8); p.limp = lim; if (t < PP[26]) { p.look = Math.sin(t * 1.5) * .3; jolt(T.hit, 1.3, .34); return p; }
  if (t < PP[27]) { if (t > T.arm) { p.armL = -2 + Math.sin(t * 6) * .3; p.spread = .3; p.look = -.4 * Math.sin(t * 3); } return p; }
  if (t < PP[29]) { p.nodH = .2; p.roll = Math.sin(t * 2) * .03; return p; }
  if (t < PP[30] + .3) { const u = clamp(seg(t, T.circ, PP[30]), 0, 1); p.look = Math.sin(t * (3 + 5 * u)) * .8; p.roll = Math.sin(t * (3 + 4 * u)) * .07 * u; p.armL = -.5 + Math.sin(t * 7) * .3; return p; }
  jolt(T.blow, .9, .4); if (t > T.snap - .1) { p.spread = .02; p.armL = 0; p.roll = Math.sin(t * 46) * .035; if (t > T.sys) { p.nodH = .35 * (1 - up(t, T.sys + .3, T.sys + .7)); p.bob = .3 * Math.sin(t * 30) * up(t, T.sys + .8, FALLT); } } return p;
}
function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, W_ = pl(t); const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25;
  if (ty === 'hulk') return W_ === 'bed' ? hulkPose({ ...p, armL: 0, armR: 0, look: 0 }, t) : OFF; if (W_ === 'wild') return wildPose(p, n, t, k);
  if (n === 'ricky') return rickyBed(p, t, k); if (n in HEROT) return heroPose(p, n, t, k); if (BADDY.includes(n)) return baddyPose(p, n, t, k); return crewPose(p, n, t, k);
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return f.arms ? (f.arms[i].hand).localToWorld(V(0, dy, 0)) : f.root.position.clone().add(V(0, 5, 0)); };
const HB = (x, y, z) => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.body.localToWorld(V(x, y, z)); }, WP = o => { o.updateWorldMatrix(true, false); return o.getWorldPosition(V()); };
const poseHulk = (r, t0) => { const h = ACT.hulk.f; h.pose({ ...W3(r), t: t0 }); if (r.vis === false) return; h.head.rotation.x = r.nodH || 0; h.head.rotation.y = r.look || 0; h.arms[0].rotation.z = -(r.spread || 0); h.arms[1].rotation.z = (r.spread || 0) * (1 - (r.limp || 0)) + .12 * (r.limp || 0); if (r.limp) h.arms[1].rotation.x = lerp(h.arms[1].rotation.x, .25 + Math.sin(t0 * 2.2) * .08, r.limp); if (r.sqz) { const s = HS * (1 - .07 * r.sqz); h.root.scale.set(s, HS * (1 + .05 * r.sqz), s); } };
// ---- the plates of the armor: they fly in when it is built, and fly off at the end
const PIECES = []; { const S = suit.parts; let i = 0; const all = [...Object.entries(S).flatMap(([, v]) => v), ...suit.F]; all.filter((m, j) => all.indexOf(m) === j && !S.tag.includes(m)).forEach(m => { i++; const a = i * 2.4, r = 8 + (i % 6) * 4.4; PIECES.push({ m, t: FALLT + (i % 6) * .05, x: clamp(HX + Math.cos(a) * r * 1.2, 4, 58), z: clamp(-12 + Math.sin(a) * r * .6, -30, 4), i }); }); }
PIECES.forEach((o, i) => { o.c = o.m.clone(); o.c.visible = false; scene.add(o.c); o.ax = V(Math.sin(i * 3.1), Math.cos(i * 1.7), Math.sin(i * 5.3)).normalize(); });
let pieceReady = false; const QA = new THREE.Quaternion();
function readyPieces() { pieceReady = true; const snap36 = (tt, a) => { poseHulk(actorPose('hulk', q(tt)), q(tt)); ACT.hulk.f.root.updateMatrixWorld(true); PIECES.forEach(o => { const p = V(), r = new THREE.Quaternion(), s = V(); o.m.matrixWorld.decompose(p, r, s); o[a] = { p, r, s }; }); }; snap36(T.dbl - .2, 'b'); const ys = [...PIECES].sort((a, b) => a.b.p.y - b.b.p.y); ys.forEach((o, i) => { o.tb = T.made + (i / ys.length) * (T.dbl - T.made - .35); }); snap36(FALLT - .1, 'f');
  PIECES.forEach(o => { const g = o.m.geometry.parameters || {}, flat = g.height > 1.4 * (g.width || 9), hh = (flat ? g.depth || g.width : g.height || g.radius * 2 || 1.5) / 2; o.q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(flat ? PI / 2 : 0, o.x * 2.1, 0, 'YXZ')); o.p1 = N(o.x, o.z, hh * HS + .25); const a = o.i * 1.9; o.s0 = N(HX + Math.cos(a) * 34, HZ - 6 + Math.sin(a) * 20, 24 + (o.i % 5) * 7); }); }

// ============ state ============
const LOOK = { bed: ['#fff0e0', 2.3, 2.7, .55, .7], wild: ['#ffc890', 2.7, 2.3, .55, .45], dim: ['#c8b0ff', 1.2, 1.6, .34, .4] };
function drawBeams(t0) {
  BM.forEach(b => b.visible = false); const pw = (a, b, e = .12) => up(t0, a, a + .08) * (1 - up(t0, b - e, b)), on = (i, A, B, a, b, k = 1) => { if (inn(t0, a, b)) BM[i].update(A(), B(), k * pw(a, b), t0); }, H_ = (n, i = 1, y = -1.4) => () => handOf(n, i, y), CH = (x = 0, y = 0) => () => HB(x, 10.6 + y, 3.2);
  if (pl(t0) !== 'bed') return; if (inn(t0, PP[10], T.dbl)) [['iron', 9], ['cap', 10], ['bat', 11], ['dc0', 12], ['av0', 3], ['dc2', 4]].forEach(([n, i], j) => { if (n !== 'iron' || t0 < T.dbl - 1.05) BM[i].update(handOf(n, 1, -1), N(HX, HZ, lerp(2, 26, seg(t0, T.made, T.dbl))), .8 * up(t0, PP[10] + .2 + j * .05, PP[10] + .5 + j * .05), t0); });
  const e = T.atk + 1.9; on(1, H_('ricky'), CH(1.7, 0), T.atk, e, .7); on(2, H_('goku'), CH(-2, 2), T.atk + .2, e); on(3, H_('gon'), CH(0, -3), T.atk + .3, e); on(4, H_('opm'), CH(2.5, 2), T.atk + .4, e); on(12, H_('king'), CH(-3, -1), T.atk + .5, e); on(5, H_('spider'), CH(-4, 1), T.atk + .1, e); on(6, H_('anti'), CH(-3.4, 3), T.atk + .1, e);
  on(0, () => core.position, CH(0, 0), T.core + .1, T.slid + 2, 1.2); const sw = T.webs - .6; if (inn(t0, sw, T.out)) { const z = t0 < T.st2 ? 1 : 0, a = t0 * 7; BM[5].update(handOf('spider', 1, -.5), z ? HB(Math.cos(a) * 5.4, 13 - 9 * seg(t0, sw, T.st2), 3.2) : HB(-1, 11, 3.6), z ? 1 : 1.6, t0); BM[6].update(handOf('anti', 1, -.5), z ? HB(-Math.cos(a) * 5.4, 12 - 8 * seg(t0, sw, T.st2), 3.2) : HB(-2, 7, 3.6), z ? 1 : 1.6, t0); }
  on(1, () => handOf('ricky', 1, -1.6), CH(1.7, 0), T.blast, T.blast + 1.7, 1); on(0, () => handOf('ricky', 0, -1.6), CH(-1.7, 0), T.blast, T.blast + 1.7, .8); on(7, () => ACT.chill.f.root.position.clone().add(V(1.5, 6, 0)), CH(-1.6, -.8), T.freeze, T.freeze + 1.1); on(8, () => ACT.moo.f.root.position.clone().add(V(1.6, 5, 0)), CH(1.6, -3), T.milk, T.milk + .95);
}
function state(t0) {
  const t = q(t0), st = shotAt(t0), P_ = pl(t0), B_ = P_ === 'bed', dim = B_ && (inn(t0, T.watch, PP[22]) && t0 > T.mc - .1 || inn(t0, T.absorb - .3, PP[29])), [kc, ki, so, env, hl] = LOOK[dim ? 'dim' : P_], R0 = ACT.ricky.f.root.position; if (!pieceReady) readyPieces();
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = so; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl); voidS.visible = B_; eve.visible = !B_; for (const k in WORLD) WORLD[k].visible = k === P_; DESK.forEach(o => o.visible = false);
  if (B_) { bedW.set(t0); voidW.set(t0); const d1 = inn(t0, PP[3], PP[4]), d2 = t0 > PP[34]; door.visible = d1 || d2; if (door.visible) { door.open(d1 ? up(t0, PP[3] + .5, PP[3] + 1.1) * (1 - up(t0, PP[4] - .9, PP[4] - .5)) : up(t0, PP[34] + .4, PP[34] + 1)); door.scale.setScalar(.92 * eo(clamp(seg(t0, d1 ? PP[3] - .05 : PP[34] - .05, (d1 ? PP[3] : PP[34]) + .35), 0, 1)) + .001); } gift.visible = inn(t0, PP[4], PP[5]); if (gift.visible) { gift.set(seg(t0, T.anti - .5, T.anti + .25), t0); const w = up(t0, T.need, T.here) * (t0 < T.anti - .4 ? 1 : 0); gift.rotation.z = Math.sin(t0 * 30) * .035 * w; gift.position.y = Math.abs(Math.sin(t0 * 14)) * .8 * w; } }
  snow.update(t0, B_, N(0, 4, -2), 130, 80, 46);
  // what Ricky carries
  { const w = B_ && (inn(t0, PP[8], T.joins + .1) || inn(t0, T.sword, T.stable + .3) || inn(t0, PP[27], PP[33])); first.visible = w; let s = 1.7; if (t0 > PP[28]) s = lerp(1.7, 2.5, up(t0, T.absorb, PP[29] - .5)); if (t0 > PP[30]) s = lerp(2.5, 4.6, up(t0, PP[30] + .1, T.swing)); if (t0 > T.blow + .9) s = lerp(4.6, 2, up(t0, T.blow + .9, T.blow + 1.4)); if (t0 > PP[32]) s = 1.7; first.scale.setScalar(s); const lev = inn(t0, T.stab - .8, T.stable) || inn(t0, PP[30], T.blow + .9) || inn(t0, PP[8], T.joins); first.rotation.x = lev ? PI / 2 + .05 : inn(t0, PP[29], PP[30]) ? PI / 2 : PI + .15; pack.visible = t0 > PP[34]; }
  planted.visible = inn(t0, PP[12], T.sword); if (planted.visible) { planted.position.copy(N(-.6, 17.2, 5.2)); planted.rotation.z = Math.sin(t0 * 40) * .03 * up(t0, PP[12] + .3, T.sword); }
  thePow.visible = inn(t0, T.than - .25, PP[13]); if (thePow.visible) { thePow.set?.(t0, .25); thePow.position.copy(N(11, 13, 4 + Math.sin(t0 * 2) * .3)); thePow.rotation.set(0, t0 * .5, .12); thePow.scale.setScalar(.62 * eo(clamp(seg(t0, T.than - .25, T.than + .2), 0, 1)) + .001); }
  // the cast
  Object.entries(ACT).forEach(([n, a]) => { const r = actorPose(n, t); if (a.type === 'hulk') return poseHulk(r, t0); a.f.pose({ ...W3(r), t: t0, blink: r.blink || (blink(t, a.k) && a.type === 'fig') }); });
  dooms.begin(); doomsAt(t).forEach(d => dooms.add1({ ...d, v: N(d.x, d.z, d.y) })); dooms.end();
  cubes.forEach((c, i) => { const Q = [[-13, -16], [13, -14], [-10, -27]][i], u = up(t0, T.friends - .2 + i * .25, T.friends + .4 + i * .25), s = t0 > PP[35]; c.pose({ vis: !B_ && (u > 0 || s), ...(() => { const v = N(...(s ? [[-10, 10], [9.5, 9], [16, 4]][i] : Q), lerp(-6, 0, s ? 1 : u) + Math.abs(Math.sin(t0 * 6 + i * 2)) * 1.3); return { x: v.x, y: v.y, z: v.z }; })(), ry: s ? [.35, -.35, -.5][i] : [.3, -.3, .2][i], sq: Math.sin(t0 * 12 + i * 4) * .25 }); c.root.scale.setScalar(.95); });
  // the armor
  const hv = B_ && ACT.hulk.f.root.visible, err = inn(t0, T.err[0], PP[25]), mine = t0 > T.sys; dress.set(t0, { on: hv && t0 > T.dbl - .35, err: err || inn(t0, T.hit, PP[27]), mine });
  crk.set(t0, { gone: !hv || t0 < T.dbl, hole: 0, sockets: 0, cracks: t0 < T.stab ? 0 : t0 < T.blast ? 1 : t0 < T.venom ? 2 : t0 < T.err[0] ? 3 : t0 < T.hit ? 4 : 6, sparks: inn(t0, T.stab, T.stab + 1) || inn(t0, T.blast, T.blast + 1.8) || err || t0 > T.hit }); webWrap.set(hv ? inn(t0, T.webs - .5, T.out) ? clamp(seg(t0, T.webs - .4, T.st2), 0, 1) : 0 : 0); webWrap.scale.setScalar(1 + .05 * up(t0, T.sticky, T.st2));
  { const K = [t0 < T.out ? up(t0, T.sticky, T.st2 + .5) : 0, inn(t0, T.venom, PP[28]) ? up(t0, T.venom + .3, T.venom + 1) : 0, t0 < PP[28] ? up(t0, T.vthrow + .4, T.vthrow + .8) : 0, t0 < T.hit ? up(t0, T.freeze + .2, T.freeze + .9) : 0, t0 < T.hit ? up(t0, T.milk + .1, T.milk + .8) : 0]; SPL.forEach((s, i) => s.set(hv ? K[i] : 0)); }
  PIECES.forEach(o => { const off = t0 >= o.t, bl = t0 < o.tb, c = o.c; o.m.visible = !off && !bl; const fly = B_ && bl && t0 > o.tb - .75 && t0 > PP[10], v = fly || B_ && off && t0 < PP[33]; c.visible = v; if (!v) return; if (fly) { const e = clamp((t0 - o.tb + .75) / .75, 0, 1), w = e * e * (3 - 2 * e); c.scale.copy(o.b.s); QA.setFromAxisAngle(o.ax, (1 - w) * 7); c.quaternion.copy(o.b.r).premultiply(QA); c.position.copy(o.s0).lerp(o.b.p, w); return; } const e = clamp((t0 - o.t) / 1.25, 0, 1); c.scale.copy(o.f.s); QA.setFromAxisAngle(o.ax, (1 - e) * 11 * Math.min(1, e * 6)); c.quaternion.copy(o.f.r).slerp(o.q1, e).premultiply(QA); c.position.copy(o.f.p).lerp(o.p1, e); c.position.y += Math.sin(e * PI) * 14; }); suit.lt.emissiveIntensity = 1.8 + .6 * Math.sin(t0 * 7);
  // cores, comets and beams
  { let v = null, s = 1.4; if (B_ && inn(t0, PP[15] + .2, T.slid + 2.1)) { v = t0 < T.core ? handOf('ricky', 1, -1.9) : handOf('ricky', 1, -2.2); s = 1.3 + .5 * pulse(t0, T.core, .4); } if (B_ && inn(t0, PP[25] + .2, T.homing)) v = handOf('ricky', 1, -1.9); core.visible = !!v; if (v) { core.position.copy(v); core.scale.setScalar(s); core.set(t0, .7); } }
  { const go = (c, a, b, pts, len) => { if (!B_ || !inn(t0, a, b)) return false; c.draw(curve(pts()), clamp((t0 - a) / (b - a), 0, 1), len, 1, t0); return true; }, CH = (x, y) => HB(x, y, 3.2);
    if (!go(comet, T.homing, T.hit, () => [handOf('ricky', 1, -1.6), N(8, 12, 12), N(30, 20, 26), N(56, 6, 34), N(58, -26, 34), N(30, -38, 40), N(-6, -30, 36), N(-24, -6, 28), N(-16, 18, 16), N(0, 16, 16), CH(0, 10.6)], .14)) comet.visible = false;
    if (!go(goo, T.venom, T.venom + 1.3, () => [handOf('anti', 1, -1), N(4, 13, 17), CH(1.4, 9.4)], .85)) goo.visible = false; if (!go(venomC, T.vthrow, T.vthrow + .75, () => [headOf('snaky', 6), N(2, 13, 18), CH(-1.8, 9.6)], .5)) venomC.visible = false; }
  drawBeams(t0);
  // the Grinch's presents
  gifts.forEach((g, i) => { const x = i < 3 ? T.bonk[i] : T.bonk[2] + .35 + (i - 3) * .15, a = x - .42, v = B_ && inn(t0, a, x + 1.3); g.visible = v; if (!v) return; const A = N(1, 13, 7), H_ = HB([-1, 1.4, 0, -3, 3, 0, -2, 2, 1][i], i < 3 ? 14.6 : 7 + (i % 4) * 2, 3); if (t0 < x) { const u = seg(t0, a, x); g.position.copy(A).lerp(H_, u); g.position.y += Math.sin(u * PI) * 6; } else { const u = (t0 - x) / 1.3; g.position.copy(H_).lerp(N(-2 + i * 3.4, 6 + (i % 3) * 4, 0), Math.min(1, u)); g.position.y = lerp(H_.y, N(0, 0).y + .2, u * u) + Math.sin(u * PI) * 6; } g.rotation.set(t0 * 9 + i, t0 * 7, 0); });
  // the badges, the powers of Ricky and the trail
  badges.forEach((b, i) => { const x = i < 4 ? T.bad[i] : T.champ, v = B_ && inn(t0, x - .1, T.absorb + .5 + i * .22); b.visible = v; if (!v) return; const s = eo(clamp(seg(t0, x - .1, x + .25), 0, 1)), a = PI * (i < 4 ? [.98, .74, .26, .02][i] : .5), P0 = N(-3 + Math.cos(a) * 12.5, 13, 7 + Math.sin(a) * 9.4 + Math.sin(t0 * 2 + i) * .3), u = clamp(seg(t0, T.absorb - .1 + i * .22, T.absorb + .5 + i * .22), 0, 1), e = u * u, tip = handOf('ricky', 1, -1).add(V(0, 5, 0)); b.position.copy(P0).lerp(tip, e); b.scale.setScalar(Math.max(.01, s * (i === 4 ? 1.12 : .9) * (1 - .9 * e))); b.rotation.set(0, Math.sin(t0 * 1.8 + i) * .3 + e * 12, 0); });
  ORB.forEach((o, i) => { const v = B_ && inn(t0, PP[33] + .1, PP[34]); o.visible = v; if (!v) return; const a = i / 6 * PI * 2 + t0 * 1.1, k = eo(clamp(seg(t0, PP[33] + .1 + i * .15, PP[33] + .6 + i * .15), 0, 1)) * (1 - up(t0, T.through + 1.6, T.through + 2.4)); o.position.copy(R0).add(V(Math.cos(a) * 9 * k, 5.5 + Math.sin(a * 2) * 1.4, Math.sin(a) * 6 * k)); o.scale.setScalar(Math.max(.01, 1.15 * k)); o.set(t0, .5); });
  { let k = 0, f = null; if (B_ && inn(t0, T.circ, FALLT)) { const now = TH(Math.min(t0, PP[30])), a0 = Math.min(TH0, now + PI * 2 * 4), sn = eb36(clamp(seg(t0, T.snap - .12, T.snap + .25), 0, 1)), age = Math.max(0, t0 - PP[30]); k = 1; f = u => { const th = lerp(now, a0, u) + (t0 > PP[30] ? -age * .9 : 0), y = 3 + u * 19 + Math.sin(th * 3 + t0 * 2) * .8, r = lerp(1, .5, sn), p = ringP(th, r, lerp(y, 4 + u * 26, sn)); if (sn > 0) { p.x = lerp(p.x, SP.x + HX + Math.cos(th) * (u > .55 ? 13.6 : 8.6), sn); p.z = lerp(p.z, SP.z + HZ + Math.sin(th) * (u > .55 ? 11.6 : 8), sn); } return p; }; if (t0 > T.sys) k = 1 + .5 * Math.sin(t0 * 22) * up(t0, T.sys, FALLT); } trail36.draw(f, k, t0); }
  slash.visible = false; if (B_ && (inn(t0, T.blow - .12, T.blow + .45) || inn(t0, T.defeat, T.defeat + .4))) { const b = t0 > 100, x = b ? T.blow - .12 : T.defeat; slash.visible = true; slash.position.copy(b ? N(12, 9, 19) : N(6, 16, 6)); { const u = seg(t0, x, x + (b ? .57 : .4)); slash.rotation.set(0, b ? -.3 : 0, lerp(1.2, -1.2, eo(u))); slash.scale.setScalar(b ? 2.1 : .9); slash.fade(Math.min(1, (1 - u) * 1.6)); } }
  { let s = 0, p = N(HX, HZ + 6, 22); if (inn(t0, FALLT - .1, FALLT + 1.1)) { s = 26 * eo(clamp(seg(t0, FALLT - .1, FALLT + .45), 0, 1)) * (1 - up(t0, FALLT + .5, FALLT + 1.1)); } if (inn(t0, T.hit - .05, T.hit + .5)) { p = HB(0, 10.6, 3.4); s = 7 * pulse(t0, T.hit - .05, .55); } sun.visible = B_ && s > .05; sun.position.copy(p); sun.scale.setScalar(Math.max(.01, s)); }
  // little lights
  { let on = false; const D = N(HX, HZ, 0); for (let i = 0; i < MN; i++) { let s = 0, v = V(0, -500, 0); const h1 = hash(i * 3 + 1), h2 = hash(i * 7 + 5); if (B_ && (inn(t0, T.sword, PP[13]) || inn(t0, PP[22], T.blast + 1.7) || inn(t0, T.champ, PP[29]) || inn(t0, PP[30], T.blow))) { on = true; const u = (t0 * .7 + h1) % 1, a = h2 * PI * 2 + t0 * 2, r = t0 > T.absorb && t0 < PP[29] ? 14 * (1 - u) + 1 : 5.5; v = R0.clone().add(V(Math.sin(a) * r, t0 > T.absorb && t0 < PP[29] ? 4 + u * 9 : u * 15 - 1, Math.cos(a) * r)); s = (1 - u) * .8; } else if (B_ && inn(t0, T.made, T.dbl)) { on = true; const u = (t0 * .9 + h1) % 1, a = h2 * 6.28 + t0 * 5; v = D.clone().add(V(Math.cos(a) * 20 * (1 - u), h1 * 32, Math.sin(a) * 16 * (1 - u))); s = u * 1.1; } setI(motes, i, v, s); } motes.visible = on; motes.instanceMatrix.needsUpdate = true; }
  { const k = !B_ ? 0 : inn(t0, T.energy - .3, T.blast + 1.8) ? .6 : inn(t0, T.sword, PP[13]) ? .4 : inn(t0, T.absorb, PP[29]) ? .55 : inn(t0, PP[30], T.blow) ? .9 : inn(t0, PP[33] + .2, PP[34] - .3) ? .9 : 0; auraR.set(t0, k); auraR.position.copy(R0).add(V(0, 4.5, 0)); const b = B_ && (inn(t0, T.energy, T.blast + 1.8) || inn(t0, T.absorb + .6, PP[29])) ? .42 : 0; auraB.set(t0, b); auraB.position.copy(auraR.position); }
  { const h = hv && (inn(t0, T.bonk[0], PP[21]) || inn(t0, T.circ + 2, PP[30])); stars.visible = !!h; if (h) { stars.scale.setScalar(2.2); stars.position.copy(HB(0, 19.6, 0)); stars.rotation.y = t0 * 5; } const i = B_ && inn(t0, FALLT + 1.1, PP[32]); starsI.visible = i; if (i) { starsI.position.copy(ACT.iron.f.root.position).add(V(0, 7.4, 0)); starsI.rotation.y = t0 * 5; } }
  { const CT = [T.did, T.champ]; blasts.forEach((b, i) => b.update(t0, CT[i], B_ ? 1e4 : 0, Nc([0, -3][i], 4, 13), V(0, 1.05, 0))); }
  { let c = '#ffe0c0', v = 80, p = Nc(0, 18, 22); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (!B_) { v = 160; c = '#ffc07a'; p = Nc(0, 14, 24); } else { F(T.anti - .1, T.anti + .5, '#ffffff', 420, Nc(12, 16, 20)); F(T.made, T.dbl, '#ffd8a0', 380, Nc(14, 20, 16)); F(T.dbl, T.dbl + .6, '#ffffff', 800, Nc(12, 24, 16)); F(T.atk, T.atk + 1.9, '#c8f0ff', 420, Nc(8, 20, 14)); F(T.sword, PP[13], '#8af0ff', 130, Nc(-2, 14, 22)); F(T.stab, T.stab + .5, '#fff0c0', 900, Nc(12, 26, 14)); F(T.core, T.slid + 2, '#ffb05a', 420, Nc(16, 18, 16)); F(T.out, T.out + .4, '#ffffff', 600, Nc(14, 22, 14)); F(T.mc - .1, PP[22], '#ffe8b0', 420, Nc(-4, 22, 22)); F(T.energy - .2, T.blast, '#ffd23a', 130, Nc(-4, 16, 24)); F(T.blast, T.blast + 1.7, '#ffe07a', 620, Nc(10, 24, 14)); F(T.venom, T.venom + 1.3, '#e8f4ff', 420, Nc(10, 20, 16)); F(T.freeze, T.freeze + 1.1, '#8ae8ff', 420, Nc(10, 20, 16)); F(T.err[0], PP[25], Math.floor(t0 * 6) % 2 ? '#ff3a2a' : '#ffd8c0', 420, Nc(14, 22, 14)); F(T.hit, T.hit + .5, '#e8a0ff', 900, Nc(12, 24, 14)); F(T.absorb, PP[29], '#ffe07a', 150, Nc(-3, 18, 24)); F(T.circ, T.snap, '#ffd87a', 320, Nc(14, 18, 18)); F(T.blow, T.blow + .5, '#ffffff', 900, Nc(8, 24, 16)); F(T.snap, FALLT, '#ffd23a', 520, Nc(12, 22, 16)); F(FALLT, FALLT + 1, '#fff0c0', 1200, Nc(12, 26, 18)); F(PP[33], PP[34], '#ffe8b0', 260, Nc(0, 16, 26)); } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
function eb36(u) { return 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2; }
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s), C = (dx = 0, dy = 0) => N(12 + dx, 1, 23 + dy); pf(PP[3] + .1, N(DOOR[0], 2, 8), 20, '#ffffff', 2); pf(T.anti - .35, N(GIFT[0], GIFT[1] + 2, 12), 34, '#ffffff', 2.4); pf(T.anti - .3, N(GIFT[0], GIFT[1] + 2, 12), 18, '#ffd23a', 2); pf(T.anti + .6, N(9, 17, .5), 14, '#efe6d2', 1.4); pf(T.color - .1, N(18, 16, 4), 20, '#5a5f6a', 1.6); pf(T.h2v, N(11, 15, 2), 12, '#ff8a7a', 1.4); pf(T.v2h, N(-11, 15, 2), 12, '#7dff9a', 1.4); pf(T.grinch + .1, N(-4, 16, .5), 14, '#8ade5a', 1.4); for (let i = 0; i < 4; i++) pf(T.alien + .3 + i * .12, N(1.5 + i * 6.6, 14, 4), 9, '#8dff7a', 1.2); pf(T.defeat + .15, N(8, 15, 6), 30, '#ffd23a', 2.2); pf(T.joins + .1, N(12, 15, 4), 22, '#7dff9a', 1.8);
  Object.entries(HEROT).forEach(([n, [x, z]], i) => pf((n === 'iron' ? T.iron - .05 : n in DC ? T.dc + .1 + (i - 6) * .1 : T.av - .05 + (i - 1) * .1), N(x, z + 1, .5), 12, n in DC ? '#8ab8ff' : '#ffb07a', 1.5)); for (let i = 0; i < 8; i++) pf(T.dbl + .02, N(HX + Math.cos(i * .8) * 14, HZ + 4 + Math.sin(i * .8) * 10, .8), 14, '#ffffff', 2.4); [0, .4, .8, 1.2, 1.6].forEach((d, i) => pf(T.atk + .15 + d, C([-2, 2, 0, 3, -3][i], [2, -3, 4, 0, -5][i]), 14, RC8[i], 1.8)); pf(T.sword, N(-1, 16, 2), 26, '#8af0ff', 2); pf(T.stab, C(3, 0), 36, '#ffd23a', 2.8); pf(T.stab + .06, C(3, 1), 20, '#ffffff', 2.4); pf(T.stable - .3, C(3, 0), 22, '#ffffff', 2.2); pf(T.stable + .5, N(-7, 15, .5), 14, '#ffffff', 1.4);
  [.1, .5, 1.1, 1.6].forEach((d, i) => { pf(T.slid + d, N(hulkX(T.slid + d) + 8, HZ + 6, 1), 20, '#ffffff', 2.4); pf(T.slid + d, N(hulkX(T.slid + d) - 7, HZ + 9, 22), 14, '#ffb04a', 2); }); pf(T.fall, N(58, -2, .6), 20, '#ffffff', 2); pf(T.almost + 2.6, N(HX, HZ + 6, .8), 40, '#ffffff', 3); T.pets.forEach((x, i) => pf(x + .25, N(...PF[PETS[i]], .5), 14, RC8[i], 1.5)); [0, .5, 1, 1.5, 2].forEach(d => pf(T.webs + .4 + d, C(d * 2 - 2, 4 - d * 5), 12, '#ffffff', 1.6)); for (let i = 0; i < 6; i++) pf(T.out + i * .02, C(Math.cos(i) * 8, Math.sin(i) * 9), 22, '#ffffff', 2.8); [...T.bonk, .35, .65, .95].forEach((x, i) => pf(i < 3 ? x : T.bonk[2] + x, C([1, 5, 3, -1, 4, 2][i], i < 3 ? 9 : -4 + i), 18, RC8[i], 1.9));
  [.05, .4, .8, 1.2, 1.55].forEach((d, i) => pf(T.blast + d, C(i % 2 * 4, 0), 20, i % 2 ? '#ffffff' : '#ffd23a', 2.1)); pf(T.venom + .45, C(4, -2), 26, '#ffffff', 2.2); pf(T.venom + .9, C(4, -4), 16, '#2a2a34', 1.8); pf(T.vthrow + .65, C(0, -2), 24, '#7ad83a', 2.1); pf(T.freeze + .3, C(0, -2), 26, '#bff4ff', 2.1); pf(T.milk + .2, C(5, -7), 26, '#ffffff', 2.2); T.err.forEach((x, i) => pf(x, C([-3, 5, 1][i], [4, -2, 8][i]), 20, '#ff5a4a', 2)); pf(T.hit, C(2, 0), 44, '#e8a0ff', 3.2); pf(T.hit + .08, C(2, 2), 24, '#ffffff', 2.8); pf(T.hit + .5, C(18, -2), 22, '#5a5f6a', 2.4); [0, .8, 1.6, 2.4].forEach(d => pf(T.arm + d, C(18, -4), 10, '#5a5f6a', 1.8)); T.bad.forEach((x, i) => pf(x, N(-3 + [-12, -5, 5, 12][i], 14, 9 + [0, 7, 7, 0][i]), 10, '#ffd23a', 1.3)); badges.forEach((_, i) => pf(T.absorb + .5 + i * .22, N(-1, 15, 17), 12, ['#2fa84a', '#a85aff', '#2a9aff', '#ff9a2a', '#ff4fa8'][i], 1.6));
  pf(T.blow, C(), 50, '#ffd23a', 3.4); pf(T.blow + .05, C(2, 4), 26, '#ffffff', 3); for (let i = 0; i < 5; i++) pf(T.snap + i * .03, C(Math.cos(i * 1.3) * 7, Math.sin(i * 1.3) * 9), 14, '#ffd23a', 2.2); for (let i = 0; i < 12; i++) pf(FALLT + i * .06, N(HX - 8 + (i % 4) * 6, HZ + 8, 4 + i * 2.6), 24, ['#ffd23a', '#ff5a4a', '#ffffff', '#5ade7a'][i % 4], 3.2); pf(FALLT + 1.1, N(16, 14, .5), 16, '#efe6d2', 1.5); pf(PP[34] + .1, N(DOOR[0], 2, 8), 20, '#ffffff', 2); [0, 1, 2].forEach(i => pf(T.friends + i * .25, N(...[[-13, -16], [13, -14], [-10, -27]][i], 1), 9, ['#7ad84a', '#5ac8ff', '#ff9ad0'][i], 1.3));
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  switch (name) {
    case 'open': { const w = eio(seg(t, .2, 7.8)); pos = Nc(50, 58, 118).lerp(Nc(0, 12, 56), w); look = Nc(0, -4, -10).lerp(Nc(0, 11, -8), w); fov = 54; span = 100; focus = Nc(0, 7, 14); aper = 2.2; break; }
    case 'party': S(Nc(-26, 12, 46), Nc(10, 12, 46), Nc(-14, 8, 4), Nc(6, 8, 4), 56, Nc(-2, 6, 14), 2.6, 88); break;
    case 'steve': S(Nc(12, 9, 44), Nc(18, 9, 36), Nc(15, 8, 6), Nc(22, 8, 2), 54, Nc(18, 6, 8), 3, 72); break;
    case 'need': S(Nc(2, 9, 46), Nc(6, 9, 42), Nc(4, 7, 8), Nc(8, 7, 8), 54, Nc(6, 6, 12), 3, 74); break;
    case 'anti': S(Nc(4, 8, 40), Nc(7, 7.4, 38), Nc(10, 9, 8), Nc(9, 8, 12), 54, Nc(10, 7, 14), 3, 62); shake = sk([T.anti - .4, T.anti + .6], .3, .8); break;
    case 'like': S(Nc(11, 8, 37), Nc(14, 7.6, 34), Nc(11, 6, 14), Nc(13, 6, 14), 48, Nc(13, 5.5, 15), 5, 50); break;
    case 'swap': S(Nc(0, 9, 48), Nc(0, 8.4, 44), Nc(0, 6.6, 10), Nc(0, 6.6, 10), 52, Nc(0, 6, 14), 3.4, 74); break;
    case 'same': S(Nc(-3, 7.6, 33), Nc(-1, 7, 29), Nc(0, 5.8, 14), Nc(0, 5.6, 14), 44, Nc(0, 6, 15), 6, 44); break;
    case 'grinch': S(Nc(-9, 9, 44), Nc(1, 7.6, 35), Nc(-10, 6.6, 8), Nc(0, 6, 14), 50, Nc(-3, 6, 15), 3.4, 66); break;
    case 'zom': S(Nc(-17, 8, 38), Nc(-15, 7.6, 35), Nc(-15.5, 5.6, 12), Nc(-15.5, 5.6, 12), 50, Nc(-15.5, 5, 14), 4, 56); break;
    case 'alien': S(Nc(9, 7.6, 40), Nc(12, 8, 38), Nc(11, 10, 10), Nc(12, 9.6, 10), 54, Nc(11, 9, 13), 3.4, 62); break;
    case 'dooms': S(Nc(31, 8, 38), Nc(35, 7.6, 36), Nc(33, 5, 12), Nc(35, 5, 12), 50, Nc(34, 4, 13), 4, 56); break;
    case 'king': S(Nc(47, 9, 38), Nc(50, 7.4, 32), Nc(50, 7, 10), Nc(51.5, 7.6, 12), 48, Nc(52, 7, 12), 4, 54); break;
    case 'rule': S(Nc(5, 9, 43), Nc(3, 8.4, 39), Nc(5, 5, 12), Nc(2.5, 5, 13), 50, Nc(3, 5, 14), 4, 62); shake = sk([T.defeat + .15], .3, .9); break;
    case 'av': S(Nc(14, 9, 38), Nc(18, 9, 35), Nc(23, 7.6, -2), Nc(24, 8, -2), 56, Nc(24, 6, 0), 3.4, 72); shake = .3; break;
    case 'dc': S(Nc(40, 9, 36), Nc(41, 9, 36), Nc(49, 7.6, -2), Nc(48, 8, -2), 56, Nc(48, 6, 0), 3.4, 72); shake = t < T.dc + .8 ? .3 : 0; break;
    case 'iron': S(Nc(29, 7, 36), Nc(31, 6.4, 31), Nc(36, 6.4, 9), Nc(37, 6, 10), 50, Nc(37, 6, 11), 4.5, 52); shake = sk([T.iron - .05], .3, .9); break;
    case 'build': { const w = eio(clamp(seg(t, a + .2, T.dbl + .2), 0, 1)); pos = Nc(-14, 9, 48).lerp(Nc(-4, 10, 70), w); look = Nc(18, 8, -6).lerp(Nc(17, 18, -8), w); fov = 58; focus = Nc(20, 14, -4); aper = 2; span = 104; shake = .15 + sk([T.dbl], .6, 2.2); break; }
    case 'gather': S(Nc(-24, 12, 52), Nc(-26, 12, 50), Nc(-30, 8, 8), Nc(-26, 8, 8), 58, Nc(-26, 6, 14), 2.6, 84); break;
    case 'gg': S(Nc(-11, 7, 36), Nc(-9, 6.8, 34), Nc(-10, 5.8, 14), Nc(-9.6, 5.8, 15), 46, Nc(-10, 5.5, 16), 5, 48); break;
    case 'attack': S(Nc(-28, 16, 66), Nc(-20, 16, 62), Nc(2, 14, -2), Nc(6, 15, -4), 60, Nc(0, 12, 6), 2, 108); shake = t > T.atk ? .5 : 0; break;
    case 'sword': S(Nc(-2, 7.4, 37), Nc(-2, 8, 33), Nc(-2, 5.4, 14), Nc(-2, 8.4, 14), 50, Nc(-2, 6, 15), 4.4, 50); shake = sk([T.sword], .3, .8); break;
    case 'than': S(Nc(3, 8, 42), Nc(3, 8, 39), Nc(3, 9, 13), Nc(3, 9, 13), 52, Nc(0, 8, 14), 3.6, 60); break;
    case 'stab': S(Nc(-30, 11, 50), Nc(-4, 21, 38), Nc(-6, 12, 6), Nc(17, 21, -4), 54, Nc(4, 14, 6), 2.4, 88); shake = sk([T.stab], .6, 2.2); break;
    case 'stable': S(Nc(-14, 14, 60), Nc(-8, 15, 62), Nc(14, 17, -4), Nc(14, 17.4, -6), 58, Nc(14, 14, 0), 2, 98); break;
    case 'core': S(Nc(-26, 13, 52), Nc(-10, 14, 60), Nc(6, 13, 0), Nc(26, 14, -4), 58, Nc(10, 12, 4), 2, 98); shake = t > T.core ? .45 : 0; break;
    case 'bedwide': { const w = eio(clamp(u * 1.25, 0, 1)); pos = Nc(10, 24, 86).lerp(Nc(66, 58, 146), w); look = Nc(28, 10, -4).lerp(Nc(12, -8, -6), w); fov = 54; focus = Nc(20, 4, 0); aper = 1.2; span = 160; break; }
    case 'edge': S(Nc(44, 7, 62), Nc(52, 9, 62), Nc(54, 13, -8), Nc(54, 14, -8), 60, Nc(56, 14, -4), 2, 100); shake = sk([T.fall], .4, 1) + sk([T.almost + 2.6], .4, 2); break;
    case 'pets': S(Nc(-22, 9, 56), Nc(-10, 9, 54), Nc(-18, 7, 12), Nc(-10, 8, 10), 54, Nc(-14, 5, 17), 2.8, 78); shake = sk(T.pets.map(x => x + .25), .15, .4); break;
    case 'webs': S(Nc(-8, 18, 64), Nc(-2, 18, 58), Nc(16, 18, -6), Nc(17, 18, -8), 58, Nc(16, 17, -2), 2, 100); shake = sk([T.sq, T.sq + .42, T.sq + .84], .2, .7); break;
    case 'out': S(Nc(-6, 14, 56), Nc(-14, 14, 62), Nc(14, 17, -4), Nc(10, 15, -4), 58, Nc(12, 15, 0), 2, 98); shake = sk([T.out], .7, 2.4); break;
    case 'gifts': S(Nc(-24, 11, 46), Nc(-16, 14, 54), Nc(-4, 10, 8), Nc(9, 15, -2), 56, Nc(0, 11, 6), 2.6, 88); shake = sk(T.bonk, .2, .7); break;
    case 'turn': S(Nc(-12, 8, 44), Nc(-6, 7, 36), Nc(-9, 6.4, 12), Nc(-4, 6, 14), 50, Nc(-6, 6, 15), 4, 58); break;
    case 'watch': S(Nc(10, 10, 34), Nc(12, 10, 30), Nc(-14, 7, 8), Nc(-16, 7, 8), 60, Nc(-16, 6, 12), 2.4, 78); break;
    case 'mc': S(Nc(-6, 6.4, 38), Nc(-4, 6.6, 29), Nc(-4, 6.4, 14), Nc(-4, 6.2, 15), 48, Nc(-4, 6, 16), 5.5, 48); break;
    case 'energy': S(Nc(-12, 6, 42), Nc(-9, 6, 38), Nc(-4, 8, 12), Nc(-4, 8.4, 12), 54, Nc(-6, 7, 15), 3.6, 62); shake = .3; break;
    case 'blast': S(Nc(-28, 13, 50), Nc(-20, 14, 54), Nc(6, 13, 2), Nc(9, 14.6, 0), 56, Nc(2, 12, 6), 2.4, 94); shake = inn(t, T.blast, T.blast + 1.7) ? .7 : 0; break;
    case 'venom': S(Nc(-26, 11, 46), Nc(-18, 14, 54), Nc(2, 11, 4), Nc(9, 14.6, 0), 56, Nc(0, 10, 8), 2.6, 90); shake = sk([T.venom + .35], .5, .9); break;
    case 'trio': S(Nc(-16, 12, 52), Nc(-10, 13, 56), Nc(4, 11, 4), Nc(7, 13, 0), 58, Nc(2, 10, 8), 2.4, 92); break;
    case 'error': S(Nc(-2, 19, 42), Nc(0, 20, 38), Nc(16, 21, -4), Nc(16, 22, -6), 56, Nc(15, 21, 0), 2.6, 76); shake = sk(T.err, .3, 1.3); break;
    case 'homing': S(Nc(-14, 15, 66), Nc(-8, 20, 78), Nc(6, 14, 0), Nc(16, 18, -8), 60, Nc(8, 14, 2), 1.8, 120); shake = sk([T.hit], .6, 2.4); break;
    case 'half': S(Nc(-8, 15, 58), Nc(0, 17, 52), Nc(15, 17, -4), Nc(20, 17, -6), 57, Nc(18, 16, 0), 2.2, 92); break;
    case 'badges': S(Nc(-3, 9, 50), Nc(-3, 9, 46), Nc(-3, 12.4, 12), Nc(-3, 12.6, 12), 56, Nc(-3, 9, 14), 3.4, 62); shake = sk([T.champ], .3, .8); break;
    case 'absorb': S(Nc(-9, 7, 42), Nc(3, 7, 40), Nc(-3, 10.6, 13), Nc(-3, 11.4, 13), 54, Nc(-3, 9, 15), 3.4, 62); shake = .2 + .4 * u; break;
    case 'circle': S(Nc(-10, 18, 66), Nc(8, 34, 72), Nc(16, 13, -2), Nc(24, 9, -8), 58, Nc(20, 12, 2), 1.8, 118); shake = .25 * u; break;
    case 'blow': S(Nc(-30, 14, 54), Nc(-26, 18, 58), Nc(4, 16, 4), Nc(10, 19, 0), 58, Nc(6, 17, 8), 2.2, 98); shake = sk([T.blow], .6, 2.6); break;
    case 'snap': S(Nc(-2, 18, 62), Nc(4, 18, 52), Nc(18, 16, -8), Nc(21, 17, -8), 58, Nc(20, 16, 0), 2.2, 92); shake = sk([T.snap], .5, 1.8); break;
    case 'system': S(Nc(6, 22, 34), Nc(8, 23, 28), Nc(17, 23, -4), Nc(17.6, 24, -5), 54, Nc(16, 23, 0), 3, 60); shake = .3; break;
    case 'kaboom': S(Nc(-6, 15, 74), Nc(-4, 13, 62), Nc(14, 16, -4), Nc(12, 8, 2), 60, Nc(12, 13, 2), 1.8, 112); shake = t < FALLT ? .5 : sk([FALLT], 1.2, 3); break;
    case 'did': S(Nc(-10, 13, 52), Nc(4, 15, 60), Nc(-2, 8, 6), Nc(0, 9, 2), 56, Nc(0, 6, 14), 2.6, 92); break;
    case 'powers': S(Nc(-7, 9, 40), Nc(6, 9, 38), Nc(0, 7.6, 13), Nc(0, 8, 13), 52, Nc(0, 8, 15), 4, 60); break;
    case 'leave': S(Nc(12, 9, 44), Nc(17, 9, 38), Nc(15, 8, 6), Nc(21, 8, 2), 54, Nc(18, 6, 8), 3, 72); break;
    case 'wild': S(Nc(4, 7, 34), Nc(2, 7, 32), Nc(0, 9, -20), Nc(0, 9, -20), 54, Nc(0, 5, 0), 2.6, 78); break;
    case 'journey': S(Nc(3, 9, 40), Nc(2, 9, 26), Nc(0, 9, -30), Nc(0, 9, -40), 56, Nc(1, 5, 6), 2, 92); break;
    case 'see': S(Nc(2, 7.6, 36), Nc(1, 8, 40), Nc(1, 7, 6), Nc(0.6, 8, 0), 52, Nc(0, 5.6, 12), 3.4, 70); break;
    case 'endcard': pos = Nc(0, 14, 50).lerp(Nc(0, 34, 104), eio(u)); look = Nc(0, 12, 0).lerp(Nc(0, 26, -20), eio(u)); fov = 56; focus = Nc(0, 10, 4); aper = 2; span = 120; break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 36', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc, 1420 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const headOf = (n, dy = 9.4) => ACT[n].f.root.position.clone().add(V(0, dy, 0));
const heart = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.6, y - r * .2, x - r * .8, y - r * 1.3, x, y - r * .4); g.bezierCurveTo(x + r * .8, y - r * 1.3, x + r * 1.6, y - r * .2, x, y + r); g.fill(); };
// a bright swirl wipe when we go through the portal
function wipe(t, c) { const u = seg(t, c - .35, c + .45); if (u <= 0 || u >= 1) return; const a = Math.sin(u * PI); g.save(); g.globalAlpha = Math.min(1, a * 1.5); const gr = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 1150); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, '#e0b0ff'); gr.addColorStop(1, '#6b2ad0'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.translate(W / 2, H / 2); g.rotate(t * 5); g.lineCap = 'round'; for (let k = 0; k < 6; k++) { g.strokeStyle = ['rgba(255,255,255,.7)', 'rgba(255,79,216,.6)', 'rgba(95,224,255,.6)'][k % 3]; g.lineWidth = 34; g.beginPath(); for (let q0 = .2; q0 < 5; q0 += .1) g.lineTo(Math.cos(q0 + k * 1.05) * q0 * 250, Math.sin(q0 + k * 1.05) * q0 * 250); g.stroke(); } g.restore(); }
// long lines are shown in two parts, split at a full stop, so the caption never covers the picture
function part(v, t) { g.font = '600 46px Fredoka'; if (wrap(v.text, 1300).length < 3) return v.text; const cut = [...v.text.matchAll(/[.!?] /g)].map(m => m.index + 1).sort((a, b) => Math.abs(a - v.text.length / 2) - Math.abs(b - v.text.length / 2))[0]; return t < v.t + voDur(v) * cut / v.text.length ? v.text.slice(0, cut) : v.text.slice(cut + 1); }
// the tracking frame that follows whoever is being aimed at
function reticle(wp, k, col, r = 110, lab) { const [x, y, z] = proj(wp); if (z > 1 || k <= .01) return; g.save(); g.globalAlpha = Math.min(1, k); g.translate(x, y); g.scale(1.6 - .6 * Math.min(1, k), 1.6 - .6 * Math.min(1, k)); g.strokeStyle = col; g.lineWidth = 9; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { g.save(); g.rotate(i * PI / 2); g.beginPath(); g.moveTo(-r, -r + 46); g.lineTo(-r, -r); g.lineTo(-r + 46, -r); g.stroke(); g.restore(); } g.lineWidth = 5; g.beginPath(); g.arc(0, 0, r * .42, 0, 7); g.stroke(); for (let i = 0; i < 4; i++) { g.rotate(PI / 2); g.beginPath(); g.moveTo(r * .3, 0); g.lineTo(r * .62, 0); g.stroke(); } if (lab) { g.font = '700 40px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(lab).width + 40; g.fillStyle = col; g.beginPath(); g.roundRect(-w / 2, r + 16, w, 58, 14); g.fill(); g.fillStyle = '#fff'; g.fillText(lab, 0, r + 47); } g.restore(); }
const RBH = ['#ffd23a', '#7dff7a', '#ff9af0', '#7ff0ff', '#ff9a6a', '#ffffff'];
const pill35 = (x, y, w, h, c, bg = 'rgba(16,20,60,.88)', r = 34, lw = 8) => { g.fillStyle = bg; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.lineWidth = lw; g.strokeStyle = c; g.stroke(); };
// how stable the armor is: 100%, 90%, 84%, error, 50%, then Ricky's system
const STB = [[0, 1], [T.n90, .9], [T.n84, .84], [T.n50, .5], [T.sys, 0]];
function gauge(t, a, b) {
  if (!inn(t, a, b)) return; let v = 1, s = 0; STB.forEach(([x, k], i) => { if (i && t >= x - .1) { v = lerp(STB[i - 1][1], k, clamp((t - x + .1) / .4, 0, 1)); s = i; } }); const er = inn(t, T.err[0] - .1, T.n50 - .15), mine = t > T.sys, al = Math.min(1, (t - a) / .25, (b - t) / .25), hit = Math.min(1, [T.stab, T.n90, T.n84, ...T.err, T.hit, T.n50, T.blow, T.snap, T.sys].reduce((q, x) => q + pulse(t, x - .05, .4), 0)), col = mine ? '#ffd23a' : er ? (Math.floor(t * 6) % 2 ? '#ff3a2a' : '#8a1a12') : v > .8 ? '#2fbf4a' : '#ff9a2a';
  g.save(); g.globalAlpha = al; g.translate(1530 + Math.sin(t * 60) * 7 * hit, 104); g.scale(1 + .1 * hit, 1 + .1 * hit); pill35(-350, -70, 700, 142, col); g.textBaseline = 'middle'; g.font = '700 44px Fredoka'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText(mine ? 'NEW SYSTEM' : 'ARMOR STABLE?', -318, -28, 380); g.textAlign = 'right'; g.fillStyle = mine ? '#ffd23a' : er ? '#ff8a7a' : v > .8 ? '#8dff9a' : '#ffc07a'; g.font = '700 56px Fredoka'; g.fillText(mine ? 'RICKY' : er ? 'ERROR!' : `${Math.round(v * 100)}%`, 318, -28); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(-318, 18, 636, 32, 16); g.fill(); const w = mine ? clamp((t - T.sys) / 1, 0, 1) : er ? .5 + .4 * Math.sin(Math.floor(t * 12) * 7.3) : v; g.fillStyle = col; g.beginPath(); g.roundRect(-318, 18, Math.max(32, 636 * w), 32, 16); g.fill(); g.restore();
}
// heroes became villains, villains became heroes
function swap36(t) {
  if (!inn(t, T.h2v - .1, T.same)) return; const al = Math.min(1, (t - T.h2v + .1) / .2, (T.same - t) / .2), one = (x, t0, a, b, ca, cb) => { const u = clamp(seg(t, t0 + .7, t0 + 1.05), 0, 1), f = Math.abs(Math.cos(u * PI)), nw = u > .5; if (t < t0) return; g.save(); g.globalAlpha = al * Math.min(1, (t - t0) / .2); g.translate(x, 178); g.scale(1, Math.max(.05, f)); pill35(-250, -62, 500, 124, nw ? cb : ca); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 74px Fredoka'; g.fillStyle = nw ? cb : ca; g.fillText(nw ? b : a, 0, 4, 450); g.restore(); };
  one(1420, T.h2v, 'HEROES', 'VILLAINS!', '#7ff0ff', '#ff6a5a'); one(500, T.v2h, 'VILLAINS', 'HEROES!', '#ff6a5a', '#7dff9a');
}
// the rule, in three steps
function rule36(t) {
  const a = T.defeat - .15, b = PP[9]; if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .25, (b - t) / .25); g.save(); g.globalAlpha = al; [[T.defeat, 'DEFEAT IT', '#e4231b'], [T.joins, 'IT JOINS YOU', '#1d6fd6'], [T.helps, 'IT HELPS YOU!', '#2fa84a']].forEach(([x, s, c], i) => { if (t < x - .1) return; const k = eo(clamp((t - x + .1) / .3, 0, 1)); g.save(); g.translate(420 + i * 540, 160); g.scale(k, k); pill35(-245, -62, 490, 124, c); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 38px Fredoka'; g.fillStyle = '#ffd23a'; g.fillText(`${i + 1}`, -205, 4); g.fillStyle = '#fff'; g.font = '700 54px Fredoka'; g.fillText(s, 22, 4, 390); g.restore(); }); g.restore();
}
// a warning screen when the armor's computer goes wrong
function errors36(t) { T.err.forEach((x, i) => { const e = PP[25]; if (!inn(t, x, e)) return; const k = eo(clamp((t - x) / .18, 0, 1)), al = Math.min(1, (e - t) / .2); g.save(); g.globalAlpha = al; g.translate([430, 1400, 640][i], [330, 400, 640][i]); g.rotate([-.06, .05, .03][i]); g.scale(k * [1, 1.05, 1.2][i], k * [1, 1.05, 1.2][i]); g.fillStyle = '#f0f2f6'; g.beginPath(); g.roundRect(-230, -110, 460, 220, 18); g.fill(); g.fillStyle = '#d8202e'; g.beginPath(); g.roundRect(-230, -110, 460, 58, 18); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = '700 34px Fredoka'; g.fillText('HULKBUSTER.SYS', 0, -80); g.fillStyle = '#d8202e'; g.font = '700 96px Fredoka'; g.fillText('ERROR!', 0, 30, 420); g.restore(); }); }
// a drop of sweat on the main character
function sweat(t) { if (!inn(t, T.emb, PP[22])) return; [0, .5, 1, 1.5, 2].forEach((d, i) => { const u = ((t - T.emb - d) % 1.5) / 1.5; if (u < 0 || u > 1) return; const [x, y, z] = proj(headOf('ricky', 8.4)); if (z > 1) return; const X = x + (i % 2 ? 1 : -1) * (120 + 60 * u), Y = y - 40 + 200 * u * u - 90 * u; g.save(); g.globalAlpha = 1 - u * u; g.fillStyle = '#7ad8ff'; g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.beginPath(); g.moveTo(X, Y - 34); g.quadraticCurveTo(X + 26, Y + 6, X, Y + 20); g.quadraticCurveTo(X - 26, Y + 6, X, Y - 34); g.fill(); g.stroke(); g.restore(); }); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } }, rt = (dx, dy, ...a) => { g.save(); g.translate(dx, dy); stamp(...a); g.restore(); };
  [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 32, 33, 34, 35].forEach(i => flash(PP[i], .3, '255,255,255', .45)); flash(T.anti - .4, .3, '255,255,255', .6); flash(T.defeat + .15, .25, '255,240,190', .6); flash(T.dbl, .45, '255,240,210', .9); flash(T.sword, .3, '200,250,255', .5); flash(T.stab, .4, '255,240,200', .9); flash(T.core, .25, '255,220,180', .5); flash(T.out, .35, '255,255,255', .7); T.bonk.forEach(x => flash(x, .14, '255,240,200', .3)); flash(T.blast, .3, '255,240,190', .7); flash(T.venom + .4, .25, '255,255,255', .4); flash(T.freeze + .2, .3, '200,245,255', .5); T.err.forEach(x => flash(x, .22, '255,90,70', .4)); flash(T.hit, .5, '245,220,255', .95); T.bad.forEach(x => flash(x, .15, '255,240,200', .3)); flash(T.champ, .3, '255,240,200', .5); flash(T.blow, .5, '255,250,230', 1); flash(T.snap + .1, .3, '255,240,180', .6); flash(FALLT, 1, '255,255,255', 1); flash(WILD, .7, '255,240,210', 1);
  sweat(t);
  nameTag(t, T.grinch + .3, T.ours - .1, 'The Grinch', headOf('grinch', 13), '#3f8a1e'); nameTag(t, T.like + .1, PP[5] - .05, 'Anti-Venom', headOf('anti', 11.6), '#4a5a6a'); nameTag(t, T.color + .2, PP[5] - .05, 'Venom', headOf('venom', 11.6), '#17171c'); nameTag(t, T.goku, T.all - .2, 'Goku', headOf('goku', 11), '#e4731b'); nameTag(t, T.gon, T.all - .2, 'Gon', headOf('gon', 11), '#2f9e44');
  const PN = ['Snaky', 'Chill Bro', 'Mr. Moo Moo', 'Mr. Toast', 'Wicky']; T.pets.forEach((x, i) => nameTag(t, x, i < 4 ? T.pets[i + 1] - .05 : x + 1.4, PN[i], headOf(PETS[i], [11, 10, 12.5, 11, 11.5][i]), ['#2f9e44', '#e4731b', '#e0308a', '#6a7488', '#26282d'][i]));
  gauge(t, T.stable - .1, PP[15] - .05); gauge(t, T.n90 - .3, PP[23] - .05); gauge(t, T.n84 - .3, PP[25] - .05); gauge(t, T.hit, PP[27] - .05); gauge(t, T.blow, FALLT); swap36(t); rule36(t); errors36(t);
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(part(v, t), H - 70); }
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

  stamp(t, T.cel, PP[3] - .05, 'STILL CELEBRATING!', '#c8202e', 1080, 165); stamp(t, T.left, T.bye - .1, 'STEVE LEFT THE GAME', '#4a5a6a', 1080, 165); burst(t, T.bye, 560, 330, 'BYE, STEVE!', '#7ff0ff', 1.8); burst(t, T.need, 1440, 330, 'HMMM...', '#ffffff', 1); stamp(t, T.anti + .35, T.like - .05, 'ANTI-VENOM!', '#4a5a6a', 860, 165); rt(0, 0, t, T.perf, T.h2v - .2, 'PERFECT!', '#2fa84a', 680, 165);
  if (inn(t, T.same, PP[6])) { rt(0, 0, t, T.same, PP[6] - .05, 'STILL THE SAME!', '#c8202e', 1040, 165); }
  bigWord(t, T.grinch + .02, .55, 'THE GRINCH!', '#8aff5a'); rt(0, 0, t, T.ours, PP[7] - .05, "HE'S ON OUR SIDE!", '#2fa84a', 1180, 165); [[T.zom, 'ZOMBIES!', '#3a8a3a', 640], [T.alien, 'DOOM ALIENS!', '#1f8a9a', 860], [T.dooms, 'DOOMS PEOPLE!', '#7a3fc0', 920], [T.king, "DOOM'S KING!", '#a2182e', 860]].forEach(([x, s, c, w], i, A) => stamp(t, x, (A[i + 1]?.[0] ?? PP[8]) - .08, s, c, w, 165)); burst(t, T.defeat + .15, 1240, 420, 'POW!', '#ffd23a', .8);
  rt(340, 0, t, T.av, T.dc - .1, 'THE AVENGERS TEAM!', '#b3121b', 1180, 165); rt(200, 0, t, T.dc, T.iron - .1, 'THE DC TEAM!', '#1d56c8', 840, 165); rt(200, 0, t, T.iron, PP[10] - .05, 'IRON MAN!', '#b3121b', 720, 165); burst(t, T.made + .4, 480, 330, 'CLANK!', '#c8d8ff', .7); burst(t, T.made + 1.2, 640, 430, 'CLUNK!', '#ffd23a', .7); burst(t, T.made + 1.9, 480, 300, 'CLICK!', '#7dff9a', .5); bigWord(t, T.dbl, 1.5, 'DOUBLE POWER!', '#ffd23a');
  stamp(t, T.gath, T.goku - .1, 'EVERYONE!', '#2fa84a', 720, 165); rt(-380, 0, t, T.all, T.atk - .1, 'ALL TOGETHER!', '#1d6fd6', 900, 165); [0, .4, .8, 1.2, 1.6].forEach((d, i) => burst(t, T.atk + .15 + d, [760, 1040, 640, 980, 760][i], [300, 230, 420, 380, 260][i], ['ZAP!', 'POW!', 'THWIP!', 'BAM!', 'ZING!'][i], RC8[i], .5));
  stamp(t, T.sword, T.four - .1, 'SEASON ONE SWORD!', '#0f8ac8', 1180, 165); rt(0, 0, t, T.four, T.than - .15, 'IN 4 SEASONS NOW!', '#7a2ad0', 1180, 165); rt(0, 0, t, T.than + .1, PP[13] - .05, 'STRONGER THAN THE POWER!', '#c98a10', 1560, 165); bigWord(t, T.stab, .8, 'STAB!', '#ffd23a'); rt(-440, 60, t, T.stable, PP[15] - .05, '100% STABLE!', '#2fa84a', 880, 165);
  burst(t, T.core, 460, 330, 'CORE!', '#ffb04a', 1); burst(t, T.slid + .1, 620, 260, 'BACK!', '#ffffff', .8); burst(t, T.slid + 1.0, 800, 330, 'AND BACK!', '#ffffff', .8); stamp(t, T.bed, T.big - .1, 'THE SERVER IS ON A BED!', '#c8202e', 1480, 165); stamp(t, T.big, PP[16] - .05, 'NOT THAT BIG!', '#e4731b', 860, 165); burst(t, T.fall, 520, 330, 'WHOOOA!', '#ffffff', 1.4); rt(-380, 0, t, T.almost, PP[17] - .05, 'ALMOST!', '#7a2ad0', 660, 165);
  burst(t, T.webs - .5, 520, 330, 'THWIP!', '#ffffff', 1); burst(t, T.webs + .6, 700, 240, 'THWIP!', '#e8f4ff', 1); rt(-380, 0, t, T.sticky, T.st2 - .1, 'EXTRA STICKY!', '#4a5a8a', 860, 165); [0, .4].forEach((d, i) => burst(t, T.st2 + d, [500, 660][i], [330, 440][i], 'STICKY!', '#ffffff', .8)); [0, .6].forEach((d, i) => burst(t, T.sq + d, [520, 700][i], [300, 430][i], ['SQUEEZY!', 'SQUEEZE!'][i], ['#ff9ad0', '#ffd23a'][i], 1.1)); bigWord(t, T.out, .9, 'RRRIP!', '#ffffff');
  T.bonk.forEach((x, i) => burst(t, x, [700, 560, 780][i], [260, 400, 330][i], 'BONK!', RC8[i * 2], .5)); [.35, .65, .95].forEach((d, i) => burst(t, T.bonk[2] + d, [560, 760, 620][i], [280, 420, 330][i], ['PRESENT!', 'BONK!', 'MERRY BONK!'][i], RC8[i + 1], .6));
  rt(200, 0, t, T.turn, T.watch - .1, "RICKY'S TURN!", '#1d6fd6', 860, 165); stamp(t, T.watch, T.mc - .1, 'EVERYONE IS WATCHING!', '#7a2ad0', 1400, 165); stamp(t, T.mc, T.emb - .1, 'THE MAIN CHARACTER!', '#c98a10', 1300, 165); stamp(t, T.emb, PP[22] - .05, "DON'T MESS UP!", '#e4731b', 900, 165); stamp(t, T.energy, T.blast - .15, 'MAIN CHARACTER ENERGY!', '#c98a10', 1500, 165); burst(t, T.blast, 520, 330, 'BLAST!', '#ffd23a', 1);
  burst(t, T.venom, 520, 330, 'VENOM!', '#ffffff', 1.1); burst(t, T.vthrow, 420, 330, 'VENOM!', '#8aff5a', 1); burst(t, T.freeze, 620, 260, 'FREEZE!', '#8ae8ff', 1.2); burst(t, T.milk, 780, 360, 'MILK!', '#ffffff', .8); stamp(t, T.homing - .05, T.miss - .1, 'A HOMING BEAM!', '#8a2ad0', 940, 165); if (inn(t, T.homing, T.hit)) reticle(HB(0, 10.6, 3.2), up(t, T.homing, T.homing + .6), '#ff3a2a', 120, 'LOCKED ON'); stamp(t, T.miss, T.hit - .1, "IT DIDN'T MISS!", '#2fa84a', 920, 165); bigWord(t, T.hit, .85, 'KA-POW!', '#e8a0ff');
  rt(-400, 0, t, T.arm, PP[27] - .05, 'ONE ARM LEFT!', '#e4231b', 860, 165); if (inn(t, T.arm + .1, PP[27] - .1)) { const f = Math.floor(t * 3) % 2; burst(t, T.arm + .3, 1480, 560, 'BROKEN!', '#ff8a7a', 1.6); void f; } rt(260, 0, t, T.champ, T.main - .1, 'UNMATCHED CHAMPION!', '#c81f7a', 1320, 165); rt(0, 0, t, T.main, PP[28] - .05, 'THE MAIN CHARACTER!', '#c98a10', 1300, 165); stamp(t, T.absorb, PP[29] - .05, 'ALL THAT POWER!', '#0f8ac8', 1080, 165);
  burst(t, T.circ + .2, 460, 330, 'ZOOM!', '#7ff0ff', .8); burst(t, T.circ + 1.4, 1420, 330, 'FASTER!', '#ffd23a', .9); burst(t, T.circ + 2.4, 480, 400, 'FASTER!', '#ff9a5a', .9); stamp(t, T.glow, T.best - .1, 'A GLOWING TRAIL!', '#c98a10', 980, 165); stamp(t, T.best, PP[30] - .05, 'THE BEST TRAIL!', '#c81f9a', 940, 165); bigWord(t, T.blow, 1.2, 'GIANT BLOW!', '#ffd23a'); rt(-420, 0, t, T.snap + .1, T.sys - .1, 'SNAP!', '#c98a10', 480, 165); rt(-460, 40, t, T.sys, T.boom - .1, 'SYSTEM TAKEN!', '#c98a10', 900, 165); bigWord(t, T.boom + .1, 1.8, 'KABOOM!', '#ffd23a');
  stamp(t, T.did, T.xmas - .1, 'THEY DID IT!', '#2fa84a', 800, 165); stamp(t, T.xmas, PP[33] - .05, 'MERRY CHRISTMAS!', '#c8202e', 1020, 165); rt(230, 0, t, T.handle, PP[34] - .05, 'EVERY KIND OF POWER!', '#7a2ad0', 1360, 165); burst(t, T.leave + .3, 520, 330, 'BYE, RICKY!', '#7ff0ff', 1); stamp(t, T.jour, T.friends - .1, 'A NEW JOURNEY!', '#c8691a', 900, 165); stamp(t, T.friends, PP[35] - .05, 'NEW FRIENDS!', '#2fa84a', 800, 165); 
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 37!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); }, ST = (...x) => x.forEach(y => A('stamp', y)), CH = (t, d = 2, v = .6) => A('cheer', t, { d, v });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('shimmer', .5, { v: .6 }); A('wind', .3, { d: 3, v: .4 }); CH(1.6, 4, .5); A('horn', T.title[0], { v: .6 }); [2.2, 2.7, 3.2].forEach(x => A('ding', x, { v: .5 }));
  for (let i = 0; i < 8; i++) A('ding', PP[2] + .2 + i * .5, { v: .3 }); CH(T.cel, 3, .5); A('stamp', T.cel); A('firework', T.cel + 1, { v: .4 }); A('firework', T.cel + 2.2, { v: .4 }); A('magic', PP[3], { v: .5 }); A('creak', PP[3] + .5, { d: .6, v: .5 }); W0(PP[3] + .1, T.bye - .4, .5, .2); A('stamp', T.left); A('ding', T.bye, { v: .6 }); W0(T.bye + 1.4, PP[4] - .9, .5, .2); A('thud', PP[4] - .55, { v: .7 }); A('sad', T.bye + .6, { v: .4 });
  A('thump', PP[4] + .2); A('groan', T.need, { v: .3 }); for (let i = 0; i < 6; i++) A('clunk', T.here - .9 + i * .3, { v: .4 }); A('pop', T.anti - .4); A('whoosh', T.anti - .35); A('boom', T.anti - .35, { v: .5 }); A('thud', T.anti + .6); A('stamp', T.anti); CH(T.anti + .5, 1.4, .5); A('zip', T.color - .1, { v: .6 }); A('stamp', T.color); ST(T.perf); [T.h2v, T.v2h].forEach(x => { A('whoosh', x + .7, { v: .7 }); A('pop', x + .95); }); A('sting', T.h2v + .3, { v: .4 }); CH(T.v2h + .8, 1.4, .5); A('stamp', T.same); A('zip', T.same, { v: .5 });
  W0(PP[6] + .15, T.grinch - .1, .7, .12); A('boing', T.grinch); A('stamp', T.grinch); A('groan', T.grinch + .2, { v: .4 }); A('stamp', T.ours); CH(T.ours + .3, 2, .7); W0(PP[7], T.zom, .5, .3); A('groan', T.zom, { v: .7 }); A('groan', T.zom + .7, { v: .4 }); A('ship', T.alien - .2, { d: 1.8, v: .5 }); A('buzz', T.alien + .2, { v: .4 }); W0(T.dooms - .5, T.dooms + .3, .7, .1); A('boing', T.dooms + .3, { v: .5 }); A('stomp', T.king - .6); A('stomp', T.king - .2); A('horn', T.king + .1, { v: .7 }); ST(T.zom, T.alien, T.dooms, T.king); CH(T.king + .8, 1.8, .6);
  A('ding', T.rule, { v: .7 }); W0(PP[8] + .1, T.defeat, .7, .18); A('beast', T.rule, { v: .4 }); A('whoosh', T.defeat - .05); A('bonk', T.defeat + .15); A('thwack', T.defeat + .15); A('fall', T.defeat + .3, { v: .4 }); A('thud', T.defeat + .85); A('magic', T.joins); A('pop', T.joins + .1); ST(T.defeat, T.joins, T.helps); CH(T.helps, 2, .7);
  for (let i = 0; i < 5; i++) { A('fall', T.av - .5 + i * .1, { v: .15 }); A('thud', T.av - .05 + i * .1); A('thud', T.dc + .1 + i * .1); } A('horn', T.av, { v: .5 }); A('stamp', T.av); A('stamp', T.dc); A('jet', T.iron - .7, { d: .8, v: .7 }); A('thud', T.iron); A('clang', T.iron); A('stamp', T.iron); A('sting', T.iron + .3, { v: .5 });
  A('buzz', PP[10] + .2, { v: .4 }); A('beam', PP[10] + .3, { d: T.dbl - PP[10] - .3, v: .3 }); for (let i = 0; i < 16; i++) { A('clang', T.made + i * .15, { v: .35 }); A('clunk', T.made + .07 + i * .15, { v: .4 }); } A('power', T.made, { d: T.dbl - T.made, v: .5 }); A('boom', T.dbl); A('crash', T.dbl, { v: .6 }); A('rumble', T.dbl, { d: 2, v: .8 }); A('beast', T.dbl + .6, { v: .7 }); [.9, 1.4].forEach(d => A('stomp', T.dbl + d)); A('horn', T.dbl, { v: .6 });
  W0(PP[11] + .1, PP[11] + 1.7, .7, .08); A('stamp', T.gath); A('thwack', T.goku, { v: .6 }); A('shing', T.gon, { v: .6 }); A('stamp', T.all); CH(T.all, 1.6, .7); A('horn', T.all, { v: .5 }); A('beam', T.atk, { d: 1.9, v: .7 }); [0, .4, .8, 1.2, 1.6].forEach((d, i) => { A('boom', T.atk + .15 + d, { v: .5 }); A(['zap', 'clang', 'zip', 'bonk', 'zap'][i], T.atk + .15 + d, { v: .6 }); }); A('beast', T.atk + 2.2, { v: .5 });
  A('strain', PP[12] + .2, { d: T.sword - PP[12] - .2, v: .5 }); A('shing', T.sword); A('boom', T.sword, { v: .5 }); A('stamp', T.sword); A('shimmer', T.sword + .2); A('stamp', T.four); A('magic', T.than - .2, { v: .6 }); A('stamp', T.than + .1); A('power', T.than, { d: 2, v: .4 }); W0(PP[13], T.stab - .75, .7, .1); A('whoosh', T.stab - .6); A('thwack', T.stab); A('shing', T.stab); A('boom', T.stab); A('crack', T.stab, { d: .6 }); for (let i = 0; i < 5; i++) A('zap', T.stab + .2 + i * .25, { v: .4 }); CH(T.stab + .6, 1.4, .5);
  A('whoosh', T.stable - .35); A('clang', T.stable - .35); A('fall', T.stable - .2, { v: .3 }); A('thud', T.stable + .45); A('stamp', T.stable); A('ding', T.stable, { v: .8 }); A('beast', T.stable + .9, { v: .6 }); A('groan', T.stable + 1.6, { v: .4 }); A('power', PP[15] + .2, { d: T.core - PP[15] - .2, v: .7 }); A('beam', T.core, { d: T.slid + 2 - T.core, v: .7 }); [0, 1].forEach(d => { A('creak', T.slid + d, { d: .8, v: .8 }); A('rumble', T.slid + d, { d: .8, v: .8 }); A('stomp', T.slid + d + .7); }); ST(T.bed, T.big); A('wind', T.bed - .3, { d: 4, v: .5 }); A('boing', T.big, { v: .5 });
  A('creak', T.fall - .5, { d: 1, v: .8 }); A('wind', T.fall, { d: 3.4, v: .7 }); A('groan', T.fall + .3, { v: .8 }); [0, .5, 1].forEach(d => A('boing', T.fall + d, { v: .4 })); A('stamp', T.almost); A('whoosh', T.almost + 1.5); A('boom', T.almost + 2.6); A('stomp', T.almost + 2.6); A('rumble', T.almost + 2.6, { d: 1, v: .7 });
  T.pets.forEach((x, i) => { A('whoosh', x - .35, { v: .5 }); A('thump', x + .25, { v: .7 }); A(['zip', 'ding', 'moo', 'beast', 'boing'][i], x + .15, { v: i === 3 ? .35 : .7 }); }); CH(T.pets[4] + .5, 2, .7);
  for (let i = 0; i < 9; i++) A('zip', T.webs - .6 + i * .4, { v: .5, d: .3 }); A('whoosh', T.webs - .5); A('stamp', T.sticky); A('splat', T.sticky + .1, { v: .7 }); [0, .4].forEach(d => A('splat', T.st2 + d, { v: .7 })); [0, .6].forEach(d => { A('boing', T.sq + d, { v: .5 }); A('strain', T.sq + d, { d: .5, v: .6 }); }); CH(T.sq + 1.2, 1.4, .5); A('rumble', PP[19], { d: T.out - PP[19], v: .8 }); A('snap', T.out); A('crack', T.out, { d: .6 }); A('boom', T.out); A('snap', T.out + .15); A('beast', T.out + .3); A('thud', T.out + .8);
  W0(PP[20] + .1, T.throw - .3, .7, .11); [...T.bonk, .35, .65, .95].forEach((x, i) => { const y = i < 3 ? x : T.bonk[2] + x; A('whoosh', y - .4, { v: .6 }); A('bonk', y); A(i % 2 ? 'ding' : 'pop', y + .02, { v: .6 }); }); A('dizzy', T.bonk[2] + 1, { v: .6 }); CH(T.bonk[2] + .9, 2, .6);
  W0(PP[21] + .1, PP[21] + 1.7, .5, .14); ST(T.turn, T.watch, T.mc, T.emb); A('horn', T.turn, { v: .5 }); A('crickets', T.watch, { d: 2, v: .5 }); [0, .5, 1, 1.5, 2].forEach(d => { A('tick', T.emb + d, { v: .7 }); A('pop', T.emb + d + .3, { v: .3 }); }); A('power', PP[22], { d: T.blast - PP[22] - .1, v: .9 }); A('stamp', T.energy); A('shimmer', T.energy); A('beam', T.blast, { d: 1.7 }); A('boom', T.blast); A('rumble', T.blast, { d: 1.7, v: .7 }); A('buzz', T.n90, { v: .5 }); A('stamp', T.n90, { v: .8 }); CH(T.blast + 2, 2, .7);
  A('splash', T.venom); A('beam', T.venom, { d: 1.1, v: .4 }); A('splat', T.venom + .45); A('splat', T.venom + .9, { v: .7 }); A('buzz', T.n84, { v: .5 }); A('stamp', T.n84, { v: .8 }); CH(T.n84 + .4, 1.8, .6); A('splat', T.vthrow + .7); A('whoosh', T.vthrow); A('shimmer', T.freeze, { v: .9 }); A('wind', T.freeze, { d: 1.2, v: .7 }); A('crack', T.freeze + .6, { d: .4, v: .7 }); A('splash', T.milk); A('moo', T.milk + .1); T.err.forEach(x => { A('buzz', x); A('zap', x, { v: .7 }); A('boom', x, { v: .3 }); }); A('alarm', T.err[2] + .5, { d: 1.8, v: .5 });
  A('power', PP[25] + .1, { d: T.homing - PP[25] - .1, v: .6 }); A('beam', T.homing, { d: .5 }); A('zip', T.homing, { d: T.hit - T.homing, v: .4 }); for (let i = 0, x = T.homing + .8; x < T.hit; i++, x += Math.max(.1, .42 - i * .025)) A('ding', x, { v: .4 }); ST(T.homing, T.miss); A('whoosh', T.hit - .35); A('boom', T.hit); A('crash', T.hit); A('rumble', T.hit, { d: 1.4 }); CH(T.hit + .5, 2, .7); A('stamp', T.n50, { v: .8 }); A('buzz', T.n50); A('clunk', T.arm, { v: .8 }); A('stamp', T.arm); A('creak', T.arm + .2, { d: 1.2, v: .7 }); [.4, 1.1, 1.8, 2.5].forEach(d => A('zap', T.arm + d, { v: .4 }));
  T.bad.forEach(x => { A('ding', x); A('pop', x, { v: .7 }); A('thump', x, { v: .6 }); }); A('horn', T.champ); A('boom', T.champ, { v: .4 }); ST(T.champ, T.main); CH(T.champ + .3, 3, .8); A('power', T.absorb - .3, { d: PP[29] - T.absorb, v: .8 }); [0, 1, 2, 3, 4].forEach(i => { A('zip', T.absorb - .05 + i * .22, { d: .4, v: .5 }); A('shing', T.absorb + .5 + i * .22, { v: .4 + i * .1 }); }); A('stamp', T.absorb); A('boom', T.absorb + 1.7, { v: .6 }); A('shimmer', T.absorb + 1.7);
  for (let x = T.circ - .1, i = 0; x < PP[30]; x += Math.max(.06, .14 - i * .001), i++) A('step', x, { v: .5 }); for (let i = 0; i < 6; i++) A('whoosh', T.circ + [0, 2.3, 4.2, 5.8, 7.2, 8.4][i], { v: .6 }); A('zip', T.circ, { d: 1.2, v: .5 }); A('shimmer', T.glow, { v: .8 }); ST(T.glow, T.best); A('dizzy', T.best + .3, { v: .4 }); A('power', T.glow, { d: T.blow - T.glow - .5, v: .4 }); A('jet', PP[30], { d: 1.2, v: .5 }); A('shing', T.swing); A('whoosh', T.blow - .3); A('boom', T.blow); A('crash', T.blow); A('thwack', T.blow); A('rumble', T.blow, { d: 1.6 }); A('thud', T.blow + .85, { v: .7 });
  A('snap', T.snap + .1); A('snap', T.snap + .2); A('clang', T.snap + .12); A('stamp', T.snap + .1); A('buzz', T.sys); for (let i = 0; i < 9; i++) A('ding', T.sys + i * .11, { v: .4 }); A('stamp', T.sys); A('alarm', T.sys + .6, { d: 1.3, v: .4 }); A('rumble', T.sys, { d: FALLT - T.sys, v: .8 }); A('boom', FALLT); A('crash', FALLT); A('boom', FALLT + .25); A('boom', FALLT + .6, { v: .7 }); A('rumble', FALLT, { d: 3 }); for (let i = 0; i < 12; i++) A('clang', FALLT + .8 + i * .11, { v: .45 }); A('thud', FALLT + 1.1); A('dizzy', FALLT + 1.4, { v: .6 }); CH(FALLT + 1.4, 3, .8); [1.6, 2.4, 3.2].forEach(d => A('firework', FALLT + d, { v: .5 }));
  ST(T.did, T.xmas); CH(T.did + .1, 5, .8); A('horn', T.did, { v: .7 }); for (let i = 0; i < 8; i++) A('ding', T.xmas + .1 + i * .28, { v: .5 }); [.8, 1.7, 2.6].forEach(d => A('firework', T.xmas + d, { v: .5 })); A('moo', T.xmas + 1.9, { v: .6 }); A('magic', PP[33] + .2, { v: .6 }); [0, 1, 2, 3, 4, 5].forEach(i => A('ding', PP[33] + .4 + i * .15, { v: .4 })); A('power', T.handle, { d: 2.4, v: .4 }); A('stamp', T.handle); A('shimmer', T.through, { v: .6 }); CH(T.through + 1, 2, .4);
  A('magic', PP[34], { v: .5 }); A('creak', PP[34] + .4, { d: .6, v: .5 }); W0(PP[34] + .1, WILD - .3, .5, .2); A('ding', T.leave + .3, { v: .5 }); A('wind', WILD, { d: 4, v: .35 }); for (let x = WILD + .4; x < PP[35] - .5; x += 1.3) A('crickets', x, { d: 1, v: .25 }); W0(WILD, PP[35], .35, .33); A('stamp', T.jour); A('stamp', T.friends); [0, 1, 2].forEach(i => A('boing', T.friends + i * .25, { v: .45 })); CH(PP[35] + .4, 2.4, .3); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
