// The Abandoned Mansion — season 35 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { glow, makeFig, makeSword, CAST } from './figs.js';
import { makeStars } from './figs2.js';
import { holo } from './figs3.js';
import { makeDragon } from './figs4.js';
import { makePortal } from './figs31.js';
import { makeSnake, makeMoo } from './figs9.js';
import { makeGon, makeGoku } from './figs10.js';
import { makeOPM, makeBigBeam } from './figs11.js';
import { makeAuraFx } from './figs18.js';
import { makePlush, CHILL, WOLFY } from './figs19.js';
import { makeDebris } from './figs20.js';
import { makePick, makeSky } from './figs21.js';
import { makeConfettiBlast } from './figs22.js';
import { makeSlash, makeChampCrown } from './figs26.js';
import { makeCore } from './figs27.js';
import { makeWicky } from './figs34.js';
import { makeJohn, makeAnissa, makeMaster35, makePandaMaster, makeHolo35, HOLOS, makeThePower, makeContainer, makeRunes, makeMansion35, makeChillSet, makeMansionHall, makeSeasonDoors, makeTownOne, PADS, WALLZ, makePowerRoom } from './figs35.js';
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
const PP = [...Array(40)].map((_, i) => i && i < 37 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const CHR = T.room, OUT = T.portal - .35, WORLD = {}, put = (pl, m, x, z, y = 0) => { const o = m.root || m; if (!WORLD[pl]) { WORLD[pl] = new THREE.Group(); WORLD[pl].position.copy(N(0, 0)); scene.add(WORLD[pl]); } o.position.set(x, y, z); WORLD[pl].add(o); return m; };
const day = makeSky(480, [[0, '#2f86e0'], [.42, '#8fd0ff'], [.56, '#dff2ff'], [1, '#7ab0e8']], 30), dusk = makeSky(480, [[0, '#1f1a5a'], [.4, '#5a4ab0'], [.52, '#ffb07a'], [1, '#3a2a6a']], 18), voidS = makeSky(480, [[0, '#0a0a24'], [.4, '#1a1a4a'], [.55, '#3a2a6a'], [1, '#0a0818']], 0, 200);
const SKYS = [day, dusk, voidS]; SKYS.forEach(m => { m.position.copy(N(0, 0)); scene.add(m); }); const skyOf = (P_, t) => P_ === 'yard' ? (t < PP[12] ? day : dusk) : P_ === 'town' ? day : voidS;
const house = put('yard', makeMansion35(), 0, 0), chillS = put('yard', makeChillSet(), 0, 0), POR = [-38, 1], portal = put('yard', makePortal(), ...POR, 12.5); portal.rotation.y = .55;
const hall = put('hall', makeMansionHall(), 0, 0), HX5 = [-28, -14, 0, 14, 28], holoA = HOLOS().map((h, i) => put('hall', h, HX5[i], -17));
const PCOL = PADS.map(p => p[3]), holoB = [makeJohn(), makeAnissa(), makeMaster35(), makePandaMaster(), makeFig(CAST.ricky)].map((f, i) => put('hall', makeHolo35(f, PCOL[i], 'MAIN CHARACTER'), HX5[[0, 1, 3, 4, 2][i]], -17));
const doors = put('doors', makeSeasonDoors(), 0, 0), DX = { peace: -36, one: 72 };
put('town', makeTownOne(), 0, 0);
const room = put('power', makePowerRoom(), 0, 0); const WX = [-22, -10.5, 10.5, 22], WY_ = [14, 19, 18, 13]; room.dn.forEach((d, i) => d.position.set(WX[i], WY_[i] + 4, WALLZ + .05));
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const TEAM = ['ricky', 'steve', 'wicky', 'spider', 'goku', 'gon', 'opm', 'moo', 'toast', 'snaky', 'chill', 'wolfy'], TI = Object.fromEntries(TEAM.map((n, i) => [n, i])), CHAMPS = ['john', 'anissa', 'master', 'panda'], CI = Object.fromEntries(CHAMPS.map((n, i) => [n, i]));
const crownC = makeChampCrown(); { const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); reg('ricky', f); } reg('steve', makeFig(CAST.steve)); reg('wicky', makeWicky()); reg('spider', makeFig(CAST.spider)); reg('goku', makeGoku()); reg('gon', makeGon()); reg('opm', makeOPM());
reg('moo', makeMoo(.24), 'moo'); reg('toast', makeDragon(), 'plush'); reg('snaky', makeSnake(), 'snake'); reg('chill', makePlush(CHILL), 'plush'); reg('wolfy', makePlush(WOLFY), 'plush');
reg('john', makeJohn()); reg('anissa', makeAnissa()); reg('master', makeMaster35()); reg('panda', makePandaMaster()); ACT.panda.sc = 1.12; for (let i = 0; i < 3; i++) reg('z' + i, makeFig(CAST.zombie));
const DIGS = ['ricky', 'steve', 'goku', 'gon'], PKS = DIGS.map(n => { const s = makePick(); s.scale.setScalar(1.15); s.rotation.set(PI - .5, 0, 0); s.position.y = -.3; ACT[n].f.arms[1].hand.add(s); return s; });
const first = makeSword(true); first.scale.setScalar(1.7); first.rotation.x = PI / 2 + .3; ACT.ricky.f.arms[1].hand.add(first); const planted = add(makeSword(true)); planted.scale.setScalar(1.7); planted.rotation.x = PI;
const power = add(makeThePower()); power.rotation.order = 'YXZ'; const cont = add(makeContainer()), core = add(makeCore('#ff8a2a', '#ffd23a', 1)), runes = add(makeRunes(17)), runes2 = add(makeRunes(8, '#8af0ff'));
const orbs = TEAM.map((_, i) => { const m = new THREE.Mesh(i % 2 ? new THREE.OctahedronGeometry(1) : new THREE.SphereGeometry(.85, 20, 14), glow(RC8[i % 7], 1.9)); scene.add(m); return m; });
// effects
const O3 = new THREE.Object3D(), setI = (m, i, v, s, r = 0) => { O3.position.copy(v); O3.scale.setScalar(Math.max(1e-4, s)); O3.rotation.set(r, r * 1.3, 0); O3.updateMatrix(); m.setMatrixAt(i, O3.matrix); };
const rocks = makeDebris(scene, 60), auraR = makeAuraFx('#ffd23a', 7), auraB = makeAuraFx('#7ff0ff', 7), slash = add(makeSlash()); scene.add(auraR, auraB); auraR.children[0].material.opacity = auraB.children[0].material.opacity = .08; const starsK = CHAMPS.map(() => add(makeStars()));
const sun = new THREE.Group(); { [['#ffffff', 1, 1], ['#fff0a0', .5, 1.35], ['#ffb03a', .3, 1.8], ['#ff5a2a', .16, 2.4]].forEach(([c, o, r], i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 24), new THREE.MeshBasicMaterial({ color: c, transparent: i > 0, opacity: o, depthWrite: !i, blending: i ? THREE.AdditiveBlending : THREE.NormalBlending })); sun.add(m); }); scene.add(sun); }
const shocks = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .035, 10, 90), new THREE.MeshBasicMaterial({ color: ['#ffffff', '#ffd23a', '#7ff0ff'][i], transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); m.rotation.x = PI / 2; scene.add(m); return m; });
const BM = [...PCOL, '#ffd23a'].map(c => { const b = makeBigBeam(c, .8); scene.add(b); return b; });
const MN = 130, motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.42, 1), glow('#ffe8b0', 2.2), MN); motes.frustumCulled = false; scene.add(motes);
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
const face = (p, x, z, k = 1) => { p.ry = lerp(0, faceTo(p.x, p.z, x, z), k); return p; }, aimP = (p, k = 1) => { p.armR = [-1.6 * k, 0]; p.armL = [-1.45 * k, .1]; return p; };
const raiseP = (p, t, k) => { p.armR = [-2.75 + Math.sin(t * 7 + k) * .12, .1]; p.armL = [-.5, .9]; p.y = (p.y || 0) + Math.abs(Math.sin(t * 7 + k)) * .4; return p; }, aim1 = p => { p.armR = [-1.6, 0]; p.armL = [-.4, .8]; return p; }, swingAt2 = (p, t, x) => { const a = up(t, x - .7, x - .25), b = up(t, x - .2, x); p.armR = p.armL = [lerp(lerp(-.4, -3.0, a), -1.2, b), 0]; p.lean = -.14 * a + .32 * b; return p; };
const dance2 = (p, n, t, k) => ACT[n].type === 'fig' ? discoP(p, t, k) : (glad(p, n, t, k), p.roll = Math.sin(t * 7.8 + k) * .12, p), digP = (p, t, k) => { const s = Math.sin(t * 7.5 + k * 1.7); p.armR = [-1.0 - .55 * s, .1]; p.armL = [-1.1 - .4 * s, -.35]; p.lean = .3 + .16 * s; return p; };
const pl = t => placeAt(t), HS = 3.1, HX = 62, HZ = -22;

const G_ = { ricky: [0, 0], steve: [6.2, -.5], wicky: [-6.4, -.5], spider: [-12.6, -1], goku: [12.4, -1], gon: [18.6, 0], opm: [-18.8, -1], moo: [-3.6, 6.4], toast: [4.2, 6.6], snaky: [11, 6.4], chill: [-10.6, 6.2], wolfy: [-17.5, 6.4] };
const lounge = { ricky: [-19, 17.4, .25], wicky: [-30, 13.4, .5], steve: [22, 16.4, -.3], opm: [33, 12.4, -.5] }, SITG = { goku: [-6, 12], gon: [4, 13], spider: [12, 11], moo: [-10, 21], toast: [-1, 21], snaky: [8, 22], chill: [15, 22], wolfy: [28, 21] };
const MINEP = { ricky: [-46, -14], steve: [-38, -13], goku: [-52, -13], gon: [-33, -17], wicky: [-27, -7], spider: [-56, -6], opm: [-20, -11], moo: [-38, 0], toast: [-47, 0], snaky: [-29, 2], chill: [-54, 1], wolfy: [-21, -1] };
const SIDE = { steve: [-26, 17], wicky: [-32, 13], spider: [-38, 17], goku: [26, 17], gon: [32, 13], opm: [38, 17], moo: [-29, 23], toast: [29, 23], snaky: [35, 24], chill: [-36, 24], wolfy: [-43, 22] };
const PAD = Object.fromEntries(PADS.map(([n, x, z]) => [n, [x, z]])), H0 = [0, 7.4], LIT = Object.fromEntries(PADS.map(([n], i) => [n, n === 'ricky' ? CHR + .3 : T.step + i * .72])), CORED = [14, 10];
const HOLD = [['john', T.jgrab + .1, T.jdmg + .05], ['anissa', T.an2 - .15, T.antoo + 1.5], ['master', T.mas + .75, PP[28] - .5], ['panda', T.pan + .85, PP[29] - .5], ['ricky', T.hold - .1, PP[33] - .15]], REST = { john: [-25, 12], anissa: [25, 12], master: [-17, 17], panda: [18, 17] };
const holder = t => HOLD.find(([, a, b]) => inn(t, a, b));
const holdUp = (p, k = 1) => { p.armR = [lerp(-1.2, -2.72, k), -.28]; p.armL = [lerp(-1.2, -2.72, k), -.28]; return p; };
const SPIN = T.send - .1, KO = T.wall;
function champPose(p, n, t) {
  const i = CI[n], k = ACT[n].k, W_ = pl(t), at2 = (a, y = 0) => { p.x = a[0]; p.z = a[1]; p.y = y; return p; }; p.scale = ACT[n].sc || 1;
  if (W_ === 'yard') {
    if (t > PP[36]) { at2([[-31, 9], [-24.5, 7], [24.5, 7], [31, 9]][i]); return i % 2 ? wave(p, t, k) : cheerA(p, t, k); }
    const a = T.names[i] - .5, u = clamp(seg(t, a, a + .62), 0, 1), X = [-24, -14.5, -5, 5.5][i], Z = [14, 16, 16, 14][i]; if (t < PP[16] || t < a) return OFF; p.x = lerp(POR[0], X, u); p.z = lerp(POR[1] + 1, Z, u); p.y = lerp(8, 0, u) + Math.sin(u * PI) * 7; if (u < 1) { p.armL = p.armR = [-2.7, .7]; p.roll = (1 - u) * 2; return p; } p.y += 1.6 * pulse(t, a + .62, .35); const e = t - a; if (e < 2.2) return [champ, q => crossed(q), q => (q.armL = q.armR = [-1.25, -.7], q.nod = .2 * pulse(t, a + .9, .8), q), q => raiseP(q, t, k)][i](p); return i % 2 ? wave(p, t, k) : p;
  }
  if (W_ === 'doors') { if (t < PP[18]) { at2([[-20, 7], [-11, 9], [15, 9], [24, 7]][i]); p.ry = PI + Math.sin(t * 1.2 + k) * .9; return t > T.belongs ? huh(p) : aim1(p); } if (t < PP[19]) { at2([-62 + i * 7, 3 + i % 2 * 3]); if (i === 3) at2([-66, 6]); p.ry = faceTo(p.x, p.z, DX.peace, -8); return t > T.no ? huh(p) : p; } return follow(p, t, 3 + i * 1.1, i % 2 ? 9.5 : 3, k); }
  if (W_ === 'town') { if (t > T.plunge - .1 && t < PP[21]) return OFF; at2([[-23, 4], [-17, 9], [17, 9], [23, 4]][i]); p.ry = faceTo(p.x, p.z, 0, 0); return t > T.pull ? cheerA(p, t, k) : t < T.plunge ? huh(p) : p; }
  if (W_ !== 'power') return OFF;
  const Pd = PAD[n], h = HOLD[i], R_ = REST[n]; if (t < PP[24]) { const S = [[-30, 14], [-22, 10], [22, 10], [30, 14]][i], a = LIT[n] - .75, u = up(t, a, a + .65); p.x = lerp(S[0], Pd[0], u); p.z = lerp(S[1], Pd[1], u); if (u > 0 && u < 1) { p.ry = faceTo(S[0], S[1], ...Pd); return run(p, t, k); } p.y = u >= 1 ? .8 : 0; if (t > LIT[n]) { p.ry = faceTo(p.x, p.z, 0, 0); if (t > PP[23]) { p.ry *= .5; return t > T.power ? cheerA(p, t, k) : p; } return aimP(p); } p.ry = faceTo(p.x, p.z, 0, 0) * .6; return t < PP[22] ? cheerA(p, t, k) : p; }
  if (t < PP[32]) {
    const [, g, r] = h, a = g - 1.05, u = clamp(seg(t, a, g - .25), 0, 1); if (t < a) { at2(Pd, .8); p.ry = faceTo(p.x, p.z, 0, 4) * .6; const o = holder(t); return o && t > o[1] + .4 ? (i + Math.floor(t)) % 3 ? p : raiseP(p, t, k) : p; }
    if (t < r) { p.x = lerp(Pd[0], H0[0], u); p.z = lerp(Pd[1], H0[1], u); if (u < 1) { p.ry = faceTo(Pd[0], Pd[1], ...H0); return run(p, t, k); } p.ry = 0; const v = up(t, g - .1, g + .35); holdUp(p, v); const late = clamp(seg(t, r - 1.1, r), 0, 1);
      if (n === 'john') { const w = up(t, T.jout - .1, T.jout + .3); p.x += Math.sin(t * 6.5) * 7 * w; p.z += Math.sin(t * 4.7) * 3 * w; p.y += Math.abs(Math.sin(t * 9)) * 2 * w; p.roll = Math.sin(t * 8) * .5 * w; p.ry = Math.sin(t * 5) * 1.1 * w; p.legs = [Math.sin(t * 20) * .7 * w, -Math.sin(t * 20) * .7 * w]; } else { const s = (.05 + .16 * late) * v; p.x += Math.sin(t * 40) * s; p.roll = Math.sin(t * 3.2) * .04 + Math.sin(t * 34) * .06 * late; p.lean = -.05 - .1 * late; p.legs = [-.25 * v, .25 * v]; } return p; }
    const f = clamp(seg(t, r, r + .85), 0, 1), x0 = n === 'john' ? Math.sin(r * 6.5) * 7 : 0; p.x = lerp(x0, R_[0], f); p.z = lerp(H0[1], R_[1], f); p.y = Math.sin(f * PI) * (n === 'john' ? 13 : 7); if (f < 1) { p.lean = -f * PI * 2; p.armL = p.armR = [-2.6, .8]; return p; } p.ry = R_[0] > 0 ? -.6 : .6; const gu = PP[29] + .2 + i * .1; if (t < gu) { p.sit = 1; p.y = .4; p.armL = p.armR = [-.4, .6]; p.look = Math.sin(t * 5) * .3; p.tilt = Math.sin(t * 3) * .12; return p; }
    const b = clamp(seg(t, gu, gu + 1.1), 0, 1); p.x = lerp(R_[0], Pd[0], b); p.z = lerp(R_[1], Pd[1], b); if (b < 1) { p.ry = faceTo(R_[0], R_[1], ...Pd); return walkA(p, t, k); } p.y = .8; p.ry = faceTo(p.x, p.z, ...H0) * .75; return t > T.his2 ? huh(p) : t > T.contain ? scared(p, t, k) : crossed(p);
  }
  // everyone wants it, and everyone flies into the wall
  const a = T.fight - .35 + i * .1, u = clamp(seg(t, a, T.send), 0, 1), J = [[-7.5, 9], [-4.5, 1], [4.5, 1], [7.5, 9]][i], w = clamp(seg(t, T.send, KO + i * .07), 0, 1), d = clamp(seg(t, KO + 1.9 + i * .14, KO + 2.5 + i * .14), 0, 1), X = WX[i], Y = WY_[i];
  if (t < T.send) { p.x = lerp(Pd[0], J[0], u); p.z = lerp(Pd[1], J[1], u); p.y = .8 * (1 - u) + Math.sin(u * PI * .62) * 9; p.ry = faceTo(Pd[0], Pd[1], ...H0); p.armL = p.armR = [u > 0 ? -2.3 : -1.6, 0]; p.lean = .35 * u; p.legs = [.6 * u, -.6 * u]; return p; }
  if (t < PP[33] + .1) { if (w < 1) { p.x = lerp(J[0], X, w); p.z = lerp(J[1], WALLZ + 1.3, w); p.y = lerp(7, Y, w) + Math.sin(w * PI) * 5; p.lean = w * PI * 4; p.armL = p.armR = [-2.5, .9]; p.legs = [.6, -.6]; return p; } at2([X, WALLZ + 1.3 + d * 3], lerp(Y, 0, d * d)); if (d < 1) { p.armL = [-2.2, 1.0]; p.armR = [-2.2, 1.0]; p.roll = [.35, -.3, .25, -.4][i] * (1 - d); p.legs = [.35, -.35]; p.look = Math.sin(t * 4 + i) * .15; return p; } p.sit = 1; p.y = .4; p.armL = p.armR = [-.4, .6]; p.tilt = Math.sin(t * 3 + i) * .12; return p; }
  at2([[-27, 1], [-19, -5], [19, -5], [27, 1]][i], .3); p.ry = faceTo(p.x, p.z, 0, 10) * .7; if (t > PP[35]) { if (t > T.blast) { p.y += 2.5 * pulse(t, T.blast + .2, .6); return scared(p, t, k); } return huh(p); } if (t > T.already) { return i % 2 ? clap(p, t, k) : cheerA(p, t, k); } return t > T.than ? huh(p) : p;
}
// the run along the corridor
const runX = t => lerp(-30, 66, up(t, PP[19] + .1, T.found + .1));
const follow = (p, t, d, z, k) => { const x = runX(t), q = runX(t - .05), b = up(t, T.found - .2, T.found + .8), s = [34, 41, 48, 55, 61, 84, 90, 38, 45, 52, 58][Math.round(d * 1.1) % 11]; p.x = lerp(x - d * 3.6, s, b); p.z = z; const mv = t < T.found + .75; p.ry = mv ? PI / 2 : faceTo(p.x, p.z, DX.one, -10) * .8; void q; if (mv) return run(p, t, k); return p; };
const TK = T.pull + .15;   // the sword leaves the ground
function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, fig = ty === 'fig', cr = () => fig ? cheerA(p, t, k) : glad(p, n, t, k), at2 = (a, y = 0) => { p.x = a[0]; p.z = a[1]; p.y = y; return p; }, i = TI[n] ?? -1, tm = i >= 0, W_ = pl(t);
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25; const z_ = n[0] === 'z' && n.length === 2;
  if (CI[n] !== undefined) return champPose(p, n, t);
  const shiver = () => { p.x += Math.sin(t * 40 + k) * .09; return p; }, scare = () => fig ? scared(p, t, k) : shiver(), G = G_[n], walkF = (m = .6) => fig ? walkA(p, t, k, m) : (p.y += Math.abs(Math.sin(t * 8 + k)) * .8, p.gait = t * 8, p);
  if (z_) { if (W_ === 'town' && !(t > T.plunge - .1 && t < PP[21])) { at2([[-31, -15], [31, -15], [-38, -4]][+n[1]]); p.ry = -p.x * .015; p.armL = [-1.5, .1]; return wave(p, t, k); } if (n === 'z0' && W_ === 'doors' && t > T.zombie - .1) { const u = up(t, T.zombie, T.zombie + .6); at2([DX.one + lerp(0, 1.5, u), lerp(-13, -8.6, u)]); p.armL = [-1.5, .1]; return wave(p, t, k); } return OFF; }
  if (W_ === 'yard') {
    if (t < 8.1) { at2([G[0] * 1.12, 15 + G[1] * 1.0]); return fig ? (k % 2 ? wave(p, t, k) : cr()) : cr(); }
    if (t < PP[3]) { const l = lounge[n], wd = up(t, T.weird, T.weird + .35); if (l) { at2(l, .9); p.sit = 1; p.y = 1.7; p.lean = lerp(-.72, -.05, wd); p.ry = l[2]; p.armL = p.armR = [lerp(-2.95, -.4, wd), lerp(-.35, .3, wd)]; p.blink = wd < .3; p.legs = [0, 0]; } else { at2(SITG[n]); p.ry = -p.x * .02; if (fig) { p.sit = 1; p.y = .5; p.lean = -.25; p.armL = p.armR = [.5, .35]; } else { p.rise = .2; p.coil = ty === 'snake' ? 1 : 0; } p.bob = Math.sin(t * 1.5 + k) * .1; } if (wd > 0) { p.look = 0; p.y += 1.8 * pulse(t, T.weird, .4); p.look = Math.sin((t - T.weird) * 6 + k) * .7; } return p; }
    if (t < PP[4]) { const u = up(t, PP[3], T.beaut), f = up(t, T.noone, T.noone + .4); at2([G[0] * 1.0, lerp(40, 21, u) + G[1] * .9]); p.ry = PI; if (u < 1) return walkF(); if (n === 'ricky') { p.ry = PI * (1 - f * .92); return f > .5 ? huh(p) : aim1(p); } p.nod = -.25; return t > T.cool && t < T.noone ? cr() : k % 2 && t > T.noone ? huh(p) : p; }
    if (t < PP[12]) { const u = up(t, OUT, OUT + .5); at2([G[0] * .62 + 28, 12 + G[1] * 1.0]); p.ry = faceTo(p.x, p.z, POR[0], POR[1]) * .85; if (n === 'ricky') { at2([7, 14]); p.ry = faceTo(7, 14, ...POR) * .8; if (t > PP[11]) { p.ry *= 1 - up(t, T.back + .3, T.back + .7); if (t < T.back + .1) { p.armL = p.armR = [-1.9, .1]; return p; } return t > T.strong ? (p.y += 1.6 * Math.sin(clamp(seg(t, T.strong, T.strong + 1), 0, 1) * PI / 2) + Math.sin(t * 3) * .2, holdUp(p)) : (p.armL = p.armR = [-1.5, -.2], p); } return huh(p); } void u; return t < T.portal + .8 ? scare() : t > T.strong ? cr() : k % 2 ? (fig ? aim1(p) : p) : p; }
    if (t < PP[17]) { at2([G[0] * .62 + 28, 13 + G[1] * 1.1]); p.ry = -.75; if (n === 'ricky') { at2([15.5, 16]); p.ry = -.7; return T.names.some(x => inn(t, x - .3, x + .4)) ? raiseP(p, t, k) : wave(p, t, k); } return t > T.names[0] ? cr() : p; }
    at2([G[0] * 1.08, 15 + G[1]]); return fig ? wave(p, t, k) : cr();
  }
  if (W_ === 'hall') {
    if (t < PP[5]) { const u = up(t, PP[4] - .4, T.future + .2); at2([G[0] * 1.15, lerp(42, 10, u) + G[1] * 1.1]); if (u < 1) { p.ry = PI; return walkF(); } const v = up(t, T.allw, T.allw + .4); p.ry = lerp(PI, Math.sin(k * 2.1 + t * 1.3) * .8, v); p.nod = -.2; return v < 1 ? p : fig && k % 2 ? huh(p) : p; }
    if (t < PP[6]) { at2(MINEP[n]); const j = DIGS.indexOf(n); p.ry = faceTo(p.x, p.z, -47, -22); if (j < 0) return t > T.mine ? cr() : fig ? aim1(p) : p; if (t < T.mine) return fig ? huh(p) : p; const s = Math.sin(t * 9 + j * 1.6); p.armR = [-1.9 - .9 * s, 0]; p.armL = [-.5, .5]; p.lean = .08 - .16 * s; return p; }
    if (t < PP[7]) { at2([G[0] * 1.15 - 4, 9 + G[1] * 1.1]); p.nod = -.42; const u = up(t, T.upa, T.upa + 1.6); if (n === 'moo' || n === 'wicky') { p.y = (n === 'moo' ? 13 : 9) * u + Math.sin(t * 2 + k) * .8 * u; p.roll = Math.sin(t * 1.1 + k) * .5 * u; p.lean = Math.sin(t * .9 + k) * .4 * u; p.nod = 0; return fig ? scared(p, t, k) : p; } return t > T.noreason ? (fig ? huh(p) : p) : t > T.upa ? scare() : p; }
    if (t < PP[8]) { at2([G[0] * .95 + 6, 8 + G[1] * 1.1]); if (n === 'moo' || n === 'wicky') p.y = 5 * (1 - up(t, PP[7], PP[7] + .5)); p.ry = PI - (16 - p.x) * .02; if (t < T.secret) return p; p.y += 2 * pulse(t, T.secret + .1, .5); return t > T.full ? cr() : scare(); }
    if (t < T.cont - .3) { const u = up(t, PP[8], PP[8] + .75), a = G[0] * .62 + 16, b = -13 + G[1] * .9; p.x = lerp(G[0] * .95 + 6, a, u); p.z = lerp(8 + G[1] * 1.1, b, u); p.ry = PI; if (u < 1) return fig ? run(p, t, k) : cr(); p.ry = PI * (1 - up(t, T.grab + .5, T.grab + .9)); return t > T.grab + .5 ? raise2(p, n, t, k) : fig ? (p.armL = p.armR = [-1.9, 0], p) : p; }
    if (t < PP[12]) { at2([G[0] * 1.05, 12 + G[1] * 1.05]); if (n !== 'ricky') { p.x += p.x < 0 ? -3 : 3; p.z -= n === 'moo' || n === 'toast' ? 12 : 4; p.ry = faceTo(p.x, p.z, t > T.pop ? 6 : 0, 14) * .6; if (t < T.pop) return t > T.boost ? cr() : p; return t > T.act ? scare() : fig ? huh(p) : p; } p.z = 14; if (t < T.pop) { p.armL = p.armR = [-1.0, -.22]; if (t > T.boost) shiver(); return p; } p.armR = [-2.3, .3]; p.armL = [-1.9, .6]; p.nod = -.35; if (t < T.glow) p.y += 1.5 * pulse(t, T.pop, .4); return t > T.act ? scared(p, t, k) : p; }
    at2([G[0] * 1.05, 9 + G[1] * 1.0]); if (t < PP[14]) { p.ry = PI + (p.x > 0 ? .5 : -.5) * .6; const w = T.who.findIndex(x => t < x + .8); if (t > T.bad) return t > T.gone ? (fig ? huh(p) : p) : scare(); if (n === 'ricky') return w >= 0 ? aim1(p) : p; return k % 3 ? p : fig ? huh(p) : p; }
    if (n === 'ricky') { at2([0, 15]); p.ry = t > PP[15] ? PI * up(t, T.comb - .3, T.comb) : 0; return t > T.only ? raiseP(p, t, k) : t < T.main ? (p.armR = [-2.5, -.55], p.armL = [-.3, .3], p) : t > PP[15] ? p : champ(p); } p.x += p.x < 0 ? -5 : 5; p.z -= 1; p.ry = t > PP[15] ? PI * (p.x > 0 ? -.86 : .86) : faceTo(p.x, p.z, 0, 15) * .8; p.nod = t > PP[15] ? -.3 : 0; return t > T.weapon ? cr() : p;
  }
  if (W_ === 'doors') {
    if (t < PP[18]) { at2([G[0] * .55, 12 + G[1] * 1.2]); if (n === 'ricky') { p.ry = t > T.belongs ? 0 : PI; return t > T.belongs ? huh(p) : aim1(p); } p.ry = PI + Math.sin(t + k) * .8; return p; }
    if (t < PP[19]) { if (n === 'ricky') { at2([DX.peace + 5.5, -4.6]); if (t < T.isit) { p.ry = faceTo(p.x, p.z, DX.peace, -13); return t > T.peace ? cr() : aim1(p); } p.ry = -.15; if (t > T.no) { p.look = Math.sin((t - T.no) * 13) * .55 * (t < T.no + 1.2 ? 1 : .3); return t > T.ofp ? huh(p) : crossed(p); } return (p.armR = [-2.5, -.55], p); } at2([DX.peace + 28 + G[0] * .6, 2 + G[1] * 1.0]); p.ry = faceTo(p.x, p.z, DX.peace, -13); return t < T.no && t > T.peace + .4 ? cr() : p; }
    if (n === 'ricky') { const x = runX(t), mv = t < T.found + .1; at2([x, 1]); p.ry = mv ? PI / 2 : faceTo(x, 1, DX.one, -12) * .5; if (mv) { p.look = Math.sin(t * 5) * .8; return run(p, t, k); } return t > T.s1 ? cr() : aim1(p); }
    follow(p, t, 1.6 + i * .8, ty === 'fig' ? [6, 11][i % 2] : 14, k); return t > T.s1 ? cr() : p;
  }
  if (W_ === 'town') {
    if (n === 'ricky') { if (t < T.plunge - .1) { at2([-5.5, 9]); p.ry = faceTo(p.x, p.z, 0, 0); return t > T.sword ? aim1(p) : huh(p); } at2([0, -2.6], .6); if (t < PP[21]) { const a = up(t, T.plunge, T.plunge + .5), b = up(t, T.plunge + .85, T.plunge + 1.05); p.y += 5 * Math.sin(clamp(seg(t, T.plunge + .3, T.plunge + 1.02), 0, 1) * PI) * (t < T.plunge + 1.02 ? 1 : 0); p.armR = p.armL = [lerp(lerp(-.4, -2.9, a), -.95, b), -.2]; p.lean = .25 * b; return p; } const g = up(t, PP[21], T.pull), h = up(t, T.pull, T.pull + .5); p.armR = p.armL = [lerp(lerp(-.3, -.95, g), -2.85, h), lerp(-.2, .1, h)]; if (h > 0) p.armL = [lerp(-.95, -.5, h), .8]; p.lean = .25 * g * (1 - h); if (g > 0 && h < .1) shiver(); return p; }
    if (t > T.plunge - .1 && t < PP[21]) return OFF; at2([G[0] * 1.15, 13 + G[1] * .9]); if (Math.abs(p.x) < 13) p.x = p.x < 0 ? -13 - i * .3 : 13 + i * .3; p.ry = faceTo(p.x, p.z, 0, 0); return t > T.pull ? cr() : t < T.rem && fig ? huh(p) : p;
  }
  // the chamber of the Power
  if (n !== 'ricky') { const S = SIDE[n]; at2(S); p.ry = faceTo(p.x, p.z, 0, 4) * .7; if (t < PP[24]) return t > T.step - .1 && (t < PP[23] || t > T.power) ? cr() : p; const jolt = inn(t, T.jout, T.jdmg + .8) || inn(t, T.antoo, T.antoo + 1.6) || inn(t, T.contain, T.his2 - .1) || inn(t, T.blast, T.blast + 1.4); if (n === 'steve' && inn(t, PP[30], PP[31])) return raiseP(p, t, k); if (jolt) return scare(); return inn(t, T.his2, PP[32]) || t > T.wall || inn(t, T.masS, PP[28]) || inn(t, T.panS, PP[29]) ? cr() : k % 3 ? p : fig ? raiseP(p, t, k) : p; }
  if (t < PP[23]) { at2(PAD.ricky, .8); p.ry = PI; if (t < PP[22]) { p.ry = PI * .82; p.armR = [-2.2, 0]; p.armL = [-.4, .7]; return p; } p.ry = PI * (.5 + .12 * Math.sin(t * 1.3)); return t < T.step ? (p.ry = .3, raiseP(p, t, k)) : (p.ry = PI * .85, p.armR = [-2.2, 0], p.armL = [-.4, .7], p); }
  if (t < PP[24]) { at2([-9, 15]); p.ry = PI * .8 * (1 - up(t, T.power - .1, T.power + .3)); return t > T.power ? cr() : p; }
  if (t < PP[29]) { at2([-9, 16]); p.ry = faceTo(-9, 16, ...H0) * .6; if (t < PP[25]) { p.ry = 0; return t > T.handle ? huh(p) : (p.armR = [-2.4, .2], p); } return inn(t, T.jout, T.jdmg + 1) ? scared(p, t, k) : inn(t, T.antoo, PP[27]) ? huh(p) : k % 2 ? p : clap(p, t, k); }
  if (t < PP[33]) {
    const u = clamp(seg(t, PP[29] + .2, T.hold - .4), 0, 1); p.x = lerp(-9, H0[0], u); p.z = lerp(16, H0[1], u); if (u < 1) { p.ry = faceTo(-9, 16, ...H0); return walkA(p, t, k); } const v = up(t, T.hold - .2, T.hold + .3); holdUp(p, v); p.legs = [-.25, .25]; const sh = inn(t, T.hold + .4, T.riddle) ? .13 : inn(t, T.riddle, T.stronger) ? .06 : inn(t, T.contain, T.his2) ? .1 : 0; p.x += Math.sin(t * 40) * sh; if (inn(t, T.riddle - .1, T.stronger)) { p.blink = 1; p.nod = .15; p.look = 0; } if (t > T.contain) p.y = 2.6 * up(t, T.contain, T.his2) + Math.sin(t * 3) * .25; if (t > T.his2) p.y += 2 * pulse(t, T.his2, .6); if (t > PP[32]) p.y = lerp(2.6, 0, up(t, PP[32], PP[32] + .5)) + 2 * pulse(t, SPIN, .5);
    if (t > SPIN - .35) { const a = up(t, SPIN - .35, SPIN), b = clamp(seg(t, SPIN, SPIN + .55), 0, 1), c = up(t, SPIN + .9, SPIN + 1.3); p.armR = p.armL = [lerp(lerp(-2.72, -1.5, a), -2.72, c), -.28]; p.ry = PI * 2 * eo(b); } return p;
  }
  at2([0, 12]); const y0 = t > T.already ? 0 : 0; p.y = y0; if (t < T.first - .1) { p.armR = [-1.4, .1]; return p; } if (t < PP[35]) { p.armR = [lerp(-1.4, -2.85, up(t, T.first - .1, T.first + .35)), .15]; p.armL = [-.5, .85]; if (inn(t, T.notice - .1, T.than)) { p.armR = [-2.35, .6]; p.look = -.5; p.tilt = -.1; p.armL = [-1.0, .3]; } if (t > T.already) p.y += Math.abs(Math.sin(t * 4)) * .5; return p; }
  { const a = up(t, PP[35] + .3, T.new + .3), J = T.anc - .1, u = clamp(seg(t, J, T.blast), 0, 1), b = up(t, T.blast - .16, T.blast); p.armR = p.armL = [lerp(lerp(-.4, -2.95, a), -.95, b), -.1]; if (t < T.blast) p.y = Math.sin(Math.min(1, u * 1.04) * PI * .97) * 17 * (u > 0 ? 1 : 0); p.lean = .28 * b; p.legs = u > 0 && u < 1 ? [.5, -.5] : [0, 0]; return p; }
}
const raise2 = (p, n, t, k) => ACT[n].type === 'fig' ? raiseP(p, t, k) : glad(p, n, t, k);
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return f.arms ? (f.arms[i].hand).localToWorld(V(0, dy, 0)) : f.root.position.clone().add(V(0, 5, 0)); };
const mid = n => handOf(n, 0, -.4).add(handOf(n, 1, -.4)).multiplyScalar(.5);
// where the Power is, how it points and how bright it is
function weap(t) {
  const Pq = { p: N(0, 0, 8.6 + Math.sin(t * 1.6) * .4), rx: 0, ry: t * .7, rz: 0, k: 1, s: 1 }; if (t < PP[24]) { const n = PADS.filter(([q]) => t > LIT[q] + .25).length; Pq.k = t < PP[23] ? [.0, .3, .45, .6, .8, 1][n] : 1.05 + .15 * Math.sin(t * 6); if (t < CHR + .55) Pq.k = .02; return Pq; }
  const h = HOLD.find(([, a, b]) => inn(t, a - .35, b + .7)); if (!h) { if (t > PP[33]) Pq.k = lerp(1, .3, up(t, T.than - .3, T.than + .6)); return Pq; } const [n, a, b] = h, u = up(t, a - .3, a + .2) * (1 - up(t, b, b + .6)), m = mid(n).add(V(0, 2.7, 0)), r = ACT[n].f.root, H = { rx: 0, ry: 0, rz: 0 };
  if (n === 'john') { const w = up(t, T.jout - .1, T.jout + .3); H.rz = Math.sin(t * 7.3) * 1.2 * w; H.rx = Math.sin(t * 5.1) * .8 * w; } else if (n === 'ricky') { H.rx = PI / 2 * .92 * up(t, SPIN - .35, SPIN) * (1 - up(t, SPIN + .9, SPIN + 1.3)); H.ry = r.rotation.y; } else H.rz = Math.sin(t * 3.1) * .05 + Math.sin(t * 31) * .09 * clamp(seg(t, b - 1.4, b), 0, 1);
  if (t > b && n === 'john') m.copy(N(Math.sin(b * 6.5) * 7, H0[1], 9)); if (t > b && n !== 'john') m.copy(N(0, H0[1], 9)); const o = { p: Pq.p.clone().lerp(m, u), rx: H.rx * u, ry: lerp(0, H.ry, u), rz: H.rz * u, k: 1, s: lerp(1, .84, u) }; if (t > b) o.p.y += Math.sin(clamp(seg(t, b, b + .6), 0, 1) * PI) * 6; o.k = n === 'john' ? 1 + .4 * Math.sin(t * 30) * up(t, T.jout, T.jout + .2) : 1.1; if (n === 'ricky' && inn(t, T.contain, T.his2)) o.k = 1 + .3 * Math.sin(t * 22); return o;
}
const coreAt = t => { const M = mid('ricky').add(V(0, .2, .3)); if (t < T.pop) return M; if (t < OUT) { const u = eo(clamp(seg(t, T.pop, T.pop + .9), 0, 1)); return N(lerp(0, 5, u), 14, lerp(6, 15.5, u) + Math.sin(t * 3) * .5 + Math.sin(u * PI) * 3); } const P0 = N(-24, 8, 13 + Math.sin(t * 3) * .5); if (t < T.back - .6) return P0; return P0.lerp(M.add(V(0, 1.6, 0)), eio(clamp(seg(t, T.back - .6, T.back + .1), 0, 1))); };

// ============ state ============
const LOOK = { yard: ['#fff4e0', 2.7, 3.0, .6, .5], eve: ['#ffd0a0', 2.1, 2.7, .52, .7], hall: ['#f0ecff', 1.7, 2.6, .55, .7], doors: ['#fff0e0', 1.9, 2.8, .58, .7], town: ['#fff4e0', 2.7, 3.0, .6, .4], back: ['#ffd8a0', 2.4, 2.6, .5, .4], power: ['#e0e4ff', 1.35, 2.2, .46, .7], holo: ['#98a4f0', .55, 1.0, .2, .4], dim: ['#a0a8ff', .7, 1.2, .26, .4] };
function state(t0) {
  const t = q(t0), sh_ = shotAt(t0), P_ = pl(t0), old = P_ === 'town' && inn(t0, T.plunge - .1, PP[21]), dim = P_ === 'power' && (inn(t0, PP[30], T.stronger) || inn(t0, PP[35] + .3, T.blast)), [kc, ki, so, env, hl] = LOOK[old ? 'back' : dim ? 'dim' : P_ === 'hall' && t0 > PP[12] ? 'holo' : P_ === 'yard' && t0 > PP[12] ? 'eve' : P_], R0 = ACT.ricky.f.root.position;
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = so; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  { const s = skyOf(P_, t0); SKYS.forEach(m => m.visible = m === s); } for (const k in WORLD) WORLD[k].visible = k === P_; DESK.forEach(o => o.visible = false);
  if (P_ === 'yard') { house.set(t0, t0 < 8 ? 0 : t0 < PP[4] ? up(t0, T.noone + .6, T.noone + 1.6) : 1); chillS.visible = t0 > 8.1 && t0 < PP[3]; portal.set(t0, .72 * eo(clamp(seg(t0, T.portal, T.portal + .7), 0, 1)) * (t0 > PP[36] ? 0 : 1) * (t0 < PP[12] ? 1 - up(t0, PP[12] - .8, PP[12] - .3) * 0 : 1)); }
  if (P_ === 'hall') { hall.set(t0, { mined: t0 > T.mine ? (t0 - T.mine) * .42 : 0, float: t0 > PP[12] ? 0 : t0 < PP[8] ? up(t0, T.upa - .1, T.upa + 2.4) * (1 - .7 * up(t0, PP[7], PP[7] + 1)) : .25, secret: t0 > PP[12] ? 0 : clamp(seg(t0, T.secret - .15, T.secret + 1), 0, 1), taken: t0 > T.grab ? t0 - T.grab : 0 });
    holoA.forEach((h, i) => { const x = T.who[i] - .1, w = t0 > PP[12] && t0 < PP[14]; h.visible = w; if (w) { const fl = t0 > T.bad ? (Math.sin(t0 * 31 + i * 2) > -.2 ? .8 : .25) : 1; h.set(t0, up(t0, x, x + .35) * fl * (1 - up(t0, T.gone - .1 + i * .08, T.gone + .5 + i * .08))); } });
    holoB.forEach((h, i) => { const w = t0 > PP[14]; h.visible = w; if (w) h.set(t0, up(t0, T.champs + .3 + i * .3, T.champs + .7 + i * .3)); }); }
  if (P_ === 'doors') doors.set(t0, n => n === 'PEACE' ? up(t0, T.peace, T.peace + .6) * (1 - up(t0, T.ofp + .2, T.ofp + .7)) : n === '1' ? up(t0, T.zombie - .25, T.zombie + .35) : 0);
  if (P_ === 'power') { room.set(t0, n => t0 < PP[24] ? up(t0, LIT[n], LIT[n] + .3) : t0 < PP[33] ? (holder(t0)?.[0] === n ? .55 : .25) : .2); room.dn.forEach((d, i) => d.visible = t0 > KO + i * .07); }
  // the cast
  Object.entries(ACT).forEach(([n, a]) => { const r = actorPose(n, t); a.f.pose({ ...W3(r), t: t0, blink: r.blink || (blink(t, a.k) && a.type === 'fig') }); });
  PKS.forEach(s => s.visible = P_ === 'hall' && inn(t0, PP[5] + .3, PP[6])); crownC.visible = P_ === 'power' && t0 > T.already;
  { const inG = P_ === 'town' && (t0 < T.plunge - .1 || inn(t0, T.plunge + 1.0, TK)) || P_ === 'power' && t0 >= T.blast; planted.visible = inG; if (inG) { const pw = P_ === 'power'; planted.position.copy(N(0, pw ? 14.4 : 0, pw ? 6.9 : 7.1)); planted.scale.setScalar(pw ? 2.1 : 1.7); if (inn(t0, PP[21] + .3, TK)) planted.position.x += Math.sin(t0 * 44) * .06; } first.visible = !inG && (P_ === 'town' ? t0 > T.plunge - .1 : P_ === 'power' && (t0 < PP[23] || t0 > T.first - .1)) || P_ === 'yard' && t0 > PP[36]; first.scale.setScalar(P_ === 'power' && t0 > T.notice ? lerp(1.7, 2.3, up(t0, T.than - .2, T.than + .4)) : 1.7); }
  // the Power
  { const v = P_ === 'power', h = P_ === 'hall' && t0 > T.weapon - .2 && t0 < PP[16]; power.visible = v || h; if (v) { const w = weap(t0); power.position.copy(w.p); power.rotation.set(w.rx, w.ry, w.rz); power.scale.setScalar(w.s); power.set(t0, w.k); } if (h) { const k = eo(clamp(seg(t0, T.weapon - .2, T.weapon + .5), 0, 1)); power.position.copy(N(0, -11, 11.5 + Math.sin(t0 * 2) * .5)); power.rotation.set(0, t0 * 1.4, 0); power.scale.setScalar(Math.max(.01, .74 * k)); power.set(t0, .9); } }
  // Ricky's core and its container
  { const v = P_ === 'hall' && inn(t0, T.cont - .3, PP[12]) || P_ === 'yard' && inn(t0, OUT, PP[12]); core.visible = v; cont.visible = P_ === 'hall' && inn(t0, T.cont - .3, OUT); if (v) { const c = coreAt(t0); core.position.copy(c); const big = t0 < T.boost ? .55 : t0 < T.pop ? .55 + .2 * up(t0, T.boost, T.pop) : t0 < T.glow ? 1.4 : t0 < OUT ? 1.9 + .5 * up(t0, T.act, OUT) : t0 < T.back ? 2 : 1.7 + .5 * up(t0, T.strong, T.strong + .5); core.scale.setScalar(big * (1 + .08 * Math.sin(t0 * 9))); core.set(t0, t0 < T.boost ? .2 : t0 < T.glow ? .7 : 1.6); if (cont.visible) { const M = mid('ricky'); if (t0 < T.pop) cont.position.copy(M).add(V(0, .2, .3)); else cont.position.copy(N(-1 - 3 * clamp(seg(t0, T.pop, T.pop + .7), 0, 1), 16, lerp(6, 2.4, clamp(seg(t0, T.pop, T.pop + .7), 0, 1) ** 2))); cont.rotation.set(0, t0 < T.pop ? 0 : .4, t0 < T.pop ? 0 : 1.57 * up(t0, T.pop, T.pop + .7)); cont.scale.setScalar(.62); cont.set(t0, t0 < T.pop ? up(t0, T.boost - .2, T.pop - .3) : .15); } } }
  orbs.forEach((o, i) => { const n = TEAM[i], v = P_ === 'hall' && inn(t0, T.grab + .3 + i * .04, T.cont - .3); o.visible = v; if (v) { const f = ACT[n].f; o.position.copy(f.arms && ACT[n].type === 'fig' ? handOf(n, 1, -1.5) : f.root.position.clone().add(V(0, 8.4, 0))); o.rotation.y = t0 * 3; } });
  // beams of light
  { BM.forEach(b => b.visible = false); const W0 = power.position.clone().add(V(0, 5, 0)), B = (i, A, C, a, b, w = 1) => { if (inn(t0, a, b)) BM[i].update(A, C, w * up(t0, a, a + .1) * (1 - up(t0, b - .15, b)), t0); };
    if (P_ === 'power' && t0 < PP[23]) PADS.forEach(([n], i) => B(i, n === 'ricky' ? handOf('ricky', 1, -4) : mid(n), W0, LIT[n], PP[23] - .05, n === 'ricky' ? 1.2 : 1)); if (P_ === 'hall' && inn(t0, T.comb, PP[16])) holoB.forEach((h, i) => B(i, N(h.position.x, -17, 8), N(0, -11, 15), T.comb + i * .16, T.only + .3, .8)); if (P_ === 'hall') B(5, core.position.clone(), N(5, 14, 60), T.act, OUT + 1, 2.2); if (P_ === 'yard') B(5, N(-24, 8, 13), N(...POR, 12.5), OUT, T.portal + 1.6, 1.8); }
  { const u = seg(t0, SPIN + .1, SPIN + .75); slash.fade(P_ === 'power' && u > 0 && u < 1 ? 1 - u : 0); if (slash.visible) { slash.position.copy(N(0, 2, 9)); slash.rotation.set(PI / 2, 0, t0 * 14); slash.scale.setScalar(1.2 + u * 3); } }
  { const S = [[T.send, N(0, 7, 6), 46, .9], [T.blast, N(0, 14, 1.5), 74, 1.5], [T.his2, N(0, 7, 5), 40, 1.1], [T.strong, N(7, 14, 4), 26, .9], [T.power, N(0, 0, 12), 44, 1.1]]; shocks.forEach((m, i) => { m.visible = false; S.forEach(([x, p, r, d]) => { const u = seg(t0, x + i * .12, x + d + i * .12); if (u > 0 && u < 1) { m.visible = true; m.position.copy(p); m.scale.setScalar(2 + eo(u) * r); m.material.opacity = 1 - u; } }); }); }
  // the old signs of the Ancient Power
  { const a = P_ === 'power' ? up(t0, PP[35] + .4, T.new + .4) : 0; runes.set(t0, a * (t0 > T.blast ? 1.25 + .5 * clamp(seg(t0, T.blast, T.blast + 1), 0, 1) : 1)); runes.position.copy(N(0, 12, .7)); runes2.set(-t0, a ? up(t0, T.anc - .2, T.anc + .2) * (1 - up(t0, T.blast + 1.4, T.blast + 2)) : 0); runes2.position.copy(N(0, 12, 13)); }
  // blocks that fly from the wall
  { const on = P_ === 'hall' && inn(t0, T.mine, PP[6]) || P_ === 'power' && inn(t0, KO, KO + 1.5) || P_ === 'power' && inn(t0, T.blast, T.blast + 1.6); for (let i = 0; i < 60; i++) { let s = 0, v = V(0, -500, 0); if (on) { if (P_ === 'hall') { const u = (t0 * 1.1 + hash(i)) % 1, x = -54 + hash(i + 7) * 24; v = N(x + (hash(i + 2) - .5) * 9 * u, -18 + u * 9, 6 + hash(i + 4) * 8 + 9 * u - 16 * u * u); s = .8; } else { const w = t0 < T.first, j = i % 4, e = t0 - (w ? KO + j * .07 : T.blast), a = hash(i * 3) * 6.28; v = w ? N(WX[j] + Math.cos(a) * 9 * e, WALLZ + 2 + hash(i) * 9 * e, WY_[j] + 4 + (6 + hash(i + 5) * 10) * e - 20 * e * e) : N(Math.cos(a) * (5 + 22 * e), 14 + Math.sin(a) * (5 + 18 * e), 1 + (14 + hash(i + 5) * 12) * e - 18 * e * e); s = .7 + hash(i + 3) * .7; } } rocks.set(i, v, t0 * 6 + i, s); } rocks.done(on); }
  { let s = 0, p = N(0, 0); const F = (x, v, k, d = .5) => { if (inn(t0, x, x + d)) { p = v(); s = k * Math.sin(seg(t0, x, x + d) * PI); } }; if (P_ === 'hall') F(T.glow, () => core.position.clone(), 4.4, .8); if (P_ === 'power') { F(T.jdmg, () => power.position.clone().add(V(0, 5, 0)), 6, .6); F(T.antoo + 1.4, () => N(0, 7, 14), 5); F(T.his2, () => N(0, 7, 18), 7, .7); F(T.blast, () => N(0, 14, 3), 9, .7); } sun.visible = s > .05; sun.position.copy(p); sun.scale.setScalar(Math.max(.01, s)); }
  { const k = P_ === 'power' ? Math.max(up(t0, T.stronger, T.his2) * (1 - up(t0, PP[32] + .3, PP[32] + .8)), up(t0, T.already, T.already + .5) * (1 - up(t0, PP[35], PP[35] + .3))) : P_ === 'yard' && t0 < PP[12] ? up(t0, T.strong, T.strong + .4) : 0, b = P_ === 'town' ? up(t0, TK, TK + .5) : P_ === 'power' && t0 > PP[33] ? up(t0, T.notice, T.than + .3) * (1 - up(t0, T.already, T.already + .4)) : 0; auraR.set(t0, k * .2); auraB.set(t0, b * .2); auraR.position.copy(R0).add(V(0, 5, 0)); auraB.position.copy(auraR.position);
    let on = false; const suck = P_ === 'power' && inn(t0, T.contain, T.his2 + .1), c = Math.max(k, b); for (let i = 0; i < MN; i++) { let s = 0, v = V(0, -500, 0); const h1 = hash(i * 3 + 1), h2 = hash(i * 7 + 5); if (suck) { on = true; const u = (t0 * .9 + h1) % 1, a = h2 * 6.28 + t0 * 3 + u * 4, r = 20 * (1 - u); v = R0.clone().add(V(Math.cos(a) * r, 5 + (h2 - .3) * 22 * (1 - u), Math.sin(a) * r)); s = .4 + u; } else if (c > .1) { on = true; const u = (t0 * .9 + h1) % 1, a = h2 * 6.28 + t0 * 2; v = R0.clone().add(V(Math.sin(a) * 6, u * 15, Math.cos(a) * 6)); s = (1 - u) * .8; } else if (P_ === 'hall' && inn(t0, T.upa, PP[7])) { on = true; const u = (t0 * .25 + h1) % 1; v = N((h2 - .5) * 110, -30 + hash(i) * 50, u * 34); s = .5 * Math.sin(u * PI); } setI(motes, i, v, s); } motes.visible = on; motes.instanceMatrix.needsUpdate = true; }
  starsK.forEach((s, i) => { const n = CHAMPS[i], r = HOLD[i][2]; s.visible = P_ === 'power' && (inn(t0, r + .9, PP[29] + .2) || inn(t0, KO + .5, PP[33])); if (s.visible) { const f = ACT[n].f, h = f.head.localToWorld(V(0, 3.4, 0)); s.position.copy(h); s.scale.setScalar(1.05); s.rotation.y = t0 * 4; } });
  { const CT = [T.strong + .2, T.his2 + .1, T.already + .1]; blasts.forEach((b, i) => b.update(t0, CT[i], [P_ === 'yard' && t0 < PP[12], P_ === 'power' && t0 < T.send, P_ === 'power' && t0 < PP[35] + .5][i] ? 1e4 : 0, Nc([7, 0, 0][i], 6, [14, 8, 12][i]), V(0, 1.05, 0))); }
  { let c = '#fff0d0', v = 60, p = Nc(0, 18, 24); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (P_ === 'yard') { F(T.portal, PP[12], '#c88aff', 420, Nc(-28, 13, 12)); F(T.strong, T.strong + 1.2, '#ffd23a', 420, Nc(7, 12, 22)); F(PP[16], PP[17], '#c88aff', 420, Nc(-28, 13, 12)); F(PP[36], 999, '#ffd8a0', 240, Nc(0, 16, 30)); } if (P_ === 'hall') { c = '#a8d8ff'; v = 170; p = Nc(0, 22, 14); F(T.mine, PP[6], '#8af0ff', 260, Nc(-44, 14, -8)); F(T.secret, T.cont - .3, '#ffc0ff', 520, Nc(16, 14, -14)); F(T.boost, T.glow, '#5affd8', 130, Nc(0, 9, 21)); F(T.glow, OUT, '#ffb04a', 620, Nc(5, 16, 20)); F(PP[12], T.bad, '#d8e0ff', 200, Nc(0, 12, 14)); F(PP[14], T.comb, '#ffe8c8', 330, Nc(0, 14, 26)); F(T.bad, T.gone + .6, '#ff3a3a', 420 * (Math.sin(t0 * 31) > -.2 ? 1 : .4), Nc(0, 16, -6)); F(T.weapon, PP[16], '#ffd8ff', 170, Nc(0, 18, 2)); } if (P_ === 'doors') { v = 120; p = Nc(-36, 16, 12); F(T.peace, T.ofp, '#ffe0f4', 320, Nc(-36, 12, 0)); F(PP[19], T.zombie, '#fff0d0', 160, Nc(runX(t0), 18, 14)); F(T.zombie, PP[20], '#5aff7a', 520, Nc(70, 12, 0)); } if (P_ === 'town') F(TK, CHR, '#8af0ff', 320, Nc(0, 14, 8));
    if (P_ === 'power') { c = RC8[Math.floor(t0 * 3) % 7]; v = 150 + 150 * weap(t0).k; p = power.position.clone().add(V(0, 8, 9)); F(PP[30], T.stronger, '#a8c0ff', 200, Nc(0, 14, 22)); F(T.contain, T.his2, '#ffd23a', 380, Nc(0, 12, 20)); F(T.his2, T.his2 + .5, '#ffffff', 1400, Nc(0, 18, 20)); F(T.send, T.send + .3, '#ffffff', 1200, Nc(0, 14, 16)); F(KO, KO + .3, '#ffffff', 900, Nc(0, 18, -20)); F(PP[33], T.already, '#8af0ff', 360, Nc(0, 14, 24)); F(T.already, PP[35], '#ffd23a', 420, Nc(0, 18, 28)); F(PP[35] + .3, T.blast, '#ffc83a', 330, Nc(0, 8, 24)); F(T.blast, PP[36], '#ffd86a', 900 * (1 - .6 * clamp(seg(t0, T.blast, T.blast + 1.4), 0, 1)), Nc(0, 14, 22)); } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return sh_;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  for (let i = 0; i < 9; i++) pf(T.mine + .1 + i * .34, N(-52 + (i * 7) % 20, -18, 6 + i % 3 * 3), 12, RC8[i % 7], 1.6); for (let i = 0; i < 8; i++) pf(T.upa + i * .12, N(-40 + i * 12, -18, 2), 10, '#ffffff', 1.6); for (let i = 0; i < 6; i++) pf(T.secret + .1 + i * .13, N(4 + i * 5, -21, 2), 20, i % 2 ? '#ffd23a' : '#d8c8ff', 2.8); pf(T.pop, N(0, 15, 8), 24, '#ffffff', 2); pf(T.glow, N(5, 14, 17), 30, '#ffd23a', 2.4); pf(T.act, N(5, 14, 17), 40, '#ffb04a', 3); pf(T.portal, N(-36, 4, 12), 50, '#c88aff', 4); pf(T.back + .1, N(7, 16, 10), 20, '#ffd23a', 1.8); pf(T.strong, N(7, 9, 1), 22, '#ffd23a', 2);
  T.who.forEach((x, i) => pf(x, N(HX5[i], -15, 2), 9, '#ffffff', .9)); HX5.forEach((x, i) => pf(T.gone + i * .08, N(x, -16, 7), 12, '#8a94c8', 1.4)); pf(T.weapon, N(0, -12, 16), 24, '#ffffff', 3); T.names.forEach((x, i) => { pf(x - .45, N(...POR, 12), 20, PCOL[i], 2.4); pf(x + .14, N([-24, -14.5, -5, 5.5][i], [15, 17, 17, 15][i], .8), 18, '#ffffff', 1.8); });
  pf(T.zombie, N(DX.one, -9, 5), 34, '#8dff5a', 2.6); pf(T.plunge + 1.02, N(0, 1, .4), 14, '#e8d8b0', 1.2); pf(TK, N(0, 0, 1.4), 34, '#8af0ff', 2.6); PADS.forEach(([n, x, z, c]) => pf(LIT[n], N(x, z, 1.5), 22, c, 2.2)); pf(T.power, N(0, 0, 14), 60, '#ffffff', 4);
  [0, .3, .6, .9, 1.2].forEach((d, i) => pf(T.jout + d, N(Math.sin((T.jout + d) * 6.5) * 7, 8, 12), 18, RC8[i], 2.4)); pf(T.jdmg, N(3, 8, 12), 60, '#5a5f6a', 4); pf(T.jdmg + .06, N(3, 8, 14), 30, '#ff8a3a', 3); HOLD.slice(0, 4).forEach(([n, a, b]) => { pf(a, N(0, 7, 9), 16, '#ffffff', 1.6); pf(b, N(0, 7, 11), 34, '#ffe27a', 2.8); pf(b + .85, N(...REST[n], .8), 22, '#efe6d2', 2.2); }); pf(T.his2, N(0, 8, 12), 70, '#ffd23a', 4.4); pf(T.send, N(0, 9, 5), 60, '#ffffff', 4); WX.forEach((x, i) => pf(KO + i * .07, N(x, WALLZ + 3, WY_[i] + 4), 40, '#c8d0e8', 3.2)); WX.forEach((x, i) => pf(KO + 2.5 + i * .14, N(x, WALLZ + 5, 1), 16, '#efe6d2', 1.8)); pf(T.than, N(1, 14, 12), 30, '#8af0ff', 2.4); pf(T.blast, N(0, 15, 1), 26, '#ffd23a', 2.6); for (let i = 0; i < 10; i++) pf(T.blast + .2 + i * .03, N(Math.cos(i * .63) * 16, 14 + Math.sin(i * .63) * 12, 2), 9, i % 2 ? '#ffd23a' : '#ffb04a', 3);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  switch (name) {
    case 'open': { const w = eio(seg(t, .2, 7.8)); pos = Nc(-46, 34, 96).lerp(Nc(0, 13, 56), w); look = Nc(0, 22, -20).lerp(Nc(0, 15, -10), w); fov = 54; span = 100; focus = Nc(0, 7, 14); aper = 2.4; break; }
    case 'chill': S(Nc(-26, 13, 42), Nc(-14, 12, 44), Nc(-20, 5, 10), Nc(-10, 5, 10), 50, Nc(-18, 4, 16), 3, 74); break;
    case 'weird': S(Nc(4, 16, 54), Nc(4, 13, 46), Nc(2, 5, 8), Nc(2, 6, 8), 56, Nc(0, 4, 15), 2.6, 84); break;
    case 'house': S(Nc(10, 9, 58), Nc(-14, 20, 74), Nc(0, 14, -20), Nc(0, 20, -26), 58, Nc(0, 12, -10), 1.6, 110); break;
    case 'empty': S(Nc(12, 8, 38), Nc(8, 7.4, 34), Nc(6, 7, 6), Nc(4, 7, 6), 52, Nc(4, 6, 18), 3, 70); break;
    case 'enter': S(Nc(0, 22, 58), Nc(-10, 15, 48), Nc(0, 14, -16), Nc(0, 15, -20), 62, Nc(0, 7, 4), 1.8, 96); break;
    case 'weirdHall': S(Nc(-24, 12, 36), Nc(-6, 14, 40), Nc(-14, 15, -20), Nc(8, 16, -20), 58, Nc(0, 8, 6), 2, 90); break;
    case 'blocks': S(Nc(-26, 13, 16), Nc(-34, 11, 10), Nc(-44, 7, -18), Nc(-46, 7, -18), 56, Nc(-45, 6, -14), 3, 56); shake = t > T.mine ? .12 : 0; break;
    case 'float': S(Nc(10, 9, 44), Nc(-6, 7, 50), Nc(4, 11, -8), Nc(0, 15, -10), 60, Nc(0, 9, 6), 2, 92); break;
    case 'secret': S(Nc(-6, 14, 34), Nc(4, 15, 30), Nc(12, 11, -28), Nc(15, 14, -30), 56, Nc(14, 10, -18), 2, 82); shake = sk([T.secret], 1.1, .7); break;
    case 'grab': S(Nc(4, 14, 16), Nc(12, 12, 14), Nc(16, 9, -26), Nc(16, 9, -24), 58, Nc(16, 7, -13), 2.4, 60); break;
    case 'container': S(Nc(7, 9.6, 32), Nc(4, 9, 27), Nc(0, 5.4, 13), Nc(0, 5.2, 14), 46, Nc(0, 6, 16), 7, 44); break;
    case 'popped': S(Nc(-2, 8, 38), Nc(0, 9, 36), Nc(2, 9, 12), Nc(3, 12, 12), 52, Nc(4, 12, 14), 4, 54); shake = sk([T.pop], .25, .7); break;
    case 'act': S(Nc(-6, 9, 40), Nc(-9, 6, 38), Nc(3, 14, 12), Nc(4, 20, 10), 56, Nc(4, 15, 14), 2.6, 64); shake = .4; break;
    case 'portal': S(Nc(14, 12, 48), Nc(6, 11, 48), Nc(-10, 10, 4), Nc(-14, 11, 2), 60, Nc(-20, 9, 6), 1.8, 90); shake = sk([T.portal], .7, 1); break;
    case 'coreBack': S(Nc(2, 10, 42), Nc(6, 8, 32), Nc(0, 8, 10), Nc(6.4, 8.6, 12), 50, Nc(7, 7, 14), 4, 62); shake = sk([T.strong], .5, .8); break;
    case 'holos': S(Nc(-22, 18, 40), Nc(-8, 15, 34), Nc(-4, 9, -14), Nc(-2, 8, -16), 58, Nc(-2, 6, -8), 2, 82); break;
    case 'whoall': { const i = Math.max(0, T.who.filter(x => t > x - .15).length - 1), X = i < 1 ? HX5[0] : lerp(HX5[i - 1], HX5[i], up(t, T.who[i] - .15, T.who[i] + .15)); pos = Nc(X * .92 + 1, 9.5, 5.5); look = Nc(X, 5, -17); fov = 52; focus = Nc(X, 6, -16); aper = 4; span = 60; break; }
    case 'gone': S(Nc(12, 12, 30), Nc(0, 18, 44), Nc(4, 7, -14), Nc(0, 8, -12), 58, Nc(0, 6, -8), 2, 86); shake = inn(t, T.bad, T.gone + .5) ? .35 : 0; break;
    case 'knew': S(Nc(-7, 9, 33), Nc(-6, 8.6, 31), Nc(-4, 7.4, 8), Nc(-3.6, 7.4, 8), 50, Nc(0, 6, 15), 4, 60); break;
    case 'books': S(Nc(0, 19, 38), Nc(0, 15, 26), Nc(0, 9, -14), Nc(0, 9, -16), 58, Nc(0, 7, -14), 2.2, 84); break;
    case 'combine': S(Nc(-22, 15, 28), Nc(10, 14, 32), Nc(-2, 15, -14), Nc(0, 19, -14), 58, Nc(0, 14, -14), 2, 84); shake = sk([T.weapon], .4, .8); break;
    case 'only': S(Nc(8, 7, 36), Nc(2, 6, 32), Nc(0, 18, -10), Nc(0, 19.5, -11), 58, Nc(0, 14, -8), 2.4, 80); break;
    case 'arrive': S(Nc(-6, 12, 48), Nc(-4, 10, 42), Nc(-16, 9, 4), Nc(-8, 7, 8), 54, Nc(-12, 6, 13), 2.4, 84); break;
    case 'doorsWide': S(Nc(-44, 14, 46), Nc(14, 15, 50), Nc(-34, 12, -14), Nc(18, 12, -14), 58, Nc(0, 9, -4), 1.8, 100); break;
    case 'peace': S(Nc(-24, 13, 26), Nc(-30, 12, 22), Nc(-36, 11, -12), Nc(-36, 11, -12), 56, Nc(-34, 8, -8), 2.6, 62); break;
    case 'nope': S(Nc(-26, 10, 21), Nc(-28, 9.4, 18), Nc(-32, 8.4, -8), Nc(-31.4, 8, -8), 52, Nc(-31, 6, -5), 4, 52); break;
    case 'search': { const x = runX(t); pos = Nc(x + 12, 11, 38); look = Nc(x + 1, 8, -4); fov = 56; focus = Nc(x, 6, 2); aper = 3; span = 74; break; }
    case 'found': S(Nc(58, 13, 30), Nc(62, 12, 24), Nc(69, 13, -10), Nc(70, 13.4, -12), 58, Nc(70, 8, -8), 2.6, 64); break;
    case 'town': S(Nc(16, 13, 38), Nc(8, 9, 28), Nc(0, 7, -6), Nc(0, 5, -2), 54, Nc(0, 5, 0), 2.6, 76); break;
    case 'ground': S(Nc(8, 6, 24), Nc(5, 7, 21), Nc(0, 6, -3), Nc(0, 5.4, -3), 50, Nc(0, 5, -1), 5, 50); shake = sk([T.plunge + 1.02], .35, 1.4); break;
    case 'pull': S(Nc(-7, 6, 25), Nc(-4, 6, 24), Nc(0, 6, -2), Nc(0, 9.6, -2), 54, Nc(0, 7, -2), 4, 56); shake = sk([TK], .35, .7); break;
    case 'glowing': S(Nc(-19, 13, 36), Nc(-13, 12, 38), Nc(0, 11, 0), Nc(0, 13, 0), 58, Nc(0, 10, 4), 2.2, 78); break;
    case 'helped': S(Nc(10, 11, 40), Nc(8, 11, 38), Nc(0, 9, 4), Nc(0, 9, 4), 56, Nc(0, 7, 8), 2.6, 78); break;
    case 'steps': { const w = u * 1.5 - .75; pos = Nc(Math.sin(w) * 44, lerp(19, 14, u), 2 + Math.cos(w) * 42); look = Nc(0, lerp(9, 13, u), 0); fov = 58; focus = Nc(0, 10, 4); aper = 1.8; span = 84; break; }
    case 'called': S(Nc(0, 7, 38), Nc(0, 11, 44), Nc(0, 13, 0), Nc(0, 15, 0), 54, Nc(0, 14, 2), 2.4, 78); shake = sk([T.power], .5, 1.2); break;
    case 'claim': S(Nc(-16, 10, 36), Nc(-14, 9, 33), Nc(-5, 9, 6), Nc(-6, 8, 8), 54, Nc(-8, 6, 15), 3, 74); break;
    case 'john': S(Nc(8, 11, 41), Nc(4, 12, 44), Nc(0, 11, 5), Nc(0, 12, 5), 56, Nc(0, 9, 8), 2.6, 72); shake = t > T.jout ? .8 : 0; break;
    case 'damage': S(Nc(-4, 14, 44), Nc(-16, 8, 34), Nc(-4, 9, 6), Nc(-23, 6, 10), 54, Nc(-14, 6, 10), 3, 70); shake = sk([T.jdmg], .5, 2.2); break;
    case 'anissa': S(Nc(-10, 9, 40), Nc(9, 10, 41), Nc(0, 11.4, 5), Nc(2, 11, 6), 55, Nc(0, 9, 8), 2.8, 72); shake = sk([T.antoo], 1.8, .7); break;
    case 'master': S(Nc(9, 8, 36), Nc(-5, 9, 40), Nc(1, 11.6, 5), Nc(1, 11.6, 5), 55, Nc(0, 9, 8), 3, 70); break;
    case 'panda': S(Nc(-8, 8, 36), Nc(6, 9, 41), Nc(1, 11.6, 5), Nc(1, 11.4, 5), 55, Nc(0, 9, 8), 3, 70); break;
    case 'turn': S(Nc(-8, 9, 44), Nc(4, 7, 34), Nc(-3, 9, 8), Nc(0, 11, 6), 54, Nc(0, 8, 9), 3, 68); break;
    case 'riddle': S(Nc(5, 8, 31), Nc(3.6, 7.6, 25), Nc(4.4, 8.8, 7), Nc(4, 8.2, 7), 48, Nc(0, 6, 8), 5, 50); break;
    case 'contain': S(Nc(0, 8, 32), Nc(0, 14, 48), Nc(0, 11, 6), Nc(0, 13, 4), 56, Nc(0, 9, 8), 2.6, 76); shake = .25 + .35 * u; break;
    case 'his': S(Nc(-9, 6, 34), Nc(6, 7, 38), Nc(0, 13, 6), Nc(0, 13, 6), 56, Nc(0, 9, 8), 2.6, 76); shake = sk([T.his2], .6, 1.8); break;
    case 'attack': S(Nc(14, 17, 46), Nc(10, 15, 44), Nc(0, 8, 2), Nc(0, 9, 2), 56, Nc(0, 7, 6), 2.4, 78); break;
    case 'send': S(Nc(10, 14, 46), Nc(3, 15, 38), Nc(0, 12, -6), Nc(0, 15, -28), 58, Nc(0, 12, -14), 1.8, 84); shake = Math.max(sk([T.send], .4, 1.6), sk([KO], .5, 2.6)); break;
    case 'first': S(Nc(-6, 7, 35), Nc(-4, 7.6, 32), Nc(-1, 8.6, 10), Nc(0, 8.6, 11), 52, Nc(0, 7, 13), 4, 58); break;
    case 'than': S(Nc(2, 9, 44), Nc(0, 10, 42), Nc(0, 11, 6), Nc(0, 11, 6), 54, Nc(0, 8, 11), 2.6, 74); shake = sk([T.than], .4, .8); break;
    case 'already': S(Nc(-14, 8, 42), Nc(10, 8, 38), Nc(0, 9.4, 8), Nc(0, 9.4, 8), 54, Nc(0, 7, 12), 3, 80); break;
    case 'new': S(Nc(-12, 12, 40), Nc(-6, 14, 40), Nc(0, 7, 12), Nc(0, 8, 12), 54, Nc(0, 6, 13), 2.8, 72); break;
    case 'ancient': S(Nc(0, 20, 50), Nc(0, 26, 58), Nc(0, 14, 8), Nc(0, 8, 8), 58, Nc(0, 8, 12), 2, 86); shake = sk([T.blast], .9, 3.2); break;
    case 'see': S(Nc(0, 11, 48), Nc(0, 15, 58), Nc(0, 10, 0), Nc(0, 15, -6), 56, Nc(0, 6, 15), 2.4, 92); break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 35', 0, cy - 118 * sc);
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
// the riddle, in a cloud of thought next to Ricky, with Steve in it
function riddle(t, a, b) {
  if (!inn(t, a, b)) return; const k = eo(clamp((t - a) / .35, 0, 1)), al = Math.min(1, (b - t) / .3); g.save(); g.globalAlpha = al; g.translate(1330, 350); g.scale(k, k); g.fillStyle = 'rgba(255,255,255,.95)'; [[-300, -90, 150], [-130, -190, 170], [110, -200, 180], [310, -110, 160], [330, 60, 150], [140, 150, 170], [-120, 150, 170], [-310, 60, 150], [0, -20, 260]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); [[-440, 230, 46], [-520, 300, 28]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
  g.save(); g.translate(-250, -60); g.rotate(Math.sin(t * 5) * .05); g.fillStyle = '#c99a6e'; g.fillRect(-95, -95, 190, 190); g.fillStyle = '#4a2f1d'; g.fillRect(-100, -105, 200, 58); g.fillStyle = '#26282d'; g.fillRect(-55, -14, 30, 34); g.fillRect(25, -14, 30, 34); g.fillStyle = '#7a4a2a'; const m = t > T.quote ? 10 + 16 * Math.abs(Math.sin(t * 11)) : 10; g.fillRect(-32, 50, 64, m); g.fillStyle = '#1f8f8a'; g.fillRect(-110, 98, 220, 60); g.restore();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1f8f8a'; g.font = '700 50px Fredoka'; g.fillText(t > T.quote ? 'STEVE SAID:' : 'A RIDDLE...', 120, -180); if (t > T.quote) { g.fillStyle = '#26304a'; g.font = '700 62px Fredoka'; ['NO MATTER', 'WHAT, THE', 'POWER IS', 'NOT FOR ME.'].forEach((s, i) => { if (t > T.quote + i * .55) g.fillText(s, 130, -94 + i * 76, 430); }); } else { g.fillStyle = '#7a2ad0'; g.font = '700 220px Fredoka'; g.fillText('?', 130, 10); } g.restore();
}
// who could handle the Power, and how long
const RUN = [['JOHN', '#ff8a2a', T.jgrab + .1, T.jdmg + .05, .1, 'OUCH!'], ['ANISSA', '#ff4fa8', T.an2 - .15, T.antoo + 1.5, .24, 'LONGER!'], ['MASTER', '#ffd23a', T.mas + .75, PP[28] - .5, .5, '5:80'], ['PANDA MASTER', '#5aff8a', T.pan + .85, PP[29] - .5, .78, '10:59'], ['RICKY', '#2ab4ff', T.hold - .1, T.his2, 1, 'IT IS HIS!']];
function board(t) { const a = PP[26], b = PP[32] + .2; if (!inn(t, a, b) || inn(t, PP[30] - .1, PP[31])) return; const al = Math.min(1, (t - a) / .3, (b - t) / .3), n = RUN.filter(r => t > r[2] - .8).length; g.save(); g.globalAlpha = al; g.translate(50, 50); pill35(0, 0, 520, 78 + n * 84, '#ffd23a'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd23a'; g.font = '700 40px Fredoka'; g.fillText('WHO CAN HANDLE IT?', 260, 42, 480); RUN.slice(0, n).forEach(([s, c, x0, x1, v, r], i) => { const y = 78 + i * 84, u = clamp(seg(t, x0, x1), 0, 1) * v, run = inn(t, x0, x1); g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = '700 32px Fredoka'; g.fillText(s, 24, y + 14, 290); if (t > x1) { g.textAlign = 'right'; g.fillStyle = c; g.fillText(r, 496, y + 14); } g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.roundRect(24, y + 36, 472, 26, 13); g.fill(); if (u > .01) { g.fillStyle = c; g.beginPath(); g.roundRect(24, y + 36, Math.max(26, 472 * u), 26, 13); g.fill(); } if (run) { g.fillStyle = '#fff'; g.beginPath(); g.arc(24 + 472 * u, y + 49, 17 + 4 * Math.sin(t * 20), 0, 7); g.fill(); } }); g.restore(); }
// the stopwatch: 5 minutes and 80 seconds, 10 minutes and 59 seconds
function watch(t) { [[T.mas + .75, T.masT, T.masS, PP[28] - .05, 5, 80, '#ffd23a'], [T.pan + .85, T.panT, T.panS, PP[29] - .05, 10, 59, '#5aff8a']].forEach(([a, x, y, b, M, S, c]) => { if (!inn(t, a, b)) return; const u = eio(clamp(seg(t, a, x + 1), 0, 1)), all = M * 60 * u, m = u >= 1 ? M : Math.floor(all / 60), s = u >= 1 ? Math.round(S * clamp(seg(t, y - .15, y + .65), 0, 1)) : Math.floor(all % 60), done = t > y + .65, k = eo(clamp((t - a) / .25, 0, 1)) * (1 + .18 * pulse(t, y + .65, .35)); g.save(); g.globalAlpha = Math.min(1, (b - t) / .15); g.translate(1590, 400); g.scale(k, k); g.fillStyle = '#c8d0dc'; g.fillRect(-26, -236, 52, 50); g.fillStyle = 'rgba(255,255,255,.96)'; g.beginPath(); g.arc(0, 0, 200, 0, 7); g.fill(); g.lineWidth = 22; g.strokeStyle = done ? '#2fa84a' : c; g.stroke(); g.strokeStyle = '#e4231b'; g.lineWidth = 10; const h = t * 9; if (!done) { g.beginPath(); g.moveTo(Math.sin(h) * 150, -Math.cos(h) * 150); g.lineTo(Math.sin(h) * 180, -Math.cos(h) * 180); g.stroke(); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#26304a'; g.font = '700 118px Fredoka'; g.fillText(`${m}:${String(s).padStart(2, '0')}`, 0, 4, 340); g.font = '700 34px Fredoka'; g.fillStyle = '#6a7488'; g.fillText('MIN : SEC', 0, 92); g.restore(); }); }
// how much of the Power Ricky contains
function meter(t, a, b) { if (!inn(t, a, b)) return; const u = clamp(seg(t, T.contain, T.his2), 0, 1), v = Math.round(100 * u * u * (3 - 2 * u)), k = Math.min(1, (t - a) / .25, (b - t) / .25); g.save(); g.globalAlpha = k; g.translate(1700, 130); pill35(-110, 0, 220, 700, '#ffd23a'); g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.roundRect(-60, 90, 120, 510, 30); g.fill(); const h = 510 * v / 100; if (h > 4) { const q = g.createLinearGradient(0, 600, 0, 90); ['#2a9aff', '#a85aff', '#ff4f6a', '#ffd23a'].forEach((c, i) => q.addColorStop(i / 3, c)); g.fillStyle = q; g.beginPath(); g.roundRect(-60, 600 - h, 120, h, Math.min(30, h / 2)); g.fill(); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd23a'; g.font = '700 38px Fredoka'; g.fillText('CONTAINED', 0, 46, 200); g.fillStyle = '#fff'; g.font = '700 62px Fredoka'; g.fillText(v + '%', 0, 650); g.restore(); }
// the Power against the very first sword
function versus(t, a, b) { if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .25, (b - t) / .25); [['THE POWER', '#c81f9a', -640, .62, a], ['FIRST SWORD', '#1d8af0', 640, 1.12, T.than]].forEach(([s, c, X, v, x]) => { const u = eo(clamp((t - x) / .7, 0, 1)) * v, H1 = 440; g.save(); g.globalAlpha = al; g.translate(W / 2 + X, 250); pill35(-150, 0, 300, 570, c, 'rgba(255,255,255,.93)', 36, 10); g.fillStyle = 'rgba(20,30,70,.12)'; g.beginPath(); g.roundRect(-55, 30, 110, H1, 26); g.fill(); g.fillStyle = c; if (u > .02) { g.beginPath(); g.roundRect(-55, 30 + H1 - H1 * u, 110, H1 * u, 26); g.fill(); } if (v > 1 && u > 1) { star(0, 30 + H1 - H1 * u, 70 + 8 * Math.sin(t * 12), '#ffd23a'); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.font = '700 42px Fredoka'; g.fillText(s, 0, 522, 270); g.restore(); }); }
// the books of the main characters
function books(t, a, b) { if (!inn(t, a, b)) return; const al = Math.min(1, (b - t) / .25); PCOL.forEach((c, i) => { const x = T.story - .2 + i * .22, k = eo(clamp((t - x) / .3, 0, 1)); if (k <= 0) return; g.save(); g.globalAlpha = al; g.translate(280 + [0, 1, 3, 4, 2][i] * 340, 250); g.rotate(Math.sin(i * 2.1) * .07 + Math.sin(t * 2 + i) * .02); g.scale(k * .78, k * .78); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-128, -168, 268, 344, 14); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(-140, -176, 268, 344, 14); g.fill(); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(-140, -176, 30, 344); star(8, -40, 74, '#fff'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1a2040'; g.font = '700 42px Fredoka'; g.fillText('STORY', 8, 80); g.fillText(String(i + 1), 8, 124); g.restore(); }); }
function warn(t, a, b, c = '255,40,20') { if (!inn(t, a, b)) return; const k = (.35 + .35 * Math.sin(t * 14)) * Math.min(1, (t - a) / .2, (b - t) / .3), v = g.createRadialGradient(W / 2, H / 2, 480, W / 2, H / 2, 1120); v.addColorStop(0, `rgba(${c},0)`); v.addColorStop(1, `rgba(${c},${k})`); g.fillStyle = v; g.fillRect(0, 0, W, H); }
// an old memory: warm colors, a soft edge and a film frame
function memory(t, a, b) { if (!inn(t, a, b)) return; const k = Math.min(1, (t - a) / .2, (b - t) / .2), v = g.createRadialGradient(W / 2, H / 2, 380, W / 2, H / 2, 1080); v.addColorStop(0, `rgba(190,130,50,${.18 * k})`); v.addColorStop(1, `rgba(60,34,10,${.85 * k})`); g.fillStyle = v; g.fillRect(0, 0, W, H); g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(255,240,205,.95)'; g.beginPath(); g.roundRect(70, 60, 600, 116, 24); g.fill(); g.fillStyle = '#6a3f14'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 54px Fredoka'; g.fillText('BACK IN SEASON 1', 370, 122, 550); g.restore(); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } }, rt = (dx, dy, ...a) => { g.save(); g.translate(dx, dy); stamp(...a); g.restore(); };
  memory(t, T.plunge - .1, PP[21]); warn(t, T.act, OUT); warn(t, T.bad, T.gone + .6); warn(t, T.jout, T.jdmg + .3); warn(t, T.antoo, T.antoo + 1.7);
  PLACES.forEach(([x]) => { if (x > 1) flash(x, .45, '235,240,255', 1); }); [2, 3, 5, 6, 7, 8, 9, 11, 13, 14, 15, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35].forEach(i => flash(PP[i], .3, '255,255,255', .45)); flash(T.secret, .3, '255,230,255', .7); flash(T.glow, .4, '255,230,160', .8); flash(T.act, .3, '255,220,140', .7); flash(T.portal, .4, '230,190,255', .9); flash(T.strong, .4, '255,230,140', .8); flash(T.gone, .4, '255,255,255', .7); flash(T.weapon, .45, '255,255,255', .9); flash(T.plunge - .1, .4); flash(T.plunge + 1.02, .2); flash(TK, .35, '200,240,255', .9); PADS.forEach(([n]) => flash(LIT[n], .16, '255,255,255', .35)); flash(T.power, .5, '255,255,255', 1); flash(T.jdmg, .4, '255,220,190', 1); [T.antoo + 1.5, PP[28] - .5, PP[29] - .5].forEach(x => flash(x, .25)); flash(T.stronger, .4, '255,240,180', .8); flash(T.his2, .6, '255,255,255', 1); flash(T.send, .3); flash(KO, .4, '255,255,255', 1); flash(T.than, .35, '200,240,255', .9); flash(T.already, .3, '255,240,180', .7); flash(T.blast, .7, '255,250,220', 1);
  board(t); watch(t); books(t, T.story - .3, PP[15]); meter(t, T.contain - .2, PP[32] - .1); versus(t, T.than - .5, PP[34]); riddle(t, T.riddle - .15, PP[31]);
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
  rt(250, 0, t, T.chill, T.weird - .5, 'THE CHILLEST DAY!', '#1d8ac8', 1080, 165); rt(0, 0, t, T.weird, PP[3] - .05, 'THE WEIRDEST DAY!', '#a02ad0', 1120, 165); for (let i = 0; i < 5; i++) burst(t, T.weird + .2 + i * .45, [340, 1560, 620, 1330, 960][i], [420, 380, 330, 440, 360][i], '?', RC8[i], .6);
  stamp(t, T.beaut, T.cool - .05, 'SO BEAUTIFUL!', '#e0308a', 940, 165); stamp(t, T.cool, T.noone - .05, 'SO COOL!', '#1d6fd6', 700, 165); stamp(t, T.noone, PP[4] - .05, 'NO ONE LIVES HERE!', '#5a6474', 1180, 165);
  rt(230, 0, t, T.future, T.allw - .1, 'FROM THE FUTURE!', '#1d6fd6', 1060, 165); stamp(t, T.allw + .3, PP[5] - .05, 'SO WEIRD!', '#a02ad0', 700, 165); stamp(t, T.blocks, T.mine - .1, 'COOL BLOCKS!', '#0f8ac8', 880, 165); for (let i = 0; i < 6; i++) burst(t, T.mine + .1 + i * .5, [1420, 620, 1250, 480, 1500, 760][i], [380, 420, 520, 330, 460, 350][i], ['CLINK!', 'CRACK!'][i % 2], RC8[i], .45);
  burst(t, T.upa, 1400, 330, 'WHOOSH!', '#c8f0ff', .9); stamp(t, T.noreason, PP[7] - .05, 'FOR NO REASON!', '#e4731b', 980, 165); stamp(t, T.secret, T.full - .1, 'A SECRET ROOM!', '#7a2ad0', 1000, 165); stamp(t, T.full, PP[8] - .05, 'FULL OF POWERS!', '#e0308a', 1040, 165);
  stamp(t, T.boost, PP[9] - .05, 'CORE BOOST!', '#0f9a7a', 820, 165); burst(t, T.pop, 560, 360, 'POP!', '#ffffff', .8); stamp(t, T.glow, T.act - .15, 'IT GLOWS!', '#c98a10', 700, 165); stamp(t, T.act, OUT, 'ACTIVATED!', '#e4231b', 800, 165); stamp(t, T.portal, PP[11] - .05, 'A PORTAL!', '#7a2ad0', 720, 165); stamp(t, T.strong, PP[12] - .05, 'STRONGER!', '#e4731b', 760, 165);
  T.who.forEach((x, i) => stamp(t, x, (T.who[i + 1] ?? PP[13]) - .03, ['THE OWNERS!', 'THE ADMINS!', 'THE MAYORS!', 'THE CEOS!', 'THE CHAMPION!'][i], ['#6b3fa0', '#2fa84a', '#c98a10', '#c8503a', '#1d6fd6'][i], [820, 800, 800, 680, 960][i], 165)); stamp(t, T.gone, PP[14] - .05, 'ALL GONE!', '#5a6474', 700, 165); burst(t, T.knew, 1420, 330, 'AHA!', '#ffd23a', 1); stamp(t, T.weapon, T.only - .1, 'THE GREATEST WEAPON!', '#c81f9a', 1400, 165); stamp(t, T.only, PP[16] - .05, 'ONLY THE STRONGEST!', '#1d6fd6', 1240, 165);
  { const C = ['JOHN!', 'ANISSA!', 'THE MASTER!', 'THE PANDA MASTER!'], K = ['#e4731b', '#c81f7a', '#8a1420', '#2f8a3a'], w = [500, 640, 820, 1140]; T.names.forEach((x, i) => stamp(t, x, T.names[i + 1] - .02 || PP[17] - .05, C[i], K[i], w[i], 165)); }
  rt(250, 0, t, T.find, PP[18] - .05, 'FIND YOUR SEASON!', '#1d6fd6', 1100, 165); burst(t, T.isit, 1420, 330, 'HMMM...', '#ffffff', .9); stamp(t, T.no, T.ofp - .1, 'NOPE!', '#e4231b', 520, 165); stamp(t, T.ofp, PP[19] - .05, 'NO "OF PEACE"!', '#e0308a', 960, 165); T.l3.forEach((x, i) => burst(t, x, [1400, 560, 1320][i], [330, 400, 360][i], 'LOOK!', RC8[i * 2], .6)); stamp(t, T.found, T.zombie - .05, 'FOUND IT!', '#2fa84a', 700, 165); rt(-330, 0, t, T.s1, PP[20] - .05, 'SEASON ONE!', '#2f8a3a', 820, 165);
  stamp(t, T.sword, T.plunge - .15, 'THE SWORD!', '#0f8ac8', 780, 165); burst(t, T.plunge + 1.02, 1360, 420, 'CHUNK!', '#ffe0a0', .7); stamp(t, TK, T.used + .4, 'PULL!', '#0f8ac8', 500, 165); stamp(t, CHR + .5, PP[22] - .05, 'IT GLOWS!', '#c81f9a', 700, 165); rt(0, 0, t, T.bright, PP[23] - .05, 'BRIGHTER!', '#c98a10', 740, 165); bigWord(t, T.power, 1.8, 'THE POWER!', '#ffd23a');
  rt(250, 0, t, T.handle, PP[25] - .05, 'HANDLE IT!', '#e4231b', 760, 165);
  stamp(t, T.jout, T.jdmg - .05, 'OUT OF CONTROL!', '#e4231b', 1060, 165); burst(t, T.jdmg, 760, 400, 'BOOM!', '#ff8a5a', 1); rt(200, 0, t, T.jdmg + .4, PP[26] - .05, 'OUCH!', '#e4731b', 520, 165); rt(250, 0, t, T.anl, T.antoo - .1, 'LONGER!', '#c81f7a', 620, 165); rt(250, 0, t, T.antoo, PP[27] - .05, 'TOO MUCH POWER!', '#e4231b', 1080, 165);
  rt(250, 0, t, T.turn, T.hold - .1, "RICKY'S TURN!", '#1d6fd6', 900, 165); [T.hold + .1, T.hold + 1.1].forEach((x, i) => burst(t, x, [1400, 1440][i], [330, 420][i], 'HOLD IT!', ['#ffd23a', '#ff9a2a'][i], .8)); rt(100, 0, t, T.stronger, T.more - .1, 'STRONGER!', '#e4731b', 760, 165); rt(100, 0, t, T.more, T.his2 - .1, 'MORE AND MORE!', '#c81f9a', 1000, 165); stamp(t, T.his2, PP[32] - .05, "IT'S HIS!", '#1d6fd6', 660, 165);
  burst(t, T.fight, 1420, 330, 'GET HIM!', '#ff9a8a', .9); burst(t, T.send, 1300, 420, 'SWOOSH!', '#ffd23a', .6); bigWord(t, KO, .9, 'BONK!', '#ffd23a'); rt(0, 0, t, KO + 1, PP[33] - .05, 'INTO THE WALL!', '#e4231b', 960, 165);
  stamp(t, T.first, T.notice - .1, 'HIS FIRST SWORD!', '#0f8ac8', 1080, 165); stamp(t, T.than, PP[34] - .05, 'EVEN STRONGER!', '#1d6fd6', 1000, 165); stamp(t, T.already, T.strongest + .25, 'ALREADY!', '#e4731b', 680, 165); stamp(t, T.strongest + .3, PP[35] - .05, 'THE STRONGEST!', '#c98a10', 980, 165); stamp(t, T.new, T.anc - .1, 'A NEW MOVE!', '#7a2ad0', 820, 165); bigWord(t, T.blast + .05, 2.2, 'ANCIENT POWER!', '#ffd23a');
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 36!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); }, ST = (...x) => x.forEach(y => A('stamp', y));
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('shimmer', .5, { v: .5 }); A('cheer', 1.6, { d: 4, v: .5 }); A('horn', T.title[0], { v: .6 }); A('moo', 5.6, { v: .5 });
  A('bubble', PP[2] + .2, { d: 2.4, v: .3 }); ST(T.chill, T.weird); A('boing', T.weird, { v: .7 }); A('sting', T.weird + .1, { v: .5 }); for (let i = 0; i < 5; i++) A('pop', T.weird + .2 + i * .45, { v: .4 }); W0(PP[3], T.beaut, .5, .24); A('shimmer', T.beaut, { v: .7 }); ST(T.beaut, T.cool); A('cheer', T.cool, { d: 1.2, v: .5 }); A('stamp', T.noone, { v: .7 }); A('wind', T.noone, { d: 3, v: .5 }); A('creak', T.noone + .7, { d: .9, v: .5 }); A('crickets', T.noone + .9, { d: 1.8, v: .6 });
  W0(PP[4], T.future, .5, .2); A('ship', PP[4] + .4, { d: 2, v: .3 }); ST(T.future, T.allw + .3); A('boing', T.allw, { v: .5 }); for (let x = T.allw; x < PP[5]; x += .4) A('tick', x, { v: .5 }); A('shimmer', T.blocks, { v: .7 }); A('stamp', T.blocks); for (let i = 0; i < 14; i++) A(i % 3 ? 'clang' : 'crack', T.mine + .1 + i * .23, { v: .35, d: .3 });
  A('ship', T.upa, { d: 3, v: .5 }); A('whoosh', T.upa); A('stamp', T.noreason); A('moo', T.upa + .7, { v: .8 }); A('moo', T.noreason + 1.1, { v: .6 }); A('magic', T.upa, { v: .5 }); A('rumble', T.secret - .2, { d: 1.6, v: .7 }); A('creak', T.secret, { d: 1, v: .6 }); ST(T.secret, T.full); A('boom', T.secret + 1, { v: .5 }); A('shimmer', T.full, { v: .8 }); A('cheer', T.full + .3, { d: 2.2, v: .6 });
  W0(PP[8], PP[8] + .8, .5, .1); for (let i = 0; i < 12; i++) A(i % 2 ? 'ding' : 'zip', T.grab + .2 + i * .09, { v: .3, d: .3 }); A('clunk', T.cont, { v: .7 }); A('stamp', T.boost); A('bubble', T.boost, { d: T.pop - T.boost - .2, v: .5 }); A('power', T.boost, { d: T.pop - T.boost, v: .5 }); A('pop', T.pop); A('boing', T.pop + .05); A('whoosh', T.pop); A('splash', T.pop, { v: .4 }); A('magic', T.glow); ST(T.glow, T.act); A('beam', T.act, { d: OUT - T.act + 1.4, v: .6 }); A('alarm', T.act + .3, { d: 1.6, v: .2 }); A('rumble', T.act, { d: 2.6, v: .5 });
  A('boom', T.portal); A('stamp', T.portal); A('suck', T.portal + .1, { v: .6 }); A('ship', T.portal + .2, { d: 3, v: .4 }); A('zip', T.back - .6, { d: .7, v: .6 }); A('thwack', T.back + .1, { v: .5 }); A('power', T.strong - .3, { d: 1.2, v: .7 }); A('boom', T.strong, { v: .7 }); A('stamp', T.strong); A('cheer', T.strong + .3, { d: 2.4, v: .7 }); A('horn', T.strong, { v: .6 });
  A('buzz', T.learned, { v: .3 }); T.who.forEach(x => { A('zap', x - .1, { v: .4 }); A('ding', x, { v: .5 }); A('stamp', x, { v: .5 }); }); A('alarm', T.bad, { d: T.gone - T.bad, v: .35 }); A('rumble', T.bad, { d: 3, v: .5 }); [0, 1, 2, 3, 4].forEach(i => { A('buzz', T.bad + i * .4, { v: .3 }); A('snap', T.gone + i * .08, { v: .5 }); }); A('stamp', T.gone); A('sad', T.gone + .3, { v: .5 }); A('wind', T.gone + .5, { d: 2.4, v: .4 });
  A('ding', T.knew); A('shimmer', T.champs, { v: .6 }); [0, 1, 2, 3, 4].forEach(i => { A('zap', T.champs + .3 + i * .3, { v: .35 }); A('pop', T.story - .2 + i * .22, { v: .5 }); A('beam', T.comb + i * .16, { d: .7, v: .3 }); }); A('power', T.comb, { d: T.weapon - T.comb, v: .6 }); A('boom', T.weapon, { v: .8 }); A('magic', T.weapon); ST(T.weapon, T.only); A('horn', T.weapon, { v: .6 }); A('shing', T.only, { v: .6 });
  A('ship', PP[16], { d: 6, v: .3 }); T.names.forEach((x, i) => { A('whoosh', x - .5, { v: .6 }); A('thud', x + .12, { v: .7 }); A('stamp', x); A(['thwack', 'shing', 'horn', 'boom'][i], x + .1, { v: .5 }); }); A('cheer', T.names[3] + .5, { d: 2.6, v: .7 });
  A('stamp', T.find); for (let i = 0; i < 5; i++) A('creak', PP[17] + .5 + i * .8, { d: .5, v: .2 }); A('creak', T.peace, { d: .7, v: .6 }); A('shimmer', T.peace + .3, { v: .7 }); A('boing', T.isit, { v: .4 }); A('buzz', T.no); A('stamp', T.no); A('stamp', T.ofp); A('thud', T.ofp + .7, { v: .9 }); W0(PP[19] + .1, T.found + .1, .6, .13); T.l3.forEach(x => A('whoosh', x, { v: .5 })); ST(T.found, T.s1); A('ding', T.found); A('creak', T.zombie - .2, { d: .7, v: .6 }); A('groan', T.zombie + .4, { v: .6 }); A('cheer', T.s1 + .2, { d: 2.2, v: .7 });
  A('shimmer', T.sword, { v: .7 }); A('stamp', T.sword); A('magic', T.plunge - .1, { v: .5 }); A('whoosh', T.plunge + .8); A('thud', T.plunge + 1.02); A('shing', T.plunge + 1.02, { v: .7 }); A('rumble', T.plunge + 1.0, { d: 1, v: .5 }); A('groan', PP[20] + .3, { v: .3 }); A('strain', PP[21] + .3, { d: TK - PP[21] - .3, v: .5 }); A('shing', TK); A('boom', TK, { v: .5 }); A('stamp', TK); A('power', TK, { d: 2.2, v: .5 });
  A('beam', LIT.ricky, { d: 1.4, v: .6 }); A('magic', LIT.ricky); A('stamp', CHR + .5); A('cheer', CHR + 1, { d: 2, v: .5 }); CHAMPS.forEach((n, i) => { W0(LIT[n] - .7, LIT[n] - .1, .4, .12); A('ding', LIT[n], { v: .7 }); A('beam', LIT[n], { d: .9, v: .45 }); A('thump', LIT[n]); }); A('power', T.step, { d: PP[23] - T.step, v: .5 }); A('stamp', T.bright); A('boom', T.power); A('horn', T.power); A('shimmer', T.power + .2); A('cheer', T.power + .3, { d: 2.4, v: .8 });
  A('tick', T.claim, { v: .6 }); A('stamp', T.handle); HOLD.forEach(([n, a, b], i) => { W0(a - 1.05, a - .25, .5, .13); A('shing', a, { v: .8 }); A('thump', a); A('power', a + .1, { d: Math.min(5, b - a - .2), v: .35 }); if (i < 4) { A('boom', b, { v: .8 }); A('fall', b, { v: .4 }); A('thud', b + .85, { v: .8 }); A('dizzy', b + 1, { v: .5 }); } });
  A('alarm', T.jout, { d: 1.7, v: .3 }); for (let i = 0; i < 6; i++) A('zap', T.jout + i * .28, { v: .4 }); A('stamp', T.jout); A('crash', T.jdmg); A('stamp', T.jdmg + .4); ST(T.anl, T.antoo); A('strain', T.antoo, { d: 1.4, v: .6 }); A('rumble', T.antoo, { d: 1.6, v: .6 }); for (let i = 0; i < 12; i++) { A('tick', T.mas + .8 + i * .2, { v: .7 }); A('tick', T.pan + .9 + i * .2, { v: .7 }); } [T.masS + .65, T.panS + .65].forEach(x => { A('ding', x); A('cheer', x + .1, { d: 1.6, v: .6 }); }); A('strain', PP[28] - 1.6, { d: 1.1, v: .4 }); A('strain', PP[29] - 1.6, { d: 1.1, v: .4 });
  A('stamp', T.turn); A('horn', T.turn, { v: .4 }); A('rumble', T.hold, { d: PP[30] - T.hold, v: .5 }); A('strain', T.hold + 1, { d: 1.4, v: .4 }); A('magic', T.riddle, { v: .6 }); A('shimmer', T.quote, { v: .5 }); A('stamp', T.stronger); A('power', T.stronger, { d: T.his2 - T.stronger, v: .7 }); A('suck', T.contain, { v: .5 }); A('rumble', T.contain, { d: T.his2 - T.contain, v: .4 }); for (let i = 0; i < 16; i++) A('tick', lerp(T.contain, T.his2, Math.sqrt(i / 16)), { v: .5 }); A('stamp', T.more); A('boom', T.his2); A('stamp', T.his2); A('horn', T.his2, { v: .8 }); A('cheer', T.his2 + .2, { d: 2.6, v: .8 });
  [0, .1, .2, .3].forEach(d => A('jet', T.fight - .35 + d, { d: 1, v: .25 })); A('beast', T.fight, { v: .3 }); A('whoosh', T.send); A('thwack', T.send); A('boom', T.send, { v: .7 }); A('fall', T.send + .2, { v: .5 }); [0, 1, 2, 3].forEach(i => { A('bonk', KO + i * .07); A('crack', KO + i * .07, { d: .3, v: .6 }); A('thud', KO + 2.5 + i * .14, { v: .7 }); }); A('crash', KO); A('stamp', KO + 1); A('dizzy', KO + 2.9, { v: .5 }); A('cheer', KO + .6, { d: 1.8, v: .6 });
  A('shing', T.first); A('stamp', T.first); A('shimmer', T.notice, { v: .6 }); A('power', T.notice, { d: T.than - T.notice + .3, v: .5 }); A('boom', T.than, { v: .7 }); A('stamp', T.than); A('ding', T.than + .7); ST(T.already, T.strongest + .3); A('horn', T.already); A('cheer', T.already + .2, { d: 4, v: .8 }); [.4, 1.2, 2, 2.9].forEach(x => A('firework', T.already + x, { v: .5 }));
  A('magic', PP[35] + .3); A('rumble', PP[35] + .3, { d: T.blast - PP[35] - .3, v: .5 }); A('stamp', T.new); A('power', T.new, { d: T.blast - T.new, v: .7 }); A('jet', T.anc - .1, { d: .9, v: .5 }); A('whoosh', T.blast - .2); A('boom', T.blast); A('crash', T.blast); A('shing', T.blast); A('thud', T.blast); A('rumble', T.blast, { d: 2.4, v: .8 }); A('shimmer', T.blast + .5); A('cheer', T.blast + 1.2, { d: 2.4, v: .7 }); A('cheer', PP[36] + .3, { d: 3, v: .4 }); A('moo', T.see + 1.8, { v: .5 }); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
