// The Snaky Mech — season 32 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { glow, makeFig, CAST } from './figs.js';
import { makeStars } from './figs2.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeMayor, makeBatman } from './figs14m.js';
import { makeSnake, makeMoo } from './figs9.js';
import { makeGon, makeGoku } from './figs10.js';
import { makeOPM, makeHulk, makeBigBeam } from './figs11.js';
import { makeStreak } from './figs12.js';
import { makeAuraFx } from './figs18.js';
import { makePlush, CHILL } from './figs19.js';
import { makeSky } from './figs21.js';
import { makeShieldSoldier, makeCake, makeCannon, makeConfettiBlast } from './figs22.js';
import { makeHulkFig } from './figs25.js';
import { makeChampCrown } from './figs26.js';
import { makeCore, addSuitParts, makeComet, makeDisco } from './figs27.js';
import { makeYard, makeRickyTower, openSuit, makeMeadow } from './figs28.js';
import { label } from './figs29.js';
import { drawFlag, makeTeamer, makeSuck, makeOrbs } from './figs30.js';
import { makeDad, addTech, addHeavy, makeHero, dressHeroes } from './figs31.js';
import { SEG, SPC, makeSnakyMech, makeBackpack, addBoost, makeDynamite, makeRobotHorse, makeSpiderSnake, makeWorkshop, makeCracks, makeWreck, makeHorseBits, makeCockpit, makeRace } from './figs32.js';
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
const SETS = window.SETS32 = {}; for (const k of ['yard', 'meadow', 'cockpit', 'wreck']) { SETS[k] = new THREE.Group(); scene.add(SETS[k]); }
const put = (k, m, x, z, y = 0) => { const o = m.root || m; o.position.copy(N(x, z, y)); SETS[k].add(o); return m; };
const blue = makeSky(420, [[0, '#2f86e0'], [.45, '#8fd0ff'], [.55, '#e8f6ff'], [1, '#6a9ad0']], 26), night = makeSky(420, [[0, '#1a1440'], [.4, '#5a3a9a'], [.52, '#e07ab0'], [1, '#2a1a4a']], 22), smoke = makeSky(420, [[0, '#4a3a4a'], [.42, '#c8785a'], [.52, '#ffb87a'], [1, '#5a4038']], 24), dark = makeSky(420, [[0, '#0c1a14'], [1, '#0a0e1c']]);
[blue, night, smoke, dark].forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const yard = put('yard', makeYard(), 0, 0), tower = put('yard', makeRickyTower(), -27, -6), shop = put('yard', makeWorkshop(), 0, 0), cracks = put('yard', makeCracks(52), 6, 8, .1), track = put('yard', makeRace(), 0, 0), disco = put('yard', makeDisco(), 0, 4), meadow = put('meadow', makeMeadow(), 0, 0), cock = put('cockpit', makeCockpit(), 0, 0), wreck = put('wreck', makeWreck(), 0, 0), hbits = put('wreck', makeHorseBits(), -17, 13, .4); tower.set(1);
const cans = [-1, 1].map(s => { const c = put('yard', makeCannon(), s * 33, 9); c.scale.setScalar(1.35); c.tilt.rotation.z = -s * -.85; return c; }), cakes = [-1, 1].map(s => { const c = put('yard', makeCake(), s * 31, 10); c.scale.setScalar(.8); return c; });
{ const l = label(60, 7.4, 'THE MAYOR SERVER', '#c98a10', '#ffffff'); l.position.set(-20, 20, -43.1); yard.add(l); }
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const crownC = makeChampCrown(), pack = makeBackpack();
{ const f = makeFig(CAST.ricky); crownC.position.y = 2; f.head.add(crownC); pack.position.set(0, 3.7, -1.35); pack.scale.setScalar(.8); f.body.add(pack); reg('ricky', f); }
const boost = addBoost(ACT.ricky.f);
reg('dad', makeDad()); const tech = addTech(ACT.dad.f), heavyD = addHeavy(ACT.dad.f, ['#b3121b', '#d9a31a', '#b3121b', '#d9a31a', '#b3121b', '#d9a31a']); tech.set(1, 0);
reg('steve', makeFig(CAST.steve)); reg('spider', makeFig(CAST.spider)); reg('goku', makeGoku()); reg('gon', makeGon()); reg('opm', makeOPM()); reg('toast', makeDragon(), 'plush'); reg('moo', makeMoo(.24), 'moo'); reg('snaky', makeSnake(), 'snake');
reg('mayor', makeMayor()); reg('chill', makePlush(CHILL), 'plush');
reg('iron', makeIron()); reg('cap', makeShieldSoldier()); reg('green', makeHulkFig()); ['av0', 'av1', 'av2'].forEach(k => reg(k, makeHero(k))); reg('bat', makeBatman()); ['dc0', 'dc1', 'dc2', 'dc3'].forEach(k => reg(k, makeHero(k)));
const HERO = { iron: [13, 6], cap: [20, 3], green: [30, -5], av0: [27, 5], av1: [34, 3], av2: [21, -8], bat: [41, 5], dc0: [47, 1], dc1: [53, 5], dc2: [40, -8], dc3: [50, -7] };
const CO = ['us', 'fr', 'cn', 'jp', 'br', 'de', 'in', 'gb']; CO.forEach((c, i) => reg('t_' + c, makeTeamer(c, i), 'fig'));
const TM = Object.fromEntries(CO.map((c, i) => ['t_' + c, [15 + i * 5.6, 20 + (i % 2) * 4]]));
reg('horse', makeRobotHorse(), 'quad'); const sps = add(makeSpiderSnake());
reg('hulk', makeHulk(), 'hulk'); const suit = openSuit(ACT.hulk.f), dress = dressHeroes(ACT.hulk.f, suit), crk = addSuitParts(ACT.hulk.f);
const mech = add(makeSnakyMech());
// effects
const comet = add(makeComet('#c86aff', 2.4)), core = add(makeCore('#b04aff', '#ff6af0', 1)), coreD = add(makeCore('#2ad4f0', '#7ff0ff', 1)), coreH = add(makeCore('#ff9a1a', '#ffd23a', 1.9)), dyns = [...Array(8)].map(() => { const d = makeDynamite(); scene.add(d); return d; });
const sun = new THREE.Group(); { [['#ffffff', 1, 1], ['#fff0a0', .5, 1.35], ['#ffb84a', .3, 1.8], ['#ff8a5a', .16, 2.4]].forEach(([c, o, r], i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 24), new THREE.MeshBasicMaterial({ color: c, transparent: i > 0, opacity: o, depthWrite: !i, blending: i ? THREE.AdditiveBlending : THREE.NormalBlending })); sun.add(m); }); scene.add(sun); }
const stars = add(makeStars()), dizzyS = [0, 1, 2, 3].map(() => add(makeStars())), streak = makeStreak('#7dff9a'); scene.add(streak);
const auraR = makeAuraFx('#d06aff', 4.6), auraR2 = makeAuraFx('#ffd23a', 3.4), auraD = makeAuraFx('#4af0ff', 4.6); scene.add(auraR, auraR2, auraD); [auraR, auraR2, auraD].forEach(a => { a.children[0].material.opacity = .06; });
const BM = [['#c04aff', 1.1], ['#4ae8ff', 1.1], ['#ff5a4a', .6], ['#5ab8ff', .5], ['#ffd23a', .5], ['#7dff7a', .5], ['#ff8a3a', .8], ['#c04aff', 3.2], ['#7dff7a', .3]].map(([c, r]) => { const b = makeBigBeam(c, r); scene.add(b); return b; });
const sucks = [0, 1].map(() => add(makeSuck())), TC = { us: ['#3a7aff', '#ffffff', '#ff4a5a'], fr: ['#3a6aff', '#ffffff', '#ff4a4a'], cn: ['#ff3a2a', '#ffde3a'], jp: ['#ffffff', '#ff3a4a'], br: ['#ffe03a', '#3ac85a'], de: ['#ffce3a', '#ff4a3a'], in: ['#ff9a3a', '#ffffff', '#3ac85a'], gb: ['#4a6aff', '#ffffff', '#ff4a5a'] }, orbs = CO.map(c => { const o = makeOrbs(TC[c], 22); scene.add(o); return o; });
const MN = 110, motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.42, 1), glow('#a8ffb8', 2.4), MN), MO = new THREE.Object3D(); motes.frustumCulled = false; scene.add(motes);
const mote = (i, v, s) => { MO.position.copy(v); MO.scale.setScalar(Math.max(.0001, s)); MO.updateMatrix(); motes.setMatrixAt(i, MO.matrix); };
const FN = 40, foam = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshStandardMaterial({ roughness: .5 }), FN); foam.frustumCulled = false; foam.castShadow = true; for (let i = 0; i < FN; i++) foam.setColorAt(i, new THREE.Color(['#e4231b', '#ffd23a', '#1d6fd6', '#2fbf4a', '#ff4f8b'][i % 5])); scene.add(foam);
const code = [...Array(16)].map((_, i) => { const m = label(1.7, 1.7, i % 2 ? '1' : '0', '#3a0a0a', '#ff5a4a'); m.material.side = THREE.DoubleSide; scene.add(m); return m; });
const RC8 = ['#ff4f6a', '#ff9a2a', '#ffd83a', '#3fd05a', '#2a9aff', '#a85aff', '#ff6ad0'];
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
const PP = [...Array(40)].map((_, i) => i && i < 34 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const scared = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.x += Math.sin(t * 38 + k) * .07; p.look = Math.sin(t * 7 + k) * .35; return p; };
const run = (p, t, k) => walkA(p, t * 1.7, k, .95), wave = (p, t, k) => { p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .35]; return p; }, champ = p => { p.armR = [-2.85, .2]; p.armL = [-.5, .95]; return p; };
const clap = (p, t, k) => { p.armL = p.armR = [-1.25 + Math.sin(t * 13 + k) * .12, -.5 + Math.abs(Math.sin(t * 13 + k)) * .3]; return p; }, crossed = p => { p.armL = p.armR = [-1.15, -.75]; return p; }, huh = p => { p.armL = p.armR = [-1.9, 1]; return p; };
const work = (p, t, k) => { const s = Math.abs(Math.sin(t * 7 + k)); p.armR = [-1.1 - 1.5 * s, -.1]; p.armL = [-1.1, -.3]; p.lean = .1; p.nod = .15; return p; };
const discoP = (p, t, k) => { const b = t * 7.8 + (k % 3), s = Math.sin(b); p.y = (p.y || 0) + Math.abs(Math.sin(b)) * .9; p.roll = (p.roll || 0) + s * .12; p.ry += Math.sin(b / 2) * .5; p.armL = [s > 0 ? -2.8 : -.6, .5]; p.armR = [s > 0 ? -.6 : -2.8, .5]; p.legs = [s * .3, -s * .3]; return p; };
const HX = 24, HZ = -10, HS = 2.2, FALLT = T.fall;
const flipA = (p, th) => { p.lean = th; p.y = (p.y || 0) + 4 - 4 * Math.cos(th); p.x -= Math.sin(p.ry) * 4 * Math.sin(th); p.z -= Math.cos(p.ry) * 4 * Math.sin(th); return p; };
const face = (p, k = 1, x = HX, z = HZ) => { p.ry = lerp(0, faceTo(p.x, p.z, x, z), k); return p; }, shoot = p => { p.armR = [-1.75, 0]; p.armL = [-.5, .85]; p.lean = .1; return p; };
const GANG = { ricky: [-8, 17], dad: [0, 18], steve: [-17, 15], spider: [-24, 12], goku: [-14, 8], gon: [-5, 9], opm: [-22, 4], toast: [-31, 10], moo: [-36, 16], snaky: [-29, 19] };
const SHOP = { steve: [-40, 12.6], goku: [-31, 13], gon: [36, 9], opm: [43, 9], toast: [24, 5], moo: [17, 11], snaky: [-20, 12], spider: [13, -5], mayor: [-48, 14], chill: [50, 12] };
const DZ = { iron: [20, 15], cap: [28, 10], green: [36, 5], av0: [34, 13], av1: [40, 11], av2: [29, 3], bat: [46, 13], dc0: [52, 10], dc1: [58, 13], dc2: [44, 4], dc3: [53, 3] };
const PARTY = { ricky: [-4, 17], dad: [4.5, 17], steve: [-13, 15], moo: [13, 17], spider: [-20, 12], toast: [21, 14], goku: [-10, 8], gon: [10, 8], opm: [-17, 3], snaky: [-23, 21], iron: [0, 6], mayor: [17, 6], chill: [-24, 6], cap: [24, 7], bat: [-32, 3], green: [36, 0], av0: [42, 8], av1: [30, 19], av2: [-40, 6], dc0: [-39, 14], dc1: [47, 15], dc2: [38, 14], dc3: [-47, 11], ...Object.fromEntries(CO.map((c, i) => ['t_' + c, [i < 4 ? -46 + i * 7 : 16 + (i - 4) * 8, -7 - (i % 2) * 3]])) };
const LANE = k => 3.6 + k * 6.3, RACE = { horse: [1, 1.02], snaky: [2, 1.06], steve: [3, .8], sps: [0, .95] }, rx = (n, t) => -46 + 88 * RACE[n][1] * clamp(seg(t, T.race - 1.1, T.battle + .05), 0, 1) ** 1.25;
const RIDE = [[T.jump + .35, T.out], [PP[18], PP[20] + 4], [T.err[0], T.err[0]], [PP[22], PP[23] - .05], [PP[32], T.battle - .15]], riding = t => RIDE.some(([a, b]) => t >= a && t < b), hidden = t => inn(t, T.jump + .35, PP[23]);

// ---- the Snaky Mech: where each ring is
const crv = pts => new THREE.CatmullRomCurve3(pts, false, 'centripetal');
const fit = pts => { const c = crv(pts), o = []; for (let i = 0; i < SEG; i++) o.push(c.getPointAt(1 - i / (SEG - 1))); return o; };
const trail = (pts, hd, s) => { const c = crv(pts), L = c.getLength(), d0 = c.getTangentAt(0), o = []; for (let i = 0; i < SEG; i++) { const a = hd * L - i * SPC * s; o.push(a < 0 ? pts[0].clone().addScaledVector(d0, a) : c.getPointAt(Math.min(1, a / L))); } return o; };
const mixR = (A, B, w, lag = .5) => A.map((a, i) => a.clone().lerp(B[i], ss(clamp(w * (1 + lag) - lag * i / (SEG - 1), 0, 1))));
// a coil with a raised head. o.at: [x, y, z] the head strikes there, o.k how far
function coil(x, z, s, t, ry = 0, o = {}) { const pts = [], dx = Math.sin(ry), dz = Math.cos(ry), back = Math.atan2(-dz, -dx), n = 13, R = 6 * s; for (let i = 0; i <= n; i++) { const u = i / n, a = back - 1.45 * PI * 2 * (1 - u), r = R * (1 - .12 * u); pts.push(N(x + Math.cos(a) * r, z + Math.sin(a) * r, 1.6 * s + u ** 3 * 3.4 * s)); } const sw = Math.sin(t * (o.fr || 1.6)) * (o.sw ?? .8) * s, H = (o.h || 1) * s, nk = [N(x - dx * 1.5 * s + dz * sw * .5, z - dz * 1.5 * s, 8.4 * H), N(x + dx * 1 * s + dz * sw, z + dz * 1 * s, 12.6 * H + Math.sin(t * 2.1) * .4 * s), N(x + dx * 6.4 * s + dz * sw * 1.3, z + dz * 6.4 * s, 13 * H + Math.sin(t * 2.1 + .5) * .5 * s)]; if (o.k) { const e = Nc(...o.at), a = nk[0]; nk[2].lerp(e, o.k); nk[1].lerp(a.clone().lerp(e, .5).add(V(0, 3 * s, 0)), o.k); } pts.push(...nk); return fit(pts); }
const flat = (x, z, s, t, w = 0) => { const pts = []; for (let i = 0; i <= 9; i++) pts.push(N(x + (i - 9) * 6.6 * s, z + Math.sin(i * 1.35 + t * w) * 4.4 * s, 1.9 * s + (i === 9 ? .3 : 0))); return fit(pts); };
const wild = (t, s, x = -6, z = 5, y = 20, a = 30, b = 10, c = 13, sp = 1.7) => [...Array(SEG)].map((_, i) => { const u = t * sp - i * SPC * s / 34; return N(x + a * Math.cos(u), z + c * Math.sin(u * 1.03 + .4), Math.max(2.4 * s, y + b * Math.sin(u * 2.1))); });
const helix = (i, r, turns, a0, y0 = -3, y1 = -9, n = 12) => { const h = ACT.hulk.f, o = []; for (let j = 0; j <= n; j++) { const u = j / n, a = a0 + u * turns * PI * 2; o.push(h.arms[i].localToWorld(V(Math.cos(a) * r, lerp(y0, y1, u), Math.sin(a) * r))); } return o; };
// how high the arm is while it slams: 0 on the ground, 1 straight up (five drawings for each slam)
const slamU = t => { const f = Math.round((t - T.slam[0]) * 12 + .1); return f < -2 ? null : f < 0 ? [.45, 1][-f - 1] : f >= 46 ? 0 : [0, .03, .55, 1, .5][f % 5]; };
const CB = (t, s = .95) => coil(-13, -14, s, t, .35);
function mechAt(t) {
  const out = (P, s, o = {}) => ({ P, s, ...o }), I = (a, b) => inn(t, a, b);
  if (t < PP[2]) return out(fit([N(-34, 6, 1.8), N(-36, 16, 1.8), N(-29, 24, 1.8), N(-17, 26, 1.8), N(-5, 24.4, 1.8), N(6, 26, 1.8), N(16, 26, 1.9), N(23.5, 22, 3.4), N(23, 17.5, 8 + Math.sin(t * 2) * .4), N(20.5, 21, 10 + Math.sin(t * 2 + .5) * .5)]), 1.05, { open: .5 * pulse(t, 5.2, 1.4) + .5 * pulse(t, 1.6, .8) });
  if (t < T.reveal - .1) return null;
  if (t < T.huge - .15) { const p1 = [Nc(70, 10, -90), Nc(40, 40, -58), Nc(6, 42, -30), Nc(-26, 20, 0), Nc(-34, 12, 18), Nc(-10, 13, 26), Nc(18, 16, 16), Nc(38, 24, -4), Nc(20, 34, -22), Nc(-14, 32, -20), Nc(-44, 22, 0), Nc(-46, 12, 20), Nc(-14, 9, 27), Nc(24, 13, 22), Nc(50, 30, 4), Nc(40, 44, -30), Nc(-10, 48, -40)], u = (t - T.reveal + .1) / (T.huge - T.reveal); return out(trail(p1, .12 + .86 * u, 1), 1, { open: .4 * pulse(t, T.reveal + .3, .8) }); }
  if (t < PP[9]) { const k = eo(clamp(seg(t, T.huge + .1, T.huge + .8), 0, 1)), s = lerp(.85, 2.3, k); return out(coil(6, -17, s, t, -.08, { h: .76 }), s, { open: .9 * pulse(t, T.huge + .5, 1.5) + .4 * pulse(t, T.just + 1, .9) }); }
  if (t < PP[13]) { const s = t < PP[10] ? 1.15 : .95; return out(t < PP[10] ? coil(-14, -14, s, t, .7) : CB(t), s, { open: .5 * pulse(t, T.iron + .6, 1) }); }
  if (t < PP[14]) return out(coil(-10, -4, 1, t, .2, { h: lerp(1, .55, up(t, T.quick - .3, T.quick + .3) * (1 - up(t, T.jump + 1.3, T.jump + 1.8))) }), 1, { open: up(t, T.quick, T.jump) * (1 - up(t, T.jump + 1.2, T.jump + 1.5)) });
  const gs = () => { let s = 1; [1.3, 1.65, 2.05].forEach((k, i) => { s = lerp(s, k, eo(clamp(seg(t, T.grow[i], T.grow[i] + .3), 0, 1))); }); return s; };
  if (t < T.charge - .1) return out(coil(-10, -2, gs(), t, .5), gs(), { open: T.grow.reduce((m, x) => m + .6 * pulse(t, x, .5), 0) });
  const CH = coil(-10, -2, 2.05, t, .5), core0 = HB(0, 10.6, 3.6);
  if (t < PP[15]) { const s = lerp(2.05, 1.6, up(t, T.charge, T.core)), run = [Nc(-60, 8, 30), Nc(-40, 12, 34), Nc(-16, 13, 30), Nc(4, 18, 14), core0], u = clamp(seg(t, T.charge - .1, T.core), 0, 1); if (t < T.core + .5) return out(mixR(CH, trail(run, lerp(.72, 1, u * u), s), clamp(u * 2, 0, 1), .3), s, { open: .7 * up(t, T.charge, T.charge + .3) }); const v = up(t, T.core + .5, T.core + 1.5); return out(mixR(trail(run, 1, s), coil(-16, -3, 1.2, t, .8), v), lerp(1.6, 1.2, v), { open: .5 * pulse(t, T.mass, 1.4) }); }
  const C1 = coil(-16, -6, 1.2, t, .7); if (t < T.wrap1) return out(C1, 1.2, { open: .5 * pulse(t, T.out, .8) });
  if (t < T.wrap2) { const u = clamp(seg(t, T.wrap1, T.wrap1 + 1.6), 0, 1), w = fit([...helix(0, 3.5, 1.7, -1.2, -9.4, -2.6, 16), HB(-6, 12.5, 7), HB(-9.5, 10.5, 11.5)]); return out(mixR(C1, w, u, .7), 1.2, { open: .4 * pulse(t, T.wrap1 + 1.4, 1), strain: 1 }); }
  if (t < T.fight) { const u = clamp(seg(t, T.wrap2, T.wrap2 + 1.5), 0, 1), w1 = fit([...helix(0, 3.5, 1.7, -1.2, -9.4, -2.6, 16), HB(-6, 12.5, 7), HB(-9.5, 10.5, 11.5)]), w = fit([...helix(0, 3.4, 1.05, -1.2, -9.4, -3.4, 10), HB(-2.6, 9, 5.4), HB(2.6, 9, 5.4), ...helix(1, 3.4, 1.05, 2.4, -3.6, -9, 10).slice(1), HB(9, 7, 9), HB(8, 11, 12)]); return out(mixR(w1, w, u, .6), 1.2, { open: .4 * pulse(t, T.all, 1.2), strain: 1 }); }
  const hand = HA(1, -10), F = V(-.93, 0, .37);
  if (t < T.grab) { const s = .82, u = up(t, T.fight, T.slam[0] - .55), A = x => { const v = slamU(x); return v === null ? lerp(.3, 2, up(x, T.fight, T.slam[0] - .3)) : lerp(-.5, 2, v); }, R = [...Array(SEG)].map((_, i) => { const r = (SEG - 1 - i) * SPC * s, a = A(t) - .004 * r * (slamU(t) > .3 ? 1 : 0), v = hand.clone().addScaledVector(F, Math.cos(a) * r); v.y = Math.max(NY + 1.9 * s, hand.y + Math.sin(a) * r); return v; }); const w1 = u < 1 ? fit([...helix(0, 3.4, 1.05, -1.2, -9.4, -3.4, 10), HB(-2.6, 9, 5.4), HB(2.6, 9, 5.4), ...helix(1, 3.4, 1.05, 2.4, -3.6, -9, 10).slice(1), HB(9, 7, 9), HB(8, 11, 12)]) : R; return out(mixR(w1, R, u, 0), lerp(1.2, s, u), { open: t > T.slam[9] ? .3 : .6, dz: 1 }); }
  if (t < PP[20]) { const s = .8, ph = x => { const u = clamp(seg(x, T.swing - .3, T.hit - .3), 0, 1); return -2.4 + u * u * PI * 2 * 4.35; }, w = up(t, T.grab, T.swing - .2), R = [...Array(SEG)].map((_, i) => { const r = (SEG - 1 - i) * SPC * s, a = ph(t - r * .0025), v = N(HX + Math.sin(a) * (r * .86), HZ + 4 + Math.cos(a) * (r * .86), 41 + Math.sin(a * 1 + 1) * 5 - (1 - w) * 8); return v.lerp(hand, clamp(1 - r / 12, 0, 1)); }); if (t < T.hit - .3) return out(mixR(flat(12, 18, s, 0), R, w, .4), s, { open: .6, dz: 1 }); const h = clamp(seg(t, T.hit - .3, T.hit), 0, 1); return out(mixR(R, flat(-2, 17, 1, 0), h * h, 0), lerp(s, 1, h), { open: .35, dz: 1, glitch: t > T.hit ? .12 : 0 }); }
  if (t < T.err[0] - .4) { const u = up(t, PP[20] + .3, PP[20] + 1.3); return out(mixR(flat(-2, 17, 1, 0), wild(t, 1), u, .4), 1, { open: .4 + .3 * Math.sin(t * 9), glitch: .25, sparks: 1 }); }
  if (t < PP[22]) return null;
  if (t < PP[23]) { const c = HB(0, 10.6, 3), tip = Nc(-2, 34, 18), w = up(t, T.tail, T.incore), rp = eo(clamp(seg(t, T.rip, T.rip + .6), 0, 1)), a = tip.clone().lerp(c, w).lerp(Nc(3, 25, 16), rp); if (t < T.incore) a.y += Math.sin(w * PI) * 5; const s = 1.1; return out(fit([a, a.clone().lerp(Nc(-6, 32, 14), .5).add(V(0, 3 * (1 - rp), 3)), Nc(-14, 27, 14), Nc(-28, 17, 6), Nc(-36, 7, 10), Nc(-30, 3, 20), Nc(-20, 4, 20), Nc(-20, 10, 14), Nc(-22, 16 + Math.sin(t * 3) * .5, 16), Nc(-16, 18 + Math.sin(t * 3) * .6, 21)]), s, { open: .7 * pulse(t, T.rip, 1.6) }); }
  if (t < T.wreck) { const g = up(t, PP[25], PP[25] + .6), s = lerp(.95, 1.7, g), hk = up(t, T.hack + .9, T.hack + 1.7), k = up(t, T.smack - .16, T.smack) , r = up(t, T.smack - 1, T.smack - .3); return out(coil(lerp(-13, -6, g), lerp(-14, -13, g), s, t, lerp(.35, -.05, g), { h: 1 + .22 * r * (1 - k), k, at: [-4, 4.4, 17], fr: hk ? 3 : 1.6 }), s, { hack: hk, open: hk * (.4 + .3 * Math.sin(t * 5)) + .3 * r, glitch: inn(t, T.hack + .6, T.hack + 1.7) ? .35 : 0 }); }
  if (pl(t) === 'wreck') { const s = 1.55, h = up(t, T.hbits - .5, T.hbits - .16) * .15, k = up(t, T.hbits - .16, T.hbits) * (1 - up(t, T.hbits + .5, T.hbits + 1.1)), C = (hk, o = {}) => out(coil(12, -14, s, t, -.55, { fr: 2.4, sw: 1.4, ...o }), s, { hack: hk, open: .5 + .35 * Math.sin(t * 6), ...o });
    if (t < PP[26]) return C(1, { k, at: [-17, 5, 13], h: 1 + h }); if (t < T.ooc) { const hit = Math.max(...T.ten10.map(x => pulse(t, x, .2)), pulse(t, T.snake + 1, .5)); return C(1, { glitch: .3 * hit + (t > T.sp && t < T.sp + 1.6 ? .25 : 0) }); }
    const fk = Math.floor(t * 5) % 3 ? 1 : 0, W0 = wild(t, 1.25, 10, 0, 22, 25, 8, 10, 1.5); if (t < PP[29]) { const u = up(t, T.ooc, T.ooc + 1.2); return out(mixR(coil(12, -14, s, t, -.55, { fr: 2.4, sw: 1.4 }), W0, u, .4), lerp(s, 1.25, u), { hack: fk, open: .5 + .4 * Math.sin(t * 11), glitch: .4, sparks: 1 }); }
    if (t < T.down) { const u = up(t, PP[29], PP[29] + .6); return out(mixR(W0, coil(12, -14, 1.35, t, -.55, { fr: 7, sw: 1.6 }), u, 0), 1.3, { hack: fk, open: .6, glitch: t > T.every2 ? .4 : .2, sparks: 1 }); }
    const u = clamp(seg(t, T.down, T.down + .6), 0, 1), sh = inn(t, T.shook - .5, T.shook + .5) ? 1 : 0, FL = flat(20, 8, 1.2, 0), S = FL.map((v, i) => v.clone().add(V(0, sh * Math.abs(Math.sin(t * 26 + i)) * 1.6, sh * Math.sin(t * 34 + i * .8) * 1.5))); if (t < T.shook + 1.6) return out(mixR(coil(12, -14, 1.35, t, -.55), S, u * u, 0), lerp(1.3, 1.2, u), { hack: t < T.shook ? 1 : 0, open: t < T.shook ? .3 : .1, dz: 1 }); const v = up(t, T.shook + 1.6, T.shook + 2.8); return out(mixR(FL, coil(8, -13, 1.2, t, -.3), v, .5), 1.2, { open: .5 * pulse(t, T.shook + 2.6, .9) }); }
  if (t < PP[31]) return out(coil(6, -17, 1.4, t, -.1), 1.4, { open: .5 * pulse(t, T.rebuild + 1.2, 1) });
  if (inn(t, PP[32], T.battle - .15)) { const u = clamp(seg(t, T.race - 1.1, T.battle + .05), 0, 1) ** 1.25, z = LANE(0) - 9; const h = -46 + 92 * u; return out([...Array(SEG)].map((_, i) => { const x = h - i * SPC * .62; return N(x, z + Math.sin(x * .16 + t * 3) * 2.2, 2.2 + Math.abs(Math.sin(x * .2 + t * 8)) * 1.6); }), .62, { open: .4 }); }
  const d = t > PP[33] && t < T.end ? 1 : .5, b = t * 7.8; return out(coil(1, -17, 1.5 + .05 * Math.abs(Math.sin(b)) * d, t, Math.sin(b / 2) * .35 * d, { fr: 3.9, sw: 2.6 * d, h: 1 + .12 * Math.sin(b) * d }), 1.5, { open: .35 + .35 * Math.sin(b), dance: 1 });
}
const pl = t => placeAt(t);
const FLAGT = c => ['us', 'fr', 'cn'].includes(c) ? T.some + .4 : T.all + .3;

function rickyA(p, t, k) {
  const S = (x, z, tx = 20, tz = 4) => { p.x = x; p.z = z; p.ry = faceTo(x, z, tx, tz); return p; };
  if (t < PP[2]) { S(0, 16); p.ry = 0; if (inn(t, .8, 7)) { champ(p); p.y = Math.abs(Math.sin(t * 6.5)) * .7; return p; } return wave(p, t, k); }
  if (t < PP[3]) { S(-6, 13, 4, 20); if (t < T.pcs) return work(p, t, k); p.x = lerp(-6, -4, up(t, T.pcs, T.pcs + 1)); p.z = -5; p.ry = t < T.pcs + 1.6 ? PI - .5 : .3; p.armL = p.armR = [-2.4, .3]; return p; }
  if (t < PP[4]) { S(0, 14); const r = up(t, T.pack - .1, T.pack + .5) * (1 - up(t, T.never + .2, T.never + .9)); p.ry = lerp(.2, PI - .55, r); if (t < T.pack) return huh(p); if (t < T.never) { p.armL = p.armR = [-.6, .9]; p.look = -.5; p.lean = .06; return p; } if (t < T.never + 1.8) return crossed(p); p.armL = p.armR = [-.5, 1]; p.look = Math.sin(t * 6) * .3; return p; }
  if (t < PP[5]) { S(0, 13); p.ry = .15; if (t < T.boost) return p; if (t < T.ten) { p.armL = p.armR = [-.5, 1.1]; p.y = 1.2 * pulse(t, T.boost, .4); return p; } if (t < T.dyn) { champ(p); p.y = Math.abs(Math.sin(t * 7)) * .5; return p; } if (t < T.dyn + 1.3) { p.look = Math.sin(t * 6) * .6; return huh(p); } if (t < T.boom) { crossed(p); p.lean = -.05; p.nod = -.08; return p; } p.y = 3 * pulse(t, T.boom, .5); p.armL = p.armR = [-2.4, .8]; return p; }
  if (t < PP[6]) { S(0, 13); p.ry = 0; if (t < T.surv - .1) { p.roll = Math.sin(t * 5) * .06; return p; } champ(p); p.y = Math.abs(Math.sin(t * 7)) * .8; return p; }
  if (t < PP[7]) { S(-13, 12, 6, 14); return clap(p, t, k); }
  if (t < PP[8]) { S(-16, 11, 2, 12); return t > T.crea ? (p.y = .4, scared(p, t, k)) : clap(p, t, k); }
  if (t < PP[9]) { S(-7, 16, 4, -10); if (t < T.reveal - .3) { p.ry = 0; if (t < T.reveal - 1) return wave(p, t, k); p.armR = [-2.4, -.1]; p.armL = [-1.3, .2]; return p; } if (t < T.huge) { p.look = Math.sin(t * 4) * .7; p.nod = -.35; p.armL = p.armR = [-2.6, .5]; p.ry = 0; return p; } p.ry = .25; champ(p); p.y = Math.abs(Math.sin(t * 7)) * .5; return p; }
  if (t < PP[10]) { S(-3, 14, 14, 11); return t > T.back ? huh(p) : p; }
  if (t < PP[13]) { [p.x, p.z] = GANG.ricky; face(p); p.nod = -.15; if (t > T.fuse && t < PP[11]) return scared(p, t, k); if (inn(t, T.punch, T.punch + 2.6)) { p.y = 1.6 * Math.abs(Math.sin((t - T.punch) * 8)) * (1 - seg(t, T.punch, T.punch + 2.6)); p.roll = Math.sin(t * 20) * .2; p.armL = p.armR = [-2, 1]; return p; } if (t > T.except1 - .1) { p.ry = .5; crossed(p); p.y = .3 * Math.abs(Math.sin(t * 6)); return p; } return t > T.suck ? scared(p, t, k) : p; }
  if (t < T.jump + .4) { S(4, 17, -6, 4); if (t < T.jump - .1) { p.armR = [-2.6 + Math.sin(t * 14) * .4, .2]; p.armL = [-1.4, .2]; return p; } return hop(p, t, T.jump - .1); }
  if (inn(t, T.out, PP[18])) { const u = clamp(seg(t, T.out, T.out + .8), 0, 1); S(lerp(-10, -5, u), lerp(6, 18, u), HX, HZ); p.y = lerp(15, 0, u * u) + Math.sin(u * PI) * 7; if (u < 1) { p.armL = p.armR = [-2.6, .7]; return flipA(p, u * PI * 2); } if (t < PP[16]) { if (t > T.beam - .5) { shoot(p); if (t > T.beam) p.x += Math.sin(t * 44) * .07; } return p; } if (t > T.some + .6 && t < PP[17] || t > T.all + .4) return cheerA(p, t, k); p.armR = [-2.6 + Math.sin(t * 9) * .3, 0]; return p; }
  if (t < PP[23]) return OFF;
  if (t < PP[26]) { [p.x, p.z] = GANG.ricky; face(p); if (t < T.fire - .1) { if (t > T.still + .2) return huh(p); return t < T.still - .3 ? cheerA(p, t, k) : p; } if (t < FALLT + .2) { p.ry += .1; if (t < T.fire + .8) { p.armR = [-2.8, .1]; p.armL = [-.5, .9]; return p; } shoot(p); if (t > T.giant) { p.armL = p.armR = [-1.7, -.1]; p.lean = .2; p.legs = [.4, -.4]; p.x += Math.sin(t * 44) * .08; } return p; } if (t < T.nope) return t > FALLT + .5 ? cheerA(p, t, k) : p; face(p, 1, -6, -14); p.ry = t < T.hack + .8 ? .7 : lerp(.7, -2.8, up(t, T.hack + .8, T.hack + 1.3)); if (t > PP[25]) p.ry = .15; return t > T.hack + .8 ? (t > T.smack - .1 ? tumble(p, t, T.smack, k) : scared(p, t, k)) : huh(p); }
  return wreckP(p, 'ricky', t, k);
}
const hop = (p, t, a) => { const u = clamp(seg(t, a, a + .5), 0, 1), m = N(-7.5, 5, 7.5); p.x = lerp(p.x, m.x - SP.x, u); p.z = lerp(p.z, m.z - SP.z, u); p.y = 7 * u + Math.sin(u * PI) * 6; p.scale = 1 - .75 * up(u, .7, 1); p.roll = u * PI * 2; if (u >= 1) p.vis = false; p.armL = p.armR = [-2.6, .6]; return p; };
const tumble = (p, t, a, k) => { const u = clamp(seg(t, a, a + 1.4), 0, 1); p.y = Math.sin(u * PI) * (9 + k % 4 * 2); p.x += (p.x < 0 ? -1 : 1) * 5 * u; p.z += 2 * u; p.roll = u * PI * 2 * (k % 2 ? 1 : -1); p.armL = p.armR = [-2.4, .9]; return p; };
function dadA(p, t, k) {
  const S = (x, z, tx = 20, tz = 4) => { p.x = x; p.z = z; p.ry = faceTo(x, z, tx, tz); return p; };
  if (t < PP[2]) { S(8, 14); p.ry = -.1; return wave(p, t, k); } if (t < PP[3]) { S(6, 12, -4, 20); if (t < T.pcs) return work(p, t, k); p.x = 4; p.z = -5; p.ry = t < T.pcs + 1.6 ? PI + .5 : -.3; p.armL = p.armR = [-2.4, .3]; return p; }
  if (t < PP[4]) { S(11, 11, 0, 16); return t > T.inf ? clap(p, t, k) : p; } if (t < PP[6]) { S(22, 8, 0, 14); return t > T.dyn && t < T.surv ? scared(p, t, k) : t > T.surv ? cheerA(p, t, k) : clap(p, t, k); }
  if (t < PP[7]) { S(0, 14); p.ry = .1; if (t < T.dadA) return huh(p); if (t < T.dadA + 1.1) { p.armL = p.armR = [-.5, 1.1]; p.y = 1.4 * pulse(t, T.dadA + .1, .5); return p; } p.armR = [-2.5, -.2]; p.armL = [-.5, .95]; p.y = Math.abs(Math.sin(t * 7)) * .4; if (t > T.horse) { p.x = -4; p.ry = .6; p.armR = [-1.7, .2]; } return p; }
  if (t < PP[8]) { S(-10, 7, 2, 12); return t > T.crea ? huh(p) : clap(p, t, k); } if (t < PP[9]) { S(13, 15, 4, -10); p.ry = -.25; if (t < T.reveal - .3) return p; if (t < T.huge) { p.nod = -.35; p.look = Math.sin(t * 4) * .7; return huh(p); } return cheerA(p, t, k); }
  if (t < PP[10]) { S(-9, 15, 14, 11); return t > T.labt ? huh(p) : p; } if (t < PP[13]) { [p.x, p.z] = GANG.dad; face(p); p.nod = -.15; if (inn(t, T.fuse, PP[11])) return scared(p, t, k); if (inn(t, T.punch, T.punch + 2.6)) { p.y = 1.6 * Math.abs(Math.sin((t - T.punch) * 8 + 1)) * (1 - seg(t, T.punch, T.punch + 2.6)); p.roll = -Math.sin(t * 20) * .2; p.armL = p.armR = [-2, 1]; return p; } if (t > T.except1 - .1) { p.ry = .2; return crossed(p); } return t > T.suck ? scared(p, t, k) : p; }
  if (t < T.jump + .5) { S(10, 15, -6, 4); return t < T.jump ? huh(p) : hop(p, t, T.jump); }
  if (inn(t, T.out + .1, PP[18])) { const u = clamp(seg(t, T.out + .1, T.out + .9), 0, 1); S(lerp(-10, 3, u), lerp(6, 18.5, u), HX, HZ); p.y = lerp(15, 0, u * u) + Math.sin(u * PI) * 7; if (u < 1) { p.armL = p.armR = [-2.6, .7]; return flipA(p, u * PI * 2); } if (t < PP[16]) { if (t > T.beam - .3) { shoot(p); if (t > T.beam + .2) p.x += Math.sin(t * 44 + 1) * .07; } return p; } return t > T.some + .6 && t < PP[17] || t > T.all + .4 ? cheerA(p, t, k) : clap(p, t, k); }
  if (t < PP[23]) return OFF; return gangP(p, 'dad', t, k);
}
// everybody else on Ricky's team while the giant Hulkbuster is there
function gangP(p, n, t, k) {
  const fig = ACT[n].type === 'fig', cr = () => fig ? cheerA(p, t, k) : glad(p, n, t, k), i = Object.keys(GANG).indexOf(n); [p.x, p.z] = GANG[n];
  if (t < PP[13]) { face(p); p.nod = -.12; if (inn(t, T.fuse, PP[11])) return fig ? scared(p, t, k) : p; if (inn(t, T.punch, T.punch + 2.6)) { p.y = 1.6 * Math.abs(Math.sin((t - T.punch) * 8 + k)) * (1 - seg(t, T.punch, T.punch + 2.6)); p.roll = Math.sin(t * 20 + k) * .2; if (fig) p.armL = p.armR = [-2, 1]; return p; } if (t > T.except1 - .1) return cr(); return t > T.suck && fig ? scared(p, t, k) : p; }
  if (t < T.jump + 1.2) { const G = { steve: [-17, 15], spider: [-20, 13], goku: [9, 9], gon: [12, 12], opm: [-22, 8], toast: [15, 17], moo: [18, 13], snaky: [-14, 18] }[n]; [p.x, p.z] = G; face(p, 1, -7, 7); return t < T.jump + i * .07 ? (fig ? run(p, t, k) : p) : hop(p, t, T.jump + i * .07); }
  if (t < PP[23]) return OFF;
  if (t < PP[26]) { face(p); if (t < T.still - .2) return cr(); if (t < T.fire) return fig ? huh(p) : p; if (t < FALLT + .4) { p.nod = -.1; return p; } if (t < T.nope) return cr(); if (t < T.hack + .8) return fig && k % 2 ? huh(p) : p; p.ry = 0; return t > T.smack - .1 ? tumble(p, t, T.smack, k) : fig ? scared(p, t, k) : p; }
  return wreckP(p, n, t, k);
}
// ---- after the server broke
const MX = 12, MZ = -10;
function wreckP(p, n, t, k) {
  const fig = ACT[n].type === 'fig', ric = n === 'ricky', dad = n === 'dad', cr = () => fig ? cheerA(p, t, k) : glad(p, n, t, k), i = Object.keys(GANG).indexOf(n); [p.x, p.z] = GANG[n]; if (ric) p.x = -6; face(p, 1, MX, MZ); p.nod = -.12;
  if (t < PP[26]) { if (t < T.wreck + 1.1) { p.sit = fig ? 1 : 0; p.y = fig ? -.1 : 0; p.look = Math.sin(t * 6 + k) * .6; return p; } return fig ? scared(p, t, k) : p; }
  if (t < T.toast) { if (ric) { shoot(p); p.y = .6; T.ten10.forEach(x => p.lean -= .1 * pulse(t, x, .12)); return p; } return fig && t > T.ten10[4] ? (p.armR = [-2.4, .1], p) : p; }
  if (t < PP[27]) { if (n === 'toast') { p.x = -9; p.z = 8; face(p, 1, MX, MZ); p.y = 3 + Math.sin(t * 4) * .4; p.flap = Math.sin(t * 14) * .7; return p; } return cr(); }
  if (t < PP[28]) { if (n === 'snaky') { const u = clamp(seg(t, T.snake, T.snake + 1), 0, 1), b = clamp(seg(t, T.snake + 1.3, T.snake + 2.2), 0, 1), e = u * (1 - b); p.x = lerp(-20, 4, e); p.z = lerp(16, 0, e); p.y = 9 * e + Math.sin(u * PI) * 6 * (b ? 0 : 1); p.roll = u < 1 ? u * PI * 2 : 0; face(p, 1, MX, MZ); p.rise = .8; return p; } const a = T.sp + i * .12; if (t < a || t > T.snake) return t > T.snake + 1 ? cr() : p; if (n === 'steve' || n === 'gon' || n === 'spider') { const u = clamp(seg(t, a, a + 1.3), 0, 1), e = Math.sin(u * PI); p.x = lerp(p.x, n === 'steve' ? 3 : n === 'gon' ? 8 : 1, e); p.z = lerp(p.z, 2, e); p.y = 15 * e; p.armR = [-2.9 + 1.6 * up(u, .3, .5), 0]; p.lean = .3; return p; } if (n === 'moo') { p.x += 22 * Math.sin(clamp(seg(t, a, a + 1.6), 0, 1) * PI); p.y = Math.abs(Math.sin(t * 12)) * 1.5; return p; } return fig ? shoot(p) : (p.y = 2, p); }
  if (t < PP[29]) { p.ry = faceTo(p.x, p.z, 10, 0); p.nod = -.35; p.look = Math.sin(t * 3 + k) * .5; return fig ? (k % 2 ? huh(p) : scared(p, t, k)) : p; }
  if (t < T.down) { if (t < T.every2 - .4) return p; if (fig) { shoot(p); if (ric || dad) p.armL = p.armR = [-1.7, -.1]; } p.x += Math.sin(t * 44 + k) * .07; return p; }
  return t > T.shook ? cr() : p;
}
function heroA(p, n, t, k) {
  const [x, z] = HERO[n], i = Object.keys(HERO).indexOf(n), iron = n === 'iron', big = n === 'green';
  if (iron && inn(t, T.iron - .3, PP[10])) { const u = clamp(seg(t, T.iron - .3, T.iron + .6), 0, 1); p.x = lerp(52, 12, u); p.z = lerp(-14, 11, u); p.y = 26 * (1 - u) ** 1.4; p.ry = faceTo(p.x, p.z, -4, 17); if (u < 1) { p.lean = .5 * (1 - u); p.armL = p.armR = [.4, .5]; return p; } p.y = Math.abs(Math.sin(t * 9)) * .25; if (t < T.labt) { p.armR = [-1.55 + Math.sin(t * 9) * .12, 0]; p.armL = [-.5, .95]; return p; } p.armR = [-2.3 + Math.sin(t * 9) * .2, .2]; p.armL = [-2.3 + Math.sin(t * 9 + 1) * .2, .2]; return p; }
  const t0 = PP[10] - .1 + (iron ? -.9 : i * .1);
  if (t < t0 || inn(t, T.fuse + 1.2, FALLT)) return OFF;
  if (t < FALLT) { const u = clamp(seg(t, t0, t0 + .5), 0, 1); p.x = x; p.z = z; p.ry = faceTo(x, z, -9, 17) * .8; p.y = 34 * (1 - u * u); if (u < 1) { p.armL = p.armR = [-2.5, .6]; return p; } p.y = 0; if (t < T.fuse) { p.armL = p.armR = i % 3 === 0 ? [-1.15, -.75] : i % 3 === 1 ? [-.4, .95] : [-1.5, .2]; return p; } const v = clamp(seg(t, T.fuse + (i % 5) * .05, T.fuse + 1), 0, 1), a = v * 9 + i, r = (1 - v) * 14 * Math.min(1, v * 5); p.x = lerp(x, HX, v) + Math.cos(a) * r * .5; p.z = lerp(z, HZ, v) + Math.sin(a) * r * .5; p.y = 16 * v; p.roll = v * 9; p.scale = 1 - .7 * v; p.armL = p.armR = [-2.6, .7]; if (v >= 1) p.vis = false; return p; }
  const u = clamp(seg(t, FALLT + (i % 4) * .06, FALLT + 1 + (i % 4) * .06), 0, 1), [dx, dz] = DZ[n];
  if (t < T.wreck) { p.x = lerp(HX, dx, u); p.z = lerp(HZ, dz, u); p.y = lerp(16, 0, u) + Math.sin(u * PI) * 9; p.ry = -.25; if (u < 1) { p.armL = p.armR = [-2.4, .8]; return flipA(p, u * PI * 2 * (i % 2 ? 1 : -1)); } if (iron && t > T.nope - .5) { if (t > PP[25] + .15) return OFF; p.y = 0; p.ry = faceTo(dx, dz, -12, 4); p.armR = [t > T.hack ? -1.75 : -1.2, -.05]; p.armL = [t > T.hack ? -1.4 : -1.2, -.3]; p.nod = t > T.hack ? 0 : .3; return p; } if (t > T.smack - .1) return tumble(p, t, T.smack, k); p.sit = 1; p.y = -.1 * (big ? 6 : 1); p.look = Math.sin(t * 5 + i) * .55; p.tilt = Math.cos(t * 5 + i) * .2; p.roll = Math.sin(t * 3 + i) * .08; p.armL = p.armR = [0, .1]; return p; }
  if (iron) { if (t < T.shook) return OFF; const v = clamp(seg(t, T.shook, T.shook + 1.5), 0, 1); p.x = lerp(20, 8, v); p.z = lerp(8, 17, v); p.y = lerp(6, 0, v) + Math.sin(v * PI) * 26; p.ry = -.2; if (v < 1) { p.roll = v * 16; p.armL = p.armR = [-2.5, .9]; return p; } p.sit = 1; p.y = -.1; p.look = Math.sin(t * 5) * .6; p.tilt = Math.cos(t * 5) * .2; p.armL = p.armR = [0, .1]; return p; }
  if (t < T.shook) return OFF; [p.x, p.z] = [dx + 4, dz]; p.ry = -.4; return clap(p, t, k);
}
function hulkPose(p, t) {
  if (t < T.fuse + .85 || t > FALLT) return OFF; const s = lerp(.7, HS, eo(clamp(seg(t, T.same - .1, T.same + .6), 0, 1)));
  p.x = HX; p.z = HZ; p.ry = -.72; p.scale = s; p.armL = -.15 + Math.sin(t * 1.7) * .05; p.armR = -.15 + Math.sin(t * 1.7 + 1) * .05; p.bob = Math.sin(t * 2.1) * .12; p.breakU = 0; p.eyeOn = Math.floor(t * 6) % 23 !== 0; p.spread = .08; p.melt = 0;
  const jolt = (x, d = .7, k = .22) => { p.lean = (p.lean || 0) - k * pulse(t, x, d); p.roll = (p.roll || 0) + Math.sin(t * 40) * .03 * (inn(t, x, x + d) ? 1 : 0); }, proud = (a, b) => { const k = up(t, a, a + .3) * (1 - up(t, b - .3, b)); p.armL = lerp(p.armL, -2.2 + Math.sin(t * 8) * .12, k); p.armR = lerp(p.armR, -2.2 + Math.sin(t * 8) * .12, k); p.spread += .7 * k; p.bob += Math.abs(Math.sin(t * 7)) * .4 * k; };
  if (t < PP[11]) { proud(T.same + .3, PP[11] + .3); return p; }
  if (t < PP[12]) { const a = up(t, PP[11], T.punch - .2), b = up(t, T.punch - .18, T.punch); p.armR = lerp(-.2, lerp(-2.9, -.75, b), a); p.lean = lerp(-.12 * a, .42, b) * (1 - up(t, T.punch + 1.6, T.punch + 2.4)); p.bob -= 1.2 * b * (1 - up(t, T.punch + 1.6, T.punch + 2.4)); if (t > T.punch + 1.6) p.armR = lerp(-.75, -.3, up(t, T.punch + 1.6, T.punch + 2.4)); return p; }
  if (t < PP[13]) { const k = up(t, T.suck - .3, T.suck + .1); p.armL = p.armR = lerp(-.2, -1.05, k); p.lean = .1 * k; p.bob += Math.sin(t * 22) * .05 * k; if (t > T.except1) p.look = .25; return p; }
  if (t < PP[15]) { p.armL = p.armR = -.5; p.spread = .3; if (t > T.charge - 1.6) p.spread = .5 + .1 * Math.sin(t * 9); jolt(T.core, 1.8, .34); return p; }
  if (t < T.wrap1) { jolt(T.beam + .3, 2.4, .16); p.armL = p.armR = -.6; return p; }
  if (t < T.fight) { const a = up(t, T.wrap1, T.wrap1 + .8), b = up(t, T.wrap2, T.wrap2 + .8); p.armL = lerp(-.6, -.75, a); p.armR = lerp(-.6, lerp(-1.5 + Math.sin(t * 6) * .2, -.75, b), a); p.spread = .35; p.roll = Math.sin(t * 13) * .025 * a; return p; }
  if (t < T.grab) { const u = up(t, T.fight, T.fight + .35); p.spread = lerp(.35, .9, u) * (1 - up(t, T.slam[0] - .8, T.slam[0] - .4)) + .15; const v = slamU(t); p.armL = -.5; p.armR = lerp(-.75, v === null ? -1.9 : lerp(-.95, -2, v), up(t, T.slam[0] - .8, T.slam[0] - .4)); p.lean = v === null ? .05 : .16 - .24 * v; return p; }
  if (t < PP[20]) { const u = up(t, T.grab, T.swing - .2) * (1 - up(t, T.hit - .25, T.hit)); p.armR = lerp(-.9, -2.7, u); p.armL = -.4; p.spread = .2; p.ry = -.72 + (inn(t, T.swing, T.hit - .2) ? Math.sin(t * 8) * .12 : 0); p.lean = .3 * pulse(t, T.hit - .2, 1); if (t > T.hit + 1) proud(T.hit + 1, PP[20] + .3); return p; }
  if (t < PP[22]) { proud(PP[20] - .1, PP[21] + .6); return p; }
  if (t < PP[23]) { p.armL = p.armR = -.5; p.spread = .3; if (inn(t, T.incore, T.rip)) { p.roll = Math.sin(t * 38) * .03; p.armL = p.armR = -1.1; } jolt(T.incore, .5, .12); jolt(T.rip, 1.6, -.3); return p; }
  if (t < T.fire) { p.lean = .12 * (1 - up(t, PP[23], T.still)); proud(T.still, T.fire + .2); return p; }
  if (t < T.giant) { p.look = Math.sin(t * 7) * .4; p.armL = p.armR = -.5; p.spread = .3; return p; }
  p.lean = -.14 + Math.cos(t * 4) * .05; p.x += Math.sin(t * 50) * .25; p.roll = Math.sin(t * 5) * .1; p.armL = p.armR = -1.7; p.spread = .6; return p;
}
function partyP(p, n, t, k) {
  const fig = ACT[n].type === 'fig'; [p.x, p.z] = PARTY[n]; p.ry = -p.x * .012; const cr = () => fig ? cheerA(p, t, k) : glad(p, n, t, k), big = n === 'green'; void big;
  if (t < PP[31]) { if (n in TM) return OFF; if (n in HERO) { if (n !== 'iron') return OFF; [p.x, p.z] = [10, 22]; p.ry = -.9; if (t < T.rebuild + 1) return huh(p); p.armR = [-.6, .1]; p.nod = .35 * pulse(t, T.rebuild + 1.2, 1.2); p.lean = .3 * pulse(t, T.rebuild + 1.2, 1.2); return p; } return cr(); }
  if (inn(t, PP[32], T.battle - .15)) { if (n in RACE) { p.x = rx(n, t); p.z = LANE(RACE[n][0]); p.ry = PI / 2; if (n === 'steve') { run(p, t * 1.3, k); return p; } p.y = Math.abs(Math.sin(t * 11)) * 1.1; p.phase = t * 12; return p; } if (n === 'dad') { p.x = rx('horse', t) - .6; p.z = LANE(1); p.ry = PI / 2; p.y = 6.6 + Math.abs(Math.sin(t * 12)) * .8; p.legs = [-1.1, -1.1]; p.armL = [-1.4, .1]; p.armR = [-2.7 + Math.sin(t * 9) * .3, .2]; return p; } if (n === 'moo') { p.x = rx('snaky', t) - 3; p.z = LANE(2); p.ry = PI / 2; p.y = 2 + Math.abs(Math.sin(t * 11)) * 1.1; return p; } if (n === 'ricky') return OFF; const i = Object.keys(PARTY).indexOf(n); p.x = -52 + (i % 13) * 7.4; p.z = -15 - Math.floor(i / 13) * 5; p.y = i > 12 ? 1.5 : 0; p.ry = 0; return cr(); }
  if (inn(t, T.battle - .15, PP[33])) { const i = Object.keys(PARTY).indexOf(n), s = p.x < 0 || n === 'ricky' ? -1 : 1; p.x = s * (15 + (i % 4) * 4.2); p.z = 19 - Math.floor(i / 4) % 6 * 4.4; p.ry = -s * PI / 2 * .62; if (fig) { const h = Math.sin(t * 6 + k * 1.7); p.armR = [h > 0 ? -2.9 : -1.4, .1]; p.armL = [-.8, .5]; p.lean = h > 0 ? -.1 : .15; if ((Math.floor(t * 2) + k) % 5 === 0) p.y = 1.8 * Math.abs(Math.sin(t * 2 * PI)); return p; } return cr(); }
  if (n === 'ricky' && t > T.see) { p.ry = 0; return wave(p, t, k); } return fig ? discoP(p, t, k) : (cr(), p.roll = Math.sin(t * 7.8 + k) * .12, p);
}

function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, pn = pl(t), fig = ty === 'fig', W = (a, b) => inn(t, a, b);
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25;
  if (ty === 'hulk') return pn === 'yard' ? hulkPose({ ...p, armL: 0, armR: 0, look: 0 }, t) : OFF;
  if (ty === 'quad') { if (W(T.horse - .1, T.biome)) { const u = up(t, T.horse - .1, T.horse + .7); p.x = lerp(34, 11, u); p.z = lerp(4, 13, u); p.ry = -.75; p.gait = t * 14; p.gaitAmp = .7 * (1 - u) + .05; p.look = 0; return p; } if (pn === 'meadow') { p.x = lerp(-30, 24, seg(t, T.biome, PP[7])); p.z = 10; p.ry = PI / 2; p.gait = t * 15; p.gaitAmp = .8; p.bob = Math.abs(Math.sin(t * 15)) * 1; p.look = 0; return p; } if (W(PP[24], T.wreck)) { p.x = -30; p.z = 2; p.ry = .5; return p; } if (pn === 'wreck') { if (t > T.hbits) return OFF; p.x = -17; p.z = 13; p.ry = .7; p.rear = .5 * pulse(t, T.hbits - 1.3, 1.2); return p; } if (t > T.rebuild && !W(PP[32], T.battle - .15)) { p.x = t < PP[31] ? 16 : 27; p.z = t < PP[31] ? 13 : 20; p.ry = -.7; p.bob = t > PP[31] ? Math.abs(Math.sin(t * 7.8)) * .8 : 0; p.rear = t < PP[31] ? .5 * pulse(t, T.rebuild + .8, 1.2) : 0; return p; } if (W(PP[32], T.battle)) { p.x = rx('horse', t); p.z = LANE(1); p.ry = PI / 2; p.gait = t * 17; p.gaitAmp = .85; p.bob = Math.abs(Math.sin(t * 17)); p.look = 0; return p; } return OFF; }
  if (pn === 'cockpit') { const S = { ricky: [3, 2], dad: [-6, 2], snaky: [-26, 9], moo: [21, 7], spider: [24, -1] }[n]; if (!S) return OFF; [p.x, p.z] = S; const er = t < T.fixG + 1.2, sh = t < T.fixG + .6; if (sh) { p.x += Math.sin(t * 31 + k) * .22; p.roll = Math.sin(t * 6) * .1; } p.ry = -p.x * .02;
    if (n === 'ricky') { if (t < T.hot) return scared(p, t, k); if (t < PP[21]) { p.ry = 2.4; p.armL = p.armR = [-1.4 + Math.sin(t * 24) * .3, -.1]; return p; } if (t < T.fixG - .15) { p.x = -7; p.z = -3; p.ry = PI + .5; p.armR = [-2 + Math.sin(t * 13) * .5, -.1]; p.armL = [-1.8, .1]; return p; } if (t < T.press - .5) { const u = up(t, T.fixG - .15, T.fixG + .1); p.x = lerp(-7, -13.5, u); p.z = lerp(-3, 5, u); p.ry = -PI / 2 - .6; p.armR = [-1.5 + Math.sin(t * 15) * .5, 0]; return p; } const u = up(t, T.press - .5, T.press - .12), h = up(t, T.press - .1, T.press); p.x = lerp(-9, 7.6, u); p.z = lerp(5, 2.8, u); p.ry = lerp(PI / 2, 1.1, u); if (u < 1) return run(p, t, k); if (t < T.press + .5) { p.armR = [lerp(-2.9, -1.35, h), -.1]; p.lean = .25 * h; p.armL = [-.5, .6]; return p; } p.ry = .1; champ(p); p.y = Math.abs(Math.sin(t * 7)) * .8; return p; }
    if (n === 'dad') { if (t < T.hot) { p.x = -4; return scared(p, t, k); } if (t > PP[21]) { p.x = lerp(1, -3, up(t, T.press - .5, T.press)); p.z = t < T.press ? 0 : 2; p.ry = t < T.press - .4 ? -1.2 : 0; return t < T.press - .4 ? clap(p, t, k) : cheerA(p, t, k); } if (er) { p.x = -12; p.z = 6; p.ry = -PI / 2 - .3; p.armL = p.armR = [-1.4 + Math.sin(t * 11) * .3, 0]; return p; } return cheerA(p, t, k); } return er ? (fig ? scared(p, t, k) : (p.y = Math.abs(Math.sin(t * 15 + k)) * .8, p)) : fig ? cheerA(p, t, k) : glad(p, n, t, k); }
  if (pn === 'meadow') { const hx = lerp(-30, 24, seg(t, T.biome, PP[7])); if (n === 'dad') { p.x = hx - .6; p.z = 10; p.ry = PI / 2; p.y = 6.6 + Math.abs(Math.sin(t * 15)); p.legs = [-1.1, -1.1]; p.armL = [-1.4, .1]; p.armR = [-2.7 + Math.sin(t * 9) * .3, .2]; return p; } const i = ['moo', 'steve', 'chill'].indexOf(n); if (i < 0) return OFF; p.x = hx - 13 - i * 7; p.z = 12 + i * 2; p.ry = PI / 2; return fig ? run(p, t, k) : (p.y = Math.abs(Math.sin(t * 10 + k)), p); }
  if (t > T.rebuild) return partyP(p, n, t, k);
  if (n in HERO) return heroA(p, n, t, k);
  if (n in TM) { if (!W(PP[12], PP[18])) return OFF; const [x, z] = TM[n], c = n.slice(2), i = CO.indexOf(c), back = FLAGT(c); p.x = x; p.z = z; p.ry = faceTo(x, z, HX - 8, HZ); if (t < T.suck) { p.ry *= .8; return i % 2 ? huh(p) : p; } if (t < T.suck + 2.6) { p.lean = .25; p.x += Math.sin(t * 30 + i) * .12; p.armL = p.armR = [-1.5, .2]; return p; } if (t < back + .9) { p.ry = -p.x * .012; p.lean = .3; p.nod = .4; p.armL = p.armR = [.1, .05]; p.sit = i % 3 === 0 ? 1 : 0; if (p.sit) { p.y = -.1; p.lean = 0; } return p; } p.ry = -p.x * .012; return cheerA(p, t, k); }
  if (n === 'ricky') return rickyA(p, t, k); if (n === 'dad') return dadA(p, t, k);
  const cr = () => fig ? cheerA(p, t, k) : glad(p, n, t, k);
  if (n === 'mayor' || n === 'chill') { if (t < PP[8]) { [p.x, p.z] = SHOP[n]; p.ry = -p.x * .012; return t < PP[2] ? wave(p, t, k) : n === 'mayor' ? huh(p) : p; } if (t > PP[10]) return OFF; [p.x, p.z] = n === 'mayor' ? [-33, 8] : [-39, 13]; return t < PP[9] ? cr() : p; }
  if (t < PP[2]) { const S = { steve: [-8, 13], spider: [-15, 10], goku: [15, 10], gon: [22, 8], opm: [29, 5], toast: [-22, 7], moo: [15, 17], snaky: [-14, 18] }[n]; [p.x, p.z] = S; p.ry = -p.x * .012; return fig ? wave(p, t, k) : glad(p, n, t, k); }
  if (t < PP[8]) { [p.x, p.z] = SHOP[n]; if (n === 'spider' && t > PP[7]) { p.x = -4; p.z = 14; p.ry = .5; if (t < T.spid) return p; if (t > T.noP) { p.ry = .1; p.armL = p.armR = [-1.4 + Math.sin(t * 12) * .1, Math.sin(t * 12) * .5]; p.look = Math.sin(t * 12) * .4; return p; } p.armR = [-1.7, .2]; p.armL = [-.5, .9]; return p; } if (n === 'moo' || n === 'toast' || n === 'snaky') { p.ry = faceTo(p.x, p.z, 0, 16); return t < PP[3] ? glad(p, n, t, k) : W(T.dyn, T.surv) ? p : cr(); } if (t > PP[3]) p.ry = faceTo(p.x, p.z, 0, 14); else p.ry = PI + (p.x < 0 ? -.8 : .8); if (t < PP[3]) return work(p, t, k); if (W(T.dyn, T.surv)) return scared(p, t, k); return W(T.surv, PP[6]) || W(T.inf, T.never) ? cheerA(p, t, k) : p; }
  if (t < PP[9]) { const S = { steve: [-22, 14], spider: [-29, 10], goku: [24, 12], gon: [31, 9], opm: [38, 6], toast: [-36, 14], moo: [20, 18], snaky: [2, 17] }[n]; [p.x, p.z] = S; p.ry = -p.x * .012; if (t < T.reveal) return p; p.nod = t < T.huge ? -.35 : 0; if (n === 'snaky') { p.ry = 0; p.y = t > T.just ? Math.abs(Math.sin(t * 7)) * 1.2 : 0; p.rise = 1; return p; } return cr(); }
  if (t < PP[10]) { const S = { steve: [-14, 10], spider: [-24, 11], goku: [-19, 8], gon: [-30, 9], opm: [-36, 6], toast: [-19, 16], moo: [-17, 20], snaky: [-27, 18] }[n]; [p.x, p.z] = S; face(p, 1, 12, 11); return fig && t > T.back ? huh(p) : p; }
  return gangP(p, n, t, k);
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return (f.arms[i].hand).localToWorld(V(0, dy, 0)); };
const HB = (x, y, z) => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.body.localToWorld(V(x, y, z)); }, HA = (i, y = -9.5) => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.arms[i].localToWorld(V(0, y, 0)); };
const WP = o => { o.updateWorldMatrix(true, false); return o.getWorldPosition(V()); };
const poseHulk = (r, t0) => { const h = ACT.hulk.f; h.pose({ ...W3(r), t: t0 }); if (r.vis === false) return; h.head.rotation.x = r.nodH || 0; h.head.rotation.y = r.look || 0; h.arms[0].rotation.z = -(r.spread || 0); h.arms[1].rotation.z = r.spread || 0; };
// ---- the plates of the armor: [piece, when it comes off, where it lands]
const HF1 = [['chest', T.core, 14, 5], ['sh0', T.core + .05, 46, 6], ['belly', T.beam + 1, 32, 14], ['sh1', T.rip, 58, 8], ['up0', T.rip + .04, 48, -2], ['fo0', T.giant + .7, 52, 8], ['ha0', T.giant + .7, 40, 12], ['th1', T.giant + 1.1, 16, 9]];
const PIECES = []; { const S = suit.parts, seen = new Set(HF1.map(a => a[0])); HF1.forEach(([k, t, x, z]) => S[k].forEach((m, i) => PIECES.push({ m, t, x: x + i * .4, z: z + i }))); let i = 0; const rest = [...Object.entries(S).filter(([k]) => !seen.has(k)).flatMap(([, v]) => v), ...suit.F]; rest.filter((m, j) => rest.indexOf(m) === j && !S.tag.includes(m) && !S.core.includes(m)).forEach(m => { i++; const a = i * 2.4, r = 6 + (i % 5) * 3.4; PIECES.push({ m, t: FALLT + (i % 6) * .05, x: m === S.torso[0] ? 24 : HX + Math.cos(a) * r * 1.6, z: m === S.torso[0] ? -16 : -14 + Math.sin(a) * r * .5 }); }); }
PIECES.forEach((o, i) => { o.c = o.m.clone(); o.c.visible = false; o.c.castShadow = true; scene.add(o.c); o.ax = V(Math.sin(i * 3.1), Math.cos(i * 1.7), Math.sin(i * 5.3)).normalize(); });
let pieceReady = false; const QA = new THREE.Quaternion();
function readyPieces() { pieceReady = true; const done = {}; PIECES.forEach(o => { const tt = q(Math.min(o.t, FALLT - .02)); if (done.t !== tt) { poseHulk(actorPose('hulk', tt), tt); ACT.hulk.f.root.updateMatrixWorld(true); done.t = tt; } o.p0 = V(); o.q0 = new THREE.Quaternion(); o.s0 = V(); o.m.matrixWorld.decompose(o.p0, o.q0, o.s0); const g = o.m.geometry.parameters || {}, flat = g.height > 1.4 * (g.width || 9), hh = (flat ? g.depth || g.width : g.height || g.radius * 2 || 1.5) / 2; o.q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(flat ? PI / 2 : 0, o.x * 2.1, 0, 'YXZ')); o.p1 = N(o.x, o.z, hh * HS + .25); }); }

// ============ state ============
const LOOK = { yard: ['#fff4e0', 2.6, 3.0, .6, .5], party: ['#ffd0e8', 1.9, 2.6, .5, .75], meadow: ['#fff4e0', 2.7, 3.0, .6, .5], cockpit: ['#e8fff0', 2.4, 3.1, .7, 1], wreck: ['#ffd8b0', 2.2, 2.6, .52, .5] };
const MH = () => WP(mech.head), isParty = t => t > PP[31] && !inn(t, PP[32], PP[33]);
const drawBeams = (t0, pn) => {
  BM.forEach(b => b.visible = false); const pw = (a, b, e = .12) => up(t0, a, a + .08) * (1 - up(t0, b - e, b)), on = (i, A, B, a, b, k = 1) => { if (inn(t0, a, b)) BM[i].update(A(), B(), k * pw(a, b), t0); }, RH = () => handOf('ricky', 1, -1.6), DH = () => handOf('dad', 1, -1.6), CH = (x = 0, y = 0) => () => HB(x, 10.6 + y, 2.8), M = (x = 0, y = 0) => () => MH().add(V(x, y, 0));
  if (pn === 'yard') { on(0, RH, CH(-.6), T.beam, T.beam + 2.8, 1.2); on(1, DH, CH(.6, .4), T.beam + .2, T.beam + 2.8, 1.2); on(7, RH, CH(), T.giant, FALLT + .4, 1.2); if (inn(t0, T.hack + .1, T.hack + 2)) BM[2].update(handOf('iron', 1, -1), MH(), .7 * pw(T.hack + .1, T.hack + 2), t0); }
  if (pn === 'wreck') { T.ten10.forEach((x, i) => { if (inn(t0, x, x + .3)) BM[[0, 3, 4, 5][i % 4]].update(RH(), MH().add(V((i % 3 - 1) * 2, (i % 4) * 1.5 - 2, 0)), pw(x, x + .3, .1) * (i % 4 ? 1.8 : 1), t0); }); on(6, () => MO2('toast'), M(0, -1), T.toast, PP[27] - .1, 2);
    const a = T.sp, S = [['dad', 1], ['goku', 3], ['opm', 4]]; S.forEach(([n, i], j) => on(i, () => handOf(n, 1, -1), M(j - 1, j - 1), a + .5 + j * .15, T.snake - .1, 1.2)); const e = T.every2 - .1; [['ricky', 0], ['dad', 1], ['goku', 3], ['opm', 4], ['gon', 5]].forEach(([n, i], j) => on(i, () => handOf(n, 1, -1.4), M((j % 3) - 1, j - 2), e + j * .06, T.down + .2, 1.2)); on(6, () => MO2('toast'), M(0, -2), e, T.down + .2, 1.6); }
};
const MO2 = n => { const f = ACT[n].f, o = f.head || f.root; o.updateWorldMatrix(true, false); return f.head ? o.localToWorld(V(0, .6, 1.8)) : o.localToWorld(V(0, 5, 3)); };
let SEATQ = new THREE.Quaternion();
function state(t0) {
  const t = q(t0), st = shotAt(t0), pn = pl(t0), yd = pn === 'yard', wr = pn === 'wreck', ck = pn === 'cockpit', pa = yd && isParty(t0), [kc, ki, sk, env, hl] = LOOK[pa ? 'party' : pn], R0 = ACT.ricky.f.root.position, D0 = ACT.dad.f.root.position; if (!pieceReady) readyPieces();
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = sk; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  Object.entries(SETS).forEach(([k, g]) => g.visible = k === pn); blue.visible = yd && !pa || pn === 'meadow'; night.visible = pa; smoke.visible = wr; dark.visible = ck; DESK.forEach(o => o.visible = false);
  if (yd) { yard.set(t0, pa); shop.visible = inn(t0, PP[2], PP[8]); if (shop.visible) shop.set(t0); tower.visible = !(shop.visible || inn(t0, PP[32], PP[33])); cracks.set(t0 < 200 && t0 > T.punch ? up(t0, T.punch, T.punch + .5) : 0); track.visible = inn(t0, PP[32], T.battle - .15); disco.visible = pa; if (pa) disco.set(t0, up(t0, PP[31], PP[31] + .5)); cans.forEach((c, i) => { c.visible = inn(t0, T.battle - .15, PP[33]); c.tilt.scale.y = 1 - .25 * Math.abs(Math.sin(t0 * 6 + i * 1.6)); }); cakes.forEach(c => { c.visible = pa; c.set(t0, 1); }); const g = t0 > 200 ? eo(clamp(seg(t0, T.rebuild - .05, T.rebuild + .8), 0, 1)) : 1; yard.scale.y = tower.scale.y = lerp(.03, 1, g) + .12 * pulse(t0, T.rebuild + .4, .5); const qk = inn(t0, T.punch, T.punch + 2.2) || inn(t0, T.smack, T.wreck) ? 1 : 0; tower.rotation.z = Math.sin(t0 * 31) * .04 * qk + (inn(t0, T.smack, T.wreck) ? .5 * up(t0, T.smack + .2, T.wreck) : 0); }
  if (ck) cock.set(t0, { err: t0 < T.fixE + .3 ? 1 : 0, hot: 1 - up(t0, T.fixG + .4, T.fixG + 1.2), press: pulse(t0, T.press - .08, .5), ok: t0 > T.press ? 1 : 0 });
  if (wr) hbits.set(seg(t0, T.hbits, T.hbits + 1.1));
  // what they wear
  tech.set(1, t0); pack.visible = t0 < PP[2] || t0 > T.pack - .4; pack.set(t0); boost.set(t0 < PP[2] ? 1 : up(t0, T.boost - .1, T.boost + .8), t0); heavyD.set(t0 < PP[2] ? 0 : t0 > T.dadA ? 2 * up(t0, T.dadA, T.dadA + .8) : 0);
  // the cast
  ['ricky', 'iron'].forEach(n => ACT[n].f.root.rotation.set(0, 0, 0));
  Object.entries(ACT).forEach(([n, a]) => { const r = actorPose(n, t); if (a.type === 'hulk') return poseHulk(r, t0); a.f.pose({ ...W3(r), t: t0, blink: r.blink || (blink(t, a.k) && a.type === 'fig') }); });
  { let v = false; if (yd && inn(t0, T.spid, PP[8])) { v = true; const u = up(t0, T.spid, T.spid + .5); sps.position.copy(N(8, 15, (1 - u) * 12)); sps.rotation.y = -.5; sps.scale.setScalar(.95); } if (pa || yd && inn(t0, T.battle, PP[33])) { v = true; sps.position.copy(N(-37, 21)); sps.rotation.y = .6; sps.scale.setScalar(.85); } if (yd && inn(t0, PP[32], T.battle - .15)) { v = true; sps.position.copy(N(rx('sps', t0), LANE(3) - 25.2 + 6.3)); sps.position.z = N(0, LANE(0)).z; sps.rotation.y = PI / 2; sps.scale.setScalar(.8); } sps.visible = v; if (v) sps.set(t); }
  // the mech
  { const m = pn === 'yard' || wr ? mechAt(t) : null; mech.root.visible = !!m; if (m) { mech.draw(i => m.P[i], m.s, t0, { hack: m.hack || 0, open: clamp(m.open || 0, 0, 1), glitch: m.glitch || 0 }); mech.root.updateMatrixWorld(true); const seat = (n, k = .46) => { const f = ACT[n].f; f.pose({ ...W3({ x: 0, z: 0, y: 0, ry: 0, armL: [-1.3 + Math.sin(t * 13) * .15, 0], armR: [-1.3 - Math.sin(t * 13) * .15, 0], legs: [-1.3, -1.3], look: Math.sin(t * 3) * .3 }), t: t0 }); f.root.position.copy(mech.seat.getWorldPosition(V())); mech.seat.getWorldQuaternion(f.root.quaternion); f.root.scale.setScalar(k * m.s); f.root.visible = true; }; if (riding(t) && !m.dance) seat('ricky'); if (m.hack > .4 && t0 > PP[25] || wr && t0 < T.shook) seat('iron'); } }
  // the giant suit
  const hv = yd && ACT.hulk.f.root.visible; dress.set(t0, hv); crk.set(t0, { gone: !hv || t0 > T.core, hole: 0, sockets: 0, cracks: 0, sparks: 0 });
  PIECES.forEach(o => { const off = t0 >= o.t; o.m.visible = !off; const v = yd && off && t0 < T.wreck; o.c.visible = v; if (!v) return; const e = clamp((t0 - o.t) / 1.25, 0, 1); o.c.scale.copy(o.s0); QA.setFromAxisAngle(o.ax, (1 - e) * 11 * Math.min(1, e * 6)); o.c.quaternion.copy(o.q0).slerp(o.q1, e).premultiply(QA); o.c.position.copy(o.p0).lerp(o.p1, e); o.c.position.y += Math.sin(e * PI) * 12; if (e >= 1) { const w = t0 - o.t - 1.25; o.c.position.y += Math.abs(Math.sin(w * 9)) * Math.max(0, .5 - w) * 2.4; } }); suit.core.visible = t0 < T.rip; suit.lt.emissiveIntensity = 1.8 + .6 * Math.sin(t0 * 7); suit.core.material.emissiveIntensity = 1.1 + .4 * Math.sin(t0 * 8);
  coreH.visible = yd && inn(t0, T.rip, PP[23]); if (coreH.visible) { coreH.position.copy(mech.P[SEG - 1]).add(V(0, 1.6, 2)); coreH.set(t0, .5); }
  // Ricky's core, Dad's core and the homing beam
  { let c = null, k = 1.3; if (yd && (inn(t0, T.beam - .6, T.beam) || inn(t0, T.fire - .1, T.homing - .3))) c = handOf('ricky', 1, -1.9); core.visible = !!c; if (c) { core.position.copy(c); core.scale.setScalar(k + .3 * Math.sin(t0 * 14)); core.set(t0, .5); } coreD.visible = yd && inn(t0, T.beam - .4, T.beam + .2); if (coreD.visible) { coreD.position.copy(handOf('dad', 1, -1.9)); coreD.scale.setScalar(1.3); coreD.set(t0, .5); } }
  if (yd && inn(t0, T.homing - .35, T.giant + .1)) { const p = crv([handOf('ricky', 1, -1.6), N(6, 26, 14), N(34, 20, 26), N(54, 4, 34), N(40, -18, 48), N(8, -14, 40), N(-14, 4, 30), N(-4, 18, 18), N(10, 10, 18), HB(0, 10.6, 3)]); comet.draw(p, clamp(seg(t0, T.homing - .35, T.giant), 0, 1), .16, 1, t0); } else comet.visible = false;
  drawBeams(t0, pn);
  // sucking up the power of every country, and giving it back
  { const s = yd && inn(t0, T.suck - .1, T.suck + 2.9), k = s ? up(t0, T.suck - .1, T.suck + .3) * (1 - up(t0, T.suck + 2.5, T.suck + 2.9)) : 0; sucks.forEach((o, i) => { if (!s) return o.visible = false; o.draw(HA(i, -10), N(i ? 42 : 24, 21, 4), k, t0, 9); }); CO.forEach((c, i) => { const [x, z] = TM['t_' + c], b = FLAGT(c); let u = 0, a, e; if (s) { u = clamp(seg(t0, T.suck + i * .12, T.suck + 1.9 + i * .12), 0, 1); a = j => N(x + (hash(j * 3) - .5) * 3, z, 1 + hash(j) * 7); const h = HA(i < 4 ? 0 : 1, -10); e = () => h; } else if (yd && inn(t0, b - .5, b + 1.2)) { u = clamp(seg(t0, b - .5 + (i % 4) * .06, b + 1 + (i % 4) * .06), 0, 1); const h = HB(0, 11, 3); a = () => h; e = j => N(x + (hash(j * 3) - .5) * 2, z, 2 + hash(j) * 4); } orbs[i].draw(u, a || (() => V()), e || (() => V()), t0, 7); }); }
  // dynamite, and the big booms
  dyns.forEach((d, i) => { const a = i / 8 * PI * 2 + .39, v = yd && inn(t0, T.dyn, T.boom); d.visible = v; if (!v) return; const u = up(t0, T.dyn + i * .06, T.dyn + .35 + i * .06); d.position.copy(N(Math.cos(a) * 8, 13 + Math.sin(a) * 5.6, .4 + (1 - u) * 14)); d.rotation.y = i; d.scale.setScalar(.95); d.set(t0, clamp(seg(t0, T.dyn + .8, T.boom), 0, 1)); });
  { let s = 0, p = N(0, 13, 6); if (yd && inn(t0, T.boom, T.boom + .9)) s = 17 * eo(seg(t0, T.boom, T.boom + .35)) * (1 - up(t0, T.boom + .45, T.boom + .9)); if (yd && inn(t0, T.core, T.core + .6)) { p = HB(0, 10.6, 4); s = 7 * Math.sin(seg(t0, T.core, T.core + .6) * PI); } if (yd && inn(t0, T.giant + .2, FALLT + .7)) { p = HB(0, 10.6, 4); if (t0 > FALLT) p = N(HX - 4, HZ + 4, 22); s = 2 + 3 * seg(t0, T.giant, FALLT) + (t0 > FALLT ? 14 * Math.sin(seg(t0, FALLT, FALLT + .7) * PI) : 0); } if (yd && inn(t0, T.smack, T.wreck)) { p = N(-4, 16, 5); s = 5 + 24 * eo(seg(t0, T.smack, T.smack + 1)) * (t0 < T.smack + .6 ? .5 : 1) * up(t0, T.smack, T.wreck); } if (wr && inn(t0, T.down + .5, T.down + 1)) { p = N(8, 8, 4); s = 6 * Math.sin(seg(t0, T.down + .5, T.down + 1) * PI); } sun.visible = s > .05; sun.position.copy(p); sun.scale.setScalar(Math.max(.01, s)); }
  // the numbers of the hack
  code.forEach((m, i) => { const v = yd && inn(t0, T.hack + .1, T.hack + 2); m.visible = v; if (!v) return; const u = (t0 * 1.1 + i / 16) % 1, a = handOf('iron', 1, -1), b = MH(); m.position.copy(a).lerp(b, u).add(V(Math.sin(i * 2 + t0 * 4) * 1.6, Math.cos(i * 3 + t0 * 3) * 1.6, .6)); m.rotation.set(0, 0, Math.sin(i + t0 * 3) * .3); });
  // foam balls in the friendly battle
  { const v = yd && inn(t0, T.battle - .1, PP[33]); foam.visible = v; if (v) { for (let i = 0; i < FN; i++) { const s = i % 2 ? 1 : -1, u = (t0 * (.75 + hash(i) * .4) + hash(i + 9)) % 1; MO.position.copy(N(s * lerp(24, -24, u), 19 - hash(i + 40) * 20, 6 + Math.sin(u * PI) * (6 + hash(i + 3) * 11))); MO.scale.setScalar(.7 + hash(i + 5) * .5); MO.updateMatrix(); foam.setMatrixAt(i, MO.matrix); } foam.instanceMatrix.needsUpdate = true; } }
  // sparks
  { let on = false; const mm = mech.root.visible ? mechAt(t) : null; for (let i = 0; i < MN; i++) { let s = 0, v = V(0, -500, 0); const h1 = hash(i * 3 + 1), h2 = hash(i * 7 + 5); if (yd && (inn(t0, T.pack, PP[5] - .3) && t0 < T.dyn || inn(t0, T.except1, PP[13]))) { on = true; const u = (t0 * .7 + h1) % 1, a = h2 * PI * 2 + t0 * 2; v = R0.clone().add(V(Math.sin(a) * 5, u * 13 - .5, Math.cos(a) * 5)); s = (1 - u) * .8; } else if (yd && (inn(t0, T.huge, T.huge + 1.4) || inn(t0, T.grow[0] - .2, T.charge))) { on = true; const u = (t0 * .9 + h1) % 1, a = h2 * 6.28 + t0 * 3, r = 22 * (1 - u); v = N((t0 > 100 ? -10 : 5) + Math.cos(a) * r, (t0 > 100 ? -2 : -17) + Math.sin(a) * r, h1 * 26); s = u * 1.3; } else if (yd && inn(t0, T.fuse, T.same)) { on = true; const u = (t0 * .9 + h1) % 1, a = h2 * 6.28 + t0 * 5; v = N(HX + Math.cos(a) * 18 * (1 - u), HZ + Math.sin(a) * 14 * (1 - u), h1 * 30); s = u * 1.2; } else if (yd && inn(t0, T.rebuild, T.rebuild + 2.4)) { on = true; const u = (t0 * .8 + h1) % 1, a = h2 * 40; v = N(Math.cos(a) * 60, Math.sin(a * 1.7) * 30, u * 34); s = Math.sin(u * PI) * 1.4; } else if (mm && mm.sparks && i < 60) { on = true; const f = Math.floor(t0 * 14) + i; v = mm.P[Math.floor(hash(f) * SEG)].clone().add(V((hash(f + 1) - .5) * 7, (hash(f + 2) - .5) * 7, 3)); s = hash(f + 3) * 1.1; } mote(i, v, s); } motes.visible = on; motes.instanceMatrix.needsUpdate = true; }
  { let k = 0, d = 0; if (yd) { k = inn(t0, T.inf, PP[5] - .4) && t0 < T.dyn ? .6 : inn(t0, T.except1, PP[13]) ? .8 : inn(t0, T.fire, FALLT) ? .5 : 0; d = inn(t0, T.dadA + .6, T.horse) ? .5 : 0; } if (wr) k = inn(t0, PP[26], T.toast) || inn(t0, T.every2, T.down) ? .5 : 0; [auraR, auraR2].forEach(a => { a.set(t0, k); a.position.copy(R0).add(V(0, 4, 0)); }); auraD.set(t0, d); auraD.position.copy(D0).add(V(0, 4, 0)); }
  { streak.set(0, 1); let s = null; if (yd && inn(t0, T.surv - 1, T.surv)) s = R0.clone().add(V(0, 8.4, 0)); if (mech.root.visible && (inn(t0, T.slam[2], T.grab) || inn(t0, T.hit, PP[20] + .4) || wr && inn(t0, T.down + .6, T.shook))) { s = MH().add(V(0, 5, 0)); } stars.visible = !!s; if (s) { stars.position.copy(s); stars.scale.setScalar(t0 > 60 ? 1.8 : 1); stars.rotation.y = t0 * 5; } dizzyS.forEach((s, i) => { const n = ['iron', 'cap', 'bat', 'dc1'][i], d = yd && inn(t0, FALLT + 1.2, i ? T.smack : T.nope - .5) || wr && i === 0 && t0 > T.shook + 1.5; s.visible = !!d; if (d) { s.position.copy(ACT[n].f.root.position).add(V(0, n === 'cap' ? 9.6 : 7.8, 0)); s.rotation.y = t0 * 5 + i; } }); }
  { const CT = [T.reveal, T.party + .3, T.see + .4]; blasts.forEach((b, i) => b.update(t0, CT[i], yd && t0 < [PP[9], PP[32], 1e4][i] ? 1e4 : 0, Nc([0, -26, 20][i], 6, 0), V([0, .45, -.35][i], 1.05, 0))); }
  { let c = '#fff0d0', v = 60, p = Nc(0, 18, 18); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (yd) { v = 90; F(T.pack, PP[4], '#d86aff', 200, Nc(4, 12, 6)); F(T.boom, T.boom + .9, '#ffb84a', 1200, Nc(0, 18, 22)); F(T.reveal, T.reveal + 1, '#8dffb0', 400, Nc(0, 24, 20)); F(T.fuse, T.same + .5, '#ffd8a0', 480, Nc(14, 24, 14)); F(T.suck, T.suck + 2.8, '#7ff0ff', 420, Nc(26, 16, 14)); T.grow.forEach(x => F(x, x + .4, '#8dffb0', 700, Nc(-8, 22, 18))); F(T.core, T.core + .7, '#ffd23a', 1200, Nc(12, 26, 14)); F(T.beam, T.beam + 2.8, '#f0c0ff', 560, Nc(6, 22, 16)); F(T.some, T.some + 1.6, '#ffffff', 300, Nc(26, 16, 26)); F(T.all, T.all + 1.6, '#ffffff', 400, Nc(30, 16, 26)); T.slam.forEach(x => F(x, x + .12, '#ffe0a0', 420, Nc(-6, 14, 30))); F(T.hit, T.hit + .4, '#ffe0a0', 700, Nc(-8, 18, 28)); F(T.rip, T.rip + .8, '#ffb03a', 800, Nc(8, 28, 12)); F(T.giant, FALLT + .8, '#ecb0ff', 900, Nc(8, 24, 14)); F(T.hack, T.hack + 2, '#ff5a4a', 420, Nc(0, 14, 16)); F(T.smack, T.wreck, '#fff0c0', 1300, Nc(-4, 22, 24)); if (pa) { c = ['#ff6a8a', '#7ff0ff', '#ffd23a', '#c86aff'][Math.floor(t0 * 3.7) % 4]; v = 380; p = Nc(0, 24, 22); } }
    if (ck) { const f = t0 < T.fixG + .8, b = Math.floor(t0 * 5) % 2; c = f ? '#ff4a3a' : '#a8ffc8'; v = f ? (b ? 520 : 160) : 260; p = Nc(0, 20, 12); } if (wr) { v = 160; c = '#ffb07a'; p = Nc(-6, 24, 26); T.ten10.forEach((x, i) => F(x, x + .14, ['#d86aff', '#7ab0ff', '#ffe07a', '#7dff7a'][i % 4], 560, Nc(4, 20, 14))); F(T.toast, PP[27] - .1, '#ff8a3a', 620, Nc(4, 18, 14)); F(T.every2, T.down, '#ffffff', 700, Nc(6, 20, 14)); } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s), C = (dx = 0, dy = 0) => N(14 + dx, 2, 23 + dy);
  for (let i = 0; i < 7; i++) pf(T.upg - 2 + i * .55, N([-36, 40, 18][i % 3] + i, [10, 6, -8][i % 3], 6), 8, '#ffd23a', .9); pf(T.pack, N(0, 13, 5), 18, '#d86aff', 1.4); pf(T.boost + .4, N(0, 14, 4), 20, '#ffd23a', 1.4); for (let i = 0; i < 10; i++) pf(T.boom + i * .04, N(Math.cos(i * .9) * 9, 13 + Math.sin(i * .9) * 6, 2 + (i % 4) * 4), 22, ['#ffffff', '#ffd23a', '#ff8a3a', '#ff5a3a'][i % 4], 2.8); for (let i = 0; i < 9; i++) pf(T.boom + .55 + i * .12, N(Math.cos(i * 1.7) * 6, 13 + Math.sin(i * 1.7) * 5, 2 + (i % 3) * 3), 16, i % 2 ? '#5a5a62' : '#8a8a92', 2.4);
  pf(T.dadA + .3, N(0, 15, 4), 20, '#ffb02a', 1.4); pf(T.horse + .6, N(11, 15, .5), 12, '#e8d8b0', 1.2); for (let i = 0; i < 7; i++) pf(T.biome + i * .5, N(-30 + i * 7, 11, .6), 8, '#e8d8b0', 1); pf(T.spid + .45, N(8, 16, .8), 18, '#ffffff', 1.5); [0, 1, 2].forEach(i => pf(T.reveal - 1.4 + i * .4, N(20 - i * 14, -30, 6), 14, '#e8d8b0', 1.8)); pf(T.reveal, N(20, -44, 30), 26, '#8dffb0', 2.6); for (let i = 0; i < 8; i++) pf(T.huge + .3, N(5 + Math.cos(i * .8) * 17, -15 + Math.sin(i * .8) * 14, .8), 14, '#8dffb0', 2.2); pf(T.iron + .6, N(12, 12, .5), 14, '#ffb07a', 1.4);
  Object.values(HERO).forEach(([x, z], i) => i && pf(PP[10] + .4 + i * .1, N(x, z + 1, .5), 10, i % 2 ? '#8ab8ff' : '#ffb07a', 1.4)); for (let i = 0; i < 5; i++) pf(T.fuse + .75 + i * .05, N(HX, HZ + 4, 4 + i * 5), 20, ['#ffd23a', '#7dff7a', '#ff9af0', '#7ff0ff', '#ff9a6a'][i], 2.4); for (let i = 0; i < 8; i++) pf(T.same + .1, N(HX + Math.cos(i * .8) * 14, HZ + 4 + Math.sin(i * .8) * 10, .8), 14, '#d8e0f0', 2.4);
  for (let i = 0; i < 12; i++) pf(T.punch + i * .06, N(8 + Math.cos(i * 2.4) * i * 3.4, 8 + Math.sin(i * 2.4) * i * 2.2, .8), 16, i % 2 ? '#c8a878' : '#8a7a5a', 2.2); T.grow.forEach((x, i) => pf(x, N(-10, 10, 4 + i * 5), 20, '#8dffb0', 1.8 + i * .4)); pf(T.jump + .5, N(-8, 9, 7), 16, '#8dffb0', 1.5); pf(T.jump + 1, N(-8, 9, 7), 16, '#ffd23a', 1.5); pf(T.core, C(), 44, '#ffd23a', 3.2); pf(T.core + .08, C(2, 3), 30, '#ffffff', 3); pf(T.core + .2, C(-2, -3), 26, '#8dffb0', 2.6); pf(T.out + .8, N(-5, 19, .5), 12, '#e8d8b0', 1.3); [.4, .9, 1.4, 1.9, 2.4].forEach((x, i) => pf(T.beam + x, C(i % 2 * 2 - 1, i % 3 - 1), 18, i % 2 ? '#7ff0ff' : '#e8a0ff', 2)); pf(T.fight + .1, C(), 26, '#ffffff', 2.4);
  T.slam.forEach((x, i) => { pf(x, N(-4 - (i % 3) * 5, 20 + (i % 3) * 3, .8), 16, '#e8d8b0', 2); pf(x + .02, N(-10, 24, 3), 8, ['#ffd23a', '#ff8a7a'][i % 2], 1.6); }); for (let i = 0; i < 9; i++) pf(T.hit + i * .02, N(-46 + i * 6, 18, .8), 16, i % 2 ? '#e8d8b0' : '#ffffff', 2.4); for (let i = 0; i < 9; i++) pf(PP[20] + .5 + i * .3, N(-6 + 24 * Math.cos(i * 1.4), 8, 14 + 8 * Math.sin(i * 2)), 10, i % 2 ? '#5a5a62' : '#ffb02a', 1.6); for (let i = 0; i < 14; i++) pf(T.err[0] + .3 + i * .5, N(-19 + (i % 3 - 1) * 3, 0, 9 + i % 4 * 2), 10, i % 2 ? '#ffffff' : '#d8d8e0', 1.4); pf(T.fixE + .3, N(-7, -8, 11), 20, '#7dff9a', 1.8); pf(T.fixG + .5, N(-19, 2, 6), 24, '#ffffff', 2); pf(T.press + .02, N(11.5, 3, 7), 24, '#7dff9a', 1.8); pf(T.incore, C(), 24, '#ffd23a', 2.2); pf(T.rip, C(), 44, '#ff9a2a', 3.2); pf(T.rip + .1, C(-3, 4), 26, '#ffffff', 2.8);
  [.2, .6, 1, 1.4].forEach((x, i) => pf(T.giant + x, C(i % 2 * 3 - 1.5, i % 3 * 2 - 2), 22, i % 2 ? '#ffffff' : '#e8a0ff', 2.4)); for (let i = 0; i < 10; i++) pf(FALLT + i * .06, N(HX - 8 + (i % 4) * 6, HZ + 8, 4 + i * 3), 24, ['#ffd23a', '#ffb0ff', '#ffffff', '#7ff0ff'][i % 4], 3); for (let i = 0; i < 14; i++) pf(T.smack + i * .05, N(-4 + Math.cos(i * 2.4) * i * 2.6, 14 + Math.sin(i * 2.4) * i * 1.8, 1 + (i % 4) * 3), 20, ['#ffffff', '#ffd23a', '#c8a878', '#ff7a5a'][i % 4], 2.8); for (let i = 0; i < 8; i++) pf(T.wreck + .1 + i * .15, N(-40 + i * 12, -10 + (i % 3) * 10, 1.5), 12, i % 2 ? '#9a8a78' : '#c8b8a0', 2); for (let i = 0; i < 4; i++) pf(T.hbits + i * .05, N(-17, 14, 3 + i * 2), 20, ['#ffffff', '#5ae8ff', '#ffd23a', '#9a8a78'][i], 2);
  const M = (dx = 0, dy = 0) => N(6 + dx, -1, 20 + dy); T.ten10.forEach((x, i) => pf(x + .06, M(i % 3 * 2 - 2, i % 4 * 1.5 - 2), 12, ['#e8a0ff', '#7ab0ff', '#ffe07a', '#7dff7a'][i % 4], 1.7)); for (let i = 0; i < 6; i++) pf(T.toast + .3 + i * .4, M(i % 3 - 1, i % 2 * 2 - 1), 16, i % 2 ? '#ff8a3a' : '#ffd23a', 1.9); for (let i = 0; i < 6; i++) pf(T.sp + .5 + i * .2, M(i % 3 * 3 - 3, i % 2 * 4 - 2), 16, ['#7ff0ff', '#ffd23a', '#ffffff'][i % 3], 1.8); pf(T.snake + 1, N(5, 2, 12), 26, '#7cd84f', 2); for (let i = 0; i < 10; i++) pf(T.ooc + .4 + i * .45, N(10 + 20 * Math.cos(i * 1.4), 4, 16 + 7 * Math.sin(i * 2)), 10, i % 2 ? '#5a5a62' : '#ff7a5a', 1.6); for (let i = 0; i < 7; i++) pf(T.every2 + .2 + i * .4, M(i % 3 * 3 - 3, i % 2 * 4 - 2), 18, ['#ffffff', '#e8a0ff', '#7ff0ff', '#ffd23a'][i % 4], 2.2); for (let i = 0; i < 8; i++) pf(T.down + .55 + i * .02, N(-26 + i * 7, 9, .8), 18, i % 2 ? '#c8b8a0' : '#ffffff', 2.4); pf(T.shook, N(20, 9, 6), 26, '#ffd23a', 2); pf(T.shook + 1.5, N(8, 18, .5), 14, '#c8b8a0', 1.4);
  for (let i = 0; i < 12; i++) pf(T.rebuild + .1 + i * .08, N(-55 + i * 10, -20 + (i % 4) * 11, 2 + (i % 3) * 5), 14, RC8[i % 7], 2); [.3, .9, 1.7, 2.5, 3.6, 4.7, 5.8].forEach((x, i) => pf(T.party + x, N([-34, 30, 0, -20, 24, -40, 44][i], -24, 32 + (i % 3) * 4), 26, RC8[i % 7], 2.6)); for (let i = 0; i < 9; i++) pf(T.battle + i * .33, N((i % 2 ? 1 : -1) * (12 + i), 14, 8), 12, RC8[i % 7], 1.6); [.4, 1.5, 2.6, 4, 5.4].forEach((x, i) => pf(T.see + x, N([-30, 28, -8, 38, -40][i], -24, 34), 26, RC8[i % 7], 2.6)); pf(T.battle - .3, N(41, 12, 6), 22, '#ffd23a', 2);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 7.8)); pos = Nc(40, 44, 100).lerp(Nc(0, 11, 52), w); look = Nc(0, 10, -14).lerp(Nc(0, 11.6, -6), w); fov = 54; span = 100; focus = Nc(0, 7, 8); aper = 3; break; }
    case 'shop': S(Nc(-34, 15, 48), Nc(-14, 14, 50), Nc(-16, 8, 2), Nc(2, 9, -2), 58, Nc(-6, 6, 10), 2.5, 92); break;
    case 'pieces': S(Nc(-16, 13, 38), Nc(8, 12, 34), Nc(-4, 7, -10), Nc(-2, 8, -12), 56, Nc(-3, 6, -4), 3, 78); break;
    case 'pack': S(Nc(7, 9, 33), Nc(5, 7.6, 24), Nc(.6, 6.4, 12), Nc(.2, 6, 13), 50, Nc(0, 5, 14), 5, 58); break;
    case 'never': S(Nc(-3, 8, 28), Nc(-2, 8, 31), Nc(0, 6.8, 12), Nc(1, 6.8, 12), 50, Nc(0, 6, 14), 5, 62); break;
    case 'boost': S(Nc(-6, 7, 32), Nc(3, 7, 25), Nc(0, 6.6, 12), Nc(0, 6.4, 12), 50, Nc(0, 6, 13), 5, 60); break;
    case 'dyn': S(Nc(2, 11, 38), Nc(-2, 8.4, 31), Nc(0, 6, 11), Nc(0, 6, 12), 54, Nc(0, 5, 14), 4, 68); break;
    case 'boom': S(Nc(0, 13, 50), Nc(0, 14, 58), Nc(0, 11, 6), Nc(0, 13, 4), 56, Nc(0, 9, 12), 3, 84); shake = sk([T.boom], .8, 2.6); break;
    case 'surv': S(Nc(0, 8, 40), Nc(0, 7.4, 28), Nc(0, 7, 11), Nc(0, 7, 12), 50, Nc(0, 6, 13), 4, 62); break;
    case 'dadarm': S(Nc(7, 7.4, 34), Nc(1, 7.4, 27), Nc(1, 6.8, 11), Nc(0, 6.6, 12), 52, Nc(0, 6, 14), 5, 62); break;
    case 'horse': S(Nc(-2, 8, 39), Nc(1, 8, 36), Nc(5, 6.6, 10), Nc(6, 6.6, 11), 54, Nc(6, 6, 13), 4, 68); break;
    case 'biome': S(Nc(-26, 9, 44), Nc(18, 9, 42), Nc(-28, 8.4, 6), Nc(18, 8.4, 6), 56, Nc(lerp(-28, 18, u), 7, 10), 3.5, 78); break;
    case 'spidey': S(Nc(-3, 9, 40), Nc(2, 8, 36), Nc(-1, 6.6, 10), Nc(3, 5.6, 12), 54, Nc(2, 5, 14), 4, 70); break;
    case 'spider2': S(Nc(11, 6.4, 34), Nc(6, 7, 33), Nc(5, 4.8, 12), Nc(2, 5.8, 12), 52, Nc(4, 5, 15), 4.5, 62); break;
    case 'reveal0': S(Nc(-7, 8.6, 38), Nc(-4, 9, 42), Nc(-5, 7.4, 8), Nc(-2, 11, 0), 54, Nc(-7, 6, 15), 4, 76); shake = t > T.reveal - 1.5 ? .5 : 0; break;
    case 'reveal': S(Nc(-6, 9, 60), Nc(-10, 12, 62), Nc(6, 28, -30), Nc(-14, 16, 0), 60, Nc(-4, 14, 6), 2, 112); shake = .3; break;
    case 'fast': S(Nc(0, 15, 74), Nc(-4, 15, 76), Nc(4, 18, 0), Nc(0, 18, 0), 60, Nc(0, 14, 8), 1.8, 116); break;
    case 'huge': S(Nc(-6, 10, 56), Nc(-3, 9, 66), Nc(3, 11, -6), Nc(3, 17, -10), 60, Nc(2, 9, 10), 2.2, 100); shake = sk([T.huge + .3], .6, 1.6); break;
    case 'iron': S(Nc(-6, 9, 46), Nc(-2, 8.6, 38), Nc(6, 9, 6), Nc(7, 7.4, 9), 54, Nc(8, 6, 12), 4, 74); shake = sk([T.iron + .6], .3, .6); break;
    case 'iron2': S(Nc(4, 8, 32), Nc(6, 7.6, 28), Nc(10, 7, 10), Nc(11, 7, 10), 50, Nc(11, 6, 12), 5, 60); break;
    case 'fuse': S(Nc(12, 12, 48), Nc(6, 13, 62), Nc(28, 9, -2), Nc(18, 13, -8), 58, Nc(22, 9, 0), 2.6, 96); shake = t > T.fuse + .5 ? .5 : .2; break;
    case 'same': S(Nc(-4, 10, 66), Nc(-10, 11, 72), Nc(14, 19, -8), Nc(10, 19, -8), 60, Nc(14, 15, 0), 2, 110); shake = sk([T.same + .1], .6, 2.4); break;
    case 'punch': S(Nc(-14, 13, 64), Nc(-10, 14, 68), Nc(8, 14, 0), Nc(6, 11, 2), 58, Nc(4, 9, 8), 2.2, 106); shake = inn(t, T.punch, T.punch + 2.4) ? 1.9 * (1 - seg(t, T.punch, T.punch + 2.6)) : 0; break;
    case 'suck': S(Nc(8, 15, 66), Nc(16, 15, 64), Nc(24, 15, -2), Nc(28, 14, 0), 60, Nc(28, 10, 12), 2.2, 106); shake = t > T.suck ? .45 : 0; break;
    case 'except': S(Nc(-10, 9, 44), Nc(-9, 8.4, 36), Nc(-9, 7.4, 8), Nc(-8, 6.8, 11), 54, Nc(-8, 6, 16), 4, 74); break;
    case 'jump': S(Nc(2, 10, 48), Nc(-2, 11, 46), Nc(-3, 8, 6), Nc(-6, 10, 2), 56, Nc(-4, 7, 10), 3, 84); break;
    case 'grow': S(Nc(2, 9, 54), Nc(4, 9, 74), Nc(-6, 11, 0), Nc(0, 19, -4), 60, Nc(-4, 14, 4), 2, 108); shake = sk(T.grow, .28, 1.1); break;
    case 'charge': S(Nc(-14, 15, 72), Nc(-6, 16, 66), Nc(2, 17, 0), Nc(8, 19, -4), 60, Nc(4, 17, 6), 2, 108); shake = sk([T.core], .9, 2.8) + (t > T.charge && t < T.core ? .5 : 0); break;
    case 'out': S(Nc(-6, 11, 52), Nc(-3, 9, 48), Nc(-6, 11, 4), Nc(0, 8, 8), 56, Nc(-2, 7, 16), 3, 84); break;
    case 'beam2': S(Nc(-20, 12, 56), Nc(-16, 13, 56), Nc(6, 14, 0), Nc(8, 15, -2), 58, Nc(2, 11, 8), 2.5, 98); shake = t > T.beam ? .5 : 0; break;
    case 'wrap1': S(Nc(-12, 14, 70), Nc(0, 13, 72), Nc(8, 18, -4), Nc(20, 16, -4), 58, Nc(12, 14, 6), 2, 108); break;
    case 'wrap2': S(Nc(-4, 14, 70), Nc(4, 13, 74), Nc(16, 18, -6), Nc(22, 15, -4), 60, Nc(20, 14, 6), 2, 110); break;
    case 'fight': S(Nc(-26, 15, 78), Nc(-22, 16, 82), Nc(4, 20, 0), Nc(0, 20, 4), 60, Nc(2, 14, 10), 1.6, 118); shake = sk(T.slam, .16, 1.5) + sk([T.fight], .4, 1); break;
    case 'swing': S(Nc(-24, 14, 84), Nc(-20, 13, 86), Nc(8, 24, -4), Nc(0, 18, 2), 62, Nc(4, 18, 6), 1.5, 124); shake = sk([T.hit], .8, 2.8) + (inn(t, T.swing, T.hit) ? .3 : 0); break;
    case 'ctl': S(Nc(-6, 13, 68), Nc(-2, 14, 70), Nc(-6, 14, 2), Nc(-4, 18, 2), 60, Nc(-5, 14, 8), 2, 108); shake = .4; break;
    case 'err': S(Nc(0, 10, 28), Nc(0, 10, 25), Nc(0, 10, -8), Nc(0, 10, -9), 62, Nc(0, 7, 0), 3.5, 56); shake = .9; break;
    case 'hot': S(Nc(-2, 11, 28), Nc(-6, 10, 24), Nc(-6, 9, -6), Nc(-12, 7.4, -4), 60, Nc(-10, 7, 2), 3.5, 56); shake = .6; break;
    case 'fixE': S(Nc(-14, 9, 20), Nc(-12, 9.4, 17), Nc(-6, 9.6, -10), Nc(-7, 10, -12), 58, Nc(-7, 7, -4), 4, 48); shake = t < T.fixE + .3 ? .5 : 0; break;
    case 'fixG': S(Nc(-6, 9, 24), Nc(-8, 8.6, 21), Nc(-16, 6.4, 0), Nc(-16, 6.2, 0), 56, Nc(-15, 5, 4), 4, 50); break;
    case 'press': S(Nc(1, 8.4, 23), Nc(4, 9, 25), Nc(8, 6, 0), Nc(4, 8.4, -4), 56, Nc(8, 5, 2), 4, 52); shake = sk([T.press], .25, .7); break;
    case 'tail': S(Nc(-14, 17, 74), Nc(-10, 17, 70), Nc(-2, 19, 0), Nc(2, 20, 0), 60, Nc(0, 18, 8), 2, 112); shake = sk([T.incore], .3, .8) + sk([T.rip], .8, 2.4) + (inn(t, T.incore, T.rip) ? .4 : 0); break;
    case 'still': S(Nc(-18, 12, 60), Nc(-14, 11, 56), Nc(6, 16, -2), Nc(5, 14, 0), 58, Nc(4, 11, 6), 2.5, 98); break;
    case 'homing': S(Nc(-10, 15, 78), Nc(-2, 16, 80), Nc(12, 18, 0), Nc(14, 19, 0), 62, Nc(12, 18, 10), 1.8, 118); break;
    case 'giant': S(Nc(-20, 13, 62), Nc(-12, 14, 70), Nc(6, 15, -2), Nc(10, 16, -4), 60, Nc(4, 13, 6), 2, 108); shake = t < FALLT ? .8 : sk([FALLT], 1.1, 2.6); break;
    case 'win': S(Nc(-8, 10, 50), Nc(-6, 9, 46), Nc(-6, 8, 6), Nc(-4, 7.4, 8), 56, Nc(-6, 6, 14), 3, 84); break;
    case 'hack': S(Nc(6, 11, 52), Nc(0, 13, 56), Nc(6, 9, 4), Nc(-2, 11, -4), 58, Nc(4, 8, 8), 3, 90); break;
    case 'smack': S(Nc(-6, 10, 58), Nc(-4, 11, 70), Nc(-4, 15, -6), Nc(-4, 15, -4), 62, Nc(-4, 12, 8), 2, 108); shake = t > T.smack ? 3 : sk([PP[25] + .5], .5, .5); break;
    case 'wreck': S(Nc(-30, 24, 72), Nc(-14, 20, 74), Nc(-4, 8, -6), Nc(0, 11, -8), 60, Nc(-2, 8, 6), 2, 112); shake = .5 * (1 - u); break;
    case 'hbits': S(Nc(-26, 9, 46), Nc(-22, 9, 44), Nc(-12, 8, 4), Nc(-12, 7, 6), 56, Nc(-15, 6, 13), 3, 82); shake = sk([T.hbits], .6, 2); break;
    case 'ten': S(Nc(-20, 12, 54), Nc(-16, 13, 54), Nc(2, 12, 0), Nc(4, 13, -2), 58, Nc(-1, 10, 8), 2.5, 94); shake = sk(T.ten10, .1, .7); break;
    case 'toast': S(Nc(-18, 11, 38), Nc(-20, 13, 46), Nc(-3, 11, 2), Nc(2, 13, -2), 56, Nc(-6, 10, 6), 3, 82); shake = .4; break;
    case 'special': S(Nc(-18, 15, 64), Nc(-10, 15, 64), Nc(-2, 11, 0), Nc(0, 12, -2), 60, Nc(-4, 10, 8), 2.2, 102); shake = .4; break;
    case 'snake': S(Nc(-16, 9, 40), Nc(-8, 11, 40), Nc(-8, 9, 8), Nc(5, 13, -2), 56, Nc(-2, 9, 8), 3, 82); shake = sk([T.snake + 1], .4, 1.2); break;
    case 'ooc': S(Nc(-8, 13, 70), Nc(2, 14, 72), Nc(4, 14, 0), Nc(6, 17, 0), 60, Nc(6, 14, 6), 2, 108); shake = .4; break;
    case 'every': S(Nc(-20, 14, 66), Nc(-16, 15, 62), Nc(2, 12, 0), Nc(4, 13, -2), 60, Nc(-2, 11, 6), 2.2, 104); shake = t > T.every2 ? .8 : 0; break;
    case 'down': S(Nc(-4, 13, 64), Nc(4, 11, 54), Nc(4, 14, 0), Nc(8, 9, 6), 58, Nc(6, 9, 10), 2.4, 98); shake = sk([T.down + .5], .7, 2.4) + (inn(t, T.shook - .5, T.shook + .5) ? .5 : 0); break;
    case 'ruin': S(Nc(-6, 12, 60), Nc(-2, 13, 66), Nc(-2, 8, 0), Nc(0, 9, -4), 58, Nc(-2, 7, 10), 2.4, 98); break;
    case 'rebuild': S(Nc(0, 15, 72), Nc(0, 12, 58), Nc(0, 13, -8), Nc(1, 11, -4), 60, Nc(0, 9, 6), 2, 108); break;
    case 'party': S(Nc(0, 10, 46), Nc(0, 12, 58), Nc(0, 9, 4), Nc(0, 13, -4), 58, Nc(0, 8, 12), 2.6, 96); break;
    case 'bigger': { const w = eio(u); pos = Nc(-34, 13, 52).lerp(Nc(30, 22, 62), w); look = Nc(-8, 10, 0).lerp(Nc(6, 11, -2), w); fov = 60; focus = Nc(0, 9, 8); aper = 2; span = 108; break; }
    case 'race': { const cx = clamp(rx('horse', t) - 3, -36, 34); pos = Nc(cx + 7, 11, 47); look = Nc(cx, 6, 6); fov = 58; focus = Nc(cx, 5, 10); aper = 3; span = 86; break; }
    case 'battle': S(Nc(-5, 12, 52), Nc(5, 12, 50), Nc(0, 9, 2), Nc(0, 9, 2), 60, Nc(0, 8, 10), 2.2, 100); break;
    case 'dance': S(Nc(-6, 11, 56), Nc(4, 11, 54), Nc(0, 14, -6), Nc(1, 14, -6), 60, Nc(0, 12, 4), 2.2, 100); break;
    case 'see': S(Nc(0, 11, 52), Nc(0, 9.6, 43), Nc(0, 12, -2), Nc(0, 9.6, 6), 54, Nc(0, 8, 12), 3, 84); break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 32', 0, cy - 118 * sc);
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
// how much power the giant Hulkbuster has left
const DMG = [[0, 1], [T.core, .72], [T.beam + 2, .62], [T.wrap1 + 1.6, .56], [T.all, .5], [T.rip, .24], [T.still, .3], [T.fall, 0]];
function gauge(t, a, b) { if (!inn(t, a, b)) return; let v = 1; DMG.forEach(([x, k], i) => { if (i && t >= x) v = lerp(DMG[i - 1][1], k, clamp((t - x) / .4, 0, 1)); }); const al = Math.min(1, (t - a) / .25, (b - t) / .25), hit = Math.min(1, DMG.reduce((s, [x]) => s + (x ? pulse(t, x, .35) : 0), 0)), col = v > .55 ? '#e4231b' : v > .25 ? '#ff9a2a' : '#ffd23a'; g.save(); g.globalAlpha = al; g.translate(1190 + Math.sin(t * 60) * 7 * hit, 40); g.fillStyle = 'rgba(16,14,34,.8)'; g.beginPath(); g.roundRect(0, 0, 640, 116, 26); g.fill(); g.textBaseline = 'middle'; g.font = '700 42px Fredoka'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText('GIANT HULKBUSTER', 30, 34, 440); g.textAlign = 'right'; g.fillText(`${Math.round(v * 100)}%`, 610, 34); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(30, 66, 580, 30, 15); g.fill(); if (v > .005) { g.fillStyle = col; g.beginPath(); g.roundRect(30, 66, Math.max(30, 580 * v), 30, 15); g.fill(); } g.restore(); }
// a big counter at the right
function count(t, a, b, list, col, first, total, sym = '') { if (!inn(t, a, b)) return; const n = list.filter(x => t >= x - .03).length, l = n ? list[n - 1] : a, al = Math.min(1, (t - a) / .2, (b - t) / .25), s = 1 + .35 * Math.max(0, 1 - (t - l) / .2); g.save(); g.globalAlpha = al; g.translate(1590, 190 + 40); g.fillStyle = 'rgba(16,24,60,.85)'; g.beginPath(); g.roundRect(-240, -140, 480, 280, 34); g.fill(); g.lineWidth = 8; g.strokeStyle = col; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#cfe0ff'; g.font = '700 46px Fredoka'; g.fillText(first, 0, -90); g.save(); g.scale(s, s); g.fillStyle = '#ffd23a'; g.font = '700 124px Fredoka'; g.fillText(n ? sym + n : '...', 0, 2); g.restore(); const w = 400 / total; for (let i = 0; i < total; i++) { g.fillStyle = i < n ? col : 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(-200 + i * w, 88, w - 7, 26, 8); g.fill(); } g.restore(); }
// every country's power, one little battery each
function powers(t, a, b) { if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .25, (b - t) / .25); g.save(); g.globalAlpha = al; g.translate(1150, 40); g.fillStyle = 'rgba(16,14,34,.84)'; g.beginPath(); g.roundRect(0, 0, 710, 316, 28); g.fill(); g.textBaseline = 'middle'; CO.forEach((c, i) => { const bk = FLAGT(c) + .5, v = t < bk ? 1 - clamp((t - T.suck - .2 - i * .12) / 1.7, 0, 1) : clamp((t - bk) / .7, 0, 1), col = v > .6 ? '#3fdf6a' : v > .25 ? '#ffb02a' : '#ff4a3a'; g.save(); g.translate(24 + (i % 4) * 168, 24 + Math.floor(i / 4) * 98); g.save(); g.beginPath(); g.roundRect(0, 0, 76, 50, 7); g.clip(); drawFlag(g, 76, 50, c); g.restore(); g.fillStyle = col; g.font = '700 32px Fredoka'; g.textAlign = 'right'; g.fillText(`${Math.round(v * 100)}`, 146, 26); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(0, 60, 146, 20, 8); g.fill(); if (v > .02) { g.fillStyle = col; g.beginPath(); g.roundRect(0, 60, Math.max(14, 146 * v), 20, 8); g.fill(); } g.restore(); }); const p = 1 + .06 * pulse(t, T.except1, .5); g.save(); g.translate(355, 264); g.scale(p, p); g.fillStyle = '#6a2ad0'; g.beginPath(); g.roundRect(-331, -36, 662, 72, 18); g.fill(); g.fillStyle = '#fff'; g.font = '700 38px Fredoka'; g.textAlign = 'left'; g.fillText("RICKY'S TEAM", -306, 2); g.fillStyle = '#7dff9a'; g.textAlign = 'right'; g.fillText('100%', 306, 2); g.restore(); g.restore(); }
// a big X over something that is not allowed
function nope(t, a, b, x, y, txt) { if (!inn(t, a, b)) return; const s = 1.5 - .5 * eo(clamp((t - a) / .2, 0, 1)); g.save(); g.globalAlpha = Math.min(1, (b - t) / .2); g.translate(x, y); g.scale(s, s); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, 150, 0, 7); g.fill(); g.fillStyle = '#b3121b'; g.fillRect(-72, -56, 144, 112); g.fillStyle = '#f2b81a'; g.fillRect(-46, -34, 92, 30); g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(0, 24, 18, 0, 7); g.fill(); g.lineWidth = 26; g.strokeStyle = '#e4231b'; g.beginPath(); g.arc(0, 0, 150, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-104, -104); g.lineTo(104, 104); g.stroke(); void txt; g.restore(); }
// red warning edges
function warn(t, a, b, c = '255,40,20') { if (!inn(t, a, b)) return; const k = (.35 + .35 * Math.sin(t * 14)) * Math.min(1, (t - a) / .2, (b - t) / .3), v = g.createRadialGradient(W / 2, H / 2, 480, W / 2, H / 2, 1120); v.addColorStop(0, `rgba(${c},0)`); v.addColorStop(1, `rgba(${c},${k})`); g.fillStyle = v; g.fillRect(0, 0, W, H); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } }, lf = (...a) => { g.save(); g.translate(-400, 0); stamp(...a); g.restore(); };
  warn(t, T.err[0] - .4, T.fixG + .7); warn(t, T.hack + 1, T.wreck); warn(t, PP[20] + .4, T.err[0], '255,120,20');
  flash(T.pack, .3, '235,200,255', .5); flash(T.boost + .3, .3, '255,240,190', .5); flash(T.boom, .7, '255,250,220', 1); flash(T.dadA + .2, .3, '255,220,180', .5); flash(T.biome, .35); flash(PP[7], .35); flash(T.reveal, .3, '190,255,210', .5); flash(T.huge + .2, .4, '190,255,210', .7); flash(T.fuse + .8, .4, '255,240,200', .85); flash(T.same + .1, .35, '255,240,210', .6); flash(T.punch, .35, '255,240,210', .8); T.grow.forEach(x => flash(x, .25, '190,255,210', .45)); flash(T.core, .55, '255,245,210', 1); T.slam.forEach(x => flash(x, .1, '255,240,200', .28)); flash(T.fight, .25, '255,255,255', .5); flash(T.hit, .45, '255,245,220', .95); flash(T.err[0] - .4, .35); T.err.forEach(x => flash(x, .3, '255,80,60', .5)); flash(T.press, .3, '190,255,210', .6); flash(PP[22], .35); flash(T.incore, .25, '255,220,160', .6); flash(T.rip, .5, '255,230,190', .95); flash(T.giant, .4, '240,200,255', .8); flash(T.fall, .7, '255,255,255', 1); flash(T.hack + 1, .4, '255,80,60', .5); flash(T.smack, .4, '255,255,255', .95);
  { const k = up(t, T.wreck - .75, T.wreck - .1) * (1 - up(t, T.wreck, T.wreck + .8)); if (k > .01) { g.fillStyle = `rgba(255,248,232,${k})`; g.fillRect(0, 0, W, H); } } flash(T.hbits, .3, '255,250,230', .8); T.ten10.forEach(x => flash(x, .09, '240,225,255', .28)); flash(T.toast, .2, '255,220,170', .4); flash(T.snake + 1, .25, '200,255,190', .5); flash(T.every2, .3, '255,255,255', .5); flash(T.down + .55, .5, '255,245,220', .95); flash(T.shook, .25, '255,240,190', .6); { const k = up(t, T.rebuild - .3, T.rebuild) * (1 - up(t, T.rebuild + .05, T.rebuild + .8)); if (k > .01) { g.fillStyle = `rgba(255,255,255,${k})`; g.fillRect(0, 0, W, H); } } flash(T.battle - .15, .35); [2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33].forEach(i => flash(PP[i], .3, '255,255,255', .5));
  nameTag(t, T.crea + .1, T.noP - .1, 'Spider snake', V(0, 0, 0).copy(sps.position).add(V(0, 7.4, 0)), '#d8202e'); nameTag(t, T.just + .15, PP[9] - .1, 'Snaky', headOf('snaky', 7.4), '#2fa84a'); nameTag(t, T.iron + .7, T.back - .05, 'Iron Man', headOf('iron', 10), '#b3121b'); nameTag(t, T.horse + .6, T.biome, 'Robot horse', headOf('horse', 11), '#0f8ab8');
  const pw = [[PP[12] + .1, PP[13]], [T.some - .3, PP[17]], [T.all - .4, PP[18]]]; pw.forEach(([a, b]) => powers(t, a, b)); if (!pw.some(([a, b]) => inn(t, a, b))) [[T.same + .6, PP[12]], [PP[13], T.some - .3], [PP[17], T.all - .4], [PP[19], T.err[0] - .42], [PP[22], FALLT + 1.8]].forEach(([a, b]) => gauge(t, a, b)); count(t, T.fight + .4, PP[19] - .05, T.slam, '#ff8a5a', 'SLAMS', 10); count(t, PP[26] + .2, T.toast + .3, T.ten10, '#c86aff', 'BEAMS', 10);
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
  stamp(t, T.upg, T.pcs - .05, 'UPGRADE TIME!', '#1d6fd6', 960, 165); stamp(t, T.pcs + .1, PP[3] - .05, 'HULKBUSTER PIECES!', '#b3121b', 1180, 165);
  stamp(t, T.pack + .1, T.inf - .05, 'POWER BACKPACK!', '#1d6fd6', 1040, 165); burst(t, T.inf, 480, 330, '∞ POWER!', '#ffd23a', 1.2); burst(t, T.aura, 1420, 360, '∞ AURA!', '#e8a0ff', 1.2); stamp(t, T.never, PP[4] - .05, "CAN'T SUCK IT OUT!", '#8a2ad0', 1160, 165);
  stamp(t, T.boost + .1, T.ten - .05, 'BOOST ARMOR!', '#1d6fd6', 940, 165); bigWord(t, T.ten + .05, .9, '×10 POWER!', '#ffd23a'); stamp(t, T.dyn + .2, T.boom - 1, 'THE TEST...', '#e4231b', 860, 165); [1, 2, 3].forEach(i => burst(t, T.boom - i * .62, 1440, 330, String(i), '#ff8a7a', .5)); bigWord(t, T.boom + .02, .95, 'KA-BOOOM!', '#ffd23a'); stamp(t, T.surv, PP[6] - .05, 'HE SURVIVED!', '#2fa84a', 940, 165);
  stamp(t, T.dadA + .1, T.horse - .1, "DAD'S HULK ARMOR!", '#b3121b', 1120, 165); stamp(t, T.biome + .2, PP[7] - .1, 'NEW BIOMES!', '#2fa84a', 860, 165); burst(t, T.biome + 1.4, 1420, 330, 'YEEHAW!', '#ffd23a', 1.3); stamp(t, T.spid + .1, T.crea - .1, 'A SPIDER SNAKE!', '#d8202e', 1020, 165); burst(t, T.crea + .4, 1440, 330, "IT'S ALIVE!", '#7dff7a', 1.1); nope(t, T.noP, PP[8] - .1, 1680, 330); stamp(t, T.noP + .1, PP[8] - .05, 'NO HULK PIECES!', '#1d56c8', 1040, 165);
  burst(t, T.reveal - 1.5, 1380, 330, 'RUMBLE...', '#d8d8e8', 1.2); stamp(t, T.reveal, T.fast - .05, 'THE SNAKY MECH!', '#2fa84a', 1040, 165); burst(t, T.fast, 500, 330, 'FAST!', '#7ff0ff', .7); burst(t, T.long, 1400, 330, 'SUPER LONG!', '#ffd23a', 1.3); bigWord(t, T.huge + .25, .7, 'HUGE!', '#7dff9a'); lf(t, T.just + .1, PP[9] - .05, 'JUST LIKE SNAKY!', '#2fa84a', 980, 200);
  stamp(t, T.back, T.labt - .1, "THAT'S MINE!", '#b3121b', 900, 165); stamp(t, T.labt + .1, PP[10] - .05, 'MY LAB, TOO!', '#b3121b', 900, 165); bigWord(t, T.fuse + .8, .6, 'FUSION!', '#ff9af0'); lf(t, T.same + .6, PP[11] - .05, 'IT IS BACK!', '#b3121b', 860, 260); bigWord(t, T.punch + .02, .6, 'BAM!', '#ffd23a'); lf(t, T.punch + .8, PP[12] - .05, 'EARTHQUAKE!', '#8a5a2a', 920, 260);
  burst(t, T.suck + .2, 560, 330, 'WHOOOOSH!', '#7ff0ff', 1.6); lf(t, T.except1 + .1, PP[13] - .05, 'NOT US!', '#6a2ad0', 720, 260); g.save(); g.translate(-230, 0); stamp(t, T.quick, T.jump, 'QUICK!', '#e4231b', 660, 270); g.restore(); burst(t, T.jump + .3, 480, 330, 'ALL IN!', '#7dff9a', 1.4); T.grow.forEach((x, i) => { const e = i < 2 ? T.grow[i + 1] : T.charge - .1, u = seg(t, x, e); if (u > 0 && u < 1) { const s = (.75 + i * .27) * (1.35 - .35 * eo(clamp((t - x) / .15, 0, 1))); g.save(); g.translate(620, 420); g.scale(s, s); g.font = '700 150px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 20; g.lineJoin = 'round'; g.strokeStyle = '#1b1b22'; g.strokeText('GROW!', 0, 0); g.fillStyle = ['#c8ffb0', '#7dff7a', '#ffd23a'][i]; g.fillText('GROW!', 0, 0); g.restore(); } });
  burst(t, T.charge, 480, 330, 'CHARGE!', '#7dff9a', 1); bigWord(t, T.core + .02, .55, 'KRUNCH!', '#ffd23a'); lf(t, T.mass + .5, PP[15] - .05, 'MASSIVE DAMAGE!', '#e4231b', 1040, 260); burst(t, T.out, 1300, 330, 'HOP!', '#ffffff', .8); lf(t, T.beam + .3, PP[16] - .05, 'DOUBLE CORES!', '#8a2ad0', 940, 260);
  burst(t, T.wrap1 + 1.2, 560, 330, 'GOTCHA!', '#7dff9a', .8); lf(t, T.some + .6, PP[17] - .05, 'SOME IS BACK!', '#2fa84a', 940, 260); burst(t, T.wrap2 + 1.1, 560, 330, 'THIS ONE, TOO!', '#7dff9a', 1); lf(t, T.all + .9, PP[18] - .05, 'ALL POWER BACK!', '#2fa84a', 1040, 260);
  burst(t, T.fight, 560, 330, 'GRRR!', '#ff8a7a', .9); T.slam.forEach((x, i) => burst(t, x, [420, 640, 360, 560, 460][i % 5], [480, 380, 330, 520, 420][i % 5], i % 2 ? 'SLAM!' : 'BONK!', ['#ffd23a', '#ff8a7a', '#ffffff'][i % 3], .33)); burst(t, T.slam[9] + .35, 560, 330, 'OW!', '#ffffff', .8); burst(t, T.swing, 460, 330, 'WHOOSH!', '#7ff0ff', .9); burst(t, T.swing + 1.4, 600, 420, 'WHOOSH!', '#7ff0ff', .9); bigWord(t, T.hit, .9, 'WHAAAM!', '#ffd23a');
  lf(t, T.ctl - .5, T.err[0] - .42, 'OUT OF CONTROL!', '#e4731b', 1040, 260); stamp(t, T.hot + .1, PP[21], 'OVERHEATING!', '#e4231b', 940, 165); [.6, 1.6, 2.6].forEach(x => burst(t, T.hot + x, 1400, 480, 'HISSS!', '#ffffff', .8)); T.err.forEach((x, i) => burst(t, x, [480, 1440][i], 400, 'ERROR!', '#ff6a5a', .5)); burst(t, T.fixE + .25, 1380, 330, 'FIXED!', '#7dff9a', .9); burst(t, T.fixG + .5, 1340, 330, 'COOL!', '#7ff0ff', .7); burst(t, T.press, 640, 330, 'CLICK!', '#ffd23a', .8); stamp(t, T.stable, PP[22] - .05, 'STABLE AGAIN!', '#2fa84a', 960, 165);
  burst(t, T.tail + .3, 560, 330, 'TAIL ATTACK!', '#7dff9a', 1.2); bigWord(t, T.rip, .8, 'RRRIP!', '#ffb02a'); lf(t, T.rip + 1, PP[23] - .05, 'GOT THE CORE!', '#d8691a', 960, 260); lf(t, T.still, T.fire - .05, 'STILL STABLE?!', '#b3121b', 980, 260); burst(t, T.fire, 480, 330, 'CORE!', '#e8a0ff', .9); lf(t, T.homing, T.giant - .1, 'HOMING BEAM!', '#8a2ad0', 920, 260); if (inn(t, T.lock - .3, FALLT)) reticle(HB(0, 10.6, 3), up(t, T.lock - .3, T.lock), '#ff3a2a', 130); lf(t, T.giant, T.giant + 1.3, 'ONE GIANT BEAM!', '#8a2ad0', 1040, 260); bigWord(t, T.fall + .1, 1.1, 'KA-BOOOM!', '#ffd23a');
  stamp(t, T.win, T.nope - .05, 'DID THEY WIN?', '#2fa84a', 960, 165); bigWord(t, T.nope, .75, 'NOPE!', '#ff6a5a'); stamp(t, T.hack + .4, PP[25] - .05, 'HACKED!', '#e4231b', 760, 165); bigWord(t, T.smack, .7, 'SMAAACK!', '#ffd23a'); stamp(t, T.wreck + .5, T.hbits - .5, 'THE SERVER BROKE!', '#8a4a2a', 1120, 165); burst(t, T.hbits + .02, 480, 330, 'CRUNCH!', '#ffd23a', .9); stamp(t, T.hbits + .8, PP[26] - .05, 'NOT THE HORSE!', '#e4231b', 1000, 165);
  T.ten10.forEach((x, i) => i % 2 || burst(t, x, [440, 640, 400, 600, 520][i / 2], [360, 460, 480, 340, 420][i / 2], 'ZAP!', ['#e8a0ff', '#7ab0ff', '#ffd23a', '#7dff7a', '#ff9af0'][i / 2], .34)); stamp(t, T.toast + .2, PP[27] - .05, 'DRAGON FIRE!', '#e4731b', 920, 165); stamp(t, T.sp + .3, T.snake - .1, 'SPECIAL MOVES!', '#1d6fd6', 980, 165); burst(t, T.snake + 1, 1300, 330, 'CHOMP!', '#7dff7a', .9); stamp(t, T.snake + 1.6, PP[28] - .05, 'GO, SNAKY!', '#2fa84a', 820, 165);
  stamp(t, T.ooc + .6, T.gl - .1, "HE'S LOSING IT!", '#2fa84a', 1000, 165); stamp(t, T.gl + .1, PP[29] - .05, 'STILL GLITCHY!', '#e4231b', 960, 165); stamp(t, T.every2 + .2, T.down - .1, 'EVERYTHING!!!', '#8a2ad0', 940, 165); bigWord(t, T.down + .55, .5, 'CRASH!', '#ffd23a'); burst(t, T.shook, 620, 330, 'WHEEEE!', '#ffffff', 1.3); stamp(t, T.shook + 1.7, PP[30] - .05, 'WE DID IT!', '#2fa84a', 820, 165); stamp(t, T.rebuild + .6, PP[31] - .05, 'ALL FIXED!', '#1d6fd6', 820, 165); burst(t, T.rebuild + 1.2, 1440, 460, 'SORRY!', '#ffffff', 1.3);
  stamp(t, T.party, T.bigger - .1, 'PARTY TIME!', '#e0308a', 860, 165); stamp(t, T.bigger + .4, PP[32] - .05, 'THE BIGGEST EVER!', '#8a2ad0', 1100, 165); burst(t, T.race - .1, 460, 330, 'GO!', '#7dff7a', .8); burst(t, T.battle - .55, 1380, 330, 'FINISH!', '#ffffff', .4); stamp(t, T.battle + .05, PP[33] - .05, 'FOAM BATTLE!', '#1d6fd6', 900, 165); burst(t, T.dance, 460, 330, 'BOOGIE!', '#ff9af0', 1.4); burst(t, T.dance + 1.6, 1440, 360, 'WIGGLE!', '#7dff9a', 1.4);
  [PP[13], T.rebuild].forEach(x => wipe(t, x));
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 33!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('cheer', 1, { d: 4, v: .5 }); A('horn', T.title[0], { v: .6 }); A('beast', 5.3, { v: .6 }); A('beast', 1.7, { v: .4 });
  for (let i = 0; i < 9; i++) A('clang', PP[2] + .5 + i * .44, { v: .4 }); for (let i = 0; i < 6; i++) A('clunk', PP[2] + .7 + i * .7, { v: .5 }); A('stamp', T.upg); A('motor', PP[2], { d: 4, v: .35 }); A('stamp', T.pcs + .1); for (let i = 0; i < 5; i++) A('clang', T.pcs + .5 + i * .7, { v: .4 });
  A('magic', T.pack); A('stamp', T.pack + .1); A('power', T.pack + .1, { d: 1.6, v: .6 }); A('shimmer', T.inf, { v: .7 }); A('ding', T.inf, { v: .7 }); A('ding', T.aura, { v: .7 }); A('shimmer', T.aura, { v: .7 }); A('stamp', T.never); A('buzz', T.never + 1, { v: .5 }); [0, .12, .24, .36, .48].forEach(x => A('clang', T.boost + .1 + x, { v: .5 })); A('stamp', T.boost + .1); A('power', T.ten, { d: 1.2, v: .8 }); A('boom', T.ten + .05, { v: .5 });
  A('stamp', T.dyn + .2); for (let i = 0; i < 8; i++) A('thud', T.dyn + .35 + i * .06, { v: .5 }); A('crack', T.dyn + .8, { d: T.boom - T.dyn - .9, v: .4 }); for (let x = T.dyn + 1; x < T.boom; x += .31) A('tick', x, { v: .8 }); A('strain', T.dyn + 1.4, { d: 1, v: .4 }); A('boom', T.boom); A('crash', T.boom); A('boom', T.boom + .25); A('rumble', T.boom, { d: 2.4 }); A('dizzy', T.surv - .8, { v: .5 }); A('stamp', T.surv); A('horn', T.surv, { v: .6 }); A('cheer', T.surv + .1, { d: 1.6, v: .8 });
  [0, .15, .3].forEach(x => A('clang', T.dadA + .1 + x, { v: .6 })); A('stamp', T.dadA + .1); W0(T.horse, T.horse + .8, .8, .1); A('motor', T.horse, { d: 1, v: .5 }); A('whoosh', T.biome); W0(T.biome, PP[7], .8, .12); A('stamp', T.biome + .2); A('motor', T.biome, { d: 3.4, v: .35 }); A('cheer', T.biome + 1.3, { d: 1.6, v: .5 }); A('fall', T.spid - .1, { v: .4 }); A('splat', T.spid + .5, { v: .7 }); A('stamp', T.spid + .1); W0(T.crea, PP[8], .35, .11); A('boing', T.crea + .4, { v: .6 }); A('buzz', T.noP, { v: .6 }); A('stamp', T.noP + .1);
  A('rumble', T.reveal - 1.6, { d: 1.6 }); A('alarm', T.reveal - 1.4, { d: 1.2, v: .3 }); A('beast', T.reveal, { v: .9 }); A('whoosh', T.reveal); A('stamp', T.reveal); A('horn', T.reveal + .1, { v: .7 }); A('zip', T.fast, { d: 1 }); A('jet', T.fast, { d: 2.2, v: .6 }); A('whoosh', T.long); A('zip', T.long, { d: 1.4, v: .7 }); A('power', T.huge, { d: .7 }); A('boom', T.huge + .3); A('beast', T.huge + .6); A('rumble', T.huge + .3, { d: 1.4 }); A('stamp', T.just + .1); A('boing', T.just + .4, { v: .7 }); A('boing', T.just + 1.3, { v: .7 }); A('cheer', T.just + .4, { d: 2.4, v: .6 });
  A('jet', T.iron - .3, { d: 1 }); A('thud', T.iron + .6); A('buzz', T.back, { v: .5 }); A('stamp', T.back); A('stamp', T.labt + .1); A('groan', T.labt + .6, { v: .5 }); for (let i = 0; i < 9; i++) A('thud', PP[10] + .4 + i * .1, { v: .8 }); A('power', T.fuse - .1, { d: 1.1 }); A('zip', T.fuse, { d: 1 }); A('boom', T.fuse + .8, { v: .8 }); A('magic', T.fuse + .8); A('boom', T.same + .1); A('crash', T.same + .1, { v: .7 }); A('rumble', T.same + .1, { d: 1.6 }); A('stamp', T.same + .6); A('beast', T.same + 1, { v: .8 }); A('stomp', T.same + 1.8, { v: .8 });
  A('whoosh', T.punch - .3); A('boom', T.punch); A('crash', T.punch); A('crack', T.punch, { d: .9 }); A('rumble', T.punch, { d: 2.8 }); A('boom', T.punch + .4, { v: .6 }); for (let i = 0; i < 6; i++) A('thud', T.punch + .4 + i * .3, { v: .6 }); A('stamp', T.punch + .8); A('wind', T.suck, { d: 3 }); A('zip', T.suck, { d: 1.6 }); A('power', T.suck, { d: 2.4, v: .7 }); for (let i = 0; i < 8; i++) A('pop', T.suck + 1.3 + i * .14, { v: .5 }); A('sad', T.suck + 2.3, { v: .6 }); A('shimmer', T.except1, { v: .8 }); A('stamp', T.except1 + .1); A('cheer', T.except1 + .3, { d: 1.8, v: .6 });
  A('alarm', T.quick - .4, { d: 1, v: .4 }); A('stamp', T.quick); W0(T.quick, T.jump, .7, .09); for (let i = 0; i < 10; i++) A('pop', T.jump + .3 + i * .07, { v: .6 }); A('whoosh', T.jump); A('clang', T.jump + 1.5, { v: .8 }); A('beast', T.jump + 1.7, { v: .5 }); T.grow.forEach((x, i) => { A('power', x - .1, { d: .5 }); A('boom', x, { v: .5 + i * .2 }); A('thump', x); }); A('beast', T.grow[2] + .1); A('horn', T.charge - .1, { v: .8 }); A('jet', T.charge, { d: 1.2 }); A('zip', T.charge, { d: 1.2 }); A('boom', T.core); A('crash', T.core); A('crack', T.core, { d: .9 }); A('boom', T.core + .2); A('rumble', T.core, { d: 1.6 }); A('clang', T.core + 1.25); A('stamp', T.mass + .5); A('cheer', T.mass + .6, { d: 1.6, v: .6 });
  A('whoosh', T.out); A('whoosh', T.out + .1); A('thud', T.out + .8); A('thud', T.out + .9); A('power', T.beam - .6, { d: .5 }); A('beam', T.beam, { d: 2.8 }); A('beam', T.beam + .2, { d: 2.6 }); A('rumble', T.beam, { d: 2.6, v: .7 }); A('stamp', T.beam + .3); [.5, 1.2, 1.9].forEach(x => A('boom', T.beam + x, { v: .5 }));
  A('zip', T.wrap1, { d: 1.4 }); A('creak', T.wrap1 + .8, { d: .6 }); A('strain', T.wrap1 + 1.5, { d: 1.2, v: .7 }); A('clunk', T.wrap1 + 1.5); A('shimmer', T.some + .2, { v: .8 }); [0, .1, .2].forEach(x => A('ding', T.some + 1 + x, { v: .7 })); A('stamp', T.some + .6); A('cheer', T.some + 1.2, { d: 2, v: .7 }); A('zip', T.wrap2, { d: 1.3 }); A('creak', T.wrap2 + .7, { d: .6 }); A('strain', T.wrap2 + 1.3, { d: 1, v: .6 }); A('shimmer', T.all + .1, { v: .9 }); for (let i = 0; i < 5; i++) A('ding', T.all + .8 + i * .1, { v: .7 }); A('stamp', T.all + .9); A('horn', T.all + 1, { v: .7 }); A('cheer', T.all + 1.1, { d: 2.6, v: .9 });
  A('beast', T.fight, { v: 1 }); A('boom', T.fight, { v: .6 }); A('whoosh', T.fight + .2); T.slam.forEach((x, i) => { A('thud', x); A('boom', x, { v: .45 + i * .04 }); A('clang', x, { v: .6 }); A('whoosh', x - .16, { v: .5 }); }); A('groan', T.slam[9] + .4, { v: .7 }); A('dizzy', T.slam[9] + .5, { v: .6 }); A('clang', T.grab); [0, .7, 1.25, 1.7, 2.05, 2.35, 2.6, 2.85, 3.05].forEach(x => A('whoosh', T.swing + x, { v: .9 })); A('wind', T.swing, { d: 3.4 }); A('fall', T.hit - .7); A('boom', T.hit); A('crash', T.hit); A('boom', T.hit + .15); A('rumble', T.hit, { d: 2 }); A('crack', T.hit, { d: .8 }); A('dizzy', T.hit + .9, { v: .7 });
  A('buzz', PP[20] + .3); A('zip', PP[20] + .5, { d: 1.6 }); for (let i = 0; i < 5; i++) A('crack', PP[20] + .5 + i * .5, { d: .2, v: .6 }); A('jet', T.ctl, { d: 1.4 }); A('stamp', T.ctl - .5); A('whoosh', T.err[0] - .4); T.err.forEach(x => A('buzz', x + .28)); A('alarm', T.err[0], { d: 2.4, v: .5 }); A('alarm', T.hot + 1.6, { d: 2.4, v: .4 }); A('alarm', PP[21], { d: 1.8, v: .3 }); A('stamp', T.hot + .1); [.6, 1.6, 2.6].forEach(x => A('wind', T.hot + x, { d: .8, v: .8 })); A('bubble', T.hot, { d: 4 });
  for (let i = 0; i < 6; i++) A('tick', T.fixE - .7 + i * .17); A('ding', T.fixE + .3); A('magic', T.fixE + .3, { v: .5 }); [0, .25, .5].forEach(x => A('clang', T.fixG + x, { v: .6 })); A('wind', T.fixG + .5, { d: .7 }); W0(T.press - .5, T.press - .1, .7, .09); A('clunk', T.press); A('power', T.press, { d: 1, v: .8 }); A('ding', T.stable); A('stamp', T.stable); A('horn', T.stable, { v: .7 }); A('cheer', T.stable + .1, { d: 2, v: .8 });
  A('zip', T.tail, { d: 1.4 }); A('whoosh', T.tail + .8); A('clang', T.incore); A('boom', T.incore, { v: .6 }); A('strain', T.incore + .1, { d: 1 }); A('creak', T.incore + .2, { d: .8 }); A('crash', T.rip); A('boom', T.rip); A('crack', T.rip, { d: .8 }); A('beast', T.rip + .3, { v: .6 }); A('stamp', T.rip + 1); A('cheer', T.rip + .9, { d: 2, v: .8 }); A('buzz', T.still, { v: .8 }); A('stamp', T.still); A('beast', T.still + .4, { v: .7 }); A('power', T.fire - .1, { d: 1.2 }); A('beam', T.homing - .35, { d: .5 }); A('zip', T.homing - .3, { d: 2 }); for (let i = 0; i < 8; i++) A('ding', T.homing + .1 + 1.7 * (1 - (1 - i / 8) ** 1.6), { v: .5 }); A('stamp', T.homing); A('ding', T.lock); A('beam', T.giant, { d: FALLT - T.giant + .4 }); A('power', T.giant, { d: 1.4 }); A('rumble', T.giant, { d: 2 }); A('stamp', T.giant); A('strain', T.giant + .4, { d: 1.2 }); A('boom', FALLT); A('crash', FALLT); A('boom', FALLT + .25); A('boom', FALLT + .5, { v: .7 }); for (let i = 0; i < 10; i++) A('clang', FALLT + .7 + i * .11, { v: .5 }); A('dizzy', FALLT + 1.4, { v: .6 });
  A('stamp', T.win); A('cheer', FALLT + 1.2, { d: 2, v: .8 }); A('buzz', T.nope); A('sad', T.nope + .1, { v: .8 }); for (let i = 0; i < 14; i++) A('tick', T.hack + .1 + i * .13); A('beam', T.hack + .1, { d: 1.8, v: .6 }); A('stamp', T.hack + .4); A('buzz', T.hack + 1); A('beast', T.hack + 1.4); A('alarm', PP[25], { d: 1.6, v: .5 }); A('power', T.smack - 1, { d: .9 }); A('whoosh', T.smack - .2); A('boom', T.smack); A('crash', T.smack); A('boom', T.smack + .2); A('boom', T.smack + .7); A('rumble', T.smack, { d: 4 }); A('crack', T.smack + .3, { d: 1.4 }); for (let i = 0; i < 12; i++) A('thud', T.smack + .7 + i * .16, { v: .7 }); A('stamp', T.wreck + .5); A('sad', T.wreck + 1, { v: .5 }); A('whoosh', T.hbits - .2); A('boom', T.hbits, { v: .8 }); A('crash', T.hbits); for (let i = 0; i < 9; i++) A('clang', T.hbits + .5 + i * .09, { v: .5 }); A('stamp', T.hbits + .8); A('groan', T.hbits + 1.4, { v: .5 });
  T.ten10.forEach(x => { A('beam', x, { d: .25 }); A('boom', x + .06, { v: .4 }); }); A('jet', T.toast, { d: 2.4 }); A('wind', T.toast, { d: 2.4 }); A('beast', T.toast - .1, { v: .6 }); A('stamp', T.toast + .2); A('stamp', T.sp + .3); [0, .15, .3, .5, .7, .9].forEach((x, i) => { A(i % 2 ? 'shing' : 'whoosh', T.sp + x); A('boom', T.sp + x + .35, { v: .4 }); }); A('beam', T.sp + .5, { d: 1.1 }); A('boing', T.snake); A('thwack', T.snake + 1); A('beast', T.snake + 1.1, { v: .7 }); A('stamp', T.snake + 1.6); A('cheer', T.snake + 1.5, { d: 1.6, v: .7 });
  A('jet', T.ooc, { d: 2.6, v: .8 }); A('zip', T.ooc + .4, { d: 2 }); A('stamp', T.ooc + .6); for (let i = 0; i < 10; i++) A('crack', T.ooc + .4 + i * .45, { d: .2, v: .6 }); A('buzz', T.gl); A('buzz', T.gl + .7, { v: .7 }); A('stamp', T.gl + .1); A('power', T.every2 - .8, { d: .8 }); A('beam', T.every2 - .1, { d: 2.9 }); A('beam', T.every2 + .1, { d: 2.7 }); A('rumble', T.every2, { d: 2.8 }); A('stamp', T.every2 + .2); [.4, .9, 1.4, 1.9, 2.4].forEach(x => A('boom', T.every2 + x, { v: .5 })); A('fall', T.down); A('boom', T.down + .55); A('crash', T.down + .55); A('rumble', T.down + .55, { d: 1.6 }); for (let i = 0; i < 5; i++) A('clunk', T.shook - .5 + i * .2); A('boing', T.shook); A('fall', T.shook + .3); A('thud', T.shook + 1.5); A('dizzy', T.shook + 1.8, { v: .7 }); A('stamp', T.shook + 1.7); A('horn', T.shook + 1.8, { v: .8 }); A('cheer', T.shook + 1.7, { d: 3, v: 1 });
  A('magic', T.rebuild - .3); A('shimmer', T.rebuild); for (let i = 0; i < 14; i++) A('pop', T.rebuild + i * .07, { v: .7 }); A('boing', T.rebuild + .5); A('stamp', T.rebuild + .6); A('cheer', T.rebuild + .8, { d: 1.8, v: .7 }); A('stamp', T.party); A('horn', T.party, { v: .7 }); [.3, .9, 1.7, 2.5, 3.6, 4.7, 5.8].forEach(x => A('firework', T.party + x, { v: .6 })); A('cheer', T.party, { d: 4, v: .7 }); A('stamp', T.bigger + .4); A('moo', T.bigger + 2.2);
  A('horn', T.race - .5, { v: .8 }); W0(T.race - .4, T.battle, .8, .07); A('motor', T.race - .4, { d: 2.2, v: .5 }); A('cheer', T.race, { d: 2, v: .7 }); A('ding', T.battle - .4); A('stamp', T.battle + .05); for (let i = 0; i < 14; i++) { A('pop', T.battle + i * .21); if (i % 2) A('splat', T.battle + .1 + i * .21, { v: .5 }); } A('cheer', T.battle + .3, { d: 2, v: .6 }); for (let i = 0; i < 6; i++) A('boing', T.dance + i * .4, { v: .4 }); A('beast', T.dance + .6, { v: .4 }); [.4, 1.5, 2.6, 4, 5.4].forEach(x => A('firework', T.see + x, { v: .5 })); A('moo', T.see + 1.9); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
