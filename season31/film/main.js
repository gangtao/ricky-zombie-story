// Ricky vs. Dad, and Iron Man's Lab — season 31 of a brick toy film of a story by Ricky (8)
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
import { makePortal, makeDad, addTech, makeTechShield, addHeavy, makeLab, makeLabGun, makeHero, dressHeroes, makeRocket, makeDrone } from './figs31.js';
import { makeMayor, makeBatman } from './figs14m.js';
import { makeSnake, makeMoo } from './figs9.js';
import { makeGon, makeGoku } from './figs10.js';
import { makeOPM, makeHulk, makeBigBeam } from './figs11.js';
import { makeTunnel, makeStreak } from './figs12.js';
import { makeRay } from './figs13.js';
import { makeAuraFx } from './figs18.js';
import { makePlush, CHILL } from './figs19.js';
import { makeSky } from './figs21.js';
import { makeBigShield, makeShieldSoldier } from './figs22.js';
import { makeHulkFig, makeTitleHammer } from './figs25.js';
import { makeAuraSword, makeChampCrown, makeBelt } from './figs26.js';
import { makeCore, makeCoreSplitter, addSuitParts, makeComet, curve } from './figs27.js';
import { makeYard, makeRickyTower, openSuit, makeWrap } from './figs28.js';
import { label } from './figs29.js';
import { onGrip } from './figs30.js';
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
const SETS = window.SETS31 = {}; for (const k of ['yard', 'tunnel', 'lab']) { SETS[k] = new THREE.Group(); scene.add(SETS[k]); }
const put = (k, m, x, z, y = 0) => { const o = m.root || m; o.position.copy(N(x, z, y)); SETS[k].add(o); return m; };
const blue = makeSky(420, [[0, '#2f86e0'], [.45, '#8fd0ff'], [.55, '#e8f6ff'], [1, '#6a9ad0']], 26), storm = makeSky(420, [[0, '#1a1440'], [.4, '#5a3a9a'], [.52, '#c86ab0'], [1, '#2a1a4a']], 22), dark = makeSky(420, [[0, '#0c1224'], [1, '#0a0e1c']]);
[blue, storm, dark].forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const yard = put('yard', makeYard(), 0, 0), tower = put('yard', makeRickyTower(), -27, -6), portal = put('yard', makePortal(17), 4, -16, 37), gate2 = put('yard', makePortal(7), -30, 6, 8), lab = put('lab', makeLab(), 0, 0), gate = put('lab', makePortal(9), -34, 2, 11), gun = put('lab', makeLabGun(), -14, 12), tunnel = put('tunnel', makeTunnel(15, 260), 0, 0, 12); tower.set(1); portal.lookAt(N(-14, 8, 6));
{ const l = label(60, 7.4, 'THE MAYOR SERVER', '#c98a10', '#ffffff'); l.position.set(-20, 20, -43.1); yard.add(l); }
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const crownC = makeChampCrown(), belt = makeBelt();
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); belt.position.y = 2.75; belt.scale.setScalar(.78); f.body.add(belt); reg('ricky', f); }
reg('dad', makeDad()); const tech = addTech(ACT.dad.f), heavyR = addHeavy(ACT.ricky.f, ['#1d6fd6', '#f2b81a', '#e4231b', '#8a94a4', '#6b3fa0', '#1d6fd6']), heavyD = addHeavy(ACT.dad.f, ['#19b8b8', '#c8d2e0', '#2f9e6a', '#f2b81a', '#24507a', '#19b8b8']);
reg('steve', makeFig(CAST.steve)); reg('spider', makeFig(CAST.spider)); reg('goku', makeGoku()); reg('gon', makeGon()); reg('opm', makeOPM()); reg('toast', makeDragon(), 'plush'); reg('moo', makeMoo(.24), 'moo'); reg('snaky', makeSnake(), 'snake');
reg('mayor', makeMayor()); reg('chill', makePlush(CHILL), 'plush');
const FR = ['steve', 'spider', 'goku', 'gon', 'opm', 'toast', 'moo', 'snaky'];
reg('iron', makeIron()); reg('cap', makeShieldSoldier()); reg('green', makeHulkFig()); ['av0', 'av1', 'av2'].forEach(k => reg(k, makeHero(k))); reg('bat', makeBatman()); ['dc0', 'dc1', 'dc2', 'dc3'].forEach(k => reg(k, makeHero(k)));
const AV = { iron: [13, 3], cap: [20, 0], green: [30, -7], av0: [27, 3], av1: [34, 1], av2: [21, -8] }, DC = { bat: [42, 3], dc0: [49, 0], dc1: [56, 3], dc2: [47, -8], dc3: [55, -7] }, HERO = { ...AV, ...DC };
reg('hulk', makeHulk(), 'hulk'); const suit = openSuit(ACT.hulk.f), dress = dressHeroes(ACT.hulk.f, suit), crk = addSuitParts(ACT.hulk.f), webWrap = makeWrap(); ACT.hulk.f.body.add(webWrap);
const MELT = ['sh1', 'up1', 'fo1', 'ha1'].flatMap(k => suit.parts[k]).map(m => { m.material = m.material.clone(); m.material.emissive = new THREE.Color('#ff5a10'); m.material.emissiveIntensity = 0; return m.material; });
// effects
const shieldD = add(makeTechShield(4.6)), comet = add(makeComet('#c86aff', 1.35)), core = add(makeCore('#b04aff', '#ff6af0', 1)), drones = [0, 1].map(() => add(makeDrone())), rockets = [...Array(8)].map((_, i) => add(makeRocket(['#19b8b8', '#f2b81a', '#e4231b'][i % 3])));
const HAM = [['MAYOR', '#1d6fd6', '#f2b81a', .8], ['BAN', '#e4231b', '#1b1b22', .8], ['CDO', '#8a2ad0', '#2a1a4a', .8], ['CHAMPION', '#e0a010', '#6b1fa0', 1.5]].map(([s, a, b, k]) => { const hm = makeTitleHammer(s, a, b); hm.children.filter(o => o.rotation.y).forEach(o => o.rotateZ(PI)); const h = add(new THREE.Group()); h.add(hm); hm.position.y = 0; h.userData.k = k; return h; });
const ban = makeTitleHammer('BAN', '#e4231b', '#1b1b22'); { ban.children.filter(o => o.rotation.y).forEach(o => o.rotateZ(PI)); ban.rotation.y = PI / 2; } const banG = add(onGrip(ban, 15));
const split = makeCoreSplitter(), aura = makeAuraSword(), WEAP = [HAM[0], HAM[1], HAM[2], ...[split, aura].map(o => { const g = add(new THREE.Group()); o.position.y = 6; o.rotation.x = 0; g.add(o); g.userData.k = 1.25; return g; }), HAM[3]];
const ray = makeRay(); ray.scale.setScalar(1.5); ACT.ricky.f.arms[1].hand.add(ray); const capS = add(makeBigShield(2.7)), swd = add(new THREE.Group()); { const s = makeSword(true); s.position.y = -2; swd.add(s); swd.scale.setScalar(1.6); }
const sun = new THREE.Group(); { [['#ffffff', 1, 1], ['#fff0a0', .5, 1.35], ['#ffb84a', .3, 1.8], ['#ff8ad0', .16, 2.4]].forEach(([c, o, r], i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 24), new THREE.MeshBasicMaterial({ color: c, transparent: i > 0, opacity: o, depthWrite: !i, blending: i ? THREE.AdditiveBlending : THREE.NormalBlending })); sun.add(m); }); scene.add(sun); }
const holo = new THREE.Group(); { for (let i = 0; i < 16; i++) { const a = i * .62, r = 3.4 - i * .1, b = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.2, 1.2), new THREE.MeshBasicMaterial({ color: i > 13 ? '#e8ffff' : i % 2 ? '#2ad4f0' : '#6af0ff', transparent: true, opacity: .85 })); b.position.set(Math.cos(a) * r, i * .42, Math.sin(a) * r); b.rotation.y = -a + PI / 2; if (i === 15) b.scale.setScalar(1.7); holo.add(b); } scene.add(holo); }
const stars = add(makeStars()), dizzyS = [0, 1, 2, 3].map(() => add(makeStars())), streak = makeStreak('#ffd23a'); scene.add(streak);
const auraR = makeAuraFx('#d06aff', 4.6), auraR2 = makeAuraFx('#ffd23a', 3.4), auraD = makeAuraFx('#4af0ff', 4.6); scene.add(auraR, auraR2, auraD); [auraR, auraR2, auraD].forEach(a => { a.children[0].material.opacity = .06; });
const BM = [['#c04aff', 1.1], ['#4ae8ff', 1.1], ['#ff5a4a', .6], ['#ff5a4a', .6], ['#ffb02a', 1.1], ['#5ab8ff', .5], ['#ffd23a', .5], ['#7dff7a', .5], ['#ff8a3a', .5], ['#ffffff', .13], ['#ffffff', .13], ['#c04aff', 2.6], ['#4ae8ff', 2.6]].map(([c, r]) => { const b = makeBigBeam(c, r); scene.add(b); return b; });
const MN = 90, motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.42, 1), glow('#e8a0ff', 2.4), MN), MO = new THREE.Object3D(); motes.frustumCulled = false; scene.add(motes);
const mote = (i, v, s) => { MO.position.copy(v); MO.scale.setScalar(Math.max(.0001, s)); MO.updateMatrix(); motes.setMatrixAt(i, MO.matrix); };
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);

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
const PP = [...Array(40)].map((_, i) => i && i < 31 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const scared = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.x += Math.sin(t * 38 + k) * .07; p.look = Math.sin(t * 7 + k) * .35; return p; };
const run = (p, t, k) => walkA(p, t * 1.7, k, .95), wave = (p, t, k) => { p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .35]; return p; }, champ = p => { p.armR = [-2.85, .2]; p.armL = [-.5, .95]; return p; };
const clap = (p, t, k) => { p.armL = p.armR = [-1.25 + Math.sin(t * 13 + k) * .12, -.5 + Math.abs(Math.sin(t * 13 + k)) * .3]; return p; }, crossed = p => { p.armL = p.armR = [-1.15, -.75]; return p; }, huh = p => { p.armL = p.armR = [-1.9, 1]; return p; };
const HX = 24, HZ = -10, HS = 2.2, FALLT = T.fall;
const flipA = (p, th) => { p.lean = th; p.y = (p.y || 0) + 4 - 4 * Math.cos(th); p.x -= Math.sin(p.ry) * 4 * Math.sin(th); p.z -= Math.cos(p.ry) * 4 * Math.sin(th); return p; };
const AUD = { steve: [-13, -4], spider: [-6, -7], gon: [1, -8], goku: [8, -8], opm: [15, -8], toast: [23, -6], moo: [31, -7], snaky: [38, -4], mayor: [45, -7], chill: [-41, 6] };
// hanging on: hands at (hx,hy,hz), the feet stream towards the portal, a = how far from straight up
const hang = (p, hx, hy, hz, a, t, k, len = 8.6) => { a += Math.sin(t * 9 + k) * .07; p.x = hx + Math.sin(a) * len; p.y = hy + Math.cos(a) * len; p.z = hz + Math.sin(t * 7 + k) * .25; p.ry = 0; p.roll = PI - a; p.armL = p.armR = [-3.05, .12]; p.legs = [Math.sin(t * 13 + k) * .4, -Math.sin(t * 13 + k) * .4]; return p; };
const GRIP = { ricky: [-21.4, 17.4, 0], dad: [-22, 11.4, .5], steve: [-24.5, 14.4, 0], spider: [-22, 6, .5], goku: [-27.5, 17.4, .5], gon: [-28.5, 11.5, .5], opm: [-25.6, 7.5, .5], toast: [-31, 14, .5], moo: [-31, 8, 2], snaky: [-26.5, 3.5, 3] };
const PC = [4, 37, -14];
function sucked(p, n, t, k) { // from T.suck on: everybody flies to the tower and holds on, then lets go
  const G = GRIP[n], i = Object.keys(GRIP).indexOf(n), t0 = T.suck + .15 + i * .07, s = { x: p.x, z: p.z, y: p.y || 0 }, u = up(t, t0, t0 + .9);
  if (t < t0) return scared(p, t, k); const q1 = hang({ ...p }, ...G, .8, t, k); if (u < 1) { q1.x = lerp(s.x, q1.x, u); q1.z = lerp(s.z, q1.z, u); q1.y = lerp(s.y, q1.y, u) + Math.sin(u * PI) * 5; q1.roll *= u; return q1; } return q1; }
const flyIn = (p, n, t, k) => { const i = Object.keys(GRIP).indexOf(n), t0 = T.sucked - .15 + i * .1, u = clamp(seg(t, t0, t0 + 1.25), 0, 1); if (u <= 0) return p; const e = u * u, a = u * 7 + i, r = 9 * Math.sin(u * PI) * .7; p.x = lerp(p.x, PC[0], e) + Math.cos(a) * r; p.y = lerp(p.y || 0, PC[1] - 4, e) + Math.sin(a) * r * .6; p.z = lerp(p.z, PC[2], e); p.roll = (p.roll || 0) + u * 8; p.lean = Math.sin(u * 9 + i) * .8 * Math.min(1, u * 4); p.scale = Math.max(.02, 1 - e * .97); p.armL = p.armR = [-2.6, .7]; if (u >= 1) p.vis = false; return p; };
function rickyYard(p, t, k) {
  const S = (x, z, tx = 20, tz = 12) => { p.x = x; p.z = z; p.ry = faceTo(x, z, tx, tz); return p; };
  if (t < PP[2]) { p.x = 0; p.z = 15; if (inn(t, .8, 7)) { champ(p); p.y = Math.abs(Math.sin(t * 6.5)) * .7; return p; } return wave(p, t, k); }
  if (t < PP[3]) { S(-8, 14, 8, 12); p.ry *= .75; if (t < T.join) return p; if (t < T.cool) { p.armL = p.armR = [-2.3, -.45]; p.y = 1.6 * pulse(t, T.join + .3, .5); return p; } return t > T.mayor ? huh(p) : clap(p, t, k); }
  if (t < PP[4]) { S(-8, 13, 8, 12); if (t > T.chall - .1) { p.armR = [-1.6, -.05]; p.armL = [-.5, .9]; p.lean = .12 * pulse(t, T.chall, .6); } return p; }
  if (t < PP[5]) { S(-14, 12); p.lean = .1; p.legs = [.4, -.4]; const i = T.vs.findIndex(x => inn(t, x, x + .6)); if (i === 0) p.armL = p.armR = [-2.8, .5]; else if (i === 1) run(p, t, k); else { p.armL = [-1.2, -.2]; p.armR = [-1.5, .1]; } return p; }
  if (t < T.land + .1) { const J = [-24.6, -3, 18.4], u = up(t, T.jump - .1, T.jump + .75); S(-14, 12, 22, 10); if (u < 1) { p.x = lerp(-14, J[0], u); p.z = lerp(12, J[1], u); p.y = J[2] * u + Math.sin(u * PI) * 6; if (u > 0) { p.armL = p.armR = [-2.9, .3]; p.legs = [.6, -.5]; } return p; }
    [p.x, p.z, p.y] = J; p.ry = faceTo(J[0], J[1], 22, 10); if (t < T.fire) { p.armR = [-2.7 + 1.2 * up(t, T.fire - .2, T.fire), .1]; p.armL = [-.5, .8]; return p; } if (t < T.block) { p.armR = [-1.4, 0]; p.armL = [-.5, .8]; p.lean = .15 * pulse(t, T.fire, .5); return p; } if (t < PP[7]) { p.armL = p.armR = [-2.3, -.45]; return p; } if (t < T.homing) { return huh(p); } if (t < T.hit) { p.armR = [-2 + Math.sin(t * 4) * .3, -.1]; p.armL = [-.5, .9]; return p; } if (t < T.armor) return cheerA(p, t, k);
    if (t < T.shot + .25) { p.armL = p.armR = [-2.4, .5]; return p; } const d = clamp(seg(t, T.shot + .25, T.land), 0, 1), a = J, b = [-12, 13, 0]; p.x = lerp(a[0], b[0], d); p.z = lerp(a[1], b[1], d); p.y = lerp(a[2], 0, d * d) + Math.sin(d * PI) * 7; if (d < 1) { p.ry = .5; flipA(p, d * PI * 2); p.armL = p.armR = [-2.6, .7]; } return p; }
  if (t < PP[9]) { S(-12, 13); return huh(p); }
  if (t < T.back) { S(-4, 13, 5, 13); p.ry = .7; p.armR = [-1.7, .7]; p.armL = [-2.5 + Math.sin(t * 8) * .2, .5]; return p; }
  if (t < T.now) { S(20, 7, 0, 14); p.armR = [-2.35, -.45]; p.armL = [-.6, .4]; p.look = Math.sin(t * 3) * .1; return p; }
  if (t < PP[10]) { S(-9, 13, 6, 13); return cheerA(p, t, k); }
  if (t < PP[11]) { S(-7, 13, 7, 12); const u = up(t, T.ban - .3, T.ban + .3), sw = clamp(seg(t, T.banhit - .22, T.banhit), 0, 1); if (t < T.banhit + .3) { p.armR = p.armL = [lerp(-.6, lerp(-3, -1.5, sw), u), -.1]; p.lean = lerp(-.12, .2, sw) * u; p.y = 2.5 * pulse(t, T.banhit - .4, .5); return p; } p.x -= 3 * up(t, T.banhit + .1, T.banhit + .5); if (t < T.cant) { p.roll = Math.sin(t * 40) * .05; p.armL = p.armR = [-1.4, .4]; return p; } return huh(p); }
  if (t < T.boom) { S(-16, 12, 16, 12); if (t < T.clash) { p.armL = p.armR = [-2.8 + Math.sin(t * 30) * .05, .5]; p.y = 1.6 * up(t, T.charge, T.clash) + Math.sin(t * 5) * .2; return p; } p.armL = p.armR = [-1.55, -.1]; p.lean = .25; p.legs = [.6, -.6]; p.x += Math.sin(t * 45) * .1; return p; }
  const fl = clamp(seg(t, T.boom, T.boom + .9), 0, 1); S(lerp(-16, -24, fl), 13, 16, 12); if (fl < 1) { p.y = Math.sin(fl * PI) * 9; flipA(p, -fl * PI * 2); p.armL = p.armR = [-2.4, .8]; return p; }
  if (t < T.boom + 2.2) { p.ry = .3; p.sit = 1; p.y = -.1; p.look = Math.sin(t * 6) * .5; p.armL = p.armR = [.3, .5]; return p; } p.ry = .3; if (t < T.suck + .1) { p.armL = p.armR = [-2.4, .7]; p.nod = -.35; p.lean = -.1; return p; }
  if (t < T.ev[0] - .75) { p = sucked(p, 'ricky', t, k); const w = up(t, T.heavy, T.little + .2) * .55 - up(t, T.slip, T.slip + .5) * .35; return t > T.heavy ? hang(p, ...GRIP.ricky, .8 + w, t, k) : p; }
  const d = clamp(seg(t, T.ev[0] - .75, T.ev[0] - .1), 0, 1); hang(p, ...GRIP.ricky, 1, t, k); const q0 = { ...p }; Object.assign(p, { x: lerp(q0.x, -9, d), y: lerp(q0.y, 0, d * d), z: lerp(q0.z, 13, d), ry: .15, roll: q0.roll * (1 - d), legs: [0, 0], armL: [-.5, .5], armR: [-.5, .5] });
  if (d >= 1) { T.ev.forEach(x => { p.y += 1.2 * pulse(t, x - .2, .22); p.lean = (p.lean || 0) + .1 * pulse(t, x, .25); }); p.armL = p.armR = [-1.1 + Math.sin(t * 20) * .04, .75]; if (t > PP[16] - .2) { p.y = 2.4 * up(t, PP[16] - .2, T.nouse + .3) + Math.sin(t * 14) * .4; p.roll = Math.sin(t * 11) * .16; p.armL = p.armR = [-2.4 + Math.sin(t * 15) * .3, .9]; p.legs = [Math.sin(t * 12) * .5, -Math.sin(t * 12) * .5]; } } return flyIn(p, 'ricky', t, k);
}
function dadYard(p, t, k) {
  const S = (x, z, tx = -16, tz = 12) => { p.x = x; p.z = z; p.ry = faceTo(x, z, tx, tz); return p; };
  if (t < T.join) return OFF;
  if (t < PP[3]) { const u = clamp(seg(t, T.join, T.join + .55), 0, 1); S(8, 12); p.ry = -.15; p.y = 34 * (1 - u * u); if (u < 1) { p.armL = p.armR = [-2.6, .8]; return p; } p.y = 0; if (t < T.join + 1.1) { p.legs = [.9, -.4]; p.lean = .35; p.armR = [.5, .4]; p.armL = [-1.2, .2]; return p; } if (t < T.good) { crossed(p); p.look = 0; p.nod = .08 * Math.sin(t * 5); return p; } if (t < T.mayor) { const v = clamp(seg(t, T.good, T.good + .8), 0, 1); p.y = Math.sin(v * PI) * 7; if (v < 1) { flipA(p, v * PI * 2); p.armL = p.armR = [-1.6, .9]; } else champ(p); return p; } p.armR = [-2.5, -.2]; p.armL = [-.5, .95]; p.y = Math.abs(Math.sin(t * 7)) * .5; return p; }
  if (t < PP[4]) { S(8, 12, -8, 13); if (t < T.ok) { p.ry *= .85; p.look = Math.sin(t * 2) * .2; return p; } p.nod = .3 * Math.sin((t - T.ok) * 12) * (t < T.ok + .8 ? 1 : 0); p.armR = [-1.6, -.1]; p.armL = [-.5, .9]; return p; }
  if (t < PP[5]) { S(14, 12); p.legs = [.4, -.4]; if (t > T.tech) { p.armL = p.armR = [-2.3, .9]; return p; } p.armL = [-1.2, -.2]; p.armR = [-1.4, .1]; return p; }
  if (t < PP[9]) { S(22, 10, -24, -3); if (t < T.shield - .1) { p.armL = p.armR = [-1.2, .2]; p.look = -.1; p.nod = -.2; return p; } if (t < T.block + .7) { p.armL = p.armR = [-1.55, -.15]; p.lean = .15 - .4 * pulse(t, T.block, .5); p.x += 1.5 * up(t, T.block, T.block + .15); p.nod = -.15; return p; } if (t < T.turn) { p.x = 23.5; crossed(p); p.nod = .08 * Math.sin(t * 6); return p; } p.x = 23.5; if (t < T.hit) { const u = up(t, T.turn + .2, T.turn + .8); p.ry += Math.sin(t * 5) * .4 * u; p.armL = p.armR = [-1.9 * u, .8]; if (t > T.hit - .8) { p.ry = .9; p.armL = p.armR = [-2.4, .6]; } return p; } if (t < T.armor) { p.roll = Math.sin(t * 40) * .06 * (1 - up(t, T.hit + .5, T.hit + 1)); p.armL = p.armR = [-1, .6]; p.ry = -.6; return p; } if (t < T.shot - .3) { p.ry = -.5; champ(p); p.armL = p.armR = [-1.2, 1]; return p; } p.armL = p.armR = [-1.1, .8]; p.lean = -.06; T.bars.forEach(x => p.lean -= .1 * pulse(t, x, .25)); p.nod = -.25; return p; }
  if (t < T.back) { S(4.5, 13, -5, 13); p.ry = -.6; p.armL = [-1.7, .6]; p.nod = .1 * Math.sin(t * 7); return p; }
  if (t < T.now) { const u = clamp(seg(t, T.back + .1, T.back + 1.15), 0, 1), f = up(t, T.back + 1.15, T.back + 1.55); p.x = lerp(-22, 0, u); p.z = 14; p.ry = PI / 2 - .25; if (u < 1) { run(p, t, k); p.roll = Math.sin(t * 13) * .22; p.armL = p.armR = [-2.4 + Math.sin(t * 17), .9]; return p; } p.x += 5 * f; p.lean = 1.5 * f; p.y = Math.sin(f * PI) * 2.4 + .6 * f; p.armL = p.armR = [-3, .4]; if (t > T.back + 1.7) p.legs = [Math.sin(t * 10) * .4, -Math.sin(t * 10) * .4]; return p; }
  if (t < PP[10]) { const v = clamp(seg(t, T.now, T.now + .9), 0, 1); S(6, 13); p.ry = -.15; if (v < 1) { p.y = Math.sin(v * PI) * 9; flipA(p, v * PI * 4); p.armL = p.armR = [-1.6, .9]; } else champ(p); return p; }
  if (t < PP[11]) { S(7, 12, -7, 13); if (t < T.banhit - .4) { p.look = Math.sin(t * 2) * .2; if (t > T.ban - .2) p.nod = -.2; return p; } if (t < T.mayor2) { p.bob = -.4 * pulse(t, T.banhit, .3); return crossed(p); } p.ry = -.35; if (t > T.cant) { p.armR = [-1.9, .1]; p.look = Math.sin(t * 9) * .35; p.armL = [-.5, .95]; return p; } p.armR = [-2.5, -.2]; p.armL = [-.5, .95]; return p; }
  if (t < T.boom) { S(16, 12, -16, 12); if (t < T.clash) { p.armL = p.armR = [-1.3, 1.1]; p.y = 1.6 * up(t, T.charge, T.clash) + Math.sin(t * 5 + 1) * .2; return p; } p.armL = p.armR = [-1.55, -.1]; p.lean = .25; p.legs = [.6, -.6]; p.x += Math.sin(t * 45 + 1) * .1; return p; }
  const fl = clamp(seg(t, T.boom, T.boom + .9), 0, 1); S(lerp(16, 21, fl), 13); if (fl < 1) { p.y = Math.sin(fl * PI) * 9; flipA(p, -fl * PI * 2); p.armL = p.armR = [-2.4, .8]; return p; }
  if (t < T.boom + 2.2) { p.ry = -.3; p.sit = 1; p.y = -.1; p.look = Math.sin(t * 6 + 1) * .5; p.armL = p.armR = [.3, .5]; return p; } p.ry = -.3; if (t < T.suck + .1) { p.armL = p.armR = [-2.4, .7]; p.nod = -.35; return p; }
  if (t < T.ve[0] - .75) return sucked(p, 'dad', t, k);
  const d = clamp(seg(t, T.ve[0] - .75, T.ve[0] - .1), 0, 1); hang(p, ...GRIP.dad, .8, t, k); const q0 = { ...p }; Object.assign(p, { x: lerp(q0.x, 11, d), y: lerp(q0.y, 0, d * d), z: lerp(q0.z, 12, d), ry: -.15, roll: q0.roll * (1 - d), legs: [0, 0], armL: [-.5, .5], armR: [-.5, .5] });
  if (d >= 1) { T.ve.forEach(x => { p.y += 1.2 * pulse(t, x - .2, .22); p.lean = (p.lean || 0) + .1 * pulse(t, x, .25); }); p.armL = p.armR = [-1.1 + Math.sin(t * 20) * .04, .75]; if (t > PP[16] - .2) { p.y = 2.4 * up(t, PP[16] - .2, T.nouse + .3) + Math.sin(t * 14 + 2) * .4; p.roll = Math.sin(t * 11 + 2) * .16; p.armL = p.armR = [-2.4 + Math.sin(t * 15) * .3, .9]; p.legs = [Math.sin(t * 12) * .5, -Math.sin(t * 12) * .5]; } } return flyIn(p, 'dad', t, k);
}
// ---- in the lab
const GANG = { ricky: [-9, 17], dad: [0, 18], steve: [-17, 15], spider: [-24, 12], goku: [-14, 8], gon: [-5, 9], opm: [-22, 4], toast: [-33, 10], moo: [-38, 16], snaky: [-31, 19] };
const DUCK = { ricky: [-12, 17], dad: [4, 19], steve: [-18, 17], spider: [-24, 16], goku: [-15, 11], gon: [-9, 11.5], opm: [-21, 10], toast: [-29, 12], moo: [-32, 17], snaky: [-29, 20] };
const WIN = { ricky: [-4, 18], dad: [4, 18], steve: [-12, 17], spider: [-19, 14], goku: [-14, 9], gon: [-6, 9], opm: [11, 10], toast: [-28, 12], moo: [-33, 17], snaky: [12, 19] };
const DZ = { iron: [22, 13], cap: [28, 10], green: [36, 5], av0: [34, 13], av1: [40, 11], av2: [29, 3], bat: [46, 13], dc0: [52, 10], dc1: [58, 13], dc2: [44, 4], dc3: [53, 3] };
const face = (p, k = 1) => { p.ry = lerp(0, faceTo(p.x, p.z, HX, HZ), k); return p; }, shoot = p => { p.armR = [-1.75, 0]; p.armL = [-.5, .85]; p.lean = .1; return p; }, dodge = (p, t, t0, dx, k) => { const u = clamp(seg(t, t0, t0 + .6), 0, 1); if (u > 0 && u < 1) { p.y = (p.y || 0) + Math.sin(u * PI) * 6; p.x += dx * Math.sin(u * PI); p.armL = p.armR = [-2.4, .8]; p.roll = Math.sin(u * PI * 2) * .5; } return p; };
const FDX = { ricky: -4, dad: 4, steve: -5, spider: -6, goku: 5, gon: 5, opm: -4, toast: -3, moo: -3, snaky: 4 };
function labPose(p, n, t, k) {
  const A = ACT[n], fig = A.type === 'fig', ric = n === 'ricky', dad = n === 'dad', cr = () => fig ? cheerA(p, t, k) : glad(p, n, t, k); [p.x, p.z] = GANG[n]; p.ry = -p.x * .012; const i = Object.keys(GANG).indexOf(n);
  if (t < PP[18]) { const u = clamp(seg(t, T.lab + i * .05, T.lab + .55 + i * .05), 0, 1); p.y = 38 * (1 - u * u); if (u < 1) { p.roll = (1 - u) * 5; if (fig) p.armL = p.armR = [-2.6, .8]; return p; } if (t < T.lab + 1.4) { p.sit = fig ? 1 : 0; p.look = Math.sin(t * 7 + k) * .6; return p; } if (t < T.ltech) { p.ry = faceTo(p.x, p.z, -46, -33); p.nod = -.25; if (n === 'steve' || n === 'moo') { p.x = n === 'moo' ? -44 : -50; p.z = -16; p.ry = PI + (n === 'moo' ? .15 : -.1); p.nod = -.3; } if (ric) { p.x = -37; p.z = -16; p.ry = PI + .3; p.armL = p.armR = [-2.3, -.4]; return p; } return fig && k % 2 ? huh(p) : p; } p.ry = faceTo(p.x, p.z, 40, -40); if (ric) { p.armL = p.armR = [-2.3, -.4]; p.y = Math.abs(Math.sin(t * 7)) * .5; return p; } if (dad) { p.armR = [-1.7, .1]; return p; } return p; }
  if (t < PP[19]) { p.ry = faceTo(p.x, p.z, 34, 0); if (t < T.av - .9) { p.look = Math.sin(t * 5 + k) * .6; return fig && k % 2 ? huh(p) : p; } return fig ? (k % 2 ? scared(p, t, k) : (p.armL = p.armR = [-1.7, .7], p)) : p; }
  if (t < T.fuse) { p.ry = faceTo(p.x, p.z, 20, 0); if (!ric) return p; const u = up(t, PP[19] + .1, T.ban2 - .2), sw = clamp(seg(t, T.ban2 - .1, T.ban2 + .12), 0, 1); p.x = lerp(-9, 3, u); p.z = lerp(17, 12, u); p.ry = faceTo(p.x, p.z, 14, 3); if (u < 1) { run(p, t, k); p.armR = [-2.9, 0]; return p; } if (t > T.nouse2) return huh(p); p.armR = p.armL = [lerp(-3, -1.5, sw), -.1]; p.lean = lerp(-.12, .2, sw); return p; }
  if (t < PP[20]) { if (ric) { const u = up(t, T.fuse, T.fuse + .8); p.x = lerp(3, -9, u); p.z = lerp(12, 17, u); } face(p); p.nod = -.35 * up(t, T.gi[0], T.gi[3]); if (t > T.gi[0]) { p.y = .8 * T.gi.reduce((s, x) => s + pulse(t, x, .3), 0) + 2 * pulse(t, T.big, .4); return fig ? scared(p, t, k) : p; } return fig ? huh(p) : p; }
  if (t < PP[21]) { face(p); p.nod = -.15; const W = { ricky: 0, goku: 1, opm: 1, dad: 2, steve: 3, gon: 3 }[n]; if (W === undefined) return t > T.never + .5 && fig ? huh(p) : p; const a = T.at[W]; if (t < a - .5) return p; if (W < 3) { if (t < a + .4) return shoot(p); } else { const u = clamp(seg(t, a - .5, a), 0, 1), d = clamp(seg(t, a, a + .7), 0, 1), G = GANG[n]; const X = [n === 'gon' ? 13 : 9, 1, n === 'gon' ? 11 : 15]; if (d < 1) { const e = t < a ? u : 1 - d; p.x = lerp(G[0], X[0], e); p.z = lerp(G[1], X[1], e); p.y = lerp(0, X[2], e) + Math.sin(e * PI) * 3; if (t < a) { p.armR = [-1.6, 0]; p.lean = .5; p.legs = [.5, -.6]; } else { flipA(p, -d * PI * 2); p.armL = p.armR = [-2.4, .7]; } return p; } } return t > T.never + .3 ? huh(p) : p; }
  if (t < PP[22]) { if (n === 'spider') { const u = clamp(seg(t, T.swoop - .1, T.stuck + .6), 0, 1); if (u > 0 && u < 1) { const a = 2.9 - u * PI * 3.4; p.x = HX + Math.cos(a) * 21 * (1 - .15 * u); p.z = HZ + 6 + Math.sin(a) * 15; p.y = 30 * Math.sin(u * PI) ** .5; p.ry = Math.atan2(Math.sin(a), -Math.cos(a)); p.armR = [-2.9, .1]; p.armL = [-1.4, .4]; p.legs = [.7, -.4]; p.lean = .3; return p; } if (u >= 1) { p.x = -2; p.z = 5; face(p); p.armL = p.armR = [-1.5 + Math.sin(t * 20) * .08, -.1]; p.lean = -.2; return p; } } face(p); p.nod = -.2; return t > T.stuck + .3 ? cr() : t > T.swoop ? (fig ? (p.armR = [-2.3, .1], p) : p) : p; }
  if (t < PP[23]) { const gx = gunX(t), PUSH = { ricky: [-9, 1.5], dad: [-9, 7], steve: [-12, 4], goku: [-4, 8.4] }[n]; if (n === 'spider') { p.x = -2; p.z = 5; face(p); p.armL = p.armR = [-1.5 + Math.sin(t * 20) * .08, -.1]; p.lean = -.2; return p; } if (PUSH) { p.x = gx + PUSH[0]; p.z = 12 + PUSH[1]; p.ry = PI / 2 - .3; if (t < T.labhit - .9) { if (t < T.labhit - 1.5) run(p, t * .8, k); p.armL = p.armR = [-1.5, .05]; p.lean = .25; return p; } if (t < T.labhit) { p.armL = p.armR = [-1.2, -.3]; return p; } return cr(); } p.x -= 8; face(p); return t > T.labhit ? cr() : p; }
  if (t < PP[24]) { if (n === 'dad') p.x = 1; face(p); T.fb.forEach((x, j) => { if ((i + j) % 2 === 0 || ric || dad) dodge(p, t, x + .02, (j % 2 ? -1 : 1) * FDX[n], k); }); if (dad && t > T.fb[0]) { p.armL = p.armR = [-1.55, -.15]; return p; } if (!(p.y > .1) && fig) { p.armL = p.armR = [-2.2, .1]; p.lean = -.1; } return p; }
  if (t < T.explode) { face(p); p.nod = -.15; const a = ric ? T.core : dad ? T.dbeam : T.all; if (t > a - .5) { shoot(p); if (!fig && t > a) { p.y = .4; p.x += Math.sin(t * 40) * .1; } if (ric && t < T.core) p.armR = [-2.8, .1]; if (t > a) p.x += Math.sin(t * 44 + k) * .07; } return p; }
  if (t < T.steve - .1) { const u = up(t, T.explode, T.explode + .6); p.x = lerp(p.x, DUCK[n][0], u); p.z = lerp(p.z, DUCK[n][1], u); face(p); const blow = 1 - up(t, T.steve - .9, T.steve - .2); p.lean = .5 * u * blow; p.armL = p.armR = [-2.0, -.55]; p.nod = .35 * blow; p.x += Math.sin(t * 40 + k) * .12 * blow - 2.5 * pulse(t, T.sun, 4); return p; }
  if (t < PP[26]) { [p.x, p.z] = DUCK[n]; face(p); if (n === 'steve') { const s = up(t, T.steve - .1, T.steve + .4); p.x = lerp(-18, -4, s); p.z = lerp(17, 14, s); face(p); if (s < 1) { run(p, t, k); return p; } const th = (x, w) => { const a = clamp(seg(t, x - .4, x - .1), 0, 1), b = clamp(seg(t, x - .1, x + .08), 0, 1); return t < x + .4 ? lerp(-.3, lerp(-3, -1.3, b), a) : null; }; const a1 = th(T.sh), a2 = th(T.sw); if (t > T.corehit) return cr(); p.armL = [a1 ?? -.5, .1]; p.armR = [a2 ?? -.5, .1]; p.lean = .15; p.y = 2 * pulse(t, T.sh - .2, .4) + 2 * pulse(t, T.sw - .2, .4); return p; } return t > T.corehit ? cr() : fig && t > T.sh ? (p.armR = [-2.4, .1], p) : p; }
  if (t < PP[27]) { face(p); if (dad) { p.x = 2; if (t < T.dblast + 1.1) { p.armL = p.armR = [-1.55, -.15]; p.lean = .15; p.x += Math.sin(t * 40) * .06; return p; } return clap(p, t, k); } if (ric) { p.x = -6; if (t < T.turnR) return cr(); if (t < T.ray + .4) { champ(p); p.y = Math.abs(Math.sin(t * 7)) * .4; return p; } p.armR = [-1.95, 0]; p.armL = [-1.7, -.35]; p.lean = .1; if (t > T.melt) p.x += Math.sin(t * 44) * .06; return p; } return t > T.melt ? cr() : p; }
  if (t < FALLT) { face(p); if (ric) { p.x = -10; p.z = 17; const h = T.wp.find(x => inn(t, x - .5, x + .25)); if (t > T.last - .7) { p.x = -7; p.armL = p.armR = [-1.75, -.1]; p.lean = .2; p.legs = [.4, -.4]; p.x += Math.sin(t * 44) * .08; return p; } p.y = 1.6 + Math.sin(t * 4) * .4; if (h) { const s = clamp(seg(t, h - .3, h - .05), 0, 1); p.armR = p.armL = [lerp(-3, -1.4, s), .1]; p.lean = lerp(-.12, .25, s); return p; } p.armL = p.armR = [-2.7, .5]; return p; } if (dad) { p.x = 1; if (t < T.dadall - .1) return p; if (t > T.last - .7) { p.armL = p.armR = [-1.75, -.1]; p.lean = .2; p.legs = [.4, -.4]; p.x += Math.sin(t * 44) * .08; return p; } p.y = 7 * up(t, T.dadall - .1, T.dadall + .5) * (1 - up(t, T.last - 1.3, T.last - .8)); p.armL = p.armR = [-1.4, .9]; return p; } if (t > T.last) return cr(); return t > T.weap && fig && k % 2 ? cr() : p; }
  [p.x, p.z] = WIN[n]; if (t < PP[29]) { face(p, .5); return t > FALLT + .4 ? cr() : p; } p.ry = -p.x * .012;
  if (t < T.own) { if (t > T.claim) { if (ric || dad) { champ(p); if (dad) { p.armL = [-2.85, .2]; p.armR = [-.5, .95]; } p.y = Math.abs(Math.sin(t * 6.5)) * .7; return p; } return cr(); } return p; }
  if (t < PP[30]) { if (ric) { p.x = -7; p.ry = .7; p.armR = [-1.4 + Math.sin(t * 12) * .15, -.1]; p.armL = [-1.3 + Math.sin(t * 12 + 2) * .15, -.1]; return p; } if (dad) { p.x = 7; p.ry = -.7; p.armR = [-1.4 + Math.sin(t * 11) * .15, -.1]; p.armL = [-1.7, .4]; return p; } p.ry = faceTo(p.x, p.z, 0, 16); return fig ? clap(p, t, k) : p; }
  { const j = ['ricky', 'dad', 'steve', 'moo', 'spider', 'toast', 'gon', 'goku', 'snaky', 'opm'].indexOf(n), a = PP[30] + .1 + j * .12, u = clamp(seg(t, a, a + 1.3), 0, 1); p.x = lerp(p.x, -34, u); p.z = lerp(p.z, 4, u); p.ry = faceTo(p.x, p.z, -40, 0); if (u > .92) p.vis = false; p.y = Math.sin(clamp(seg(u, .75, 1), 0, 1) * PI) * 4; return fig ? run(p, t, k) : (p.y += Math.abs(Math.sin(t * 9 + k)), p); }
}
function heroPose(p, n, t, k) {
  const [x, z] = HERO[n], av = n in AV, i = Object.keys(HERO).indexOf(n), t0 = (av ? T.av - .75 : T.dc - .45) + (i % 6) * .1, big = n === 'green'; if (t < t0 || t > T.fuse + 1.2 && t < FALLT) return OFF;
  if (t >= FALLT) { const u = clamp(seg(t, FALLT + (i % 4) * .06, FALLT + 1 + (i % 4) * .06), 0, 1), [dx, dz] = DZ[n]; p.x = lerp(HX, dx, u); p.z = lerp(HZ, dz, u); p.y = lerp(16, 0, u) + Math.sin(u * PI) * 9; p.ry = -.25; if (u < 1) { p.armL = p.armR = [-2.4, .8]; return flipA(p, u * PI * 2 * (i % 2 ? 1 : -1)); } if (t < T.claim) { p.sit = 1; p.y = -.1 * (big ? 6 : 1); p.look = Math.sin(t * 5 + i) * .55; p.tilt = Math.cos(t * 5 + i) * .2; p.roll = Math.sin(t * 3 + i) * .08; p.armL = p.armR = [0, .1]; return p; } p.ry = faceTo(dx, dz, 0, 18) * .7; return t < T.own ? huh(p) : clap(p, t, k); }
  const u = clamp(seg(t, t0, t0 + .5), 0, 1); p.x = x; p.z = z; p.ry = faceTo(x, z, -9, 17) * .8; p.y = 34 * (1 - u * u); if (u < 1) { p.armL = p.armR = [-2.5, .6]; return p; } p.y = 0;
  if (t < T.fuse) { if (t < t0 + .9) { p.legs = [.8, -.3]; p.lean = .25; return p; } if (inn(t, T.ban2, T.ban2 + .5)) { p.roll = Math.sin(t * 40) * .05; return crossed(p); } if (t > T.nouse2 - .1) { p.look = Math.sin(t * 9) * .4; return crossed(p); } p.armL = p.armR = i % 3 === 0 ? [-1.15, -.75] : i % 3 === 1 ? [-.4, .95] : [-1.5, .2]; return p; }
  const v = clamp(seg(t, T.fuse + (i % 5) * .05, T.fuse + 1), 0, 1), a = v * 9 + i, r = (1 - v) * 14 * Math.min(1, v * 5); p.x = lerp(x, HX, v) + Math.cos(a) * r * .5; p.z = lerp(z, HZ, v) + Math.sin(a) * r * .5; p.y = 16 * v; p.roll = v * 9; p.scale = 1 - .7 * v; p.armL = p.armR = [-2.6, .7]; if (v >= 1) p.vis = false; return p;
}
function hulkPose(p, t) {
  if (t < T.fuse + .85 || t > FALLT) return OFF; const g = [T.fuse + .85, ...T.gi]; let s = .5; [.8, 1.15, 1.55, 1.9].forEach((k, i) => { s = lerp(s, k, eo(clamp(seg(t, T.gi[i], T.gi[i] + .25), 0, 1))); }); s = lerp(s, HS, eo(clamp(seg(t, T.big, T.big + .3), 0, 1))); void g;
  p.x = HX; p.z = HZ; p.ry = -.72; p.scale = s; p.armL = -.15 + Math.sin(t * 1.7) * .05; p.armR = -.15 + Math.sin(t * 1.7 + 1) * .05; p.bob = Math.sin(t * 2.1) * .12; p.breakU = 0; p.eyeOn = Math.floor(t * 6) % 23 !== 0; p.spread = .06; p.melt = 0;
  const jolt = (x, d = .7, k = .22) => { p.lean = (p.lean || 0) - k * pulse(t, x, d); p.roll = (p.roll || 0) + Math.sin(t * 40) * .03 * (inn(t, x, x + d) ? 1 : 0); }, proud = (a, b) => { const k = up(t, a, a + .3) * (1 - up(t, b - .3, b)); p.armL = lerp(p.armL, -2.2 + Math.sin(t * 8) * .12, k); p.armR = lerp(p.armR, -2.2 + Math.sin(t * 8) * .12, k); p.spread += .7 * k; p.bob += Math.abs(Math.sin(t * 7)) * .4 * k; };
  if (t < PP[20]) { if (t < T.big) { p.spread = .5; p.armL = p.armR = -.6; } proud(T.big + .1, PP[20] + .3); return p; }
  if (t < PP[21]) { p.armL = p.armR = -.5; p.spread = .5; T.at.forEach(x => { p.bob -= .15 * pulse(t, x, .2); }); proud(T.never + .3, PP[21] + .3); return p; }
  if (t < PP[23]) { if (t > T.swoop) { const w = up(t, T.swoop, T.stuck); p.armL = lerp(-.5, 0, w); p.armR = lerp(-.5, 0, w); p.spread = .06 * w; p.roll = Math.sin(t * 24) * .025 * w; } jolt(T.labhit, 1.3, .32); return p; }
  if (t < PP[24]) { const b = up(t, PP[23], PP[23] + .4); p.spread = .9 * pulse(t, PP[23], .9); p.lean = .06; const c = up(t, T.fb[1] - .3, T.fb[1]) * (1 - up(t, T.fb[2] - .2, T.fb[2] + .1)); p.armL = p.armR = lerp(-.2, -1.25, c) * b; if (t > T.fb[3] - .2) p.nodH = .3; if (inn(t, T.fb[0], T.fb[0] + .5)) p.spread = .6; return p; }
  if (t < PP[25]) { p.armL = p.armR = -1.3; if (t > T.dbeam) p.roll = Math.sin(t * 38) * .02; if (t > T.explode) { p.armL = p.armR = -2; p.spread = .5; p.lean = -.2 * up(t, T.explode, T.explode + .4); } return p; }
  if (t < PP[26]) { p.lean = -.05; p.roll = Math.sin(t * 3) * .04; jolt(T.corehit, 1.2, .3); return p; }
  if (t < PP[27]) { if (inn(t, T.dblast - .1, T.dblast + 1)) { p.lean = -.14; p.roll = Math.sin(t * 40) * .03; } p.melt = up(t, T.melt, T.melt + 1.5); p.armR = -.2; if (p.melt > 0) { p.roll = -.08 * p.melt; p.look = -.5 * p.melt; p.nodH = .3 * p.melt; } return p; }
  p.melt = 1; p.roll = Math.sin(t * 3.4) * .06; T.wp.forEach((x, i) => jolt(x, .5, i === 5 ? .3 : .16)); if (t > T.dadall) p.roll += Math.sin(t * 34) * .02; if (t > T.last - .5) { p.lean = -.14 + Math.cos(t * 4) * .05; p.x += Math.sin(t * 50) * .25; p.roll = Math.sin(t * 5) * .1; } return p;
}
const gunX = t => lerp(-62, -14, up(t, PP[22] + .1, T.labhit - 1.5));

function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, pl = placeAt(t), fig = ty === 'fig';
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25;
  if (ty === 'hulk') return pl === 'lab' ? hulkPose({ ...p, armL: 0, armR: 0, look: 0 }, t) : OFF;
  if (n in HERO) return pl === 'lab' ? heroPose(p, n, t, k) : OFF;
  if (pl === 'tunnel') { const i = Object.keys(GRIP).indexOf(n); if (i < 0) return OFF; const a = i * .628 + t * 1.3, r = n === 'ricky' || n === 'dad' ? 3.6 : 8.6; p.x = Math.cos(a) * r; p.y = 9 + Math.sin(a) * r * .8; p.z = (i % 3) * 5 - 6 + (r < 5 ? 8 : 0); p.roll = t * (i % 2 ? 2.4 : -2) + i; p.lean = Math.sin(t * 3 + i) * .6; p.scale = .82; if (fig) p.armL = p.armR = [-2.4 + Math.sin(t * 15 + k) * .4, .9]; return p; }
  if (pl === 'lab') return n in GANG ? labPose(p, n, t, k) : OFF;
  if (t > 200) { const S = { ricky: [-4, 15], dad: [4.5, 15], steve: [-12, 13], moo: [12, 15], spider: [-19, 10], toast: [20, 12], gon: [27, 8], goku: [-10, 4], snaky: [17, 18], opm: [9, 4], mayor: [36, 6], chill: [-42, 10] }[n], j = ['ricky', 'dad', 'steve', 'moo', 'spider', 'toast', 'gon', 'goku', 'snaky', 'opm'].indexOf(n); [p.x, p.z] = S; if (j >= 0) { const a = T.home - .1 + j * .07, u = clamp(seg(t, a, a + .8), 0, 1); if (u <= 0) return OFF; if (u < 1) { p.x = lerp(-30, S[0], u); p.z = lerp(8, S[1], u); p.y = Math.sin(u * PI) * 5; p.ry = PI / 2; return fig ? run(p, t, k) : p; } } p.ry = -p.x * .012; if (n === 'ricky' && t > T.see) p.armL = [-.4, .9]; return fig ? wave(p, t, k) : glad(p, n, t, k); }
  if (n === 'ricky') return rickyYard(p, t, k); if (n === 'dad') return dadYard(p, t, k);
  const S = AUD[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = -S[0] * .012; const W = (a, b) => inn(t, a, b), cr = () => fig ? cheerA(p, t, k) : glad(p, n, t, k);
  if (!(n in GRIP)) return t > T.boom ? OFF : t < PP[2] ? wave(p, t, k) : W(T.cool, PP[3]) || W(T.now, PP[10]) ? cr() : p;
  if (t < PP[2]) return fig ? wave(p, t, k) : glad(p, n, t, k); if (W(T.back, T.now)) { p.vis = Math.abs(p.x) < 60; return p; }
  if (t < T.boom) { if (W(T.join, T.join + 1) || W(T.good, PP[3]) || W(T.vs[0], T.vs[0] + 1.5) || W(T.block, T.block + 1.4) || W(T.hit, T.armor) || W(T.now, PP[10])) return cr(); if (W(T.turn, T.hit) || W(T.shot, PP[9]) || W(T.clash, T.boom)) return fig ? scared(p, t, k) : p; if (W(T.mayor2, PP[11])) return fig ? huh(p) : p; return p; }
  if (t < T.suck) { p.y = 2.5 * pulse(t, T.boom, .5); p.z -= 2 * up(t, T.boom, T.boom + .3); if (t < T.open) { p.look = Math.sin(t * 5 + k) * .5; return p; } p.nod = -.35; return fig ? huh(p) : p; }
  return flyIn(sucked(p, n, t, k), n, t, k);
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return (f.arms[i].hand).localToWorld(V(0, dy, 0)); };
const HB = (x, y, z) => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.body.localToWorld(V(x, y, z)); }, HA = (i, y = -9.5) => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.arms[i].localToWorld(V(0, y, 0)); };
const WP = o => { o.updateWorldMatrix(true, false); return o.getWorldPosition(V()); };
const poseHulk = (r, t0) => { const h = ACT.hulk.f; h.pose({ ...W3(r), t: t0 }); if (r.vis === false) return; h.head.rotation.x = r.nodH || 0; h.head.rotation.y = r.look || 0; h.arms[0].rotation.z = -(r.spread || 0); if (!r.melt) h.arms[1].rotation.z = r.spread || 0; MELT.forEach(m => m.emissiveIntensity = 1.5 * (r.melt || 0)); };
// ---- the plates of the armor: [piece, when it comes off, where it lands]
const HF1 = [['sh0', T.labhit, 46, 4], ['chest', T.corehit, 16, 3], ['fo1', T.melt + 1.4, 48, 14], ['ha1', T.melt + 1.4, 41, 17], ['up1', T.wp[1], 40, -16], ['shin1', T.wp[2], 40, 11], ['belly', T.wp[3], 30, 16], ['fo0', T.wp[4], 52, 6], ['ha0', T.wp[4], 56, 1], ['th0', T.wp[5], 34, 14], ['sh1', T.wp[5], 60, 9]];
const PIECES = []; { const S = suit.parts, seen = new Set(HF1.map(a => a[0])); HF1.forEach(([k, t, x, z]) => S[k].forEach((m, i) => PIECES.push({ m, t, x: x + i * .4, z: z + i, grp: 0 }))); let i = 0; const rest = [...Object.entries(S).filter(([k]) => !seen.has(k)).flatMap(([, v]) => v), ...suit.F]; rest.filter((m, j) => rest.indexOf(m) === j && !S.tag.includes(m)).forEach(m => { i++; const a = i * 2.4, r = 6 + (i % 5) * 3.4; PIECES.push({ m, t: FALLT + (i % 6) * .05, x: m === S.torso[0] ? 24 : HX + Math.cos(a) * r * 1.8, z: m === S.torso[0] ? -16 : -14 + Math.sin(a) * r * .5 }); }); }
PIECES.forEach((o, i) => { o.c = o.m.clone(); o.c.visible = false; o.c.castShadow = true; scene.add(o.c); o.ax = V(Math.sin(i * 3.1), Math.cos(i * 1.7), Math.sin(i * 5.3)).normalize(); });
let pieceReady = false; const QA = new THREE.Quaternion();
function readyPieces() { pieceReady = true; const done = {}; PIECES.forEach(o => { const tt = q(Math.min(o.t, FALLT - .02)); if (done.t !== tt) { poseHulk(actorPose('hulk', tt), tt); ACT.hulk.f.root.updateMatrixWorld(true); done.t = tt; } o.p0 = V(); o.q0 = new THREE.Quaternion(); o.s0 = V(); o.m.matrixWorld.decompose(o.p0, o.q0, o.s0); const g = o.m.geometry.parameters || {}, flat = g.height > 1.4 * (g.width || 9), hh = (flat ? g.depth || g.width : g.height || g.radius * 2 || 1.5) / 2; o.q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(flat ? PI / 2 : 0, o.x * 2.1, 0, 'YXZ')); o.p1 = N(o.x, o.z, hh * HS + .25); }); }

// ============ state ============
const LOOK = { yard: ['#fff4e0', 2.6, 3.0, .6, .5], storm: ['#e0b0ff', 1.9, 2.5, .48, .6], tunnel: ['#c8a0ff', 1.6, 2.4, .5, .9], lab: ['#f0f4ff', 2.5, 2.9, .6, .8] };
function coreAt(t) { // Ricky's core before he throws it
  const h = () => handOf('ricky', 1, -1.9), a = (y = 12.6) => headOf('ricky', y); if (inn(t, T.jump + .8, T.fire)) return [h(), 1.2 + .4 * pulse(t, T.jump + .8, .5)]; if (inn(t, T.core - 1.1, T.core)) return [h(), 1.3]; if (inn(t, T.last - 1.4, T.last - .55)) return [a(), 1.6]; return null; }
const drawBeams = (t0, pl) => {
  BM.forEach(b => b.visible = false); const pw = (a, b, e = .12) => up(t0, a, a + .08) * (1 - up(t0, b - e, b)), on = (i, A, B, a, b, k = 1) => { if (inn(t0, a, b)) BM[i].update(A(), B(), k * pw(a, b), t0); }, tip = i => () => WP(tech.tips[i]), RH = () => handOf('ricky', 1, -1.6), DH = () => WP(shieldD).add(V(.6, 0, 0));
  if (pl === 'yard') { T.bars.forEach((x, i) => { on(2 + i % 2, tip(i % 2), () => N(-25 + i * 1.5, -2, 17 + i * 1.6), x, x + .34, .9); }); on(4, () => handOf('ricky', 1, -1), () => N(0, 12, 8), T.clash, T.boom + .1, 0); on(11, () => N(-13, 12, 6.2), () => N(-.5, 12, 7.5), T.clash, T.boom + .1, .55); on(12, () => N(13, 12, 6.2), () => N(.5, 12, 7.5), T.clash, T.boom + .1, .55); }
  if (pl === 'lab') { const CH = (x = 0, y = 0) => () => HB(x, 10.6 + y, 2.8); on(5, () => handOf('goku', 1, -1), CH(-1.5, 2), T.at[1], T.at[1] + .5); on(6, () => handOf('opm', 1, -1), CH(1.5, -1), T.at[1], T.at[1] + .5); if (inn(t0, T.swoop - .1, T.stuck + .5)) { BM[9].update(handOf('spider', 1, -.5), N(14, -6, 58), 1, t0); BM[10].update(handOf('spider', 0, -.5), HB(Math.cos(t0 * 9) * 5, 12 - seg(t0, T.swoop, T.stuck) * 6, 3), 1, t0); }
    on(4, () => WP(gun.tip), CH(-2, 2.4), T.labhit - .15, T.labhit + .8, 1.5); const F = T.fb, G = (x, z) => () => N(x, z, 1); on(4, CH(0, 0), () => N(lerp(-26, 4, seg(t0, F[0], F[0] + .6)), 21, .5), F[0], F[0] + .6, 1.3); on(2, () => HA(0), G(-3, 22), F[1], F[1] + .55, 1.4); on(3, () => HA(1), G(-20, 18), F[1], F[1] + .55, 1.4); on(2, () => WP(dress.gun[0]), G(-14, 24), F[2], F[2] + .7, 1); on(3, () => WP(dress.gun[1]), G(4, 23), F[2], F[2] + .7, 1); on(0, () => HB(-.5, 14.3, 2), () => N(lerp(4, -26, seg(t0, F[3], F[3] + .9)), 20, .5), F[3], F[3] + .9, .7); on(1, () => HB(.5, 14.3, 2), () => N(lerp(6, -23, seg(t0, F[3], F[3] + .9)), 20, .5), F[3], F[3] + .9, .7);
    const E = T.explode + .5; on(0, RH, CH(-.8, 0), T.core, E, 1.3); on(1, () => handOf('dad', 1, -1.6), CH(.8, .4), T.dbeam, E, 1.3); [['goku', 5, -1.6, 1.8], ['opm', 6, 1.6, -1.5], ['gon', 7, 1.8, 1.8], ['toast', 8, -1.8, -1.2]].forEach(([n, i, x, y]) => on(i, () => n === 'toast' ? headOf('toast', 6).add(V(1.5, 0, 0)) : handOf(n, 1, -1), CH(x, y), T.all, E, 1.3));
    on(1, DH, CH(0, 0), T.dblast - .1, T.dblast + 1, 1.5); if (inn(t0, T.melt, T.melt + 1.9)) BM[4].update(WP(ray.tip), HA(1, -5), pw(T.melt, T.melt + 1.9), t0); if (inn(t0, T.dadall + .3, T.last - .8)) { const f = Math.floor(t0 * 5) % 2; BM[2 + f].update(WP(drones[f]), HB(f ? 2 : -2, 12, 2.5), .7, t0); on(1, DH, CH(0, 1), T.dadall + .8, T.last - .9, 1); } on(11, () => handOf('ricky', 1, -1.8), CH(-.4, 0), T.last - .55, FALLT + .3, 1); on(12, () => handOf('dad', 1, -1.8), CH(.4, .5), T.last - .45, FALLT + .3, 1); }
};
function state(t0) {
  const t = q(t0), st = shotAt(t0), pl = placeAt(t0), yd = pl === 'yard', lb = pl === 'lab', sto = yd && t0 > T.open - .2 && t0 < 200, [kc, ki, sk, env, hl] = LOOK[sto ? 'storm' : pl], R0 = ACT.ricky.f.root.position, D0 = ACT.dad.f.root.position; if (!pieceReady) readyPieces();
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = sk; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  Object.entries(SETS).forEach(([k, g]) => g.visible = k === pl); blue.visible = yd && !sto; storm.visible = sto; dark.visible = lb || pl === 'tunnel'; DESK.forEach(o => o.visible = false);
  if (yd) { yard.set(t0, 0); const k = eo(clamp(seg(t0, T.open, T.open + 1.1), 0, 1)) * (t0 < 200 ? 1 : 0); portal.set(t0, k, up(t0, T.suck - .2, T.suck + .6)); gate2.set(t0, t0 > 200 ? 1 - up(t0, T.home + 1.2, T.home + 1.8) : 0, 0); tower.visible = !inn(t0, T.back, T.now); const sh = sto ? up(t0, T.suck, T.suck + 1) : 0; tower.rotation.z = Math.sin(t0 * 23) * .008 * sh; }
  if (lb) { lab.set(t0, { ours: up(t0, T.claim, T.claim + .6) }); gate.set(t0, eo(clamp(seg(t0, PP[30] - .2, PP[30] + .5), 0, 1)), 0); gate.rotation.y = .5; gun.visible = inn(t0, PP[22], PP[24]); if (gun.visible) { const x = gunX(t0); gun.position.copy(N(x, 12)); gun.rotation.y = .5; gun.barrel.rotation.z = .42 * up(t0, T.labhit - 1.5, T.labhit - .9); gun.barrel.position.x = -2.4 * pulse(t0, T.labhit - .1, .4); gun.set(t0, up(t0, T.labhit - 1.3, T.labhit - .1) * (1 - up(t0, T.labhit + .6, T.labhit + .9))); } }
  if (pl === 'tunnel') { tunnel.tex.offset.y = -t0 * 1.6; tunnel.cubes.forEach((m, i) => { const a = hash(i) * PI * 2, r = 5 + hash(i * 3.3) * 9, z = ((hash(i * 7.1) * 140 + t0 * 70) % 140) - 110; m.position.set(Math.cos(a) * r, Math.sin(a) * r, z); m.rotation.set(t0 * 2 + i, t0 * 3, i); }); }
  // what they wear
  tech.set(yd && t0 < 200 ? (t0 < T.hit + .1 || inn(t0, T.back, T.now) ? 0 : t0 < T.back ? up(t0, T.hit + .1, T.hit + .7) : 1) : 1, t0); ACT.dad.f.hat.rotation.z = inn(t0, T.back, T.now) ? .5 : 0; ACT.dad.f.hat.position.x = inn(t0, T.back, T.now) ? .4 : 0;
  { let r = 0, d = 0; if (yd && t0 < 200) { r = up(t0, T.heavy, T.heavy + .3); T.ev.forEach((x, i) => { r = Math.max(r, 1 + i + up(t0, x - .05, x + .15)); }); if (t0 < T.ev[0] - .1) r = up(t0, T.heavy, T.heavy + .3); T.ve.forEach((x, i) => { if (t0 > x - .05) d = 1 + i + up(t0, x - .05, x + .15); }); if (t0 < T.ve[0] - .05) d = 0; } heavyR.set(r); heavyD.set(d); }
  ray.visible = lb && inn(t0, T.ray - .1, PP[27]); if (ray.visible) ray.scale.setScalar(Math.max(.01, 1.5 * eo(clamp(seg(t0, T.ray - .1, T.ray + .25), 0, 1))));
  // the cast
  Object.entries(ACT).forEach(([n, a]) => { const r = actorPose(n, t); if (a.type === 'hulk') return poseHulk(r, t0); a.f.pose({ ...W3(r), t: t0, blink: r.blink || (blink(t, a.k) && a.type === 'fig') }); });
  // the giant suit
  const hv = lb && ACT.hulk.f.root.visible; dress.set(t0, hv); { const s = ACT.hulk.f, big = hv && t0 > T.big; void s; void big; }
  crk.set(t0, { gone: !hv || t0 > T.corehit, hole: 0, sockets: 0, cracks: t0 < T.labhit ? 0 : t0 < T.explode ? 3 : 5, sparks: inn(t0, T.labhit, PP[23]) || inn(t0, T.steve, T.corehit) }); webWrap.set(hv ? t0 < PP[23] + .1 ? clamp(seg(t0, T.swoop + .4, T.stuck + .45), 0, 1) : 0 : 0);
  PIECES.forEach(o => { const off = t0 >= o.t; o.m.visible = !off; const v = lb && off && t0 < PP[30] + 9; o.c.visible = v; if (!v) return; const e = clamp((t0 - o.t) / 1.25, 0, 1); o.c.scale.copy(o.s0); QA.setFromAxisAngle(o.ax, (1 - e) * 11 * Math.min(1, e * 6)); o.c.quaternion.copy(o.q0).slerp(o.q1, e).premultiply(QA); o.c.position.copy(o.p0).lerp(o.p1, e); o.c.position.y += Math.sin(e * PI) * 12; if (e >= 1) { const w = t0 - o.t - 1.25; o.c.position.y += Math.abs(Math.sin(w * 9)) * Math.max(0, .5 - w) * 2.4; } }); suit.lt.emissiveIntensity = 1.8 + .6 * Math.sin(t0 * 7); suit.core.material.emissiveIntensity = 1.1 + .4 * Math.sin(t0 * 8);
  // Dad's shield, drones and rockets
  { let k = 0, hit = 0; if (yd && inn(t0, T.shield, T.hit + .3)) { k = eo(clamp(seg(t0, T.shield, T.shield + .3), 0, 1)) * (1 - up(t0, T.wait + .2, T.wait + .6)); hit = clamp(1 - seg(t0, T.block, T.block + .5), 0, 1) * (t0 > T.block ? 1 : 0); } if (lb && (inn(t0, T.fb[0] - .2, PP[24]) || inn(t0, T.dblast - .7, T.dblast + 1.3) || inn(t0, T.dadall + .4, T.last - .8))) { k = .95; T.fb.forEach(x => { if (inn(t0, x + .1, x + .5)) hit = Math.max(hit, 1 - seg(t0, x + .1, x + .5)); }); if (inn(t0, T.dblast - .1, T.dblast + 1) || t0 > T.dadall + .8) hit = .5 + .3 * Math.sin(t0 * 30); } shieldD.set(t0, k, hit); if (shieldD.visible) { ACT.dad.f.root.updateMatrixWorld(true); shieldD.position.copy(ACT.dad.f.root.localToWorld(V(0, 4.6, 3.6))); shieldD.rotation.set(0, ACT.dad.f.root.rotation.y, 0); if (yd) shieldD.rotation.x = -.15; } }
  drones.forEach((d, i) => { const s = i ? 1 : -1, v = yd ? inn(t0, T.tech, PP[5]) || inn(t0, T.now, PP[10]) : lb && inn(t0, T.dadall - .1, T.last + .4); d.visible = v; if (!v) return; d.set(t0); d.position.copy(D0).add(V(s * 6.5 + Math.sin(t0 * 2 + i) * .6, 11 + Math.sin(t0 * 3 + i * 2), -1)); d.rotation.y = lb ? .9 : 0; });
  rockets.forEach((r, i) => { r.visible = false; let a, b, path; if (yd && inn(t0, T.tech, PP[5]) && i < 4) { r.visible = true; r.position.copy(D0).add(V(Math.cos(t0 * 2 + i * PI / 2) * 5, 5, Math.sin(t0 * 2 + i * PI / 2) * 5)); r.rotation.set(-PI / 2, 0, 0); r.scale.setScalar(.8 * up(t0, T.tech, T.tech + .3)); r.set(t0); return; } if (yd && t0 > T.now && t0 < PP[10] && i < 3) { a = T.now + .9 + i * .2; b = a + .9; path = curve([N(6 + (i - 1) * 2, 12, 7), N(6 + (i - 1) * 6, 6, 18), N(6 + (i - 1) * 12, -4, 30)]); } if (lb && t0 < PP[21] && i < 2) { a = T.at[2] - .6; b = T.at[2] + i * .06; path = curve([N(0 + (i ? 2 : -2), 18, 7), N(4 + i * 6, 14, 24), HB(i ? 2 : -2, 11, 3)]); } if (lb && t0 > T.dadall) { a = T.dadall + .4 + i * .24; b = a + .75; path = curve([D0.clone().add(V(i % 2 ? 2 : -2, 6, 0)), N(2 + (i % 4) * 5, 12, 26 + (i % 3) * 5), HB((i % 3 - 1) * 2, 6 + (i % 4) * 2.2, 2.6)]); } if (!path || t0 < a || t0 > b) return; const u = seg(t0, a, b), p0 = path.getPoint(u), p1 = path.getPoint(Math.min(1, u + .03)); r.visible = true; r.scale.setScalar(1); r.position.copy(p0); if (u < .97) r.lookAt(p1.x, p1.y, p1.z); r.set(t0); });
  // Ricky's core and the homing beam
  { const c = coreAt(t0); core.visible = !!c; if (c) { core.position.copy(c[0]); core.scale.setScalar(c[1]); core.set(t0, .5); } }
  { const go = (a, b, pts, len) => { if (!inn(t0, a, b)) return false; comet.draw(curve(pts()), clamp((t0 - a) / (b - a), 0, 1), len, 1, t0); return true; }, SD = () => N(19, 7.6, 6.5); const ok = yd ? go(T.fire, T.block, () => [handOf('ricky', 1, -1.6), N(-6, 10, 26), SD()], .3) || go(T.block, T.wait + .2, () => [SD(), N(24, 14, 20), N(44, 10, 30), N(80, -10, 40), N(120, -40, 48)], .25) || go(T.homing - .3, T.hit, () => [N(120, -40, 46), N(84, -24, 40), N(58, -20, 30), N(34, -14, 30), N(8, -6, 28), N(2, 14, 26), N(20, 24, 18), N(30, 16, 8), N(24, 11, 5)], .16) : lb ? go(T.at[0] - .45, T.at[0], () => [handOf('ricky', 1, -1.6), N(4, 10, 22), HB(0, 10.6, 3)], .4) || go(T.at[0], T.at[0] + .7, () => [HB(0, 10.6, 3), N(4, 12, 34), N(-30, 20, 50)], .4) : false; if (!ok) comet.visible = false; }
  drawBeams(t0, pl);
  // the clash ball and the explosion brighter than the sun
  { let s = 0, p = N(0, 12, 7.5); if (yd && inn(t0, T.clash + .1, T.boom + .5)) s = t0 < T.boom ? 1 + 2.6 * seg(t0, T.clash, T.boom) + .2 * Math.sin(t0 * 40) : 4 + 22 * eo(seg(t0, T.boom, T.boom + .5)); if (yd && inn(t0, T.boom + .5, T.boom + .9)) s = 26 * (1 - seg(t0, T.boom + .5, T.boom + .9)); if (lb && inn(t0, T.explode - .1, PP[25] + .8)) { p = HB(0, 11, 4); const e = eo(clamp(seg(t0, T.explode - .1, T.sun + .3), 0, 1)); s = (2 + 15 * e + .5 * Math.sin(t0 * 25)) * (1 - up(t0, PP[25] - .5, PP[25] + .7)); } sun.visible = s > .05; sun.position.copy(p); sun.scale.setScalar(Math.max(.01, s)); }
  // the BAN hammer
  { const a = yd ? T.banhit : T.ban2 + .1, v = yd ? inn(t0, T.ban - .35, PP[11] - .3) : lb && inn(t0, PP[19] + .2, T.nouse2 + .8); banG.visible = v; if (v) { const h = handOf('ricky', 1, -.4), sw = clamp(seg(t0, a - .2, a), 0, 1), fly = clamp(seg(t0, a, a + 1.1), 0, 1), ry = ACT.ricky.f.root.rotation.y - PI / 2; banG.scale.setScalar(.72 * eo(clamp(seg(t0, yd ? T.ban - .35 : PP[19] + .2, yd ? T.ban + .1 : PP[19] + .6), 0, 1))); banG.rotation.set(0, ry, 0); banG.position.copy(h); if (t0 < a) banG.rotation.z = lerp(PI + .5, PI / 2 + .25, sw * sw); else { banG.rotation.z = PI / 2 + .25 + fly * 9; const to = yd ? N(-32, 24, 1) : N(-24, 26, 1); banG.position.lerp(to, fly); banG.position.y += Math.sin(fly * PI) * 14; } if (t0 > a + 1.1) { banG.rotation.set(0, .4, PI / 2); banG.position.copy(yd ? N(-32, 24, 2.6) : N(-24, 26, 2.6)); } } }
  // every weapon from the earlier battles
  WEAP.forEach((w, i) => { const a = T.wp[i], v = lb && inn(t0, T.weap - .3, a + .12); w.visible = v; if (!v) return; const s = eo(clamp(seg(t0, T.weap - .3 + i * .07, T.weap + .1 + i * .07), 0, 1)), an = PI * (.92 - i * .168), hm = N(-10 + Math.cos(an) * 15, 12, 13 + Math.sin(an) * 13 + Math.sin(t0 * 3 + i) * .5), u = clamp(seg(t0, a - .4, a), 0, 1), e = u * u, to = HB([-2, 2, -1.5, 1, 0, 0][i], [12, 11, 5, 8, 9, 10.6][i], 4); w.scale.setScalar(Math.max(.01, s * lerp(i === 5 ? .7 : .55, w.userData.k, e))); w.position.copy(hm).lerp(to, e); w.position.y += Math.sin(e * PI) * 4; w.rotation.set(0, .55, i === 3 || i === 4 ? lerp(0, 1.4 + e * 6, u) : lerp(0, -1.2 + e * -6, u)); if (i > 2 && i < 5) w.children[0].set(t0); });
  // Steve's shield and sword
  { const th = (o, x, e) => { const u = clamp(seg(t0, x, e), 0, 1), v = lb && t0 > x - .9 && t0 < e + .05; o.visible = v; if (!v) return; const h = handOf('steve', o === capS ? 0 : 1, -1); if (t0 < x) { o.position.copy(h); o.rotation.set(o === capS ? 0 : PI, .6, 0); return; } const to = HB(o === capS ? -.6 : .6, 10.6, 3.2); o.position.copy(h).lerp(to, u); o.position.y += Math.sin(u * PI) * 7; o.rotation.set(o === capS ? 1.2 : 0, o === capS ? t0 * 16 : .6, o === capS ? 0 : -1 - u * 14); }; th(capS, T.sh, T.corehit - .5); th(swd, T.sw, T.corehit); if (lb && inn(t0, T.corehit - .5, T.corehit)) { capS.visible = true; capS.position.copy(HB(-.6, 10.6, 3.2)); capS.rotation.set(0, ACT.hulk.f.root.rotation.y, t0 * 20); } }
  holo.visible = lb && inn(t0, T.own - .1, PP[30] + .4); if (holo.visible) { holo.position.copy(N(0, 16, 5)); holo.rotation.y = t0 * 1.6; holo.scale.setScalar(.95 * eo(clamp(seg(t0, T.own - .1, T.own + .4), 0, 1)) * (1 - up(t0, PP[30], PP[30] + .4)) + .001); }
  // sparks round the heroes
  { let on = false; for (let i = 0; i < MN; i++) { let s = 0, v = V(0, -500, 0); const h1 = hash(i * 3 + 1), h2 = hash(i * 7 + 5), d = i % 2; if (yd && (inn(t0, T.vs[0] - .1, PP[5]) || inn(t0, T.jump + .7, T.fire) || inn(t0, T.charge, T.boom)) || lb && (inn(t0, T.weap, FALLT) || inn(t0, T.core - 1, T.core))) { on = true; const u = (t0 * .7 + h1) % 1, a = h2 * PI * 2 + t0 * 2; v = (d && t0 > T.charge ? D0 : R0).clone().add(V(Math.sin(a) * 5, u * 15 - 1, Math.cos(a) * 5)); s = (1 - u) * .8; } if (sto && t0 > T.suck) { on = true; const u = (t0 * (.4 + h1 * .3) + h2) % 1, a = h1 * 40; v = N(lerp(Math.cos(a) * 46, PC[0], u * u), lerp(Math.sin(a) * 26 + 4, PC[2], u * u), lerp(.5, PC[1], u * u)); s = (1 - u) * 1.1; } if (lb && inn(t0, T.fuse, T.big)) { on = true; const u = (t0 * .9 + h1) % 1, a = h2 * 6.28 + t0 * 5; v = N(HX + Math.cos(a) * 18 * (1 - u), HZ + Math.sin(a) * 14 * (1 - u), h1 * 30); s = u * 1.2; } mote(i, v, s); } motes.visible = on; motes.instanceMatrix.needsUpdate = true; }
  { let k = 0, d = 0; if (yd) { k = inn(t0, T.vs[0] - .1, PP[5]) ? .5 : inn(t0, T.jump + .7, T.fire) ? .5 : inn(t0, T.charge, T.boom) ? .85 : 0; d = inn(t0, T.tech, PP[5]) ? .4 : inn(t0, T.charge, T.boom) ? .85 : inn(t0, T.mayor2, PP[11]) ? .5 : 0; } if (lb) { k = inn(t0, T.weap, FALLT) ? .6 : 0; d = inn(t0, T.dadall, FALLT) ? .6 : 0; } [auraR, auraR2].forEach(a => { a.set(t0, k); a.position.copy(R0).add(V(0, 4, 0)); }); auraD.set(t0, d); auraD.position.copy(D0).add(V(0, 4, 0)); }
  { let k = 0; if (yd && inn(t, T.vs[1], T.vs[1] + .6)) k = 10; if (lb && inn(t, PP[19] + .1, T.ban2 - .2)) k = 8; streak.set(k, 1); streak.position.copy(R0); streak.rotation.y = 0; }
  { let v = yd && inn(t0, T.boom + .9, T.boom + 2.2), n = 'ricky'; if (yd && inn(t0, T.back + 1.6, T.now)) { v = 1; n = 'dad'; } const h = hv && inn(t0, T.wp[0], FALLT); stars.visible = !!(v || h); if (h) { stars.scale.setScalar(2.2); stars.position.copy(HB(0, 17.4, 0)); } else if (v) { stars.scale.setScalar(1); stars.position.copy(n === 'dad' ? D0.clone().add(V(8, 4.4, 0)) : R0.clone().add(V(0, 7.4, 0))); } stars.rotation.y = t0 * 5; dizzyS.forEach((s, i) => { const n = ['iron', 'cap', 'bat', 'dc1'][i], d = lb && inn(t0, FALLT + 1.2, T.claim) || i === 0 && yd && inn(t0, T.boom + .9, T.boom + 2.2); s.visible = !!d; if (d) { s.position.copy(ACT[yd ? 'dad' : n].f.root.position).add(V(0, n === 'cap' && !yd ? 9.6 : 7.8, 0)); s.rotation.y = t0 * 5 + i; } }); }
  { let c = '#fff0d0', v = 60, p = Nc(0, 18, 18); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (yd) { v = 90; F(T.join, T.join + .6, '#7ff0ff', 400, Nc(8, 14, 20)); F(T.vs[0], PP[5], '#d86aff', 200, Nc(-10, 16, 24)); F(T.block, T.block + .4, '#e8a0ff', 480, Nc(18, 12, 18)); F(T.hit, T.hit + .5, '#e8a0ff', 560, Nc(24, 14, 18)); T.bars.forEach(x => F(x, x + .25, '#ff7a5a', 460, Nc(-14, 22, 10))); F(T.banhit, T.banhit + .3, '#ffe0a0', 380, Nc(4, 16, 20)); F(T.charge, T.clash, '#d8a0ff', 260, Nc(0, 16, 24)); F(T.clash, T.boom, '#ffffff', 480, Nc(0, 14, 20)); F(T.boom, T.boom + 1, '#fff0c0', 900, Nc(0, 20, 20)); if (sto) { c = '#c86aff'; v = 420; p = Nc(4, 28, 2); } }
    if (pl === 'tunnel') { c = '#b08aff'; v = 260; p = Nc(0, 14, 22); } if (lb) { v = 200; c = '#c8e8ff'; p = Nc(-6, 24, 30); F(T.tubes, T.ltech, '#a8ffc8', 260, Nc(-44, 18, -8)); F(T.fuse, T.big, '#ffd8a0', 480, Nc(14, 24, 14)); T.at.forEach(x => F(x, x + .3, '#ffffff', 420, Nc(12, 24, 12))); F(T.labhit, T.labhit + .6, '#ffb05a', 800, Nc(10, 26, 12)); T.fb.forEach((x, i) => F(x, x + .5, ['#ffb03a', '#ff5a4a', '#ff5a4a', '#e8a0ff'][i], 500, Nc(0, 20, 20))); F(T.core, T.explode, '#f0c0ff', 520, Nc(6, 22, 16)); F(T.explode, PP[25], '#fff4d0', 1300, Nc(8, 26, 16)); F(T.corehit, T.corehit + .5, '#ffe0a0', 800, Nc(12, 26, 14)); F(T.dblast - .1, T.dblast + 1, '#7ff0ff', 520, Nc(8, 22, 14)); F(T.melt, T.melt + 1.9, '#ff9a4a', 560, Nc(8, 18, 12)); T.wp.forEach((x, i) => F(x, x + .3, ['#7ab0ff', '#ff7a6a', '#d86aff', '#ff8ae0', '#ffe07a', '#ffd23a'][i], i === 5 ? 900 : 560, Nc(12, 24, 14))); F(T.last - .55, FALLT + .8, '#ffffff', 900, Nc(8, 24, 14)); } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s), C = (dx = 0, dy = 0) => N(12 + dx, 0, 22 + dy);
  pf(T.join + .55, N(8, 13, .5), 26, '#7ff0ff', 1.8); pf(T.good + .8, N(8, 14, .5), 12, '#e8d8b0', 1.2); T.vs.forEach((x, i) => pf(x, N(-14, 14, 6), 16, ['#d86aff', '#ffd23a', '#ff6a5a'][i], 1.5)); pf(T.tech, N(14, 13, 6), 20, '#7ff0ff', 1.5); pf(T.jump, N(-14, 12, .5), 14, '#e8d8b0', 1.3); pf(T.fire, N(-21, 1, 23), 18, '#e8a0ff', 1.5); pf(T.block, N(18.6, 8, 7), 28, '#7ff0ff', 1.8); pf(T.hit, N(23, 11, 6), 36, '#e8a0ff', 2.6); pf(T.hit + .1, N(24, 13, 5), 24, '#ffffff', 2.4); pf(T.hit + .3, N(23, 13, 4), 22, '#d8d8e0', 2.6); T.bars.forEach((x, i) => pf(x + .1, N(-24 + i * 2, -1, 18 + i), 18, i % 2 ? '#ffd23a' : '#ff7a5a', 1.8)); pf(T.land, N(-12, 14, .5), 14, '#e8d8b0', 1.3); pf(T.back + 1.55, N(7, 15, .5), 16, '#e8d8b0', 1.4); pf(T.now + .9, N(6, 14, .5), 14, '#7ff0ff', 1.4); [0, 1, 2].forEach(i => pf(T.now + 1.8 + i * .2, N(6 + (i - 1) * 12, -4, 30), 26, ['#ffd23a', '#7ff0ff', '#ff8ad0'][i], 2.2));
  pf(T.banhit, N(6, 13, 9), 24, '#ffd23a', 1.8); for (let i = 0; i < 9; i++) pf(T.boom + i * .03, N(Math.cos(i * .7) * 12, 10 + Math.sin(i * .7) * 9, 2 + (i % 3) * 5), 20, ['#ffffff', '#ffd23a', '#e8a0ff', '#7ff0ff'][i % 4], 2.8); pf(T.heavy, N(-15, 2, 22), 16, '#7ab0ff', 1.5); T.ev.forEach((x, i) => pf(x, N(-9, 15, .5), 12 + i * 4, '#e8d8b0', 1.3 + i * .3)); T.ve.forEach((x, i) => pf(x, N(11, 14, .5), 12 + i * 4, '#c8f0f0', 1.3 + i * .3)); Object.keys(GRIP).forEach((n, i) => pf(T.sucked + 1.05 + i * .1, N(PC[0], PC[2] + 2, PC[1] - 2), 8, ['#e8a0ff', '#7ff0ff'][i % 2], 1.4));
  Object.values(GANG).forEach(([x, z], i) => pf(T.lab + .55 + i * .05, N(x, z, .5), 9, '#d8e0f0', 1.2)); Object.values(AV).forEach(([x, z], i) => pf(T.av - .25 + i * .1, N(x, z + 1, .5), 12, '#ffb07a', 1.5)); Object.values(DC).forEach(([x, z], i) => pf(T.dc + .05 + ((i + 6) % 6) * .1, N(x, z + 1, .5), 12, '#8ab8ff', 1.5)); pf(T.ban2 + .1, N(12, 5, 7), 20, '#ffd23a', 1.8); for (let i = 0; i < 5; i++) pf(T.fuse + .75 + i * .05, N(HX, HZ + 4, 4 + i * 5), 20, ['#ffd23a', '#7dff7a', '#ff9af0', '#7ff0ff', '#ff9a6a'][i], 2.4); T.gi.forEach((x, i) => pf(x, N(HX, HZ + 8, 2 + i * 4), 16, '#ffd23a', 1.6 + i * .4)); for (let i = 0; i < 8; i++) pf(T.big + .05, N(HX + Math.cos(i * .8) * 14, HZ + 4 + Math.sin(i * .8) * 10, .8), 14, '#d8e0f0', 2.4);
  T.at.forEach((x, i) => pf(x, C(i - 2, [0, 3, 1, -4][i]), 22, ['#e8a0ff', '#7ff0ff', '#ffb02a', '#ffffff'][i], 1.9)); pf(T.stuck + .4, C(4, 4), 20, '#ffffff', 2); pf(T.labhit, C(0, 5), 40, '#ffb02a', 3); pf(T.labhit + .1, C(2, 3), 26, '#ffffff', 2.8); pf(PP[23] + .15, C(4, 2), 30, '#ffffff', 2.6); T.fb.forEach((x, i) => { for (let j = 0; j < 3; j++) pf(x + .1 + j * .12, N([-22, -3, -14, 2][i] + j * [9, -8, 9, -10][i], 21, .6), 16, ['#ffb02a', '#ff7a5a', '#ff7a5a', '#e8a0ff'][i], 1.7); });
  for (let i = 0; i < 8; i++) pf(T.explode + i * .08, C(Math.cos(i) * 8, Math.sin(i) * 8), 22, ['#ffffff', '#fff0a0', '#ffb84a'][i % 3], 3); pf(T.corehit - .5, C(-1, 0), 18, '#ffffff', 1.8); pf(T.corehit, C(), 40, '#ffd23a', 3); pf(T.corehit + .08, C(2, 2), 26, '#e8a0ff', 2.6); pf(T.dblast + .1, C(), 24, '#7ff0ff', 2.2); pf(T.dblast + .5, C(1, 2), 20, '#ffffff', 2); [0, .4, .8, 1.2, 1.5].forEach(x => pf(T.melt + x, HM(x), 14, x % .8 ? '#ffb02a' : '#ff7a2a', 1.7)); T.wp.forEach((x, i) => pf(x, C([-3, 3, 0, 2, 1, 0][i], [3, 2, -9, -4, -2, 0][i]), i === 5 ? 40 : 24, ['#7ab0ff', '#ff7a6a', '#d86aff', '#ff8ae0', '#ffe07a', '#ffd23a'][i], i === 5 ? 3.2 : 2.2)); [...Array(8)].forEach((_, i) => pf(T.dadall + 1.15 + i * .24, C((i % 3 - 1) * 4, (i % 4) * 4 - 6), 16, i % 2 ? '#7ff0ff' : '#ffd23a', 1.8));
  for (let i = 0; i < 10; i++) pf(FALLT + i * .06, N(HX - 8 + (i % 4) * 6, HZ + 8, 4 + i * 3), 24, ['#ffd23a', '#ffb0ff', '#ffffff', '#7ff0ff'][i % 4], 3); for (let i = 0; i < 6; i++) pf(FALLT + 1.2 + i * .05, N(4 + i * 9, 6 + (i % 2) * 6, .5), 10, '#d8e0f0', 1.5); pf(T.claim, N(-14, -38, 47), 24, '#ffd23a', 2.4); pf(T.own, N(0, 16, 7), 16, '#7ff0ff', 1.4); pf(T.home, N(-30, 8, 8), 22, '#e8a0ff', 1.8);
}
function HM(x) { return N(6 + x * 1, 0, 16 - x * 4); }

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 7.8)); pos = Nc(46, 48, 108).lerp(Nc(0, 11, 54), w); look = Nc(0, 10, -14).lerp(Nc(0, 11, -6), w); fov = 54; span = 100; focus = Nc(0, 7, 8); aper = 3; break; }
    case 'join': S(Nc(-6, 10, 48), Nc(-4, 10, 45), Nc(1, 8, 6), Nc(1, 7.4, 6), 54, Nc(2, 6, 12), 4, 80); shake = sk([T.join + .55], .35, .9); break;
    case 'cool': S(Nc(9, 7.4, 31), Nc(5, 7.4, 28), Nc(8, 6.6, 10), Nc(8, 6.8, 10), 50, Nc(8, 6, 12), 5, 60); break;
    case 'mayor': S(Nc(2, 9, 34), Nc(8, 8.6, 27), Nc(7.6, 7.6, 10), Nc(8, 8, 10), 50, Nc(8, 6, 12), 5, 60); break;
    case 'chall': S(Nc(-12, 9, 42), Nc(4, 9, 42), Nc(-2, 6.8, 10), Nc(1, 6.8, 10), 48, Nc(0, 6, 12), 4, 70); break;
    case 'versus': S(Nc(0, 10, 50), Nc(0, 9, 45), Nc(0, 8, 6), Nc(0, 8, 6), 54, Nc(0, 6, 12), 3.5, 80); break;
    case 'tower': S(Nc(2, 12, 44), Nc(-6, 23, 34), Nc(-18, 10, 0), Nc(-22, 21, -4), 54, Nc(-22, 16, 0), 4, 78); break;
    case 'fire': S(Nc(-33, 27, 18), Nc(-31, 27, 19), Nc(-6, 14, 2), Nc(2, 12, 4), 58, Nc(-20, 20, 0), 3, 84); break;
    case 'shield': S(Nc(30, 9, 34), Nc(26, 10, 32), Nc(17, 8, 6), Nc(15, 9, 5), 56, Nc(20, 7, 9), 4, 76); shake = sk([T.block], .4, 1.1); break;
    case 'bounce': S(Nc(2, 12, 52), Nc(2, 13, 56), Nc(6, 12, 0), Nc(16, 17, 0), 56, Nc(10, 11, 4), 2.5, 94); break;
    case 'wait': S(Nc(14, 7.6, 32), Nc(17, 7.4, 28), Nc(24, 9, 6), Nc(24, 9, 6), 52, Nc(23, 6, 10), 4, 66); break;
    case 'turn': S(Nc(0, 12, 56), Nc(12, 11, 46), Nc(16, 17, -6), Nc(20, 11, 2), 58, Nc(20, 10, 6), 2.5, 96); shake = sk([T.hit], .6, 1.7); break;
    case 'armor': S(Nc(16, 7, 34), Nc(18, 6.4, 26), Nc(23, 7, 8), Nc(23, 7, 9), 50, Nc(23, 6, 11), 4, 62); break;
    case 'shot': S(Nc(12, 14, 56), Nc(0, 14, 56), Nc(0, 13, 0), Nc(-6, 11, 2), 58, Nc(-4, 11, 4), 2.5, 96); shake = sk(T.bars, .25, .9); break;
    case 'proud': S(Nc(0, 8.4, 34), Nc(0, 7.8, 30), Nc(0, 6.8, 11), Nc(0, 6.6, 12), 48, Nc(0, 6, 13), 5, 62); break;
    case 'day1': S(Nc(0, 9, 42), Nc(3, 8.6, 38), Nc(-2, 6, 10), Nc(3, 5, 12), 52, Nc(2, 5, 14), 4, 72); shake = sk([T.back + 1.55], .3, .7); break;
    case 'now': S(Nc(0, 9, 44), Nc(2, 11, 48), Nc(2, 9, 8), Nc(4, 13, 4), 54, Nc(4, 8, 12), 3, 80); break;
    case 'ban': S(Nc(-6, 10, 46), Nc(-2, 11, 42), Nc(-3, 9, 9), Nc(0, 9.6, 9), 52, Nc(0, 8, 12), 4, 74); shake = sk([T.banhit], .35, 1); break;
    case 'cant': S(Nc(4, 8, 38), Nc(4, 7.6, 34), Nc(1, 7.2, 10), Nc(2, 7.2, 10), 50, Nc(3, 6, 12), 4, 68); break;
    case 'power': S(Nc(-4, 7, 46), Nc(4, 8, 48), Nc(0, 8, 8), Nc(0, 9, 8), 56, Nc(0, 7, 12), 3.5, 82); break;
    case 'clash': S(Nc(0, 11, 48), Nc(0, 15, 60), Nc(0, 9, 6), Nc(0, 10, 4), 56, Nc(0, 8, 12), 3, 90); shake = inn(t, T.clash, T.boom) ? .5 : sk([T.boom], 1.1, 2.6); break;
    case 'portal': S(Nc(0, 9, 58), Nc(2, 9, 62), Nc(0, 17, -6), Nc(2, 25, -10), 60, Nc(0, 14, 4), 2, 110); shake = t > T.open ? .5 : 0; break;
    case 'suck': S(Nc(12, 14, 64), Nc(6, 16, 60), Nc(-4, 17, -4), Nc(-10, 18, -4), 60, Nc(-8, 14, 2), 2, 110); shake = .5; break;
    case 'hold': S(Nc(6, 16, 46), Nc(0, 17, 40), Nc(-14, 17, -2), Nc(-18, 17, -2), 56, Nc(-18, 16, 1), 3, 84); shake = .35; break;
    case 'heavy1': S(Nc(-8, 20, 32), Nc(-9, 19, 28), Nc(-16, 19, 0), Nc(-16, 18, 0), 54, Nc(-16, 19, 1), 4, 70); shake = .3; break;
    case 'heavy2': S(Nc(-6, 9, 46), Nc(-7, 8, 38), Nc(-8, 9, 8), Nc(-9, 7, 10), 54, Nc(-9, 6, 13), 3.5, 76); shake = .15 + sk(T.ev, .2, .9); break;
    case 'heavy3': S(Nc(9, 9, 46), Nc(10, 8, 39), Nc(8, 9, 8), Nc(9, 7, 9), 54, Nc(10, 6, 12), 3.5, 76); shake = .15 + sk(T.ve, .2, .9); break;
    case 'nouse': S(Nc(1, 9, 50), Nc(1, 9, 54), Nc(1, 11, 4), Nc(1, 13, 2), 56, Nc(1, 9, 12), 3, 90); shake = .6; break;
    case 'gone': S(Nc(0, 12, 64), Nc(2, 18, 54), Nc(0, 20, -6), Nc(4, 34, -14), 60, Nc(2, 24, 0), 2, 110); shake = .8; break;
    case 'tunnel': pos = Nc(Math.sin(t) * 1.4, 12 + Math.cos(t * .8), 25); look = Nc(0, 11, -10); fov = 62; focus = Nc(0, 11, 0); aper = 3; span = 40; shake = .25; break;
    case 'lab': { const w = eio(u); pos = Nc(-12, 10, 50).lerp(Nc(-14, 22, 72), w); look = Nc(-14, 9, 8).lerp(Nc(-12, 21, -20), w); fov = 58; focus = Nc(-10, 10, 8); aper = 2.5; span = 110; shake = sk([T.lab + .55], .5, 1.2); break; }
    case 'tubes': S(Nc(-26, 12, 12), Nc(-58, 13, 11), Nc(-32, 12, -30), Nc(-52, 12.6, -30), 60, Nc(-46, 11, -28), 3, 80); break;
    case 'tech': S(Nc(20, 24, 40), Nc(38, 25, 30), Nc(40, 24, -40), Nc(54, 25, -42), 60, Nc(48, 20, -34), 2, 100); break;
    case 'who': S(Nc(-10, 9, 48), Nc(-8, 9, 44), Nc(-10, 7, 8), Nc(-6, 7, 8), 54, Nc(-9, 6, 14), 4, 76); break;
    case 'av': S(Nc(14, 9, 38), Nc(18, 9, 34), Nc(22, 7.6, -2), Nc(24, 8, -2), 56, Nc(23, 6, 0), 4, 72); shake = .3; break;
    case 'dc': S(Nc(40, 9, 38), Nc(38, 12, 48), Nc(48, 7.6, -2), Nc(42, 9, -4), 58, Nc(47, 6, 0), 3.5, 86); shake = t < T.dc + .8 ? .3 : 0; break;
    case 'ban2': S(Nc(0, 11, 44), Nc(4, 10, 40), Nc(6, 8, 6), Nc(11, 7.6, 3), 56, Nc(9, 7, 7), 4, 76); shake = sk([T.ban2 + .1], .3, 1); break;
    case 'fuse': { const w = eio(clamp(seg(t, a + .3, T.big + .3), 0, 1)); pos = Nc(16, 12, 48).lerp(Nc(-2, 11, 74), w); look = Nc(24, 10, -8).lerp(Nc(14, 19, -10), w); fov = 60; focus = Nc(20, 14, -4); aper = 2; span = 110; shake = sk(T.gi, .2, .6) + sk([T.big], .6, 2.4); break; }
    case 'atk': S(Nc(-16, 15, 66), Nc(-10, 16, 64), Nc(8, 17, -4), Nc(10, 18, -4), 58, Nc(8, 16, 2), 2, 106); shake = sk(T.at, .14, .4); break;
    case 'web': S(Nc(-8, 18, 66), Nc(4, 19, 62), Nc(16, 18, -6), Nc(19, 19, -8), 58, Nc(18, 18, -2), 2, 104); break;
    case 'gun': S(Nc(-34, 13, 46), Nc(-22, 13, 46), Nc(-30, 7, 8), Nc(-10, 10, 4), 56, Nc(-18, 7, 12), 3, 88); break;
    case 'gunhit': S(Nc(-26, 16, 58), Nc(-16, 19, 56), Nc(6, 17, -2), Nc(14, 20, -6), 58, Nc(8, 18, 0), 2, 104); shake = sk([T.labhit], .8, 2.4); break;
    case 'fb1': S(Nc(-26, 14, 62), Nc(-16, 13, 62), Nc(4, 15, 0), Nc(2, 15, 0), 60, Nc(0, 12, 6), 2, 108); shake = sk([PP[23] + .1, T.fb[0], T.fb[1]], .5, 1.2); break;
    case 'fb2': S(Nc(-32, 11, 50), Nc(-28, 11, 52), Nc(4, 18, -2), Nc(4, 17, -2), 62, Nc(0, 14, 6), 2, 104); shake = sk(T.fb, .6, 1.2); break;
    case 'fire1': S(Nc(-26, 10, 42), Nc(-24, 11, 46), Nc(-2, 11, 6), Nc(2, 13, 4), 56, Nc(-6, 8, 14), 3, 88); shake = t > T.core ? .4 : 0; break;
    case 'all': S(Nc(-22, 17, 66), Nc(-18, 17, 64), Nc(4, 14, -2), Nc(5, 14.6, -2), 60, Nc(0, 12, 6), 2, 108); shake = .7; break;
    case 'sun': S(Nc(-8, 16, 74), Nc(-6, 18, 84), Nc(10, 18, -4), Nc(6, 18, -4), 60, Nc(6, 16, 2), 1.5, 116); shake = 1.6 * (1 - up(t, T.sun + 2, PP[25])); break;
    case 'duck': S(Nc(-6, 10, 48), Nc(-8, 9.4, 45), Nc(-14, 6, 10), Nc(-14, 6, 10), 56, Nc(-14, 5, 15), 3.5, 76); shake = .6 * (1 - u); break;
    case 'steve': S(Nc(-28, 13, 48), Nc(-16, 17, 54), Nc(-2, 11, 6), Nc(10, 18, -4), 56, Nc(2, 13, 4), 2.5, 92); shake = sk([T.corehit], .7, 2.2); break;
    case 'dblast': S(Nc(-20, 11, 46), Nc(-14, 12, 48), Nc(6, 13, 2), Nc(8, 14, 0), 56, Nc(4, 10, 8), 2.5, 92); shake = inn(t, T.dblast - .1, T.dblast + 1) ? .5 : 0; break;
    case 'ray': S(Nc(13, 9, 6), Nc(9, 8.4, 7), Nc(-6, 7.4, 16), Nc(-6.4, 7.6, 17), 52, Nc(-6, 6, 17), 5, 62); break;
    case 'melt': S(Nc(-26, 14, 56), Nc(-20, 15, 52), Nc(4, 14, 0), Nc(8, 15, -4), 56, Nc(4, 13, 4), 2.5, 96); shake = .3; break;
    case 'weap': S(Nc(-18, 18, 68), Nc(-14, 18, 66), Nc(2, 17, 0), Nc(6, 17, -2), 58, Nc(2, 16, 4), 2, 108); shake = sk(T.wp, .3, 1.2); break;
    case 'dadall': S(Nc(-16, 14, 62), Nc(-6, 14, 64), Nc(6, 16, -2), Nc(8, 16, -2), 58, Nc(4, 14, 6), 2, 106); shake = sk(T.wp, .3, 1.4) + (t > T.dadall + 1 ? .5 : 0); break;
    case 'final': S(Nc(-12, 15, 68), Nc(6, 13, 62), Nc(6, 17, -4), Nc(20, 9, 0), 58, Nc(10, 13, 2), 2, 108); shake = t < FALLT ? .7 : sk([FALLT], 1.1, 2.6); break;
    case 'claim': S(Nc(-6, 11, 52), Nc(-10, 21, 50), Nc(-4, 9, 8), Nc(-13, 36, -30), 58, Nc(-8, 20, 0), 2, 100); break;
    case 'own': S(Nc(0, 11, 45), Nc(0, 10, 39), Nc(0, 8, 10), Nc(0, 8, 11), 52, Nc(0, 7, 16), 4, 72); break;
    case 'gate': S(Nc(-12, 12, 52), Nc(-20, 11, 46), Nc(-16, 8, 8), Nc(-27, 9, 4), 56, Nc(-22, 8, 8), 3, 88); break;
    case 'homeS': S(Nc(-10, 12, 52), Nc(-4, 12, 50), Nc(-14, 8, 6), Nc(-4, 8, 6), 56, Nc(-8, 7, 12), 3, 88); break;
    case 'see': S(Nc(0, 9.4, 42), Nc(0, 9, 37), Nc(0, 7.8, 9), Nc(0, 8, 10), 52, Nc(0, 6, 15), 4, 70); break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 31', 0, cy - 118 * sc);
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
const DMG = [[0, 1], [T.labhit, .78], [T.explode, .62], [T.corehit, .48], [T.dblast, .42], [T.melt + 1.4, .34], ...T.wp.map((x, i) => [x, .3 - i * .035]), [T.dadall + 2, .08], [T.fall, 0]];
function gauge(t, a, b) { if (!inn(t, a, b)) return; let v = 1; DMG.forEach(([x, k], i) => { if (i && t >= x) v = lerp(DMG[i - 1][1], k, clamp((t - x) / .4, 0, 1)); }); const al = Math.min(1, (t - a) / .25, (b - t) / .25), hit = Math.min(1, DMG.reduce((s, [x]) => s + (x ? pulse(t, x, .35) : 0), 0)), col = v > .55 ? '#e4231b' : v > .25 ? '#ff9a2a' : '#ffd23a'; g.save(); g.globalAlpha = al; g.translate(1190 + Math.sin(t * 60) * 7 * hit, 40); g.fillStyle = 'rgba(16,14,34,.8)'; g.beginPath(); g.roundRect(0, 0, 640, 116, 26); g.fill(); g.textBaseline = 'middle'; g.font = '700 42px Fredoka'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText('GIANT HULKBUSTER', 30, 34, 440); g.textAlign = 'right'; g.fillText(`${Math.round(v * 100)}%`, 610, 34); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(30, 66, 580, 30, 15); g.fill(); if (v > .005) { g.fillStyle = col; g.beginPath(); g.roundRect(30, 66, Math.max(30, 580 * v), 30, 15); g.fill(); } g.restore(); }
// how heavy the armor is
function heavy(t, a, b, list, col, first) { if (!inn(t, a, b)) return; const n = list.filter(x => t >= x - .05).length, l = n ? list[n - 1] : a, al = Math.min(1, (t - a) / .2, (b - t) / .25), s = 1 + .35 * Math.max(0, 1 - (t - l) / .22); g.save(); g.globalAlpha = al; g.translate(1560, 190); g.fillStyle = 'rgba(16,24,60,.85)'; g.beginPath(); g.roundRect(-270, -130, 540, 260, 34); g.fill(); g.lineWidth = 8; g.strokeStyle = col; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#cfe0ff'; g.font = '700 44px Fredoka'; g.fillText(first, 0, -84); g.save(); g.translate(0, 0); g.scale(s, s); g.fillStyle = '#ffd23a'; g.font = '700 116px Fredoka'; g.fillText(n ? '×' + n : '...', 0, 0); g.restore(); for (let i = 0; i < 5; i++) { g.fillStyle = i < n ? col : 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(-220 + i * 90, 74, 80, 30, 10); g.fill(); } g.restore(); }
// a memory: old film edges
function memory(t, a, b) { if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .15, (b - t) / .15); g.save(); g.globalAlpha = al; g.fillStyle = 'rgba(190,130,50,.2)'; g.fillRect(0, 0, W, H); const v = g.createRadialGradient(W / 2, H / 2, 420, W / 2, H / 2, 1150); v.addColorStop(0, 'rgba(40,20,0,0)'); v.addColorStop(1, 'rgba(40,20,0,.8)'); g.fillStyle = v; g.fillRect(0, 0, W, H); g.fillStyle = '#1b1410'; g.fillRect(0, 0, W, 58); g.fillRect(0, H - 40, W, 40); g.fillStyle = '#f4e8d0'; for (let i = 0; i < 26; i++) { g.beginPath(); g.roundRect(((i * 80 - t * 120) % (W + 80) + W + 80) % (W + 80) - 40, 14, 44, 30, 6); g.fill(); } g.restore(); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } }, lf = (...a) => { g.save(); g.translate(-400, 0); stamp(...a); g.restore(); };
  memory(t, T.back, T.now); flash(T.join + .55, .3, '200,250,255', .5); T.vs.forEach((x, i) => flash(x, .2, ['235,190,255', '255,245,190', '255,200,190'][i], .4)); flash(T.fire, .2, '240,200,255', .5); flash(T.block, .3, '220,250,255', .7); flash(T.hit, .45, '245,220,255', .9); T.bars.forEach(x => flash(x, .15, '255,220,200', .35)); flash(T.banhit, .25, '255,240,190', .5); flash(T.boom, 1, '255,255,255', 1); flash(T.open, .5, '230,190,255', .7); flash(T.heavy, .2, '200,220,255', .4); T.ev.forEach(x => flash(x, .12, '210,225,255', .25)); T.ve.forEach(x => flash(x, .12, '210,250,250', .25)); flash(T.tun, .35); flash(T.lab, .5); flash(T.ban2 + .1, .25, '255,240,190', .5); flash(T.fuse + .8, .4, '255,240,200', .85); T.gi.forEach(x => flash(x, .15, '255,235,190', .3)); flash(T.big, .4, '255,240,210', .8); T.at.forEach(x => flash(x, .15, '255,255,255', .3)); flash(T.labhit, .5, '255,235,190', .95); T.fb.forEach(x => flash(x, .2, '255,220,200', .4));
  { const k = up(t, T.explode, T.explode + .4) * (1 - up(t, T.sun + 1.1, T.sun + 2.8)); if (k > .01) { g.fillStyle = `rgba(255,252,236,${.86 * k})`; g.fillRect(0, 0, W, H); } } flash(T.corehit - .5, .2, '255,255,255', .4); flash(T.corehit, .5, '255,240,210', .95); flash(T.dblast - .1, .25, '200,250,255', .6); flash(T.melt, .25, '255,220,180', .5); T.wp.forEach((x, i) => flash(x, .28, '255,245,210', i === 5 ? .75 : .45)); flash(T.fall, .7, '255,255,255', 1); flash(T.home, .4, '235,210,255', .9); [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23, 24, 26, 27, 28, 29, 30].forEach(i => flash(PP[i], .3, '255,255,255', .5)); flash(T.back, .3); flash(T.now, .3);
  nameTag(t, T.join + .8, T.cool - .15, 'Dad', headOf('dad', 11), '#0f8a8a'); nameTag(t, T.av + .3, T.dc - .2, 'The Avengers team', N(23, 0, 13.4), '#b3121b'); nameTag(t, T.dc + .5, PP[19], 'The DC team', N(50, 0, 13.4), '#1d56c8'); nameTag(t, PP[3] + .4, T.chall - .15, 'Ricky', headOf('ricky', 10.4), '#8a2ad0'); nameTag(t, PP[3] + .4, T.chall - .15, 'Dad', headOf('dad', 11), '#0f8a8a');
  heavy(t, T.ev[0] - .7, PP[15], T.ev, '#5ab8ff', 'EVEN HEAVIER'); heavy(t, T.ve[0] - .7, PP[16], T.ve, '#2fd0c8', 'VERY HEAVY'); gauge(t, T.big + .4, FALLT + 1.8);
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
  burst(t, T.join + .55, 1420, 300, 'TA-DA!', '#7ff0ff', 1); stamp(t, T.cool, T.good - .1, 'VERY COOL!', '#0f8a8a', 860, 165); stamp(t, T.good, T.mayor - .1, 'VERY GOOD!', '#1d6fd6', 860, 165); stamp(t, T.mayor, PP[3] - .05, 'A MAYOR, TOO!', '#c98a10', 960, 165);
  stamp(t, T.chall, PP[4] - .05, 'RICKY VS. DAD!', '#8a2ad0', 1000, 165); burst(t, T.ok, 1440, 330, 'OK!', '#7ff0ff', .7); T.vs.forEach((x, i) => burst(t, x, [470, 560, 470][i], [250, 380, 290][i], ['AURA!', 'SPEED!', 'POWER!'][i], ['#e8a0ff', '#ffd23a', '#ff8a7a'][i], [.5, .9, 1.1][i])); burst(t, T.tech, 1440, 290, 'TECH!', '#7ff0ff', 2);
  g.save(); g.translate(170, 0); stamp(t, PP[5] + .3, T.jump + .6, 'RICKY IS AHEAD!', '#2fa84a', 1040, 165); g.restore(); burst(t, T.fire, 1340, 330, 'CORE!', '#e8a0ff', .9); burst(t, T.shield, 460, 330, 'SHIELD!', '#7ff0ff', 1.2); bigWord(t, T.block, .8, 'BOING!', '#7ff0ff'); stamp(t, T.block + .85, PP[7] - .05, 'BLOCKED!', '#0f8a8a', 780, 165);
  burst(t, T.wait, 460, 300, 'WAIT...', '#d8d8e8', .8); stamp(t, T.homing, T.turn - .1, 'A HOMING BEAM!', '#8a2ad0', 960, 165); burst(t, T.turn + .1, 1380, 300, "IT'S BACK!", '#e8a0ff', 1.6); if (inn(t, T.hit - 1.2, T.hit)) reticle(headOf('dad', 6), up(t, T.hit - 1.2, T.hit - .6), '#ff3a2a', 110); bigWord(t, T.hit, .75, 'KA-POW!', '#ffd23a');
  stamp(t, T.armor, T.shot - .1, 'VERY STRONG ARMOR!', '#4a6a8a', 1240, 165); T.bars.forEach((x, i) => burst(t, x, [620, 900, 760][i], [330, 260, 440][i], 'ZAP!', ['#ff9a6a', '#ffd23a', '#ff9a6a'][i], .45)); burst(t, T.shot + 1.1, 560, 330, 'WHOA!', '#ffffff', 1.1); stamp(t, T.shot + 2.3, PP[9] - .05, "DIDN'T EXPECT THAT!", '#e4231b', 1240, 165);
  stamp(t, PP[9] + .25, T.back - .05, 'SO PROUD!', '#e0308a', 820, 165); stamp(t, T.back + .1, T.now - .1, 'DAD, DAY 1', '#8a5a2a', 820, 190); burst(t, T.back + 1.55, 1280, 420, 'OOPS!', '#ffffff', 1); stamp(t, T.now + .1, PP[10] - .05, 'DAD, NOW!', '#0f8a8a', 820, 165);
  burst(t, T.ban, 500, 330, 'BAN!', '#ff8a7a', .8); bigWord(t, T.banhit, .32, 'BONK!', '#ffd23a'); stamp(t, T.mayor2, T.cant - .05, 'HE IS A MAYOR!', '#c98a10', 980, 165); stamp(t, T.cant, PP[11] - .05, "CAN'T BE BANNED!", '#e4231b', 1080, 165);
  stamp(t, T.charge - .3, T.clash - .05, 'ALL THEIR POWER!', '#8a2ad0', 1080, 165); bigWord(t, T.boom + .1, 1.2, 'BOOOOM!', '#ffd23a'); stamp(t, T.open + .3, T.suck - .1, 'A PORTAL!', '#8a2ad0', 800, 165); burst(t, T.suck + .3, 1420, 330, 'WHOOOOSH!', '#e8a0ff', 1.8);
  stamp(t, PP[13] + .5, T.heavy - .3, 'HOLD ON!', '#1d6fd6', 760, 165); burst(t, T.heavy, 480, 330, 'CLANK!', '#9ac8ff', .8); stamp(t, T.little - .1, T.slip - .1, 'IT HELPED A LITTLE!', '#2fa84a', 1180, 165); stamp(t, T.slip, PP[14] - .05, 'NOT VERY MUCH!', '#e4231b', 1040, 165); T.ev.forEach((x, i) => burst(t, x, [420, 520, 380, 560, 460][i], [300, 420, 360, 290, 400][i], 'THUD!', RBH[i], .4)); T.ve.forEach((x, i) => burst(t, x, [420, 520, 380, 560, 460][i], [300, 420, 360, 290, 400][i], 'CLUNK!', RBH[5 - i], .4)); lf(t, T.ev[4] + .5, PP[15] - .05, 'SO HEAVY!', '#1d6fd6', 760, 260); lf(t, T.ve[4] + .5, PP[16] - .05, 'EXTRA HEAVY!', '#0f8a8a', 860, 260);
  stamp(t, T.nouse, T.sucked - .15, 'NO USE!', '#e4231b', 720, 165); burst(t, T.sucked + .4, 480, 330, 'AAAAAH!', '#ffffff', 1.4); burst(t, T.tun + .3, 960, 260, 'WHEEEE!', '#7ff0ff', 1.5);
  stamp(t, T.lab + .7, T.tubes - .1, "IRON MAN'S LAB!", '#b3121b', 880, 165); stamp(t, T.tubes + .3, T.ltech - .1, 'CREATURE TUBES!', '#2fa84a', 1040, 165); stamp(t, T.ltech + .1, PP[18] - .05, 'SO MUCH TECH!', '#1d6fd6', 960, 165); burst(t, PP[18] + .5, 1340, 300, 'WHO...?', '#d8d8e8', 1.1);
  burst(t, T.ban2 + .1, 1100, 330, 'BONK!', '#ffd23a', .5); stamp(t, T.nouse2, T.fuse - .2, 'NO USE!', '#e4231b', 720, 165); bigWord(t, T.fuse + .8, .6, 'FUSION!', '#ff9af0'); T.gi.forEach((x, i) => { const e = i < 3 ? T.gi[i + 1] : T.big, u = seg(t, x, e); if (u > 0 && u < 1) { const s = (.7 + i * .22) * (1.35 - .35 * eo(clamp((t - x) / .15, 0, 1))); g.save(); g.translate(620, 400); g.scale(s, s); g.font = '700 170px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 22; g.lineJoin = 'round'; g.strokeStyle = '#1b1b22'; g.strokeText('GIANT', 0, 0); g.fillStyle = ['#7ff0ff', '#7dff7a', '#ffd23a', '#ff6a5a'][i]; g.fillText('GIANT', 0, 0); g.restore(); } }); lf(t, T.big + .1, PP[20] - .05, 'HULKBUSTER!!!', '#b3121b', 1000, 260);
  T.at.forEach((x, i) => burst(t, x, [760, 560, 820, 640][i], [360, 450, 300, 420][i], 'TINK!', RBH[i], .5)); lf(t, T.never, PP[21] - .05, 'NOTHING WORKS!', '#e4231b', 960, 260); burst(t, T.swoop + .1, 620, 300, 'THWIP!', '#ffffff', 1); lf(t, T.stuck + .5, PP[22] - .05, 'STUCK IN PLACE!', '#c91a09', 1000, 260);
  lf(t, T.grab, T.labhit - .9, 'LAB WEAPON!', '#d8691a', 900, 260); bigWord(t, T.labhit, .75, 'BOOM!', '#ffd23a'); lf(t, T.serious + .5, PP[23] - .05, 'SERIOUS DAMAGE!', '#e4231b', 1040, 260); T.fb.forEach((x, i) => burst(t, x, [520, 640, 500, 620][i], [320, 420, 300, 400][i], ['CHEST!', 'ARMS!', 'LASERS!', 'EYES!'][i], ['#ffb02a', '#ff8a7a', '#ff8a7a', '#e8a0ff'][i], [.65, .6, .95, 1.4][i]));
  burst(t, T.core, 460, 300, 'CORE!', '#e8a0ff', 1); burst(t, T.dbeam, 640, 420, 'BEAM!', '#7ff0ff', 1); lf(t, T.all, T.explode - .05, 'EVERYONE!', '#2fa84a', 860, 260); if (inn(t, T.sun, PP[25])) { g.save(); const k = Math.min(1, (t - T.sun) / .3, (PP[25] - t) / .3), s = 1.4 - .4 * eo(clamp((t - T.sun) / .5, 0, 1)); g.globalAlpha = k; g.translate(W / 2, 330); g.scale(s, s); g.font = '700 130px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 20; g.lineJoin = 'round'; g.strokeStyle = '#d8691a'; g.strokeText('BRIGHTER THAN THE SUN!', 0, 0); g.fillStyle = '#fff6c0'; g.fillText('BRIGHTER THAN THE SUN!', 0, 0); g.restore(); }
  lf(t, T.hold, T.steve - .15, 'HOLD ON!', '#1d6fd6', 760, 260); burst(t, T.sh, 480, 330, 'SHIELD!', '#ff9a8a', .8); burst(t, T.sw, 560, 430, 'SWORD!', '#7ff0ff', .8); bigWord(t, T.corehit, .75, 'CRACK!', '#ffd23a'); lf(t, T.corehit + .8, PP[26] - .05, 'RIGHT IN THE CORE!', '#1f8f8a', 1060, 260);
  burst(t, T.dblast, 520, 330, 'SHIELD BEAM!', '#7ff0ff', 1.1); lf(t, T.ray, T.melt - .1, 'MELT RAY!', '#d8691a', 800, 260); burst(t, T.melt + .5, 560, 330, 'SIZZLE!', '#ffb02a', 1.3); T.wp.forEach((x, i) => burst(t, x, [760, 560, 780, 600, 760, 640][i], [330, 430, 300, 400, 330, 360][i], ['MAYOR!', 'BAN!', 'CDO!', 'CORE SPLITTER!', 'AURA SWORD!', 'CHAMPION!'][i], ['#9ac8ff', '#ff9a8a', '#e8a0ff', '#ff9af0', '#ffe07a', '#ffd23a'][i], i === 5 ? .9 : .55)); lf(t, T.dadall + 1.2, T.last - .1, 'DAD, TOO!', '#0f8a8a', 800, 260);
  bigWord(t, T.fall + .1, 1.2, 'KA-BOOOM!', '#ffd23a'); stamp(t, T.fall + 1.8, PP[29] - .05, 'DEFEATED!', '#2fa84a', 840, 165); stamp(t, T.claim + .3, T.own - .15, 'OUR LAB NOW!', '#1d6fd6', 940, 165); stamp(t, T.own + .1, PP[30] - .05, 'OUR OWN TECH!', '#0f8a8a', 960, 165); burst(t, T.own + 1.6, 1400, 330, 'HMMM...', '#7ff0ff', 1.6); stamp(t, PP[30] + .4, T.home - .1, 'BACK HOME!', '#c98a10', 860, 165);
  [PP[5], T.lab - .02, PP[11]].forEach(x => wipe(t, x));
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 32!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('cheer', 1, { d: 4, v: .5 }); A('horn', T.title[0], { v: .6 });
  A('fall', T.join - .2, { v: .6 }); A('thud', T.join + .55); A('magic', T.join + .5, { v: .7 }); A('cheer', T.join + .7, { d: 1.2, v: .5 }); A('stamp', T.cool); A('ding', T.cool + .1, { v: .6 }); A('whoosh', T.good); A('stamp', T.good); A('boing', T.good + .1, { v: .7 }); A('stamp', T.mayor); A('horn', T.mayor, { v: .6 }); A('cheer', T.mayor + .2, { d: 2, v: .7 });
  A('stamp', T.chall); A('sting', T.chall, { v: .4 }); A('ding', T.ok, { v: .7 }); A('power', T.vs[0], { d: 1.6, v: .7 }); A('zip', T.vs[1], { v: .7 }); W0(T.vs[1], T.vs[1] + .5, .7, .08); A('boom', T.vs[2], { v: .4 }); A('buzz', T.tech, { v: .5 }); A('propeller', T.tech, { d: 2.4, v: .4 }); A('ding', T.tech + .2, { v: .6 });
  A('stamp', PP[5] + .3); A('whoosh', T.jump); A('thud', T.jump + .75); A('power', T.jump + .8, { d: T.fire - T.jump - .9, v: .8 }); A('beam', T.fire, { d: .7 }); A('zip', T.fire, { d: T.block - T.fire, v: .6 }); A('magic', T.shield); A('clang', T.block); A('boing', T.block); A('boom', T.block, { v: .5 }); A('stamp', T.block + .85); A('whoosh', T.block + .3); A('cheer', T.block + .6, { d: 1.6, v: .5 });
  A('groan', T.wait, { v: .4 }); [0, .35, .7].forEach(x => A('ding', T.homing + x, { v: .5 })); A('stamp', T.homing); A('zip', T.turn - .1, { d: 1.6 }); A('alarm', T.turn + .4, { d: 1.6, v: .4 }); [1.6, 2, 2.3, 2.6, 2.85, 3.05, 3.2].forEach(x => A('ding', T.turn + x, { v: .5 })); A('whoosh', T.hit - .4); A('boom', T.hit); A('crash', T.hit, { v: .8 }); A('rumble', T.hit, { d: 1, v: .7 });
  for (let i = 0; i < 8; i++) A('clunk', T.hit + .15 + i * .09, { v: .7 }); A('stamp', T.armor); A('clang', T.armor + .1, { v: .6 }); A('buzz', T.shot - .3, { v: .5 }); T.bars.forEach(x => { A('beam', x, { d: .3 }); A('boom', x + .1, { v: .5 }); }); A('whoosh', T.shot + .5); A('thud', T.land); A('stamp', T.shot + 2.3); A('groan', T.shot + 2.4, { v: .4 });
  A('stamp', PP[9] + .25); A('cheer', PP[9] + .3, { d: 1.2, v: .5 }); A('shimmer', PP[9] + .3, { v: .6 }); A('motor', T.back, { d: T.now - T.back, v: .5 }); W0(T.back + .1, T.back + 1.15, .8, .12); A('boing', T.back + 1.2); A('thud', T.back + 1.55); A('sad', T.back + 1.8, { v: .5 }); A('whoosh', T.now); A('stamp', T.now + .1); A('thud', T.now + .9, { v: .7 }); [0, 1, 2].forEach(i => { A('jet', T.now + .9 + i * .2, { d: .7, v: .5 }); A('firework', T.now + 1.75 + i * .2, { v: .7 }); }); A('cheer', T.now + 1.6, { d: 2, v: .6 });
  A('power', T.ban - .3, { d: .8, v: .6 }); A('whoosh', T.banhit - .25); A('bonk', T.banhit); A('clang', T.banhit); A('whoosh', T.banhit + .4, { v: .6 }); A('clang', T.banhit + 1.1, { v: .4 }); A('horn', T.mayor2, { v: .5 }); A('stamp', T.mayor2); A('buzz', T.cant, { v: .6 }); A('stamp', T.cant); A('groan', T.cant + .5, { v: .5 });
  A('power', T.charge - .3, { d: T.clash - T.charge + .3 }); A('stamp', T.charge - .3); A('beam', T.clash, { d: T.boom - T.clash }); A('rumble', T.clash, { d: T.boom - T.clash, v: .8 }); A('strain', T.clash + .5, { d: 1, v: .7 }); A('boom', T.boom); A('crash', T.boom); A('boom', T.boom + .3); A('rumble', T.boom, { d: 3 }); A('thud', T.boom + .9); A('thud', T.boom + .95); A('dizzy', T.boom + 1.1, { v: .6 });
  A('magic', T.open); A('sting', T.open, { v: .6 }); A('stamp', T.open + .3); A('wind', T.open, { d: 4, v: .6 }); for (let x = T.suck; x < T.tun; x += 3.6) A('wind', x, { d: Math.min(4, T.tun - x), v: .75 }); A('alarm', T.suck, { d: 1.6, v: .4 }); for (let i = 0; i < 8; i++) A('pop', T.suck + 1 + i * .08, { v: .6 }); A('stamp', PP[13] + .5); A('clang', T.heavy); A('clunk', T.heavy + .15); A('stamp', T.little - .1); A('strain', T.slip, { d: 1, v: .7 }); A('stamp', T.slip);
  [[T.ev, 'EV'], [T.ve, 'VE']].forEach(([l]) => { A('whoosh', l[0] - .6); l.forEach((x, i) => { A('thud', x, { v: .7 + i * .07 }); A('clang', x, { v: .5 }); if (i > 2) A('boom', x, { v: .3 + i * .1 }); }); A('stamp', l[4] + .5); A('rumble', l[4], { d: .8, v: .6 }); }); A('buzz', T.nouse, { v: .7 }); A('stamp', T.nouse); A('strain', PP[16], { d: 1, v: .7 }); for (let i = 0; i < 10; i++) A('whoosh', T.sucked - .1 + i * .13, { v: .6 }); A('fall', T.sucked + .2, { v: .4 });
  A('zip', T.tun, { d: 2 }); A('wind', T.tun, { d: 2 }); A('fall', T.tun + .3, { v: .5 }); A('boom', T.lab, { v: .5 }); for (let i = 0; i < 10; i++) A('thud', T.lab + .55 + i * .05, { v: .6 }); A('stamp', T.lab + .7); A('sting', T.lab + .7, { v: .4 }); A('bubble', T.tubes - .2, { d: 3 }); A('stamp', T.tubes + .3); [.6, 1.4, 2].forEach(x => A('groan', T.tubes + x, { v: .25 })); A('ding', T.ltech); [.3, .5, .7, 1.1, 1.5].forEach(x => A('tick', T.ltech + x, { v: .8 })); A('stamp', T.ltech + .1); A('shimmer', T.ltech + .3, { v: .5 });
  A('groan', PP[18] + .5, { v: .4 }); for (let i = 0; i < 6; i++) { A('thud', T.av - .25 + i * .1); if (i < 5) A('thud', T.dc + .05 + i * .1); } A('horn', T.av, { v: .5 }); A('horn', T.dc + .2, { v: .5 }); A('cheer', T.dc + .6, { d: 1.6, v: .3 }); W0(PP[19] + .1, T.ban2 - .2, .8, .1); A('whoosh', T.ban2 - .1); A('bonk', T.ban2 + .1); A('clang', T.ban2 + .1); A('buzz', T.nouse2, { v: .7 }); A('stamp', T.nouse2);
  A('power', T.fuse - .1, { d: 1.2 }); A('zip', T.fuse, { d: 1 }); A('boom', T.fuse + .8, { v: .8 }); A('magic', T.fuse + .8); T.gi.forEach((x, i) => { A('thump', x, { v: .7 + i * .1 }); A('boom', x, { v: .3 + i * .15 }); }); A('boom', T.big); A('crash', T.big, { v: .7 }); A('rumble', T.big, { d: 1.6 }); A('stamp', T.big + .1); A('beast', T.big + .5, { v: .7 }); A('stomp', T.big + 1, { v: .8 });
  A('beam', T.at[0] - .4, { d: .4 }); A('beam', T.at[1], { d: .5 }); A('jet', T.at[2] - .6, { d: .6, v: .7 }); A('whoosh', T.at[3] - .4); T.at.forEach(x => { A('clang', x); A('ding', x, { v: .5 }); A('boing', x + .05, { v: .4 }); }); A('stamp', T.never); A('groan', T.never + .5, { v: .5 }); A('beast', T.never + .7, { v: .4 }); A('zip', T.swoop, { d: .8 }); A('whoosh', T.swoop); [.3, .5, .7, .9, 1.1].forEach(x => A('zip', T.swoop + x, { v: .5 })); A('boing', T.stuck + .4); A('stamp', T.stuck + .5); A('cheer', T.stuck + .7, { d: 1.8, v: .7 }); A('strain', T.stuck + 1, { d: 1, v: .5 });
  A('motor', PP[22] + .1, { d: T.labhit - PP[22] - 1.6, v: .8 }); A('stamp', T.grab); A('creak', PP[22] + .4, { v: .6 }); A('power', T.labhit - 1.4, { d: 1.2 }); A('beam', T.labhit - .15, { d: .9 }); A('boom', T.labhit); A('crash', T.labhit); A('crack', T.labhit, { d: .8 }); A('boom', T.labhit + .2); A('clang', T.labhit + 1.25); A('stamp', T.serious + .5); A('cheer', T.labhit + .8, { d: 2, v: .7 });
  A('crack', PP[23] + .1, { d: .5 }); A('beast', PP[23] + .2, { v: .7 }); T.fb.forEach((x, i) => { A('beam', x, { d: [.6, .55, .7, .9][i] }); A('boom', x + .15, { v: .5 }); A('whoosh', x + .05, { v: .6 }); }); A('clang', T.fb[0] + .15, { v: .5 }); A('clang', T.fb[3] + .3, { v: .5 });
  A('power', T.core - 1, { d: 1 }); A('beam', T.core, { d: 2 }); A('beam', T.dbeam, { d: 2 }); A('beam', T.all, { d: 2 }); A('stamp', T.all); A('rumble', T.core, { d: T.explode - T.core, v: .7 }); A('boom', T.explode); A('crash', T.explode); A('boom', T.explode + .4); A('boom', T.explode + 1); A('rumble', T.explode, { d: 4 }); A('shimmer', T.sun, { v: .8 }); A('wind', T.sun, { d: 4, v: .8 }); A('stamp', T.hold);
  W0(T.steve - .1, T.steve + .4, .7, .1); A('whoosh', T.sh); A('zip', T.sh, { d: T.corehit - .5 - T.sh, v: .6 }); A('shing', T.sw); A('whoosh', T.sw); A('clang', T.corehit - .5); A('thwack', T.corehit); A('boom', T.corehit); A('crack', T.corehit, { d: .8 }); A('crash', T.corehit, { v: .8 }); A('clang', T.corehit + 1.25, { v: .6 }); A('stamp', T.corehit + .8); A('cheer', T.corehit + .5, { d: 1.6, v: .7 });
  A('power', T.dblast - .7, { d: .6, v: .7 }); A('beam', T.dblast - .1, { d: 1.1 }); A('boom', T.dblast, { v: .7 }); A('ding', T.ray, { v: .7 }); A('stamp', T.ray); A('beam', T.melt, { d: 1.9 }); A('bubble', T.melt + .2, { d: 1.7 }); A('groan', T.melt + .8, { v: .6 }); A('splat', T.melt + 1.4); A('clang', T.melt + 2.6, { v: .5 }); A('shing', T.weap - .2); A('shing', T.weap + .1);
  T.wp.forEach((x, i) => { A('whoosh', x - .3); A(['bonk', 'bonk', 'bonk', 'shing', 'shing', 'boom'][i], x); A('boom', x, { v: i === 5 ? 1 : .6 }); A('clang', x, { v: .7 }); A('crack', x, { d: .4, v: .7 }); if (i > 0) A('clang', x + 1.25, { v: .4 }); }); for (let i = 0; i < 8; i++) { A('jet', T.dadall + .4 + i * .24, { d: .7, v: .5 }); A('boom', T.dadall + 1.15 + i * .24, { v: .5 }); } A('propeller', T.dadall, { d: 3.6, v: .4 }); A('beam', T.dadall + .8, { d: 2.4, v: .7 }); A('stamp', T.dadall + 1.2);
  A('power', T.last - 1.4, { d: .9 }); A('beam', T.last - .55, { d: T.fall - T.last + .6 }); A('rumble', T.last - .5, { d: T.fall - T.last + .5 }); A('strain', T.last + .4, { d: 1.6 }); A('boom', T.fall); A('crash', T.fall); A('boom', T.fall + .25); A('boom', T.fall + .5, { v: .7 }); for (let i = 0; i < 12; i++) A('clang', T.fall + .7 + i * .11, { v: .5 }); for (let i = 0; i < 4; i++) A('thud', T.fall + 1 + i * .06); A('dizzy', T.fall + 1.4, { v: .7 }); A('stamp', T.fall + 1.8); A('horn', T.fall + 1.8); A('cheer', T.fall + 1.5, { d: 3, v: 1 });
  A('creak', T.claim, { d: .6 }); A('clunk', T.claim + .6); A('stamp', T.claim + .3); A('cheer', T.claim + .4, { d: 2, v: .7 }); A('firework', T.claim + .4, { v: .6 }); A('stamp', T.own + .1); A('shimmer', T.own); A('magic', T.own, { v: .6 }); for (let i = 0; i < 8; i++) A('tick', T.own + .5 + i * .3, { v: .7 }); A('ding', T.own + 1.7, { v: .7 }); A('magic', PP[30]); A('stamp', PP[30] + .4); W0(PP[30] + .2, T.home + 1, .6, .1); for (let i = 0; i < 9; i++) A('pop', PP[30] + 1.2 + i * .12, { v: .5 }); A('whoosh', T.home); A('cheer', T.home + .4, { d: 4, v: .7 }); [.2, 1.6, 3.2, 5].forEach(x => A('firework', T.see + x, { v: .5 })); A('moo', T.see + 1.9); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
