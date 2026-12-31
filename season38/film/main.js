// The Volcano and the Heat King — season 38 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { glow, makeFig, makeSword, CAST } from './figs.js';
import { makeStars } from './figs2.js';
import { makeDragon } from './figs4.js';
import { makeBigBeam } from './figs11.js';
import { makePuddle, makeLavaMan, makeLavaMini, makeHeatKing, makeGuardian, makeWaterKing, makeVolcano, makeKingdom, makeWallDome, makeWallBox, makeSwordCave, makeCritter, makeMonsterTruck, makeMagma, makeWarmPool, makeEmptyMarket, makeIceCream, makeDuck, makeBroom } from './figs38.js';
import { makeAuraFx } from './figs18.js';
import { makeSky } from './figs21.js';
import { makeConfettiBlast } from './figs22.js';
import { makeSlash, makeChampCrown } from './figs26.js';
import { makeComet, curve } from './figs27.js';
import { label } from './figs29.js';
import { makeBackpack, makeWild } from './figs36.js';
import { makeWicky } from './figs34.js';
import { makeJohn, makeAnissa, makeTownOne } from './figs35.js';
import { makeJosh, makeJack, makeBuffVillager, makeKangaroo, makeBuilding37, makeTownGround, makeDetector, makeStand } from './figs37.js';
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
const PP = [...Array(40)].map((_, i) => i && i < 35 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const WILD2 = T.wild2, CITY = T.dcity, WORLD = {}, put = (pl, m, x, z, y = 0) => { const o = m.root || m; if (!WORLD[pl]) { WORLD[pl] = new THREE.Group(); WORLD[pl].position.copy(N(0, 0)); scene.add(WORLD[pl]); } o.position.set(x, y, z); WORLD[pl].add(o); return m; };
const day = makeSky(480, [[0, '#3a86d8'], [.3, '#6ab4ee'], [.46, '#bfe4f8'], [.54, '#e8f4f4'], [1, '#b8d8b0']], 16), dusk = makeSky(480, [[0, '#4a4a7a'], [.35, '#9a6a8a'], [.5, '#e89a6a'], [.56, '#f8c890'], [1, '#a88a6a']], 0);
[day, dusk].forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const VZ = -86, wildG = put('wild', makeWild(), 0, 0), volcano = put('wild', makeVolcano(), 0, VZ), truck = put('wild', makeMonsterTruck(), 16, 0); wildG.children.forEach(o => { const { x, z } = o.position; if (x === 15.5 && z === -3) { o.position.x = -21; o.position.z = -9; o.rotation.y = .25; } else if (x && z < -36 && z > -100 && Math.abs(x) < 54 || x > 9 && x < 47 && z > -40 && z < 8) o.visible = false; });
const kingdom = put('volc', makeKingdom(), 0, 0), DX = -20, DZ = 6, dome = put('volc', makeWallDome(19), DX, DZ), wbox = put('volc', makeWallBox(), 1.5, 21), pud = [[14, 4], [20, 12], [28, 3]].map(([x, z]) => put('volc', makePuddle(), x, z));
const caveG = put('cave', makeSwordCave(), 0, 0), town1 = put('town', makeTownOne(), 0, 0), stuckC = put('cave', makeSword(true), 0, -2), stuckT = put('town', makeSword(true), 0, 0); [stuckC, stuckT].forEach(s => { s.scale.setScalar(2.1); s.rotation.x = PI; });
const ground = put('city', makeTownGround(), 0, 0), BCOL = [['#e8604a', '#d8503a'], ['#f2b83a', '#e8a82a'], ['#4a9ad8', '#3a8ac8'], ['#5ab86a', '#4aa85a'], ['#a86ad0', '#985ac0'], ['#e87a3a', '#d86a2a'], ['#3ab8b0', '#2aa8a0']]; ground.prints.visible = false; { const s = ground.sign, p = s.parent; p.position.set(-24, 0, -14); p.scale.setScalar(1.3); const l = label(16, 3.4, "JOHN'S CITY", '#1d6fd6', '#ffffff'); l.position.set(0, 0, .5); s.add(l); ground.children.forEach(o => { if (o !== p && Math.abs(o.position.x) > 55 && Math.abs(o.position.x) < 62) o.visible = false; }); }
const BX = [-52, -34.5, -17, 0, 17, 34.5, 52]; [[4, 13], [6, 12], [5, 13], [7, 13], [5, 13], [6, 12], [4, 13]].forEach(([n, w], i) => put('city', makeBuilding37(w, 11, n, ...BCOL[i], i), BX[i], -24).set(1, 0)); [6, 8, 7, 9, 7, 8].forEach((n, i) => put('city', makeBuilding37(13, 10, n, ...BCOL[(i + 3) % 7], i + 9), -44 + i * 17.6, -46).set(1, 0));
const PX = 50, PZ = 11, poolG = put('city', makeWarmPool(), PX, PZ), MX = -44, market = put('city', makeEmptyMarket(), MX, 5), truckC = put('city', makeMonsterTruck(), 0, -7), detS = put('city', makeStand(), 2.6, 21), det = makeDetector(); det.position.y = 2.6; detS.add(det);
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const crownC = makeChampCrown(), pack = makeBackpack(); { const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); pack.position.set(0, 3.9, -1.25); pack.scale.setScalar(1.15); f.body.add(pack); reg('ricky', f); }
reg('john', makeJohn());
const FAM = ['gpa', 'gma', 'pa', 'ma', 'kid1', 'kid2', 'bab1', 'bab2'], KIND = ['gpa', 'gma', 'dad', 'mom', 'kid', 'kid', 'baby', 'baby'], FSC = [1.05, 1, 1.15, 1.08, .8, .74, .56, .54], FC = [['#e85a1a', '#8a4a3a'], ['#f0681a', '#a04a6a'], ['#ff4a08', '#c8301a'], ['#ff6208', '#e0402a'], ['#ff7a0a', '#e8501a'], ['#ff900a', '#e8401a'], ['#ffa010', '#ff5a1a'], ['#ff9410', '#ff4a2a']];
FAM.forEach((n, i) => reg(n, makeLavaMan(KIND[i], ...FC[i]), 'fig', { sc: FSC[i] })); const MIN = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'], NEWM = ['n1', 'n2', 'n3']; [...MIN, ...NEWM].forEach((n, i) => reg(n, makeLavaMini(['#ff7000', '#ff4a00', '#ff9a00'][i % 3]), 'fig', { sc: .62 }));
reg('hk', makeHeatKing(), 'fig', { sc: 1.8 }); reg('wk', makeWaterKing(), 'fig', { sc: 2.3 }); const GUA = ['g1', 'g2', 'g3', 'g4']; GUA.forEach((n, i) => reg(n, makeGuardian(i), 'fig', { sc: 1.12 })); const CRI = ['c1', 'c2', 'c3']; CRI.forEach((n, i) => reg(n, makeCritter(i), 'fig', { sc: .85 }));
reg('jack', makeJack()); reg('alyssa', makeAnissa()); reg('josh', makeJosh()); reg('steve', makeFig(CAST.steve)); reg('buff', makeBuffVillager()); reg('wicky', makeWicky()); reg('kanga', makeKangaroo(), 'fig', { sc: 1.2 });
const first = makeSword(true); first.scale.setScalar(1.7); first.rotation.x = PI + .15; ACT.ricky.f.arms[1].hand.add(first); const sci = makeSword(true); sci.scale.setScalar(1.7); sci.rotation.x = PI / 2 + .1; ACT.ricky.f.arms[1].hand.add(sci); const broom = makeBroom(); ACT.kanga.f.arms[1].hand.add(broom); broom.rotation.x = 1.2;
const forms = [makeDragon(), makeIceCream(), makeDuck()].map(add); { const S = new Map(); forms[0].root.traverse(m => { if (m.isMesh && !Array.isArray(m.material)) { if (!S.has(m.material)) { const c = m.material.clone(); if (c.color.r < .9 || c.color.b < .8) { c.color.lerp(new THREE.Color('#ff5a14'), .75); if (c.emissive) { c.emissive.set('#ff3a00'); c.emissiveIntensity = .35; } } S.set(m.material, c); } m.material = S.get(m.material); } }); }
const magma = add(makeMagma()), slash = add(makeSlash('#7ff0ff')), stars = add(makeStars());
const JET = [0, 1, 2, 3].map(() => add(makeBigBeam('#3aa8ff', .55))), jetK = add(makeBigBeam('#3aa8ff', 1.3)), beamA = add(makeBigBeam('#ffb52a', 1.9)), COM = ['#ff4f6a', '#ffd23a', '#3fd05a', '#a85aff'].map(c => add(makeComet(c, 1)));
const O3 = new THREE.Object3D(), auraR = makeAuraFx('#7ff0ff', 6); scene.add(auraR); auraR.children[0].material.opacity = .06;
const MN = 110, motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.4, 1), glow('#ffb04a', 2.2), MN), DN = 130, drops = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.5, 1), glow('#6ac8ff', 1.2), DN); motes.frustumCulled = drops.frustumCulled = false; scene.add(motes, drops);
const setI = (m, i, v, s) => { O3.position.copy(v); O3.scale.setScalar(Math.max(1e-4, s)); O3.updateMatrix(); m.setMatrixAt(i, O3.matrix); };
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']), blasts = [0, 1].map(() => makeConfettiBlast(scene, 480));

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
const pl = t => placeAt(t), face = (p, x, z, k = 1) => { p.ry = lerp(0, faceTo(p.x, p.z, x, z), k); return p; };
const flipA = (p, th) => { p.lean = th; p.y = (p.y || 0) + 4 - 4 * Math.cos(th); p.x -= Math.sin(p.ry) * 4 * Math.sin(th); p.z -= Math.cos(p.ry) * 4 * Math.sin(th); return p; };
const raiseP = (p, t, k) => { p.armR = [-2.75 + Math.sin(t * 7 + k) * .12, .1]; p.armL = [-.5, .9]; p.y = (p.y || 0) + Math.abs(Math.sin(t * 7 + k)) * .4; return p; }, joy = (p, n, t, k) => [cheerA, clap, wave, raiseP][k % 4](p, t, k);
const move = (p, a, b, t, t0, d, k, h = 0) => { const u = clamp(seg(t, t0, t0 + d), 0, 1), e = ss(u); p.x = lerp(a[0], b[0], e); p.z = lerp(a[1], b[1], e); if (u > 0 && u < 1) { p.ry = faceTo(...a, ...b); run(p, t, k); if (h) p.y = (p.y || 0) + Math.sin(u * PI) * h; } return u; };
const pt = (p, x) => { p.armR = [-1.65, x > p.x ? .75 : -.55]; return p; }, swingArm = (p, t, x) => { const a = clamp(seg(t, x - .55, x - .18), 0, 1), b = clamp(seg(t, x - .18, x), 0, 1), c = up(t, x + .25, x + .6); p.armR = [lerp(lerp(lerp(-.6, -3.05, a), -.9, b), -.6, c), 0]; p.lean = (p.lean || 0) + lerp(-.12 * a, .3, b) * (1 - c); return p; };
const sitP = p => { p.sit = 1; p.y = (p.y || 0) + 3.4; return p; };
// ---- outside: the famous volcano, and the monster truck
const SEATS = { john: [2.6, 9, 1.9], ricky: [-.8, 9, -1.6], magma: [-8.4, 9.4, .4] };
const TRX = t => 16 + 90 * Math.max(0, (t - T.drove) / 4.4) ** 2 + (t > T.drove ? 6 * (t - T.drove) : 0), CTX = t => lerp(-92, 0, eo(clamp(seg(t, CITY - .3, CITY + 2.4), 0, 1)));
const jumpTo = (p, a, b, t, t0, d, h) => { const u = clamp(seg(t, t0, t0 + d), 0, 1); p.x = lerp(a[0], b[0], u); p.z = lerp(a[1], b[1], u); p.y = lerp(a[2] || 0, b[2] || 0, u) + Math.sin(u * PI) * h; return u; };
const duo = n => n === 'ricky' ? -1 : 1;
function wildDuo(p, n, t, k) {
  const s = duo(n), S = (x, z) => { p.x = x; p.z = z; return p; }, r = n === 'ricky';
  if (t < PP[4]) { if (t < PP[2]) return OFF; const u = seg(t, PP[2], T.john - .1); if (u < 1) { S(s * 4.5 - 1, lerp(38, 14, u)); if (r || u > .0) { p.ry = PI; walkA(p, t * .9, k, .7); } return p; } S(s * 4.5 - 1, 14); if (t < PP[3]) { p.ry = -s * .45; return r ? (t > T.john + .5 ? cheerA(p, t, k) : p) : wave(p, t, k); } if (t < T.volcano) { p.ry = PI; p.look = Math.sin(t * 5) * .5; return p; } p.ry = PI - s * .25; p.nod = -.35; p.y = 1.3 * pulse(t, T.volcano, .4); return t > T.famous ? (r ? champ(p) : clap(p, t, k)) : huh(p); }
  if (t < T.inside) { S(s * 5, 18); p.ry = PI - s * .2; p.nod = -.35; return p; }
  if (t < PP[9]) { S(s * 4.5, 10); if (t < T.legend) { p.ry = -s * .4; if (t > T.how) return huh(p); if (t > T.help) { p.ry = PI + s * .3; p.y = 1.4 * pulse(t, T.help, .4); return huh(p); } return p; } p.ry = r ? .8 : -.35; if (!r) { p.armR = t > T.cave ? [-1.7, .8] : [-2.7, .1]; p.armL = [-.5, .9]; if (t > T.cave) p.ry = 2.4; return p; } return t > T.cave ? (p.ry = PI - .3, huh(p)) : p; }
  if (t < PP[25]) { const u = seg(t, PP[9], T.found - .2); if (u < 1) { const X = r ? [[-16, 0], [-4, -10], [-12, -17], [-5, -22]] : [[14, 2], [2, -8], [12, -16], [5, -23]], i = Math.min(2, Math.floor(u * 3)), v = u * 3 - i; S(lerp(X[i][0], X[i + 1][0], v), lerp(X[i][1], X[i + 1][1], v)); p.ry = faceTo(...X[i], ...X[i + 1]); run(p, t, k); p.look = Math.sin(t * 9) * .7; return p; } const v = clamp(seg(t, T.rush + (r ? 0 : .2), T.rush + (r ? .95 : 1.15)), 0, 1); S(lerp(s * 5, s * 1.6, v), lerp(r ? -22 : -23, -39, v * v)); p.ry = PI; if (v > 0) return run(p, t, k); p.y = 1.5 * pulse(t, T.found, .4); return r ? pt(p, 5) : cheerA(p, t, k); }
  // the monster truck
  if (t < T.truck) { S(r ? -10 : -3, 14); p.ry = r ? .3 : .1; return t > T.still ? (r ? champ(p) : cheerA(p, t, k)) : p; } const A = r ? [-10, 14] : [-3, 14], tx = TRX(t), B = [tx + SEATS[n][0], SEATS[n][2], SEATS[n][1] - 1.8], j0 = T.jump + (r ? 0 : .25);
  if (t < j0) { S(...A); p.ry = 1.2; if (t < T.jump - .1) return huh(p); return p; } const u = jumpTo(p, [...A, 0], B, t, j0, .85, 13); p.ry = u < 1 ? 1.2 : PI / 2 - .5; if (u < 1) { p.armL = p.armR = [-2.6, .5]; return p; } if (!r) { p.armL = p.armR = [-1.4, .1]; p.ry = PI / 2 - .3; return p; } if (t > T.drove) return cheerA(p, t, k); if (t < T.worry && t > PP[26]) { p.ry = .1; return huh(p); } return wave(p, t, k);
}
const MW = [[-15, 13], [-9.5, 16], [-4, 13.5], [1.5, 16.5], [7, 14], [12, 16.5]], MG = [-3, 15];
function wildMini(p, i, t, k) { if (t < PP[25]) return OFF; const [x, z] = MW[i], c = up(t, T.comb2 - .1, T.one); if (t < PP[26]) { if (i > 3) return OFF; p.x = [-19, -14.5, 1.5, 5.6][i]; p.z = [11, 16, 16.5, 11][i]; p.ry = -.05; return joyM(p, t, k); } if (t > T.one) return OFF; p.x = lerp(x, MG[0], c); p.z = lerp(z, MG[1], c); p.y = Math.abs(Math.sin(t * 7 + i)) * 1.3 + Math.sin(c * PI) * 4; p.scale = .62 * (1 - .5 * c); p.ry = c * 9; p.armL = p.armR = [-2.6, .4]; return p; }
const joyM = (p, t, k) => { p.y = (p.y || 0) + Math.abs(Math.sin(t * 7 + k)) * 1.2; p.armL = p.armR = [-2.6 + Math.sin(t * 9 + k) * .2, .5]; return p; };
// ---- inside the volcano
const LINE = [[-24, 14], [-16.5, 13], [-8.5, 13], [-1, 13], [6, 14], [11.5, 13], [16.5, 14.5], [20.5, 14]], INS = [[-32, 9], [-25.5, 5], [-13, 10], [-20, 12], [-8.5, 4], [-27, 14], [-22.5, 17], [-16, 16]], MINS = [[-34.5, 3], [-30, -2], [-11, -1], [-7, 9], [-29.5, 18.5], [-12, 16]], GP = [[14, 4], [20, 12], [28, 3], [34, 13]], HITG = [[8.5, 6], [14.5, 13], [22.5, 5]], VICT = { pa: 0, gpa: 1, kid1: 2 }, UNST = T.win + 2.1;
const stoneK = (n, t) => n in VICT ? up(t, T.st[VICT[n]] + .35, T.st[VICT[n]] + .85) * (1 - up(t, UNST + VICT[n] * .15, UNST + .5 + VICT[n] * .15)) : 0;
const FINV = { gpa: [-33, 11], gma: [-27, 9], pa: [-20, 10], ma: [-14, 9], kid1: [-23, 16], kid2: [-29, 17], bab1: [-17.5, 17], bab2: [-13, 17] };
function volc(p, n, t, k) {
  const S = a => { p.x = a[0]; p.z = a[1]; return p; }, r = n === 'ricky', fi = FAM.indexOf(n), mi = MIN.indexOf(n), gi = GUA.indexOf(n), sc = ACT[n].sc; if (sc) p.scale = sc;
  const legend = t < PP[8], old = inn(t, PP[11], PP[12]);
  if (NEWM.includes(n)) { const i = NEWM.indexOf(n), x0 = T.new + .25 + i * .3; if (t < x0 || t > WILD2) return OFF; S([[-13, 21], [-8.5, 22.5], [-3.5, 22]][i]); p.scale = .62 * eo(clamp(seg(t, x0, x0 + .3), 0, 1)); p.y = 4 * pulse(t, x0, .5); return joyM(p, t, k); }
  if (n === 'hk') {
    if (legend) { if (t < PP[6]) return OFF; S([0, 1]); p.y = 0; if (t < PP[7]) { S([0, -5]); p.y = 3; return crossed(p); } p.y = 0; S([0, 6]); if (inn(t, T.forms[0], T.back)) return OFF; if (t < T.forms[0] - .3) return champ(p); if (t < T.forms[0]) { p.armL = p.armR = [-2.8, .6]; return p; } if (t < T.never) return crossed(p); p.armL = p.armR = [-2.5, .8]; p.lean = .12; p.y = 1.5 * pulse(t, T.never, .4); return p; }
    if (old) { return OFF; }
    if (t < PP[14]) { S([-21, -2]); p.ry = .5; return t > T.trouble || t > PP[12] ? scared(p, t, k) : (p.nod = .2, p); } if (t < T.win + 1) { S([-21, -2]); p.ry = .6; if (t < T.wall) return scared(p, t, k); if (inn(t, T.nope, PP[19])) return scared(p, t, k); return t > T.wall + .4 && t < PP[17] ? clap(p, t, k) : crossed(p); }
    if (t < PP[23]) { S([-21, -2]); p.ry = .6; return joyM(p, t * .7, k); } S([-8, 13]); p.ry = .75; if (t < T.thank) return p; if (t < T.take) { p.armR = [-1.5, -.5]; p.armL = [-.4, .6]; p.lean = .15; return p; } if (t < T.new) { p.armR = [-1.6, .9]; p.armL = [-1.6, .3]; return p; } if (t < PP[24]) { p.ry = .3; p.armL = p.armR = [-2.7, .7]; return p; } p.ry = .25; return joy(p, n, t, k);
  }
  if (n === 'wk') { if (old) { S([26, 5]); p.scale = 1.6; p.ry = -.7; p.lean = -.1 + Math.abs(Math.sin(t * 9)) * .22; p.armL = [-1, -.7]; p.armR = [-1.4, .4]; p.nod = -.2; return p; } if (t < T.wking - .35 || t > PP[23]) return OFF; S([24, 6]); p.ry = -.85; const u = up(t, T.wking - .3, T.wking + .55); p.y = lerp(-20, 0, u) + 5 * pulse(t, T.wking + .2, .5); if (t < PP[18]) { p.armR = [-2.4, .3]; p.armL = [-2.2, .8]; return p; } if (t < T.nope - .2) { p.lean = -.05; if (inn(t, T.anime, T.nope - .3)) p.x += Math.sin(t * 40) * .12; p.armL = [-1.4, -.3]; p.armR = [-1.5, .1]; return p; } if (t < T.nope + 1.6) { p.nod = -.25; p.lean = -.12 + Math.abs(Math.sin(t * 10)) * .2; p.armL = [-.9, -.8]; p.armR = [-1.3, .4]; return p; } if (t < PP[20]) { p.armR = [-1.7, .1]; return p; } if (t < T.win) { p.armL = p.armR = [-1.9, .9]; p.look = 0; p.lean = -.12; return p; } const v = clamp(seg(t, T.win, T.win + 1.1), 0, 1); S([lerp(24, 27, v), lerp(6, 13, v)]); p.scale = lerp(2.3, .75, eo(v)); p.y = Math.sin(v * PI) * 13; if (v < 1) { p.ry = t * 14; p.armL = p.armR = [-2.6, .8]; return p; } p.ry = -.4; p.sit = 1; p.nod = .2; p.look = Math.sin(t * 5) * .5; return p; }
  if (gi >= 0) {
    if (legend || t < T.cavein) return OFF; if (old) { S([[14, 12], [18, 4], [33, 11], [22, 15]][gi]); p.ry = -.8; p.lean = -.05 + Math.abs(Math.sin(t * 10 + gi)) * .3; p.armL = [-1, -.8]; p.armR = [-1.7, -.3 + .5 * (gi % 2)]; p.y = Math.abs(Math.sin(t * 10 + gi)) * .5; return p; }
    const x = T.sp[gi] ?? 1e9; if (t > x) return OFF; S(GP[gi]); face(p, DX, DZ, .85); if (gi === 3 && t > T.sp[2]) { const u = seg(t, T.bunch, T.bunch + 1.4); if (u > 1 || u !== u) return OFF; if (u > 0) { S([lerp(34, 74, u), 13]); p.ry = PI / 2; return run(p, t, k); } return scared(p, t, k); }
    if (t < PP[12]) { p.armR = [-1.5, 0]; p.armL = [-.8, -.3]; p.x += Math.sin(t * 5 + gi) * .6; p.lean = .12; return p; } if (t < T.guard) { return t > T.strong ? huh(p) : p; } if (t < PP[13]) { p.y = 1.4 * pulse(t, T.guard + gi * .1, .4); p.armR = [-1.6, .1]; p.armL = [-2.6, .5]; p.lean = .1; return p; } p.armR = [-1.55, 0]; p.armL = [-1.2, -.4]; p.lean = .12; if (t > PP[16]) { const v = up(t, x - .5, x); p.look = -.3 * v; if (t > x - .4) p.armL = p.armR = [-2.2, .9]; } return p;
  }
  if (fi >= 0) {
    if (t < PP[5]) { S(LINE[fi]); p.ry = Math.sin(t + fi) * .3; return walkA(p, t * .6, k, .4); } if (legend) { S(LINE[fi]); const x0 = [T.gran, T.gran, T.par, T.par, T.kids, T.kids, T.baby, T.baby][fi]; if (t > PP[7]) { p.x += (LINE[fi][0] < 0 ? -9 : 9); p.z = 8; p.ry = LINE[fi][0] < 0 ? .6 : -.6; return p; } if (t > PP[6]) { p.armL = p.armR = [-2.4, .7]; p.lean = .15; p.ry = Math.sin(t * 3 + fi) * .2; p.y = Math.abs(Math.sin(t * 5 + fi)) * .6; return p; } p.y = 1.8 * pulse(t, x0, .45); return t > x0 ? joy(p, n, t, k) : p; }
    if (old) { S([[-26, 9], [-20.5, 5], [-15, 8], [-9.5, 6], [-19, 14], [-24, 16], [-13.5, 15], [-8.5, 13]][fi]); p.scale = sc * .72; p.ry = .75; p.nod = .4; p.armL = p.armR = [-.2, .05]; p.look = Math.sin(t * 2 + fi) * .2; return p; }
    if (t > T.win + 1.2 && stoneK(n, t) < .3) { if (t > PP[23]) { S(FINV[n]); p.ry = .45; return t > PP[24] ? joy(p, n, t, k) : clap(p, t, k); } S(INS[fi]); return joy(p, n, t, k); }
    S(INS[fi]); p.ry = .6; if (n in VICT && t > T.st[VICT[n]] + .4) { const fr = T.st[VICT[n]] + .4; p.t = fr; p.armL = p.armR = [-2.5, .5]; p.look = 0; p.still = 1; p.lean = -.1; return p; }
    if (t < PP[12]) return scared(p, t, k); if (t < PP[13]) { if (t < T.guard) { p.armR = [-2.4, .6]; p.armL = [-2.4, .6]; p.y = 1.2 * pulse(t, T.strong, .4); return p; } return scared(p, t, k); } if (t < T.wall + .3) return scared(p, t, k); if (t < PP[15]) return joy(p, n, t, k); if (t < PP[16]) return huh(p); if (t < PP[17]) return clap(p, t, k); return inn(t, T.anime, T.nope) ? raiseP(p, t, k) : scared(p, t, k);
  }
  if (mi >= 0) {
    if (legend) { if (t < PP[5]) { S([-26 + mi * 10, 20 + (mi % 2) * 3]); return joyM(p, t, k); } return OFF; } if (old) return OFF; if (t < PP[23]) { S(MINS[mi]); p.ry = .6; if (t < T.wall + .4) return scared(p, t, k); return t < PP[17] || t > T.win + 1 ? joyM(p, t, k) : scared(p, t, k); }
    const to = [[0, 21], [5, 22.5], [10, 21], [15, 21.5], [19, 16], [15.5, 11]][mi], u = seg(t, T.take + mi * .08, T.take + .9 + mi * .08); if (u <= 0) { S(MINS[mi]); return joyM(p, t, k); } const v = clamp(u, 0, 1); S([lerp(MINS[mi][0], to[0], v), lerp(MINS[mi][1], to[1], v)]); p.ry = v < 1 ? .9 : -.1; p.y = Math.abs(Math.sin(v * PI * 3)) * 3; return v < 1 ? p : joyM(p, t, k);
  }
  // Ricky and John
  if (legend || old || !r && n !== 'john') return OFF;
  if (t < PP[14]) { const u = seg(t, T.cavein, T.cavein + 1.5), X = r ? -4 : 3.5; if (u < 1) { S([X + 2, lerp(46, 21, u)]); p.ry = PI; return run(p, t, k); } S([X, 21]); if (t < T.trouble) { p.ry = PI + .3; return huh(p); } if (t < PP[12]) { p.ry = r ? .8 : -.8; p.armR = [-1.65, .4]; return p; } if (t < T.guard) { p.ry = PI - .6; return p; } p.ry = r ? 2.2 : 2.4; return t > T.st[0] ? scared(p, t, k) : huh(p); }
  if (!r) { if (t < PP[17]) { S([4, 21.5]); if (t < T.sci) { p.ry = -.4; return p; } if (t < T.wall) { p.ry = -.9; return work(p, t, k); } if (t < T.wall + 1.2) { p.ry = -.6; p.armR = [-1.5, -.5]; p.armL = [-2.7, .4]; return p; } if (t < PP[15]) { p.ry = -.2; return champ(p); } if (t < PP[16]) { p.ry = -.2; if (t > T.ten) { p.armL = p.armR = [-2.7, .7]; return p; } p.armR = [-2.4, -.2]; p.armL = [-.5, .8]; return p; } p.ry = .6; return cheerA(p, t, k); } if (t < PP[23]) { S([-16, 24]); p.ry = 1; if (t > T.win) return cheerA(p, t, k); return inn(t, T.wking, PP[18]) || inn(t, T.nope, PP[19]) ? scared(p, t, k) : raiseP(p, t, k); } S([11, 14]); p.ry = -.5; return t > PP[24] ? cheerA(p, t, k) : clap(p, t, k); }
  if (t < PP[16]) { S([-4, 22.5]); if (t < PP[15]) { p.ry = .5; return t > T.wall ? (p.ry = -.3, cheerA(p, t, k)) : huh(p); } p.ry = .5; return t > T.ten ? huh(p) : p; }
  if (t < PP[17]) { if (t < T.went) { S([-4, 22.5]); p.ry = 1; return p; } const u = clamp(seg(t, T.went, T.went + .8), 0, 1); if (t < T.sp[0] - .5) { S([lerp(-4, 2, u), lerp(22.5, 14, u)]); p.ry = 1; if (u < 1) return run(p, t, k); p.armR = [-1.5, .2]; p.armL = [-.6, .9]; return p; } if (t > T.sp[2] + .45) { S([21, 13]); p.ry = -.1; return champ(p); } const i = t < T.sp[0] + .2 ? 0 : t < T.sp[1] + .15 ? 1 : 2, A = i ? HITG[i - 1] : [2, 14], B = HITG[i], v = clamp(seg(t, T.sp[i] - .45, T.sp[i] - .05), 0, 1); S([lerp(A[0], B[0], v), lerp(A[1], B[1], v)]); p.ry = faceTo(...B, ...GP[i]); p.y = Math.sin(v * PI) * 5; return swingArm(p, t, T.sp[i]); }
  const RF = [1, 15];
  if (t < PP[19]) { S(RF); face(p, 24, 6); if (t < T.wking) { p.x = lerp(14, 1, up(t, PP[17], T.wking)); p.ry = PI / 2; return p; } if (t < PP[18]) return huh(p); if (t < T.anime) { p.armL = [-.9, .4]; p.armR = [-.9, .4]; p.lean = .12; return p; } if (t < T.more) { p.armL = p.armR = [-1.5, -.3]; p.lean = .15; return p; } if (t < T.nope) { p.armL = p.armR = [-2.4 + Math.sin(t * 20) * .6, .4]; p.y = Math.abs(Math.sin(t * 9)) * .8; return p; } const u = clamp(seg(t, T.nope + 1.35, T.nope + 2.1), 0, 1); S([lerp(1, -4, u), lerp(15, 19, u)]); p.y = Math.sin(u * PI) * 5; if (t < T.nope + 1.35) return huh(p); if (u < 1) { p.armL = p.armR = [-2.6, .8]; p.lean = -1 * Math.sin(u * PI); return p; } p.sit = 1; p.look = Math.sin(t * 5) * .4; return p; }
  if (t < T.swing) { S([-4, 19]); face(p, 24, 6, .5); const v = up(t, T.grab, T.grab + .4); p.armR = [lerp(-.6, -2.95, v), .08]; p.armL = [-.5, .95]; p.y = 1.5 * pulse(t, T.grab + .1, .5); return p; }
  if (t < PP[20] + 9) { const u = eo(clamp(seg(t, T.swing, T.swing + 1.1), 0, 1)); S([lerp(-4, 4, u), lerp(19, 15, u)]); p.y = 9 * u + Math.sin(t * 1.5) * .3; p.ry = 1.1; p.armR = [-3.05, .05]; p.armL = [-1.2, .9]; p.legs = [.6, -.5]; p.lean = -.12; return p; }
  if (t < PP[23]) { const u = clamp(seg(t, T.win - .5, T.win), 0, 1); if (t < T.win + .6) { S([lerp(4, 14, u), lerp(15, 11, u)]); p.y = lerp(9, 0, u * u) + (t < T.win - .5 ? Math.sin(t * 1.5) * .3 : 0); p.ry = 1.1; swingArm(p, t, T.win); if (t < T.win - .5) { p.armR = [-3.05, .05]; p.legs = [.6, -.5]; } return p; } S([14, 12]); p.ry = -.05; return champ(p); }
  S([4, 14.5]); p.ry = -.65; if (t < T.thank) return p; if (t < T.take) return champ(p); if (t < PP[24]) return t > T.take + .8 ? cheerA(p, t, k) : huh(p); p.ry = -.1; return t > T.fr ? cheerA(p, t, k) : clap(p, t, k);
}
// ---- where the season one sword came from
const CR = [[-3, 14], [5, 11], [11, 15]];
function cavePose(p, n, t, k) { const ci = CRI.indexOf(n), S = a => { p.x = a[0]; p.z = a[1]; return p; }; if (ci >= 0) { p.scale = .85; if (t < T.expl - .1 || t > PP[21]) return OFF; const x = T.fight[ci], u = seg(t, x, x + .8); if (u > 1) return OFF; S(CR[ci]); p.ry = -.7; if (u > 0) { p.x += 26 * u; p.z -= 6 * u; p.y = Math.sin(u * PI) * 12; p.ry = t * 16; p.armL = p.armR = [-2.6, .8]; return p; } p.y = Math.abs(Math.sin(t * 7 + ci)) * 1.3; p.armL = p.armR = [-2.3, .5]; return p; }
  if (n !== 'ricky' || t > PP[21]) return OFF; if (t < T.expl) { const u = seg(t, T.scin, T.expl); S([lerp(-32, -15, u), 14]); p.ry = PI / 2 - .3; p.look = Math.sin(t * 4) * .6; walkA(p, t * .8, k, .6); p.armR = [-1.7, .2]; return p; } if (t < T.pull - .6) { const Q = [[-15, 14], [-7, 14.5], [1, 11.5], [7, 15]], i = T.fight.findIndex(x => t < x + .1), j = i < 0 ? 3 : i, x = T.fight[Math.min(j, 2)], v = j > 2 ? 1 : clamp(seg(t, x - .3, x), 0, 1), A = Q[Math.min(j, 2)], B = Q[Math.min(j + 1, 3)]; S([lerp(A[0], B[0], v), lerp(A[1], B[1], v)]); p.ry = PI / 2; p.armR = [-1.6 * v, 0]; p.armL = [-1.6 * (1 - v), 0]; p.y = Math.sin(v * PI) * 2; return p; } S([-3, .4]); p.y = 1.9; p.ry = .5; if (t < T.pull) { p.armR = [-1.2, .1]; p.armL = [-1.2, -.6]; p.lean = .15; p.x += Math.sin(t * 40) * .08; return p; } p.armR = [-2.95, .06]; p.armL = [-.5, .95]; p.ry = .1; p.y = 1.9 + 1.6 * pulse(t, T.pull, .5); return p; }
function townPose(p, n, t, k) { if (n !== 'ricky') return OFF; p.x = -3.4; p.z = 1; p.ry = .5; const g = T.plant; if (t < g - .7) { p.armR = [-2.9, .1]; p.armL = [-.5, .9]; return p; } if (t < g) { const u = seg(t, g - .7, g); p.armR = p.armL = [lerp(-2.9, -1, u * u), -.2]; p.y = Math.sin(u * PI) * 5; return p; } if (t < g + .7) { p.armR = p.armL = [-1, -.2]; p.lean = .15; return p; } p.ry = .1; return champ(p); }
// ---- John's city: the pool, the market and the lie detector
const HOT = [-6.5, 20], CREW = ['alyssa', 'josh', 'steve', 'buff', 'wicky'], CM = { alyssa: [MX - 17, 16], josh: [MX - 9, 19], steve: [MX + 16, 16], buff: [MX + 23, 13], wicky: [MX + 9, 20], jack: [MX + 30, 17] }, CD = { alyssa: [-18, 17], josh: [-24, 12], steve: [20.5, 13.5], buff: [25.5, 16], wicky: [-31, 16], john: [19, 20] }, MR = [[PX - 17, PZ - 9.6], [PX - 10, PZ - 9.6], [PX - 3, PZ - 9.6], [PX + 5, PZ - 9.6], [PX + 12, PZ - 9.6], [PX + 18, PZ - 9.6]], MD = [[-14, 11], [-9, 12.5], [9.5, 12.5], [14.5, 11], [-35, 11], [34, 13]];
function cityPose(p, n, t, k) {
  const S = a => { p.x = a[0]; p.z = a[1]; return p; }, r = n === 'ricky', mi = MIN.indexOf(n), sc = ACT[n].sc; if (sc) p.scale = sc;
  if (n === 'kanga') { if (t > PP[28]) return OFF; S([20, 9]); p.ry = -.5; if (inn(t, T.kang - .1, PP[28])) { p.y = 1.5 * pulse(t, T.kang, .4); p.nod = .25; return wave(p, t, k); } p.armR = [-1 + Math.sin(t * 6) * .35, -.2]; p.armL = [-1.1 + Math.sin(t * 6) * .3, -.5]; return p; }
  if (r || n === 'john') {
    if (t < PP[28]) { const x = CTX(t), q = SEATS[n]; S([x + q[0], -7 + q[2]]); p.y = q[1] - 1.8; p.ry = r ? .6 : .9; if (t > T.city + 1 && r) return wave(p, t, k); if (!r) p.armL = p.armR = [-1.4, .1]; return p; }
    if (t < PP[29]) { const s = r ? -5 : 4, u = clamp(seg(t, T.pool + (r ? 0 : .2), T.pool + (r ? .9 : 1.1)), 0, 1); S([PX + s, lerp(PZ + 17, PZ + 1.5, u)]); p.y = lerp(0, .9, u) + Math.sin(u * PI) * 12; if (u < 1) { p.ry = PI; if (u > 0) p.armL = p.armR = [-2.8, .6]; return p; } p.y = .9 + Math.sin(t * 2.4 + k) * .25; p.ry = r ? .25 : -.25; if (t > T.warm) { p.armL = p.armR = [-2.3, 1.1]; return p; } return r ? cheerA(p, t, k) : wave(p, t, k); }
    if (t < PP[30]) { S(r ? [MX - 4, 17] : [MX + 3.5, 18]); if (t < T.food) { p.ry = PI + (r ? -.2 : .2); return p; } p.ry = r ? .15 : -.2; return t > T.gone ? scared(p, t, k) : huh(p); }
    if (!r) { S(CD.john); face(p, ...HOT, .6); return watch(p, n, t, k); } S([12.5, 20]); face(p, ...HOT, .65); if (t < T.det - .1) { face(p, 0, 30, .6); return huh(p); } if (t > T.see - .1) { S([5, 25]); p.ry = 0; return wave(p, t, k); } if (inn(t, PP[31], T.s10 + 1) || inn(t, T.q, T.q + 1.4)) { p.armR = [-1.65, -.35]; p.lean = .1; return p; } return t > T.true ? huh(p) : p;
  }
  if (mi >= 0) { if (t < PP[28] || inn(t, PP[29], PP[30])) return OFF; if (t < PP[29]) { S(MR[mi]); p.y = 3.4; p.ry = 0; if (t > T.fam) { p.y += Math.abs(Math.sin(t * 6 + mi)) * .7; p.armL = p.armR = [-1.5, .1 + .2 * Math.sin(t * 9 + mi)]; return p; } return joyM(p, t, k); } S(MD[mi]); if (t > T.see) return joyM(p, t, k); p.ry = MD[mi][0] < 0 ? .3 : -.3; return p; }
  if (n === 'jack') { if (t < PP[29]) return OFF; if (t < PP[30]) { S(CM.jack); p.ry = -.6; return huh(p); } S(HOT); p.ry = .18; if (t < T.det) { return huh(p); } if (t < T.being) { if (t < T.jack + 1.3 && t > PP[31]) return wave(p, t, k); p.look = Math.sin(t * 4) * .3; return p; } if (t < PP[32]) { const u = (t - T.being) * 2.2, i = Math.floor(u) % 4; p.y = 1.2 * Math.abs(Math.sin((u % 1) * PI)); if (i === 0) return champ(p); if (i === 1) { p.armL = p.armR = [-1.2, 1.2]; p.ry = -.4; return p; } if (i === 2) { p.armL = [-2.85, .2]; p.armR = [-.5, .95]; p.ry = .5; return p; } p.armL = p.armR = [-2.6, .7]; return p; } if (t < T.no) { p.look = Math.sin(t * 5) * .3; return p; } if (t < T.no + .8) { p.look = Math.sin(t * 16) * .55; p.armL = p.armR = [-1.3, .8]; return p; } p.look = Math.sin(t * 3) * .4; if (t > T.true) { p.armL = p.armR = [-.5 + Math.sin(t * 18) * .05, .3]; } return t > T.see ? huh(p) : p; }
  if (CREW.includes(n)) { if (t < PP[29]) { if (t > PP[28]) return OFF; S({ alyssa: [-14, 12], josh: [-22, 14], steve: [30, 14], buff: [37, 11], wicky: [-31, 11] }[n]); face(p, CTX(t), -4, .3); return t > T.city + .5 ? joy(p, n, t, k) : p; } if (t < PP[30]) { S(CM[n]); face(p, MX, 8, .5); return t > T.gone - .2 ? scared(p, t, k) : huh(p); } S(CD[n]); face(p, 0, 20, .7); return watch(p, n, t, k); }
  return OFF;
}
const watch = (p, n, t, k) => { if (t < PP[31]) return t > T.det ? raiseP(p, t, k) : huh(p); if (inn(t, T.being, PP[32])) return n === 'josh' || n === 'buff' ? crossed(p) : p; if (t > T.see) return joy(p, n, t, k); if (t > T.true) { p.look = Math.sin(t * 7 + k) * .5; return huh(p); } return p; };
function actorPose(n, t) {
  const A = ACT[n], k = A.k, W_ = pl(t); const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25;
  if (W_ === 'volc') return volc(p, n, t, k); if (W_ === 'city') return cityPose(p, n, t, k); if (W_ === 'cave') return cavePose(p, n, t, k); if (W_ === 'town') return townPose(p, n, t, k);
  if (n === 'ricky' || n === 'john') return wildDuo(p, n, t, k); const mi = MIN.indexOf(n); if (mi >= 0) { p.scale = .62; return wildMini(p, mi, t, k); } return OFF;
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return f.arms ? (f.arms[i].hand).localToWorld(V(0, dy, 0)) : f.root.position.clone().add(V(0, 5, 0)); };

// ============ state ============
const LOOK = { wild: ['#ffe8c8', 2.8, 2.5, .55, .5], volc: ['#ffb888', 2.2, 2.1, .42, .55], cold: ['#a8c8ff', 1.9, 2.0, .42, .45], cave: ['#a8b8ff', 1.7, 1.7, .4, .3], town: ['#fff4e0', 2.8, 2.6, .55, .55], city: ['#fff4e0', 2.8, 2.6, .55, .55] };
const verdict = t => t < T.q || t > T.see + .2 ? (t > T.det ? 1 : 0) : t < T.true ? 1 : Math.floor((t - T.true) * 3) % 2 ? 3 : 2;
const JETS = [[0, 'pa', T.st[0] - .15, T.st[0] + .75], [1, 'gpa', T.st[1] - .15, T.st[1] + .75], [2, 'kid1', T.st[2] - .15, T.st[2] + .75]], domeK = t => eo(clamp(seg(t, T.wall, T.wall + .7), 0, 1)) * (1 - up(t, T.win + .9, T.win + 1.5));
const wallHit = t => { let k = 0; if (inn(t, T.wall + .9, T.sp[2])) k = Math.max(0, Math.sin(t * 5)) * .6; return k; };
function state(t0) {
  const t = q(t0), st = shotAt(t0), P_ = pl(t0), B_ = P_ === 'wild', V_ = P_ === 'volc', K_ = P_ === 'cave', O_ = P_ === 'town', C_ = P_ === 'city', cold = V_ && inn(t0, T.wking, T.win + .8), [kc, ki, so, env, hl] = LOOK[cold ? 'cold' : P_], R0 = ACT.ricky.f.root.position;
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = so; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl); day.visible = B_ || C_ || O_; dusk.visible = V_ || K_; for (const k in WORLD) WORLD[k].visible = k === P_; DESK.forEach(o => o.visible = false);
  if (B_) { const lg = inn(t0, T.volcano, T.inside), hot = t0 > PP[25] ? .8 : inn(t0, T.cool, T.inside) ? 1 - up(t0, T.cool, T.cool + 1.3) : lg ? 1 : t0 > PP[8] ? .5 + .3 * Math.sin(t0 * 6) : .5; volcano.set(t0, hot, up(t0, T.found - .15, T.found + .5)); truck.root ? 0 : 0; const x = TRX(t0); truck.position.x = x; const u = seg(t0, T.jump + .8, T.jump + 1.3); truck.set(t0, x - 16, -1 * pulse(t0, T.jump + .8, .4) + (t0 > T.drove ? .5 * Math.sin(t0 * 11) + 1.5 * pulse(t0, T.drove, .6) : 0)); void u; truck.visible = t0 > PP[25]; }
  if (V_) { kingdom.set(t0); dome.set(t0, domeK(t0), wallHit(t0)); wbox.visible = inn(t0, T.sci, PP[23]); wbox.scale.setScalar(1.1 * eo(clamp(seg(t0, T.sci, T.sci + .3), 0, 1)) + .001); pud.forEach((p, i) => { const v = up(t0, T.sp[i], T.sp[i] + .4) * (1 - up(t0, T.win + 1, T.win + 3)); p.visible = v > .01; p.scale.setScalar(Math.max(.01, v) * 1.1); }); kingdom.throne.visible = true; }
  if (K_) stuckC.visible = t0 < T.pull || t0 > PP[21]; stuckC.position.y = 9.2; if (O_) { stuckT.visible = t0 > T.plant; stuckT.position.y = 9; }
  if (C_) { market.visible = t0 > PP[28]; poolG.set(t0); const x = CTX(t0); truckC.position.x = x; truckC.set(t0, x, t0 < CITY + 2.4 ? .4 * Math.sin(t0 * 11) : 0); const dk = eo(clamp(seg(t0, T.det - .4, T.det), 0, 1)); detS.visible = t0 > T.det - .4; detS.scale.setScalar(Math.max(.01, dk)); det.set(t0, verdict(t0)); }
  // what they hold
  first.visible = V_ && inn(t0, T.grab, PP[23]) || K_ && inn(t0, T.pull, PP[21]) || O_ && t0 < T.plant; const huge = V_ ? up(t0, T.swing, T.swing + .9) * (1 - up(t0, T.win + .5, T.win + .9)) : 0; first.scale.setScalar(1.7 + 1.5 * huge); first.rotation.x = V_ && inn(t0, T.win - .45, T.win + .5) ? PI / 2 + .3 : O_ && t0 > T.plant - .5 ? PI / 2 + .6 : PI + .15; sci.visible = V_ && (inn(t0, T.went, PP[17]) || inn(t0, PP[17], T.anime - .3)); sci.rotation.x = inn(t0, PP[17] - 5, T.sp[2] + .45) && t0 < T.sp[2] + .45 ? PI / 2 + .3 : inn(t0, T.sp[2] + .4, PP[17]) ? PI + .15 : PI / 2 + .05; pack.visible = !(V_ && t0 > T.went) && !O_; crownC.visible = !(O_ || K_);
  // the cast
  Object.entries(ACT).forEach(([n, a]) => { const r = actorPose(n, t); a.f.pose({ ...W3(r), t: t0, blink: !r.still && (r.blink || blink(t, a.k)) }); if (a.f.tick) a.f.tick(t0); if (n in VICT && V_) a.f.stone(stoneK(n, t0)); else if (a.f.stone && !GUA.includes(n) && n !== 'wk' && n !== 'hk') a.f.stone(V_ && inn(t0, PP[11], PP[12]) ? .35 : 0); }); { const kf = ACT.kanga.f; kf.tail.rotation.y = Math.sin(t0 * 5) * .3; broom.visible = !inn(t0, T.kang - .1, PP[28]); ACT.josh.f.coat.visible = ACT.josh.f.gog.visible = true; }
  // the Heat King turns into whatever he likes
  forms.forEach((f, i) => { const g = f.root || f, a = T.forms[i], b = T.forms[i + 1] ?? T.back, on = V_ && inn(t0, a, b); g.visible = on; if (!on) return; const k = eo(clamp((t0 - a) / .2, 0, 1)), v = N(0, 7, i ? .3 : 0); if (f.pose) f.pose({ x: v.x, y: v.y, z: v.z, t: t0, scale: 1.9 * k, armL: [-2.2, .6], armR: [-2.2, .6], flap: Math.sin(t0 * 14) }); else { g.position.copy(v); g.scale.setScalar(k * (i === 1 ? .85 : 1.15)); g.rotation.set(0, Math.sin(t0 * 5) * .3, Math.sin(t0 * 9) * .08); g.position.y += Math.abs(Math.sin(t0 * 9)) * .8; } });
  // magma, water and beams
  { let v = null; if (B_ && t0 > T.one) { const x = TRX(t0), j = clamp(seg(t0, T.drove - .85, T.drove - .15), 0, 1); v = N(lerp(MG[0], x + SEATS.magma[0], j), lerp(MG[1], SEATS.magma[2], j), lerp(0, SEATS.magma[1] - .6, j) + Math.sin(j * PI) * 10); } if (C_ && t0 < PP[28]) v = N(CTX(t0) + SEATS.magma[0], -7 + SEATS.magma[2], SEATS.magma[1] - .6); magma.visible = !!v; if (v) { magma.position.copy(v); magma.set(t0); magma.scale.setScalar(1.15 * (B_ ? eo(clamp(seg(t0, T.one, T.one + .3), 0, 1)) : 1)); magma.rotation.y = .3; } }
  { const chest = n => ACT[n].f.root.position.clone().add(V(0, 4.4 * (ACT[n].sc || 1), 0)), tip = n => handOf(n, 1, -1).add(V(-1.6, .4, .2)); JET.forEach(b => b.update(V(0, 0, 0), V(0, 0, 1), 0)); let j = 0; const go = (a, b, k) => { if (j < 4) JET[j++].update(a, b, k, t0); };
    if (V_ && inn(t0, PP[10], PP[11])) GUA.forEach((n, i) => { const u = (t0 * 1.1 + i * .27) % 1; if (u < .45) go(tip(n), N(-3 - i * 3, 6 + i * 2, 1.5 + 2 * (i % 2)), Math.sin(u / .45 * PI)); }); if (V_ && t0 < T.wall + .9) JETS.forEach(([g, n, a, b]) => { if (inn(t0, a, b)) go(tip(GUA[g]), chest(n), Math.min(1, (t0 - a) / .12, (b - t0) / .12)); }); if (V_ && inn(t0, T.comb, PP[14]) ) GUA.forEach((n, i) => { const u = (t0 * .9 + i * .27) % 1; if (u < .4) go(tip(n), N(-5 - i * 2, 6 + i, 1.5), Math.sin(u / .4 * PI) * .8); });
    if (V_ && inn(t0, T.wall + .8, T.sp[2])) GUA.forEach((n, i) => { if (i < 3 && t0 > T.sp[i] - .5) return; if (i === 3 && t0 > T.sp[0]) return; const u = (t0 * .8 + i * .31) % 1; if (u < .5) { const a = tip(n), c = N(DX, DZ, 5), d = a.clone().sub(c).normalize(); go(a, c.add(d.multiplyScalar(18.6)), Math.sin(u / .5 * PI)); } });
    { const a = T.nope + 1.0, on = V_ && inn(t0, a, a + .75); jetK.update(on ? tip('wk') : V(0, 0, 0), on ? N(1 - 3 * seg(t0, a, a + .75), 16, 4.6) : V(0, 0, 1), on ? Math.min(1, (t0 - a) / .12, (a + .75 - t0) / .12) : 0, t0); }
    { const on = V_ && inn(t0, T.anime, T.more - .05); beamA.update(on ? handOf('ricky', 1, -.6).lerp(handOf('ricky', 0, -.6), .5).add(V(1.6, 0, -.6)) : V(0, 0, 0), on ? chest('wk') : V(0, 0, 1), on ? Math.min(1, (t0 - T.anime) / .12, (T.more - .05 - t0) / .15) : 0, t0); }
    COM.forEach((c, i) => { const a = T.more + i * .28, u = seg(t0, a, a + .7); if (!V_ || !(u > 0 && u < 1)) { c.visible = false; return; } const A = N(1, 15, 7), B = chest('wk'); c.draw(curve([A, N(8 + i * 2, 10 + (i % 2 ? 9 : -5), 14 + i * 2), N(18, 4 + (i % 2 ? 9 : -3), 17), B]), u, .4, .9, t0); }); }
  { let v = null; if (V_ && inn(t0, T.nope + 2.1, PP[19])) v = R0; if (V_ && inn(t0, T.win + 1.1, PP[23])) v = ACT.wk.f.root.position; stars.visible = !!v; if (v) { stars.position.copy(v).add(V(0, 7.4, 0)); stars.rotation.y = t0 * 5; stars.scale.setScalar(1.1); } }
  { const x = T.win; if (V_ && inn(t0, x - .12, x + .5)) { const u = seg(t0, x - .12, x + .5); slash.visible = true; slash.position.copy(N(21, 11, 9)); slash.rotation.set(0, -.3, lerp(1.4, -1.4, eo(u))); slash.scale.setScalar(1.8); slash.fade(Math.min(1, (1 - u) * 1.6)); } else { const i = T.sp.findIndex(x => inn(t0, x - .1, x + .3)); if (V_ && i >= 0) { const u = seg(t0, T.sp[i] - .1, T.sp[i] + .3); slash.visible = true; slash.position.copy(N(...GP[i], 5)); slash.rotation.set(0, 0, lerp(1.2, -1.2, u)); slash.scale.setScalar(.7); slash.fade(1 - u); } else slash.visible = false; } }
  { const on = V_ || K_ && t0 > T.pull; motes.visible = on; for (let i = 0; i < MN; i++) { if (!on) break; const h1 = hash(i * 3 + 1), h2 = hash(i * 7 + 5), u = (t0 * (.1 + h1 * .12) + h2) % 1; if (K_) { const a = h2 * PI * 2 + t0 * 2, v = (t0 * .7 + h1) % 1; setI(motes, i, N(-3 + Math.sin(a) * 5, Math.cos(a) * 4, v * 15), (1 - v) * .7); } else setI(motes, i, N(-60 + h1 * 120 + Math.sin(t0 + i) * 2, -30 + h2 * 50, u * 30), cold && i % 3 ? 0 : Math.sin(u * PI) * .6); } motes.instanceMatrix.needsUpdate = true; }
  { let src = null, k = 1; if (V_ && inn(t0, T.wking - .3, T.win)) { src = [24, 6]; k = 1; } drops.visible = V_ && inn(t0, PP[10], T.win + 1.4); if (drops.visible) for (let i = 0; i < DN; i++) { const h1 = hash(i * 3 + 2), h2 = hash(i * 7 + 9), u = (t0 * (.5 + h1 * .4) + h2) % 1; if (t0 > T.win) { const v = seg(t0, T.win, T.win + 1.3), a = h1 * PI * 2; setI(drops, i, N(24 + Math.cos(a) * 26 * v * h2, 6 + Math.sin(a) * 16 * v * h2, 8 + (h1 * 26) * v - 34 * v * v), 1.6 * (1 - v)); } else if (src) { const a = i * 2.4 + t0 * 4; setI(drops, i, N(src[0] + Math.cos(a) * (9 + h1 * 3), src[1] + Math.sin(a) * (7 + h1 * 2), u * 22), 1.5 * Math.sin(u * PI) * k); } else { const n = GUA[i % 4], gp = ACT[n].f.root.position; setI(drops, i, V(gp.x - 2 - h1 * 3, gp.y + 6 - u * 6, gp.z + (h2 - .5) * 4), i < 60 && gp.y > -100 ? .7 * (1 - u) : 0); } } drops.instanceMatrix.needsUpdate = true; }
  auraR.set(t0, V_ && inn(t0, T.grab + .3, T.win + .4) ? .5 : V_ && inn(t0, T.anime, T.more) ? .5 : K_ && t0 > T.pull ? .45 : 0); auraR.position.copy(R0).add(V(0, 4.5, 0));
  { const CT = [T.pull + .1, T.fr]; blasts.forEach((b, i) => b.update(t0, CT[i], i && V_ ? 1e4 : 0, Nc(0, 4, 14), V(0, 1.05, 0))); }
  { let c = '#fff0d8', v = 120, p = Nc(0, 18, 34); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (V_) { c = '#ffa050'; v = 150; p = Nc(-6, 17, 32); if (cold) { c = '#8ac0ff'; v = 210; } F(T.wall, T.wall + .4, '#b0ffe0', 600, Nc(-14, 18, 28)); F(T.anime, T.more, '#ffd06a', 420, Nc(12, 14, 26)); F(T.grab + .2, PP[20] + 3, '#8af0ff', 120, Nc(-2, 18, 38)); F(T.win - .05, T.win + .35, '#ffffff', 900, Nc(18, 20, 28)); } else if (K_) { c = '#9ab8ff'; v = 170; p = Nc(-4, 18, 30); T.fight.forEach(x => F(x, x + .14, '#ffffff', 420, Nc(2, 14, 26))); F(T.pull, PP[21], '#8af0ff', 110, Nc(4, 16, 26)); } else if (C_) { F(T.true, T.see + .2, verdict(t0) === 3 ? '#ff8a7a' : '#a8ffb0', 170, Nc(2, 16, 34)); } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.volcano, N(0, -46, 50), 30, '#ffb04a', 4); pf(T.found, N(0, -34, 5), 34, '#5ab050', 2.4); pf(T.found + .1, N(4, -34, 8), 20, '#ffffff', 2); [...T.forms, T.back].forEach(x => { pf(x - .1, N(0, 6, 3), 9, '#ffb04a', 1.3); });
  JETS.forEach(([g, n, a], i) => { const [x, z] = INS[FAM.indexOf(n)]; pf(a + .35, N(x, z, 5), 12, '#ffffff', 1.5); pf(a + .6, N(x, z, 2), 12, '#aab0b8', 1.4); pf(UNST + i * .15 + .2, N(x, z, 5), 24, '#ffb04a', 2.2); }); pf(T.sci, N(1.5, 21, 3), 18, '#8affd0', 1.6); pf(T.wall + .1, N(DX, DZ + 14, 4), 30, '#8affd0', 2.6);
  T.sp.forEach((x, i) => { pf(x, N(GP[i][0] + 1, GP[i][1], 5), 20, '#4ab0ff', 1.8); pf(x + .05, N(GP[i][0] + 1, GP[i][1] + 1, 2), 14, '#d8f6ff', 1.6); }); pf(T.bunch + .1, N(34, 13, 1), 14, '#d8f6ff', 1.6); pf(T.wking - .1, N(24, 8, 1), 40, '#6ac8ff', 3.4); pf(T.wking + .4, N(24, 13, .5), 16, '#ffffff', 2.4); [.1, .5, .9].forEach(d => pf(T.anime + d, N(21, 9, 11), 16, '#ffd23a', 2.2)); [0, 1, 2, 3].forEach(i => pf(T.more + i * .28 + .7, N(21, 10, 10), 18, RC8[i * 2 % 7], 2)); pf(T.nope + 1.2, N(1, 17, 5), 30, '#6ac8ff', 2.4); pf(T.nope + 2.1, N(-4, 19, .5), 16, '#efe6d2', 1.6);
  pf(T.win, N(21, 10, 10), 50, '#7ff0ff', 3.4); pf(T.win + .06, N(20, 11, 9), 30, '#ffffff', 3); pf(T.win + 1.1, N(27, 13, .5), 22, '#d8f6ff', 2); MIN.forEach((n, i) => pf(T.take + i * .08, N(...MINS[i], 1), 8, '#ffb04a', 1.2)); [0, 1, 2].forEach(i => pf(T.new + .25 + i * .3, N(-13 + i * 4.7, 22, 2), 22, '#ffb04a', 1.9)); T.fight.forEach((x, i) => pf(x, N(...CR[i], 6), 26, RC8[i * 2], 2)); pf(T.pull, N(0, -2, 5), 34, '#7ff0ff', 2.4); pf(T.plant, N(0, 0, 2), 30, '#e8d8b0', 2.4);
  pf(T.one, N(...MG, 4), 40, '#ff9a2a', 2.6); pf(T.one + .05, N(...MG, 4), 20, '#ffffff', 2); for (let i = 0; i < 7; i++) pf(T.drove + i * .16, N(TRX(T.drove + i * .16) - 13, 4 + (i % 2) * 5, 1), 14, '#d8c8a0', 2.6); [0, .4, .8, 1.2, 1.6].forEach(d => pf(CITY + d, N(CTX(CITY + d) - 12, -2, 1), 10, '#d8d8e0', 2)); [.9, 1.1].forEach((d, i) => { pf(T.pool + d, N(PX + (i ? 4 : -5), PZ + 2, 4), 34, '#8ae0ff', 2.6); pf(T.pool + d + .05, N(PX + (i ? 4 : -5), PZ + 2, 6), 18, '#ffffff', 2.2); }); [-15, 0, 15].forEach((x, i) => pf(T.gone + i * .1, N(MX + x, 9, 5), 14, '#ffffff', 1.6)); pf(T.det - .3, N(2.6, 21, 3), 24, '#ffffff', 2);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  const ASK = () => S(Nc(3, 10, 49), Nc(2.4, 9.6, 45), Nc(2.2, 5.8, 18), Nc(2.2, 5.8, 18), 50, Nc(0, 5.6, 20), 4, 54), DUO = () => S(Nc(0, 8, 43), Nc(.6, 7.8, 39), Nc(0, 6.6, 12), Nc(0, 6.6, 13), 50, Nc(0, 6, 21), 4, 60);
  switch (name) {
    case 'open': S(Nc(-18, 12, 62), Nc(6, 16, 56), Nc(-4, 24, -60), Nc(0, 27, -60), 58, Nc(0, 20, -50), 1.4, 130); break;
    case 'walk': S(Nc(-9, 8, 44), Nc(-4, 8, 42), Nc(0, 8, 4), Nc(-1, 8, 4), 52, Nc(-1, 5, 22), 2.6, 84); break;
    case 'john': S(Nc(0, 7.6, 40), Nc(-.6, 7.4, 36), Nc(-1, 6.6, 12), Nc(-1, 6.6, 12), 48, Nc(-1, 6, 14), 4.2, 52); break;
    case 'disc': S(Nc(-1, 7, 38), Nc(-1, 8, 42), Nc(-1, 7.6, 10), Nc(-1, 10, 0), 52, Nc(-1, 6, 14), 3, 76); break;
    case 'volcano': S(Nc(-8, 8, 44), Nc(0, 7, 50), Nc(0, 24, -60), Nc(0, 27, -60), 60, Nc(0, 14, -30), 1.4, 140); shake = sk([T.volcano], .5, .9); break;
    case 'legend': S(Nc(14, 13, 34), Nc(-6, 18, 26), Nc(0, 25, -70), Nc(0, 28, -76), 56, Nc(0, 20, -60), 1.4, 140); break;
    case 'inside': S(Nc(10, 26, 60), Nc(0, 14, 56), Nc(0, 12, -20), Nc(0, 9, -10), 58, Nc(0, 6, 6), 1.8, 120); break;
    case 'hot': S(Nc(-4, 11, 54), Nc(0, 10, 50), Nc(-2, 8, 4), Nc(-2, 7.6, 6), 54, Nc(0, 6, 13), 3, 84); break;
    case 'gran': S(Nc(-19, 8.4, 38), Nc(-20, 8, 34), Nc(-20, 7, 10), Nc(-20, 7, 10), 46, Nc(-20, 6, 13), 4.6, 50); break;
    case 'par': S(Nc(-4, 8.4, 38), Nc(-5, 8.2, 35), Nc(-4.6, 7.4, 10), Nc(-4.6, 7.4, 10), 46, Nc(-5, 6, 13), 4.6, 50); break;
    case 'kids': S(Nc(9, 7.4, 34), Nc(9, 7, 31), Nc(9, 6, 10), Nc(9, 6, 10), 44, Nc(9, 5, 13), 4.6, 46); break;
    case 'baby': S(Nc(19, 6, 32), Nc(18.6, 5.4, 26.5), Nc(18.5, 4.8, 12), Nc(18.5, 4.4, 13), 42, Nc(18.5, 4, 14), 5, 40); break;
    case 'monster': S(Nc(-2, 5, 44), Nc(0, 5, 38), Nc(-1, 8, 8), Nc(-1, 8, 8), 56, Nc(0, 6, 13), 3, 84); break;
    case 'king': S(Nc(5, 7, 44), Nc(0, 8, 38), Nc(0, 12, -4), Nc(0, 11, 0), 54, Nc(0, 9, 4), 2.8, 84); shake = sk([T.king], .4, .7); break;
    case 'forms': S(Nc(0, 9, 44), Nc(0, 9, 42), Nc(0, 9.4, 4), Nc(0, 9.4, 4), 52, Nc(0, 8, 7), 3, 76); break;
    case 'never': S(Nc(-3, 6.4, 38), Nc(0, 6.4, 32), Nc(0, 10.4, 4), Nc(0, 10.6, 5), 52, Nc(0, 9, 7), 3.6, 66); shake = sk([T.never], .35, .7); break;
    case 'help': S(Nc(0, 8, 38), Nc(0, 7.8, 35), Nc(0, 8.4, 0), Nc(0, 8.4, 0), 52, Nc(0, 6, 10), 3.2, 66); break;
    case 'jlegend': S(Nc(1, 7.6, 36), Nc(2, 7.4, 30), Nc(1, 6.8, 8), Nc(2, 6.8, 9), 48, Nc(2, 6, 10), 4.2, 52); break;
    case 'search': S(Nc(0, 12, 28), Nc(0, 11, 14), Nc(0, 6, -20), Nc(0, 7, -36), 56, Nc(0, 6, -20), 2, 96); break;
    case 'found': S(Nc(0, 9, 2), Nc(0, 8.6, -2), Nc(0, 7.6, -36), Nc(0, 7.6, -36), 54, Nc(0, 6, -30), 2.6, 80); shake = sk([T.found], .4, .8); break;
    case 'rush': S(Nc(0, 7.6, -6), Nc(0, 6.6, -20), Nc(0, 7, -38), Nc(0, 6, -40), 54, Nc(0, 6, -34), 2.6, 80); break;
    case 'arrive': S(Nc(0, 9, 58), Nc(-2, 11, 54), Nc(-2, 8, 0), Nc(-4, 7, 4), 56, Nc(0, 6, 14), 2, 100); break;
    case 'trouble': S(Nc(-10, 9, 46), Nc(-15, 9, 42), Nc(-14, 7, 4), Nc(-18, 6.6, 6), 54, Nc(-18, 5, 8), 3, 76); break;
    case 'trouble2': S(Nc(2, 13, 58), Nc(0, 12, 54), Nc(0, 6.6, 4), Nc(0, 6.4, 4), 58, Nc(0, 5, 8), 2, 100); break;
    case 'old': S(Nc(22, 9, 46), Nc(18, 9, 44), Nc(18, 8, 4), Nc(14, 8, 4), 54, Nc(20, 6, 8), 2.8, 80); break;
    case 'old2': S(Nc(2, 9, 50), Nc(-8, 7.6, 42), Nc(0, 7, 6), Nc(-15, 5.6, 8), 56, Nc(-6, 5, 10), 2.8, 88); break;
    case 'strong': S(Nc(-14, 8, 46), Nc(-16, 7.6, 41), Nc(-17, 6.6, 6), Nc(-18, 6.4, 6), 54, Nc(-18, 5, 9), 3, 76); break;
    case 'guards': S(Nc(22, 6.6, 44), Nc(23, 6.8, 37), Nc(22, 7.2, 4), Nc(23, 7.2, 6), 54, Nc(23, 6, 9), 3, 76); shake = sk([T.guard + .3], .3, .7); break;
    case 'stone': S(Nc(-6, 10, 50), Nc(-13, 9, 44), Nc(-6, 6.4, 4), Nc(-16, 6, 7), 56, Nc(-14, 5, 9), 2.6, 88); shake = sk(T.st.map(x => x + .3), .2, .7); break;
    case 'eq': S(Nc(-20, 7.6, 41), Nc(-21, 7, 34), Nc(-19, 9.6, 8), Nc(-19, 9.6, 8), 52, Nc(-18, 5, 10), 3.6, 64); break;
    case 'sci': S(Nc(2, 7.6, 44), Nc(1.6, 7.2, 38), Nc(1, 5.8, 18), Nc(1.2, 5.6, 19), 48, Nc(2, 5, 21), 4.6, 50); break;
    case 'wall': S(Nc(-6, 13, 58), Nc(-10, 12, 54), Nc(-14, 8, 4), Nc(-15, 8.6, 5), 58, Nc(-14, 6, 10), 2, 110); shake = sk([T.wall], .45, 1); break;
    case 'prob': S(Nc(1, 8, 47), Nc(0, 7.6, 40), Nc(-1, 8.8, 14), Nc(0, 8, 17), 50, Nc(0, 6, 22), 3.8, 58); break;
    case 'went': S(Nc(-6, 9, 50), Nc(6, 9, 48), Nc(0, 6.6, 10), Nc(10, 6.6, 8), 54, Nc(2, 5, 15), 3, 80); break;
    case 'splash': S(Nc(12, 10, 46), Nc(20, 10, 46), Nc(13, 6.4, 6), Nc(20, 6.4, 6), 56, Nc(17, 5, 9), 2.6, 84); shake = sk(T.sp, .25, 1.3); break;
    case 'bunch': S(Nc(22, 8, 44), Nc(22, 7.6, 40), Nc(24, 6.4, 8), Nc(23, 6.4, 9), 52, Nc(22, 5, 13), 3.4, 66); break;
    case 'wking': S(Nc(14, 6, 48), Nc(18, 7, 46), Nc(20, 9, 4), Nc(21, 11, 4), 60, Nc(20, 8, 8), 2, 100); shake = sk([T.wking - .2], .9, 1.5); break;
    case 'anime': S(Nc(-3, 7, 44), Nc(0, 7.6, 46), Nc(10, 8.6, 6), Nc(12, 9, 5), 58, Nc(8, 7, 11), 2.2, 96); shake = .5; break;
    case 'more': S(Nc(14, 11, 50), Nc(12, 11, 50), Nc(13, 9.6, 6), Nc(13, 9.6, 5), 58, Nc(12, 7, 11), 2, 96); shake = sk([0, 1, 2, 3].map(i => T.more + i * .28 + .7), .2, 1); break;
    case 'nope': S(Nc(20, 9, 44), Nc(12, 9, 48), Nc(22, 11, 4), Nc(11, 8.4, 8), 56, Nc(14, 8, 10), 2.4, 90); shake = sk([T.nope + 1.2], .5, 1.5); break;
    case 'grab': S(Nc(-6, 7, 44), Nc(-5, 6.4, 38), Nc(-4, 8, 16), Nc(-4, 9.4, 17), 52, Nc(-4, 7, 19), 4, 56); shake = sk([T.grab + .15], .3, .7); break;
    case 'swing': S(Nc(-4, 9, 46), Nc(9, 12, 38), Nc(5, 13, 10), Nc(4, 19, 14), 54, Nc(4, 14, 15), 3, 80); break;
    case 'scave': S(Nc(-24, 10, 42), Nc(-10, 10, 42), Nc(-14, 9, -2), Nc(-4, 9, -4), 56, Nc(-14, 5, 10), 2.4, 84); break;
    case 'expl': S(Nc(-4, 8, 42), Nc(3, 8, 42), Nc(-3, 6.8, 6), Nc(3, 6.8, 6), 54, Nc(2, 5, 13), 3, 72); shake = sk(T.fight, .2, 1.1); break;
    case 'pull': S(Nc(2, 8, 34), Nc(0, 7.4, 28), Nc(-1, 8.6, -2), Nc(-1.6, 10.4, -1), 54, Nc(-2, 8, 0), 3.4, 60); shake = sk([T.pull], .4, 1); break;
    case 'mark': S(Nc(7, 11, 36), Nc(0, 9, 28), Nc(0, 8, -3), Nc(0, 7.6, -3), 52, Nc(0, 7, -2), 3.4, 60); break;
    case 'town': S(Nc(-7, 9, 36), Nc(-2, 8.6, 31), Nc(-2, 7.4, 0), Nc(-1.4, 7.4, 0), 52, Nc(-2, 6, 1), 3.2, 66); shake = sk([T.plant], .35, 1.1); break;
    case 'slash': S(Nc(4, 12, 48), Nc(12, 9, 48), Nc(12, 12, 8), Nc(18, 8, 8), 58, Nc(14, 9, 11), 2.2, 92); shake = sk([T.win], .6, 2.4); break;
    case 'won': S(Nc(2, 9, 48), Nc(0, 10, 52), Nc(4, 6.4, 8), Nc(0, 6.6, 6), 56, Nc(4, 5, 12), 2.6, 88); break;
    case 'thank': S(Nc(-3, 9, 46), Nc(-2, 8.6, 41), Nc(-2.4, 8.6, 10), Nc(-2.4, 8.6, 11), 52, Nc(-3, 7, 14), 3.4, 66); break;
    case 'take': S(Nc(2, 9.6, 50), Nc(0, 9.4, 47), Nc(1, 7.6, 10), Nc(0, 7.4, 12), 54, Nc(2, 5, 17), 3, 74); break;
    case 'friends': S(Nc(0, 11, 56), Nc(0, 10, 50), Nc(-3, 9.4, 8), Nc(-2, 9.4, 10), 56, Nc(0, 6, 15), 2.6, 90); break;
    case 'names': S(Nc(6, 7.4, 44), Nc(-6, 7.4, 44), Nc(4, 7.6, 10), Nc(-6, 7.6, 10), 54, Nc(0, 6, 16), 3, 76); break;
    case 'journey': S(Nc(-8, 8, 40), Nc(-7, 7.8, 37), Nc(-7, 6.8, 11), Nc(-7, 6.8, 11), 48, Nc(-7, 6, 14), 4, 54); break;
    case 'truck': S(Nc(6, 8, 50), Nc(2, 7, 46), Nc(12, 9.6, 0), Nc(11, 10, 0), 56, Nc(12, 8, 4), 2.4, 88); shake = sk([T.jump + .85], .3, .6); break;
    case 'room': S(Nc(2, 11, 48), Nc(3, 10, 44), Nc(3, 8, 6), Nc(3, 7.8, 6), 56, Nc(2, 6, 12), 2.6, 84); break;
    case 'comb': S(Nc(0, 7.6, 42), Nc(-2, 6.4, 34), Nc(-1, 5.4, 12), Nc(-2.6, 4, 14), 52, Nc(-3, 4, 15), 3.6, 62); shake = sk([T.one], .25, .7); break;
    case 'magma': S(Nc(1, 8, 42), Nc(3, 9, 42), Nc(1, 7, 8), Nc(5, 9, 4), 54, Nc(2, 6, 10), 3, 70); break;
    case 'drive': { const x = Math.min(46, (TRX(t) - 16) * .8); S(Nc(8 + x, 8, 48), Nc(8 + x, 9, 52), Nc(14 + x, 9.6, 0), Nc(16 + x, 9.6, 0), 58, Nc(14 + x, 8, 4), 2, 110); break; }
    case 'city': S(Nc(-26, 11, 50), Nc(2, 10.6, 52), Nc(-22, 11, -8), Nc(0, 10.6, -8), 58, Nc(-4, 8, -4), 1.8, 118); break;
    case 'pool': S(Nc(PX - 6, 15, 54), Nc(PX, 13, 48), Nc(PX, 8, 8), Nc(PX, 6.6, 9), 56, Nc(PX, 5, 13), 2.4, 88); break;
    case 'fam': S(Nc(PX + 2, 10, 44), Nc(PX - .5, 8.6, 36), Nc(PX, 7.6, 8), Nc(PX - .5, 6.8, 9), 54, Nc(PX, 5, 12), 3, 74); break;
    case 'myst': S(Nc(MX + 4, 8, 49), Nc(MX, 8, 45), Nc(MX, 7.6, 6), Nc(MX, 7.6, 5), 54, Nc(MX, 6, 16), 3, 80); break;
    case 'food': S(Nc(MX - 14, 11, 40), Nc(MX + 8, 10.6, 40), Nc(MX - 10, 7, 5), Nc(MX + 5, 7, 5), 54, Nc(MX, 5, 10), 2.8, 80); break;
    case 'who': S(Nc(13, 8.4, 45), Nc(10, 8.4, 42), Nc(10, 6.8, 16), Nc(8, 6.8, 16), 50, Nc(10, 6, 20), 3.8, 60); break;
    case 'det': case 'ask': ASK(); shake = name === 'det' ? sk([T.det], .25, .6) : 0; break;
    case 'jack': S(Nc(-2, 9, 44), Nc(-1, 8.6, 40), Nc(1, 6.2, 18), Nc(1, 6, 18), 48, Nc(0, 5.6, 20), 4.4, 52); break;
    case 'being': S(Nc(-5, 7.6, 41), Nc(-6, 7.2, 35), Nc(-6, 6.8, 17), Nc(-6.4, 6.6, 18), 48, Nc(-6.5, 6, 20), 4.6, 48); break;
    case 'no': S(Nc(-1, 9, 45), Nc(-1.4, 8.8, 41), Nc(-1.4, 6.4, 19), Nc(-1.6, 6.4, 19), 47, Nc(-2, 5.8, 20), 5, 46); break;
    case 'tf': S(Nc(1, 9.6, 46), Nc(1.8, 8.4, 34), Nc(1, 6.8, 18), Nc(2, 6.6, 20), 48, Nc(1.5, 6, 21), 4.6, 52); break;
    case 'jour': S(Nc(0, 11, 54), Nc(0, 10.6, 51), Nc(0, 7.4, 12), Nc(0, 7.6, 12), 56, Nc(0, 6, 17), 2.8, 84); break;
    case 'see': S(Nc(1, 9.6, 49), Nc(0, 9.6, 53), Nc(1, 7.4, 14), Nc(0, 8, 12), 54, Nc(2, 6, 21), 3, 80); break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 38', 0, cy - 118 * sc);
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
const txt = (s, x, y, f, c, al = 'center', mw) => { g.textAlign = al; g.textBaseline = 'middle'; g.font = `700 ${f}px Fredoka`; g.fillStyle = c; g.fillText(s, x, y, mw); };
// how hot everybody is
const HEAT = [['gpa', T.gran + .2, 400, '#c81f1f'], ['gma', T.gran + .45, 400, '#c81f1f'], ['pa', T.par + .2, 200, '#e4591b'], ['ma', T.par + .4, 200, '#e4591b'], ['kid1', T.kids + .2, 100, '#e48a1b'], ['kid2', T.kids + .4, 100, '#e48a1b'], ['bab1', T.nn, 99, '#d8a010'], ['bab2', T.nn + .15, 99, '#d8a010']];
function heat38(t) { if (!inn(t, T.gran, PP[6])) return; HEAT.forEach(([n, x, d, c]) => { const v = Math.round(d * Math.min(1, .3 + (t - x) / .45)); nameTag(t, x, PP[6], (t > x + .5 ? d : v) + '°', headOf(n, 10.6 * ACT[n].sc), c); }); }
// the wall lasts for ten minutes
function clock38(t) { const a = T.ten - .1, b = T.win + .6; if (!inn(t, a, b) || pl(t) !== 'volc') return; const al = Math.min(1, (t - a) / .2, (b - t) / .3), K = [[a, 600], [PP[16], 588], [PP[17], 400], [PP[18], 330], [PP[19], 95], [PP[20] + 2.4, 42], [PP[22], 14], [T.win, 5], [b, 5]], i = Math.max(0, K.findIndex(k => t < k[0]) - 1), s = Math.ceil(lerp(K[i][1], K[i + 1][1], (t - K[i][0]) / (K[i + 1][0] - K[i][0]))), low = s < 100, pu = low ? 1 + .06 * Math.abs(Math.sin(t * 8)) : 1; g.save(); g.globalAlpha = al; g.translate(1650, 118); g.scale(pu, pu); pill35(-200, -78, 400, 156, low ? '#ff5a4a' : '#8affd0'); txt('THE WALL', 0, -42, 38, '#fff'); txt(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, 0, 24, 92, low ? '#ff8a7a' : '#8affd0'); g.restore(); }
// water and lava make stone
function eq38(t) { const a = T.comb - .1, b = PP[14]; if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .25, (b - t) / .25), pop = x => eo(clamp((t - x) / .3, 0, 1)); g.save(); g.globalAlpha = al; g.translate(960, 190); pill35(-700, -120, 1400, 240, '#ffd23a'); const X = [-520, -290, -60, 190, 450], ch = (i, x, f) => { const k = pop(x); if (k <= 0) return; g.save(); g.translate(X[i], 0); g.scale(k, k); f(); g.restore(); };
  ch(0, T.comb + .1, () => { g.fillStyle = '#4ab0ff'; g.beginPath(); g.moveTo(0, -88); g.bezierCurveTo(16, -52, 52, -20, 52, 12); g.arc(0, 12, 52, 0, PI); g.bezierCurveTo(-52, -20, -16, -52, 0, -88); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(-18, 14, 12, 0, 7); g.fill(); txt('WATER', 0, 92, 38, '#8ad0ff'); }); ch(1, T.comb + .5, () => txt('+', 0, 0, 130, '#fff')); ch(2, T.comb + .8, () => { g.fillStyle = '#ff6a1a'; g.beginPath(); g.moveTo(0, -92); g.bezierCurveTo(10, -50, 62, -40, 54, 18); g.bezierCurveTo(48, 62, -48, 62, -54, 18); g.bezierCurveTo(-58, -14, -30, -24, -28, -50); g.bezierCurveTo(-14, -44, -4, -66, 0, -92); g.fill(); g.fillStyle = '#ffd23a'; g.beginPath(); g.ellipse(0, 24, 24, 28, 0, 0, 7); g.fill(); txt('LAVA', 0, 92, 38, '#ffa06a'); }); ch(3, T.stone - .5, () => txt('=', 0, 0, 130, '#fff')); ch(4, T.stone, () => { g.fillStyle = '#9aa0a8'; g.beginPath(); [[-76, 40], [-58, -34], [-8, -70], [52, -44], [78, 20], [46, 52], [-40, 54]].forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); g.fill(); g.fillStyle = '#7a8088'; g.beginPath(); g.moveTo(-8, -70); g.lineTo(52, -44); g.lineTo(78, 20); g.lineTo(10, 0); g.closePath(); g.fill(); txt('STONE', 0, 92, 38, '#e8ecf2'); }); g.restore(); }
// an old film frame around everything that happened long ago
const OLDF = [[PP[11], PP[12], 'LONG AGO'], [T.scin, PP[21], 'BEFORE SEASON 1'], [PP[21], T.townin, 'THE LEGEND'], [T.townin, PP[22], 'SEASON 1']];
function memo38(t) { const m = OLDF.find(x => inn(t, x[0], x[1])); if (!m) return; const k = eo(clamp((t - m[0]) / .3, 0, 1)); g.save(); const gr = g.createRadialGradient(W / 2, H / 2, 560, W / 2, H / 2, 1150); gr.addColorStop(0, 'rgba(60,30,10,0)'); gr.addColorStop(1, 'rgba(60,30,10,.72)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = '#1b1510'; g.fillRect(0, 0, 70, H); g.fillRect(W - 70, 0, 70, H); g.fillStyle = '#f4e8d0'; for (let i = -1; i < 12; i++) { const y = i * 100 + (Math.floor(t * 12) * 17) % 100; for (const x of [18, W - 52]) { g.beginPath(); g.roundRect(x, y, 34, 52, 8); g.fill(); } } const w = m[2].length > 9 ? 620 : 440; g.translate(inn(t, PP[11], PP[11] + 3.4) ? 1500 : 110 + w / 2, 92); g.scale(k, k); pill35(-w / 2, -52, w, 104, '#ffd23a', 'rgba(40,24,12,.9)'); txt(m[2], 0, 4, 60, '#ffe9a0', 'center', w - 50); g.restore(); }
// the friends he has, and the friends he still has to find
function four38(t) { const a = T.fr - .1, b = T.fire - 1.2; if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .2, (b - t) / .2); g.save(); g.globalAlpha = al; for (let i = 0; i < 4; i++) { const k = eo(clamp((t - a - i * .1) / .25, 0, 1)), on = i < 2; g.save(); g.translate(540 + i * 280, 160); g.scale(k, k); pill35(-115, -115, 230, 250, on ? '#ffd23a' : '#8a94b0', i === 0 ? 'rgba(228,115,27,.95)' : i === 1 ? 'rgba(190,40,20,.95)' : 'rgba(16,20,60,.85)'); if (!on) txt('?', 0, -16, 140, '#ffd23a'); else { g.fillStyle = i ? '#ff8a2a' : '#e8b98c'; g.beginPath(); g.roundRect(-52, -72, 104, 100, 16); g.fill(); if (i) { g.fillStyle = '#ffd23a'; for (const x of [-34, 0, 34]) { g.beginPath(); g.moveTo(x - 18, -66); g.lineTo(x, -112 + Math.abs(x) * .5); g.lineTo(x + 18, -66); g.fill(); } } else { g.fillStyle = '#c98a2a'; g.beginPath(); g.roundRect(-56, -84, 112, 30, 10); g.fill(); g.fillStyle = '#1d6fd6'; g.fillRect(-54, -54, 108, 14); } g.fillStyle = '#26282d'; g.fillRect(-28, -28, 13, 19); g.fillRect(15, -28, 13, 19); g.fillStyle = '#7a3d2a'; g.fillRect(-16, 4, 32, 7); } txt(['JOHN', 'LAVA PEOPLE', 'FRIEND 3', 'FRIEND 4'][i], 0, 98, i === 1 ? 34 : i ? 42 : 52, '#fff', 'center', 210); g.restore(); } g.restore(); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } }, rt = (dx, dy, ...a) => { g.save(); g.translate(dx, dy); stamp(...a); g.restore(); };
  for (let i = 2; i < 35; i++) flash(PP[i], .3, '255,255,255', .4); [T.inside, T.cavein].forEach(x => flash(x, .45, '255,170,80', .9)); [T.scin, T.townin].forEach(x => flash(x, .35, '255,240,200', .9)); T.forms.concat(T.back).forEach(x => flash(x, .15, '255,220,150', .35)); T.st.forEach(x => flash(x + .35, .15, '220,240,255', .4)); flash(T.wall, .4, '180,255,225', .8); T.sp.forEach(x => flash(x, .16, '190,230,255', .55)); flash(T.wking - .1, .3, '190,230,255', .7); flash(T.anime, .25, '255,240,190', .7); flash(T.nope + 1.15, .25, '190,230,255', .7); flash(T.grab + .1, .25, '190,250,255', .6); T.fight.forEach(x => flash(x, .12, '255,240,200', .5)); flash(T.pull, .4, '200,250,255', .9); flash(T.plant, .25, '255,250,220', .7); flash(T.win, .55, '255,255,255', 1); flash(T.one, .25, '255,200,120', .7); flash(CITY, .5, '255,255,255', .9);
  memo38(t);
  nameTag(t, T.john, PP[3] - .05, 'John', headOf('john', 10), '#e4731b'); nameTag(t, T.king, T.forms[0] - .3, 'The Heat King', headOf('hk', 19.5), '#a2182e'); nameTag(t, T.wking + .7, PP[18] - .05, 'The Water King', headOf('wk', 24.5), '#0e4ab0'); nameTag(t, T.jack, T.being - .3, 'Jack', headOf('jack', 10), '#7a3fc0');
  heat38(t); clock38(t); eq38(t); four38(t);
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

  rt(200, 0, t, T.friends, T.john - .2, 'NEW FRIENDS!', '#2fa84a', 860, 165); burst(t, PP[3] + .8, 560, 330, 'LOOK!', '#ffd23a', 1.1); bigWord(t, T.volcano, 1.1, 'A VOLCANO!', '#ff9a2a'); stamp(t, T.famous, PP[4] - .05, 'VERY FAMOUS!', '#e4591b', 900, 165); stamp(t, T.cool, T.cover - .1, 'IT COOLED DOWN', '#0f8ac8', 1020, 165); stamp(t, T.cover, T.inside - .05, 'COVERED UP', '#2f8a3a', 780, 165); stamp(t, T.live + .1, PP[5] - .05, 'VOLCANO CREATURES!', '#c8301a', 1240, 165);
  stamp(t, T.hot, T.gran - .2, 'EXTREMELY HOT!', '#e4231b', 1020, 165); stamp(t, T.gran, T.par - .2, 'GRANDPARENTS: 400°', '#c81f1f', 1260, 165); stamp(t, T.par, T.kids - .2, 'PARENTS: 200°', '#e4591b', 960, 165); stamp(t, T.kids, T.baby - .2, 'KIDS: 100°', '#c9780a', 740, 165); stamp(t, T.nn, PP[6] - .05, 'BABIES: 99°!', '#c9980a', 860, 165); rt(100, 0, t, T.monster, PP[7] - .05, 'LIKE A MONSTER!', '#7a2ad0', 1080, 165);
  T.forms.forEach((x, i) => burst(t, x, [520, 1400, 520][i], [330, 380, 420][i], ['DRAGON!', 'ICE CREAM!', 'DUCK!'][i], RC8[i * 2], .55)); stamp(t, T.never, PP[8] - .05, 'NEVER!', '#e4231b', 620, 165);
  burst(t, T.help, 960, 300, 'HELP!', '#ff9a6a', 1.1); rt(160, 0, t, T.how, T.legend - .15, 'HOW DO WE GET IN?', '#1d6fd6', 1160, 165); rt(-160, 0, t, T.legend, T.cave - .1, 'THE LEGEND SAYS...', '#c98a10', 1160, 165); rt(-160, 0, t, T.cave, PP[9] - .05, 'A CAVE!', '#6a3f1e', 600, 165); rt(160, 0, t, PP[9] + .8, T.found - .3, 'QUICK! FIND IT!', '#e4231b', 980, 165); bigWord(t, T.found, .95, 'THERE IT IS!', '#7dff9a');
  stamp(t, T.notd, T.trouble - .1, 'NOT DANGEROUS!', '#2fa84a', 1020, 165); stamp(t, T.trouble, PP[11] - .05, 'IN TROUBLE!', '#e4231b', 820, 165); T.laugh.forEach((x, i) => [0, .7].forEach((d, j) => burst(t, x + d, [1380, 700, 1240, 560][i * 2 + j], [330, 300, 380, 420][i * 2 + j], 'HA HA!', RC8[i * 2 + j + 3], .75))); rt(200, 0, t, T.weak, PP[12] - .05, "THAT'S NOT NICE!", '#6a4aa0', 1080, 165);
  stamp(t, T.strong, T.guard - .1, 'STRONGER!', '#e4591b', 740, 165); stamp(t, T.guard + .3, PP[13] - .05, 'EVEN STRONGER!', '#0e4ab0', 1020, 165); T.st.forEach((x, i) => burst(t, x + .4, [760, 460, 1180][i], [330, 420, 400][i], 'STONE!', ['#c8ccd4', '#e8ecf2', '#b0b6c0'][i], .7));
  stamp(t, T.sci, T.wall - .1, 'SCIENCE!', '#1d6fd6', 660, 165); stamp(t, T.wall + .1, T.same - .1, 'UNBREAKABLE WALL!', '#0f9a7a', 1220, 165); stamp(t, T.same, PP[15] - .05, 'SAME TEMPERATURE!', '#e4731b', 1240, 165); rt(-160, 0, t, T.prob + .2, T.ten - .1, 'ONE PROBLEM...', '#7a2ad0', 960, 165); rt(-200, 0, t, T.ten, PP[16] - .05, 'ONLY 10 MINUTES!', '#e4231b', 1100, 165);
  rt(-160, 0, t, T.went, T.sp[0] - .5, 'RICKY TO THE RESCUE!', '#0f8ac8', 1240, 165); T.sp.forEach((x, i) => burst(t, x, [560, 960, 1360][i], [340, 280, 380][i], 'SPLASH!', ['#7ff0ff', '#ffffff', '#8ad0ff'][i], .7)); rt(-200, 0, t, T.bunch, PP[17] - .05, 'A WHOLE BUNCH!', '#2fa84a', 1020, 165); bigWord(t, T.wking, .9, 'UH-OH!', '#7ff0ff');
  rt(-200, 0, t, T.anime, T.more - .05, 'ANIME POWERS!', '#e4731b', 960, 165); rt(-200, 0, t, T.more, T.nope - .1, 'AND MORE!', '#c81f9a', 720, 165); rt(-200, 0, t, T.nope, PP[19] - .05, 'NOT WORKING!', '#e4231b', 880, 165); burst(t, T.nope + .3, 1330, 330, 'HA HA!', '#8ad0ff', .8); rt(-200, 0, t, T.swing, T.where - .1, 'SEASON ONE SWORD!', '#0f8ac8', 1200, 165); rt(-160, 0, t, T.where, T.scin - .05, 'WHERE IS IT FROM?', '#7a2ad0', 1160, 165);
  rt(260, 0, t, T.scave + .5, T.expl - .1, 'DEEP IN A CAVE', '#3a5ac8', 960, 165); T.fight.forEach((x, i) => burst(t, x, [620, 960, 1300][i], [380, 300, 360][i], ['POW!', 'BAM!', 'BONK!'][i], RC8[i * 2], .55)); rt(300, 0, t, T.pull, PP[21] - .05, 'GOT IT!', '#0f8ac8', 580, 165); rt(200, 0, t, T.war, T.townin - .05, 'TO MARK THE WAR', '#a2182e', 1060, 165); rt(200, 0, t, T.plant, PP[22] - .05, 'PLANTED IT!', '#2fa84a', 820, 165);
  bigWord(t, T.win, 1.2, 'KA-SPLASH!', '#7ff0ff'); stamp(t, T.win + 1.55, PP[23] - .05, 'THEY ARE SAVED!', '#2fa84a', 1060, 165); stamp(t, T.thank, T.take - .1, 'THANK YOU!', '#c8301a', 780, 165); stamp(t, T.take, T.new - .1, 'TAKE MY MINIONS!', '#e4731b', 1120, 165); stamp(t, T.new + .1, PP[24] - .05, 'NEW ONES!', '#c98a10', 740, 165); stamp(t, T.fire - 1, T.nova - .9, 'FIRE', '#e4591b', 420, 165); stamp(t, T.nova - .1, PP[25] - .05, 'THE LAVA PEOPLE!', '#c81f7a', 1140, 165);
  stamp(t, T.still, T.truck - .15, 'KEEP GOING!', '#2fa84a', 820, 165); rt(-160, 0, t, T.truck + .2, PP[26] - .05, 'MONSTER TRUCK!', '#1d6fd6', 1060, 165); stamp(t, T.room + .2, T.worry - .1, 'ROOM FOR EVERYONE?', '#7a2ad0', 1260, 165); stamp(t, T.worry, T.comb2 - .3, "DON'T WORRY!", '#2fa84a', 900, 165); bigWord(t, T.one, .9, 'COMBINE!', '#ff9a2a'); burst(t, T.drove, 620, 330, 'VROOM!', '#ffd23a', 1.2);
  rt(140, 0, t, T.city, T.same2 - .1, "JOHN'S CITY!", '#1d6fd6', 840, 165); rt(140, 0, t, T.same2 + .2, PP[28] - .05, 'FROM SEASON 37!', '#b9783e', 1060, 165); bigWord(t, T.pool + .9, .75, 'SPLASH!', '#7ff0ff'); stamp(t, T.fam, T.warm - .1, 'INSANELY FAMOUS!', '#c81f7a', 1140, 165); stamp(t, T.warm, PP[29] - .05, "IT'S WARM!", '#e4731b', 740, 165);
  stamp(t, T.myst, T.food - .15, 'A NEW MYSTERY!', '#7a2ad0', 1000, 165); stamp(t, T.gone, PP[30] - .05, 'ALL GONE!', '#e4231b', 700, 165); stamp(t, T.who, T.det - .4, 'WHO DID IT?', '#7a2ad0', 820, 165); rt(-200, 0, t, T.det, PP[31] - .05, 'LIE DETECTOR!', '#4a5a8a', 900, 165); stamp(t, T.s10, T.being - .3, 'SEASON 10?', '#1d6fd6', 740, 165); rt(100, 0, t, T.being, PP[32] - .05, 'JUST BEING JACK!', '#7a3fc0', 1080, 165);
  if (inn(t, T.q, T.no - .05)) { const k = eo(clamp((t - T.q) / .25, 0, 1)); g.save(); g.globalAlpha = Math.min(1, (T.no - .05 - t) / .15); g.translate(960, 130); g.scale(k, k); pill35(-560, -66, 1120, 132, '#ffd23a'); txt('DID YOU EAT EVERYTHING?', 0, 4, 74, '#fff', 'center', 1060); g.restore(); } burst(t, T.no, 520, 330, 'NO!', '#ffffff', 1.1); [['TRUE?', T.true, 620, '#2fa84a'], ['FALSE?', T.false, 1300, '#e4231b']].forEach(([s, x, X, c]) => { if (!inn(t, x, T.jour)) return; const k = eo(clamp((t - x) / .25, 0, 1)) * (1 + .05 * Math.sin(t * 7 + X)); g.save(); g.globalAlpha = Math.min(1, (T.jour - t) / .2); g.translate(X, 170); g.rotate(X < 900 ? -.06 : .06); g.scale(k, k); pill35(-250, -82, 500, 164, '#fff', c); txt(s, 0, 6, 110, '#fff'); g.restore(); });
  stamp(t, T.jour, T.see - .1, 'THE JOURNEY CONTINUES!', '#c8691a', 1440, 165);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 39!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); }, ST = (...x) => x.forEach(y => A('stamp', y)), CH = (t, d = 2, v = .6) => A('cheer', t, { d, v }), BB = (a, b, v = .35) => { for (let x = a; x < b - .8; x += 2.2) A('bubble', x, { d: Math.min(2, b - x), v }); }, JT = (x, v = .5) => { A('jet', x, { d: .8, v }); A('splash', x + .3, { v: .6 * v }); };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('wind', .1, { d: 3, v: .4 }); A('rumble', .5, { d: 3, v: .4 }); A('horn', T.title[0], { v: .5 }); A('boom', T.title[0], { v: .5 }); [1, 4.6, 6].forEach(x => A('crickets', x, { d: 1, v: .3 }));
  W0(PP[2], T.john - .1, .5, .24); W0(PP[2] + .1, T.john - .1, .4, .26); ST(T.friends); A('ding', T.john, { v: .6 }); A('pop', T.john, { v: .5 }); A('sting', PP[3] + .8, { v: .4 }); A('boom', T.volcano, { v: .8 }); A('rumble', T.volcano, { d: 2.6, v: .7 }); A('horn', T.volcano + .1, { v: .6 }); ST(T.famous, T.cool, T.cover, T.live + .1); A('wind', T.cool, { d: 2.4, v: .6 }); A('freeze', T.cool + .1, { v: .35 }); [0, .2, .4, .6].forEach(d => A('thump', T.cover + d, { v: .4 })); A('magic', T.inside - .1, { v: .5 }); A('rumble', T.inside, { d: 3, v: .4 });
  BB(T.inside, PP[8]); BB(T.cavein, PP[11]); BB(PP[12], T.wking, .28); BB(PP[23], WILD2); ST(T.hot, T.gran, T.par, T.kids, T.nn, T.monster); HEAT.forEach(([n, x]) => { A('pop', x); A('ding', x + .45, { v: .5 }); }); A('zip', T.gran + .2, { d: .5, v: .4 }); A('zip', T.par + .2, { d: .4, v: .4 }); A('boing', T.nn, { v: .4 }); A('boing', T.nn + .15, { v: .3 }); A('beast', T.monster, { v: .6 }); A('horn', T.king); A('boom', T.king, { v: .7 }); A('beast', T.forms[0] + .1, { v: .5 }); [...T.forms, T.back].forEach(x => { A('poof', x); A('magic', x, { v: .35 }); }); A('boing', T.forms[2] + .2, { v: .5 }); ST(T.never); A('buzz', T.never); A('boom', T.never, { v: .5 });
  A('sting', T.help, { v: .5 }); A('rumble', T.help, { d: 1.4, v: .4 }); ST(T.how, T.legend, T.cave); A('ding', T.cave, { v: .5 }); W0(PP[9], T.found - .2, .7, .12); ST(PP[9] + .8); A('whoosh', T.found - .1); A('creak', T.found, { d: .5 }); A('horn', T.found, { v: .5 }); A('shimmer', T.found + .1); W0(T.rush, T.rush + 1.1, .8, .1); A('whoosh', T.rush + 1); W0(T.cavein, T.cavein + 1.5, .7, .12);
  A('splash', T.cavein + .5, { v: .3 }); ST(T.notd, T.trouble); A('sting', T.trouble, { v: .5 }); for (let x = PP[10] + .2; x < PP[11] - .5; x += .55) JT(x, .35); A('magic', PP[11], { v: .5 }); T.laugh.forEach(x => [0, .35, .7].forEach(d => { A('boing', x + d, { v: .35 }); A('beast', x + d, { v: .14 }); })); A('sad', T.weak, { v: .6 }); ST(T.weak, T.strong, T.guard + .3); A('power', T.strong - .3, { d: 1, v: .25 }); A('boom', T.guard + .3, { v: .35 }); A('clang', T.guard + .3, { v: .25 }); A('wave', T.guard + .2, { v: .25 });
  T.st.forEach(x => { JT(x - .15, .4); A('crack', x + .4, { d: .4, v: .35 }); A('thud', x + .6, { v: .4 }); }); [T.comb + .1, T.comb + .5, T.comb + .8, T.stone - .5].forEach(x => A('pop', x)); A('splash', T.comb + .1, { v: .4 }); A('crackle', T.comb + .8, { d: 1.2, v: .25 }); A('clunk', T.stone); A('ding', T.stone + .05); [.4, 1.5, 2.6, 3.7].forEach(d => JT(T.comb + d, .22));
  ST(T.sci, T.same, T.prob + .2, T.ten); A('pop', T.sci); A('buzz', T.sci + .2, { v: .4 }); A('click', T.wall - .05); A('power', T.wall - .1, { d: .8, v: .35 }); A('magic', T.wall, { v: .4 }); A('boom', T.wall + .1, { v: .35 }); A('shimmer', T.wall + .3); A('stamp', T.wall + .1); for (let x = T.wall + 1; x < T.went; x += 1.25) { JT(x, .22); A('glass', x + .3, { v: .35 }); } CH(T.wall + .8, 2, .4); A('alarm', T.ten, { d: .8, v: .5 }); for (let x = T.ten; x < PP[17]; x += .5) A('tick', x, { v: .5 });
  ST(T.went, T.bunch); W0(T.went, T.went + .8, .8, .09); A('shing', T.went + .7); T.sp.forEach(x => { A('whoosh', x - .3); A('shing', x - .1, { v: .5 }); A('splash', x); A('thwack', x, { v: .6 }); A('wave', x + .05, { v: .4 }); }); W0(T.bunch, T.bunch + 1.4, .6, .1); A('fall', T.bunch + .2, { v: .3 }); A('rumble', PP[17], { d: 2.4 }); A('wave', T.wking - .3); A('splash', T.wking); A('boom', T.wking + .4); A('beast', T.wking + .7, { v: .8 }); A('horn', T.wking + .5, { v: .6 });
  ST(T.anime, T.more, T.nope, T.swing); A('power', T.anime - .6, { d: .7, v: .8 }); A('beam', T.anime, { d: 1.3 }); A('boom', T.anime); A('rumble', T.anime, { d: 1.4, v: .7 }); [0, 1, 2, 3].forEach(i => { A('zip', T.more + i * .28, { d: .5, v: .5 }); A('firework', T.more + i * .28 + .7, { v: .6 }); }); A('beast', T.nope + .3, { v: .6 }); [.2, .5, .8].forEach(d => A('boing', T.nope + d, { v: .3 })); A('jet', T.nope + 1, { d: .9 }); A('splash', T.nope + 1.2); A('fall', T.nope + 1.35, { v: .5 }); A('thud', T.nope + 2.1); A('dizzy', T.nope + 2.2, { v: .5 });
  A('shing', T.grab + .1); A('boom', T.grab + .1, { v: .5 }); A('shimmer', T.grab + .2); A('whoosh', T.swing); A('power', T.swing, { d: 2.4, v: .5 }); A('wobble', T.swing + 1, { d: 1.6, v: .4 }); A('stamp', T.where, { v: .6 }); A('magic', T.where, { v: .5 });
  A('magic', T.scin - .1, { v: .6 }); A('wind', T.scin, { d: 3, v: .4 }); W0(T.scin, T.expl, .5, .27); ST(T.scave + .5); [.6, 1.7, 2.6].forEach(d => A('tick', T.scin + d, { v: .4 })); T.fight.forEach(x => { A('whoosh', x - .15, { v: .6 }); A('thwack', x); A('bonk', x, { v: .6 }); A('fall', x + .1, { v: .25 }); }); A('strain', T.pull - .5, { d: .5, v: .7 }); A('shing', T.pull); A('boom', T.pull); A('horn', T.pull, { v: .6 }); A('shimmer', T.pull + .2); ST(T.pull, T.war); A('sting', T.war, { v: .4 }); A('magic', T.townin - .1, { v: .5 }); A('whoosh', T.plant - .3); A('thud', T.plant); A('crack', T.plant, { d: .4, v: .5 }); A('shing', T.plant + .02, { v: .5 }); ST(T.plant);
  A('power', PP[22], { d: T.win - PP[22], v: .7 }); A('whoosh', T.win - .4); A('shing', T.win - .15); A('boom', T.win); A('thwack', T.win); A('crash', T.win, { v: .7 }); A('wave', T.win + .1); A('splash', T.win + .1); A('splash', T.win + .5, { v: .7 }); A('fall', T.win + .3, { v: .6 }); A('thud', T.win + 1.1); A('dizzy', T.win + 1.3, { v: .6 }); A('suck', T.win + 1, { d: .6, v: .4 }); [0, .15, .3].forEach(d => { A('crack', UNST + d, { d: .3, v: .5 }); A('pop', UNST + d + .4); }); ST(T.win + 1.55); CH(T.win + 1.6, 3, .8);
  ST(T.thank, T.take, T.new + .1, T.fire - 1, T.nova - .1); A('horn', T.thank, { v: .4 }); for (let i = 0; i < 6; i++) [0, .3, .6].forEach(d => A('boing', T.take + i * .08 + d, { v: .16 })); [0, 1, 2].forEach(i => { A('poof', T.new + .25 + i * .3, { v: .7 }); A('boing', T.new + .3 + i * .3, { v: .5 }); }); A('thwack', T.fr, { v: .4 }); [0, 1, 2, 3].forEach(i => A('pop', T.fr - .1 + i * .1)); CH(T.fr, 3, .8); [.5, 1.3].forEach(d => A('firework', T.fr + d, { v: .5 })); A('ding', T.nova); A('horn', T.nova, { v: .5 }); CH(T.nova + .1, 2.2, .6);
  ST(T.still, T.truck + .2, T.room + .2, T.worry); A('horn', T.truck + .1, { v: .5 }); [0, .25].forEach(d => { A('whoosh', T.jump + d); A('boing', T.jump + d, { v: .4 }); A('clunk', T.jump + d + .85); }); for (let x = T.jump + 1.2; x < T.drove; x += 1.9) A('motor', x, { d: 2, v: .35 }); for (let i = 0; i < 6; i++) A('boing', PP[26] + .3 + i * .33, { v: .22 }); A('suck', T.comb2 - .1, { d: .9, v: .6 }); A('poof', T.one); A('ding', T.one + .05); A('boing', T.one + .1, { v: .6 }); A('whoosh', T.drove - .85); A('clunk', T.drove - .15); A('horn', T.drove - .1, { v: .8 }); A('jet', T.drove, { d: 2, v: .6 }); A('motor', T.drove, { d: 4.3 }); A('rumble', T.drove, { d: 3, v: .5 });
  A('motor', CITY, { d: 2.6, v: .8 }); A('creak', CITY + 2.1, { d: .4, v: .4 }); CH(T.city + .5, 2.4, .5); ST(T.city, T.same2 + .2); A('boing', T.kang, { v: .5 }); A('whoosh', T.pool); A('whoosh', T.pool + .2); [.9, 1.1].forEach(d => { A('splash', T.pool + d); A('wave', T.pool + d, { v: .5 }); }); ST(T.fam, T.warm); BB(T.fam, PP[29], .5); CH(T.fam + .2, 2, .4); A('shimmer', T.warm, { v: .6 });
  A('sting', T.myst, { v: .6 }); ST(T.myst, T.gone, T.who, T.s10, T.being); A('crickets', T.food, { d: 1.6, v: .4 }); A('sad', T.gone + .2, { v: .6 }); A('poof', T.gone); A('sting', T.who + .1, { v: .5 }); A('pop', T.det - .3); A('thud', T.det); A('buzz', T.det + .1, { v: .5 }); ST(T.det); A('ding', T.jack, { v: .5 }); [0, 1, 2, 3, 4, 5, 6].forEach(i => { if (T.being + i / 2.2 < PP[32]) A('boing', T.being + i / 2.2, { v: .35 }); }); A('horn', T.being, { v: .4 });
  A('pop', T.q); for (let y = T.q; y < T.no; y += .22) A('tick', y, { v: .5 }); A('pop', T.no); A('buzz', T.no + .1, { v: .4 }); for (let x = T.true; x < T.see + .2; x += .333) A(Math.round((x - T.true) * 3) % 2 ? 'buzz' : 'ding', x, { v: .35 }); ST(T.true, T.false); A('creep', PP[33], { d: 4.5, v: .5 }); ST(T.jour); A('horn', T.jour, { v: .4 }); CH(T.see + .3, 2.4, .5); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
