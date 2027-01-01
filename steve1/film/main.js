// Steve on Steve Stories, season one — film 39 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { glow, makeFig, makeSword, CAST } from './figs.js';
import { makePickaxe, makeStars } from './figs2.js';
import { makeDiamond } from './figs9.js';
import { VILLAGER, addNose } from './figs16c.js';
import { makeAuraFx } from './figs18.js';
import { makeSky } from './figs21.js';
import { makeConfettiBlast } from './figs22.js';
import { makeSlash, makeChampCrown } from './figs26.js';
import { label, makeSea } from './figs29.js';
import { makeHawaii } from './figs30.js';
import { makeBackpack, makeWild } from './figs36.js';
import { makeWicky } from './figs34.js';
import { makeJohn, makeAnissa } from './figs35.js';
import { makeJosh, makeJack, makeBuffVillager, makeBuilding37, makeTownGround, makeDetector, makeStand } from './figs37.js';
import { makeLavaMan, makeLavaMini, makeGuardian, makeEmptyMarket } from './figs38.js';
import { makeLogTree, makePlanks, makeCraftTable, makeRockFace, makeAxe, dirtBlock, makeVillage, makeDiamondPile, diamondArmor, makeEnder, makePearl, makeWarpRing, makeParis, makeDubai, makeNuggets, makeCoffee, makeDubaiSea, makeJetSki, makeDolphin, makeSkyRig, makeNewYork, makeLondon, makeDummy, makeEgypt, makeSeaTemple, makeVersusStage, makePosterRoom } from './figs39.js';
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
const PP = [...Array(40)].map((_, i) => i && i < 34 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const WORLD = {}, put = (pl, m, x, z, y = 0) => { const o = m.root || m; if (!WORLD[pl]) { WORLD[pl] = new THREE.Group(); WORLD[pl].position.copy(N(0, 0)); scene.add(WORLD[pl]); } o.position.set(x, y, z); WORLD[pl].add(o); return m; };
const day = makeSky(480, [[0, '#3a86d8'], [.3, '#6ab4ee'], [.46, '#bfe4f8'], [.54, '#e8f4f4'], [1, '#b8d8b0']], 16), dusk = makeSky(480, [[0, '#2a5aa8'], [.35, '#7a9ad8'], [.5, '#f8d0a0'], [.56, '#fbe4c0'], [1, '#d8c8a0']], 8), deepS = makeSky(480, [[0, '#4ac0e8'], [.35, '#1f88c0'], [.55, '#0e5a94'], [1, '#0a3a68']], 0);
[day, dusk, deepS].forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const wildG = put('wild', makeWild(), 0, 0); wildG.children.forEach(o => { const { x, z } = o.position; if (x === 15.5 && z === -3) { o.position.x = -27; o.position.z = -12; o.rotation.y = .25; } else if (x && z < 12 && z > -30 && Math.abs(x) > 8 && Math.abs(x) < 50) o.visible = false; });
const TX0 = -15, TZ0 = 4, logT = put('wild', makeLogTree(6), TX0, TZ0), planks = put('wild', makePlanks(), -3, 13), table = put('wild', makeCraftTable(), 5, 9), rockF = put('wild', makeRockFace(), 28, -2), dropL = [0, 1, 2].map(i => { const l = makeLogTree(1); l.top.visible = false; l.scale.setScalar(.6); put('wild', l, TX0 + 5 + i * 2.4, 10 + (i % 2) * 2); return l; });
const villG = put('vill', makeVillage(), 0, 0), pile = put('vill', makeDiamondPile(64), -13, 13), dugs = [...Array(8)].map((_, i) => put('vill', dirtBlock(1), -30 + (i % 4) * 3, 14 + Math.floor(i / 4) * 3, 1)), counterD = put('vill', makeDiamondPile(14), 14.5, 8, 4.2); counterD.scale.setScalar(.6);
const haw = put('haw', makeHawaii(), 0, 0), parisG = put('paris', makeParis(), 0, 0), dub = put('dub', makeDubai(), 0, 0), nugs = put('dub', makeNuggets(), -44, 10, 3.45), cup = put('dub', makeCoffee(), 44, 10, 3.45), dsea = put('dsea', makeDubaiSea(), 0, 0), ski = put('dsea', makeJetSki(), 0, 6), rig = put('dsea', makeSkyRig(), 0, 0, 80), dols = [0, 1, 2, 3].map(() => put('dsea', makeDolphin(), 0, 0)); [ski, ...dols].forEach(o => o.rotation.order = 'YXZ'); rig.scale.setScalar(.9);
const nyG = put('ny', makeNewYork(), 0, 0), lonG = put('lon', makeLondon(), 0, 0), dums = [-27, 27].map(x => put('lon', makeDummy(), x, 6)), egy = put('egy', makeEgypt(), 0, 0), seaG = put('under', makeSea(), 0, 0), temple = put('under', makeSeaTemple(), 14, -30); seaG.set(0, 0); seaG.children.forEach(o => { if (o.isGroup && o.position.z < 0 && Math.abs(o.position.x - 14) < 42 && o.position.z > -64) o.scale.setScalar(.001); });
const vsG = put('vs', makeVersusStage(), 0, 0), room = put('room', makePosterRoom(), 0, 0);
const ground = put('city', makeTownGround(), 0, 0), BCOL = [['#e8604a', '#d8503a'], ['#f2b83a', '#e8a82a'], ['#4a9ad8', '#3a8ac8'], ['#5ab86a', '#4aa85a'], ['#a86ad0', '#985ac0'], ['#e87a3a', '#d86a2a'], ['#3ab8b0', '#2aa8a0']]; ground.prints.visible = false; { const s = ground.sign, p = s.parent; p.position.set(-24, 0, -14); p.scale.setScalar(1.3); const l = label(16, 3.4, 'JOHN CITY', '#1d6fd6', '#ffffff'); l.position.set(0, 0, .5); s.add(l); ground.children.forEach(o => { if (o !== p && Math.abs(o.position.x) > 55 && Math.abs(o.position.x) < 62) o.visible = false; }); }
const BX = [-52, -34.5, -17, 0, 17, 34.5, 52]; [[4, 13], [6, 12], [5, 13], [7, 13], [5, 13], [6, 12], [4, 13]].forEach(([n, w], i) => put('city', makeBuilding37(w, 11, n, ...BCOL[i], i), BX[i], -24).set(1, 0)); [6, 8, 7, 9, 7, 8].forEach((n, i) => put('city', makeBuilding37(13, 10, n, ...BCOL[(i + 3) % 7], i + 9), -44 + i * 17.6, -46).set(1, 0));
const MX = -44, market = put('city', makeEmptyMarket(), MX, 5), detS = put('city', makeStand(), 2.6, 21), det = makeDetector(); det.position.y = 2.6; detS.add(det);
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const crownC = makeChampCrown(); { const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); reg('ricky', f); }
const steveF = makeFig(CAST.steve), armr = diamondArmor(steveF); reg('steve', steveF); const pack = makeBackpack(); pack.position.set(0, 3.9, -1.25); pack.scale.setScalar(1.1); steveF.body.add(pack);
reg('john', makeJohn()); reg('jack', makeJack()); reg('alyssa', makeAnissa()); reg('josh', makeJosh()); reg('buff', makeBuffVillager()); reg('wicky', makeWicky());
const FAM = ['pa', 'ma', 'gpa', 'kid1', 'kid2', 'bab1'], FSC = [1.12, 1.05, 1.05, .8, .74, .56]; ['dad', 'mom', 'gpa', 'kid', 'kid', 'baby'].forEach((k, i) => reg(FAM[i], makeLavaMan(k, ...[['#ff4a08', '#c8301a'], ['#ff6208', '#e0402a'], ['#e85a1a', '#8a4a3a'], ['#ff7a0a', '#e8501a'], ['#ff900a', '#e8401a'], ['#ffa010', '#ff5a1a']][i]), 'fig', { sc: FSC[i] })); const MIN = ['m1', 'm2', 'm3', 'm4']; MIN.forEach((n, i) => reg(n, makeLavaMini(['#ff7000', '#ff4a00', '#ff9a00'][i % 3]), 'fig', { sc: .62 }));
const GUA = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6']; GUA.forEach((n, i) => reg(n, makeGuardian(i), 'fig', { sc: [1.12, 1.12, 1.05, 1.05, .7, .7][i] }));
reg('vil', addNose(makeFig({ ...VILLAGER, shirt: '#7a3a9a', shirt2: '#5a2a9a' }))); reg('vil2', addNose(makeFig(VILLAGER))); reg('vil3', addNose(makeFig({ ...VILLAGER, shirt: '#e8e4d8', shirt2: '#e8e4d8' }))); const END = ['e1', 'e2', 'e3']; END.forEach((n, i) => reg(n, makeEnder(i)));
const FRS = [['#e8b98c', '#e4231b', '#1d2a5a', '#2a1a12'], ['#8a5a3a', '#ffd23a', '#2a4a8a', '#1a1210'], ['#f0c8a0', '#3fa84a', '#5a4632', '#e8a83a'], ['#c99a6e', '#ff6ad0', '#ffffff', '#6a3a1a'], ['#7ac85a', '#2a6a3a', '#26402a', null], ['#e8b98c', '#a85aff', '#26282d', '#3a2a5a'], ['#6a4430', '#ff8a2a', '#26282d', '#1a1210'], ['#b8c4d0', '#5a6a7a', '#3a4450', null], ['#f0c8a0', '#2a9aff', '#8a5a33', '#c8401a'], ['#c99a6e', '#ffffff', '#1f8f8a', '#26282d']], TEN = FRS.map((_, i) => 'f' + i), fSw = [];
FRS.forEach(([s, a, p, h], i) => { const f = makeFig({ skin: s, shirt: a, shirt2: a, sleeves: a, arms: s, pants: p, hair: h, eyes: i === 5 ? 'glasses' : i === 7 ? 'goggles' : 'dots', belt: i % 2 ? '#ffd23a' : '#26282d', shoes: '#26282d', cape: i === 6 ? '#ffd23a' : i === 3 ? '#a85aff' : null, beard: i === 8 ? '#c8401a' : null, beanie: i === 4 ? '#e4231b' : null }); const w = makeSword(i % 3 === 0); w.scale.setScalar(1.1); w.rotation.x = PI / 2 + .3; f.arms[1].hand.add(w); fSw.push(w); reg('f' + i, f, 'fig', { sc: .94 }); });
// what Steve holds
const hold = (m, s, rx) => { m.scale.setScalar(s); m.rotation.x = rx; ACT.steve.f.arms[1].hand.add(m); return m; }, woodS = hold(makeSword(false), 1.4, PI / 2 + .2), diaS = hold(makeSword(true), 1.6, PI / 2 + .2), pickD = hold(makePickaxe(), 1.1, PI / 2), axeD = hold(makeAxe(), 1.1, PI / 2), pearlH = hold(makePearl(.8), .8, 0), dirtH = hold(dirtBlock(.9), .9, 0), nugH = hold(new THREE.Mesh(new THREE.SphereGeometry(.7, 16, 12), plastic('#e8a83a')), 1, 0), cupH = hold(makeCoffee(), .8, PI / 2); pearlH.position.y = dirtH.position.y = -.9; nugH.position.y = -.7; cupH.position.set(0, -.3, .4); const pickW = hold(makePickaxe(), 1.1, PI / 2); pickW.traverse(m => { if (m.isMesh && m.position.y > 3) m.material = plastic('#8a9098'); });
const bubs = {}; ['steve', ...TEN].forEach(n => { const m = new THREE.Mesh(new THREE.SphereGeometry(1.95, 24, 16), new THREE.MeshPhysicalMaterial({ color: '#d8f8ff', transparent: true, opacity: .22, roughness: .03, clearcoat: 1, depthWrite: false })); m.position.y = 1.1; ACT[n].f.head.add(m); bubs[n] = m; });
const pearl = add(makePearl(1.1)), pearlsG = [0, 1, 2].map(() => add(makePearl(1.1))), rings = [0, 1].map(() => add(makeWarpRing())), dFly = [...Array(12)].map(() => add(makeDiamond(1.3))), dirtF = add(dirtBlock(1.1)), slash = add(makeSlash('#7ff0ff')), stars = add(makeStars());
const auraR = makeAuraFx('#ff9a3a', 6), auraS = makeAuraFx('#5ad0ff', 6); scene.add(auraR, auraS); [auraR, auraS].forEach(a => a.children[0].material.opacity = .06);
const O3 = new THREE.Object3D(), DN = 150, drops = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.5, 1), glow('#8adcff', .8), DN); drops.frustumCulled = false; scene.add(drops); const setI = (m, i, v, s) => { O3.position.copy(v); O3.scale.setScalar(Math.max(1e-4, s)); O3.updateMatrix(); m.setMatrixAt(i, O3.matrix); };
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
const scared = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.x += Math.sin(t * 38 + k) * .07; p.look = Math.sin(t * 7 + k) * .35; return p; };
const run = (p, t, k) => walkA(p, t * 1.7, k, .95), wave = (p, t, k) => { p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .35]; return p; }, champ = p => { p.armR = [-2.85, .2]; p.armL = [-.5, .95]; return p; };
const clap = (p, t, k) => { p.armL = p.armR = [-1.25 + Math.sin(t * 13 + k) * .12, -.5 + Math.abs(Math.sin(t * 13 + k)) * .3]; return p; }, crossed = p => { p.armL = p.armR = [-1.15, -.75]; return p; }, huh = p => { p.armL = p.armR = [-1.9, 1]; return p; };
const work = (p, t, k) => { const s = Math.abs(Math.sin(t * 7 + k)); p.armR = [-1.1 - 1.5 * s, -.1]; p.armL = [-1.1, -.3]; p.lean = .1; p.nod = .15; return p; };
const discoP = (p, t, k) => { const b = t * 7.8 + (k % 3), s = Math.sin(b); p.y = (p.y || 0) + Math.abs(Math.sin(b)) * .9; p.roll = (p.roll || 0) + s * .12; p.ry += Math.sin(b / 2) * .5; p.armL = [s > 0 ? -2.8 : -.6, .5]; p.armR = [s > 0 ? -.6 : -2.8, .5]; p.legs = [s * .3, -s * .3]; return p; };
const pl = t => placeAt(t), face = (p, x, z, k = 1) => { p.ry = lerp(0, faceTo(p.x, p.z, x, z), k); return p; };
const raiseP = (p, t, k) => { p.armR = [-2.75 + Math.sin(t * 7 + k) * .12, .1]; p.armL = [-.5, .9]; p.y = (p.y || 0) + Math.abs(Math.sin(t * 7 + k)) * .4; return p; }, joy = (p, n, t, k) => [cheerA, clap, wave, raiseP][k % 4](p, t, k);
const joyM = (p, t, k) => { p.y = (p.y || 0) + Math.abs(Math.sin(t * 7 + k)) * 1.2; p.armL = p.armR = [-2.6 + Math.sin(t * 9 + k) * .2, .5]; return p; };
const hop = (p, a, b, t, t0, d, h) => { const u = clamp(seg(t, t0, t0 + d), 0, 1); p.x = lerp(a[0], b[0], u); p.z = lerp(a[1], b[1], u); p.y = lerp(a[2] || 0, b[2] || 0, u) + Math.sin(u * PI) * h; return u; };
const walkTo = (p, a, b, t, t0, t1, k, f = walkA) => { const u = clamp(seg(t, t0, t1), 0, 1); p.x = lerp(a[0], b[0], u); p.z = lerp(a[1], b[1], u); if (u > 0 && u < 1) { p.ry = faceTo(...a, ...b); f(p, t, k); } return u; };
const swingArm = (p, t, x) => { const a = clamp(seg(t, x - .35, x - .13), 0, 1), b = clamp(seg(t, x - .13, x), 0, 1), c = up(t, x + .15, x + .4); p.armR = [lerp(lerp(lerp(-.6, -3.05, a), -.9, b), -.6, c), 0]; p.lean = (p.lean || 0) + lerp(-.12 * a, .3, b) * (1 - c); return p; };
const throwP = (p, t, x) => { const a = up(t, x - .5, x - .1), b = up(t, x - .06, x + .1); p.armR = [lerp(lerp(-1, -3.3, a), -1.2, b), .1]; p.armL = [-1.2 * a, .3]; p.lean = lerp(-.18 * a, .22, b); return p; };
const S2 = (p, a) => { p.x = a[0]; p.z = a[1]; return p; };
// pearl throws: [t thrown, t he goes, from, to] and the places where he lands
const WARP = { tele: T.tele, paris: T.paris, dubai: T.dubai, ny: T.ny, lon: T.lon, egy: PP[27] }, HB = [20, 13];
const THR = [[T.thr[0], T.tele, [-6, 13], HB], [T.thr[1], T.paris, [20, 13], [52, 0]], [T.thr[2], T.dubai, [6, 15], [48, 0]], [T.thr[3], T.ny, [44, 17], [92, 0]], [T.thr[4], T.lon, [0, 15], [46, 0]], [T.thr[5], PP[27], [0, 13], [44, 0]]];
const gone = t => THR.some((q, i) => i && inn(t, q[1] - .14, q[1]));
const ARR = { paris: [T.paris, 6, 15], dub: [T.dubai, 0, 17], ny: [T.ny, 0, 15], lon: [T.lon, 0, 13], egy: [PP[27], 0, 7] };
const land = (p, t, x) => { const u = seg(t, x, x + .55); if (u >= 0 && u < 1) { p.y = (p.y || 0) + 9 * (1 - u) * (1 - u); p.armL = p.armR = [-2.5, .8]; } return p; };
// ---- the wild
const HITL = [T.logs - .5, T.logs - .05, T.logs + .4], CR0 = T.table, MIN0 = [0, 1, 2, 3, 4, 5, 6].map(i => T.mine + .2 + i * .5);
function wildP(p, n, t, k) {
  if (n !== 'steve') return OFF; if (t < PP[2]) { S2(p, [-1, 14]); p.ry = .1 + Math.sin(t * .8) * .08; if (t < 3.4) { const u = walkTo(p, [-20, 4], [-1, 14], t, .3, 3.2, k); if (u < 1) return p; } if (t < T.title[1]) { p.ry = .1; return champ(p); } return wave(p, t, k); }
  if (t < PP[10]) { walkTo(p, [2, -26], [0, 18], t, T.wildin - .3, PP[10] + .4, k); if (inn(t, T.nf, T.nf + 1.1)) p.armR = [-2.6 + Math.sin(t * 8) * .3, .35]; return p; }
  if (t < T.spawn) return OFF; if (t < PP[11]) { S2(p, [0, 14]); const u = seg(t, T.spawn, T.spawn + .6); if (u < 1) { p.y = 34 * (1 - u * u); p.armL = p.armR = [-2.8, .7]; return p; } p.y = 0; if (t < T.nowhere) { p.look = Math.sin(t * 6) * .7; return p; } p.ry = Math.sin((t - T.nowhere) * 1.8) * .9; return huh(p); }
  if (t < T.plank - .2) { const u = walkTo(p, [0, 14], [TX0 + 4.6, TZ0 + 5], t, PP[11] - .2, HITL[0] - .35, k, run); if (u < 1) return p; face(p, TX0, TZ0); const x = HITL.find(h => t < h + .3) ?? HITL[2]; return swingArm(p, t, x); }
  if (t < T.mine - .1) { S2(p, [0, 10]); if (t < T.table - .3) { p.ry = -.5; return work(p, t, k); } if (t < T.swords - .05) { p.ry = 1.1; return work(p, t, k); } p.ry = .2; return champ(p); }
  S2(p, [21, 5.6]); face(p, 21, -4); const x = MIN0.find(h => t < h + .16) ?? MIN0[6]; return swingArm(p, t, x);
}
// ---- the village
const STAND = [12, 7.2], CUST = [4, 14.5];
function villP(p, n, t, k) {
  if (n === 'vil') { S2(p, [12, 5]); p.y = .8; if (t < PP[13]) return p; if (t < T.dirt1) { face(p, ...CUST, .5); return wave(p, t, k); } if (inn(t, T.dia64 - .2, PP[14])) return clap(p, t, k); if (t > T.back && t < PP[15]) return cheerA(p, t, k); face(p, ...CUST, .5); return t > PP[15] ? clap(p, t, k) : p; }
  if (n === 'vil2') { const X = t < PP[14] ? [-36, 6] : [-40, 7]; walkTo(p, X, [X[0] + 14, 6], t, PP[12], PP[13] + 2, k); if (t > T.armor && t < T.haw) { face(p, -4, 14, .6); return cheerA(p, t, k); } return p; } if (n === 'vil3') { walkTo(p, [44, 6], [30, 9], t, PP[12] + .5, PP[13] + 2, k); if (t > T.armor) { face(p, -4, 14, .6); return clap(p, t, k); } return p; }
  if (n !== 'steve') return OFF; if (t < PP[13]) { const u = walkTo(p, [-22, 34], [-6, 17], t, PP[12] - .3, T.vill - .1, k, run); if (u < 1) return p; p.ry = PI - .5; p.y = 1.4 * pulse(t, T.vill, .4); return cheerA(p, t, k); }
  if (t < PP[14]) { S2(p, CUST); p.ry = PI - .85; if (t < T.trade) { p.y = Math.abs(Math.sin(t * 6)) * .7; return huh(p); } if (t < T.dirt1) return p; if (t < T.dia64) { const u = up(t, T.dirt1, T.dirt1 + .4); p.armR = [-1.5 * u, -.1]; return p; } p.ry = .2; return cheerA(p, t, k); }
  if (t < T.back) { const i = Math.min(7, Math.floor(Math.max(0, t - PP[14]) / (T.back - PP[14]) * 8)); S2(p, [-30 + (i % 4) * 3 + 2, 17 + Math.floor(i / 4) * 1.6]); p.ry = -2.4; p.lean = .35 * Math.abs(Math.sin(t * 9)); p.armL = p.armR = [-1.3 - .5 * Math.sin(t * 18), -.2]; return p; }
  if (t < T.many - .1) { const u = walkTo(p, [-20, 18], CUST, t, T.back - .1, T.many - .9, k, run); if (u < 1) { p.armL = p.armR = [-1.3, -.2]; return p; } p.ry = PI - .85; p.armR = [-1.5, -.1]; return p; }
  S2(p, [-4, 17.5]); if (t < PP[15]) { p.x = -2; p.z = 15.5; p.ry = -.1; return joyM(p, t * .8, k); } p.x = -4; p.ry = .05; if (t < T.off) { const x = [T.armor, T.dsword, T.dpick, T.daxe].filter(x => t > x).pop() ?? 0; if (!x) return p; p.ry = .1 + .5 * Math.sin((t - T.armor) * .9) * .5; if (t < T.dsword) { p.armL = p.armR = [-.9, .9]; return p; } p.armR = [-2.5 + .2 * Math.sin(t * 5), .2]; p.armL = [-.5, .95]; return p; }
  walkTo(p, [-4, 17.5], [54, 25], t, T.off, T.haw + .2, k, run); return p;
}
// ---- the trip: Hawaii, Paris, Dubai
const EP = [[-14, 12], [-1, 9], [11, 13]], ST0 = [[-22, 14], [-17.6, 13.5], [-4.6, 11.5], [7.2, 14.6]];
function hawP(p, n, t, k) {
  const ei = END.indexOf(n); if (ei >= 0) { if (t < PP[17] - .1 || t > T.hit[ei] + .35) return OFF; S2(p, EP[ei]); face(p, -22, 14, .8); p.x += Math.sin(t * 22 + ei) * .12; p.armL = p.armR = [-2.5 + Math.sin(t * 9 + ei) * .2, .3]; const u = seg(t, T.hit[ei], T.hit[ei] + .35); if (u > 0) { p.scale = Math.max(.01, 1 - u); p.y = 4 * u; p.ry += u * 12; } return p; }
  if (n !== 'steve') return OFF; if (t < PP[17]) { S2(p, [-2, 15]); if (t < T.maui) { walkTo(p, [-16, 20], [-2, 15], t, T.haw - .2, T.maui, k); return p; } return t > T.isl ? wave(p, t, k) : cheerA(p, t, k); }
  if (t < T.pearls) { const i = T.hit.findIndex(x => t < x + .16), j = i < 0 ? 2 : i, x = T.hit[j], v = clamp(seg(t, x - .3, x - .04), 0, 1); hop(p, ST0[j], ST0[j + 1], t, x - .3, .26, 2.4); void v; p.ry = PI / 2; return swingArm(p, t, x); }
  if (t < T.thr[0] - .5) { S2(p, [-1, 13]); p.ry = .1; p.armL = p.armR = [-2.6, .8]; p.y = 1.3 * pulse(t, T.pearls + .1, .4); return p; }
  if (t < T.tele) { S2(p, [-6, 13]); p.ry = 1.1; return throwP(p, t, T.thr[0]); } S2(p, HB); if (t < PP[18]) { land(p, t, T.tele); if (t < T.tele + .55) return p; p.ry = -.4; return cheerA(p, t, k); } p.ry = .9; return throwP(p, t, T.thr[1]);
}
function parisP(p, n, t, k) { if (n !== 'steve') return OFF; S2(p, [6, 15]); land(p, t, T.paris); if (t < T.paris + .55) return p; if (t < PP[19]) { p.ry = t < T.paris + 2.2 ? PI - .5 : -.3; return t < T.paris + 2.2 ? cheerA(p, t, k) : champ(p); } p.ry = .9; return throwP(p, t, T.thr[2]); }
function dubP(p, n, t, k) {
  if (n === 'vil2' || n === 'vil3') { const s = n === 'vil2' ? 1 : -1; if (t < PP[20]) { S2(p, [s * 17, 6]); face(p, 0, 17, .6); return wave(p, t, k); } S2(p, t < PP[23] ? [-44 + s * 9, 5] : [44 + s * 9, 5]); return s > 0 ? clap(p, t, k) : p; }
  if (n !== 'steve') return OFF; if (t < PP[20]) { S2(p, [0, 17]); land(p, t, T.dubai); if (t < T.dubai + .55) return p; if (t > T.rich) { p.ry = .1; return cheerA(p, t, k); } p.ry = PI - .5; return huh(p); }
  if (t < PP[21]) { if (t < T.mcd) { walkTo(p, [-26, 18], [-44, 15.4], t, PP[20] - .1, T.mcd, k); return p; } S2(p, [-46, 15.6]); p.ry = .5; if (t < T.mmm) { p.y = 1 * pulse(t, T.mcd, .4); return huh(p); } const u = (t - T.mmm) % .9 / .9; p.armR = [lerp(-.9, -2.35, Math.sin(u * PI)), -.35]; p.armL = [-.8, .3]; p.nod = .12 * Math.sin(t * 18) * (u > .4 ? 1 : 0); return p; }
  if (t < PP[24]) { if (t < T.coffee1) { walkTo(p, [28, 18], [43, 16], t, PP[23] - .1, T.coffee1, k); return p; } S2(p, [42, 15.8]); p.ry = .45; if (t < T.coffee) return p; const u = up(t, T.coffee, T.coffee + .4); p.armR = [lerp(-.9, -2.25 + .15 * Math.sin(t * 4), u), -.35]; p.nod = -.12 * u; return t > T.coffee + 2 ? cheerA(p, t, k) : p; }
  S2(p, [44, 17]); p.ry = .9; return throwP(p, t, T.thr[3]);
}
const SKX = t => lerp(-34, 30, clamp(seg(t, PP[22] - .5, PP[23] + .4), 0, 1)), skyPos = t => { const u = seg(t, PP[21], PP[22]); return [lerp(-22, 16, u) + Math.sin(t * 1.3) * 4, 86 + Math.sin(t * 1.7) * 5 - 10 * u, 6 + Math.cos(t * 1.1) * 5]; }, skyRoll = t => Math.sin(t * 1.7 + .6) * .22;
function dseaP(p, n, t, k) { if (n !== 'steve') return OFF; if (t < PP[22]) { const [x, y, z] = skyPos(t); p.x = x; p.z = z; p.y = y; p.ry = .5; p.roll = skyRoll(t); p.armL = p.armR = [-.4, 1.5 + .1 * Math.sin(t * 5)]; p.legs = [.12, -.12]; return p; } const x = SKX(t); p.x = x - 1.4; p.z = 7; p.y = .1 + Math.sin(t * 5) * .35 + 1.6; p.sit = 1; p.y += 1.1; p.ry = PI / 2 - .12; p.armL = p.armR = [-1.35, .1]; if (inn(t, T.dol + .2, PP[23])) p.armR = [-2.6 + Math.sin(t * 8) * .3, .35]; return p; }
function nyP(p, n, t, k) { if (n !== 'steve') return OFF; S2(p, [0, 15]); land(p, t, T.ny); if (t < T.ny + .55) return p; if (t < T.lib) { p.ry = PI - .6; return p; } if (t < T.thr[4] - .5) { p.ry = PI - .75; if (t > T.lib + 1.4) { p.ry = .15; p.armR = [-2.95, .15]; p.armL = [-1.2, -.5]; return p; } return raiseP(p, t, k); } p.ry = .9; return throwP(p, t, T.thr[4]); }
// ---- London: training, and ten new friends
const LF = [[-5.5, 17], [5.5, 17], [-10.5, 14], [10.5, 14], [-15.5, 17], [15.5, 17], [-19.5, 12.5], [19.5, 12.5], [-24, 16.5], [24, 16.5]], FT = i => T.ten + .1 + i * .13;
function lonP(p, n, t, k) {
  const fi = TEN.indexOf(n); if (fi >= 0) { p.scale = .94; if (t < FT(fi)) return OFF; S2(p, LF[fi]); const u = clamp(seg(t, FT(fi), FT(fi) + .45), 0, 1); p.y = Math.sin(u * PI) * 5; p.scale = .94 * eo(u); if (u < 1) return p; if (t < T.good - .1) return wave(p, t, k); if (t < T.good + 2.2) { const x = T.good + .5 + (fi % 5) * .12; return swingArm(p, t, t < x + .4 ? x : x + .8); } return joy(p, n, t, k); }
  if (n !== 'steve') return OFF; if (t < PP[26]) { S2(p, [0, 13]); land(p, t, T.lon); if (t < T.lon + .55) return p; if (t > T.lon + 2.1) { p.ry = .1; return champ(p); } p.ry = PI + .5; return cheerA(p, t, k); }
  if (t < T.ten - .15) { const x = GR.find(h => t < h + .1) ?? GR.at(-1), i = GR.indexOf(x), s = i % 2 ? 1 : -1; S2(p, [lerp(-s * 21, s * 21, clamp(seg(t, x - .24, x - .04), 0, 1)), 7]); p.ry = s * PI / 2; p.y = Math.sin(clamp(seg(t, x - .24, x - .04), 0, 1) * PI) * 3; return swingArm(p, t, x); }
  S2(p, [0, 14]); if (t > T.thr[5] - .5) { p.ry = .9; return throwP(p, t, T.thr[5]); } if (t < T.good) return cheerA(p, t, k); if (t < T.good + 2.2) return champ(p); return cheerA(p, t, k);
}
const GR = [...Array(9)].map((_, i) => +(PP[26] + .45 + i * (T.ten - .35 - PP[26] - .45) / 8).toFixed(3));
// ---- Egypt, and into the water
const EF = [[-6, 9], [6, 9], [-11, 6], [11, 6], [-16, 9], [16, 9], [-20.5, 5], [20.5, 5], [-25.5, 8.5], [25.5, 8.5]], JT = i => T.jump + .1 + i * .09;
function egyP(p, n, t, k) {
  const fi = TEN.indexOf(n); if (fi < 0 && n !== 'steve') return OFF; const A = fi < 0 ? [0, 7] : EF[fi], j = fi < 0 ? T.jump : JT(fi); if (fi >= 0) p.scale = .94; S2(p, A); if (t < j) { land(p, t, PP[27] + (fi + 1) * .03); if (t < PP[27] + .9) return p; if (t < T.butf) { p.ry = fi < 0 ? PI - .6 : A[0] > 0 ? -.3 : .3; return fi < 0 ? cheerA(p, t, k) : joy(p, n, t, k); } return fi < 0 ? (p.armR = [-1.65, 0], p) : p; }
  const u = hop(p, A, [A[0] * 1.05, 22 + (Math.abs(fi) % 2) * 2, -9], t, j, .8, 12); p.armL = p.armR = [-2.9, .15]; p.lean = 1.6 * u; p.ry = 0; return u >= 1 ? OFF : p;
}
const swim = (p, t, k) => { const s = Math.sin(t * 6 + k); p.legs = [s * .5, -s * .5]; p.armL = [-1.6 + s * .5, .7]; p.armR = [-1.6 - s * .5, .7]; return p; };
const UF = [[-24, 14], [-19, 18], [-30, 17], [-13, 11], [-35, 12], [-26, 9], [-8, 20], [-40, 16], [-31, 7], [-17, 7]], UG = [[9, 12], [16, 15], [23, 11], [30, 14], [12.5, 18.5], [21, 18.5]];
function underP(p, n, t, k) {
  const fi = TEN.indexOf(n), gi = GUA.indexOf(n); if (gi >= 0) { p.scale = ACT[n].sc; S2(p, UG[gi]); face(p, -6, 16, .7); if (t < T.fr) { p.armR = [-1.4, .1]; return huh(p); } return t > T.sea ? joy(p, n, t, k) : wave(p, t, k); }
  if (fi < 0 && n !== 'steve') return OFF; if (fi >= 0) p.scale = .94; const A = fi < 0 ? [2, 14.5] : UF[fi], u = clamp(seg(t, T.under - .3 + (fi + 1) * .05, T.fr + 1 + (fi + 1) * .05), 0, 1), v = ss(u); p.x = lerp(A[0] - 14, A[0], v); p.z = A[1]; p.y = lerp(30, 0, v); if (u < 1) { p.lean = .7 * (1 - v); p.ry = .9; return swim(p, t, k); } p.ry = .6; if (fi < 0) { p.ry = PI / 2 - .3; if (t < T.sea) { p.armR = [-1.5, .1]; return p; } p.armR = [-1.5 + .25 * Math.sin(t * 12), -.1]; return p; } return t > T.sea ? joy(p, n, t, k) : wave(p, t, k);
}
// ---- lava versus sea
const VL = { ricky: [-8, 15], john: [-14, 16.5], pa: [-20, 11], ma: [-26.5, 13], gpa: [-33, 11], kid1: [-20.5, 18.5], kid2: [-27.5, 19], bab1: [-15.5, 20.5], m1: [-34, 18.5], m2: [-24, 21.5], m3: [-31, 22.5], m4: [-11, 21] }, VR = { steve: [8, 15], g1: [15, 11], g2: [22, 13], g3: [29, 11], g4: [36, 14], g5: [16, 18.5], g6: [24, 19.5], f0: [12, 7], f1: [18.5, 6], f2: [25.5, 6.5], f3: [32, 5.5], f4: [38, 8] };
function vsP(p, n, t, k) {
  const l = n in VL, r = n in VR; if (!l && !r) return OFF; if (ACT[n].sc) p.scale = ACT[n].sc; S2(p, l ? VL[n] : VR[n]); p.ry = l ? .35 : -.35; const mini = MIN.includes(n);
  if (t < T.lavaf) return n === 'ricky' || n === 'steve' ? (p.armR = [-2.7, .1], p.armL = [-1, .5], p) : p; if (t < T.seaf) return l ? (mini ? joyM(p, t, k) : joy(p, n, t, k)) : p; if (t < T.opp) return r ? joy(p, n, t, k) : p;
  if (t < PP[30]) { p.ry *= 2.6; if (t < T.lava - .1) return crossed(p); if (l && t < T.vsea || r && t > T.vsea) { p.y = 1.6 * pulse(t, l ? T.lava : T.vsea, .4); p.armL = p.armR = [-2.7, .5]; return p; } p.lean = .1; p.armL = p.armR = [-1.4, -.2]; return p; }
  if (n === 'steve') { if (t < T.know) { p.ry = -.1; const s = Math.floor((t - T.strong) * 2.4) % 2; p.armL = p.armR = s ? [-2.6, 1.1] : [-1.9, 1.35]; p.y = .5 * Math.abs(Math.sin(t * 7)); return p; } if (t < T.team) { p.ry = -.1; p.look = Math.sin(t * 4) * .6; return huh(p); } p.ry = -.9; return huh(p); }
  if (l && t > T.nfr) { p.ry = .25; if (n === 'ricky') { if (t > T.team) { p.armR = [-2.95, .1]; p.armL = [-.5, .95]; p.y = .6 * Math.abs(Math.sin(t * 5)); return p; } return clap(p, t, k); } return mini ? joyM(p, t, k) : joy(p, n, t, k); } return p;
}
// ---- the poster room
function roomP(p, n, t, k) {
  const A = PP[10]; if (n === 'steve') { if (t < A) { if (t < T.lucky) { S2(p, [18, 13]); p.ry = -.75; if (t < T.none) { p.nod = .1; return crossed(p); } p.ry = -.1; p.nod = .4; p.armL = p.armR = [-.1, .05]; p.look = Math.sin(t * 2) * .3; return p; } S2(p, [30, 13]); if (t < PP[9]) { p.ry = .05; return joyM(p, t, k); } p.ry = t < T.poster - .1 ? .3 : .2; if (t < T.poster) { p.armR = [-2.4, .5]; return p; } return champ(p); } S2(p, [33, 13]); if (t < PP[32]) { p.ry = -.1; return t < T.watch ? huh(p) : t < T.s2 ? wave(p, t, k) : cheerA(p, t, k); } p.ry = t > T.more && t < PP[33] ? -1 : -.15; return t > PP[33] ? wave(p, t, k) : t > T.about ? huh(p) : p; }
  if (n === 'ricky') { if (t < A) { if (t > PP[9]) return OFF; S2(p, [-22, 11]); p.ry = .4; return t > T.lucky ? clap(p, t, k) : p; } S2(p, [2, 14]); if (t < PP[32]) { p.x = 14; p.z = 12; p.ry = .4; return huh(p); } if (t < T.more) { p.ry = .05; return cheerA(p, t, k); } if (t < PP[33]) { p.ry = -.35; p.armR = [-2.5, .5]; p.armL = [-.5, .95]; if (t > T.about) return champ(p); return p; } p.ry = 0; return wave(p, t, k); }
  if (t > A && (n === 'john' || n === 'm1' || n === 'm2' || n === 'g5')) { const X = { john: [-8, 14], m1: [-14, 17], m2: [8.5, 18.5], g5: [40, 15.5] }[n]; if (ACT[n].sc) p.scale = ACT[n].sc; S2(p, X); return t > PP[33] || t > T.about ? joy(p, n, t, k) : t > PP[32] ? clap(p, t, k) : p; } return OFF;
}
// ---- John City and the lie detector
const HOT = [-6.5, 20], CREW = ['alyssa', 'buff', 'wicky'], CM = { alyssa: [MX - 13, 17], buff: [MX + 17, 15], wicky: [MX + 9, 20], jack: [MX + 24, 17], josh: [MX - 6, 19.5], ricky: [MX - .5, 16], john: [MX + 4, 18] }, CD = { alyssa: [-24, 17], buff: [25.5, 16], wicky: [-33, 15], john: [19, 20] };
const watch = (p, n, t, k) => { if (inn(t, T.truth, PP[5])) return joy(p, n, t, k); if (inn(t, T.beingj, T.beingj + 1.6) || inn(t, T.being, PP[7])) return n === 'buff' ? crossed(p) : huh(p); if (t > T.wait && t < T.same + 1.2) { p.y = 1.3 * pulse(t, T.wait, .4); return huh(p); } return p; };
const silly = (p, t, x) => { const u = (t - x) * 2.2, i = Math.floor(u) % 4; p.y = 1.2 * Math.abs(Math.sin((u % 1) * PI)); if (i === 0) return champ(p); if (i === 1) { p.armL = p.armR = [-1.2, 1.2]; p.ry = -.4; return p; } if (i === 2) { p.armL = [-2.85, .2]; p.armR = [-.5, .95]; p.ry = .5; return p; } p.armL = p.armR = [-2.6, .7]; return p; };
function cityP(p, n, t, k) {
  if (n === 'steve' || !(n in CM)) return OFF; if (t < T.jack - .15) { S2(p, CM[n]); if (t < T.gone - .2) { face(p, MX, 4, .6); return p; } p.ry = n === 'jack' ? -.4 : .1; return n === 'jack' ? huh(p) : scared(p, t, k); }
  if (CREW.includes(n) || n === 'john') { S2(p, CD[n]); face(p, 0, 20, .7); return watch(p, n, t, k); }
  if (n === 'ricky') { S2(p, [12.5, 20]); face(p, ...HOT, .65); if (inn(t, T.q - .2, T.no - .2) || inn(t, T.s10, T.s10 + 1.6)) { p.armR = [-1.65, -.35]; p.lean = .1; return p; } if (inn(t, T.wait, PP[7])) { p.y = 1.5 * pulse(t, T.wait, .4); return huh(p); } if (t > PP[7]) { S2(p, [7, 24.5]); p.ry = 0; if (t < T.notst) { p.look = Math.sin(t * 15) * .5; p.armL = p.armR = [-1.4 + .3 * Math.sin(t * 15), .3]; return p; } if (t < T.mwait) { p.armR = [-2.5, -.2]; p.armL = [-.5, .9]; return p; } return wave(p, t, k); } return t > T.truth && t < PP[5] ? cheerA(p, t, k) : p; }
  const jk = n === 'jack', seat = t < PP[5] ? jk : !jk; if (seat) S2(p, HOT); else S2(p, jk ? [-15, 18] : [-13.5, 13]); if (t > PP[7]) { S2(p, jk ? [-15, 18] : HOT); return t > T.mwait ? wave(p, t, k) : huh(p); } p.ry = seat ? .18 : .5;
  if (jk) { if (t < T.q) { p.look = Math.sin(t * 4) * .3; return t > T.det ? p : wave(p, t, k); } if (t < T.no) { p.look = Math.sin(t * 5) * .3; return p; } if (t < T.never) { p.look = Math.sin(t * 16) * .55; p.armL = p.armR = [-1.3, .8]; return p; } if (t < T.home) { p.armR = [-2.4, -.3]; p.armL = [-.3, .2]; p.look = Math.sin(t * 12) * .35; return p; } if (t < PP[4]) { p.armR = [-1.2, 1]; p.armL = [-1, -.7]; p.nod = .1 * Math.sin(t * 9); return p; } if (t < PP[5]) return t > T.truth ? cheerA(p, t, k) : (p.armL = p.armR = [-.5 + Math.sin(t * 18) * .05, .3], p); if (t > T.being) return silly(p, t, T.being); return t > T.same ? (p.y = 1.3 * pulse(t, T.same, .4), wave(p, t, k)) : p; }
  if (t < PP[5]) return p; if (t < T.s10) return wave(p, t, k); if (t < T.beingj) { p.look = Math.sin(t * 5) * .3; return huh(p); } if (t < PP[6]) return silly(p, t, T.beingj); return huh(p);
}
const PLP = { wild: wildP, vill: villP, haw: hawP, paris: parisP, dub: dubP, dsea: dseaP, ny: nyP, lon: lonP, egy: egyP, under: underP, vs: vsP, room: roomP, city: cityP };
function actorPose(n, t, pl_) { const A = ACT[n], k = A.k; const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25; if ((n === 'steve' || TEN.includes(n) && pl_ === 'lon') && gone(t)) return OFF; return PLP[pl_](p, n, t, k); }
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return (f.arms[i].hand).localToWorld(V(0, dy, 0)); };

// ============ state ============
const LOOK = { wild: ['#fff0d0', 2.8, 2.5, .55, .5], vill: ['#fff4e0', 2.8, 2.6, .55, .5], haw: ['#fff4e0', 2.8, 2.6, .55, .5], paris: ['#ffe4c8', 2.6, 2.5, .55, .5], dub: ['#fff4d8', 2.9, 2.5, .55, .5], dsea: ['#fff4e0', 2.8, 2.7, .6, .5], ny: ['#f4f4ff', 2.6, 2.6, .55, .5], lon: ['#eef4ff', 2.6, 2.6, .55, .5], egy: ['#ffeac0', 2.9, 2.5, .55, .5], under: ['#a8e0ff', 2.0, 2.2, .5, .4], vs: ['#fff0e8', 2.4, 2.4, .5, .5], room: ['#ffe8d0', 2.3, 2.4, .5, .6], city: ['#fff4e0', 2.8, 2.6, .55, .55] };
const verdict = t => t < T.det ? 0 : t < T.truth - 1.3 || t > PP[5] ? 1 : t < T.truth ? Math.floor(t * 5) % 2 ? 3 : 2 : 2;
const ringAt = (t0, i) => { // where the teleport rings are
  if (i) { for (const [a, b, f] of THR) if (inn(t0, b - .4, b + .05)) return [f[0], f[1], up(t0, b - .4, b - .15)]; if (inn(t0, PP[27] - .4, PP[27])) return [0, 14, 1]; } else { if (inn(t0, T.tele - .02, T.tele + .9)) return [...HB, 1 - up(t0, T.tele + .4, T.tele + .9)]; for (const k in ARR) { const [x, X, Z] = ARR[k]; if (inn(t0, x, x + 1)) return [X, Z, 1 - up(t0, x + .5, x + 1)]; } } return null; };
function state(t0) {
  const t = q(t0), st = shotAt(t0), P_ = pl(t0), [kc, ki, so, env, hl] = LOOK[P_], in_ = k => P_ === k;
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = so; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl); deepS.visible = in_('under') || in_('room'); dusk.visible = in_('paris') || in_('egy'); day.visible = !deepS.visible && !dusk.visible; for (const k in WORLD) WORLD[k].visible = k === P_; DESK.forEach(o => o.visible = false);
  if (in_('wild')) { const cr = t0 > PP[10]; logT.visible = cr; rockF.visible = cr; wildG.children.forEach(o => { if (o.position.x === -27) o.visible = !cr; }); logT.logs.forEach((l, i) => l.visible = !(i < 3 && t0 > HITL[i])); const fall = t0 > HITL[2] ? 1 : 0; void fall; const sk = HITL.reduce((a, x) => a + pulse(t0, x, .2), 0); logT.rotation.z = .03 * sk; dropL.forEach((l, i) => { const x = HITL[i], u = clamp(seg(t0, x, x + .4), 0, 1), v = clamp(seg(t0, T.plank - .3, T.plank), 0, 1); l.visible = cr && t0 > x && v < 1; l.position.set(lerp(TX0 + 1, TX0 + 5 + i * 2.2, u), Math.sin(u * PI) * 5, lerp(TZ0 + 2, 10 + (i % 2) * 2, u)); l.scale.setScalar(.6 * (1 - v)+.001); l.rotation.y = t0 * 2 + i; }); planks.visible = t0 > T.plank; planks.scale.setScalar(Math.max(.01, eo(clamp(seg(t0, T.plank, T.plank + .3), 0, 1)))); table.visible = t0 > T.table; table.scale.setScalar(Math.max(.01, eo(clamp(seg(t0, T.table, T.table + .3), 0, 1)))); rockF.bl.forEach(b => { const o = [7, 4, 5, 8, 3, 6, 9].indexOf(b.k); b.visible = !(o >= 0 && t0 > MIN0[o]); }); }
  if (in_('vill')) { pile.set(t0 < T.many - .3 ? 0 : t0 > T.haw ? 1 : up(t0, T.many - .3, T.many + .9)); pile.visible = t0 > T.many - .4; counterD.set(inn(t0, T.dia64, PP[14]) ? up(t0, T.dia64, T.dia64 + .6) : 0); dugs.forEach((d, i) => d.visible = !(t0 > PP[14] + (i + .6) / 8 * (T.back - PP[14]))); dugs.forEach(d => { d.scale.setScalar(1); d.rotation.y = 0; }); }
  if (in_('haw')) haw.set(t0); if (in_('paris')) parisG.wv(t0); if (in_('dub')) { dub.set(t0); nugs.n.forEach((m, i) => m.visible = t0 < T.mmm + .45 + i * .9); cup.set(t0); cup.visible = t0 < T.coffee; } if (in_('ny')) nyG.set(t0); if (in_('lon')) { lonG.set(t0); dums.forEach((d, i) => { const h = GR.filter((x, j) => (j % 2 ? 1 : 0) === i).reduce((a, x) => a + (t0 > x ? Math.exp(-(t0 - x) * 7) * Math.sin((t0 - x) * 28) : 0), 0); d.rotation.z = h * .35 * (i ? 1 : -1); d.visible = t0 < T.ten - .1; }); } if (in_('egy')) egy.set(t0); if (in_('under')) { seaG.set(t0, 0); } if (in_('vs')) vsG.set(t0);
  if (in_('dsea')) { dsea.set(t0); const sky = t0 < PP[22]; rig.visible = sky; ski.visible = !sky; if (sky) { const [x, y, z] = skyPos(t); rig.position.set(x, y - .1, z); rig.rotation.set(0, .5, skyRoll(t)); } const x = SKX(t); ski.position.set(x, .1 + Math.sin(t * 5) * .35, 7); ski.rotation.set(-.1 + Math.sin(t * 5 + 1) * .07, PI / 2 - .12, 0); dols.forEach((d, i) => { const a = (t0 - T.dol + .5) / 1.5 + i * .27, u = a % 1, on = !sky && a > 0; d.visible = on; const X = SKX(t0) + [8, 15, -9, -2][i] + (u - .5) * 12, h = Math.sin(u * PI); d.position.set(X, -3.4 + h * 11, [1, 12, 0, -5][i]); d.rotation.set(-Math.cos(u * PI) * .95, PI / 2, 0); d.scale.setScalar(1.15); }); }
  if (in_('room')) { const k = t0 > PP[10] ? 1 : eo(clamp(seg(t0, T.poster - .1, T.poster + .25), 0, 1)); room.poster.visible = k > .01; room.poster.scale.setScalar(Math.max(.01, k)); room.empty.visible = k < .5; }
  if (in_('city')) { market.visible = true; const dk = eo(clamp(seg(t0, T.det - .4, T.det), 0, 1)); detS.visible = t0 > T.det - .4; detS.scale.setScalar(Math.max(.01, dk)); det.set(t0, verdict(t0)); }
  // what he wears and holds
  const hero = t0 < PP[2] || t0 > T.dsword; armr.set(t0 < PP[2] || t0 > T.armor, t0 < PP[2] || t0 > T.armor + .35); pack.visible = in_('wild') && t0 > PP[2]; woodS.visible = in_('wild') && inn(t0, T.swords - .05, T.mine - .1); pickW.visible = in_('wild') && inn(t0, T.mine - .1, T.villin); dirtH.visible = in_('vill') && (inn(t0, PP[13], T.dia64 - .6) || inn(t0, PP[14] + .3, T.many - .5)); pickD.visible = in_('vill') && inn(t0, T.dpick, T.daxe); axeD.visible = in_('vill') && inn(t0, T.daxe, T.off); const pt = THR.find(x => inn(t0, x[0] - .9, x[0])); pearlH.visible = !!pt; const uN = (t - T.mmm) % .9 / .9; nugH.visible = in_('dub') && inn(t0, T.mmm, PP[21]) && uN < .5; cupH.visible = in_('dub') && inn(t0, T.coffee, T.thr[3] - .9);
  diaS.visible = hero && !pickD.visible && !axeD.visible && !pt && (t0 < PP[2] || in_('vill') || in_('haw') && inn(t0, PP[17] - .1, T.pearls) || in_('paris') && t0 > T.paris + 2.2 && t0 < PP[19] || in_('lon') && t0 > T.lon + 2 || in_('vs')); diaS.rotation.x = t0 < T.title[1] || in_('vill') && t0 < T.off || in_('paris') || in_('lon') && inn(t0, T.lon + 2, PP[26]) || in_('lon') && t0 > T.good && t0 < T.good + 2.2 ? PI + .15 : PI / 2 + .25; [pickD, axeD].forEach(m => m.rotation.x = PI + .1); woodS.rotation.x = PI + .15; crownC.visible = true; for (const n in bubs) bubs[n].visible = in_('under'); fSw.forEach(w => w.visible = in_('lon') && t0 > T.good - .3 || in_('vs')); [nugH, cupH].forEach(() => 0);
  Object.entries(ACT).forEach(([n, a]) => { const r = actorPose(n, t, P_); a.f.pose({ ...W3(r), t: t0, blink: r.blink || blink(t, a.k) }); if (a.f.tick) a.f.tick(t0); if (a.f.stone) a.f.stone(0); }); ACT.josh.f.coat.visible = ACT.josh.f.gog.visible = true; GUA.forEach(n => ACT[n].f.tri.visible = !in_('room'));
  // pearls
  { pearl.visible = false; THR.forEach(([a, b, f, g_], i) => { if (!inn(t0, a, i ? b : b + .02)) return; const end = i ? a + .7 : b - .05, u = clamp(seg(t0, a, end), 0, 1), A = N(f[0] + 1.6, f[1] + .8, 8), B = N(g_[0], g_[1], i ? 24 : .9); pearl.visible = true; pearl.position.copy(arc(A, B, u, i ? 3 : 11)); pearl.rotation.y = t0 * 9; }); pearlsG.forEach((p, i) => { const x = T.hit[i] + .15, on = in_('haw') && inn(t0, x, T.thr[0] - .95); p.visible = on; if (!on) return; const u = clamp(seg(t0, x, x + .4), 0, 1), v = up(t0, T.pearls, T.pearls + .5), a = i / 3 * PI * 2 + t0 * 1.5, A = V(EP[i][0], 0, EP[i][1]), X = lerp(A.x, -1 + Math.cos(a) * 5, v), Z = lerp(A.z + 1, 13 + Math.sin(a) * 3, v), Y = lerp(1.2 + Math.sin(u * PI) * 5, 10.4, v); p.position.copy(N(X, Z, Y)); p.rotation.y = t0 * 4; }); }
  rings.forEach((r, i) => { const v = ringAt(t0, i); if (!v) { r.visible = false; return; } r.position.copy(N(v[0], v[1])); r.set(t0, v[2]); });
  // the trade: one piece of dirt goes over, diamonds come back
  { const a = T.dirt1 + .9, u = seg(t0, a, a + .5), b = T.back + .5, bi = Math.floor((t0 - (T.many - 1.3)) / .16), on = in_('vill'); dirtF.visible = false; if (on && u > 0 && u < 1) { dirtF.visible = true; dirtF.position.copy(arc(N(5.5, 13, 5), N(12, 8, 5), u, 3)); } void b; if (on && inn(t0, T.many - 1.3, T.many)) { const v = ((t0 - (T.many - 1.3)) % .16) / .16; void bi; dirtF.visible = true; dirtF.position.copy(arc(N(5.5, 13, 5), N(12, 8, 5), v, 2)); } dFly.forEach((d, i) => { const x = T.many - .7 + i * .11, y = T.dia64 + i * .06, w1 = clamp(seg(t0, x, x + .55), 0, 1), w2 = clamp(seg(t0, y, y + .5), 0, 1); d.visible = on && (w1 > 0 && w1 < 1 || w2 > 0 && w2 < 1); if (!d.visible) return; if (w2 > 0 && w2 < 1) d.position.copy(arc(N(12, 6, 8), N(13 + (i % 4), 8.4, 5), w2, 5)); else d.position.copy(arc(N(12, 7, 6), N(-13 + (i % 5 - 2) * 1.4, 13, 2), w1, 9)); d.rotation.y = t0 * 8 + i; }); }
  { slash.visible = false; const L_ = in_('haw') ? T.hit.map((x, i) => [x, EP[i][0], EP[i][1]]) : in_('lon') ? GR.map((x, i) => [x, i % 2 ? 26 : -26, 8]) : []; const s = L_.find(x => inn(t0, x[0] - .06, x[0] + .16)); if (s) { const u = seg(t0, s[0] - .06, s[0] + .16); slash.visible = true; slash.position.copy(N(s[1], s[2] + 1.5, 5.4)); slash.rotation.set(0, 0, lerp(1.2, -1.2, u)); slash.scale.setScalar(.62); slash.fade(1 - u); } stars.visible = in_('wild') && inn(t0, T.spawn + .6, T.spawn + 1.9); if (stars.visible) { stars.position.copy(N(0, 14, 9.6)); stars.rotation.y = t0 * 5; } }
  // splashes, spray, bubbles
  { const on = in_('egy') && t0 > T.jump || in_('dsea') && t0 > PP[22] || in_('under') || in_('dsea'); drops.visible = on; if (on) for (let i = 0; i < DN; i++) { const h1 = hash(i * 3 + 2), h2 = hash(i * 7 + 9); if (in_('egy')) { const j = i % 11, x0 = (j ? JT(j - 1) : T.jump) + .75, u = seg(t0, x0, x0 + .8), A = j ? EF[j - 1] : [0, 7], a = h1 * PI * 2; setI(drops, i, N(A[0] * 1.05 + Math.cos(a) * 7 * u, 21 + Math.sin(a) * 5 * u, -1 + 15 * h2 * u - 18 * u * u), u > 0 && u < 1 ? 1.1 * (1 - u) : 0); } else if (in_('dsea')) { if (t0 < PP[22]) { setI(drops, i, V(0, -900, 0), 0); continue; } const u = (t0 * (1.2 + h1) + h2) % 1, x = SKX(t0); setI(drops, i, N(x - 5 - u * 16, 7 + (h1 - .5) * (3 + 12 * u), Math.sin(u * PI) * (2 + 4 * h2)), 1.0 * (1 - u)); } else { const u = (t0 * (.3 + h1 * .3) + h2) % 1; setI(drops, i, N(-36 + h1 * 74, 6 + h2 * 16, u * 34), .55 * Math.sin(u * PI)); } } drops.instanceMatrix.needsUpdate = true; }
  { const R = ACT.ricky.f.root.position, S = ACT.steve.f.root.position; auraR.set(t0, in_('vs') && t0 > T.team ? .55 : 0); auraR.position.copy(R).add(V(0, 4.5, 0)); auraS.set(t0, in_('vs') && inn(t0, T.strong, T.know) ? .5 : in_('vill') && inn(t0, T.armor, T.armor + 1.2) ? .5 : in_('lon') && inn(t0, PP[26], T.ten - .1) ? .25 + .3 * up(t0, PP[26], T.ten - .1) : 0); auraS.position.copy(S).add(V(0, 4.5, 0)); }
  { const CT = [[T.lucky, 'room', 26], [T.good + 2.3, 'lon', 0], [T.about + .3, 'room', 0]]; blasts.forEach((b, i) => b.update(t0, in_(CT[i][1]) ? CT[i][0] : 1e9, 0, Nc(CT[i][2], 4, 12), V(0, 1.05, 0))); }
  { let c = '#fff0d8', v = 120, p = Nc(0, 18, 34); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (in_('city')) F(T.truth, PP[5], '#a8ffb0', 170, Nc(2, 16, 34)); if (in_('under')) { c = '#a8e8ff'; v = 220; } for (const k in ARR) { const [x, X, Z] = ARR[k]; F(x, x + .5, '#c08aff', 320, Nc(X, 9, Z + 8)); } F(T.tele, T.tele + .5, '#c08aff', 320, Nc(HB[0], 9, HB[1] + 8)); if (in_('vill')) F(T.many, T.armor, '#8af0ff', 150, Nc(-4, 12, 22)); if (in_('vs')) F(T.lava, T.vsea, '#ff8a3a', 420, Nc(-20, 16, 26)), F(T.vsea, PP[30], '#5ac8ff', 420, Nc(20, 16, 26)); fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.spawn + .6, N(0, 14, .5), 26, '#d8c8a0', 2); HITL.forEach(x => pf(x, N(TX0 + 1, TZ0 + 1.6, 4), 14, '#b07a42', 1.4)); pf(T.plank, N(-3, 13, 1), 16, '#e8c088', 1.4); pf(T.table, N(5, 9, 2), 20, '#ffffff', 1.6); pf(T.swords, N(3, 11, 6), 14, '#ffffff', 1.3); MIN0.forEach((x, i) => pf(x, N(21 + (i % 3 - 1) * 2.4, 1, 4), 14, ['#aab0b8', '#ffd23a', '#7ff0ff'][i % 3], 1.4));
  for (let i = 0; i < 8; i++) pf(PP[14] + (i + .6) / 8 * (T.back - PP[14]), N(-30 + (i % 4) * 3, 14 + Math.floor(i / 4) * 3, 1), 9, '#8a5a33', 1.1); pf(T.dia64, N(13, 8, 6), 20, '#7ff0ff', 1.6); pf(T.many + .1, N(-13, 13, 3), 34, '#7ff0ff', 2.2); [T.armor, T.armor + .35, T.dsword, T.dpick, T.daxe].forEach(x => pf(x, N(-4, 17.5, 6), 22, '#aef6ff', 1.8)); [0, .3, .6, .9].forEach(d => pf(T.off + d + .1, N(-4 + d * 17, 18, .5), 8, '#e8d8b0', 1.4));
  T.hit.forEach((x, i) => { pf(x, N(...EP[i], 7), 26, '#b06aff', 2); pf(x + .1, N(...EP[i], 4), 16, '#2a2436', 1.7); }); THR.forEach(([a, b, f], i) => { pf(b - .12, N(...f, 4), 26, '#b06aff', 1.9); }); pf(T.tele, N(...HB, 4), 34, '#8affe0', 2); Object.values(ARR).forEach(([x, X, Z]) => { pf(x + .02, N(X, Z, 6), 34, '#b06aff', 2.2); pf(x + .5, N(X, Z, .5), 16, '#ffffff', 1.5); });
  [0, 1, 2].forEach(i => pf(T.mmm + .45 + i * .9, N(-44, 17.4, 5.6), 4, '#e8a83a', .3)); GR.forEach((x, i) => pf(x, N(i % 2 ? 26 : -26, 7, 6), 16, ['#ffd23a', '#7ff0ff', '#ff6ad0'][i % 3], 1.7)); TEN.forEach((n, i) => pf(FT(i), N(...LF[i], 3), 14, RC8[i % 7], 1.5)); TEN.forEach((n, i) => pf(JT(i) + .8, N(EF[i][0] * 1.05, 22, -.6), 14, '#d8f6ff', 1.9)); pf(T.jump + .8, N(0, 22, -.6), 26, '#d8f6ff', 2.4);
  pf(T.poster, N(46, -16, 21), 40, '#ffd23a', 3); pf(T.lava, N(-20, 14, 8), 30, '#ff8a2a', 2.6); pf(T.vsea, N(20, 14, 8), 30, '#8adcff', 2.6); pf(T.team, N(-8, 15, 6), 26, '#ffb04a', 2);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; }, c3 = a => Nc(...a), Q = (p0, p1, l0, l1, f, fc, ap, sp) => S(c3(p0), c3(p1), c3(l0), c3(l1), f, c3(fc), ap, sp);
  switch (name) {
    case 'open': Q([-9, 8, 46], [0, 6.4, 34], [-5, 9, 0], [-1, 8.6, 10], 52, [-1, 5, 14], 2.6, 90); break;
    case 'market': Q([MX - 12, 11, 48], [MX + 4, 9.4, 46], [MX - 4, 7, 4], [MX + 2, 7, 5], 54, [MX, 5, 12], 2.8, 84); break;
    case 'det': Q([3, 9.6, 48], [-1, 9, 43], [2, 6, 18], [-1, 6, 18], 50, [-2, 5.6, 20], 4, 56); shake = sk([T.det], .25, .6); break;
    case 'ask': Q([4, 9.4, 46], [3.4, 9.2, 44], [3, 6, 18], [3, 6, 18], 48, [2, 5.6, 20], 4, 54); break;
    case 'jno': Q([-2, 8.4, 43], [-4, 7.6, 37], [-4, 6.4, 18], [-5.6, 6.4, 19], 46, [-6, 5.8, 20], 4.6, 48); break;
    case 'verd': Q([4, 9.4, 45], [0, 8.8, 39], [2, 6.6, 18], [.4, 6.8, 20], 48, [0, 6, 21], 4.4, 54); break;
    case 'josh': Q([3, 9.4, 47], [2, 9, 43], [1.6, 6.2, 18], [1.2, 6.2, 18], 50, [0, 5.6, 20], 4, 56); break;
    case 'joshb': Q([-3, 7.8, 41], [-5, 7.2, 35], [-5, 6.8, 17], [-6.4, 6.8, 18], 48, [-6.5, 6, 20], 4.6, 48); break;
    case 'same': Q([-2, 9, 50], [-3, 8.8, 47], [-3, 6.8, 17], [-3.6, 6.8, 17], 50, [-5, 6, 19], 3.6, 62); break;
    case 'jackb': Q([-11, 7.8, 41], [-12, 7.4, 37], [-12.6, 6.8, 16], [-13, 6.8, 17], 50, [-13, 6, 19], 4.2, 50); break;
    case 'nono': Q([7, 7.6, 47], [7, 7.2, 41], [6, 6.6, 20], [6.6, 6.6, 22], 48, [7, 6, 24], 4.4, 48); shake = sk([T.nono], .5, .5); break;
    case 'mwait': Q([2, 9, 50], [0, 10.4, 56], [2, 6.8, 18], [0, 7.4, 16], 52, [2, 6, 21], 3.2, 78); break;
    case 'jeal': Q([2, 11, 46], [9, 8.6, 38], [0, 12, -8], [10, 8, 4], 56, [10, 8, 4], 2.4, 90); break;
    case 'lucky': Q([28, 7.6, 36], [30, 8.4, 40], [29, 7.6, 8], [31, 9, 2], 52, [30, 7, 12], 3.4, 64); break;
    case 'poster': Q([36, 10, 44], [38, 11, 41], [38, 9.4, -4], [40, 10.6, -8], 54, [38, 14, -4], 2.6, 72); shake = sk([T.poster], .3, .7); break;
    case 'walk': Q([-6, 8, 44], [4, 7, 42], [0, 8, 0], [0, 7.4, 8], 52, [0, 5, 8], 2.6, 84); break;
    case 'create': Q([0, 12, 50], [0, 12, 48], [0, 12, 0], [0, 12, 0], 54, [0, 8, 5], 2.4, 90); break;
    case 'spawn': Q([5, 8, 46], [0, 15, 60], [0, 9, 8], [0, 9, 0], 54, [0, 5, 14], 2.6, 96); shake = sk([T.spawn + .6], .3, 1); break;
    case 'logs': Q([-2, 9, 42], [-6, 8.6, 38], [-9, 7.6, 4], [-11.5, 7.8, 4], 52, [-11, 6, 8], 3.2, 66); shake = sk(HITL, .12, .6); break;
    case 'craft': Q([3, 9, 40], [2, 8, 34], [.6, 5.6, 9], [1.4, 5.6, 9], 50, [1, 5, 10], 4, 52); break;
    case 'mine': Q([14, 9, 38], [17, 8.6, 33], [22, 7.2, 0], [23, 7, 0], 54, [22, 6, 4], 3.4, 60); shake = sk(MIN0, .12, .5); break;
    case 'vill': Q([-12, 9, 52], [0, 10, 54], [-4, 8, 6], [0, 8.4, -4], 56, [-4, 6, 12], 2, 110); break;
    case 'trade': Q([3, 8.6, 44], [5, 8.2, 38], [7.6, 7.2, 6], [8, 7, 8], 50, [11, 6, 10], 3.8, 58); break;
    case 'deal': Q([7, 8.2, 38], [8, 8, 35], [7.8, 6.8, 9], [8.2, 6.6, 8], 50, [11, 5.6, 11], 4, 52); break;
    case 'grab': Q([-20, 8, 44], [-22, 7.4, 39], [-24, 5, 14], [-25, 4.6, 15], 50, [-25, 4, 16], 3.8, 58); break;
    case 'back': Q([-6, 8.4, 48], [2, 8.6, 46], [-4, 7, 10], [7, 6.8, 9], 54, [2, 5, 14], 3, 80); break;
    case 'pile': Q([-1, 8.6, 46], [-3, 8, 42], [0, 6.2, 9], [-2, 5.8, 11], 52, [0, 5, 14], 3.4, 66); break;
    case 'armor': Q([-6, 7, 44], [-4.6, 6.6, 37], [-4, 6.8, 15], [-4, 7, 16], 46, [-4, 6, 17.5], 4.8, 44); break;
    case 'tools': Q([1, 7.4, 40], [0, 7.2, 37], [-3, 7.4, 15], [-3, 7.6, 16], 48, [-4, 6, 17.5], 4.6, 46); break;
    case 'off': Q([4, 9, 50], [16, 9.4, 52], [2, 7, 12], [22, 7.6, 12], 54, [10, 5, 19], 2.8, 84); break;
    case 'maui': Q([-10, 12, 54], [0, 9, 46], [2, 13, -10], [1, 10.6, -2], 56, [0, 8, 6], 2, 110); break;
    case 'ender': Q([-8, 9, 44], [0, 9, 44], [-7, 7.4, 8], [0, 7.4, 8], 54, [-3, 6, 12], 3, 76); shake = sk(T.hit, .15, .9); break;
    case 'pearls': Q([-1, 8.6, 38], [-1, 8.2, 34], [-1, 8, 10], [-1, 8.4, 11], 50, [-1, 7, 13], 4, 52); break;
    case 'throw': Q([4, 9.6, 48], [9, 9.2, 46], [4, 7.8, 8], [10, 7.8, 8], 54, [8, 6, 13], 3, 78); shake = sk([T.tele], .2, .7); break;
    case 'thr1': Q([22, 8, 43], [23, 9, 43], [22, 8.6, 8], [24, 11, 6], 52, [21, 6, 13], 3.6, 60); break;
    case 'paris': Q([2, 5.6, 46], [0, 6.4, 50], [3, 17, -20], [2, 21, -30], 60, [4, 14, -10], 1.6, 130); break;
    case 'paris2': Q([9, 7.4, 42], [8, 7, 37], [5, 8.6, 6], [5.6, 8.4, 8], 50, [6, 6, 14], 3.4, 60); break;
    case 'thr2': Q([8, 8, 45], [9, 8.6, 45], [8, 9.6, 8], [10, 11.4, 6], 52, [7, 6, 15], 3.4, 62); break;
    case 'dubai': Q([-6, 7, 48], [4, 8.4, 54], [0, 16, -20], [0, 25, -40], 60, [0, 12, -8], 1.6, 140); break;
    case 'mcd': Q([-34, 9.4, 46], [-38, 9, 42], [-42, 8.6, 2], [-43, 8.4, 3], 54, [-43, 7, 10], 3, 70); break;
    case 'nug': Q([-41, 7.6, 34], [-42.6, 7, 28.5], [-45, 5.8, 11], [-45, 5.6, 12], 48, [-45, 5, 14], 4.8, 40); break;
    case 'sky': Q([-10, 90, 48], [2, 88, 46], [-14, 88, 0], [0, 86, 0], 56, [-8, 88, 5], 1.6, 120); break;
    case 'sky2': Q([14, 78, 40], [18, 80, 44], [8, 88, 4], [14, 84, 2], 56, [12, 86, 6], 1.6, 120); break;
    case 'jet': { const x = SKX(t); Q([x + 8, 6, 34], [x + 4, 7.4, 38], [x + 2, 8, 0], [x + 4, 9, 0], 54, [x, 5, 7], 2.2, 110); break; }
    case 'dol': { const x = SKX(t); Q([x + 4, 8, 42], [x + 1, 7.4, 38], [x + 4, 9, 0], [x + 3, 8.6, 0], 56, [x + 3, 5, 6], 2.2, 110); break; }
    case 'cof': Q([33, 9.4, 45], [38, 9, 42], [41, 8.6, 3], [43, 8.4, 3], 54, [43, 7, 10], 3, 70); break;
    case 'cof2': Q([46, 7.4, 35], [45, 7, 29], [43, 6.6, 12], [42.8, 6.6, 13], 48, [42.6, 5.4, 15], 4.6, 40); break;
    case 'thr3': Q([46, 8, 45], [47, 8.8, 46], [46, 9.4, 8], [48, 11.4, 6], 52, [45, 6, 17], 3.4, 62); break;
    case 'ny': Q([-6, 7, 44], [-5, 7.4, 45], [0, 10, 0], [2, 12, -6], 56, [0, 6, 14], 2.4, 90); break;
    case 'lib': Q([-10, 6, 45], [-4, 6.6, 48], [8, 17, -20], [8, 20, -26], 58, [6, 15, -12], 1.6, 130); break;
    case 'thr4': Q([1, 8, 44], [2, 8.6, 45], [2, 9.2, 8], [4, 11, 6], 52, [1, 6, 15], 3.4, 62); break;
    case 'lon': Q([2, 7, 46], [-3, 7.6, 51], [-4, 13, -10], [-7, 24, -30], 60, [-2, 10, 0], 1.6, 140); break;
    case 'grind': Q([-4, 9, 46], [3, 9.4, 44], [0, 7.4, 4], [0, 7.4, 4], 58, [0, 6, 7], 2.8, 80); shake = sk(GR, .1, .7); break;
    case 'ten': Q([0, 9.6, 48], [0, 10, 52], [0, 7, 8], [0, 7.4, 8], 56, [0, 6, 14], 2.6, 86); break;
    case 'good': Q([-6, 10.4, 52], [0, 9.6, 48], [0, 7.8, 8], [0, 7.8, 10], 56, [0, 6, 14], 2.6, 88); shake = sk([T.good + .5, T.good + .8], .4, .5); break;
    case 'egypt': Q([4, 9, 54], [0, 11, 56], [0, 9, -10], [0, 14, -20], 58, [0, 8, -4], 1.7, 130); break;
    case 'dive': Q([-7, 10, 56], [0, 11, 58], [0, 7, 4], [0, 5, 12], 58, [0, 4, 12], 2, 110); shake = sk([T.jump + .8], .6, .8); break;
    case 'under': Q([-20, 14, 54], [-8, 11, 52], [-14, 13, 0], [-4, 10, 4], 58, [-8, 8, 12], 2, 110); break;
    case 'sea': Q([4, 9, 48], [7, 9.4, 52], [5, 8, 6], [4, 10, 0], 56, [6, 6, 13], 2.4, 96); break;
    case 'vwide': Q([0, 9.6, 48], [0, 9.8, 50], [0, 9, 6], [0, 9, 6], 56, [0, 6, 14], 2.4, 96); break;
    case 'vlava': Q([-12, 9.4, 50], [-20, 9, 48], [-17, 8, 8], [-22, 8, 8], 56, [-18, 6, 14], 2.8, 84); break;
    case 'vsea': Q([14, 9.2, 48], [21, 9, 46], [18, 8.4, 6], [23, 8.4, 6], 56, [18, 6, 13], 2.8, 84); break;
    case 'opp': Q([0, 11, 58], [0, 10.4, 54], [0, 11, 0], [0, 10.4, 0], 60, [0, 7, 12], 1.9, 120); shake = sk([T.lava, T.vsea], .35, 1); break;
    case 'strong': Q([12, 7.4, 43], [10, 6.8, 38], [10, 7.6, 10], [9, 7.8, 12], 48, [9, 6, 15], 4, 54); break;
    case 'know': Q([6, 7.4, 40], [5, 7.2, 37], [8, 8.2, 12], [8, 8.4, 13], 48, [8, 6, 15], 4, 54); break;
    case 'nfr': Q([-14, 9, 48], [-20, 8.6, 45], [-18, 7.4, 8], [-22, 7, 10], 56, [-20, 6, 14], 2.8, 84); break;
    case 'team': Q([-6, 8, 50], [-12, 7.6, 44], [-12, 8.4, 8], [-14, 8.4, 9], 56, [-12, 6, 15], 3, 80); break;
    case 'what': Q([24, 10, 48], [26, 9.4, 45], [25, 8.6, 4], [27, 8.6, 4], 54, [26, 8, 8], 2.8, 74); break;
    case 's2': Q([36, 9.4, 44], [34, 10, 48], [36, 9, 2], [34, 9.6, 0], 52, [36, 8, 8], 3, 70); break;
    case 'next': Q([5, 8.4, 45], [2, 8.6, 43], [0, 7.4, 8], [0, 7.4, 8], 52, [1, 7, 12], 3, 68); break;
    case 'more': Q([-4, 11, 50], [-9, 15, 58], [-6, 12, -8], [-10, 14.6, -14], 58, [-10, 16, -10], 2, 84); break;
    case 'see': Q([12, 11, 54], [13, 12, 60], [13, 9, 2], [13, 11.6, -4], 56, [12, 8, 10], 2.2, 100); break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 1', 0, cy - 118 * sc);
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

// the trade: one piece of dirt for 64 diamonds
const dirtI = (x, y, s) => { g.fillStyle = '#8a5a33'; g.beginPath(); g.roundRect(x - s, y - s, s * 2, s * 2, 8); g.fill(); g.fillStyle = '#6a4326'; for (const [a, b] of [[-.5, -.4], [.3, -.5], [-.1, .2], [.5, .4], [-.6, .5]]) g.fillRect(x + a * s, y + b * s, s * .3, s * .3); }, diaI = (x, y, s) => { g.fillStyle = '#7ff0ff'; g.beginPath(); g.moveTo(x, y - s * 1.2); g.lineTo(x + s, y); g.lineTo(x, y + s * 1.2); g.lineTo(x - s, y); g.fill(); g.fillStyle = '#d8fbff'; g.beginPath(); g.moveTo(x, y - s * 1.2); g.lineTo(x + s * .4, y - .1 * s); g.lineTo(x - s * .4, y - .1 * s); g.fill(); };
function trade39(t) { const a = T.dirt1, b = PP[14] - .05; if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .2, (b - t) / .2), pop = x => eo(clamp((t - x) / .3, 0, 1)); g.save(); g.globalAlpha = al; g.translate(960, 175); pill35(-560, -110, 1120, 220, '#ffd23a'); g.save(); g.translate(-350, 0); g.scale(pop(a), pop(a)); dirtI(-60, 0, 50); txt('x 1', 60, 0, 84, '#fff'); g.restore(); txt('=', -80, 0, 110, '#ffd23a'); g.save(); g.translate(270, 0); const k = pop(T.dia64); g.scale(k, k); diaI(-120, 0, 54); txt('x 64', 60, 0, 104, '#7ff0ff'); g.restore(); if (k <= 0) txt('?', 250, 0, 120, '#fff'); g.restore(); }
function count39(t) { const a = T.many - .2, b = PP[15] - .05; if (inn(t, a, b)) { const n = Math.min(10, Math.ceil(clamp(seg(t, T.many - .1, T.many + 1.4), 0, 1) * 10)) * 64; g.save(); g.globalAlpha = Math.min(1, (t - a) / .2, (b - t) / .2); g.translate(1600, 130); pill35(-240, -80, 480, 160, '#7ff0ff'); diaI(-150, 0, 44); txt(String(n), 50, 4, 104, '#fff'); g.restore(); } }
// the "create new world" screen
function world39(t) { const a = PP[10], b = T.spawn; if (!inn(t, a, b)) return; g.save(); g.fillStyle = 'rgba(10,14,30,.55)'; g.fillRect(0, 0, W, H); g.translate(960, 420); const k = eo(clamp((t - a) / .3, 0, 1)); g.scale(k, k); pill35(-520, -270, 1040, 540, '#8ab4ff', 'rgba(20,26,54,.94)'); txt('CREATE A NEW WORLD', 0, -190, 72, '#fff'); g.fillStyle = '#0c1024'; g.beginPath(); g.roundRect(-400, -110, 800, 110, 16); g.fill(); g.lineWidth = 5; g.strokeStyle = '#8ab4ff'; g.stroke(); const s = "STEVE'S WORLD".slice(0, Math.max(0, Math.floor((t - a - .5) / .075))); txt(s + (Math.floor(t * 4) % 2 ? '|' : ''), -370, -52, 66, '#ffe9a0', 'left'); const pr = t > T.create, y = pr ? 8 : 0; g.fillStyle = '#1f6a2a'; g.beginPath(); g.roundRect(-260, 66, 520, 140, 22); g.fill(); g.fillStyle = pr ? '#2f9a3e' : '#3fc050'; g.beginPath(); g.roundRect(-260, 54 + y * 1.4, 520, 132, 22); g.fill(); txt('CREATE!', 0, 122 + y * 1.4, 84, '#fff'); g.restore(); }
// where he is going: three cards
function plan39(t) { const a = T.wild1 + .3, b = PP[10]; if (!inn(t, a, b)) return; const C = [[T.nf, 'NEW FRIENDS', '#2fa84a'], [T.fp, 'FAMOUS PLACES', '#c81f7a'], [T.ct, 'CITIES', '#1d6fd6']]; C.forEach(([x, s, c], i) => { if (t < x) return; const k = eo(clamp((t - x) / .25, 0, 1)); g.save(); g.globalAlpha = Math.min(1, (b - t) / .2); g.translate(520 + i * 440, 175); g.rotate((i - 1) * .03); g.scale(k, k); pill35(-200, -115, 400, 230, '#fff', c); g.fillStyle = '#fff'; if (i === 0) for (const q of [-60, 0, 60]) { g.beginPath(); g.roundRect(q - 22, -84, 44, 44, 8); g.fill(); g.beginPath(); g.roundRect(q - 26, -34, 52, 50, 8); g.fill(); } else if (i === 1) { g.beginPath(); g.moveTo(0, -96); g.lineTo(14, -30); g.lineTo(56, 20); g.lineTo(26, 20); g.lineTo(0, -12); g.lineTo(-26, 20); g.lineTo(-56, 20); g.lineTo(-14, -30); g.fill(); } else for (const [q, h] of [[-78, 60], [-38, 100], [2, 76], [42, 108]]) g.fillRect(q, 20 - h, 34, h); txt(s, 0, 66, 50, '#fff', 'center', 370); g.restore(); }); }
// the passport: six stops
const STOPS = [['MAUI', T.maui, T.maui + 3.4, '#e4508a'], ['PARIS', T.paris, T.paris + 3.2, '#7a2ad0'], ['DUBAI', T.dubai, T.dubai + 3.6, '#c98a10'], ['NEW YORK', T.ny, T.ny + 3, '#1d6fd6'], ['LONDON', T.lon, T.lon + 2.5, '#c81a1a'], ['EGYPT', T.egypt, T.butf + .6, '#c8691a']];
function pass39(t) { const i = STOPS.findIndex(s => inn(t, s[1], s[2])); if (i < 0) return; const [n, a, b, c] = STOPS[i], al = Math.min(1, (t - a) / .2, (b - t) / .3), k = eo(clamp((t - a) / .3, 0, 1)); g.save(); g.globalAlpha = al; g.translate(1500, 150); g.scale(k, k); pill35(-340, -112, 680, 224, '#fff', c); txt(n, 0, -30, 116, '#fff', 'center', 620); for (let j = 0; j < 6; j++) { g.beginPath(); g.arc(-150 + j * 60, 68, 20, 0, 7); g.fillStyle = j <= i ? '#ffe9a0' : 'rgba(255,255,255,.25)'; g.fill(); if (j <= i) { g.strokeStyle = c; g.lineWidth = 7; g.beginPath(); g.moveTo(-159 + j * 60, 68); g.lineTo(-152 + j * 60, 76); g.lineTo(-140 + j * 60, 60); g.stroke(); } } g.restore(); }
// training
function level39(t) { const a = PP[26], b = T.good + 2.6; if (!inn(t, a, b)) return; const n = Math.round(1 + 99 * clamp(seg(t, GR[0], GR.at(-1)), 0, 1)), h = GR.findLast(x => x <= t) ?? 0, k = 1 + .14 * (1 - clamp((t - h) / .2, 0, 1)); g.save(); g.globalAlpha = Math.min(1, (t - a) / .2, (b - t) / .3); g.translate(1620, 130); g.scale(k, k); pill35(-230, -80, 460, 160, '#ffd23a'); txt('LEVEL ' + n, 0, 4, 84, '#ffd23a', 'center', 420); g.restore(); if (t > T.ten) { const f = TEN.filter((_, i) => t > FT(i)).length; g.save(); g.globalAlpha = Math.min(1, (b - t) / .3); g.translate(300, 130); pill35(-240, -80, 480, 160, '#8aff9a'); txt('FRIENDS ' + f, 0, 4, 76, '#8aff9a', 'center', 440); g.restore(); } }
function qmark39(t) { if (!inn(t, T.know, T.team - .1)) return; const [x, y] = proj(headOf('steve', 11.6)); g.save(); g.translate(x, y + Math.sin(t * 5) * 8); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, -30, 78, 0, 7); g.fill(); g.beginPath(); g.arc(-30, 62, 17, 0, 7); g.fill(); txt('?', 0, -24, 120, '#7a2ad0'); g.restore(); }
function vs39(t) { if (!inn(t, T.lava, PP[30])) return; const al = Math.min(1, (PP[30] - t) / .2), A = eo(clamp((t - T.lava) / .25, 0, 1)), B = eo(clamp((t - T.vsea) / .25, 0, 1)); g.save(); g.globalAlpha = al; for (const [x, s, k, c, r] of [[540, 'LAVA', A, '#e4461b', -.06], [1380, 'SEA', B, '#0f7ac8', .06]]) { if (k <= 0) continue; g.save(); g.translate(x, 185); g.rotate(r); g.scale(k, k); pill35(-270, -100, 540, 200, '#fff', c); txt(s, 0, 8, 160, '#fff'); g.restore(); } if (B > 0) { g.save(); g.translate(960, 190); g.scale(B, B); g.lineWidth = 22; g.strokeStyle = '#1b1b22'; g.font = '700 150px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText('VS', 0, 0); txt('VS', 0, 0, 150, '#ffd23a'); g.restore(); } g.restore(); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } }, rt = (dx, dy, ...a) => { g.save(); g.translate(dx, dy); stamp(...a); g.restore(); };
  for (let i = 2; i < 34; i++) flash(PP[i], .3, '255,255,255', .4); [T.paris, T.dubai, T.ny, T.lon, PP[27]].forEach(x => flash(x, .5, '210,170,255', .95)); flash(T.tele, .3, '210,170,255', .6); flash(T.wildin, .35, '255,255,255', .9); flash(T.spawn, .4, '255,255,255', .9); flash(T.under, .5, '190,235,255', .95); flash(T.poster, .25, '255,240,190', .7); [T.armor, T.dsword, T.dpick, T.daxe].forEach(x => flash(x, .18, '190,250,255', .5)); T.hit.forEach(x => flash(x, .1, '230,200,255', .4)); flash(T.lava, .2, '255,190,130', .6); flash(T.vsea, .2, '170,220,255', .6);
  world39(t); nameTag(t, T.jack, T.q - .1, 'Jack', headOf('jack', 10), '#7a3fc0'); nameTag(t, T.josh, T.beingj - .7, 'Josh', headOf('josh', 10.6), '#2f8a3a'); nameTag(t, PP[13] + .3, T.dirt1 - .1, 'Villager', headOf('vil', 10), '#7a3a9a'); nameTag(t, PP[17] + .05, T.hit[0] - .05, 'Endermen', headOf('e2', 12.6), '#4a2a7a'); nameTag(t, T.sea, PP[29] - .1, 'Sea Guardian', headOf('g2', 12), '#0f6ab0'); nameTag(t, T.lib + .2, T.lib + .3, '', headOf('steve', 10), '#fff');
  trade39(t); count39(t); plan39(t); pass39(t); level39(t); qmark39(t); vs39(t);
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

  rt(360, 0, t, T.last, T.gone - .1, 'LAST TIME...', '#7a2ad0', 840, 165); rt(160, 0, t, T.gone, T.jack - .2, 'NO FOOD!', '#e4231b', 680, 165); rt(-160, 0, t, T.det, PP[3] - .05, 'LIE DETECTOR!', '#4a5a8a', 900, 165);
  if (inn(t, T.q, T.no - .05)) { const k = eo(clamp((t - T.q) / .25, 0, 1)); g.save(); g.globalAlpha = Math.min(1, (T.no - .05 - t) / .15); g.translate(960, 130); g.scale(k, k); pill35(-560, -66, 1120, 132, '#ffd23a'); txt('DID YOU EAT EVERYTHING?', 0, 4, 74, '#fff', 'center', 1060); g.restore(); } burst(t, T.no, 1360, 330, 'NO!', '#ffffff', .9); stamp(t, T.never, T.home - .1, 'I WOULD NEVER!', '#c8301a', 960, 165); stamp(t, T.home, PP[4] - .05, 'A BUNCH AT HOME!', '#2fa84a', 1120, 165);
  stamp(t, T.truth, PP[5] - .05, 'TELLING THE TRUTH!', '#2fa84a', 1240, 165); stamp(t, T.s10, T.beingj - .7, 'SEASON 10?', '#1d6fd6', 740, 165); stamp(t, T.beingj, PP[6] - .05, 'JUST BEING JOSH!', '#2f8a3a', 1080, 165); burst(t, T.wait, 960, 300, 'WAIT!', '#ffd23a', .8); stamp(t, T.same + .7, T.being - .5, 'THE SAME THING!', '#e4731b', 1040, 165); stamp(t, T.being, PP[7] - .05, 'JUST BEING JACK!', '#7a3fc0', 1080, 165);
  [0, .38, .76].forEach((d, i) => burst(t, T.nono + d, [500, 1420, 960][i], [330, 380, 260][i], 'NO!', ['#ff9a6a', '#ffd23a', '#7ff0ff'][i], .7)); stamp(t, T.notst, T.mwait - .2, 'NOT THAT STORY!', '#e4231b', 1040, 165); stamp(t, T.mwait, PP[8] - .05, 'MYSTERY: ON PAUSE', '#7a2ad0', 1160, 165);
  rt(300, 0, t, T.jeal, T.none - .1, 'JEALOUS...', '#2f8a3a', 760, 165); rt(300, 0, t, T.none, T.lucky - .15, '0 SEASONS', '#4a5a8a', 740, 165); stamp(t, T.lucky, PP[9] - .05, 'LUCKY DAY!', '#e4731b', 780, 165); rt(-340, 0, t, T.poster, T.wildin - .05, 'STEVE ON STEVE!', '#1f8f8a', 1040, 165);
  burst(t, T.spawn + .6, 560, 380, 'PLOP!', '#ffd23a', .8); stamp(t, T.nowhere, PP[11] - .05, 'MIDDLE OF NOWHERE!', '#4a8a2a', 1260, 165); HITL.forEach((x, i) => burst(t, x, [1240, 1120, 1300][i], [330, 420, 300][i], 'CHOP!', ['#e8c088', '#ffd23a', '#ffb06a'][i], .45)); stamp(t, T.logs + .75, T.plank - .1, 'LOGS!', '#8a5a33', 540, 165); stamp(t, T.plank, T.table - .1, 'PLANKS!', '#c8893a', 600, 165); stamp(t, T.table, T.swords - .1, 'CRAFTING TABLE!', '#a8602a', 1060, 165); stamp(t, T.swords, T.mine - .2, 'SWORD!', '#4a5a8a', 580, 165); stamp(t, T.mine, PP[12] - .05, 'KEEP MINING!', '#5a6068', 860, 165);
  burst(t, T.look, 560, 330, 'LOOK!', '#ffd23a', .8); bigWord(t, T.vill, 1.1, 'A VILLAGE!', '#8aff9a'); stamp(t, T.lucky2 + .3, T.trade - .15, 'SO LUCKY!', '#2fa84a', 700, 165); stamp(t, T.trade, T.dirt1 - .1, 'WANT TO TRADE?', '#7a3a9a', 980, 165); stamp(t, T.grab, T.back - .1, 'A BUNCH OF DIRT!', '#8a5a33', 1080, 165); stamp(t, T.back, T.many - .25, 'SAME VILLAGER!', '#7a3a9a', 980, 165);
  stamp(t, T.armor, T.dsword - .05, 'ARMOR!', '#0f9ab8', 560, 165); stamp(t, T.dsword, T.dpick - .05, 'DIAMOND SWORD!', '#0f8ac8', 1000, 165); stamp(t, T.dpick, T.daxe - .05, 'PICKAXES!', '#0f9ab8', 700, 165); stamp(t, T.daxe, T.off - .05, 'AXES!', '#0f8ac8', 500, 165); stamp(t, T.off, T.haw - .05, 'OFF HE GOES!', '#2fa84a', 880, 165); rt(-200, 0, t, T.isl + .3, PP[17] - .05, 'ALOHA!', '#e4508a', 580, 165);
  T.hit.forEach((x, i) => burst(t, x, [640, 960, 1280][i], [320, 260, 330][i], ['POW!', 'BAM!', 'BONK!'][i], RC8[i * 2 + 1], .45)); stamp(t, T.pearls, T.thr[0] - .35, 'ENDER PEARLS!', '#0f8a78', 940, 165); stamp(t, T.thr[0], T.tele - .05, 'THROW ONE...', '#7a2ad0', 860, 165); bigWord(t, T.tele, 1.1, 'TELEPORT!', '#d09aff'); [1, 2, 3, 4, 5].forEach(i => burst(t, T.thr[i], 480, 300, 'THROW!', '#8affe0', .6));
  rt(330, 0, t, T.paris + 3.35, PP[19] - .05, 'BONJOUR!', '#7a2ad0', 680, 165); rt(-200, 0, t, T.rich + .3, PP[20] - .05, 'VERY RICH!', '#c98a10', 740, 165); stamp(t, T.mcd, T.mmm - .1, 'NUGGET TIME!', '#d8402a', 880, 165); burst(t, T.mmm, 560, 330, 'MMM!', '#ffd23a', .8); stamp(t, T.nug, PP[21] - .05, 'CHICKEN NUGGETS!', '#d8402a', 1120, 165); stamp(t, T.sky, PP[22] - .05, 'WAY UP IN THE SKY!', '#1d6fd6', 1200, 165); stamp(t, T.jet, T.dol - .1, 'JET SKI!', '#e4591b', 620, 165); stamp(t, T.dol, PP[23] - .05, 'DOLPHINS!', '#0f8ac8', 700, 165); stamp(t, T.coffee1, T.coffee - .1, 'COFFEE STOP', '#6a3f1e', 820, 165); burst(t, T.coffee + .5, 1380, 330, 'SIP!', '#e8c088', .9);
  rt(-260, 0, t, T.lib, T.thr[4] - .1, 'STATUE OF LIBERTY!', '#2a8a72', 1200, 165); T.grind.forEach((x, i) => burst(t, x, [620, 960, 1300][i], [380, 250, 390][i], 'GRIND!', ['#ffd23a', '#7ff0ff', '#ff9ad0'][i], .75)); rt(0, 0, t, T.good, T.good + 2.5, 'VERY GOOD!', '#2fa84a', 760, 165); stamp(t, T.butf + .7, T.under - .1, 'INTO THE WATER!', '#0f8ac8', 1040, 165); bigWord(t, T.jump + .75, .7, 'SPLASH!', '#7ff0ff'); stamp(t, T.fr, T.sea - .1, 'NEW FRIENDS!', '#2fa84a', 860, 165); stamp(t, T.sea, PP[29] - .05, 'SEA GUARDIANS!', '#0f6ab0', 980, 165);
  burst(t, T.waitm, 960, 300, 'WAIT!', '#ffd23a', .75); stamp(t, T.lavaf, T.seaf - .1, 'LAVA FRIENDS!', '#e4461b', 940, 165); stamp(t, T.seaf, T.opp - .1, 'SEA FRIENDS!', '#0f7ac8', 880, 165); stamp(t, T.opp, T.lava - .05, 'THE OPPOSITE!', '#7a2ad0', 920, 165); stamp(t, T.strong, T.know - .1, 'STRONGER?', '#1f8f8a', 760, 165); stamp(t, T.nfr, T.team - .1, 'NEW FRIENDS!', '#e4461b', 860, 165); stamp(t, T.team, PP[31] - .05, 'STRONGER, TOO!', '#e4591b', 980, 165);
  rt(-280, 0, t, T.what, T.watch - .05, 'WHAT WILL HAPPEN?', '#7a2ad0', 1180, 165); rt(-280, 0, t, T.watch, T.s2 - .1, 'WATCH AND SEE!', '#1d6fd6', 960, 165); rt(-280, 0, t, T.s2, PP[32] - .05, 'SEASON 2: SOON!', '#1f8f8a', 1040, 165); stamp(t, T.next, T.more - .1, "RICKY'S STORY: NEXT!", '#e4731b', 1300, 165); stamp(t, T.about, PP[33] - .05, '38 TO 1!', '#e4231b', 620, 165);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 2!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); }, ST = (...x) => x.forEach(y => A('stamp', y)), CH = (t, d = 2, v = .6) => A('cheer', t, { d, v }), BB = (a, b, v = .35) => { for (let x = a; x < b - .8; x += 2.2) A('bubble', x, { d: Math.min(2, b - x), v }); }, WV = (a, b, v = .25) => { for (let x = a; x < b - 1; x += 1.9) A('wave', x, { v }); };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('wind', .1, { d: 3, v: .4 }); W0(.4, 3.2, .5, .26); A('shing', T.title[0] - .1); A('horn', T.title[0], { v: .5 }); A('boom', T.title[0], { v: .5 }); CH(4.4, 2.6, .5); A('crickets', 1, { d: 1, v: .3 });
  A('sting', PP[2] + .2, { v: .5 }); ST(T.last, T.gone, T.det); A('sad', T.gone + .1, { v: .6 }); A('pop', T.det - .3); A('thud', T.det); A('buzz', T.det + .1, { v: .5 }); A('pop', T.q); for (let y = T.q; y < T.no; y += .22) A('tick', y, { v: .5 }); A('pop', T.no); A('boing', T.no + .1, { v: .4 }); ST(T.never, T.home); A('ding', T.home, { v: .4 }); for (let x = T.truth - 1.3; x < T.truth; x += .2) A('tick', x, { v: .6 }); A('ding', T.truth); A('horn', T.truth + .1, { v: .6 }); ST(T.truth); CH(T.truth + .3, 2, .5);
  A('ding', T.josh, { v: .5 }); ST(T.s10, T.beingj, T.same + .7, T.being, T.notst, T.mwait); for (const [x, e] of [[T.beingj, PP[6]], [T.being, PP[7]]]) for (let i = 0; x + i / 2.2 < e; i++) A('boing', x + i / 2.2, { v: .35 }); A('sting', T.wait, { v: .5 }); A('pop', T.wait); [0, .38, .76].forEach(d => { A('buzz', T.nono + d, { v: .4 }); A('pop', T.nono + d); }); A('suck', T.mwait, { d: .6, v: .4 }); A('click', T.mwait + .7);
  A('sad', T.jeal + .1, { v: .5 }); ST(T.jeal, T.none, T.lucky, T.poster); A('crickets', T.none + .3, { d: 1.2, v: .5 }); A('horn', T.lucky, { v: .6 }); A('firework', T.lucky + .1, { v: .5 }); CH(T.lucky + .3, 3, .6); A('whoosh', T.poster - .2); A('thud', T.poster); A('shimmer', T.poster + .2); A('magic', T.wildin - .1, { v: .5 }); W0(T.wildin, PP[10], .5, .26); [T.nf, T.fp, T.ct].forEach(x => { A('pop', x); A('ding', x + .05, { v: .4 }); });
  for (let i = 0; i < 13; i++) A('click', PP[10] + .5 + i * .075, { v: .5 }); A('click', T.create, { v: 1 }); A('ding', T.create + .05); A('fall', T.spawn - .05, { v: .6 }); A('thud', T.spawn + .6); A('dizzy', T.spawn + .8, { v: .4 }); ST(T.nowhere); A('wind', T.nowhere, { d: 2.6, v: .6 }); A('crickets', T.nowhere + .5, { d: 1.6, v: .4 });
  W0(PP[11] - .2, HITL[0] - .35, .7, .14); HITL.forEach(x => { A('whoosh', x - .15, { v: .5 }); A('thwack', x, { v: .6 }); A('crack', x, { d: .3, v: .5 }); A('pop', x + .4, { v: .5 }); }); ST(T.logs + .75, T.plank, T.table, T.swords, T.mine); A('clunk', T.plank); A('poof', T.table); A('clunk', T.table + .1); A('shing', T.swords); MIN0.forEach((x, i) => { A('clang', x, { v: .3 }); A('crack', x + .02, { d: .3, v: .5 }); A('pop', x + .15, { v: .4 }); if (i % 3 === 2) A('ding', x + .2, { v: .4 }); });
  W0(PP[12] - .3, T.vill - .1, .7, .12); A('pop', T.look); A('horn', T.vill, { v: .6 }); A('shimmer', T.vill + .1); CH(T.vill + .3, 2, .4); ST(T.lucky2 + .3, T.trade, T.grab, T.back); A('ding', T.trade, { v: .5 }); A('pop', T.dirt1); A('whoosh', T.dirt1 + .9, { v: .5 }); A('thud', T.dirt1 + 1.4, { v: .4 }); for (let i = 0; i < 8; i++) A('ding', T.dia64 + i * .09, { v: .4 }); A('horn', T.dia64 + .1, { v: .6 }); A('shimmer', T.dia64 + .3); CH(T.dia64 + .5, 2, .5);
  for (let i = 0; i < 8; i++) { const x = PP[14] + (i + .6) / 8 * (T.back - PP[14]); A('thump', x, { v: .5 }); A('pop', x + .05, { v: .5 }); } W0(T.back - .1, T.many - .9, .8, .1); for (let x = T.many - 1.3; x < T.many; x += .16) A('pop', x, { v: .5 }); for (let i = 0; i < 12; i++) A('ding', T.many - .2 + i * .11, { v: .35 }); A('shimmer', T.many + .5); A('horn', T.many + .1, { v: .4 }); CH(T.many + 1, 2.4, .5);
  [T.armor, T.dsword, T.dpick, T.daxe].forEach(x => { A('clang', x, { v: .4 }); A('shing', x + .05); A('shimmer', x + .1, { v: .6 }); }); ST(T.armor, T.dsword, T.dpick, T.daxe, T.off); W0(T.off, T.haw, .8, .12); A('whoosh', T.off); A('jet', T.off, { d: 1, v: .3 }); WV(T.haw, PP[18], .25); ST(T.maui, T.isl + .3); A('horn', T.maui, { v: .5 }); CH(T.maui + .2, 2, .4);
  A('creep', PP[17] - .1, { d: 1.2, v: .6 }); T.hit.forEach(x => { A('whoosh', x - .2, { v: .6 }); A('shing', x - .05, { v: .5 }); A('thwack', x); A('zap', x + .05, { d: .25, v: .4 }); A('pop', x + .4); }); ST(T.pearls, T.thr[0]); A('magic', T.pearls + .1, { v: .6 }); THR.forEach(([a, b], i) => { A('whoosh', a); A('zip', a, { d: .5, v: .5 }); A('suck', b - .35, { d: .35, v: .5 }); A('magic', b, { v: .7 }); A('boom', b, { v: .4 }); A('thud', b + .5, { v: .5 }); if (i) A('pop', a); });
  STOPS.slice(1).forEach(s => { A('stamp', s[1] + .1); A('ding', s[1] + .25, { v: .5 }); }); A('horn', T.paris + .3, { v: .5 }); CH(T.paris + 1, 2, .4); ST(T.paris + 3.35, T.rich + .3, T.mcd, T.nug); A('shimmer', T.rich, { v: .8 }); for (let i = 0; i < 5; i++) A('ding', T.rich + i * .1, { v: .35 }); A('motor', T.dubai + 1, { d: 2.6, v: .35 }); W0(PP[20], T.mcd, .5, .2); [0, 1, 2, 3].forEach(i => { if (T.mmm + .45 + i * .9 < PP[21]) A('chomp', T.mmm + .45 + i * .9); });
  A('wind', PP[21], { d: 4, v: .9 }); A('wind', PP[21] + 2, { d: 4, v: .7 }); A('whoosh', PP[21] + .2); A('whoosh', T.sky + .6); A('whoosh', PP[22] - 2); ST(T.sky, T.jet, T.dol); CH(T.sky + .4, 2, .35); A('motor', PP[22], { d: 3.6, v: .8 }); A('motor', PP[22] + 3.4, { d: 4, v: .6 }); for (let x = PP[22] + .3; x < PP[23]; x += .9) A('splash', x, { v: .3 }); [0, .4, .8, 1.5, 1.9, 2.4, 3].forEach(d => { A('splash', T.dol + d, { v: .5 }); A('zip', T.dol + d - .1, { d: .25, v: .35 }); }); CH(T.dol + .5, 2, .4);
  W0(PP[23], T.coffee1, .5, .2); ST(T.coffee1, T.lib); A('ding', T.coffee1, { v: .6 }); A('suck', T.coffee + .4, { d: .5, v: .5 }); A('shimmer', T.coffee + 1); A('horn', T.lib, { v: .7 }); A('boom', T.lib, { v: .4 }); A('horn', T.ny + 2.6, { v: .3 }); WV(T.ny, T.lon - .5, .2); [T.lon + .7, T.lon + 1.7, T.lon + 2.7].forEach(x => { A('clang', x, { v: .28 }); A('ding', x, { v: .6 }); });
  GR.forEach(x => { A('whoosh', x - .15, { v: .5 }); A('thwack', x, { v: .7 }); A('zip', x + .03, { d: .2, v: .3 }); }); ST(T.grind[0], T.good); TEN.forEach((n, i) => A('pop', FT(i))); CH(T.ten + 1, 2, .5); A('power', T.good - .5, { d: .6, v: .5 }); [.5, .62, .74, 1.3, 1.42].forEach(d => A('shing', T.good + d, { v: .4 })); A('horn', T.good + 1.6, { v: .6 }); A('firework', T.good + 2.3, { v: .6 }); CH(T.good + 2.3, 2, .7);
  A('wind', PP[27], { d: 2.6, v: .5 }); A('horn', T.egypt, { v: .5 }); WV(PP[27], T.jump, .25); A('sting', T.butf, { v: .3 }); ST(T.butf + .7); A('whoosh', T.jump); A('splash', T.jump + .8); A('wave', T.jump + .8, { v: .8 }); TEN.forEach((n, i) => { A('boing', JT(i), { v: .2 }); A('splash', JT(i) + .8, { v: .45 }); }); A('wave', T.under, { v: .7 }); BB(T.under, PP[29], .8); ST(T.fr, T.sea); A('shimmer', T.fr, { v: .6 }); A('horn', T.sea, { v: .6 }); CH(T.sea + .5, 3, .6);
  A('sting', T.waitm, { v: .6 }); ST(T.waitm, T.lavaf, T.seaf, T.opp, T.lava, T.vsea); A('crackle', T.lavaf, { d: 2.6, v: .7 }); A('wave', T.seaf, { v: .6 }); A('splash', T.seaf + .3, { v: .5 }); A('sting', T.opp, { v: .6 }); A('boom', T.lava); A('jet', T.lava, { d: .7, v: .5 }); A('boom', T.vsea); A('splash', T.vsea + .05); A('wave', T.vsea + .1); A('rumble', T.vsea, { d: 3, v: .6 });
  ST(T.strong, T.nfr, T.team); A('power', T.strong, { d: 1.6, v: .4 }); [T.strong, T.strong + .42, T.strong + .84].forEach(x => A('boing', x, { v: .3 })); A('pop', T.know); A('boing', T.know + .1, { v: .5 }); A('crackle', T.nfr, { d: 3, v: .5 }); CH(T.nfr + .2, 1.6, .4); A('power', T.team - .1, { d: 2.4, v: .7 }); A('boom', T.team); A('horn', T.team + .1, { v: .6 }); CH(T.team + 1.2, 2.6, .6);
  ST(T.what, T.watch, T.s2, T.next, T.about); A('creep', PP[31], { d: 2.6, v: .5 }); A('ding', T.s2, { v: .6 }); A('horn', T.next, { v: .6 }); CH(T.next + .3, 2, .5); for (let i = 0; i < 20; i++) A('tick', T.more + i * .12, { v: .5 }); A('firework', T.about + .2); A('horn', T.about, { v: .5 }); CH(T.about + .3, 2.6, .7); CH(T.see + .2, 3, .7); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
