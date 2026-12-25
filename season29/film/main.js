// Doom's Island — season 29 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeDragon } from './figs4.js';
import { makeMoo, makeSnake } from './figs9.js';
import { makeGoku, makeGon } from './figs10.js';
import { makeOPM, makeBigBeam } from './figs11.js';
import { makeBot } from './figs12.js';
import { makeMayor, makeSash, makeTopHat, makeWeb } from './figs14m.js';
import { VILLAGER, DRAGON, WATER, FUSION, addNose, addHorns } from './figs16c.js';
import { makeAuraFx } from './figs18.js';
import { makePlush, CHILL } from './figs19.js';
import { NORMAL, COOL, makeVisor, makeSky } from './figs21.js';
import { makeConfettiBlast } from './figs22.js';
import { makeCdoCrown, NCDO } from './figs25.js';
import { makeChampCrown, makeBelt, makeAuraSword, makeSlash } from './figs26.js';
import { makeCore, makeDisco } from './figs27.js';
import { makeYard } from './figs28.js';
import { label, makeDooms, makeDoomKing, makeShoto, makeWorker, makeDumbbell, makeLightP, makeRadio, makeSeat, SUBY, makeGlassSub, makeDock, makeSea, makeIsle, makeLightLand, makeMap, COREX, makeDeep, makeCage, makeBell } from './figs29.js';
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
const SETS = window.SETS29 = {}; for (const k of ['yard', 'isle', 'dock', 'sea', 'light', 'deep']) { SETS[k] = new THREE.Group(); scene.add(SETS[k]); }
const put = (k, m, x, z, y = 0) => { const o = m.root || m; o.position.copy(N(x, z, y)); SETS[k].add(o); return m; };
const blue = makeSky(420, [[0, '#2f86e0'], [.45, '#8fd0ff'], [.55, '#e8f6ff'], [1, '#6a9ad0']], 26), dusk = makeSky(420, [[0, '#2a3a8a'], [.36, '#8a6ac0'], [.5, '#ffb07a'], [.56, '#ffe0a0'], [1, '#6a4a6a']], 14), doomSky = makeSky(420, [[0, '#120a24'], [.36, '#3a1f5a'], [.48, '#8a2f5a'], [.52, '#c84a4a'], [1, '#1a1030']], 0, 160), deepSky = makeSky(420, [[0, '#4ac0f0'], [.3, '#1f7fc8'], [.6, '#0f4a90'], [1, '#0a2f60']]), gold = makeSky(420, [[0, '#3a9ae8'], [.36, '#9ad8ff'], [.5, '#fff0c0'], [.56, '#ffe08a'], [1, '#e8b860']], 18), rock = makeSky(420, [[0, '#1a2230'], [1, '#141a26']]);
const SKY = { yard: dusk, isle: doomSky, dock: blue, sea: deepSky, light: gold, deep: rock }; new Set([...Object.values(SKY)]).forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const yard = put('yard', makeYard(), 0, 0), disco = put('yard', makeDisco(), 6, 4), radio = put('yard', makeRadio(), -33, 25), seat = put('yard', makeSeat(), 31, 25);
{ const l = label(60, 7.4, 'PARTY TIME!', '#e0308a', '#ffffff'); l.position.set(-20, 20, -43.1); yard.add(l); }
const dock = put('dock', makeDock(), 0, 0), sea = put('sea', makeSea(), 0, 0), isle = put('isle', makeIsle(), 0, 0), lland = put('light', makeLightLand(), 0, 0), map = put('light', makeMap(), 0, 8, 1), deep = put('deep', makeDeep(), 0, 0), cage = put('deep', makeCage(), 74, 0);
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const crownC = makeChampCrown(), belt = makeBelt();
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); belt.position.y = 2.75; belt.scale.setScalar(.78); f.body.add(belt); reg('ricky', f); }
reg('mayor', makeMayor()); { const f = makeBot(); const t = makeTopHat(); t.position.y = 2; f.head.add(t); f.body.add(makeSash()); reg('bot0', f); }
reg('steve', makeFig(CAST.steve)); reg('toast', makeDragon(), 'plush'); reg('moo', makeMoo(.24), 'moo'); reg('snaky', makeSnake(), 'snake'); reg('chill', makePlush(CHILL), 'plush');
reg('opm', makeOPM()); reg('gon', makeGon()); reg('goku', makeGoku()); reg('spider', makeFig(CAST.spider)); reg('shoto', makeShoto());
reg('own1', makeFig(CAST.owner)); reg('own2', makeFig({ ...CAST.owner, shirt: '#2f9e44', pants: '#1f4a2a', cape: '#f2cd37', skin: '#c99a6e' })); reg('own3', makeFig({ ...CAST.owner, shirt: '#d8691a', pants: '#5a2a14', cape: '#1d6fd6', skin: '#8a5a3a' }));
{ const f = makeFig(NCDO), c = makeCdoCrown(); c.position.y = 2; f.head.add(c); reg('ncdo', f); }
[0, 1, 2].forEach(i => { reg('wk' + i, makeWorker(i)); const f = makeFig(COOL[i]), v = makeVisor(['#2ad4ff', '#ff4ad8', '#5aff9a'][i]); v.position.y = 1.05; f.head.add(v); reg('cl' + i, f); }); [0, 1, 2, 3].forEach(i => reg('lt' + i, makeLightP(i)));
[VILLAGER, DRAGON, WATER, FUSION, NORMAL[0], NORMAL[1]].forEach((s, i) => { const f = makeFig(s); if (i === 0) addNose(f); if (i === 1) addHorns(f); reg('f' + i, f, 'fig', { i }); });
reg('king', makeDoomKing());
const dooms = makeDooms(110); scene.add(dooms); const sub = add(makeGlassSub()), dumb = add(makeDumbbell(5)), bell = add(makeBell());
const sword = makeAuraSword(); sword.scale.setScalar(.62); ACT.ricky.f.arms[1].hand.add(sword);
// effects
const core = add(makeCore('#e4231b', '#ff5a2a', 1)), coreG = add(makeCore('#ffd23a', '#fff0a0', 0)), slashes = [0, 1, 2, 3].map(() => add(makeSlash('#ffd23a')));
const auraR = makeAuraFx('#d06aff', 4.6), auraR2 = makeAuraFx('#ffd23a', 3.4), auraS = makeAuraFx('#7ff0ff', 4); scene.add(auraR, auraR2, auraS); [auraR, auraR2, auraS].forEach(a => { a.children[0].material.opacity = .06; });
const BC = { ricky: '#ffd23a', spider: '#ff5a4a', shoto: '#7ff0ff', steve: '#5aff9a', toast: '#ff9a2a', wk0: '#ff6ad0', cl0: '#5ab8ff', gon: '#7dff5a' }, beams = Object.fromEntries(Object.entries(BC).map(([k, c]) => { const b = makeBigBeam(c, k === 'ricky' ? 1.5 : .9); scene.add(b); return [k, b]; })), iceB = makeBigBeam('#9ae8ff', 1.5), subB = [0, 1, 2].map(() => { const b = makeBigBeam('#7ff0ff', .8); scene.add(b); return b; }); scene.add(iceB);
const webs = [...Array(6)].map(() => add(makeWeb())), rings = [...Array(5)].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .03, 8, 64), new THREE.MeshBasicMaterial({ color: '#ff5a4a', transparent: true, depthWrite: false })); m.rotation.x = PI / 2; scene.add(m); return m; });
const MN = 90, motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.42, 1), glow('#ffe8a0', 2.4), MN), MO = new THREE.Object3D(); motes.frustumCulled = false; scene.add(motes);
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
const PP = [...Array(40)].map((_, i) => i && i < 29 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const scared = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.x += Math.sin(t * 38 + k) * .07; p.look = Math.sin(t * 7 + k) * .35; return p; };
const dance = (p, t, k) => { const s = Math.sin(t * 7.5 + k); p.armL = [-1.6 - s * 1.1, .4]; p.armR = [-1.6 + s * 1.1, .4]; p.roll = s * .1; p.y = (p.y || 0) + Math.abs(s) * .8; p.ry += Math.sin(t * 2 + k) * .4; return p; };
const run = (p, t, k) => walkA(p, t * 1.7, k, .95), wave = (p, t, k) => { p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .35]; return p; }, champ = p => { p.armR = [-2.85, .2]; p.armL = [-.5, .95]; return p; };
const ready = (p, t, k) => { p.armL = p.armR = [-1.15 + Math.sin(t * 5 + k) * .1, .3]; p.legs = [.35, -.35]; p.lean = .08; return p; };
const flipA = (p, th) => { p.lean = th; p.y = (p.y || 0) + 4 - 4 * Math.cos(th); p.x -= Math.sin(p.ry) * 4 * Math.sin(th); p.z -= Math.cos(p.ry) * 4 * Math.sin(th); return p; };
const hopO = (p, t, k) => { p.y = (p.y || 0) + Math.abs(Math.sin(t * 9 + k)) * 1.3; p.phase = t * 7; p.flap = Math.sin(t * 16) * .8; return p; };
const go = (p, x0, x1, z, t, a, b, k, fig) => { const u = clamp(seg(t, a, b), 0, 1); p.x = lerp(x0, x1, u); p.z = z; if (u > 0 && u < 1) { p.ry = (x1 > x0 ? 1 : -1) * (PI / 2 - .3); fig ? run(p, t, k) : hopO(p, t, k); return 1; } return u >= 1 ? 2 : 0; };
// party places, then who goes on the trip
const PARTY = { ricky: [0, 15], steve: [-8, 14], moo: [8, 15], snaky: [16, 15], gon: [-15.5, 14.5], goku: [-23, 11], opm: [23.5, 14], toast: [15, 7], chill: [-40, 11], own1: [-12, 6], own2: [-3.5, 5], own3: [5, 5], mayor: [23, 4], ncdo: [31, 5], bot0: [38, 7], f0: [39, -2], f1: [-39, 1], f2: [-14, -5], f3: [-5, -6], f4: [4, -6], f5: [13, -5], spider: [-22, 0], shoto: [-31, 2] };
const EXTRA = { wk0: [-23, -9], wk1: [22, -6], wk2: [-31, -8], cl0: [31, -5], cl1: [-40, -9], cl2: [40, -11], lt0: [-10, -14], lt1: [0, -15], lt2: [10, -14], lt3: [20, -15] };
const DOCKP = { ricky: [0, 14], steve: [-7, 13], spider: [7, 13], shoto: [13.5, 12], toast: [-14, 13], gon: [-4, 5], goku: [4, 5], snaky: [20, 14], wk0: [-34, 14], wk1: [-27, 8], wk2: [-41, 9], cl0: [35, 14], cl1: [28, 8], cl2: [42, 9] };
const SEATS = { ricky: [12.5, .5], steve: [7.5, -1.8], spider: [4, 1.8], shoto: [0, -1.6], toast: [-4, 1.6], wk0: [-7.5, -1.8], cl0: [-11, 1.4], gon: [-14, -1.6] };
const TEAM = Object.keys(SEATS), TI = n => TEAM.indexOf(n);
const LINE = { ricky: [24, 9], spider: [31.5, 13], shoto: [33, 3], toast: [29, -4], steve: [40, 14], wk0: [41, 5], cl0: [48, 13], gon: [37, -3] };
// where the glass submarine is
const SUB = t => { const pl = placeAt(t), b = Math.sin(t * 2) * .5; if (pl === 'dock') return { x: 2, z: -6, y: 11.5 + (t > T.glass ? b * .4 : 0) }; if (pl === 'sea') { const u = up(t, PP[8] - .3, T.alien - .6); return { x: lerp(-60, -14, u) + Math.sin(t * .9) * 1.5, z: 0, y: lerp(52, 20, u) + b + (t > T.alien ? Math.sin(t * 3.1) * 1.6 : 0) }; } if (pl === 'isle' && t > PP[10] - .1) return { x: lerp(-104, -64, up(t, PP[10] - .2, T.land)), z: 8, y: 11 }; return null; };
// ---- the Dooms. Everywhere they are a list worked out from the time
const DC = ['#7a3fc0', '#4a9a3a', '#3a6ac8', '#b83a7a'], lookX = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const D = (i, x, z, t, o = {}) => ({ x, z, y: Math.abs(Math.sin(t * 7 + i * 1.9)) * .9, ry: 0, s: 1, col: DC[i % 4], arm: 1.9 + Math.sin(t * 9 + i) * .5, look: Math.sin(t * 2 + i) * .2, ...o });
const fling = (d, t, tP, dir = -1) => { if (t < tP) return d; const u = (t - tP) / .95; if (u >= 1) return null; d.x += dir * 44 * u; d.y += Math.sin(u * 2.5) * 24; d.z -= 12 * u; d.roll = -dir * u * 12; d.lean = u * 5; d.s *= 1 - u * .45; d.arm = 2.8; d.sad = 1; return d; };
const PODT = i => T.fight + .15 + i * .5, NPOD = 9, podP = (i, t) => { const e = up(t, PP[9] - .2 + i * .1, PP[9] + 1.1 + i * .1), a = t * 1.1 + i * 1.3; return [lerp(110, 26 + (i % 3) * 13, e) + Math.sin(a) * 4, 34 - (i % 5) * 6.4 + Math.cos(a * 1.3) * 2.4, -10 + (i % 4) * 6]; };
const FINT = i => T.fin + .3 + i * .26, FINX = i => -22 + i * 4.2 + (i % 2) * 5, FINZ = i => 2 + (i % 3) * 6;
const CROWD = []; for (let r = 0; r < 7; r++) for (let c = 0; c < 10; c++) { const x = 4 + c * 7 + (r % 2) * 3, z = -23 + r * 7.6; if (Math.hypot(x - 24, z + 3) > 10) CROWD.push([x, z]); }
const TAIL = []; for (let c = 0; c < 9; c++) for (let r = 0; r < 5; r++) TAIL.push([-28 - c * 7 - (r % 2) * 3, -11 + r * 7.4]);
const GRID = [...Array(15)].map((_, i) => [-27 + Math.floor(i / 3) * 9.4, -5 + (i % 3) * 9.4]), CUT = i => T.s[[2, 1, 1, 0, 0][Math.floor(i / 3)]] + (i % 3) * .03, BACK = i => T.kept + .55 + (i % 3) * .12, BIG = [...Array(9)].map((_, i) => [-26 + Math.floor(i / 3) * 14, -7 + (i % 3) * 12]);
const KX = -4, KZ = 8, DEEPB = d => T.blast + .28 + Math.hypot(d[0] - 20, d[1] - 4) * .011;
function doomsAt(t) {
  const pl = placeAt(t), R = [], put = d => d && R.push(d), step = (i, x0, x1, a, b) => { const u = clamp(seg(t, a, b), 0, 1); return [lerp(x0, x1, u), u]; };
  if (pl === 'sea') { for (let i = 0; i < NPOD; i++) { const [x, y, z] = podP(i, Math.min(t, PODT(i))), d = { ...D(i, x, z, t), y, pod: 1, ry: -1.0, s: 1, arm: 1.5 + Math.sin(t * 8 + i) }; put(fling(d, t, PODT(i), 1)); } return R; }
  if (pl === 'isle') {
    if (t < PP[6]) { for (let i = 0; i < 27; i++) put(D(i, -30 + (i % 9) * 9.4, -20 + Math.floor(i / 9) * 13, t, {})); return R; }
    if (t < PP[11]) { for (let i = 0; i < 12; i++) { const tH = FINT(i), u = clamp(seg(t, tH - 1.1, tH), 0, 1); put(fling(D(i, lerp(30 + i * 3.6, FINX(i) + 4, u), FINZ(i), t, { ry: -PI / 2 + .45, walk: t * 14 }), t, tH, 1)); } return R; }
    if (t < T.dawn - 1) { const deep2 = t > PP[12]; CROWD.forEach(([x, z], i) => { if (deep2 && z > -8) return; const a = T.endless + (i * 37 % CROWD.length) * .034, u = clamp((t - a) / .7, 0, 1); if (u <= 0) return; const d = D(i, lerp(8, x, u), lerp(-28, z, u), t, { ry: deep2 ? 0 : -.75 }); d.y += Math.sin(u * PI) * 9; put(d); });
      if (deep2) { const one = (i, x, z, a, tP, x0, z0) => { if (t < a) return; const u = clamp((t - a) / .4, 0, 1), d = D(i, lerp(x0, x, u), lerp(z0, z, u), t, { ry: -.6 }); d.y += Math.sin(u * PI) * 5; put(fling(d, t, tP, 1)); }; one(0, 0, 10, 0, T.beat[0], 0, 10); [[-1, 13], [8, 7]].forEach(([x, z], i) => one(i + 1, x, z, T.more[0], T.beat[1] + i * .1, 0, 10)); [[-2, 15], [6, 12], [14, 9], [4, 4]].forEach(([x, z], i) => one(i + 3, x, z, T.more[1], 1e4, 2, 10)); [[20, 14], [22, 4], [12, 17], [28, 10], [-6, 5], [14, 1], [34, 4], [30, 17]].forEach(([x, z], i) => one(i + 7, x, z, T.more[1] + .5 + i * .05, 1e4, 8, 9)); } return R; }
    return R; }
  if (pl === 'deep') {
    if (t < PP[19]) return R;
    if (t < T.kept + .5) { GRID.forEach(([x, z], i) => { const [xx, u] = step(i, x - 74, x, PP[19] + .1 + (4 - Math.floor(i / 3)) * .22, PP[19] + 2.2 + (4 - Math.floor(i / 3)) * .22), wb = T.web + .1 + (14 - i) * .07, st = t > wb; const d = D(i, xx, z, st ? wb : t, { ry: PI / 2 - .55, lvl: 1, s: 1.12, walk: u < 1 ? t * 14 : 0 }); if (st) { d.web = 1; d.y = 0; d.arm = .05; d.roll = Math.sin(t * 26 + i) * .06; d.sad = 1; d.look = Math.sin(t * 12 + i) * .3; } put(fling(d, t, CUT(i), -1)); }); return R; }
    if (t < DEEPB([-90, 0]) + 1.2) { const s = 1.12 + .3 * up(t, T.g[0] - .05, T.g[0] + .15) + .35 * up(t, T.g[1] - .05, T.g[1] + .15) + .4 * up(t, T.g[2] - .05, T.g[2] + .15), lv = t > T.g[1] ? 2 : 1; BIG.forEach((b, i) => { const a = BACK(i), u = clamp((t - a) / .3, 0, 1); if (u <= 0) return; const kx = t > PP[23] ? 1 : 0, x = b[0] - 17 * kx * up(t, PP[23], PP[23] + .5), z = b[1]; put(fling(D(i, x, z, t, { ry: PI / 2 - .55, lvl: lv, s: s * eo(u) }), t, DEEPB(b), -1)); }); if (t > PP[23]) TAIL.forEach((b, i) => { const [xx, u] = step(i, b[0] - 60, b[0], PP[23] + .6 + (i % 7) * .1, T.every + .3 + (i % 7) * .1); put(fling(D(i, xx, b[1], t, { ry: PI / 2 - .5, lvl: 1 + i % 2, s: 1.1, walk: u < 1 ? t * 14 : 0 }), t, DEEPB(b), -1)); }); return R; }
  }
  return R;
}
// ---- the king
function kingPose(p, t) {
  const pl = placeAt(t); p.scale = 2.5; p.look = 0; const roar = () => { p.armL = p.armR = [-2.5 + Math.sin(t * 9) * .2, .7]; p.y = (p.y || 0) + Math.abs(Math.sin(t * 7)) * .6; };
  if (pl === 'isle' && inn(t, PP[11], PP[13])) { if (t < T.king - .5) return OFF; const u = clamp(seg(t, T.king - .5, T.king), 0, 1); p.x = 24; p.z = -3; p.y = 80 * (1 - u * u); p.ry = -.6; if (u < 1) { p.armL = p.armR = [-2.6, .5]; return p; } p.bob = -.6 * pulse(t, T.king, .5); p.armL = p.armR = [-.5, .9]; if (t > T.king + .5) roar(); if (t > PP[12]) { p.z = -10; p.x = 28; p.armL = p.armR = [-.4, .9]; p.lean = -.12 + Math.sin(t * 14) * .05; } return p; }
  if (pl === 'deep' && t > PP[23]) {
    p.ry = PI / 2 - .5; p.x = KX; p.z = KZ; if (t < T.king2 + .5) { p.x = lerp(-86, KX, clamp(seg(t, PP[23], T.king2 + .5), 0, 1)); walkA(p, t, 0, .7, 9); p.bob = Math.abs(Math.sin(t * 9)) * .4; return p; } if (t < T.blast + .2) { roar(); return p; }
    if (t < PP[25]) { p.lean = -.35 * pulse(t, T.blast + .2, 1.6) - .06; p.x = KX - 5 * up(t, T.blast + .2, T.blast + .7); p.armL = p.armR = [-1.7, 1]; p.roll = Math.sin(t * 30) * .04; return p; } p.x = KX - 5; if (t < T.hit) { p.nod = -.5 * up(t, PP[25], T.jump + .3); p.armL = p.armR = [-1.4, .9]; p.roll = Math.sin(t * 5) * .08; return p; }
    const u = clamp(seg(t, T.hit, T.hit + .75), 0, 1); p.scale = lerp(2.5, .5, eo(u)); p.y = Math.sin(u * PI) * 12; if (u < 1) { p.ry += u * PI * 6; return p; } const v = t - T.hit - 1.25; p.x -= Math.max(0, v) * 17; p.scale = .5; if (v < 0) { p.armL = p.armR = [-2.7, .4]; p.look = Math.sin(t * 16) * .5; return p; } p.ry = -PI / 2 + .3; run(p, t, 0); p.armL = p.armR = [-2.8, .4]; if (p.x < -95) return OFF; return p; }
  return OFF;
}
// ---- Ricky and the team below the ocean
const flyR = (p, t, a, b, x0, x1, h, z) => { const u = ss(clamp(seg(t, a, b), 0, 1)); p.x = lerp(x0, x1, u); p.z = z; p.y = Math.sin(u * PI) ** .6 * h; return u; };
const CUTX = [[T.cut, 22], [T.s[0], 8], [T.s[1], -10], [T.s[2], -30]], rickCut = t => { if (t <= CUTX[0][0]) return 22; for (let i = 0; i < 3; i++) if (t < CUTX[i + 1][0]) return lerp(CUTX[i][1], CUTX[i + 1][1], eo(clamp(seg(t, CUTX[i + 1][0] - (i ? .3 : .6), CUTX[i + 1][0] - .02), 0, 1))); return lerp(-30, -34, clamp((t - T.s[2]) * 3, 0, 1)); };
function deepPose(p, n, t, k) {
  const A = ACT[n], fig = A.type === 'fig', ric = n === 'ricky', i = TI(n), Lf = -PI / 2 + .6, Rt = PI / 2 - .6;
  if (n === 'moo') { p.x = 74; p.z = -.5; p.ry = -.35; if (t < PP[18]) return p; if (t < T.bell + 1.1) { p.tilt = inn(t, T.bell - .3, T.bell + .9) ? Math.sin(t * 22) * .2 : 0; p.y = t > T.found ? Math.abs(Math.sin(t * 8)) * .8 : 0; return p; } const u = clamp(seg(t, T.bell + 1.1, T.bell + 1.9), 0, 1); p.x = lerp(74, 64, u); p.z = lerp(0, 13, u); p.y = Math.abs(Math.sin(u * 9)) * 1.2; if (t > T.hit + .3) return glad(p, n, t, k); if (t > PP[19]) p.ry = Lf; return p; }
  if (i < 0) return OFF; const x0 = -44 - i * 5.4, z0 = 4 + (i % 2) * 7;
  if (t < PP[17] && (!ric && n !== 'toast' || t < PP[16])) { const m = go(p, x0 - 44, x0, z0, t, PP[15] + i * .05, T.deadly - .4 + i * .05, k, fig); if (m === 2) { p.ry = Rt; if (n === 'wk0') { p.x = lerp(x0, -38, up(t, T.deadly - .1, T.deadly + .3)); p.z = 13; if (t < T.touch) p.armL = p.armR = [-1.3, .1]; else return scared(p, t, k); } if (ric) { p.armL = p.armR = [-1.4, 1]; } else if (t > T.deadly && fig) p.armL = p.armR = [-1.9, .9]; if (t > PP[16]) return fig ? (t > T.fly ? cheerA(p, t, k) : p) : p; } return p; }
  if ((ric || n === 'toast') && t < PP[18]) { const a = T.fly - .5 + (ric ? 0 : .35), b = PP[17] - .5 + (ric ? 0 : .1), u = flyR(p, t, a, b, ric ? -44 : -52, ric ? 26 : 19, ric ? 15 : 13, ric ? 10 : 0); p.ry = Rt; if (u > 0 && u < 1) { p.lean = ric ? .75 : .2; if (ric) { p.armR = [-2.9, .1]; p.armL = [-2.5, .3]; p.legs = [.25, .1]; } else p.flap = Math.sin(t * 18) * 1; } else if (u >= 1) { p.ry = Lf; if (t > T.froze + .5) return fig ? cheerA(p, t, k) : glad(p, n, t, k); } return p; }
  if (t < PP[18]) { if (t < T.walk) { p.x = n === 'shoto' ? -38 : x0; p.z = n === 'shoto' ? 7 : z0; p.ry = Rt; if (n === 'shoto') { p.armL = p.armR = t > T.froze - .25 ? [-1.55, -.1] : [-.6, .4]; p.lean = .1; p.legs = [.4, -.4]; } else if (t > T.froze + .4 && fig) return cheerA(p, t, k); return p; } const xs = n === 'shoto' ? -38 : x0; p.x = xs + (t - T.walk) * 13; p.z = n === 'shoto' ? 7 : z0; p.ry = Rt; if (n === 'steve') { p.sit = 1; p.ry = Rt + (t - T.walk) * 5; p.armL = p.armR = [-2.6, .5]; return p; } if (n === 'gon') { p.armL = p.armR = [-1.5 + Math.sin(t * 14) * .5, 1.3]; p.roll = Math.sin(t * 9) * .2; p.legs = [.5, -.5]; return p; } return walkA(p, t, k, .6, 10); }
  if (t < PP[19]) { const Q = { ricky: [36, 10], toast: [29, 3], shoto: [23, 11], steve: [18, 4], spider: [42, 14], wk0: [12, 11], cl0: [8, 4], gon: [2, 10] }[n]; const u = up(t, T.cage, T.found); p.x = Q[0] + (ric ? 23 : 17) * u; p.z = Q[1] - (n === 'spider' ? 4 : 0) * u; p.ry = PI / 2 - .45; if (u > 0 && u < 1) return fig ? run(p, t, k) : hopO(p, t, k); if (t > T.found) return fig ? cheerA(p, t, k) : glad(p, n, t, k); if (ric) p.armR = [-1.7, .1]; return p; }
  // the battle: everybody stands in front of Mr. Moo Moo
  const S = LINE[n]; p.x = S[0]; p.z = S[1]; p.ry = Lf; if (n === 'toast') { p.y = 8 + Math.sin(t * 3) * 1; p.flap = Math.sin(t * 16) * .9; }
  if (ric) {
    p.armR = [-1.9, .2]; p.armL = [-.5, .8]; if (t < PP[21]) { p.x += t > PP[20] ? 9 : 0; return p; }
    if (t < PP[22]) { p.x = rickCut(t); p.z = 8; const h = T.s.findIndex(x => inn(t, x - .14, x + .24)); if (h >= 0) { const v = seg(t, T.s[h] - .14, T.s[h] + .12); p.armR = [lerp(-3, -.5, clamp(v, 0, 1)), .4]; p.lean = .3; p.y = 1.5 * pulse(t, T.s[h] - .2, .5); } else if (t > T.cut && t < T.s[2]) { run(p, t, k); p.armR = [-2.6, .3]; p.lean = .3; } if (t > T.s[2] + .5) { p.ry = .1; champ(p); } return p; }
    if (t < PP[24]) { p.armR = [-1.7, .1]; if (t > T.g[0]) { p.lean = -.1; p.nod = -.2; } return p; }
    if (t < PP[25]) { if (t > PP[24]) p.armR = [-1.57, 0]; p.armL = [-1.4, -.3]; p.lean = t > T.blast ? .15 : 0; return p; }
    if (t < PP[26]) { const a = T.jump, H = 21, hx = KX + 5; if (t < a) { p.lean = .35; p.legs = [.6, -.6]; p.armR = [.6, .5]; return p; } if (t < T.hit - .28) { const u = up(t, a, a + .9); p.x = lerp(24, hx + 6, u); p.z = lerp(9, 8, u); p.y = H * Math.sin(u * PI / 2) + Math.sin(t * 3) * .3; if (u < .96) { p.ry = Lf - u * PI * 4; } p.armR = [-3.0, .15]; p.armL = [-2.6, .4]; p.legs = [.7, -.5]; return p; } const v = clamp(seg(t, T.hit - .28, T.hit + .1), 0, 1); p.x = lerp(hx + 6, hx + 3, v); p.z = 8; p.y = lerp(H, 0, v * v); p.armR = [lerp(-3, -.5, v), .1]; p.lean = .5 * (1 - v) + .15; p.legs = [.6, -.6]; if (t > T.hit + .9) { p.lean = 0; p.ry = -.1; champ(p); } return p; }
    p.x = 34; p.z = 10; p.ry = PI / 2 - .5; if (t > T.stop) cheerA(p, t, k); return p; }
  if (n === 'spider' && inn(t, PP[20], PP[21])) { const u = clamp(seg(t, PP[20], T.web), 0, 1); p.x = lerp(31, 22, u); p.z = 14; p.y = Math.sin(u * PI) * 9; if (u < 1) return flipA(p, u * PI * 2); p.armL = [-1.6, -.1]; p.armR = [-1.6 + Math.sin(t * 24) * .15 * (t < T.stuck ? 1 : 0), -.1]; if (t > T.stuck + .6) p.armL = p.armR = [-.4, .95]; return p; }
  if (t > PP[26]) { p.x += 8; p.ry = PI / 2 - .5; return t > T.stop ? (fig ? cheerA(p, t, k) : glad(p, n, t, k)) : p; }
  if (t > T.hit) return fig ? cheerA(p, t, k) : glad(p, n, t, k); if (inn(t, PP[24], PP[25] - .3)) { p.armL = p.armR = [-1.55, -.1]; p.lean = t > T.blast ? .14 : -.05; if (t < T.blast) p.x += Math.sin(t * 40 + k) * .05; return p; } if (inn(t, T.s[0], PP[22])) return fig ? cheerA(p, t, k) : glad(p, n, t, k); if (inn(t, T.strong, PP[20]) || inn(t, T.g[0], PP[24])) return fig ? scared(p, t, k) : p; return fig ? ready(p, t, k) : p;
}
function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, pl = placeAt(t), fig = ty === 'fig', ric = n === 'ricky', i = TI(n);
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25;
  if (n === 'king') return kingPose(p, t);
  if (pl === 'yard') {
    const end = t > PP[27], S = PARTY[n] || (end && EXTRA[n]); if (!S || (n === 'moo' && !end)) return OFF; [p.x, p.z] = S; p.ry = -S[0] * .012;
    if (end) { if (n === 'moo') { p.y = 3.2 + Math.abs(Math.sin(t * 7)) * 1.2; p.tilt = Math.sin(t * 6) * .15; return p; } if (t > PP[28]) { if (ric) { p.armL = [-.4, .9]; return wave(p, t, k); } return fig ? (k % 2 ? dance(p, t, k) : wave(p, t, k)) : glad(p, n, t, k); } if (t > T.nobody) return fig ? cheerA(p, t, k) : glad(p, n, t, k); return fig ? dance(p, t, k) : glad(p, n, t, k); }
    if (t < T.beep[0]) { if (ric && (inn(t, 1, 5.4) || inn(t, T.cake, PP[3]))) { champ(p); p.y = Math.abs(Math.sin(t * 6.5)) * .7; return p; } return fig ? dance(p, t, k) : glad(p, n, t, k); }
    if (t < PP[4]) { if (ric) { p.x = -23; p.z = 27; p.ry = -1.0; p.nod = -.1; p.armR = [-1.5, .1]; if (t < T.beep[0] + .5) p.armR = [-.2, .3]; if (t > T.signal) { p.ry = -.2; p.armL = p.armR = [-1.8, .9]; } return p; } if (n === 'goku' || n === 'chill') p.z -= 4; p.ry = faceTo(S[0], S[1], -33, 25) * .8; if (fig && t < T.beep[1]) p.y = 2 * pulse(t, T.beep[0], .4); return p; }
    if (ric) { p.x = t > T.where + .2 ? 22 : 0; p.z = t > T.where + .2 ? 26 : 17; p.ry = t > T.where + .2 ? 1.0 : 0; if (t < T.where) { p.armR = [-1.7, lerp(.6, -.4, (Math.sin(t * 3) + 1) / 2)]; p.look = Math.sin(t * 5) * .6; } else p.armL = p.armR = [-1.9, t > T.moo ? .8 : .3]; return p; } p.look = Math.sin(t * 4 + k) * .8; if (t > T.where + .2) { p.ry = faceTo(S[0], S[1], 31, 25); if (fig) p.armL = p.armR = [-1.9, .9]; } return p; }
  if (pl === 'dock') {
    const S = DOCKP[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = -S[0] * .01; const grp = n.startsWith('wk') ? 1 : n.startsWith('cl') ? 2 : 0;
    if (t < PP[7]) { if (grp === 1) { const s = Math.sin(t * 6 + k); p.armL = p.armR = [-2.4 - s * .5, .15]; p.y = t > T.work ? Math.abs(Math.sin(t * 7)) * .8 : 0; return p; } if (grp === 2) { p.armL = p.armR = [-.45, .95]; if (t > T.cool) { p.armR = [-2.4, .5]; p.roll = Math.sin(t * 6) * .1; } return p; } if (ric) { champ(p); if (t > T.team) p.y = Math.abs(Math.sin(t * 7)) * .7; return p; } return t > T.team ? (fig ? cheerA(p, t, k) : glad(p, n, t, k)) : p; }
    if (t < T.glass - .1) { p.ry = PI + S[0] * .02; p.z = 11 + (k % 3) * 2; if (Math.abs(p.x) > 36) p.x *= .82; const s = Math.sin(t * 13 + k); p.armR = [-1.9 + s * .7, .1]; p.armL = [-1.5, .2]; if (!fig) return hopO(p, t, k); return p; }
    if (i >= 0) { const s = SUB(t); p.x = s.x + SEATS[n][0]; p.z = s.z + SEATS[n][1]; p.y = s.y + SUBY; p.ry = .25; return fig ? (ric ? champ(p) : wave(p, t, k)) : p; } if (n === 'goku' || n === 'snaky') return OFF; p.z = 6; p.ry = S[0] < 0 ? 1.4 : -1.4; return fig ? cheerA(p, t, k) : glad(p, n, t, k); }
  if (pl === 'sea') { if (i < 0) return OFF; const s = SUB(t); p.x = s.x + SEATS[n][0]; p.z = s.z + SEATS[n][1]; p.y = s.y + SUBY; p.ry = PI / 2 - .75; if (ric) { p.armR = [-1.6, .1]; p.armL = [-1.3, .2]; return p; } if (inn(t, T.alien, T.fight)) return fig ? scared(p, t, k) : p; if (t > PODT(3)) return fig ? cheerA(p, t, k) : p; return fig ? ready(p, t, k) : p; }
  if (pl === 'isle') {
    if (t < PP[6]) return OFF;
    if (t > PP[26]) { const Q = { ricky: [0, 14], moo: [7, 15], toast: [-8, 14], spider: [14, 13], shoto: [-15, 13], steve: [21, 12], wk0: [-22, 12], cl0: [28, 11], gon: [-29, 11], lt0: [-11, 4], lt1: [-3, 3], lt2: [5, 3], lt3: [13, 4] }[n]; if (!Q) return OFF; [p.x, p.z] = Q; p.ry = -Q[0] * .012; return fig ? cheerA(p, t, k) : glad(p, n, t, k); }
    if (i < 0) return OFF; const Q = [-34 + (7 - i) * 3.4, 3 + (i % 3) * 6]; p.ry = PI / 2 - .5;
    if (t < T.land + .1 + i * .06) { const s = SUB(t); p.x = s.x + SEATS[n][0]; p.z = s.z + SEATS[n][1]; p.y = s.y + SUBY; return p; }
    if (t < T.fin - .3) { const s = SUB(T.land), u = clamp(seg(t, T.land + .1 + i * .06, T.land + .9 + i * .06), 0, 1); p.x = lerp(s.x + SEATS[n][0], Q[0], u); p.z = lerp(s.z + SEATS[n][1], Q[1], u); p.y = lerp(s.y + SUBY, 0, u) + Math.sin(u * PI) * 9; if (u < 1) p.armL = p.armR = [-2.6, .5]; else if (fig) ready(p, t, k); return p; }
    if (t < PP[11]) { const my = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter(j => j % 8 === i), nx = my.find(j => t < FINT(j) + .3) ?? my.at(-1), tH = FINT(nx), u = up(t, T.fin - .3, T.fin + 2.4); p.x = lerp(Q[0], Q[0] + 28, u); p.z = Q[1]; const a = clamp(seg(t, tH - .35, tH), 0, 1) * (1 - clamp(seg(t, tH + .05, tH + .3), 0, 1)); p.x = lerp(p.x, FINX(nx) - .5, a); p.z = lerp(p.z, FINZ(nx), a); if (a > .02) { p.y = Math.sin(a * PI * .6) * 3; p.armR = [lerp(-2.9, -.9, a), .1]; p.armL = [-1, .5]; p.legs = i % 2 ? [.2, -1.4 * a] : [.5, -.5]; return p; } return fig ? run(p, t, k) : hopO(p, t, k); }
    p.x = -36 + (7 - i) * 3.6; p.z = 2 + (i % 3) * 7; if (t < T.king) { p.nod = t > T.king - .5 ? -.5 : 0; return fig ? ready(p, t, k) : p; } if (t < T.endless) { p.y = 3 * pulse(t, T.king, .5); return fig ? scared(p, t, k) : p; } if (t < PP[12]) return fig ? scared(p, t, k) : p;
    if (ric) { p.x = -11; p.z = 11; const h = T.beat.findIndex(x => inn(t, x - .3, x + .35)); p.armR = [-2.2, .2]; p.armL = [-.5, .8]; if (h >= 0) { const v = clamp(seg(t, T.beat[h] - .16, T.beat[h] + .08), 0, 1); p.x += 4 * pulse(t, T.beat[h] - .3, .6); p.armR = [lerp(-3, -.5, v), .2]; p.lean = .3 * v; } if (t > T.more[1] + .3) { p.armL = p.armR = [-1.9, 1]; p.lean = -.12; } return p; }
    p.x = [0, -19, -24, -17, -31, -27, -35, -39][i]; p.z = [0, 5, 13, 16, 7, 17, 13, 5][i]; if (inn(t, T.beat[0], T.more[0])) return fig ? cheerA(p, t, k) : glad(p, n, t, k); return t > T.more[1] && fig ? scared(p, t, k) : fig ? ready(p, t, k) : p; }
  if (pl === 'light') {
    if (n.startsWith('lt')) { const j = +n[2], Q = [[11, 10], [19, 6], [27, 9], [34, 4]][j]; [p.x, p.z] = Q; p.ry = -.75; if (t < T.kind) return j ? wave(p, t, k) : p; if (t < PP[14]) { if (j === 0) { p.armR = [-1.4, .4 + Math.sin(t * 5) * .2]; p.armL = [-1.4, .4 - Math.sin(t * 5) * .2]; p.nod = Math.sin(t * 7) * .08; if (t > T.help) { p.armL = p.armR = [-2.4, .7]; } return p; } return t > T.help ? cheerA(p, t, k) : p; } if (t < T.core1) { if (j === 0) { p.x = 8; p.z = 12; p.ry = -.7; p.armR = [-2.3, -.5]; p.lean = .18; } return p; } p.x = [14, 22, 29, 36][j]; p.z = [13, 9, 13, 8][j]; p.ry = -.9; if (j === 0) p.armR = [-1.7 + Math.sin(t * 4) * .15, 0]; return p; }
    if (i < 0) return OFF; const x1 = -6 - i * 5.6, z1 = 8 + (i % 2) * 6, m = go(p, x1 - 62, x1, z1, t, PP[13] - .5 + i * .04, T.kind - .1 + i * .06, k, fig); if (m !== 2) return p; p.ry = .75; if (t > T.core1) { p.x = -12 - i * 5.2; p.z = 11 + (i % 2) * 5; p.ry = .85; if (t > T.hidden && fig) p.armL = p.armR = [-1.9, .9]; return p; } if (inn(t, T.help, PP[14])) return fig ? cheerA(p, t, k) : glad(p, n, t, k); if (t > T.secret) { p.lean = fig ? .14 : 0; } return p; }
  if (pl === 'deep') return deepPose(p, n, t, k);
  return OFF;
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return (f.arms[i].hand).localToWorld(V(0, dy, 0)); };

// ============ state ============
const LOOK = { yard: ['#ffd8b0', 2.2, 2.8, .52, .6], isle: ['#d8b0ff', 1.7, 2.1, .42, .6], dock: ['#fff4e0', 2.6, 3.0, .6, .5], sea: ['#a8e0ff', 1.7, 2.6, .5, .6], light: ['#fff6e4', 2.2, 2.6, .5, .5], deep: ['#ffd0b0', 1.4, 2.3, .44, .6] };
const COREP = () => N(COREX, -6, 8.4), GH = [];
function state(t0) {
  const t = q(t0), st = shotAt(t0), pl = placeAt(t0), at2 = pl === 'isle' && t0 > PP[26], sun = at2 ? up(t0, T.dawn + .3, T.dawn + 1.8) : 0, [kc, ki, sk, env, hl] = LOOK[pl], R0 = ACT.ricky.f.root.position;
  setDusk(set, scene, .5); set.sky.key.color.set(kc).lerp(new THREE.Color('#fff4e0'), sun); set.sky.key.intensity = ki + sun * .9; set.sky.softKey.intensity = sk + sun * .8; scene.environmentIntensity = env + sun * .16; HL.forEach(l => l.intensity = l.userData.i * hl);
  Object.entries(SETS).forEach(([k, g]) => g.visible = k === pl); new Set(Object.values(SKY)).forEach(m => m.visible = false); (at2 && sun > .45 ? blue : SKY[pl]).visible = true; DESK.forEach(o => o.visible = false);
  if (pl === 'yard') { const e = t0 > PP[27]; yard.set(t0, 1); disco.visible = t0 < T.beep[0] || e; if (disco.visible) disco.set(t0, 1); radio.visible = !e; radio.set(t0, T.beep[0]); seat.visible = !e; seat.q.visible = t0 > T.where; seat.q.scale.setScalar(1 + .15 * Math.sin(t0 * 8)); }
  if (pl === 'dock') dock.set(t0); if (pl === 'sea') sea.set(t0, (t0 - PP[8]) * 17); if (pl === 'isle') isle.set(t0, sun); if (pl === 'light') { lland.set(t0); map.visible = t0 > T.core1 - .02; const k = eo(clamp((t0 - T.core1) / .4, 0, 1)); map.scale.setScalar(Math.max(.01, 1.05 * k)); map.rotation.y = Math.sin(t0 * .8) * .12; map.set(t0, clamp(seg(t0, T.hidden, T.below), 0, 1)); }
  if (pl === 'deep') { const lit = t0 > T.stop; deep.set(t0, { ice: clamp(seg(t0, T.froze + .1, T.walk + .15), 0, 1), lit }); cage.open(eo(clamp(seg(t0, T.bell + .7, T.bell + 1.1), 0, 1))); }
  // the cast
  Object.entries(ACT).forEach(([n, a]) => { const r = actorPose(n, t); a.f.pose({ ...W3(r), t: t0, blink: r.blink || (blink(t, a.k) && a.type === 'fig') }); });
  sword.visible = pl === 'isle' && !at2 && t0 > T.land + 1 || pl === 'deep' && t0 > PP[19]; if (sword.visible) sword.set(t0, 1 + (t0 > PP[25] && t0 < PP[26] ? .35 : 0));
  dooms.begin(); doomsAt(t).forEach(d => dooms.add1({ ...d, v: N(d.x, d.z, d.y) })); dooms.end();
  // submarine
  { const s = SUB(t0), on = s && !(pl === 'dock' && t0 < PP[7]); sub.visible = !!on; if (on) { sub.position.copy(N(s.x, s.z, s.y)); sub.rotation.z = pl === 'sea' ? -.16 * (1 - up(t0, T.alien - 1.4, T.alien - .4)) : 0; if (pl === 'sea' && t0 < T.alien - .4) sub.rotation.z = 0; sub.set(t0, pl === 'dock' ? clamp(seg(t0, T.build, T.glass - .2), 0, 1) : 1, pl === 'sea' ? 1 : pl === 'isle' && t0 < T.land ? 1 : pl === 'dock' && t0 > T.glass + 1.6 ? .7 : 0); } }
  // the bell and the dumbbells
  { const v = pl === 'deep' && t0 > PP[18] && t0 < PP[27]; bell.visible = v; if (v) { bell.position.copy(ACT.moo.f.root.position).add(V(Math.sin(ACT.moo.f.root.rotation.y - .35) * 3.3, 3.8, Math.cos(ACT.moo.f.root.rotation.y - .35) * 3.3)); bell.scale.setScalar(.9); bell.rotation.z = inn(t0, T.bell - .3, T.bell + .9) ? Math.sin(t0 * 26) * .5 : 0; } }
  { let v = false; if (pl === 'dock' && t0 < PP[7]) { v = true; const a = handOf('wk0', 0, -.4), b = handOf('wk0', 1, -.4); dumb.position.copy(a.add(b).multiplyScalar(.5)); dumb.rotation.set(0, ACT.wk0.f.root.rotation.y, 0); dumb.scale.setScalar(1.25); } if (pl === 'deep' && inn(t0, PP[15], T.touch + .55)) { v = true; const a = handOf('wk0', 0, -.4), b = handOf('wk0', 1, -.4); dumb.position.copy(a.add(b).multiplyScalar(.5)); dumb.rotation.set(0, ACT.wk0.f.root.rotation.y, 0); dumb.scale.setScalar(1); const u = clamp(seg(t0, T.touch - .1, T.touch + .5), 0, 1); if (u > 0) { dumb.position.lerp(N(-27, 14, 0), u); dumb.position.y += Math.sin(u * PI) * 3 - u * u * 3; dumb.rotation.set(u * 5, u * 3, 0); } } dumb.visible = v; }
  // the core
  { const v = pl === 'deep' && t0 > PP[17], off = t0 > T.stop; core.visible = v && !off; coreG.visible = v && off; const pu = [T.kept + .5, ...T.g].reduce((s, x) => s + pulse(t0, x - .1, .5), 0), k = t0 > PP[26] && !off ? .5 + .5 * Math.sin(t0 * 40) : 0; const c = off ? coreG : core; c.position.copy(COREP()); c.position.y += Math.sin(t0 * 2) * .3; c.scale.setScalar((off ? 2.3 : 2.5) * (1 + .3 * pu + .1 * k)); c.set(t0, .9 + pu); }
  // signal rings over the island
  { const v = pl === 'isle' && t0 < T.evil; rings.forEach((r, i) => { r.visible = v; const u = ((t0 - PP[5]) / 2 + i / 5) % 1; r.scale.setScalar(8 + u * 60); r.position.copy(N(8, -30, 36 + u * 34)); r.material.opacity = (1 - u) * .9; }); }
  // webs, slashes, beams
  webs.forEach((w, i) => { const v = pl === 'deep' && inn(t0, T.web, T.stuck); let on = false, g = V(); if (v) { const j = Math.floor((t0 - T.web - .02) / .07) - i * 2; if (j >= 0 && j < 15 || t0 > T.web + 1.1 && i < 3) { const [x, z] = GRID[clamp(j, 0, 14) === j ? 14 - j : 12 + i]; on = true; g = N(x, z, 4); } } w.update(handOf('spider', i % 2, -.5), g, on); });
  { const SL = [[T.s[0], N(6, 8, 5)], [T.s[1], N(-13, 8, 5)], [T.s[2], N(-31, 8, 5)], [T.hit, N(KX - 3, 7, 12)]]; slashes.forEach((s, i) => { const [x, v] = SL[i], u = seg(t0, x - .06, x + .42); if (pl !== 'deep' || u <= 0 || u >= 1) { s.visible = false; return; } s.fade(1 - u * u); s.position.copy(v); s.scale.setScalar((i === 3 ? 1.7 : 1.15) * (.7 + u * .5)); s.rotation.set(0, PI * .9, i === 3 ? -1.2 + u * .5 : [.5, -.6, .4][i]); });
    const b = pl === 'isle' ? T.beat.find(x => inn(t0, x - .06, x + .42)) : undefined; if (b) { const u = seg(t0, b - .06, b + .42), s = slashes[0]; s.fade(1 - u * u); s.position.copy(N(0, 11, 5)); s.scale.setScalar(.8 + u * .3); s.rotation.set(0, 0, -.5); } }
  const pw = (a, b) => up(t0, a, a + .1) * (1 - up(t0, b - .2, b));
  Object.entries(beams).forEach(([n, b], i) => { b.visible = false; if (pl !== 'deep' || !inn(t0, T.blast, T.blast + 1.9)) return; const h = n === 'toast' ? ACT.toast.f.root.position.clone().add(V(-2.4, 5.8, 1.6)) : handOf(n, 1, -1), e = n === 'ricky' || i % 2 === 0 ? N(KX - 2, KZ, 12 + i * .5) : N(-60, -8 + i * 4, 4); b.update(h, e, pw(T.blast, T.blast + 1.9), t0); });
  iceB.visible = false; if (pl === 'deep' && inn(t0, T.froze - .15, T.walk + .1)) iceB.update(handOf('shoto', 1, -1), N(lerp(-30, 12, up(t0, T.froze, T.walk)), 6, .2), pw(T.froze - .15, T.walk + .1), t0);
  subB.forEach((b, i) => { b.visible = false; if (pl !== 'sea') return; for (let j = i; j < NPOD; j += 3) if (inn(t0, PODT(j) - .16, PODT(j) + .2)) { const s = SUB(t0), [x, y, z] = podP(j, PODT(j)); b.update(N(s.x + 24, s.z, s.y - 1), N(x, z, y + 3), pw(PODT(j) - .16, PODT(j) + .2), t0); } });
  // sparks
  { let on = false; for (let i = 0; i < MN; i++) { let s = 0, v = V(0, -500, 0); const h1 = hash(i * 3 + 1), h2 = hash(i * 7 + 5);
      if (pl === 'deep' && (inn(t0, PP[24], T.blast + .4) || inn(t0, T.jump, T.hit))) { on = true; const u = (t0 * .8 + h1) % 1, a = h2 * PI * 2 + t0 * 2; v = R0.clone().add(V(Math.sin(a) * 5, u * 15 - 1, Math.cos(a) * 5)); s = (1 - u) * .8; }
      if (pl === 'deep' && inn(t0, T.stop - .05, T.dawn)) { on = true; const u = clamp((t0 - T.stop) / 1.4, 0, 1), a = h2 * PI * 2; v = COREP().add(V(Math.sin(a) * u * 34 * h1, u * 14 * (h1 - .1), Math.cos(a) * u * 20 * h2)); s = (1 - u * .8) * 1; }
      if (pl === 'light') { on = true; const u = (t0 * .06 + h1) % 1; v = N(-75 + hash(i + 200) * 150 + Math.sin(t0 + i) * 2, -30 + h2 * 60, 2 + u * 26); s = Math.sin(u * PI) * .6; }
      if (at2 && t0 > T.dawn + .2) { on = true; const u = clamp((t0 - T.dawn - .2) / 3.4, 0, 1), a = h2 * PI * 2; v = N(8 + Math.cos(a) * u * 70 * (.3 + h1), -30 + Math.sin(a) * u * 50 * (.3 + h1), 14 + u * 24 * h2); s = (1 - u) * 1.3; }
      mote(i, v, s); } motes.visible = on; motes.instanceMatrix.needsUpdate = true; }
  { let k = 0; if (pl === 'deep') k = inn(t0, T.fly - .5, PP[17]) ? .4 : inn(t0, T.cut, T.s[2] + .5) ? .5 : inn(t0, PP[24], PP[26]) ? .45 : 0; [auraR, auraR2].forEach(a => { a.set(t0, k); a.position.copy(R0).add(V(0, 4, 0)); }); auraS.set(t0, pl === 'deep' ? up(t0, T.shoto, T.shoto + .3) * (1 - up(t0, T.walk, T.walk + .4)) * .8 : 0); auraS.position.copy(ACT.shoto.f.root.position).add(V(0, 4, 0)); }
  const CT = [T.cake, T.nobody, T.dawn + 1.2]; blasts.forEach((b, i) => b.update(t0, CT[i], (i === 2 ? at2 : pl === 'yard') ? 1e4 : 0, Nc([0, -26, 24][i], 6, 0), V([0, .45, -.45][i], 1.05, 0)));
  { let c = '#fff0d0', v = 60, p = Nc(0, 18, 18); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (pl === 'yard') { c = ['#ff4ad8', '#3ad8ff', '#ffd23a', '#7dff7a'][Math.floor(t0 * 3.6) % 4]; v = 200; p = Nc(4, 20, 18); F(T.beep[0], PP[4], '#ff5a4a', 160 + 200 * Math.max(0, Math.sin((t0 - T.beep[0]) * 10)), Nc(-30, 18, 28)); F(PP[4], PP[5], '#fff0d0', 160, Nc(26, 16, 34)); } if (pl === 'isle') { c = sun > .4 ? '#fff0c0' : '#8dff6a'; v = 170; p = Nc(0, 20, 20); F(T.king, T.king + .5, '#ff5a4a', 600, Nc(18, 14, 10)); F(T.king + .5, PP[13], '#ff6a5a', 240, Nc(14, 24, 18)); } if (pl === 'sea') { c = '#9ae8ff'; v = 300; p = Nc(-10, 32, 26); } if (pl === 'light') { c = '#ffe8b0'; v = 120; p = Nc(0, 20, 22); } if (pl === 'deep') { c = '#ffb05a'; v = 420; p = Nc((cam.x ?? -26), 18, 16); F(PP[16], T.froze, '#8dff7a', 380, Nc(-10, 12, 14)); F(T.froze, PP[18], '#a8ecff', 520, Nc(-10, 16, 14)); F(PP[18], T.cage, '#ff6a4a', 420, Nc(48, 16, 8)); F(T.kept, PP[23], '#ff5a4a', 460, Nc(10, 18, 18)); F(T.blast, T.blast + 1.9, ['#ffd23a', '#7ff0ff', '#ff9af0'][Math.floor(t0 * 12) % 3], 700, Nc(4, 20, 14)); F(T.hit, T.hit + .5, '#fff0a0', 900, Nc(-8, 18, 14)); F(T.stop, T.dawn, '#ffe8a0', 700, Nc(44, 20, 12)); } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s), DP = i => DC[i % 4];
  for (let i = 0; i < 9; i++) { pf(T.build + (i + .8) * (T.glass - .3 - T.build) / 10, N(-20 + i * 5, 4, 10 + (i % 3) * 4), 9, '#ffffff', 1.3); const [x, y, z] = podP(i, PODT(i)); pf(PODT(i), N(x, z, y + 3), 20, DP(i), 1.8); }
  pf(T.land, N(-44, 10, 1), 18, '#d8c8f0', 1.8); for (let i = 0; i < 12; i++) pf(FINT(i), N(FINX(i) + 4, FINZ(i), 5), 16, i % 2 ? '#ffd23a' : DP(i), 1.6); for (let i = 0; i < 8; i++) pf(T.king + i * .02, N(24 + Math.cos(i * .8) * 11, -3 + Math.sin(i * .8) * 9, 1), 16, i % 2 ? '#c8a8e8' : '#ff8a5a', 2.4);
  T.beat.forEach((x, i) => pf(x, N(i ? 5 : 0, 10, 5), 24, '#ffd23a', 1.8)); T.more.forEach((x, i) => { pf(x + .1, N(0, 12, 3), 18, '#a8ff8a', 1.6); pf(x + .1, N(9, 8, 3), 18, '#a8ff8a', 1.6); });
  for (let i = 0; i < 6; i++) pf(T.touch + .42 + i * .12, N(-27 + (i % 3) * 1.2, 14, 0), 10, '#8dff5a', 1.3); for (let i = 0; i < 8; i++) pf(T.froze + .1 + i * .09, N(-30 + i * 6, 6 + (i % 3) * 4, 1), 10, '#d8f8ff', 1.4);
  GRID.forEach(([x, z], i) => { pf(T.web + .1 + (14 - i) * .07, N(x, z, 4), 5, '#ffffff', 1); pf(CUT(i), N(x, z, 4), 9, i % 2 ? '#ffd23a' : DP(i), 1.5); }); BIG.forEach(([x, z], i) => { pf(BACK(i), N(x, z, 3), 10, '#ff6a5a', 1.6); pf(DEEPB([x, z]), N(x, z, 6), 12, i % 2 ? '#ffd23a' : DP(i), 1.9); }); TAIL.forEach(([x, z], i) => { if (i % 3 === 0) pf(DEEPB([x, z]), N(x, z, 4), 8, DP(i), 1.7); }); T.g.forEach(x => BIG.forEach(([a, b], i) => i % 2 || pf(x, N(a, b, 1), 6, '#ff8a6a', 1.5)));
  pf(T.jump, N(24, 9, .5), 18, '#e8d8b0', 1.6); for (let i = 0; i < 7; i++) pf(T.hit + i * .05, N(KX - 6 + (i % 3) * 4, 4, 4 + i * 2.6), 20, ['#ffd23a', '#c88aff', '#ffffff'][i % 3], 2.4); pf(T.stop, COREP(), 28, '#ffe27a', 2.2); pf(T.bell + 1, N(74, 5, 6), 14, '#ffd23a', 1.4);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 7.8)); pos = Nc(-46, 50, 112).lerp(Nc(0, 11, 56), w); look = Nc(0, 10, -14).lerp(Nc(0, 11, -6), w); fov = 54; span = 100; focus = Nc(0, 7, 8); aper = 3; break; }
    case 'party': S(Nc(-26, 13, 50), Nc(12, 14, 50), Nc(-6, 9, -4), Nc(2, 9.6, -4), 56, Nc(0, 6, 10), 3, 90); break;
    case 'beep': S(Nc(-24, 10, 52), Nc(-26, 10, 47), Nc(-26, 8.4, 20), Nc(-27.4, 9, 22), 50, Nc(-29, 8, 26), 4, 70); break;
    case 'who': S(Nc(-16, 9, 38), Nc(16, 9, 38), Nc(-10, 7, 6), Nc(10, 7, 6), 52, Nc(0, 6, 14), 4, 76); break;
    case 'seat': S(Nc(29, 9, 50), Nc(28.4, 8, 43.6), Nc(26, 6.6, 20), Nc(27, 6.4, 22), 50, Nc(28, 5, 25), 4, 60); break;
    case 'far': S(Nc(-70, 84, 190), Nc(-40, 58, 150), Nc(0, 14, -10), Nc(2, 14, -16), 46, Nc(0, 10, -10), 1.5, 130); break;
    case 'evil': S(Nc(-14, 13, 46), Nc(-6, 10, 33), Nc(4, 11, -20), Nc(4, 11, -22), 58, Nc(0, 6, 0), 3, 96); break;
    case 'team': S(Nc(-6, 13, 66), Nc(4, 12, 61), Nc(0, 11.4, -4), Nc(0, 11.4, -4), 60, Nc(0, 6, 12), 2.5, 96); break;
    case 'build': S(Nc(-16, 15, 62), Nc(10, 15, 58), Nc(0, 11, -4), Nc(2, 11, -4), 54, Nc(0, 9, 4), 2.5, 90); break;
    case 'glass': S(Nc(26, 13, 42), Nc(10, 12, 36), Nc(4, 11, -6), Nc(3, 11.4, -6), 54, Nc(2, 10, -2), 3, 80); break;
    case 'dive': { const s = SUB(t); pos = Nc(s.x + 16, lerp(30, 20, u), 60); look = Nc(s.x + 8, s.y - 1, 0); fov = 52; focus = Nc(s.x, s.y, 4); aper = 2.5; span = 90; break; }
    case 'alien': S(Nc(12, 19, 64), Nc(14, 20, 60), Nc(8, 21, 0), Nc(11, 21, 0), 56, Nc(8, 20, 2), 2.5, 100); break;
    case 'fight': S(Nc(6, 21, 60), Nc(16, 20, 58), Nc(9, 21, 0), Nc(9, 21, 0), 56, Nc(8, 20, 2), 2.5, 100); shake = sk([...Array(NPOD)].map((_, i) => PODT(i)), .16, .5); break;
    case 'land': S(Nc(-34, 14, 62), Nc(-28, 13, 54), Nc(-44, 10, 0), Nc(-34, 9, 2), 56, Nc(-40, 8, 8), 3, 90); shake = sk([T.land], .3, .7); break;
    case 'fin': S(Nc(-16, 13, 50), Nc(8, 13, 48), Nc(-12, 7, 2), Nc(8, 7.4, 2), 56, Nc(-4, 6, 8), 3, 88); shake = sk([...Array(12)].map((_, i) => FINT(i)), .14, .4); break;
    case 'king': { const w = eo(clamp(seg(t, T.king - .3, T.king + .5), 0, 1)); pos = Nc(-10, 11, 48).lerp(Nc(2, 9, 40), w); look = Nc(0, 9, 0).lerp(Nc(12, 13, -4), w); fov = 58; focus = Nc(16, 10, 2); aper = 3; span = 84; shake = sk([T.king], .8, 2); break; }
    case 'endless': S(Nc(-6, 22, 56), Nc(-10, 34, 78), Nc(12, 8, -6), Nc(12, 6, -8), 58, Nc(12, 6, 0), 1.5, 110); break;
    case 'beat': S(Nc(-2, 11, 46), Nc(4, 14, 54), Nc(0, 7, 4), Nc(4, 7.6, 2), 52, Nc(0, 5, 10), 3, 80); shake = sk(T.beat, .25, .8); break;
    case 'light': S(Nc(-26, 14, 58), Nc(-8, 13, 54), Nc(-16, 10, -4), Nc(-2, 10, -4), 58, Nc(-8, 7, 8), 2.5, 96); break;
    case 'kind': S(Nc(2, 9.4, 40), Nc(3, 9, 35), Nc(5, 7.6, 6), Nc(6, 7.6, 7), 50, Nc(7, 6, 10), 4, 72); break;
    case 'secret': S(Nc(4, 8.6, 33), Nc(3, 8, 28), Nc(2, 7, 9), Nc(2.4, 6.8, 10), 46, Nc(4, 6, 12), 5, 60); break;
    case 'map': S(Nc(0, 14, 47), Nc(1, 12, 38), Nc(0, 8.6, 8), Nc(0, 8, 8), 52, Nc(0, 9, 12), 4, 72); break;
    case 'down': S(Nc(-58, 13, 52), Nc(-46, 13, 52), Nc(-60, 9, 0), Nc(-46, 8, 0), 56, Nc(-52, 6, 8), 3, 84); break;
    case 'deadly': S(Nc(-28, 11, 44), Nc(-29, 9.6, 38), Nc(-33, 4.4, 6), Nc(-34, 4.4, 8), 52, Nc(-33, 4, 12), 4, 66); break;
    case 'fly': { const x = clamp(ACT.ricky.f.root.position.x - SP.x, -50, 28); pos = Nc(lerp(-30, 4, u), 15, 56); look = Nc(lerp(x, -12, .25), 9, 2); fov = 54; focus = Nc(x, 10, 8); aper = 3; span = 86; break; }
    case 'shoto': S(Nc(-26, 7, 27), Nc(-28, 7, 24), Nc(-38, 6.4, 6), Nc(-38, 6.4, 6), 46, Nc(-38, 6, 7), 5, 56); break;
    case 'froze': S(Nc(-16, 17, 54), Nc(-10, 17, 54), Nc(-14, 4, 0), Nc(-10, 4, 0), 58, Nc(-14, 3, 6), 2.5, 88); break;
    case 'walk': S(Nc(-18, 13, 50), Nc(0, 13, 48), Nc(-20, 6, 2), Nc(-2, 6, 2), 56, Nc(-10, 5, 8), 3, 88); break;
    case 'core': S(Nc(32, 12, 48), Nc(48, 10, 34), Nc(40, 8.6, -2), Nc(52, 8.8, -5), 52, Nc(48, 8, 0), 3.5, 76); break;
    case 'cage': S(Nc(66, 11, 44), Nc(72, 8.6, 32), Nc(66, 7, 2), Nc(70, 6.2, 3), 50, Nc(70, 5, 3), 4, 66); break;
    case 'back': S(Nc(10, 14, 58), Nc(4, 14, 58), Nc(4, 8, 0), Nc(-1, 7.6, 0), 60, Nc(0, 5, 6), 2.5, 100); break;
    case 'strong': S(Nc(12, 6.4, 34), Nc(8, 6, 30), Nc(-6, 6.4, 2), Nc(-7, 6.4, 3), 52, Nc(-3, 5, 8), 3.5, 76); break;
    case 'web': S(Nc(14, 14, 54), Nc(6, 13, 52), Nc(5, 7, 2), Nc(0, 6.6, 2), 58, Nc(4, 6, 8), 3, 92); break;
    case 'stuck': S(Nc(2, 7, 33), Nc(-4, 6.4, 30), Nc(-4, 5.4, 4), Nc(-8, 5.2, 4), 50, Nc(-5, 5, 9), 4, 72); break;
    case 'cut': S(Nc(2, 14, 56), Nc(-10, 13, 52), Nc(-1, 6.4, 2), Nc(-9, 6.4, 2), 58, Nc(-6, 5, 8), 3, 94); shake = sk(T.s, .2, .9); break;
    case 'kept': S(Nc(50, 11, 31), Nc(51, 10, 25), Nc(COREX, 8.4, -6), Nc(COREX, 8.2, -6), 48, Nc(COREX, 8, -4), 4, 60); break;
    case 'grow': S(Nc(10, 9, 50), Nc(8, 9, 56), Nc(-6, 7, 2), Nc(-5, 9, 2), 58, Nc(-5, 7, 8), 3, 92); shake = sk(T.g, .25, 1); break;
    case 'king2': S(Nc(4, 7, 46), Nc(8, 7, 44), Nc(-26, 11, 0), Nc(-8, 12, 0), 60, Nc(-12, 10, 4), 3, 96); shake = Math.sin(t * 9) ** 2 > .9 ? .5 : 0; break;
    case 'every': S(Nc(12, 21, 58), Nc(18, 27, 66), Nc(-24, 6, 0), Nc(-22, 5, 0), 60, Nc(-16, 8, 4), 2, 120); break;
    case 'count': S(Nc(17, 8.4, 40), Nc(20, 7.4, 33), Nc(35, 6.8, 5), Nc(35, 7, 6), 54, Nc(33, 6, 9), 4, 70); break;
    case 'blast': S(Nc(2, 17, 62), Nc(-6, 17, 64), Nc(2, 9, 0), Nc(-6, 9, 0), 62, Nc(0, 8, 6), 2, 120); shake = sk([T.blast], 1.8, 1); break;
    case 'jump': { const w = eio(clamp(seg(t, T.jump - .1, T.jump + 1), 0, 1)); pos = Nc(20, 8, 44).lerp(Nc(10, 17, 48), w); look = Nc(12, 8, 4).lerp(Nc(-5, 18, 2), w); fov = 58; focus = Nc(4, 14, 8); aper = 3; span = 88; break; }
    case 'hit': S(Nc(8, 11, 50), Nc(-4, 9, 42), Nc(-8, 12, 2), Nc(-16, 6, 4), 56, Nc(-10, 9, 6), 3, 88); shake = sk([T.hit], .7, 2); break;
    case 'stop': S(Nc(44, 12, 46), Nc(46, 13, 50), Nc(48, 8.4, -2), Nc(46, 8.4, -2), 54, Nc(48, 7, 4), 3, 80); break;
    case 'dawn': S(Nc(-12, 14, 56), Nc(4, 21, 72), Nc(0, 11, -8), Nc(2, 13, -14), 58, Nc(0, 8, 8), 2.5, 104); break;
    case 'home': S(Nc(-14, 11, 48), Nc(6, 11, 44), Nc(-2, 8.4, 4), Nc(4, 8.4, 6), 54, Nc(4, 7, 12), 3.5, 80); break;
    case 'all': S(Nc(0, 14, 56), Nc(0, 17, 64), Nc(0, 9, -2), Nc(0, 9.6, -4), 58, Nc(0, 6, 8), 2.5, 96); break;
    case 'see': S(Nc(2, 9, 41), Nc(3, 8.4, 36), Nc(2, 8, 8), Nc(3, 8, 9), 50, Nc(2, 6, 14), 4, 66); break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 29', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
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
function counter(t, a, b) { if (!inn(t, a, b)) return; const m = [[a, '1'], [T.more[0] + .15, '2'], [T.more[1] + .2, '4'], [T.more[1] + .75, '12'], [T.more[1] + 1.1, '99+']].filter(x => t >= x[0]).pop(), al = Math.min(1, (t - a) / .25, (b - t) / .25), s = 1 + .35 * Math.max(0, 1 - (t - m[0]) / .25); g.save(); g.globalAlpha = al; g.translate(1600, 150); g.fillStyle = 'rgba(30,14,50,.85)'; g.beginPath(); g.roundRect(-210, -92, 420, 184, 34); g.fill(); g.lineWidth = 8; g.strokeStyle = '#7dff5a'; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#d8c8f0'; g.font = '700 42px Fredoka'; g.fillText('MINIONS', 0, -52); g.scale(s, s); g.fillStyle = '#7dff5a'; g.font = '700 108px Fredoka'; g.fillText(m[1], 0, 32); g.restore(); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  T.beep.forEach(x => flash(x, .3, '255,60,40', .35)); flash(T.glass, .4, '200,245,255', .7); flash(T.king, .5, '255,170,150', .9); T.beat.forEach(x => flash(x, .2, '255,240,200', .5)); flash(T.froze, .5, '210,245,255', .8); T.s.forEach(x => flash(x, .15, '255,240,180', .25)); T.g.forEach(x => flash(x, .25, '255,90,60', .4)); flash(T.blast, .6, '255,255,255', 1); flash(T.hit, .3, '255,245,200', .7); flash(T.stop, .6, '255,240,190', .9); flash(T.dawn, .5, '255,255,240', .9); flash(T.core1, .3, '255,240,190', .5); [2, 3, 5, 7, 9, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 28].forEach(i => flash(PP[i], .3, '255,255,255', .6));
  nameTag(t, T.evil + .8, PP[6], 'The Dooms people', V(SP.x + 8, NY + 13, SP.z - 6), '#6b2fa0'); nameTag(t, T.king + .55, T.endless, "The Doom's King", headOf('king', 25.5), '#a2182e'); nameTag(t, T.shoto, T.froze - .2, 'Shoto', headOf('shoto', 9.6), '#2a8ac8'); nameTag(t, T.kind + .2, T.help + 1.2, 'The light people', headOf('lt0', 11.4), '#d8801a'); nameTag(t, T.work, T.cool + 1.4, 'Workout server', headOf('wk0', 10.6), '#c91a09'); nameTag(t, T.cool, PP[7], 'Cool server', headOf('cl0', 9.8), '#14506a');
  counter(t, PP[12] + .2, PP[13]);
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
  burst(t, T.cake, 1430, 300, 'CAKE!', '#ff9ad0', 1.1); T.beep.forEach((x, i) => burst(t, x, [1040, 1300, 1120][i], [260, 330, 460][i], 'BEEP!', '#ff9a8a', .55)); stamp(t, T.signal + .1, PP[4] - .05, 'A SIGNAL!', '#e4231b', 780, 165); stamp(t, T.moo + .2, PP[5] - .05, 'WHERE IS MOO MOO?', '#e0308a', 1230, 165); stamp(t, PP[5] + .7, T.evil - .1, "DOOM'S ISLAND", '#6b2fa0', 980, 165);
  stamp(t, T.team, T.work + .1, 'TEAM UP!', '#1d6fd6', 720, 165); burst(t, T.build + .4, 520, 330, 'CLICK!', '#ffd23a', .7); burst(t, T.build + 1.3, 1400, 300, 'CLACK!', '#7dff7a', .7); burst(t, T.build + 2.2, 560, 260, 'SNAP!', '#ff9af0', .7); stamp(t, T.glass, PP[8] - .05, 'ALL GLASS!', '#1f8fc8', 840, 165);
  T.down.forEach((x, i) => burst(t, x, 1400 - i * 60, 240 + i * 160, 'DOWN!', ['#7ff0ff', '#5ab8ff', '#a8c0ff'][i], .5)); stamp(t, T.alien, T.fight - .1, 'DOOMS ALIENS!', '#4a9a1a', 1040, 165); [...Array(NPOD)].forEach((_, i) => burst(t, PODT(i) + .04, [1080, 1400, 1240][i % 3], [300, 420, 540, 360][i % 4], ['POP!', 'ZAP!', 'BLUB!', 'BONK!', 'POP!', 'PEW!', 'SPLASH!', 'BYE!', 'POW!'][i], RBH[i % 6], .42));
  burst(t, T.land, 700, 300, 'SPLASH!', '#7ff0ff', .8); [...Array(12)].forEach((_, i) => burst(t, FINT(i), 700 + (i % 4) * 190, [330, 440, 270][i % 3], ['POW!', 'BONK!', 'WHACK!', 'ZAP!', 'BOP!', 'KICK!'][i % 6], RBH[i % 6], .36)); bigWord(t, T.king, 1, 'BOOM!', '#ff6a5a'); stamp(t, T.endless + .8, PP[12] - .05, 'ENDLESS MINIONS!', '#6b2fa0', 1220, 165); T.beat.forEach((x, i) => burst(t, x, 860, 330, 'BONK!', '#ffd23a', .5)); T.more.forEach((x, i) => burst(t, x + .1, 700, 330, ['POP! POP!', 'POP! POP!'][i], '#a8ff8a', .8)); stamp(t, T.more[1] + 1.1, PP[13] - .05, 'UH-OH!', '#e4231b', 620, 165);
  stamp(t, T.help, PP[14] - .05, 'WE WILL HELP YOU!', '#d8801a', 1240, 165); burst(t, T.secret, 1420, 300, 'PSST!', '#fff0a0', 1.1); stamp(t, T.below - .2, PP[15] - .05, 'THE DOOMS CORE!', '#e4231b', 1160, 165);
  burst(t, T.touch + .45, 1150, 420, 'SIZZLE!', '#a8ff6a', 1.1); stamp(t, T.deadly, T.touch + 1.8, 'DEADLY WATER!', '#3a9a1a', 1040, 165); burst(t, T.fly - .4, 600, 300, 'WHOOSH!', '#7ff0ff', .8); stamp(t, T.fly + .8, PP[17] - .05, 'FLYING!', '#8a2ad0', 660, 165); bigWord(t, T.froze, 1.0, 'FREEZE!', '#a8ecff'); burst(t, T.walk + 1.6, 1300, 330, 'WHEEE!', '#ffd23a', 1.1); stamp(t, T.there, T.cage - .05, 'THE DOOMS CORE!', '#e4231b', 1160, 165); burst(t, T.found, 620, 330, 'MOO!', '#ff9ad0', 1.2); burst(t, T.bell, 1360, 300, 'DING DONG!', '#ffd23a', 1.1);
  stamp(t, T.strong, PP[20] - .05, 'STRONGER!', '#e4231b', 780, 165); burst(t, T.web, 1240, 300, 'THWIP!', '#ffffff', .7); burst(t, T.web + .7, 760, 330, 'THWIP!', '#ffffff', .7); stamp(t, T.stuck, PP[21] - .05, 'STUCK!', '#c91a09', 620, 165); T.s.forEach((x, i) => burst(t, x, [1240, 960, 560][i], [300, 260, 330][i], 'SWISH!', ['#ffd23a', '#7ff0ff', '#ff9af0'][i], .5)); T.g.forEach((x, i) => { g.save(); g.translate(0, 0); stamp(t, x, i < 2 ? T.g[i + 1] : PP[23] - .05, ['STRONGER!', 'STRONGER!!', 'STRONGER!!!'][i], ['#e8801a', '#e4501b', '#e4231b'][i], 780 + i * 90, 165); g.restore(); });
  stamp(t, T.king2 + .5, PP[24] - .05, 'THE FINAL WAVE!', '#6b2fa0', 1120, 165); T.count.forEach((x, i) => { const e = i < 2 ? T.count[i + 1] : T.blast, u = seg(t, x, e); if (u > 0 && u < 1) { const s = 1.7 - .7 * eo(clamp(u * 3, 0, 1)); g.save(); g.translate(W / 2, 300); g.scale(s, s); g.font = '700 300px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 26; g.lineJoin = 'round'; g.strokeStyle = '#1b1b22'; g.strokeText(String(3 - i), 0, 0); g.fillStyle = ['#ff6a5a', '#ffb02a', '#7dff5a'][i]; g.fillText(String(3 - i), 0, 0); g.restore(); } }); bigWord(t, T.blast, 1.5, 'BLAST!', '#ffd23a'); burst(t, T.jump + .1, 1340, 330, 'JUMP!', '#7ff0ff', .9); burst(t, T.hit, 1180, 330, 'SLASH!', '#ffd23a', .9); burst(t, T.hit + 1.3, 470, 440, 'EEEK!', '#d8a8ff', 1.2); stamp(t, T.hit + 1.1, PP[26] - .05, 'DEFEATED!', '#2fa84a', 800, 165);
  stamp(t, T.nomore, T.dawn - .05, 'NO MORE DOOMS!', '#2fa84a', 1120, 165); burst(t, T.took + .2, 1360, 300, 'MOO!', '#ff9ad0', 1.2); stamp(t, T.nobody, PP[28] - .05, 'NOBODY MISSING!', '#e0308a', 1160, 165); wipe(t, PP[6]); wipe(t, PP[8]); wipe(t, PP[10]); wipe(t, PP[13]); wipe(t, PP[15]); wipe(t, PP[27]);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 30!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); }, DISCO = (a, b, v = .7) => { for (let x = a, i = 0; x < b; x += .419, i++) { A('thump', x, { v }); if (i % 2) A('clack', x, { v: v * .7 }); } };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('cheer', 1, { d: 4, v: .5 }); A('horn', T.title[0], { v: .6 }); DISCO(.4, PP[3] + .2, .5); A('horn', T.cake, { v: .7 }); A('firework', T.cake, { v: .6 }); A('cheer', T.cake + .4, { d: 2, v: .6 });
  T.beep.forEach(x => { A('ding', x, { v: .7 }); A('buzz', x, { v: .5 }); }); for (let x = T.signal + .7; x < PP[4]; x += .62) A('ding', x, { v: .6 }); A('stamp', T.signal + .1); A('sting', T.missing, { v: .4 }); A('sad', T.moo + .1, { v: .6 }); A('stamp', T.moo + .2); A('groan', T.moo + 1.1, { v: .5 });
  A('wind', PP[5], { d: 3, v: .7 }); [0, .62, 1.24, 1.86].forEach(x => A('ding', PP[5] + .2 + x, { v: .35 })); A('stamp', PP[5] + .7); A('sting', T.evil, { v: .5 }); A('beast', T.evil + .4, { v: .5 }); A('beast', T.evil + 2.6, { v: .6 }); for (let x = T.evil; x < PP[6]; x += .45) A('thump', x, { v: .5 });
  A('horn', PP[6] + .3, { v: .6 }); A('stamp', T.team); A('cheer', T.team + .2, { d: 2, v: .7 }); A('clang', T.work + .1, { v: .5 }); A('shimmer', T.cool + .1); for (let i = 0; i < 11; i++) { const x = T.build + (i + .8) * (T.glass - .3 - T.build) / 11; A(i % 2 ? 'clunk' : 'clang', x, { v: .7 }); A('whoosh', x - .15, { v: .35 }); } A('glass', T.glass, { v: .5 }); A('shimmer', T.glass); A('stamp', T.glass + .02); A('cheer', T.glass + .4, { d: 2, v: .7 }); A('jet', T.glass + 1.7, { d: 1.2, v: .8 });
  A('splash', PP[8] + .05); A('wave', PP[8], { v: .7 }); A('bubble', PP[8] + .3, { d: 5.4, v: .6 }); A('propeller', PP[8], { d: 6, v: .25 }); T.down.forEach(x => A('bubble', x, { d: .5 })); A('alarm', T.alien - .5, { d: 1.4, v: .4 }); A('stamp', T.alien); A('beast', T.alien + .3, { v: .4 }); for (let i = 0; i < NPOD; i++) { A('beam', PODT(i) - .15, { d: .3, v: .6 }); A('pop', PODT(i)); A('thwack', PODT(i), { v: .5 }); A('bubble', PODT(i), { d: .5 }); } A('cheer', PODT(4), { d: 2.4, v: .6 });
  A('splash', T.land - .1); A('thud', T.land); A('wind', PP[10], { d: 2.4, v: .4 }); TEAM.forEach((_, i) => A('thud', T.land + .9 + i * .06, { v: .35 })); W0(T.fin - .3, PP[11], .7, .13); for (let i = 0; i < 12; i++) { A('thwack', FINT(i), { v: .8 }); A(i % 2 ? 'bonk' : 'pop', FINT(i), { v: .7 }); } A('fall', T.king - .8, { v: .8 }); A('boom', T.king); A('crash', T.king); A('rumble', T.king, { d: 1.8 }); A('beast', T.king + .5); for (let i = 0; i < 16; i++) A('boing', T.endless + .1 + i * .15, { v: .3 }); A('march', T.endless + .4, { d: 3 }); A('stamp', T.endless + .8); A('beast', T.endless + 1.6, { v: .6 });
  T.beat.forEach(x => { A('shing', x - .1); A('bonk', x); A('thwack', x); }); T.more.forEach(x => { A('pop', x); A('pop', x + .14); A('boing', x + .1, { v: .6 }); }); for (let i = 0; i < 9; i++) A('pop', T.more[1] + .5 + i * .07, { v: .7 }); A('stamp', T.more[1] + 1.1); A('beast', PP[13] - .9, { v: .5 });
  W0(PP[13], T.kind, .7, .12); A('shimmer', PP[13] + .4); A('magic', PP[13] + .8, { v: .5 }); A('shimmer', T.kind, { v: .5 }); A('stamp', T.help); A('horn', T.help, { v: .7 }); A('cheer', T.help + .2, { d: 2, v: .8 }); A('shimmer', T.secret, { v: .6 }); A('magic', T.core1, { v: .6 }); A('pop', T.core1); for (let i = 0; i < 17; i++) A('tick', T.hidden + i / 16 * (T.below - T.hidden)); A('stamp', T.below - .2); A('sting', T.below - .2, { v: .5 }); A('power', T.below, { d: 1.2, v: .5 });
  W0(PP[15], T.deadly - .3, .7, .14); A('bubble', PP[15], { d: 6, v: .6 }); A('creak', PP[15] + .5, { d: .6 }); A('stamp', T.deadly); A('sting', T.deadly, { v: .4 }); A('fall', T.touch - .1, { v: .4 }); A('splash', T.touch + .42, { v: .7 }); A('zap', T.touch + .5, { d: .8, v: .5 }); A('jet', T.fly - .5, { d: 1.6, v: .8 }); A('whoosh', T.fly - .4); [0, .4, .8, 1.2, 1.6, 2].forEach(x => A('whoosh', T.fly + x, { v: .5 })); A('stamp', T.fly + .8); A('cheer', T.fly + 1.4, { d: 2, v: .6 }); A('thud', PP[17] - .5, { v: .5 });
  A('power', T.shoto - .3, { d: .9, v: .5 }); A('freeze', T.froze); A('beam', T.froze - .1, { d: .9 }); A('crack', T.froze + .3, { d: .6 }); A('shimmer', T.walk); A('cheer', T.froze + .7, { d: 1.8, v: .7 }); W0(T.walk + .1, PP[18], .5, .2); A('whoosh', T.walk + 1.4); A('wobble', T.walk + 1.8, { d: .8, v: .6 }); A('power', PP[18] + .1, { d: 2.4, v: .7 }); A('stamp', T.there); A('sting', T.there, { v: .5 }); A('moo', T.found); A('cheer', T.found + .2, { d: 2, v: .7 }); [0, .2, .4, .6, .8].forEach(x => A('ding', T.bell - .2 + x, { v: .9 })); A('clang', T.bell + .8, { v: .6 }); A('creak', T.bell + .8, { d: .4 }); A('moo', T.bell + 1.7, { v: .8 }); A('boing', T.bell + 1.4);
  A('alarm', PP[19] + .1, { d: 1.2, v: .4 }); A('march', PP[19] + .3, { d: 3 }); for (let i = 0; i < 14; i++) A('thud', PP[19] + .3 + i * .22, { v: .45 }); A('beast', T.back + .4, { v: .6 }); A('stamp', T.strong); A('sting', T.strong, { v: .5 }); A('whoosh', PP[20] + .1); for (let i = 0; i < 15; i++) A(i % 2 ? 'whoosh' : 'splat', T.web + .1 + i * .07, { v: .5 }); A('zap', T.web, { d: .2, v: .4 }); A('stamp', T.stuck); [0, .5, 1, 1.5].forEach(x => A('strain', T.stuck + .2 + x, { d: .4 })); W0(T.cut, T.s[0], .8, .09); A('power', T.cut, { d: 1.6, v: .6 }); T.s.forEach(x => { A('shing', x - .05); A('whoosh', x); A('thwack', x); A('pop', x + .06); }); A('cheer', T.s[2] + .4, { d: 1.8, v: .8 });
  A('power', PP[22] + .2, { d: 2.4 }); A('rumble', T.kept, { d: 2 }); for (let i = 0; i < 9; i++) A('pop', T.kept + .6 + i * .05, { v: .6 }); T.g.forEach((x, i) => { A('stamp', x); A('boom', x, { v: .4 + i * .2 }); A('beast', x + .15, { v: .4 + i * .15 }); }); for (let x = PP[23]; x < T.king2 + .5; x += .35) { A('thud', x); A('boom', x, { v: .25 }); } A('stamp', T.king2 + .5); A('beast', T.king2 + .7); A('march', T.every, { d: 3 }); A('beast', T.every + 1.6, { v: .7 }); A('horn', T.every + .3, { v: .5 });
  A('power', PP[24], { d: T.blast - PP[24] }); T.count.forEach(x => { A('ding', x); A('thump', x); }); A('beam', T.blast, { d: 1.9 }); A('zap', T.blast, { d: 1.6 }); A('boom', T.blast); A('boom', T.blast + .3); A('boom', T.blast + .7, { v: .7 }); A('crash', T.blast + .3); A('rumble', T.blast, { d: 2.4 }); for (let i = 0; i < 16; i++) A('pop', T.blast + .3 + i * .08, { v: .7 }); A('groan', T.blast + 1.4); A('jet', T.jump, { d: 1 }); A('whoosh', T.jump); A('shimmer', T.jump + 1); A('shing', T.hit - .4); A('fall', T.hit - .3, { v: .4 }); A('boom', T.hit); A('thwack', T.hit); A('crash', T.hit + .04); A('firework', T.hit + .1); A('wobble', T.hit + .2, { d: .6 }); A('boing', T.hit + .75); A('stamp', T.hit + 1.1); A('zip', T.hit + 1.3, { d: 1 }); W0(T.hit + 1.3, PP[26], .5, .09); A('horn', T.hit + 1.1); A('cheer', T.hit + .8, { d: 3, v: 1 });
  A('buzz', PP[26] + .1, { v: .7 }); A('crack', PP[26] + .3, { d: .6 }); A('glass', T.stop, { v: .6 }); A('magic', T.stop); A('shimmer', T.stop + .1); A('stamp', T.nomore); A('cheer', T.nomore, { d: 1.6, v: .7 }); A('magic', T.dawn + .3); A('shimmer', T.dawn + .6); A('firework', T.dawn + 1.2); A('cheer', T.dawn + .8, { d: 4, v: .8 }); [2, 2.8, 3.6].forEach(x => A('firework', T.dawn + x, { v: .5 }));
  DISCO(PP[27] + .1, T.end, .5); A('moo', T.took + .2); A('cheer', PP[27] + .4, { d: 3, v: .6 }); A('horn', T.fin2, { v: .6 }); A('stamp', T.nobody); A('firework', T.nobody); A('horn', T.nobody); A('cheer', T.nobody + .2, { d: 3.4, v: 1 }); A('cheer', PP[28], { d: 4, v: .8 }); [.2, 1.6, 3.2, 5].forEach(x => A('firework', T.see + x, { v: .5 })); A('moo', T.see + 1.9); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
