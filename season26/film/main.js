// The Unmatched Champion — season 26 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeArch } from './figs6.js';
import { makePortal, makeIsland } from './figs7.js';
import { makeMoo, makeSnake } from './figs9.js';
import { makeGoku, makeGon, makeFireball, makeNetherSky, FGUARD } from './figs10.js';
import { makeOPM, makeMinion, makeHulk, makeBigBeam, makeLoop } from './figs11.js';
import { makeBot, makeLanes, makeStreak, makePet, makeDigiSky } from './figs12.js';
import { makeNightSky } from './figs13.js';
import { makeMayor, makeSash, makeTopHat, makeWeb } from './figs14m.js';
import { makePuddle } from './figs15c.js';
import { VILLAGER, DRAGON, WATER, FUSION, addNose, addHorns } from './figs16c.js';
import { PLAYERS } from './figs17c.js';
import { makeAuraFx } from './figs18.js';
import { makePlush, CHILL } from './figs19.js';
import { makeMiniServer, makeNebula } from './figs20.js';
import { NORMAL, makeSky } from './figs21.js';
import { makeConfettiBlast } from './figs22.js';
import { makeHub } from './figs23.js';
import { makeGlitchWorld, makeRank, makeCdoCrown, NCDO, makeTowerPlaza, makeCdoTower } from './figs25.js';
import { makeNether, makeRealm, makeTitan, makeBarrier, makeHeart, makeInfinity, makeDrain, makeAuraSword, makeSlash, makeStage, makeChampCrown, makeBelt, makeAntiBlock } from './figs26.js';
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
const DESK = scene.children.filter(o => { let l = false; o.traverse(m => l ||= m.isLight || m.isCamera); return !l; });   // the real desk far below, hidden here
// Every place is its own set at the same spot; only the one we are in is visible.
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const HERE = { day: 'home', battle: 'tower', forge: 'stage', final: 'stage' };
const SETS = {}; for (const k of ['home', 'nether', 'realm', 'race', 'rank', 'tower', 'glitch', 'stage']) { SETS[k] = new THREE.Group(); scene.add(SETS[k]); }
const put = (k, m, x, z, y = 0) => { const o = m.root || m; o.position.copy(N(x, z, y)); SETS[k].add(o); return m; };
const nsky = makeNightSky(318); const blue = makeSky(316, [[0, '#2f86e0'], [.45, '#8fd0ff'], [.55, '#e8f6ff'], [1, '#6a9ad0']], 26);
const SKY = { day: blue, realm: blue, rank: blue, tower: blue, nether: makeNetherSky(316), race: makeDigiSky(316), battle: makeSky(316, [[0, '#2a2a6a'], [.36, '#a84a8a'], [.5, '#ff9a5a'], [.56, '#ffd890'], [1, '#6a4a6a']], 14), glitch: makeSky(316, [[0, '#1a0a3a'], [.4, '#5a1a8a'], [.52, '#ff5ab8'], [.6, '#4ad8ff'], [1, '#120824']], 0, 400), forge: nsky, final: nsky };
new Set(Object.values(SKY)).forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const hub = put('home', makeHub(), 0, -6), portal = makePortal(4.4); portal.light.intensity = 0; scene.add(portal.root);
const nether = put('nether', makeNether(), 0, 0), realm = put('realm', makeRealm(), 0, 0);
put('race', makeIsland(170, 52, '#3f7fd0', '#3a3e43', '#f2cd37'), 0, 0); put('race', makeLanes(150, [-9, 0, 9]), 0, 0, .1); const arch = put('race', makeArch(26, 14, 'FINISH'), 46, 0); arch.rotation.y = -PI / 2;
put('rank', makeRank(), 0, 0); const anti = put('rank', makeAntiBlock(), 0, -24, 24); put('tower', makeTowerPlaza(), 0, -6); const tower = put('tower', makeCdoTower(), -25, -29), world = put('glitch', makeGlitchWorld(), 0, 0);
put('stage', makeStage(), 0, 0); const neb = put('stage', makeNebula(300), 0, 0);
// the little server worlds: home, central, miners, Nether, Roblox
const MINI = [['#4f9a3a', '#cfe0ff', '#1d6fd6'], ['#f4f0e0', '#f2b81a', '#6b3fa0'], ['#8a8f98', '#55595c', '#e4a31b'], ['#6a1c18', '#3a0d0d', '#ff7a1a'], ['#2a9aff', '#ff4f6a', '#ffd83a']].map(a => { const m = makeMiniServer(...a); scene.add(m); return m; });
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const crownR = makeCdoCrown(), crownC = makeChampCrown(), crownD = add(makeChampCrown()), belt = makeBelt(), halo = makeInfinity(3.4), sword = makeAuraSword();
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownR.position.y = crownC.position.y = 2; halo.scale.setScalar(.42); halo.position.y = 3.6; f.head.add(crownR, crownC, halo); belt.position.y = 2.75; belt.scale.setScalar(.78); f.body.add(belt); sword.scale.setScalar(.72); f.arms[1].hand.add(sword); reg('ricky', f); }
const swordF = add(makeAuraSword());
reg('mayor', makeMayor()); { const f = makeBot(); const t = makeTopHat(); t.position.y = 2; f.head.add(t); f.body.add(makeSash()); reg('bot0', f); }
reg('steve', makeFig(CAST.steve)); reg('toast', makeDragon(), 'plush'); reg('moo', makeMoo(.24), 'moo'); reg('snaky', makeSnake(), 'snake'); reg('chill', makePlush(CHILL), 'plush');
reg('opm', makeOPM()); reg('gon', makeGon()); reg('goku', makeGoku()); reg('spider', makeFig(CAST.spider));
reg('own1', makeFig(CAST.owner)); reg('own2', makeFig({ ...CAST.owner, shirt: '#2f9e44', pants: '#1f4a2a', cape: '#f2cd37', skin: '#c99a6e' })); reg('own3', makeFig({ ...CAST.owner, shirt: '#d8691a', pants: '#5a2a14', cape: '#1d6fd6', skin: '#8a5a3a' }));
{ const f = makeFig(NCDO), c = makeCdoCrown(); c.position.y = 2; f.head.add(c); reg('ncdo', f); }
reg('iron', makeIron()); reg('hulk', makeHulk(), 'hulk'); for (let i = 0; i < 8; i++) reg('min' + i, makeMinion(), 'fig', { m: i }); for (let i = 0; i < 6; i++) reg('grd' + i, makeFig(FGUARD), 'fig', { g: i });
for (let i = 0; i < 4; i++) reg('tit' + i, makeTitan(i % 2, i * 3), 'titan', { ti: i }); for (let i = 0; i < 3; i++) reg('pet' + i, makePet(['#ff9ac0', '#7dd0ff', '#ffd23a'][i], i, 1.1), 'pet', { pt: i });
const CREW = ['ricky', 'steve', 'opm', 'goku', 'gon', 'toast', 'moo', 'snaky', 'spider'], OWN = ['own1', 'own2', 'own3'];
const FOLK = [VILLAGER, DRAGON, WATER, FUSION, NORMAL[0], NORMAL[1], NORMAL[2], NORMAL[3], PLAYERS[1], PLAYERS[2]]; FOLK.forEach((s, i) => { const f = makeFig(s); if (i === 0) addNose(f); if (i === 1) addHorns(f); reg('f' + i, f, 'fig', { i }); });
// effects
const fballs = [...Array(12)].map(() => { const m = makeFireball(1.15); m.userData.shell.material.color.set('#ff6a00'); m.userData.shell.material.emissive.set('#ff4a00'); m.userData.shell.material.emissiveIntensity = .7; return add(m); }); nether.root.traverse(m => { if (m.material?.emissiveMap && m.userData.tex) { m.material.emissiveIntensity = .55; m.material.color.set('#ffb090'); } });
const streaks = CREW.concat(OWN).map((n, i) => { const s = makeStreak(['#ffd23a', '#7ff0ff', '#ff9ae8', '#7dff7a'][i % 4]); scene.add(s); s.userData.n = n; return s; });
const auraR = makeAuraFx('#ffd23a', 4.6), auraR2 = makeAuraFx('#5ae8ff', 3.4), auraB = makeAuraFx('#ffd23a', 6.4); scene.add(auraR, auraR2, auraB); [auraR, auraR2].forEach(a => { a.children[0].material.opacity = .06; }); const inf = add(makeInfinity(3.6)), heartB = add(makeHeart(1.5)), drain = add(makeDrain());
const hearts = [...Array(8)].map((_, i) => add(makeHeart(.7, i % 2 ? '#ff8ab0' : '#ff4a7a'))), barriers = ['#4ab8ff', '#ff5ac8', '#ffb02a'].map(c => add(makeBarrier(c))), slash = add(makeSlash()), slash2 = add(makeSlash('#ffe27a'));
const BM = { b0: '#ffd23a', b1: '#4a9aff', b2: '#7dff7a', b3: '#ff6a4a', b4: '#5ae8ff', big: '#ff8a2a', iron: '#ff3a2a', light: '#ffe9a0', link: '#7ff0ff' }, beams = Object.fromEntries(Object.entries(BM).map(([k, c]) => { const b = makeBigBeam(c, k === 'light' ? 5 : k === 'big' ? 2.4 : k === 'link' ? .35 : .8); scene.add(b); return [k, b]; }));
const webs = [...Array(5)].map(() => { const w = makeWeb(); scene.add(w); return w; }), loop = add(makeLoop()), puddle = add(makePuddle());
const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), glow('#fff4d0', 3)), orbs = new THREE.Mesh(new THREE.SphereGeometry(1.5, 28, 18), new THREE.MeshBasicMaterial({ color: '#ffb02a', transparent: true, opacity: .4, depthWrite: false, blending: THREE.AdditiveBlending })); orb.add(orbs); scene.add(orb);
// little sparks of pure energy
const MN = 90, motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.42, 1), glow('#ffe08a', 2.4), MN), MO = new THREE.Object3D(); motes.frustumCulled = false; scene.add(motes);
const mote = (i, v, s) => { MO.position.copy(v); MO.scale.setScalar(Math.max(.0001, s)); MO.updateMatrix(); motes.setMatrixAt(i, MO.matrix); };
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']), blasts = [0, 1, 2].map(() => makeConfettiBlast(scene, 480));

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
const Pn = i => +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2), PP = [...Array(30)].map((_, i) => i && i < 27 ? Pn(i) : 0);
const scared = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.x += Math.sin(t * 38 + k) * .07; p.look = Math.sin(t * 7 + k) * .35; return p; };
const dance = (p, t, k) => { const s = Math.sin(t * 7.5 + k); p.armL = [-1.6 - s * 1.1, .4]; p.armR = [-1.6 + s * 1.1, .4]; p.roll = s * .1; p.y = (p.y || 0) + Math.abs(s) * .8; p.ry += Math.sin(t * 2 + k) * .4; return p; };
const aim = (p, a = -1.5) => { p.armL = [a, -.12]; p.armR = [a, -.12]; return p; };
const run = (p, t, k) => walkA(p, t * 1.7, k, .95), wave = (p, t, k) => { p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .35]; return p; };
const TEAM7 = ['ricky', 'steve', 'snaky', 'moo', 'gon', 'goku', 'opm'];
const JOIN = { gon: [-36, 13], goku: [-26, 14], opm: [-16, 13], ricky: [-31, 6], steve: [-21, 6], snaky: [-10, 6], moo: [-43, 7] };
const chX = t => { const u = clamp((t - T.charge) / (PP[6] - T.charge), 0, 1); return u * 62; };
const GRD = i => [10 + (i % 3) * 9, 3 + Math.floor(i / 3) * 9], hitT = i => T.charge + (GRD(i)[0] + 15 - (i > 2 ? 2 : 0)) / 62 * (PP[6] - T.charge);
const FARMP = { ricky: [-26, 8], steve: [-38, 8], gon: [-32, 13], goku: [-20, 13], opm: [-14, 6], snaky: [-43, 15], moo: [-46, 6] }, THROW = ['ricky', 'gon', 'goku', 'opm'], FT = [[16, 9, -8], [24, 13, -8], [32, 9, -8], [24, 6, -7]];
const RL = { ricky: [-12, 13], steve: [-20, 10], snaky: [-28, 14], moo: [-36, 10], gon: [-5, 17], goku: [-17, 19], opm: [-26, 20] };
const SLOT = [[-20, 9], [4, -8], [22, 6], [-30, -4], [12, 11], [-8, 1], [30, -9], [-16, -9], [0, 8]];
const zoomAt = (i, t) => { const e = .7, u = (t - PP[9] - .3) / e + i * .33, n = Math.max(0, Math.floor(u)), S = k => SLOT[(i * 3 + k * 4 + 900) % 9]; return { a: S(n - 1), b: S(n), f: u < 0 ? 1 : u - n, n }; };
const RACERS = ['ricky', 'goku', 'gon', 'steve', 'opm', 'spider'], LN = [0, 9, -9, 3.4, -5.6, 12.4], GR = ['ricky', 'goku', 'gon', 'steve', 'opm', 'spider', 'snaky', 'moo', 'toast'];
const HX = 20, HZ = -2, HS = 1.55, HRY = -1.05, ARMY = i => [31 + (i % 4) * 7, -9 + Math.floor(i / 4) * 17];
const FIGHT = { ricky: [-12, 9], goku: [-20, 3], gon: [-27, 9], steve: [-35, 4], opm: [-5, 2], spider: [-14, -4], toast: [-42, 10], moo: [-49, 6], own1: [-34, -6], own2: [-43, -4], own3: [-26, -5] };
const chest = (dy = 0, dx = 0) => N(HX + Math.sin(HRY) * 4.4 + Math.cos(HRY) * dx, HZ + Math.cos(HRY) * 4.4 - Math.sin(HRY) * dx, 16.2 + dy);
const dodgeAt = t => { const PT = [[-4, 13], [6, 17], [-6, 19], [8, 11], [-2, 15], [-9, 12]], u = clamp((t - T.dodge - .1) / .72, 0, 5), i = Math.min(4, Math.floor(u)), f = eo(clamp((u - i) / .4, 0, 1)); return { x: lerp(PT[i][0], PT[i + 1][0], f), z: lerp(PT[i][1], PT[i + 1][1], f), f, i, d: Math.atan2(PT[i + 1][0] - PT[i][0], PT[i + 1][1] - PT[i][1]) }; };
const BARX = [-16, 5, 26], cutX = t => { const K = [[PP[21], -34], [T.slash[0] - .3, -30], [T.slash[0], -18], [T.slash[1], 3], [T.slash[2], 24], [T.slash[2] + .7, 40], [1e4, 40]]; const i = Math.max(1, K.findIndex(k => k[0] > t)), a = K[i - 1], b = K[i]; return lerp(a[1], b[1], clamp((t - a[0]) / (b[0] - a[0]), 0, 1)); };
const TW = [[-31, -13], [31, -13], [-11, -17], [11, -17]], brkT = i => T.swing + .45 + [.32, .32, .1, .1][i];
const FIN = { steve: [-10, 7], goku: [10, 7], gon: [-17, 10], opm: [17, 10], spider: [24, 6], snaky: [-25, 12], toast: [-7.5, 1], moo: [14, 2], chill: [7.5, 1], own1: [-24, 1], own2: [31, 1], own3: [-31, 3], ncdo: [24, -4], mayor: [-18, -3], bot0: [16, -4], f0: [-18, 16], f1: [18, 16], f2: [-26, 17], f3: [26, 15], grd0: [-29, -7], grd1: [30, -8] };
const growU = t => eio(clamp(seg(t, T.grow, T.grow + 1.5), 0, 1));

function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, pl = placeAt(t), folk = A.i !== undefined, idx = CREW.indexOf(n), ow = OWN.indexOf(n), fig = ty === 'fig', ric = n === 'ricky';
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25;
  if (ty === 'pet' && pl !== 'race') return OFF; if (ty === 'titan' && pl !== 'glitch') return OFF; if ((A.m !== undefined || ty === 'hulk' || n === 'iron') && pl !== 'battle') return OFF; if (A.g !== undefined && !['nether', 'realm', 'final'].includes(pl)) return OFF;
  if (pl === 'day') {
    if (t < PP[3]) {
      const S = idx >= 0 ? [[0, 15], [6, 14], [-6, 13], [11, 13], [-11.5, 13], [17.5, 15], [-17.5, 15], [24, 16], [-23, 13]][idx] : ow >= 0 ? [-8 + ow * 8, 7] : n === 'chill' ? [-29, 15] : n === 'mayor' ? [-15, 7] : n === 'bot0' ? [15, 7] : folk ? [-27 + A.i * 6, 1.5 - (A.i % 2) * 4] : null; if (!S) return OFF; p.x = S[0]; p.z = S[1]; p.ry = -S[0] * .01;
      if (inn(t, 1, 5.4)) { if (fig) wave(p, t, k); else glad(p, n, t, k); } if (t > PP[2]) { const j = up(t, PP[2] + .3, T.full); p.x *= 1 - j * .16; p.z = lerp(p.z, 7, j * .2); p.x += Math.sin(t * 7 + k * 2) * .45 * j; p.roll = Math.sin(t * 7 + k * 2) * .1 * j; if (fig && t > T.full - .4) p.armL = p.armR = k % 2 ? [-2.6, .2] : [-.2, -.1]; } return p;
    }
    const S = { ricky: [-4, 12], steve: [4.5, 12], snaky: [13, 11], moo: [-13, 12] }[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = -S[0] * .03;
    if (t < PP[4]) { if (t < T.plan) { p.ry = faceTo(p.x, p.z, 0, 15); p.nod = .2 + Math.sin(t * 5 + k) * .1; if (ric) p.armR = [-1.3 + Math.sin(t * 6) * .3, .1]; } else { p.nod = -.25; if (ric) p.armR = [-2.5, .2]; else if (t > T.plan + 1.6) glad(p, n, t, k); } return p; }
    p.ry += PI; p.nod = -.3; if (t > T.perfect - .1) { p.ry -= PI; return glad(p, n, t, k); } if (ric) p.armR = [-2.0, [-.7, 0, .7][t < T.opt[1] - .1 ? 0 : t < T.opt[2] - .1 ? 1 : 2]]; return p;
  }
  if (pl === 'nether') {
    if (A.g !== undefined) { const [x, z] = GRD(A.g), h = hitT(A.g); p.x = x; p.z = z; p.ry = -PI / 2; if (t < PP[6]) { if (t < h) { p.armL = p.armR = [-1.5, .1]; if (t > T.charge) scared(p, t, k); return p; } const u = clamp((t - h) / 1.5, 0, 1); p.x += u * 14; p.z += (A.g % 2 ? 1 : -1) * u * 10; p.y = Math.sin(u * PI) * 13; p.roll = u * 9; p.armL = p.armR = [-1.8, 1.2]; return u < 1 ? p : OFF; }
      p.x = 14 + A.g * 5; p.z = -2 + (A.g % 2) * 4; p.ry = 0; if (t < T.fb[0] + .1) { p.ry = -.9; return p; } if (t > T.fb[2] + .5) { p.ry = -.5; return cheerA(p, t, k); } return scared(p, t, k); }
    const J = JOIN[n]; if (!J) return OFF;
    if (t < PP[6]) { [p.x, p.z] = J; if (t < T.charge) { p.ry = .15; const i = ['gon', 'goku', 'opm'].indexOf(n); if (i >= 0) { const a = PP[5] + .25 + i * .5, u = clamp(seg(t, a, a + .5), 0, 1); p.y = (1 - eo(u)) * 26; if (u < 1) p.armL = p.armR = [-2.9, .3]; else if (t < a + 1.6) { p.armL = p.armR = [-2.7, .5]; } else p.armL = p.armR = [-.4, .95]; if (u <= 0) return OFF; } else if (t > PP[5] + 1.7) glad(p, n, t, k); else p.nod = -.2; return p; } p.x += chX(t); p.z = J[1] * .8 + 1; p.ry = PI / 2; p.lean = .3; if (n === 'opm') p.x += 1; run(p, t, k); if (['opm', 'goku'].includes(n)) p.armR = [-1.55 - Math.sin(t * 26) * .35, 0]; p.y = Math.abs(Math.sin(t * 11 + k)) * .4; p.rise = .3; return p; }
    [p.x, p.z] = FARMP[n]; const ti = THROW.indexOf(n); if (t < T.fb[0] - .2) { p.ry = t < T.grab + .4 ? PI + .3 : .5; if (t > T.grab && fig) p.armL = p.armR = [-2.8, .3]; return p; } p.ry = faceTo(p.x, p.z, 24, -6); if (ti >= 0 && t < T.fb[2] + .5) { const w = T.fb.map(x => pulse(t, x - .3, .5)).reduce((a, b) => a + b, 0); p.armR = [-2.9 + w * 2.0, .1]; p.lean = w * .3; return p; } if (t > T.fb[2] + .5) p.ry = .3; return glad(p, n, t, k);
  }
  if (pl === 'realm') {
    const u = 1 - eio(clamp(seg(t, PP[7] + .3, T.merge + .9), 0, 1)); if (A.g !== undefined) { p.x = 12 + A.g * 6 + u * 34; p.z = 21 + (A.g % 2) * 5; p.y = -Math.sin(t * 1.3 + 1) * u * 1.5; p.ry = -.3; return u > 0 ? wave(p, t, k) : cheerA(p, t, k); }
    const S = RL[n]; if (!S) return OFF; p.x = S[0] - u * 34; p.z = S[1]; p.y = Math.sin(t * 1.3) * u * 1.5; p.ry = .3; if (t < PP[8]) { if (u > 0) { p.ry = .9; if (fig) wave(p, t, k); return p; } return glad(p, n, t, k); }
    const i = TEAM7.indexOf(n), a = T.jump - .1 + i * .28, v = clamp(seg(t, a, a + .75), 0, 1); p.ry = faceTo(p.x, p.z, -16, -6); if (v > 0) { const w = arc(V(p.x, 0, p.z), V(-16, 8, -5), v, 7); p.x = w.x; p.y = w.y; p.z = w.z; p.scale = 1 - ss(clamp((v - .6) / .4, 0, 1)) * .95; p.armL = p.armR = [-2.8, .4]; if (v >= 1) return OFF; } else if (t > T.portal && t < T.portal + 1) p.armL = p.armR = [-2.4, .5]; return p;
  }
  if (pl === 'race') {
    if (t < PP[10]) {
      if (t < T.grind) { const i = ow >= 0 ? ow : A.pt; if (i !== undefined && i >= 0) { if (t < T.zip) { p.x = -10 + i * 10 + (ty === 'pet' ? 4.4 : 0); p.z = ty === 'pet' ? 9.5 : 7; if (ty === 'pet') p.hop = Math.abs(Math.sin(t * 8 + i)) * .8; else if (t > PP[9] + 1.4) p.armL = p.armR = [-.5, .95]; return p; } const z = zoomAt(i, t), tele = t > T.tele - .1, f = z.f; if (ty === 'pet') { p.x = -10 + i * 10; p.z = 17; p.hop = Math.abs(Math.sin(t * 9 + i)) * 1.6; p.ry = Math.sin(t * 5 + i); return p; } if (tele) { [p.x, p.z] = f < .16 ? z.a : z.b; p.scale = f < .16 ? Math.max(.02, 1 - f / .16) : Math.min(1, .02 + (f - .16) / .18); if (f > .35) cheerA(p, t, k); return p; } const u = eo(clamp(f / .3, 0, 1)); p.x = lerp(z.a[0], z.b[0], u); p.z = lerp(z.a[1], z.b[1], u); if (u < 1) { p.ry = Math.atan2(z.b[0] - z.a[0], z.b[1] - z.a[1]); p.lean = .4; run(p, t, k); } else p.armL = p.armR = [-.5, .95]; return p; } const gi = GR.indexOf(n); if (gi < 0) return OFF; p.x = -28 + gi * 7; p.z = -17; return t > T.zip ? glad(p, n, t, k) : p; }
      const gi = GR.indexOf(n), sp = up(t, T.grind, T.lvl); if (ow >= 0) { p.x = 27 + ow * 1.5; p.z = -8 + ow * 9; p.ry = -PI / 2 + .4; return wave(p, t, k); } if (A.pt !== undefined) { p.x = 34; p.z = -8 + A.pt * 9; p.ry = -PI / 2 + .4; p.hop = Math.abs(Math.sin(t * 9 + A.pt)) * 1.4; return p; } if (gi < 0) return OFF; p.x = -16 + (gi % 3) * 13 + Math.sin(t * 1.4 + k) * 1.2; p.z = [0, 9, -9][Math.floor(gi / 3)]; p.ry = PI / 2 - .35; if (t > T.lvl) { p.ry = .1; return glad(p, n, t, k); } p.lean = .15 + sp * .3; walkA(p, t * (1 + sp * 1.2), k, .95); p.y = Math.abs(Math.sin(t * (9 + sp * 8) + k)) * .5; p.phase = t * 10; p.rise = .3; return p;
    }
    const ri = RACERS.indexOf(n); if (ri >= 0) { const x0 = -44 - (ri > 2 ? 6 : 0), u = clamp(seg(t, T.blink + ri * .03, T.blink + .3 + ri * .03), 0, 1); p.x = lerp(x0, [57, 64, 60, 69, 74, 53][ri], u); p.z = LN[ri]; p.ry = PI / 2; if (t < T.blink) { p.lean = .3; p.armL = [-.9, .1]; p.armR = [.7, .1]; p.legs = [.4, -.4]; p.y = Math.abs(Math.sin(t * 6 + k)) * .25; } else if (u < 1) { p.lean = .5; run(p, t, k); } else { p.ry = -.6; glad(p, n, t, k); } return p; }
    if (folk && A.i < 6) { const ln = [-3.4, 5.6, -12.4][A.i]; if (A.i > 2) { p.x = -20 + (A.i - 3) * 24; p.z = -19; return wave(p, t, k); } p.x = -40; p.z = ln; p.ry = PI / 2; if (t < T.blink) { p.lean = .3; p.legs = [.4, -.4]; } else if (t < T.blink + 1) { p.x += (t - T.blink) * 5; run(p, t, k); } else { p.ry = .5; p.armL = p.armR = [-.6, .95]; p.look = .6; p.x = -35; } return p; } return OFF;
  }
  if (pl === 'battle') {
    if (n === 'iron') { const u = eo(clamp(seg(t, T.iron - .3, T.iron + .6), 0, 1)); p.x = lerp(40, 6, u); p.y = lerp(44, 7, u) + Math.sin(t * 3) * .6; p.z = lerp(-20, 4, u); p.ry = -.5; p.armL = p.armR = [-.4, .9]; if (t < T.iron - .3) return OFF; const w = eio(clamp(seg(t, T.army, T.hulk), 0, 1)); p.x = lerp(p.x, 34, w); p.y = lerp(p.y, 21, w); p.z = lerp(p.z, -4, w); if (t > T.army) p.armR = [-2.9, .2]; if (t > T.flee - .8) { const f = clamp(seg(t, T.flee - .3, T.flee + 1.8), 0, 1); p.x += f * f * 40; p.y += f * f * 50; p.roll = f * 14; p.armL = p.armR = [-2.4, .9]; if (t < T.flee - .3) scared(p, t, k); if (f >= 1) return OFF; } else if (t > PP[12]) { p.armR = [-1.6, -.1]; p.ry = -1; } return p; }
    if (ty === 'hulk') { if (t < T.hulk - .1) return OFF; const u = clamp(seg(t, T.hulk - .1, T.hulk + .45), 0, 1); p.x = HX; p.z = HZ; p.ry = HRY; p.y = (1 - u * u) * 55; p.scale = HS; p.armL = -.2; p.armR = -.2; p.bob = -.8 * pulse(t, T.hulk + .45, .4); if (inn(t, T.hulk + 1, PP[12])) p.armL = p.armR = -2.4 * up(t, T.hulk + 1, T.hulk + 1.4); if (t > T.web && t < T.dodge) p.roll = Math.sin(t * 22) * .035; p.lean = -.14 * pulse(t, T.goku + .1, 1.6); if (inn(t, T.dodge, PP[13])) { const D = dodgeAt(t); p.armR = -1.4 + Math.sin(D.i * 2) * .15; p.lean = .08; } if (t > T.all) { p.roll = Math.sin(t * 26) * .04; p.lean = -.16; p.armL = p.armR = -1.9; } if (t > PP[14]) { p.lean = 0; } p.melt = up(t, T.all + .6, T.melt); const m = up(t, T.melt, T.melt + 2.4); if (m > 0) { p.lean = .1 * m; p.roll = Math.sin(t * 13) * .05; p.armL = p.armR = -.3; p.y = -m * 1; } p.eyeOn = t < T.melt + 1; p.sq = m; return m >= 1 ? OFF : p; }
    if (A.m !== undefined) { const [x, z] = ARMY(A.m), a = T.army - .1 + A.m * .08, u = clamp(seg(t, a, a + .45), 0, 1); if (u <= 0) return OFF; p.x = x; p.z = z; p.ry = -PI / 2 + .25; p.y = (1 - u * u) * 40; p.armL = p.armR = [-1.45, .05]; if (t > T.melt) { const f = clamp(seg(t, T.melt + .6 + A.m * .06, T.flee + .8), 0, 1); if (f > 0) { p.x += f * 45; p.ry = PI / 2; run(p, t, k); p.armL = p.armR = [-2.7, .4]; } else scared(p, t, k); if (f >= 1) return OFF; } return p; }
    if (n === 'snaky') { if (t < T.dodge) { p.x = -4; p.z = 13; p.ry = 1.2; return p; } if (t < T.wrap - .5) { const D = dodgeAt(t); p.x = D.x; p.z = D.z; p.ry = D.f < 1 ? D.d : 1; p.wiggle = D.f < 1 ? 1.4 : .6; p.phase = t * 14; p.rise = D.f < 1 ? .1 : .8; p.y = Math.sin(D.f * PI) * 1.5; p.tongue = true; return p; } const u = clamp(seg(t, T.wrap - .5, T.wrap + .2), 0, 1), v = arc(V(-9, 0, 12), V(HX - .5, 10.5, HZ + 1.6), u, 14), o = clamp(seg(t, T.melt + .5, T.melt + 1.1), 0, 1), w = arc(v, V(0, 0, 13), o, 9); const q0 = o > 0 ? w : v; p.x = q0.x; p.y = q0.y; p.z = q0.z; p.coil = o > 0 ? 1 - o : u < .6 ? 0 : (u - .6) / .4; p.scale = lerp(1, 2.6, u) * lerp(1, .385, o); p.ry = u >= 1 && o <= 0 ? t * 1.1 : 1; p.wiggle = .3; p.tongue = true; if (o >= 1) return glad(Object.assign(p, { ry: .2 }), n, t, k); return p; }
    const S = FIGHT[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = faceTo(p.x, p.z, HX, HZ); if (t < T.iron - .2) { p.ry = .2; return glad(p, n, t, k); } if (t < T.army) { p.look = 0; p.nod = -.25; return p; } if (t < PP[12]) return scared(p, t, k);
    if (t > T.melt + 1.2) { p.ry = .4; return glad(p, n, t, k); } if (n === 'spider' && t < T.dodge) { return aim(p, t < T.web - .1 ? -.3 : -1.6); } if (n === 'goku' && inn(t, T.goku - .6, T.dodge)) { if (t < T.goku) { p.armL = p.armR = [.8, -.3]; return p; } return aim(p); } if (inn(t, PP[13] + .2, PP[14] + .3) && fig) { return t < T.all - .3 && !['goku'].includes(n) ? aim(p, -2.6 + up(t, PP[13], PP[13] + .8) * 1.1) : aim(p); } p.armL = p.armR = [-1.1, .5]; p.y += Math.abs(Math.sin(t * 5 + k)) * .25; return p;
  }
  if (pl === 'rank') {
    const on = (i, x) => { p.x = x; p.z = -6 * i + .9; p.y = 6 * (i + 1) + .27; if (t > T.anti) { p.nod = -.4; if (fig) p.armL = p.armR = [-2.7 + Math.sin(t * 9 + k) * .2, .4]; } return p; };
    if (ric) { p.x = 0; p.z = -23.2; const r = up(t, T.anti - .5, T.anti + .5); p.y = 30.27 + r * 6; if (t < T.higher) { p.armL = p.armR = [-.4, .95]; return p; } if (t < T.anti - .5) { p.nod = -.35; p.armL = p.armR = [-.6 - up(t, T.higher, T.anti - .5) * .8, .5]; return p; } p.armL = p.armR = [-2.6, .75]; p.y += Math.abs(Math.sin(t * 5)) * .25; return p; }
    if (folk && A.i < 7) return on(0, -19.5 + A.i * 6.5); if (folk) return on(1, (A.i - 8) * 10); if (n === 'steve') return on(1, -5); if (n === 'gon') return on(1, 5); if (ow >= 0) return on(2, [0, -8, 8][ow]); if (n === 'mayor') return on(3, -4.5); if (n === 'bot0') return on(3, 4.5); return OFF;
  }
  if (pl === 'tower') {
    if (n === 'f0') { p.x = 5; p.z = 12; p.ry = -1.1; const u = up(t, T.fell + .35, T.heart + .1); p.scale = .72; p.sit = 1 - u; p.armL = p.armR = [-1.5 * (1 - u) - .3, .3]; p.nod = .35 * (1 - u); if (t > T.heart + .6 && t < PP[17]) { p.armR = [-2.4 + Math.sin(t * 9) * .3, .3]; } if (t > PP[17]) { p.x = -13; p.z = 14; p.ry = .5; p.sit = 0; if (t > T.aura) cheerA(p, t, k); } return p; }
    if (ric) { p.x = 0; p.z = 12; if (t < PP[17]) { p.ry = PI / 2 - .35; const u = up(t, T.fell - .2, T.fell + .35), v = up(t, T.heart, T.heart + .5); p.lean = .38 * u * (1 - v); p.armR = [-.2 - 1.1 * u * (1 - v), 0]; if (v > 0) { p.ry = lerp(PI / 2 - .35, .1, v); p.armL = p.armR = [-1.0, -.45]; } return p; } p.z = 11; if (t < T.aura - .4) { p.armL = p.armR = [-1.0, -.45]; return p; } p.armL = p.armR = t < T.drain ? [-2.5, .7] : [-.4, .95]; p.y = 1.6 * up(t, T.aura - .3, T.aura + .4) + Math.sin(t * 2.4) * .3; if (t > T.drain) { p.y = .1; p.look = .4; } if (t > T.pop) { p.armL = p.armR = [-2.6, .6]; p.y = 1.8 + Math.sin(t * 2.4) * .3; } return p; }
    const S = { steve: [-12, 5], gon: [-19, 8], goku: [-27, 6], opm: [-20, 1], snaky: [-26, 13], moo: [-33, 10], toast: [-34, 3], spider: [-12, -1] }[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = faceTo(p.x, p.z, 4, 14); if (inn(t, T.drain, T.pop)) return scared(p, t, k); return t > T.heart + .3 ? glad(p, n, t, k) : p;
  }
  if (pl === 'glitch') {
    if (ty === 'titan') {
      const i = A.ti, sd = i % 2 ? -1 : 1, big = i < 2; if (t < PP[20]) { if (t < T.wake - .4) return OFF; const u = eo(clamp(seg(t, T.wake - .4 + (big ? 0 : .5), T.wake + 1.2 + (big ? 0 : .5)), 0, 1)); p.scale = big ? 1.25 : .85; p.x = sd * (big ? 23 : 42); p.z = big ? -10 : -17; p.y = -36 * (1 - u); p.ry = -sd * .35; p.armL = p.armR = [-.3, .25]; if (u > 0 && t < PP[19]) p.armL = p.armR = [-2.5 * pulse(t, T.wake + .8, 1.8) - .2, .4]; if (t > PP[19]) p.ry = -sd * lerp(.35, 1.25, up(t, PP[19], PP[19] + .7)); if (t > T.clash - .5) { const c = up(t, T.clash - .5, T.clash), b = Math.max(0, t - T.clash), h2 = Math.abs(Math.sin(b * 3.6 + (big ? 0 : .8))); p.x = lerp(p.x, sd * (big ? 10.5 + h2 * 2.4 : 26 + h2 * 4), c); p.z = lerp(p.z, big ? -10 : -19, c); p.walk = t < T.clash ? t * 12 : 0; p.armL = [-1.5 - Math.sin(b * 7.2) * .9, .05]; p.armR = [-1.5 + Math.sin(b * 7.2) * .9, .05]; p.lean = .14 - h2 * .2; p.bob = h2 * .4; } return p; }
      [p.x, p.z] = TW[i]; p.scale = 1; p.ry = -p.x * .015; if (t < PP[22]) { p.x *= 1.15; p.z -= 8; p.armL = p.armR = [-1.2 + Math.sin(t * 5 + i) * .5, .4]; return p; } const w = clamp(seg(t, PP[22], T.swing), 0, 1); p.z -= 8 * (1 - w); p.walk = w < 1 ? t * 7 : 0; p.bob = Math.abs(Math.sin(t * 7 + i)) * .4 * (w < 1 ? 1 : 0); p.armL = p.armR = [-2.3 * w - .2, .3]; const b = brkT(i); if (t > b) { p.walk = 0; p.breakU = clamp((t - b) / 1.05, 0, 1); if (p.breakU >= 1) { p.breakU = 0; p.scale = .2 * eo(clamp(seg(t, b + 1.05, b + 1.45), 0, 1)) + .001; p.x = [-13, 13, -6.5, 6.5][i]; p.z = 3; p.look = Math.sin(t * 6 + i) * .5; p.roll = Math.sin(t * 5 + i) * .15; p.armL = p.armR = [-.6, .7]; } } return p;
    }
    if (t < PP[20]) { const S = { ricky: [0, 16], steve: [-8, 17], goku: [8, 17], gon: [-15, 15], opm: [15, 15], snaky: [23, 17], moo: [-23, 17], spider: [-30, 14], toast: [30, 15] }[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = PI - p.x * .02; p.nod = -.3; if (t < T.wake) { p.ry = Math.sin(t * 1.5 + k) * .9; p.armL = p.armR = [-.6, .5]; return p; } if (ric && t > T.clash) { p.armL = p.armR = [-1.2, .5]; return p; } p.nod = 0; return scared(p, t, k); }
    if (t < PP[22]) { if (!ric) return OFF; p.x = cutX(t); p.z = 8; p.ry = PI / 2; const w = T.slash.map(x => { const u = seg(t, x - .22, x + .16); return u > 0 && u < 1 ? u : -1; }).find(u => u >= 0); if (t < T.slash[0] - .3) { p.ry = .7; p.armR = [-2.7, .2]; p.legs = [.3, -.3]; return p; } if (t > T.slash[2] + .7) { p.ry = -.2; p.armR = [-2.8, .2]; p.armL = [-.5, .9]; return p; } run(p, t, k); p.lean = .3; p.y = w !== undefined ? Math.sin(w * PI) * 3 : 0; p.armR = [w !== undefined ? -3 + w * 2.6 : -2.8, .1]; return p; }
    if (!ric) { const S = { steve: [-20, 13], goku: [20, 13], gon: [-27, 11], opm: [27, 11], snaky: [34, 15], moo: [-34, 15], spider: [-40, 11], toast: [41, 12] }[n]; if (!S) return OFF; [p.x, p.z] = S; if (t < T.swing + 1) { p.ry = PI - p.x * .03; p.armL = p.armR = [-1.2, .5]; return p; } p.ry = -p.x * .02; return glad(p, n, t, k); }
    p.x = 0; p.z = 11; p.ry = PI; const u = clamp(seg(t, T.swing - .15, T.swing + .3), 0, 1); if (t < T.swing - .15) { const w = up(t, PP[22], T.swing - .4); p.armR = [-1.6 - w * 1.2, .9 * w]; p.armL = [-.5, .6]; p.legs = [.35, -.35]; p.ry = PI + .7 * w; return p; } if (t < T.swing + 1.7) { p.ry = PI + .7 - u * 2.2; p.armR = [-1.55, .9 - u * 1.6]; p.legs = [.5, -.5]; p.lean = .15; return p; } p.ry = 0; p.armR = [-2.85, .2]; p.armL = [-.5, .95]; return p;
  }
  if (pl === 'forge') { if (!ric) return OFF; p.x = 0; p.z = 6; if (t < T.sword - .3) { p.armL = p.armR = [-2.5 - Math.sin(t * 3) * .1, .75]; p.nod = -.35; p.ry = Math.sin(t) * .15; return p; } const u = clamp(seg(t, T.sword - .3, T.sword + .4), 0, 1); p.y = Math.sin(u * PI) * 7; p.armR = [-2.9, .1]; p.armL = [-.5, .9]; return p; }
  // the champion's stage
  if (ric) { const g = growU(t); p.x = 0; p.z = lerp(5, -9, g); p.scale = 1 + g * 2.7; if (t < PP[24]) { p.armR = [-2.0 - .2 * Math.sin(t * 2), .55]; p.armL = [-.6, .8]; return p; } if (t < T.crown) { p.armL = p.armR = [-.4, .3]; p.nod = -.2; return p; } if (t < T.grow - .2) { p.armR = [-2.9, .15]; p.armL = [-2.6, .4]; p.y = pulse(t, T.crown + .1, .6) * 2; return p; } p.armR = [-2.75 + Math.sin(t * 1.6) * .08, .35]; p.armL = [-1.1, 1.25]; if (t > T.end) p.armL = [-2.4 + Math.sin(t * 7) * .25, .5]; return p; }
  const S = FIN[n]; if (!S) return OFF; [p.x, p.z] = S; const g = growU(t); p.x *= 1 + .1 * g; p.z += g * 5; if (g > 0 && p.z < 4) { p.z = 4 + (k % 3) * 2; } p.ry = -p.x * .02; if (t < PP[24]) { p.ry += .1; if (fig && k % 2) wave(p, t, k); return p; } if (t < T.crown) { p.ry = faceTo(p.x, p.z, 0, 5); if (Math.abs(p.ry) > 2) p.ry *= .7; return p; } if (inn(t, T.grow - .2, T.grow + 1.6)) { p.ry = PI - p.x * .03; p.nod = -.4; p.armL = p.armR = [-2.4, .5]; return p; } return fig && (t > T.forever || t < T.grow) ? dance(p, t, k) : glad(p, n, t, k);
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return (f.arms[i].hand).localToWorld(V(0, dy, 0)); };
const hulkHand = () => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.arms[1].localToWorld(V(0, -6.4, .5)); };

// ============ state ============
const LOOK = { day: ['#fff4e4', 2.5, 3.0, .62, .45], nether: ['#ffc8a0', 2.4, 2.7, .5, .6], battle: ['#ffd0a0', 2.5, 2.7, .5, .6], glitch: ['#ffd8f4', 2.2, 2.7, .52, .45], forge: ['#b8c0ff', 1.2, 1.9, .36, .55], final: ['#d8d8ff', 1.5, 2.2, .42, .6] };
function state(t0) {
  const t = q(t0), st = shotAt(t0), pl = placeAt(t0), here = HERE[pl] || pl, [kc, ki, sk, env, hl] = LOOK[pl] || LOOK.day, stg = here === 'stage';
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = sk; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  Object.entries(SETS).forEach(([k, g]) => g.visible = k === here); Object.values(SKY).forEach(m => m.visible = false); SKY[pl].visible = true; DESK.forEach(o => o.visible = false); neb.visible = stg;
  if (here === 'home') hub.flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * 3 + i) * .25);
  if (pl === 'nether') { nether.lava.userData.tex.offset.set(t0 * .02, t0 * .012); const s = T.fb.reduce((a, x) => a + (inn(t0, x + .35, x + .8) ? 1 : 0), 0); nether.fort.rotation.z = s * Math.sin(t0 * 60) * .012; }
  if (pl === 'realm') realm.set(t0, 1 - eio(clamp(seg(t0, PP[7] + .3, T.merge + .9), 0, 1)), up(t0, T.merge + .8, T.merge + 1.1) * (1 - up(t0, T.merge + 2.6, T.merge + 3.2)));
  if (here === 'tower') tower.set(t0); if (pl === 'glitch') world.set(t0, t0 < PP[20] ? lerp(.45, 1, eio(clamp(seg(t0, PP[18] + .2, T.wake - .3), 0, 1))) : 1);
  if (pl === 'rank') { const r = up(t0, T.anti - .5, T.anti + .5); anti.position.copy(N(0, -24, 24.2 + r * 6)); }
  { const v = pl === 'realm' && t0 > T.portal - .1; portal.root.visible = v; if (v) { portal.root.scale.setScalar(Math.max(.01, eo(clamp(seg(t0, T.portal - .1, T.portal + .6), 0, 1)) * 2 * (1 + .03 * Math.sin(t0 * 20)) * (1 - up(t0, PP[9] - .35, PP[9] - .05) * .95))); portal.root.position.copy(N(-16, -6, 9)); portal.disk.rotation.z = -t0 * 4; } }
  // the little worlds
  MINI.forEach((m, i) => { m.visible = false; const S = (x, y, z, s, r = t0 * .35) => { m.visible = s > .01; m.position.copy(N(x, z, y)); m.rotation.set(pl === 'final' ? .2 : .5, r, 0); m.scale.setScalar(s); };
    if (pl === 'day' && inn(t0, T.plan - .2, PP[4])) { const u = eo(clamp(seg(t0, T.plan - .2, T.plan + .4), 0, 1)), c = eio(clamp(seg(t0, T.plan + 1.5, T.plan + 2.9), 0, 1)); if (i === 0) S(lerp(-13, -6.6, c), 17 + Math.sin(t0 * 2) * .3, 4, .42 * u, .2); if (i === 3) S(lerp(13, 6.6, c), 17 - Math.sin(t0 * 2) * .3, 4, .42 * u, -.2); }
    if (pl === 'day' && t0 > PP[4]) { const j = i - 1; if (j >= 0 && j < 3) { const on = t0 > T.opt[j] - .15 && (j === 2 || t0 < T.opt[j + 1] - .15), gone = j < 2 ? up(t0, T.opt[j] + 1.35, T.opt[j] + 1.75) : 0, w = up(t0, T.opt[j] - .15, T.opt[j] + .2) * (on ? 1 : 0), pk = j === 2 ? up(t0, T.perfect - .1, T.perfect + .4) : 0; S(lerp((j - 1) * 27, 0, pk), 14 + Math.sin(t0 * 2 + j) * .5 + w * 1.5 - pk * 1.5, lerp(-10, -5, pk), ([1.05, .5, .85][j] * (1 + w * .15) + pk * .1) * (1 - gone * .55), .25 + Math.sin(t0 + j) * .2); if (gone) m.position.y -= gone * 3; } }
    if (pl === 'final') { const a = t0 * .22 + i * PI * 2 / 5, g = growU(t0), r = 50 + g * 6; S(Math.sin(a) * r, 15 + g * 8 + Math.sin(t0 * 1.2 + i * 2) * 2.5, -24 - Math.abs(Math.cos(a)) * r * .4, .62 + g * .15); } });
  // the cast
  crownC.visible = t > T.crown; halo.visible = t > T.anti && t < T.crown; halo.set(t0); halo.rotation.y = Math.sin(t0 * 2) * .4; crownR.visible = t < T.anti; belt.visible = pl === 'final' && t > T.crown; const swOn = (pl === 'forge' && t > T.sword) || (pl === 'glitch' && t > PP[21]) || pl === 'final'; sword.visible = swOn; sword.set(t0, 1);
  Object.entries(ACT).forEach(([n, a]) => { const p = W3(actorPose(n, t)); a.f.pose({ ...p, t: t0, blink: p.blink || (blink(t, a.k) && a.type === 'fig') }); if (a.type === 'hulk' && p.sq > 0) a.f.root.scale.set(HS * (1 + p.sq * .5), HS * (1 - p.sq * .93), HS * (1 + p.sq * .5)); });
  { const v = pl === 'final' && inn(t0, PP[24], T.crown); crownD.visible = v; if (v) { const u = eio(clamp(seg(t0, PP[24] + .3, T.crown), 0, 1)); crownD.position.copy(ACT.ricky.f.root.position).add(V(0, lerp(34, 9.4, u), 0)); crownD.rotation.y = (1 - u) * 6; crownD.scale.setScalar(lerp(2.2, 1.3, u)); } }
  // the sword being made
  { const v = pl === 'forge' && t0 < T.sword; swordF.visible = v; if (v) { const k = eio(clamp(seg(t0, PP[20] + .9, T.sword - .5), 0, 1)); swordF.set(t0, Math.max(.02, k)); swordF.position.copy(N(0, 4, 12.5 + Math.sin(t0 * 2) * .4)); swordF.rotation.set(0, t0 * 2.2, PI); swordF.scale.setScalar(.95 * Math.max(.05, up(t0, PP[20] + .3, PP[20] + 1.2))); } }
  // sparks of energy
  { let on = false; for (let i = 0; i < MN; i++) { let s = 0, v = V(0, -500, 0); const h1 = (i * .618) % 1, h2 = (i * .377) % 1;
      if (pl === 'forge') { on = true; const u = (t0 * .42 + h1) % 1, r = 46 * (1 - u) ** 1.4, a = h2 * PI * 2 + u * 7; v = N(Math.sin(a) * r, 4 + Math.cos(a) * r * .8, 13 + (h1 * 34 - 12) * (1 - u) + u * 7 * h2); s = (.4 + h2) * Math.min(1, u * 5) * (t0 < T.sword ? 1 : Math.max(0, 1 - (t0 - T.sword) * 1.5)) * 1.2; if (Math.abs(Math.sin(a) * r) < 6 && v.z > SP.z + 6) s = 0; }
      if (pl === 'tower' && t0 > T.aura - .5) { on = true; const R0 = ACT.ricky.f.root.position; if (i < 45 && inn(t0, T.drain + .6, T.pop)) { const u = (t0 * 1.5 + h1) % 1; v = R0.clone().add(V(0, 5, 0)).lerp(drain.localToWorld(drain.nozzle.clone()), u); v.y += Math.sin(u * PI) * 2 + Math.sin(t0 * 9 + i) * .5; s = .9; } else { const u = (t0 * .6 + h1) % 1, a = h2 * PI * 2 + t0; v = R0.clone().add(V(Math.sin(a) * 5, u * 15 - 1, Math.cos(a) * 5)); s = (1 - u) * .8; } }
      if (pl === 'final') { on = true; const g = 1 + growU(t0) * 2.2, u = (t0 * .35 + h1) % 1, a = h2 * PI * 2 + t0 * .6; v = ACT.ricky.f.root.position.clone().add(V(Math.sin(a) * 5 * g, u * 13 * g, Math.cos(a) * 5 * g)); s = (1 - u) * .7 * Math.sqrt(g); }
      if (pl === 'rank' && t0 > T.higher) { on = true; const u = (t0 * .7 + h1) % 1, a = h2 * PI * 2 + t0 * 2; v = ACT.ricky.f.root.position.clone().add(V(Math.sin(a) * 4.4, u * 12, Math.cos(a) * 4.4)); s = (1 - u) * .7; }
      mote(i, v, s); } motes.visible = on; motes.instanceMatrix.needsUpdate = true; }
  // auras, the infinity sign, hearts
  { const r = ACT.ricky.f.root.position, k = pl === 'rank' ? up(t0, T.anti - .1, T.anti + .5) : pl === 'tower' ? up(t0, T.aura - .1, T.aura + .4) * (1 + .35 * up(t0, T.pop, T.pop + .3)) : pl === 'forge' ? up(t0, T.sword, T.sword + .4) : pl === 'final' ? .9 * (1 + growU(t0) * 2.4) : pl === 'glitch' && t0 > PP[21] ? .5 : 0; [auraR, auraR2].forEach(a => { a.set(t0, k); a.position.copy(r).add(V(0, 4 * (pl === 'final' ? 1 + growU(t0) * 2.7 : 1), 0)); });
    auraB.set(t0, 0); const v = pl === 'tower' && t0 > T.aura; inf.visible = v; if (v) { inf.set(t0); inf.position.copy(r).add(V(0, 13.5, 0)); inf.rotation.y = Math.sin(t0 * 1.5) * .35; inf.scale.setScalar(eo(clamp(seg(t0, T.aura, T.aura + .5), 0, 1)) * (1 + .05 * Math.sin(t0 * 7))); } if (pl === 'final' && t0 > T.grow) { inf.visible = true; inf.set(t0); inf.position.copy(r).add(V(0, 50, 0)); inf.rotation.y = Math.sin(t0) * .3; inf.scale.setScalar(2 * growU(t0) + .01); } }
  { const v = pl === 'tower' && inn(t0, T.heart - .2, T.aura + .3); heartB.visible = v; if (v) { const u = eo(clamp(seg(t0, T.heart - .2, T.heart + .5), 0, 1)), w = up(t0, T.aura - .5, T.aura + .2); heartB.position.copy(ACT.ricky.f.root.position).add(V(0, lerp(lerp(5, 12.5, u), 5, w), 1)); heartB.scale.setScalar(Math.max(.01, (1.35 * u * (1 + .13 * Math.sin(t0 * 9))) * (1 - w * .9))); heartB.rotation.y = Math.sin(t0 * 2) * .4; }
    hearts.forEach((m, i) => { const f = pl === 'final' && inn(t0, L.v23 + 4, PP[24]), c = pl === 'tower' && inn(t0, T.heart + .4, T.aura); m.visible = f || c; if (!m.visible) return; const u = (t0 * .45 + i * .137) % 1, a = i * 2.4; m.position.copy(N(Math.sin(a) * (f ? 22 : 9), (f ? 6 : 12) + Math.cos(a) * 5, 5 + u * 14)); m.scale.setScalar(Math.sin(u * PI)); m.rotation.y = Math.sin(t0 * 3 + i) * .5; }); }
  // the drain machine
  { const v = pl === 'tower' && inn(t0, T.drain - .6, T.pop); drain.visible = v; if (v) { const u = clamp(seg(t0, T.drain - .6, T.drain), 0, 1), l = clamp(seg(t0, T.drain + .7, T.pop - .3), 0, 1), s = Math.max(0, seg(t0, T.pop - 1.1, T.pop)); drain.position.copy(N(20, 9, (1 - u * u) * 40)); drain.set(t0, l, s * s * 1.2); drain.updateMatrixWorld(true); } }
  // fireballs
  fballs.forEach((m, i) => { m.visible = false; if (pl !== 'nether' || t0 < PP[6]) return; m.children[0].rotation.y = m.userData.shell.rotation.y = t0 * 4; const w = i % 4, r = Math.floor(i / 4), n = THROW[w], a = T.fb[r] - .12 + w * .05, h = () => { const p = ACT[n].f.root.position.clone(); p.y += 9.6; return p; }; if (t0 < T.grab) { m.visible = true; m.position.copy(N(-40 + w * 4, -13 + r * 3, 1.7 + Math.abs(Math.sin(t0 * 5 + i)) * 1.5)); return; } if (t0 < a) { const u = clamp(seg(t0, T.grab + w * .1, T.grab + .7 + w * .1), 0, 1); m.visible = r === 0 || u < .7 || t0 > T.fb[r - 1] + .35; const A0 = N(-40 + w * 4, -13 + r * 3, 2); m.position.copy(r === 0 || u >= .7 ? arc(A0, h(), r ? 1 : u, 6) : A0); return; } const u = clamp(seg(t0, a, a + .5), 0, 1); if (u < 1) { m.visible = true; const f = FT[(w + r) % 4]; m.position.copy(arc(h(), N(f[0], f[2], f[1]), u, 7)); m.scale.setScalar(1 + u * .6); } }); fballs.forEach(m => { if (t0 < T.fb[0] - .2) m.scale.setScalar(1); });
  // speed streaks
  streaks.forEach((s, i) => { let L0 = 0, a = 1, dx = 1, dz = 0; const n = s.userData.n, p = ACT[n].f.root, o = OWN.indexOf(n); if (pl === 'race') { if (o >= 0 && inn(t, T.zip, T.tele - .1)) { const z = zoomAt(o, t); if (z.f < .42) { dx = z.b[0] - z.a[0]; dz = z.b[1] - z.a[1]; L0 = Math.hypot(dx, dz) * Math.min(1, z.f / .25) * .8; a = 1 - clamp((z.f - .26) / .16, 0, 1); } } const ri = RACERS.indexOf(n); if (ri >= 0 && inn(t, T.blink, T.blink + .75)) { L0 = 60 * clamp((t - T.blink) / .25, 0, 1); a = 1 - clamp((t - T.blink - .4) / .35, 0, 1); } if (GR.includes(n) && inn(t, T.grind + .5, T.lvl)) L0 = 11 * up(t0, T.grind + .5, T.lvl); } if (pl === 'nether' && inn(t, T.charge + .2, PP[6]) && p.visible) L0 = 7; if (pl === 'battle' && n === 'snaky' && inn(t, T.dodge, T.wrap - .5)) { const D = dodgeAt(t); if (D.f < 1) { L0 = 11; dx = Math.sin(D.d); dz = Math.cos(D.d); } } if (pl === 'glitch' && i === 0 && inn(t, T.slash[0] - .3, T.slash[2] + .7)) L0 = 13; s.set(p.visible ? L0 : 0, a); s.position.copy(p.position); s.rotation.y = Math.atan2(-dz, dx); });
  // the energy barriers, the flying slashes
  barriers.forEach((b, i) => { b.visible = pl === 'glitch' && inn(t0, PP[21], PP[22]); if (b.visible) { b.position.copy(N(BARX[i], 8)); b.cut(clamp((t0 - T.slash[i]) / .8, 0, 1)); } });
  { slash.fade(0); slash2.fade(0); if (pl === 'glitch') { T.slash.forEach((x, i) => { const u = seg(t0, x - .05, x + .4); if (u > 0 && u < 1) { slash.position.copy(N(BARX[i] + 3 + u * 9, 8.5, 8)); slash.rotation.set(0, -.5, -.6); slash.scale.setScalar(.8 + u * .4); slash.fade((1 - u * u) * .55); } }); const u = clamp(seg(t0, T.swing, T.swing + .75), 0, 1); if (u > 0 && u < 1) { slash2.position.copy(N(0, lerp(16, -14, u), lerp(6, 14, u))); slash2.rotation.set(-PI / 2 + .55, 0, PI / 2); slash2.scale.setScalar(.7 + u * 3); slash2.fade(1 - u ** 3); } } }
  // beams
  Object.values(beams).forEach(b => b.visible = false); const pw = (a, b) => up(t0, a, a + .12) * (1 - up(t0, b - .15, b)), B = (k, a, b, f, g) => { const o = inn(t0, a, b) ? pw(a, b) : 0; if (o > .01) beams[k].update(f(), g(), o, t0); };
  const two = n => handOf(n, 0).lerp(handOf(n, 1), .5), MID = N(-1, 3, 12);
  if (pl === 'battle') { B('b1', T.goku, T.dodge - .3, () => two('goku'), () => chest(1)); ['ricky', 'goku', 'gon', 'opm', 'own1'].forEach((n, i) => B('b' + i, PP[13] + .9 + i * .1, PP[14] + .35, () => two(n), () => MID)); B('big', T.all, PP[14] + .35, () => MID, () => chest()); for (let i = 0; i < 5; i++) { const a = T.dodge + .12 + i * .72; B('iron', a, a + .34, hulkHand, () => { const q0 = [[-4, 13], [6, 17], [-6, 19], [8, 11], [-2, 15]][i]; return N(q0[0], q0[1], .5); }); } }
  if (pl === 'day') B('link', T.plan + 2.6, PP[4], () => N(-6.6, 4, 17), () => N(6.6, 4, 17)); if (pl === 'final') B('light', T.crown - .4, T.crown + 1.6, () => N(0, -16, 0), () => N(0, -16, 90));
  webs.forEach((w, i) => { const on = pl === 'battle' && inn(t, T.web - .1, T.dodge - .2); if (!on) { w.visible = false; return; } const u = clamp(seg(t0, T.web - .1 + i * .06, T.web + .2 + i * .06), 0, 1); const a = handOf('spider', i % 2); w.update(a, a.clone().lerp(chest([4, -4, 0, 7, -8][i], [-4, 4, 0, 3, -2][i]), u), true); w.scale.x = w.scale.z = 2.4; });
  { const v = pl === 'battle' && inn(t0, T.loop - .1, T.melt + .7); loop.visible = v; if (v) { loop.position.copy(N(HX, HZ, 14)); loop.scale.setScalar(1.75 * up(t0, T.loop - .1, T.loop + .5) * (1 - up(t0, T.melt + .3, T.melt + .7) * .8) + .01); loop.children.forEach((c, i) => { c.rotation.z = t0 * (4 + i * 2); c.rotation.y = i * .8 + t0 * (i % 2 ? 2 : -2); }); } const m = pl === 'battle' ? up(t0, T.melt + .3, T.melt + 2.4) : 0; puddle.visible = m > .01; puddle.position.copy(N(HX, HZ, .5)); puddle.scale.set(.1 + m * 11, 1, .1 + m * 8); }
  { let s = 0; if (pl === 'battle') { const a = up(t0, PP[13] + 1, T.all) * (1 - up(t0, PP[14] + .1, PP[14] + .35)); s = 3.2 * a; orb.position.copy(MID); if (inn(t0, T.goku - .5, T.goku + .1)) { s = 1.6 * up(t0, T.goku - .5, T.goku); orb.position.copy(two('goku')); } } orb.visible = s > .02; orb.scale.setScalar(Math.max(.01, s * (1 + .09 * Math.sin(t0 * 32)))); }
  const CT = [T.crown + .25, T.crown + .45, T.forever]; blasts.forEach((b, i) => b.update(t0, CT[i], pl === 'final' ? 1e4 : 0, Nc([-26, 26, 0][i], 6, 4), V([.45, -.45, 0][i], 1.05, 0)));
  { let c = '#7ae0ff', v = 0, p = Nc(0, 16, 14); if (pl === 'nether') { c = '#ff8a3a'; p = Nc(t0 > PP[6] ? -20 : 0, 14, 20); v = 170; if (T.fb.some(x => inn(t0, x + .35, x + .7))) { v = 420; p = Nc(24, 12, 2); } } if (pl === 'realm' && t0 > T.portal) { c = '#c27aff'; p = Nc(-16, 12, 2); v = 260; } if (pl === 'battle') { c = '#ffb06a'; v = 90; if (inn(t0, T.goku, T.dodge)) { c = '#6ab0ff'; v = 220; p = Nc(4, 16, 8); } if (inn(t0, T.all, PP[14] + .3)) { c = '#ff9a3a'; v = 420; p = Nc(10, 18, 8); } if (inn(t0, T.loop, T.melt + 2.4)) { c = '#ff8a3a'; v = 260; p = Nc(12, 14, 12); } } if (pl === 'rank' && t0 > T.anti - .2) { c = '#7ff0ff'; p = Nc(4, 44, -14); v = 220; } if (pl === 'tower' && t0 > T.heart) { c = t0 > T.aura ? '#ffe08a' : '#ff9ab8'; p = Nc(-2, 14, 20); v = 170; } if (pl === 'glitch') { c = '#ff8ae8'; v = 90; if (T.slash.some(x => inn(t0, x, x + .3)) || inn(t0, T.swing, T.swing + 1)) { c = '#ffe08a'; v = 380; p = Nc(t0 < PP[22] ? cutX(t0) : 0, 14, 10); } } if (pl === 'forge') { c = '#ffd87a'; v = 260 * up(t0, PP[20] + .5, T.sword); p = Nc(0, 18, 12); } if (pl === 'final') { c = '#ffe0a0'; v = 190; p = Nc(0, 20, 22); } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.opt[0] + 1.4, N(-27, -10, 14), 10, '#d8d8e8', 1.4); pf(T.opt[1] + 1.4, N(0, -10, 14), 8, '#d8d8e8', 1.1); pf(T.perfect, N(0, -5, 12), 18, '#ffae5a', 1.8); ['gon', 'goku', 'opm'].forEach((n, i) => pf(PP[5] + .75 + i * .5, N(...JOIN[n], .5), 12, '#ff9a5a', 1.1)); for (let i = 0; i < 6; i++) { const g = GRD(i); pf(hitT(i), N(g[0], g[1], 5), 14, i % 2 ? '#ffd23a' : '#ffffff', 1.3); }
  T.fb.forEach((x, r) => FT.forEach((_, w) => { const f = FT[(w + r) % 4]; pf(x + .38 + w * .05, N(f[0], f[2] + 2, f[1]), 14, w % 2 ? '#ff7a1a' : '#ffd23a', 1.9); })); for (let i = 0; i < 6; i++) pf(T.merge + .85, N(0, -24 + i * 9, .5), 12, i % 2 ? '#ffe08a' : '#d8c8a8', 1.5); pf(T.portal + .1, N(-16, -4, 9), 22, '#c98aff', 2); TEAM7.forEach((_, i) => pf(T.jump + .65 + i * .28, N(-16, -4, 9), 8, '#e0b0ff', 1.1));
  for (let i = 0; i < 3; i++) for (let n = 0; n < 12; n++) { const t = PP[9] + .3 + (n - i * .33) * .7; if (t > T.tele - .1 && t < T.grind) { const S = SLOT[(i * 3 + n * 4 + 900) % 9]; pf(t + .1, N(S[0], S[1], 3), 9, ['#9af0ff', '#ffe08a', '#ffb0e8'][i], 1); } } GR.forEach((_, i) => pf(T.lvl, N(-16 + (i % 3) * 13, [0, 9, -9][Math.floor(i / 3)], 3), 8, '#ffe08a', 1.2));
  for (let i = 0; i < 8; i++) { const a = ARMY(i); pf(T.army + .35 + i * .08, N(a[0], a[1], .5), 8, '#d8c8a8', 1); } for (const s of [-1, 1]) pf(T.hulk + .45, N(HX + s * 6, HZ + 5, 1), 18, '#d8c8a8', 2); pf(T.goku + .1, chest(1), 20, '#8ac8ff', 1.8); for (let i = 0; i < 5; i++) { const q0 = [[-4, 13], [6, 17], [-6, 19], [8, 11], [-2, 15]][i]; pf(T.dodge + .25 + i * .72, N(q0[0], q0[1], .5), 10, '#ff8a5a', 1.2); } for (let i = 0; i < 6; i++) pf(T.all + .15 + i * .5, chest(i % 3 * 2 - 2), 10, i % 2 ? '#ffd23a' : '#ff8a3a', 1.6); for (let i = 0; i < 7; i++) pf(T.melt + i * .35, N(HX - 3 + (i % 3) * 3, HZ + 4, 14 - i * 1.7), 12, i % 2 ? '#ff9a4a' : '#d8d0d0', 1.6); pf(T.flee - .3, N(34, -4, 24), 12, '#ff8a5a', 1.3);
  pf(T.anti, N(0, -19, 32), 26, '#7ff0ff', 1.8); pf(T.aura, N(0, 3, 9), 14, '#ffe08a', 1.2); pf(T.drain, N(20, 13, .5), 14, '#d8c8a8', 1.5); pf(T.pop, N(20, 10, 7), 34, '#ff9ae8', 2.4); pf(T.pop + .06, N(20, 10, 10), 26, '#ffd23a', 2.4); pf(T.pop + .1, N(16, 11, 4), 20, '#5a5a70', 2);
  for (let i = 0; i < 4; i++) { const sd = i % 2 ? -1 : 1; pf(T.wake + (i < 2 ? 0 : .5), N(sd * (i < 2 ? 23 : 42), i < 2 ? -4 : -11, 1), 20, i % 2 ? '#8a5f3c' : '#ffb0e8', 2.4); } for (let x = T.clash, i = 0; x < PP[20] - .3; x += .873, i++) pf(x + .02, N((i % 2 ? 2 : -2), -5, 20 + (i % 3) * 3), 18, i % 2 ? '#ffd23a' : '#ffffff', 2.2);
  pf(T.sword, N(0, 7, 14), 30, '#ffe08a', 2); T.slash.forEach((x, i) => { pf(x, N(BARX[i], 10, 8), 20, ['#9ad8ff', '#ff9ae0', '#ffd08a'][i], 1.8); pf(x + .1, N(BARX[i], 4, 11), 14, '#ffffff', 1.4); }); TW.forEach((w, i) => { pf(brkT(i), N(w[0], w[1] + 4, 14), 26, i % 2 ? '#8ad07a' : '#ffb0e8', 2.8); pf(brkT(i) + .1, N(w[0], w[1] + 4, 8), 18, '#ffd23a', 2.2); pf(brkT(i) + 1.05, N([-13, 13, -6.5, 6.5][i], 3, 2), 10, '#ffffff', 1); });
  pf(T.crown, N(0, 5, 11), 22, '#ffe08a', 1.6); for (let i = 0; i < 6; i++) pf(T.grow + i * .2, N(Math.sin(i) * 7, -4 + Math.cos(i) * 6, 1 + i), 14, '#ffe08a', 2);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 5, sp = 66) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 7.8)); pos = Nc(26, 56, 126).lerp(Nc(1, 14, 50), w); look = Nc(0, 10, -10).lerp(Nc(0, 7, 2), w); span = 80; focus = Nc(0, 4, 11); aper = 5; break; }
    case 'crowd': S(Nc(-10, 12, 42), Nc(4, 15, 40), Nc(-2, 5, 6), Nc(0, 5, 5), 52, Nc(0, 4, 11), 4, 76); break;
    case 'plan': { const w = up(t, T.plan - .5, T.plan + .5); pos = Nc(8, 7, 32).lerp(Nc(0, 11, 41), w); look = Nc(-1, 5, 11).lerp(Nc(0, 10.4, 6), w); fov = 50; focus = Nc(0, 5, 11); aper = 5; span = 66; break; }
    case 'choose': S(Nc(0, 9, 46), Nc(0, 11, 42), Nc(0, 9.5, -4), Nc(0, 10.5, -5), 56, Nc(0, 8, 4), 3, 84); break;
    case 'perfect': S(Nc(0, 9, 42), Nc(0, 10, 38), Nc(0, 10.5, 0), Nc(0, 11, 0), 54, Nc(0, 7, 6), 3, 84); break;
    case 'join': S(Nc(-34, 6.5, 40), Nc(-20, 7.5, 40), Nc(-30, 7.5, 6), Nc(-24, 7, 4), 52, Nc(-26, 5, 12), 4, 72); shake = sk([0, 1, 2].map(i => PP[5] + .75 + i * .5), .2, .4); break;
    case 'charge': { const x = chX(t); pos = Nc(-12 + x * .62, 12, 42); look = Nc(-14 + x * .72, 6, 2); fov = 54; focus = Nc(-20 + x * .8, 5, 6); aper = 4; span = 80; shake = .1 + sk([0, 1, 2, 3, 4, 5].map(hitT), .2, .5); break; }
    case 'farm': S(Nc(-20, 11, 36), Nc(-22, 9, 34), Nc(-31, 5, -4), Nc(-28, 7, 2), 54, Nc(-28, 6, 4), 4, 76); break;
    case 'boomF': S(Nc(-24, 15, 40), Nc(-14, 14, 42), Nc(4, 8, -6), Nc(10, 8, -6), 58, Nc(6, 8, 0), 3, 86); shake = sk(T.fb.map(x => x + .38), .35, 1); break;
    case 'merge': S(Nc(0, 36, 92), Nc(0, 26, 72), Nc(0, 2, -4), Nc(0, 3, -2), 56, Nc(0, 2, 6), 2, 160); shake = sk([T.merge + .85], .6, 1.1); break;
    case 'realm': S(Nc(18, 14, 52), Nc(-14, 13, 48), Nc(6, 6, 6), Nc(-6, 6, 6), 56, Nc(0, 5, 14), 3, 86); break;
    case 'portal': S(Nc(-12, 9, 52), Nc(-13, 10, 47), Nc(-16, 7, 4), Nc(-16, 7.5, 0), 56, Nc(-10, 6, 6), 3, 84); break;
    case 'jump': S(Nc(-12, 10, 46), Nc(-15, 10, 32), Nc(-16, 8, 0), Nc(-16, 8.5, -5), 56, Nc(-16, 8, 0), 4, 78); break;
    case 'owners': S(Nc(8, 11, 42), Nc(-6, 13, 42), Nc(0, 6, 4), Nc(0, 5, 0), 54, Nc(0, 4, 4), 3, 80); break;
    case 'grind': S(Nc(12, 13, 42), Nc(4, 11, 38), Nc(2, 5, 0), Nc(0, 6, 0), 56, Nc(0, 5, 3), 3, 80); shake = up(t, T.grind, T.lvl) * .16; break;
    case 'start': S(Nc(-26, 9, 28), Nc(-28, 8, 26), Nc(-38, 5, 0), Nc(-38, 5, 0), 50, Nc(-42, 5, 4), 5, 66); break;
    case 'blink': case 'won': { const w = eo(seg(t, T.blink + .05, T.blink + .75)); pos = Nc(-10, 16, 44).lerp(Nc(52, 11, 36), w); look = Nc(-14, 5, 0).lerp(Nc(60, 6, 0), w); if (name === 'won') pos.add(V(u * -4, 0, u * -3)); fov = 54; focus = Nc(lerp(-20, 62, w), 5, 0); aper = 4; span = 84; shake = sk([T.blink], .4, .4); break; }
    case 'ironA': S(Nc(-10, 9, 42), Nc(-4, 7, 36), Nc(-16, 6, 2), Nc(0, 9, 2), 56, Nc(-4, 7, 5), 4, 76); break;
    case 'army': S(Nc(12, 12, 40), Nc(16, 11, 42), Nc(32, 7, -2), Nc(33, 9, -2), 56, Nc(34, 6, 2), 3, 80); shake = .25; break;
    case 'hulk': S(Nc(-20, 6, 40), Nc(-22, 8, 44), Nc(10, 12, -2), Nc(10, 11, -2), 58, Nc(8, 9, 0), 3, 84); shake = sk([T.hulk + .45], .7, 1.5); break;
    case 'web': S(Nc(-28, 10, 34), Nc(-20, 12, 38), Nc(4, 11, -2), Nc(6, 11, -2), 56, Nc(4, 9, 0), 4, 78); break;
    case 'goku': S(Nc(-32, 9, 28), Nc(-24, 11, 36), Nc(-6, 8, 0), Nc(4, 11, -2), 58, Nc(-4, 9, 1), 4, 78); shake = t > T.goku ? .4 : 0; break;
    case 'dodge': S(Nc(-16, 14, 44), Nc(-8, 13, 44), Nc(4, 4.6, 4), Nc(5, 4.6, 4), 58, Nc(4, 5, 9), 4, 78); shake = sk([0, 1, 2, 3, 4].map(i => T.dodge + .2 + i * .72), .2, .5); break;
    case 'beamA': S(Nc(-34, 12, 38), Nc(-28, 11, 38), Nc(-16, 6, 2), Nc(-12, 7, 2), 56, Nc(-14, 6, 5), 4, 76); shake = t > PP[13] + .9 ? .2 : 0; break;
    case 'beamB': S(Nc(-16, 10, 44), Nc(-8, 13, 46), Nc(4, 11, -2), Nc(6, 11, -2), 58, Nc(4, 11, 0), 3, 84); shake = .55; break;
    case 'wrap': S(Nc(-4, 12, 40), Nc(4, 11, 34), Nc(12, 11, 0), Nc(15, 12, 0), 54, Nc(15, 11, 1), 4, 74); shake = t > T.loop ? .25 : 0; break;
    case 'melt': S(Nc(4, 11, 36), Nc(6, 14, 38), Nc(16, 11, 0), Nc(14, 6, 0), 54, Nc(17, 9, 2), 4, 74); shake = .3; break;
    case 'flee': S(Nc(-6, 10, 46), Nc(-14, 10, 44), Nc(20, 15, -2), Nc(-6, 9, 2), 58, L2(Nc(20, 14, -2), Nc(-10, 6, 6)), 3, 84); break;
    case 'rankA': S(Nc(16, 26, 60), Nc(6, 37, 8), Nc(0, 18, -12), Nc(0, 35.5, -24), 52, L2(Nc(0, 20, -10), Nc(0, 34, -23)), 3, 90); break;
    case 'rankB': { const w = eio(clamp(seg(t, T.anti - .5, T.anti + .5), 0, 1)), x = eio(clamp(seg(t, T.anti + 1.5, b), 0, 1)); pos = Nc(lerp(6, 3, u), 37 + w * 4, lerp(4, 0, u) + w * 6).lerp(Nc(14, 30, 58), x); look = Nc(0, 35.5 + w * 6, -24).lerp(Nc(0, 24, -14), x); fov = 52; focus = Nc(0, 34 + w * 6, -23).lerp(Nc(0, 24, -12), x); aper = 4; span = 80; shake = sk([T.anti], .5, .7); break; }
    case 'kind': S(Nc(5, 7, 32), Nc(3, 6, 29), Nc(1, 5, 11), Nc(2, 5, 11), 46, Nc(2, 5, 12), 6, 56); break;
    case 'heart': S(Nc(3, 7, 32), Nc(1, 8, 32), Nc(1, 8, 11), Nc(0, 9, 11), 50, Nc(0, 6, 12), 5, 60); break;
    case 'aura': S(Nc(-3, 6, 28), Nc(0, 8, 36), Nc(0, 7, 11), Nc(0, 10, 10), 52, Nc(0, 7, 11), 5, 62); shake = sk([T.aura], .6, .7); break;
    case 'drain': S(Nc(4, 9, 41), Nc(6, 9, 38), Nc(6, 8.6, 8), Nc(7, 8.6, 8), 54, Nc(7, 7, 11), 4, 70); shake = t > T.pop ? (t < T.pop + .6 ? 1.5 : 0) : t > T.pop - 1.1 ? .4 : sk([T.drain], .4, .9); break;
    case 'blur': S(Nc(0, 34, 78), Nc(0, 20, 56), Nc(0, 4, -8), Nc(0, 5, -4), 56, Nc(0, 4, 4), 2, 130); shake = sk([T.wake - .35], .4, 1) || .12; break;
    case 'wake': S(Nc(-4, 8, 50), Nc(4, 9, 56), Nc(0, 13, -8), Nc(0, 14, -8), 60, Nc(0, 11, -4), 2, 100); shake = inn(t, T.wake - .3, T.wake + 1.6) ? .6 : 0; break;
    case 'versus': S(Nc(26, 9, 44), Nc(-26, 9, 44), Nc(18, 15, -8), Nc(-18, 15, -8), 56, L2(Nc(20, 14, -6), Nc(-20, 14, -6)), 3, 84); break;
    case 'clash': { const h = clamp((t - T.clash) % .873, 0, 1); S(Nc(-12, 10, 48), Nc(12, 12, 44), Nc(0, 14, -8), Nc(0, 15, -8), 58, Nc(0, 13, -4), 3, 90); shake = t > T.clash && h < .3 ? 1.1 : 0; break; }
    case 'forgeA': S(Nc(-16, 10, 46), Nc(8, 8, 36), Nc(0, 13, 4), Nc(0, 14, 4), 54, Nc(0, 12, 5), 4, 74); shake = u * .2; break;
    case 'forgeB': S(Nc(5, 6, 27), Nc(-2, 7, 31), Nc(0, 11, 6), Nc(0, 11, 6), 54, Nc(0, 9, 6), 5, 62); shake = sk([T.sword], .5, .8); break;
    case 'cut': { const x = cutX(t); pos = Nc(x + 6, 12, 47); look = Nc(x + 10, 9, 0); if (t < T.slash[0] - .1) { const w = clamp(seg(t, a, T.slash[0] - .1), 0, 1); pos.lerp(Nc(-20, 10, 44), 1 - w); look.lerp(Nc(-14, 9, 0), 1 - w); } const e = up(t, T.slash[2] + .3, b); pos.lerp(Nc(30, 8, 36), e); look.lerp(Nc(36, 7, 4), e); fov = 56; focus = Nc(x + 3, 7, 8); aper = 3; span = 84; shake = sk(T.slash, .22, .7); break; }
    case 'ready': S(Nc(6, 9, 38), Nc(4, 8, 33), Nc(0, 12, -8), Nc(0, 11, -6), 58, Nc(0, 10, 2), 3, 84); shake = sk([PP[22] + .3, PP[22] + .9, PP[22] + 1.5], .2, .5); break;
    case 'swing': S(Nc(4, 14, 42), Nc(0, 18, 54), Nc(0, 11, -8), Nc(0, 11, -10), 58, Nc(0, 11, -4), 2, 100); shake = sk([T.swing, brkT(2), brkT(0)], .4, 1.4); break;
    case 'after': S(Nc(0, 8, 40), Nc(0, 7, 34), Nc(0, 7, 6), Nc(0, 6.6, 7), 52, Nc(0, 5, 9), 4, 70); break;
    case 'worlds': S(Nc(-22, 26, 78), Nc(4, 14, 50), Nc(0, 9, -8), Nc(0, 9, -2), 54, Nc(0, 7, 4), 3, 96); break;
    case 'crown': { const w = eio(clamp(seg(t, T.crown + .9, b), 0, 1)); pos = Nc(lerp(4, 0, u), 8, 31).lerp(Nc(-2, 11, 45), w); look = Nc(0, 11, 5).lerp(Nc(0, 9, 4), w); fov = 50; focus = Nc(0, 8, 5); aper = 5; span = 66; shake = sk([T.crown], .5, .5); break; }
    case 'grow': { const w = growU(t); pos = Nc(-2, 11, 45).lerp(Nc(5, 14, 74), w); look = Nc(0, 9, 4).lerp(Nc(0, 20, -6), w); fov = 54; focus = Nc(0, 12, 0); aper = 3; span = 96; shake = inn(t, T.grow, T.grow + 1.5) ? .6 : 0; break; }
    case 'guard': S(Nc(20, 10, 66), Nc(12, 13, 76), Nc(0, 20, -8), Nc(0, 21, -8), 56, Nc(0, 18, -4), 2, 110); break;
    case 'forever': S(Nc(12, 13, 76), Nc(0, 24, 96), Nc(0, 21, -8), Nc(0, 20, -8), 56, Nc(0, 16, -2), 2, 120); break;
    case 'endcard': pos = Nc(0, 24, 96).lerp(Nc(-6, 34, 120), eio(u)); look = Nc(0, 20, -8).lerp(Nc(0, 24, -10), eio(u)); fov = 56; focus = Nc(0, 14, 0); aper = 2; span = 130; break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 26', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const headOf = (n, dy = 9.4) => ACT[n].f.root.position.clone().add(V(0, dy, 0));
const heart = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.6, y - r * .2, x - r * .8, y - r * 1.3, x, y - r * .4); g.bezierCurveTo(x + r * .8, y - r * 1.3, x + r * 1.6, y - r * .2, x, y + r); g.fill(); };
// a bright swirl wipe when we go through the portal
function wipe(t, c) { const u = seg(t, c - .35, c + .45); if (u <= 0 || u >= 1) return; const a = Math.sin(u * PI); g.save(); g.globalAlpha = Math.min(1, a * 1.5); const gr = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 1150); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, '#e0b0ff'); gr.addColorStop(1, '#6b2ad0'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.translate(W / 2, H / 2); g.rotate(t * 5); g.lineCap = 'round'; for (let k = 0; k < 6; k++) { g.strokeStyle = ['rgba(255,255,255,.7)', 'rgba(255,79,216,.6)', 'rgba(95,224,255,.6)'][k % 3]; g.lineWidth = 34; g.beginPath(); for (let q0 = .2; q0 < 5; q0 += .1) g.lineTo(Math.cos(q0 + k * 1.05) * q0 * 250, Math.sin(q0 + k * 1.05) * q0 * 250); g.stroke(); } g.restore(); }
// the training bar: from level 1 up to the top
function levelBar(t) {
  const a = T.grind + .1, b = PP[10] - .05; if (t < a || t > b) return; const u = clamp(seg(t, a + .2, T.lvl), 0, 1), n = Math.round(1 + 998 * u ** 2.4), top = u >= 1; g.fillStyle = 'rgba(16,14,34,.82)'; g.beginPath(); g.roundRect(510, 80, 900, 170, 30); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = top ? '#ffd23a' : '#ffffff'; g.font = '700 70px Fredoka'; g.fillText(top ? 'MAX LEVEL!' : 'LEVEL ' + n, 960, 134); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.roundRect(560, 192, 800, 34, 17); g.fill(); g.fillStyle = top ? '#ffd23a' : '#7ff0ff'; g.beginPath(); g.roundRect(560, 192, Math.max(34, 800 * u), 34, 17); g.fill();
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  T.fb.forEach(x => flash(x + .38, .3, '255,190,100', .55)); flash(T.merge + .85, .5, '255,240,190', .8); flash(T.portal, .4, '220,150,255', .7); flash(T.lvl, .5, '255,235,150', .75); flash(T.blink, .35, '180,240,255', .6); flash(T.goku, .3, '170,210,255', .6); flash(T.all, .5, '255,200,120', .8); flash(T.anti, .5, '180,245,255', .85); flash(T.aura, .5, '255,235,150', .8); flash(T.pop, .5, '255,230,255', .9); flash(T.wake - .35, .5, '255,200,255', .8); flash(T.sword, .6, '255,245,200', .95); T.slash.forEach(x => flash(x, .2, '255,255,255', .6)); flash(T.swing, .3, '255,245,200', .8); flash(T.win + .3, .6, '255,255,255', .85); flash(T.crown, .5, '255,240,180', .75); flash(T.grow, .5, '255,240,180', .7); [5, 7, 11, 15, 16, 18, 20, 21, 23].forEach(i => flash(PP[i], .35, i === 20 || i === 23 ? '10,12,30' : '255,255,255', .75));
  nameTag(t, PP[3] + .5, T.plan - .2, 'Ricky', headOf('ricky', 12.6), '#1d6fd6'); [['steve', 'Steve', '#1f8f8a', 9.4], ['snaky', 'Snaky', '#2f9e44', 6.8], ['moo', 'Mr. Moo Moo', '#55595c', 8.4]].forEach(([n, l, c, d], i) => nameTag(t, PP[3] + 1.2 + i * .5, T.plan - .2, l, headOf(n, d), c)); [['gon', 'Gon', '#2f7a3a', 10.8], ['goku', 'Goku', '#e4631b', 10.6], ['opm', 'One Punch Man', '#d99a10', 9.4]].forEach(([n, l, c, d], i) => nameTag(t, PP[5] + .8 + i * .5, T.charge - .05, l, headOf(n, d), c));
  nameTag(t, T.iron + .7, T.army, 'Iron Man', headOf('iron', 9.8), '#b3121b'); nameTag(t, PP[12] + .1, T.web + .7, 'Spider-Man', headOf('spider', 9.6), '#c91a09'); nameTag(t, T.goku - .45, T.goku + .8, 'Goku', headOf('goku', 10.6), '#e4631b');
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
  levelBar(t);
  stamp(t, T.full, PP[3] - .05, 'SERVER FULL!', '#c91a09', 860, 120); stamp(t, T.opt[0] + .75, T.opt[1] - .2, 'TOO STRONG!', '#d99a10', 800, 115); stamp(t, T.opt[1] + .75, T.opt[2] - .2, 'TOO SMALL!', '#6a7280', 760, 115); stamp(t, T.perfect, PP[5] - .05, 'PERFECT!', '#e4631b', 720, 125);
  [0, 3, 1, 4].forEach((g0, i) => burst(t, hitT(g0) + .05, 560 + (i % 2) * 760, 280 + (i > 1 ? 120 : 0), ['POW!', 'BAM!', 'WHAM!', 'BONK!'][i], ['#ffd23a', '#ff8a5a', '#7ff0ff', '#ff9ae8'][i], .7)); T.fb.forEach((x, i) => burst(t, x + .36, [1180, 1500, 1300][i], [300, 380, 260][i], 'BOOM!', ['#ffae2a', '#ff7a4a', '#ffd23a'][i], .75)); stamp(t, T.merge + 1.0, PP[8] - .1, 'ONE GIANT REALM!', '#2f9e44', 1020, 115);
  burst(t, T.zip + .2, 440, 320, 'ZOOM!', '#7ff0ff', .8); burst(t, T.tele + .1, 1480, 320, 'POOF!', '#ff9ae8', .8); burst(t, T.blink, 960, 300, 'BLINK!', '#7ff0ff', 1); stamp(t, T.blink + 1.1, PP[11] - .05, 'WE WIN!', '#2fbf4a', 720, 125);
  stamp(t, T.hulk + .9, PP[12] - .05, 'THE HULKBUSTER!', '#b3121b', 1000, 115); burst(t, T.web, 1240, 270, 'THWIP!', '#ffffff', 1); burst(t, T.goku + .15, 1260, 280, 'KA-BLAM!', '#8ac8ff', 1.2); [0, 2, 4].forEach((k, i) => burst(t, T.dodge + .3 + k * .72, [460, 1440, 520][i], [330, 420, 300][i], ['MISS!', 'ZIP!', 'MISSED!'][i], ['#7dff7a', '#ffd23a', '#7ff0ff'][i], .8)); burst(t, T.all + .1, 420, 290, 'SUPER BEAM!', '#ffae2a', 1.5); burst(t, T.loop, 520, 300, 'ENERGY LOOP!', '#7ff0ff', 1.5); stamp(t, T.melt + 1.3, T.flee - .4, 'MELTDOWN!', '#e4631b', 820, 125); stamp(t, T.flee + 1.0, PP[15] - .05, 'VICTORY!', '#2fbf4a', 760, 125);
  stamp(t, T.anti + .1, PP[16] - .05, 'THE ANTI-CDO!', '#1b1b3a', 960, 125); stamp(t, T.aura + .15, T.drain - .1, 'INFINITE AURA!', '#d99a10', 960, 120); burst(t, T.pop, 1300, 330, 'POP!', '#ff9ae8', 1); stamp(t, T.pop + .5, PP[18] - .05, 'STILL INFINITE!', '#d99a10', 980, 115);
  { const m = PP[19] + (T.clash - .2 - PP[19]) / 2; stamp(t, PP[19] + .1, m, 'ROBLOX TITANS', '#c02a8a', 940, 115); stamp(t, m + .05, T.clash - .2, 'BLOCK WORLD LEGENDS', '#2f7a3a', 1330, 115); } [0, 1, 2, 3, 4, 5].forEach(i => { const x = T.clash + i * .873; if (x < PP[20] - .4) burst(t, x, [500, 1420, 760, 1200, 480, 1440][i], [280, 300, 250, 260, 380, 360][i], ['CLASH!', 'SMASH!', 'BAM!', 'CRASH!', 'POW!', 'WHAM!'][i], ['#ffd23a', '#ff9ae8', '#7dff7a', '#7ff0ff', '#ff8a5a', '#ffd23a'][i], .75); });
  stamp(t, T.sword + .5, PP[21] - .05, 'THE AURA SWORD!', '#d99a10', 1040, 120); T.slash.forEach((x, i) => burst(t, x, [620, 960, 1300][i], 250, 'SLASH!', ['#7ff0ff', '#ff9ae8', '#ffd23a'][i], .62)); burst(t, T.swing + .5, 960, 280, 'KA-BOOOM!', '#ffae2a', 1.2); stamp(t, T.swing + 2.2, PP[23] - .05, 'TITANS DEFEATED!', '#2fbf4a', 1060, 115);
  stamp(t, T.crown + .5, PP[25] - .05, 'THE UNMATCHED CHAMPION!', '#6b3fa0', 1600, 115); stamp(t, T.grow + 1.2, PP[26] - .05, 'THE UNMATCHED TITAN!', '#c91a09', 1360, 115); stamp(t, T.forever + .4, T.end - .3, 'FOREVER UNDEFEATED!', '#d99a10', 1360, 115);
  wipe(t, PP[9]); wipe(t, PP[11]); wipe(t, PP[15]);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 27!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6) => { for (let x = a; x < b; x += .26) A('step', x, { v }); };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('cheer', 1, { d: 3, v: .3 }); A('cheer', PP[2], { d: 4, v: .4 }); for (let i = 0; i < 6; i++) A('boing', PP[2] + 1 + i * .5, { v: .35 }); A('stamp', T.full); A('alarm', T.full + .1, { d: .8, v: .6 }); [0, 1, 2].forEach(i => A('pop', PP[3] + 1.2 + i * .5, { v: .5 })); A('shimmer', T.plan - .1, { v: .6 }); A('whoosh', T.plan + 1.6, { v: .5 }); A('clunk', T.plan + 2.7); A('ding', T.plan + 2.9);
  T.opt.forEach((x, i) => { A('whoosh', x - .15, { v: .5 }); A('ding', x, { v: .6 }); if (i < 2) { A('stamp', x + .75, { v: .7 }); A('fall', x + 1.35, { v: .4 }); } }); A('horn', T.perfect); A('stamp', T.perfect); A('cheer', T.perfect + .1, { d: 1.5, v: .7 });
  A('rumble', PP[5], { d: 3.5, v: .5 }); [0, 1, 2].forEach(i => { A('whoosh', PP[5] + .3 + i * .5, { v: .6 }); A('thud', PP[5] + .75 + i * .5); }); A('horn', T.charge); W0(T.charge, PP[6], .9); A('march', T.charge, { d: PP[6] - T.charge, v: .6 }); for (let i = 0; i < 6; i++) { A('thwack', hitT(i)); A('bonk', hitT(i) + .1, { v: .6 }); A('whoosh', hitT(i) + .1, { v: .4 }); } A('crackle', PP[6], { d: 3.4 }); A('jet', T.grab, { d: .7, v: .6 }); A('magic', T.grab + .1, { v: .6 }); T.fb.forEach(x => { A('whoosh', x - .1); A('boom', x + .38); A('crash', x + .42, { v: .7 }); }); A('cheer', T.fb[2] + .7, { d: 1.6, v: .8 });
  A('rumble', PP[7] + .3, { d: T.merge + .9 - PP[7] }); A('groan', PP[7] + .8, { v: .5 }); A('boom', T.merge + .85); A('clang', T.merge + .85); A('stamp', T.merge + 1); A('shimmer', T.merge + 1); A('cheer', T.merge + 1.1, { d: 2.2, v: .8 }); A('zap', T.portal - .1, { d: .6, v: .35 }); A('magic', T.portal, { v: .5 }); A('wind', T.portal, { d: 3.6, v: .2 }); TEAM7.forEach((_, i) => { A('boing', T.jump - .1 + i * .28, { v: .5 }); A('suck', T.jump + .4 + i * .28, { d: .4, v: .5 }); });
  A('cheer', PP[9] + .2, { d: 2, v: .3 }); for (let x = T.zip; x < T.tele - .1; x += .23) A('whoosh', x, { v: .45 }); for (let x = T.tele - .1; x < T.grind; x += .23) A('pop', x, { v: .5 }); A('magic', T.tele, { v: .5 }); for (let x = T.grind; x < T.lvl; x += lerp(.26, .13, clamp(seg(x, T.grind, T.lvl), 0, 1))) A('step', x, { v: .9 }); A('power', T.grind + .2, { d: T.lvl - T.grind, v: .8 }); for (let i = 0; i < 8; i++) A('ding', T.grind + .6 + i * .45, { v: .3 + i * .05 }); A('stamp', T.lvl); A('shimmer', T.lvl); A('cheer', T.lvl + .1, { d: 1.4, v: .8 });
  [0, 1, 2].forEach(i => A('tick', PP[10] + .5 + i * .6)); A('jet', T.blink, { d: .7 }); A('whoosh', T.blink); A('boom', T.blink + .05, { v: .4 }); A('stamp', T.blink + 1.1, { v: .8 }); A('horn', T.blink + .8, { v: .7 }); A('cheer', T.blink + .7, { d: 2.4, v: .9 });
  A('sting', T.iron - .5, { v: .8 }); A('jet', T.iron - .3, { d: 1.1 }); for (let i = 0; i < 8; i++) A('thud', T.army + .35 + i * .08, { v: .6 }); A('march', T.army + .6, { d: 1.2 }); A('fall', T.hulk - .7, { v: .6 }); A('boom', T.hulk + .45); A('crash', T.hulk + .45); A('rumble', T.hulk + .4, { d: 1.8 }); A('beast', T.hulk + 1.1); A('stamp', T.hulk + .95);
  [0, .1, .2].forEach(x => A('zip', T.web - .1 + x, { d: .3 })); A('strain', T.web + .4, { d: 1.4, v: .5 }); A('power', T.goku - .6, { d: .7 }); A('beam', T.goku, { d: T.dodge - .3 - T.goku }); A('boom', T.goku + .1); A('rumble', T.goku, { d: 2 }); for (let i = 0; i < 5; i++) { const x = T.dodge + .12 + i * .72; A('zap', x, { d: .3, v: .7 }); A('boom', x + .15, { v: .5 }); A('whoosh', x - .02, { v: .6 }); A('boing', x + .05, { v: .35 }); }
  A('power', PP[13] + .2, { d: T.all - PP[13] }); for (let i = 0; i < 5; i++) A('zap', PP[13] + .9 + i * .1, { d: .5, v: .5 }); A('beam', PP[13] + 1, { d: PP[14] + .3 - PP[13] - 1 }); A('boom', T.all); A('rumble', T.all, { d: 3.6 }); A('crackle', T.all, { d: 3.4 }); A('jet', T.all, { d: 3, v: .6 }); A('whoosh', T.wrap - .4); A('clunk', T.wrap + .2); A('strain', T.wrap + .3, { d: 1.2, v: .5 }); A('zap', T.loop, { d: 1.4, v: .8 }); A('propeller', T.loop, { d: T.melt + .6 - T.loop, v: .6 }); A('power', T.loop, { d: T.melt - T.loop + .4 }); for (let i = 0; i < 7; i++) A('splat', T.melt + .2 + i * .32, { v: .6 }); A('bubble', T.melt, { d: 3 }); A('groan', T.melt + .4); A('groan', T.melt + 1.6, { v: .7 }); A('alarm', T.melt, { d: 1.4, v: .6 }); A('stamp', T.melt + 1.3); W0(T.melt + .8, T.flee + .6, .8); A('bonk', T.flee - .3); A('fall', T.flee, { v: .7 }); A('dizzy', T.flee, { d: 1.2, v: .5 }); A('stamp', T.flee + 1); A('cheer', T.flee + .8, { d: 2.8, v: .95 });
  A('whoosh', PP[15] + .8, { v: .5 }); A('power', T.higher, { d: T.anti - T.higher, v: .35 }); A('rumble', T.anti + .1, { d: 1.2, v: .5 }); A('magic', T.anti - .1, { v: .6 }); A('horn', T.anti); A('stamp', T.anti + .1); A('shimmer', T.anti + .2); A('cheer', T.anti + .5, { d: 2.2, v: .8 }); A('ding', T.heart, { v: .8 }); A('shimmer', T.heart, { v: .8 }); for (let x = T.heart + .4; x < T.aura - .3; x += .8) A('thump', x, { v: .5 }); A('power', PP[17] + .3, { d: T.aura - PP[17] + .4, v: .4 }); A('magic', T.aura, { v: .6 }); A('boom', T.aura, { v: .5 }); A('shimmer', T.aura + .2); A('stamp', T.aura + .15);
  A('fall', T.drain - .8, { v: .4 }); A('clang', T.drain, { v: .8 }); A('thud', T.drain); A('vacuum', T.drain + .5, { d: T.pop - T.drain - .5 }); A('rattle', T.pop - 1.2); A('rattle', T.pop - .6); A('alarm', T.pop - 1.1, { d: 1.1, v: .6 }); A('boom', T.pop); A('pop', T.pop); A('glass', T.pop); for (let k = 0; k < 7; k++) A('clack', T.pop + .4 + k * .12, { v: .6 }); A('stamp', T.pop + .5); A('cheer', T.pop + .5, { d: 1.6, v: .7 });
  A('wind', PP[18], { d: 4, v: .7 }); A('rumble', PP[18] + .3, { d: 6 }); for (let k = 0; k < 6; k++) A('buzz', PP[18] + .5 + k * .5, { v: .5 }); A('boom', T.wake - .35); A('beast', T.wake + .4); A('beast', T.wake + 1.1, { v: .8 }); A('stomp', T.wake + .8, { d: 1.6 }); A('stamp', PP[19] + .1, { v: .6 }); A('stamp', PP[19] + (T.clash - .2 - PP[19]) / 2 + .05, { v: .6 }); A('stomp', T.clash - .6, { d: .7 }); for (let x = T.clash, i = 0; x < PP[20] - .3; x += .873, i++) { A('boom', x); A(i % 2 ? 'crash' : 'clang', x, { v: .8 }); } A('rumble', T.clash, { d: 5 });
  A('shimmer', PP[20] + .3, { v: .6 }); A('power', PP[20] + .5, { d: T.sword - PP[20] - .5 }); A('wind', PP[20], { d: 5, v: .4 }); for (let k = 0; k < 6; k++) A('magic', PP[20] + .6 + k * .7, { v: .3 }); A('shing', T.sword); A('boom', T.sword, { v: .7 }); A('horn', T.sword + .1); A('stamp', T.sword + .5); A('shimmer', T.sword + .2); W0(T.slash[0] - .3, T.slash[2] + .7, .9); T.slash.forEach(x => { A('shing', x - .1); A('whoosh', x - .12); A('glass', x + .03); A('boom', x + .04, { v: .5 }); }); A('cheer', T.slash[2] + .6, { d: 1.2, v: .4 });
  [.3, .9, 1.5].forEach(x => A('stomp', PP[22] + x, { d: .33 })); A('beast', PP[22] + .5, { v: .7 }); A('power', PP[22] + .8, { d: T.swing - PP[22] - .7 }); A('shing', T.swing - .1); A('whoosh', T.swing); A('jet', T.swing, { d: .7 }); [2, 0].forEach(i => { A('boom', brkT(i)); A('cracks', brkT(i), { d: 1 }); A('glass', brkT(i), { v: .7 }); }); A('rumble', T.swing + .4, { d: 2 }); for (let k = 0; k < 9; k++) A('clack', T.swing + 1.1 + k * .12, { v: .7 }); [0, 1, 2, 3].forEach(i => A('pop', brkT(i) + 1.05, { v: .6 })); A('dizzy', T.swing + 2, { d: 1.4, v: .5 }); A('stamp', T.swing + 2.2); A('cheer', T.swing + 1.9, { d: 2.4, v: .95 });
  A('shimmer', PP[23] + .4, { v: .7 }); [2, 4, 6].forEach(x => A('whoosh', PP[23] + x, { v: .3 })); A('shimmer', L.v23 + 5, { v: .5 }); A('magic', PP[24] + .4, { v: .7 }); A('clang', T.crown, { v: .5 }); A('horn', T.crown); A('horn', T.crown + .5); A('stamp', T.crown + .5); A('firework', T.crown + .3); A('firework', T.crown + .9); A('cheer', T.crown + .3, { d: 4, v: 1 }); A('power', T.grow - .2, { d: 1.8 }); A('rumble', T.grow, { d: 2 }); A('boom', T.grow + 1.4); A('stamp', T.grow + 1.2); A('cheer', T.grow + 1.4, { d: 2.4, v: .9 });
  A('shimmer', PP[26] + .3, { v: .6 }); A('stamp', T.forever + .4); A('firework', T.forever); A('horn', T.forever + .3); A('cheer', T.forever + .3, { d: 5, v: .9 }); [1.4, 2.8, 4.2, 6].forEach(x => A('firework', T.forever + x, { v: .4 })); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
