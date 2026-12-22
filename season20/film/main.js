// Dark Fusion — season 20 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST } from './figs.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeIsland, makeVortex } from './figs7.js';
import { makeMoo, makeSnake } from './figs9.js';
import { makeBigBeam, makeConfettiAt } from './figs11.js';
import { makeBot, makeTree } from './figs12.js';
import { makeNightSky } from './figs13.js';
import { makeMayor, makeSash, makeTopHat, makeBatman, makeBalcony, makeFlag } from './figs14m.js';
import { VILLAGER, DRAGON, WATER, FUSION, addNose, addHorns, makeGiantHammer, makeTower } from './figs16c.js';
import { makePal, KITTY } from './figs18.js';
import { makePlush, CHILL, WOLFY, makeMoon } from './figs19.js';
import { makeHulk2, makeDarkGiant, makeHandHammer, makeRift, makeClash, makeMiniServer, makeDebris, makeNebula } from './figs20.js';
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
const nsky = makeNightSky(318); nsky.position.copy(N(0, 0)); scene.add(nsky); const neb = makeNebula(255); neb.position.copy(N(0, 0)); scene.add(neb);
const isl = makeIsland(104, 76, '#4f8a3a', '#3a3e43', COL.yellow); isl.position.copy(N(0, -6)); scene.add(sh(isl));
const balc = makeBalcony(); balc.root.position.copy(N(2, -30)); scene.add(balc.root);
const flags = [[-20, -38, '#f2cd37'], [22, -38, '#1d6fd6'], [44, -30, '#2fbf4a'], [48, 20, '#e4231b']].map(([x, z, c]) => { const f = makeFlag(c); f.position.copy(N(x, z)); scene.add(f); return f; });
[[-48, -34, 9], [-46, 26, 7], [36, -36, 10], [46, -18, 8], [-14, -36, 8], [47, 6, 7]].forEach(([x, z, h], i) => { const t = makeTree(h, i % 2 ? '#2f9e44' : '#2fbf4a'); t.position.copy(N(x, z)); t.scale.setScalar(1.3); scene.add(t); });
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);
const TX = -32, TZ = -22, tower = makeTower(); tower.root.position.copy(N(TX, TZ)); scene.add(tower.root); const DK = tower.top;
const moon = makeMoon(12); moon.position.copy(N(105, -170, 92)); scene.add(moon);
const MINI = [[-104, -84, 6, '#c91a09', '#e4731b', '#8a0f15'], [-64, -118, 34, '#3ac4e8', '#e8ecef', '#1d6fd6'], [-14, -132, 14, '#6b3fa0', '#a83fd0', '#ff7a1a'], [58, -122, 30, '#2fbf4a', '#d8b48a', '#7a5230'], [100, -86, 8, '#e0c070', '#f4f4f1', '#2f9e44'], [-112, -30, 30, '#1d6fd6', '#9ad8ff', '#0a3f8a']]
  .map(([x, z, y, a, b, c], i) => { const g = makeMiniServer(a, b, c); g.userData = { x, z, y, i }; g.rotation.y = i * .5 - 1; scene.add(g); return g; });
const rift = makeRift(); rift.position.copy(Nc(6, 74, -200)); rift.rotation.z = -.14; rift.scale.setScalar(1.3); scene.add(rift);

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig') => ACT[name] = { f: add(f), k: kn++, type };
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); const h = makeTopHat(); h.position.y = 2; f.head.add(h); f.body.add(makeSash()); reg('ricky', f); }
reg('mayor', makeMayor());
{ const f = makeBot(); const h = makeTopHat(); h.position.y = 2; f.head.add(h); f.body.add(makeSash()); reg('bot0', f); }
const MY = ['ricky', 'mayor', 'bot0'], ham = {}; MY.forEach(n => { const h = makeHandHammer(.3); ACT[n].f.arms[1].hand.add(h); ham[n] = h; });
reg('steve', makeFig(CAST.steve)); reg('snaky', makeSnake(), 'snake'); reg('toast', makeDragon(), 'plush'); reg('moo', makeMoo(.24), 'moo'); reg('kitty', makePal(KITTY), 'pet');
reg('chill', makePlush(CHILL), 'plush'); reg('wolfy', makePlush(WOLFY), 'plush');
{ const f = makeFig(DRAGON); addHorns(f); reg('dragon', f); } reg('fusion', makeFig(FUSION)); reg('water', makeFig(WATER)); { const f = makeFig(VILLAGER); addNose(f); reg('villager', f); } reg('botA', makeBot());
reg('iron', makeIron()); reg('batman', makeBatman());
const hulks = [makeHulk2('iron'), makeHulk2('bat')]; hulks.forEach(h => scene.add(h.root));
const giant = makeDarkGiant(); scene.add(giant.root);
const gHam = makeGiantHammer(), gPiv = new THREE.Group(); gHam.rotation.y = PI / 2; gPiv.add(gHam); scene.add(gPiv);
// effects
const HEROB = [['ricky', '#ffd23a', .55], ['mayor', '#c06aff', .5], ['bot0', '#3ae0ff', .5], ['fusion', '#ff5ad8', .4], ['dragon', '#ff8a2a', .45], ['water', '#4aa8ff', .4], ['toast', '#ff7a1a', .7], ['wolfy', '#b35cff', .35], ['botA', '#3ae0ff', .35]]
  .map(([n, c, r]) => { const b = makeBigBeam(c, r); scene.add(b); return { n, b }; });
const HULKB = [0, 1, 2, 3, 4, 5].map(i => { const b = makeBigBeam(i % 3 ? '#ff4a4a' : '#ff9a5a', i % 3 ? .55 : .85); scene.add(b); return b; });
const clash = makeClash(); scene.add(clash);
const debris = makeDebris(scene, 70);
const ring = [0, 1].map(i => { const w = new THREE.Mesh(new THREE.TorusGeometry(1, .06, 12, 64), new THREE.MeshBasicMaterial({ color: i ? '#ffd23a' : '#b35cff', transparent: true })); w.rotation.x = PI / 2; scene.add(w); return w; });
const vort = makeVortex(17); vort.material = vort.material.clone(); vort.material.color.set('#b35cff'); vort.position.copy(N(22, 0, .6)); scene.add(vort);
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
const OFF = { vis: false }, EAST = PI / 2 - .35, HRY = -PI / 2 + .6;
const DEF = { ricky: [-9, 9], mayor: [-15.5, 11], bot0: [-13, 4], snaky: [-1, 6], steve: [-21, 7], toast: [-16, -11], chill: [-22, -2], wolfy: [-7.5, 0], kitty: [-4, 13], moo: [-28, 14], dragon: [-9.5, 16], fusion: [-16, -3], water: [-27, 3.5], villager: [-22, 14.5], botA: [-16, 18] };
const JOIN = { ricky: [-6, 10], mayor: [-13, 10], bot0: [-9.5, 5.5] };
const HOLD = { kitty: [-19, 16], dragon: [-21, 10], botA: [-26, 13], villager: [-31, 7], moo: [-33, 15], fusion: [-20, -4], steve: [-24, 5], snaky: [-1, 3], wolfy: [-14, -1] };
const IDLE = { steve: [-14, -5], kitty: [-3, -2], moo: [-19, 2], snaky: [0, 6] };
const GP = [22, 1], GS = 1.55, HAMS = 1.25, HL0 = 16 * HAMS;
const ARR = ['toast', 'dragon', 'botA', 'fusion', 'water', 'villager', 'chill', 'wolfy'];

function hulkP(i, t) {
  const B = i ? [30, 5] : [15.5, -6], ld = i ? T.landB : T.landA, s = i ? 1 : -1, p = { x: B[0], z: B[1], y: 0, ry: HRY, armL: -.15, armR: -.15, bob: Math.sin(t * 2 + i) * .12, lean: 0, roll: 0, dark: 0, scale: 1 };
  if (t < ld - .8 || t >= T.fuse) return { ...p, y: -500, vis: false };
  if (t < ld) { const u = seg(t, ld - .8, ld); p.y = 60 * (1 - u * u); p.armL = p.armR = -2.2; return p; }
  p.bob -= pulse(t, ld, .5) * .8;
  if (inn(t, 26.4, 40)) { p.armL = -1.0 - Math.sin(t * 7 + i) * .3; p.armR = -1.0 + Math.sin(t * 7 + i) * .3; }
  p.roll += pulse(t, T.bite[i], .6) * .16; p.lean -= pulse(t, T.bite[i], .7) * .2;
  if (inn(t, ...T.fast)) { p.armL = p.armR = -.5; T.swings.forEach((w, k) => { if (k % 2 === i || k === 2) { const a = up(t, w - .5, w - .12) * (1 - up(t, w - .1, w + .08)), b = pulse(t, w - .05, .5); p.armR = -.5 - a * 2.1 - b * .7; p.lean += b * .3; p.bob -= b * .5; } }); p.ry = HRY + Math.sin((t - T.fast[0]) * 3.2 + i) * .5; }
  { const m = seg(t, ...T.march), c = clamp(m, 0, 1); if (t >= T.march[0] && t < 57.6) { p.x -= c * 11; if (m > 0 && m < 1) { p.walk = t * 6.5 + i; p.bob = -Math.abs(Math.sin(t * 6.5 + i)) * .5; } p.armL = p.armR = lerp(-1.4, -.3, c); const a = up(t, T.slam - .7, T.slam - .2) * (1 - up(t, T.slam - .12, T.slam)); if (a > 0) p.armL = p.armR = -2.7 * a - .3 * (1 - a); if (t > T.slam) { p.armL = p.armR = -.9; p.lean = .2 * (1 - up(t, T.slam + .5, T.slam + 1.2)); p.bob = -.8 * (1 - up(t, T.slam + .4, T.slam + 1)); } } }
  if (inn(t, 57.6, T.burst)) { const u = up(t, T.back - .7, T.back - .1); p.armL = p.armR = lerp(-.6, -1.45, u); p.lean = -.05 + .1 * u; if (t > T.fire && t < T.back) { p.x += .8; p.roll = Math.sin(t * 28) * .03; } if (t > T.back) p.bob += Math.sin(t * 30 + i) * .08; }
  if (inn(t, T.burst, T.burst + 1)) { p.lean = -.28 * pulse(t, T.burst, 1); p.x += pulse(t, T.burst, 1) * 2; }
  if (t >= T.dark - .4) { const u = up(t, T.dark, T.dark + 1.2); p.dark = u; p.armL = p.armR = lerp(-.15, -2.6, u); p.y = u * 2.5; p.roll = Math.sin(t * 38 + i) * .025 * u; }
  if (t >= T.spin) { const u = clamp(seg(t, T.spin, T.fuse), 0, 1), e = u * u, an = Math.atan2(B[1] - GP[1], B[0] - GP[0]) + e * PI * 5, R = Math.hypot(B[0] - GP[0], B[1] - GP[1]) * (1 - e * .92); p.x = GP[0] + Math.cos(an) * R; p.z = GP[1] + Math.sin(an) * R; p.y = 2.5 + e * 5; p.ry = HRY + e * PI * 5 * s; p.scale = 1 - e * .35; }
  return p;
}
function giantP(t) {
  const p = { x: GP[0], z: GP[1], y: 0, ry: HRY + .06, armL: -.2, armR: -.2, t, bob: Math.sin(t * 1.6) * .15, lean: 0, roll: 0, scale: GS };
  if (t < T.fuse || t > T.hit + 2.8) return { ...p, y: -500, vis: false };
  { const u = clamp(seg(t, T.fuse, T.fuse + .8), 0, 1); p.scale = GS * (.25 + .75 * ss(u) + Math.sin(u * PI) * .15); p.y = 7 * (1 - ss(u)); }
  { const u = up(t, 74.2, 74.9) * (1 - up(t, 77.2, 77.9)); p.armL = -.2 - u * 1.2 - Math.sin(t * 8) * .25 * u; p.armR = -.2 - u * 1.2 + Math.sin(t * 8) * .25 * u; p.lean = -.12 * u; }
  { const u = up(t, T.crack[0] - .8, T.crack[0]) * (1 - up(t, 88.4, 89.4)); if (u > 0) { p.armL = p.armR = lerp(p.armL, -2.75, u); p.roll = Math.sin(t * 24) * .015 * u; } }
  if (inn(t, 89.6, 95)) p.armL = p.armR = -.8 - Math.sin(t * 3) * .1;
  if (t >= T.wrap[1] - .4) { const u = up(t, T.wrap[1] - .4, T.wrap[1]); p.roll = Math.sin(t * 9) * .06 * u; p.armL = -1.2 - Math.sin(t * 9) * .4; p.armR = -1.2 + Math.sin(t * 9) * .4; p.lean = Math.sin(t * 7) * .05; }
  if (inn(t, T.leap, T.hit)) { const u = up(t, 101.5, 102.5); p.armL = p.armR = lerp(-1.2, -2.4, u); p.lean = -.12 * u; }
  if (t >= T.hit) { const u = seg(t, T.hit, T.hit + .35); p.bob = -Math.min(1, u) * 2.6; p.armL = p.armR = -.2; p.breakU = clamp(seg(t, T.hit + .35, T.hit + 2.8), 0, 1); }
  return p;
}
// the giant hammer: pivot (the mayors' hands), angle of the head seen from the pivot
function hammerP(t) {
  if (t < T.giant - .3 || t > 106.5) return null;
  const P0 = V(-9.5, 9.2, 8.5), P1 = V(1.5, 26.5, 3); let phi = PI / 2, pv = P0.clone(), s = ss(clamp(seg(t, T.giant - .3, T.giant + .25), 0, 1)) + pulse(t, T.giant - .1, .5) * .15;
  if (t >= T.leap) { const u = up(t, T.leap, T.leap + 1.7); pv = arc(P0, P1, u, 6); pv.y += Math.sin(t * 5) * .2 * u; phi = lerp(PI / 2, 2.5, up(t, T.leap + .4, T.leap + 2)); }
  if (t >= T.hit - .38) phi = lerp(2.5, -.06, Math.pow(clamp(seg(t, T.hit - .38, T.hit), 0, 1), 1.6));
  if (t > T.hit) { phi = -.06 - up(t, T.hit, T.hit + .3) * .16; pv.y -= up(t, T.hit, T.hit + .3) * 1.5; s *= 1 - up(t, 106, 106.5); }
  return { pv, phi, s };
}
function flyerPose(n, p, t, k) {
  const s = n === 'iron' ? 0 : 1, G = [23 + s * 8, 11 - s * 4]; if (t < T.drop || t > T.cheer) return OFF; p.ry = HRY + .5;
  if (t < T.gone) { const u = clamp(seg(t, T.drop, T.drop + 1.6), 0, 1), v = arc(V(22, 16, 2), V(G[0], 0, G[1]), u, 14); Object.assign(p, { x: v.x, y: v.y, z: v.z }); if (u < 1) { p.lean = u * PI * 4; p.armL = p.armR = [-2.7, .7]; } else { p.armL = p.armR = [-.5, .5]; p.legs = [-1.45, -1.45]; p.y = -2.1; p.tilt = Math.sin(t * 6 + k) * .2; if (t > T.ban) { p.armL = p.armR = [-2.4, .6]; p.scale = 1 - pulse(t, T.ban, .4) * .25; } } return p; }
  const u = clamp(seg(t, T.gone + s * .15, T.gone + 1.7 + s * .15), 0, 1), e = u * u; return Object.assign(p, { x: lerp(G[0], 34 + s * 14, e), z: lerp(G[1], -60, e), y: e * 74 - 2.1 * (1 - u), roll: e * PI * 6, lean: e * PI * 3, armL: [-2.7, .7], armR: [-2.7, .7] });
}
function actorPose(n, t) {
  const k = ACT[n].k, ty = ACT[n].type, my = MY.indexOf(n), p = { x: 0, z: 0, y: 0, ry: EAST, armL: [-.2, .15], armR: [-.2, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0 };
  if (n === 'iron' || n === 'batman') return flyerPose(n, p, t, k);
  const human = ty === 'fig' || ty === 'plush';
  // ---- the three mayors on top of their tower
  if (my >= 0 && t < T.come - .2) {
    const D = [[-4.8, 1.2, .5], [0, -4.8, 0], [4.8, 1.2, -.5]][my]; Object.assign(p, { x: TX + D[0], z: TZ + D[1], y: DK, ry: D[2] });
    if (inn(t, 8.4, 14.6)) { p.look = Math.sin(t * .9 + my * 2) * .6; if (my === 0) p.armL = [-1.9, .3]; }
    if (inn(t, 14.6, T.alarm)) { const a = [15.0, 16.3, 18.0][my]; p.ry *= .5; if (t > a && t < a + 1.7) { p.armL = [-2.7 + Math.sin(t * 10) * .25, .4]; p.y += Math.abs(Math.sin(t * 7)) * .5; } }
    if (inn(t, T.alarm, 28)) { p.ry = lerp(D[2], 1.1, up(t, T.alarm + .3, T.alarm + .8)); p.y += pulse(t, T.alarm, .5) * 1.6; p.armL = [-2.2, .6]; }
    if (t >= 28) { p.nod = .3; p.armL = [-1.1 + Math.sin(t * 5 + my * 2) * .2, .15]; if (t > 30.8) { p.nod = 0; p.armR = [-2.85 + Math.sin(t * 6 + my) * .08, .15]; p.armL = [-.4, .5]; } } return p;
  }
  if (my < 0 && t < T.come - .2) {
    const A = IDLE[n]; if (!A) return OFF; Object.assign(p, { x: A[0], z: A[1], ry: t < 23.4 ? .25 : EAST }); if (inn(t, 1, 3.8) && human) p.armR = [-2.6 + Math.sin(t * 8) * .3, .3]; if (t > T.landA) { p.x -= up(t, T.landA, T.landA + .8) * 5; p.y = pulse(t, T.landA, .4) * 1.5 + pulse(t, T.landB, .4) * 1.5; if (human) p.armL = p.armR = [-2.3 + Math.sin(t * 13) * .1, .7]; } return p;
  }
  let D = (inn(t, 84.6, T.cheer) && HOLD[n]) || DEF[n]; p.x = D[0]; p.z = D[1]; if (n === 'toast') p.y = 11 + Math.sin(t * 4) * .5;
  // ---- everybody arrives
  const ai = ARR.indexOf(n);
  if (t < 40.2) { if (ai >= 0) { const s = T.come + .1 + ai * .5, u = clamp(seg(t, s, s + 1.15), 0, 1); if (u <= 0) return OFF; const v = arc(V(D[0] - 30 + ai * 4, 34, D[1] - 62), V(D[0], p.y, D[1]), u, 10); Object.assign(p, { x: v.x, y: v.y, z: v.z }); if (u < 1) { p.armL = p.armR = [-2.4, .6]; p.lean = (1 - u) * .5; return p; } } if (t > T.come + 1) glad(p, n, t, k); return p; }
  // ---- Snaky fights
  if (n === 'snaky') {
    if (t < 45.2) { T.bite.forEach((b, i) => { const u = seg(t, b - .75, b + .85); if (u > 0 && u < 1) { const w = Math.sin(u * PI), X = i ? 25 : 10.5, Z = i ? 6 : -3; p.x = lerp(D[0], X, w); p.z = lerp(D[1], Z, w); p.y = w * 9; p.lunge = pulse(t, b - .15, .4) * 1.6; p.rise = .3; p.phase = t * 14; p.ry = EAST + (i ? 0 : .3); } }); if (t < 41.5) { p.rise = 1; p.tongue = Math.floor(t * 4) % 2 === 0; } return p; }
    if (t < 50.6) { const c = (t - 45.2) * 2.6 - PI * .5, f = a => [22 + 17 * Math.sin(a), 1 + 13 * Math.sin(2 * a + .4)], A = f(c), B = f(c + .03); return Object.assign(p, { x: A[0], z: A[1], ry: faceTo(A[0], A[1], B[0], B[1]), phase: t * 16, rise: .25, wiggle: 1.3 }); }
  }
  // ---- the hammer strike
  if (my >= 0 && t >= 89.6 && t < T.cheer) {
    const J = JOIN[n]; p.x = J[0]; p.z = J[1]; const H = hammerP(t);
    if (t < T.leap) { const u = up(t, T.raise, T.raise + .6); p.armR = [lerp(-.9, -2.95, u), .1]; if (t > T.giant) p.armL = [-2.9, .1]; p.nod = -.25 * u; if (t > T.giant) p.y = Math.abs(Math.sin(t * 5)) * .15; return p; }
    if (t < T.hit + .5) { const o = [[3.2, 1.6], [-3.2, 1.6], [0, -2.6]][my], u = up(t, T.leap, T.leap + .5); p.x = lerp(J[0], H.pv.x + o[0], u); p.z = lerp(J[1], H.pv.z + o[1], u); p.y = lerp(0, H.pv.y - 9.2, up(t, T.leap, T.leap + .3)); const h = up(t, T.hit - .38, T.hit); p.armL = p.armR = [lerp(-2.95, -1.3, h), .1]; p.lean = lerp(-.2, .35, h); p.legs = [.5, -.4]; return p; }
    if (t < T.hit + 1.5) { const u = clamp(seg(t, T.hit + .5, T.hit + 1.4), 0, 1), v = arc(V(1.5, 16, 4), V(J[0] + 4, 0, J[1]), u, 3); p.x = v.x + [2, -2, 0][my] * (1 - u); p.y = v.y; p.z = v.z; p.armL = p.armR = [-2.2, .5]; return p; }
    p.x = J[0] + 4; if (t < 112) glad(p, n, t, k); else { const a = up(t, T.ban - .7, T.ban - .3) * (1 - up(t, T.ban - .12, T.ban)); p.armR = [-1.3 - a * 1.6, .1]; p.swing = up(t, T.ban - .12, T.ban) * (1 - up(t, T.ban + .4, T.ban + .8)) * 1.3; } return p;
  }
  if (n === 'snaky' && t >= T.wrap[0]) { if (t < T.hit + .2) { const u = clamp(seg(t, T.wrap[0], T.wrap[0] + .9), 0, 1); Object.assign(p, { x: lerp(D[0], 12, u), z: lerp(D[1], 5, u), phase: t * 14, rise: .4, wrap: up(t, T.wrap[0] + .8, T.wrap[1]), scale: 1 + 1.9 * up(t, T.wrap[0], T.wrap[0] + .9) }); return p; } const u = clamp(seg(t, T.hit + .2, T.hit + 1.2), 0, 1); p.x = lerp(14, D[0], u); p.y = Math.sin(u * PI) * 6; p.scale = 1 + 1.9 * (1 - u); if (u < 1) { p.phase = t * 14; return p; } }
  // ---- everyone else (and the mayors before the last chapter)
  if (inn(t, 40.2, 50.6)) { if (t > 42 && (k + Math.floor(t)) % 3) glad(p, n, t, k); return p; }
  if (inn(t, 50.6, 57.6)) { const w = up(t, 52.4, 55.4) * 3.5, u = clamp(seg(t, T.slam, T.slam + .8), 0, 1); p.x -= w; if (D[0] > -17.5 && u > 0) { p.x -= u * 7; p.y += Math.sin(u * PI) * 5; if (u < 1) p.roll = u * PI * 2; else if (human) { p.sit = 1; p.legs = [-1.35, -1.35]; p.y = ty === 'plush' && n !== 'toast' ? -.6 : p.y; p.tilt = Math.sin(t * 7 + k) * .15; } } else if (t > 52 && human) { p.armL = p.armR = [-1.4, .3]; } return p; }
  if (inn(t, 57.6, T.burst)) { const s = T.fire - .5, u = up(t, s, s + .4); if (HEROB.some(h => h.n === n) && n !== 'toast' && n !== 'wolfy') { p.armR = [lerp(-.3, -1.5, u), .05]; p.armL = [lerp(-.3, -1.3, u), .2]; } else if (t > T.fire && human && n !== 'toast') glad(p, n, t, k); if (t > T.back) { p.x -= up(t, T.back, T.back + 2) * 1.2; p.lean = .12; p.y += Math.sin(t * 30 + k) * .05; } return p; }
  if (inn(t, T.burst, 72.6)) { const u = clamp(seg(t, T.burst, T.burst + .7), 0, 1); p.x -= 1.2 + Math.sin(Math.min(1, u) * PI / 2) * 1.5; p.y += Math.sin(u * PI) * 3; if (u >= 1 && human) { p.armL = p.armR = t > 69.5 ? [-2.2 + Math.sin(t * 13 + k) * .1, .7] : [-.3, .2]; } return p; }
  if (inn(t, 72.6, 89.6)) { p.x -= 2.7; p.nod = ty === 'snake' ? .4 : -.3; if (human) p.armL = p.armR = [-1.2, .5]; if (t > T.crack[0]) { p.x += Math.sin(t * 20 + k) * .08; if (human) { p.armL = p.armR = [-2.0 + Math.sin(t * 11 + k) * .2, .8]; p.lean = .3; } if (my < 0 && t > 82.6) p.y += Math.max(0, Math.sin(t * 2.1 + k)) * 1.3; }
    if (my >= 0 && t > 86.6) { const u = up(t, 86.8, 88.4); p.x = lerp(p.x, JOIN[n][0], u); p.z = lerp(p.z, JOIN[n][1], u); if (u > 0 && u < 1) walkA(p, t, k); else p.armL = [-.5, .7]; p.armR = [-1.0, .2]; p.lean = .1; } return p; }
  if (t < T.hit) { p.x -= 2.7; if (human) p.armL = p.armR = [-1.6 + Math.sin(t * 9 + k) * .3, .5]; p.nod = ty === 'snake' ? .4 : -.3; return p; }
  glad(p, n, t, k); if (t >= T.cheer) { const c = { ricky: [-6, 15], mayor: [-12, 14], bot0: [0, 14], snaky: [6, 17], kitty: [-17, 18], dragon: [6, 9], botA: [-19, 12], villager: [-24, 10] }[n]; if (c) { p.x = c[0]; p.z = c[1]; } p.ry = -.05 - p.x * .012; } return p;
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const riftU = t => t < T.crack[0] ? 0 : t < T.close[0] ? up(t, ...T.crack) * (1 + .12 * up(t, 84, 100)) : (1.12) * (1 - up(t, ...T.close));

// ============ state ============
function state(t0) {
  const t = q(t0), st = shotAt(t0), dk = up(t0, T.dark, T.fuse) * (1 - up(t0, T.close[0], T.close[1] + .6)), peace = up(t0, T.close[1], T.cheer);
  setDusk(set, scene, .75); set.sky.key.color.set('#e8dcff').lerp(new THREE.Color('#b088ff'), dk).lerp(new THREE.Color('#fff0dc'), peace); set.sky.key.intensity = 2.0 - dk * .35 + peace * .3; set.sky.softKey.intensity = 3.0 - dk * .6;
  scene.environmentIntensity = .38 - dk * .06; HL.forEach(l => l.intensity = l.userData.i * (.85 - dk * .2 + peace * .15));
  flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * (3 + dk * 5) + i) * .25);
  MINI.forEach(g => { const u = g.userData, q0 = riftU(t0); g.position.copy(N(u.x, u.z, u.y + Math.sin(t0 * .6 + u.i * 2) * 1.5)); g.rotation.z = q0 * Math.sin(t0 * 5 + u.i) * .07; g.rotation.x = q0 * Math.cos(t0 * 4.3 + u.i) * .05; });
  rift.set(riftU(t0), t0);
  hulks.forEach((h, i) => { const p = hulkP(i, t), w = N(p.x, p.z, p.y); h.pose({ ...p, x: w.x, y: w.y, z: w.z }); h.root.updateMatrixWorld(true); });
  { const p = giantP(t), w = N(p.x, p.z, p.y); giant.pose({ ...p, x: w.x, y: w.y, z: w.z }); giant.root.updateMatrixWorld(true); }
  const merging = inn(t, T.raise + 1.1, T.giant), HH = hammerP(t);
  Object.entries(ACT).forEach(([n, a]) => {
    const p = W3(actorPose(n, t)); a.f.pose({ ...p, blink: p.blink || blink(t, a.k) });
    if (ham[n]) { const h = ham[n], ar = p.armR ? p.armR[0] : 0; h.rotation.x = -PI - ar + (p.swing || 0); h.visible = t0 > 30.8 && !(t >= T.merge + .4 && t < 107.2); const u = up(t, T.raise + 1.0, T.merge + .4); h.scale.setScalar(1 + (t < T.merge + .4 ? pulse(t, T.raise + .5, .5) * .3 : 0)); h.position.set(0, 0, 0); if (merging) { a.f.root.updateMatrixWorld(true); const goal = Nc(-9.5, 22, 8.5), hand = a.f.arms[1].hand, from = hand.getWorldPosition(V()); h.position.copy(hand.worldToLocal(from.lerp(goal, u))); h.rotation.z = u * PI * 2; } else h.rotation.z = 0; }
    if (n === 'snaky' && p.wrap > 0) { const s = p.scale, c = N(GP[0], GP[1] + .3); a.f.root.rotation.set(0, 0, 0); a.f.root.children.forEach((m, i) => { const an = 1.9 - i * .52 - (1 - p.wrap) * 2.2 + Math.sin(t * 9) * .05, R = 8.2 + (i === 0 ? 1 : 0), g = V(c.x + Math.cos(an) * R, NY + 3.0 + i * .28 + (i === 0 ? 2.4 : i === 1 ? 1.2 : 0), c.z + Math.sin(an) * R).sub(a.f.root.position).divideScalar(s); m.position.lerp(g, p.wrap); if (i === 0) m.rotation.set(-.1, .1, 0); }); }
    a.f.root.updateMatrixWorld(true);
  });
  gPiv.visible = !!HH; if (HH) { const d = V(Math.cos(HH.phi), Math.sin(HH.phi), 0), s = Math.max(.001, HH.s) * HAMS, w = Nc(HH.pv.x, HH.pv.y, HH.pv.z).add(d.multiplyScalar(HL0 * Math.max(.001, HH.s))); gPiv.position.copy(w); gPiv.rotation.z = Math.atan2(Math.cos(HH.phi), -Math.sin(HH.phi)); gPiv.scale.setScalar(s); }
  const on = (a, b, r = .15) => clamp(seg(t0, a, a + r), 0, 1) * (1 - clamp(seg(t0, b - r, b), 0, 1)), Z0 = V(), Z1 = V(1, 0, 0);
  // everybody's beams meet in the middle
  const CX = t0 < T.back ? 0 : lerp(3.5, 3, up(t0, T.back, T.back + 1)) + Math.sin(t0 * 2.2) * 1.6 * up(t0, 61.4, 62.4), CP = Nc(CX, 9.5, 2), kH = on(T.fire, T.burst), kB = on(T.back, T.burst);
  HEROB.forEach(({ n, b }, i) => { if (kH <= 0) return b.update(Z0, Z1, 0); const f = ACT[n].f, src = n === 'toast' ? f.head.localToWorld(V(0, .7, 2.6)) : n === 'wolfy' ? f.head.localToWorld(V(0, 1.6, 1.7)) : f.arms[1].hand.getWorldPosition(V()).add(V(.6, 0, .2)); const free = N(i % 2 ? 29 : 14, i % 2 ? 5 : -5, 7 + (i % 4) * 1.6); b.update(src, free.lerp(CP, up(t0, T.back, T.back + .2)), kH, t0); });
  HULKB.forEach((b, i) => { const h = hulks[i < 3 ? 0 : 1], j = i % 3; if (kB <= 0) return b.update(Z0, Z1, 0); b.update(j === 0 ? h.body.localToWorld(V(0, 10.6, 3)) : h.arms[j - 1].localToWorld(V(0, -8.8, 0)), CP, kB, t0); });
  { const r = kB > 0 ? (1.3 + 3.4 * up(t0, T.clash, T.burst)) * kB : 0, e = seg(t0, T.burst - .1, T.burst + .5); clash.position.copy(CP); clash.set(e > 0 && e < 1 ? 5 + e * 22 : r, t0); }
  { const m = Math.max(on(T.dark, T.fuse + .4), 0), h = on(T.hit, T.hit + 1.4); fxLight.color.set(kH > 0 ? '#ffe0a0' : h > 0 ? '#ffd890' : '#b46cff'); fxLight.intensity = 240 * Math.max(kH * (.5 + .5 * kB), m, h, .45 * dk) * (1 + .15 * Math.sin(t0 * 40)); fxLight.position.copy(kH > 0 ? Nc(3, 20, 18) : Nc(12, 18, 20)); }
  { const u = on(T.dark + .6, T.fuse + .9, .5); vort.visible = u > 0; vort.rotation.z = -t0 * 5; vort.scale.setScalar(.001 + u * (1 - .4 * seg(t0, T.spin, T.fuse))); vort.material.opacity = u; }
  [[T.fuse, 0, 54], [T.hit, 1, 60]].forEach(([a, i, R]) => { const u = seg(t0, a, a + 1.2); ring[i].visible = u > 0 && u < 1; if (ring[i].visible) { ring[i].position.copy(N(GP[0], GP[1], 2)); const r = 3 + u * R; ring[i].scale.set(r, r, 14 * (1 - u) + 4); ring[i].material.opacity = 1 - u; } });
  { const s0 = T.crack[0] + .8, show = t0 > s0 && t0 < T.close[1]; if (show) for (let i = 0; i < debris.n; i++) { const st0 = s0 + hash(i) * 3.5, per = 5 + hash(i + 9) * 4, ph = t0 < st0 ? 0 : ((t0 - st0) / per) % 1, x = -50 + hash(i + 3) * 100, z = -34 - hash(i + 5) * 30, u = ph * ph, k = 1 - up(t0, T.close[0], T.close[1]); debris.set(i, N(lerp(x, 6, u), lerp(z, -190, u), lerp(-2, 74, ph)), t0 * (1 + hash(i)) + i, t0 < st0 ? 0 : Math.min(1, ph * 8) * (1 - u * .6) * k * 1.3); } debris.done(show); }
  confetti.update(t0, T.cheer, t0 >= T.cheer, N(-6, 4, 0));
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.landA, N(15, -5, .5), 34, '#d8c8a8', 2.8); pf(T.landB, N(30, 5, .5), 34, '#d8c8a8', 2.8); ARR.forEach((n, i) => { if (n !== 'toast') pf(T.come + 1.25 + i * .5, N(DEF[n][0], DEF[n][1], .5), 9, '#e8e8e8', 1.2); });
  pf(T.bite[0], N(12, -3, 9), 16, '#ffd23a', 1.6); pf(T.bite[1], N(26.5, 6, 9), 16, '#ffd23a', 1.6); T.swings.forEach((w, i) => { pf(w, N(i % 2 ? 24 : 10, i % 2 ? 7 : -3, .5), 18, '#d8c8a8', 1.8); if (i === 2) pf(w, N(24, 7, .5), 18, '#d8c8a8', 1.8); });
  for (let i = 0; i < 12; i++) pf(45.5 + i * .4, N(22 + 17 * Math.sin((.25 + i * .4) * 2.6 - PI * .5), 1 + 13 * Math.sin(2 * ((.25 + i * .4) * 2.6 - PI * .5) + .4), .4), 5, '#e8f0d8', .9);
  for (let i = 0; i < 7; i++) pf(T.march[0] + .3 + i * .5, N(14 - i * 1.4, -4 + (i % 2) * 8, .5), 9, '#d8c8a8', 1.5); pf(T.slam, N(1, 0, .5), 34, '#d8c8a8', 2);
  for (let i = 0; i < 6; i++) pf(T.fire + .25 + i * .28, N(i % 2 ? 26 : 13, i % 2 ? 6 : -4, 8 + (i % 3) * 2), 9, '#ffd23a', 1.5); for (let i = 0; i < 9; i++) pf(T.back + .4 + i * .75, Nc(3, 9.5, 3), 10, ['#ffd23a', '#7ff0ff', '#ff8af0'][i % 3], 1.5); pf(T.burst, Nc(3, 9, 3), 44, '#fff0c0', 3.6);
  pf(T.fuse, N(22, 1, 12), 46, '#b35cff', 3.8); pf(T.fuse + .7, N(22, 1, .5), 36, '#6a5a8a', 3); pf(T.merge + .45, Nc(-9.5, 22, 9), 20, '#ffd23a', 1.4); pf(T.wrap[1], N(22, 10, 2), 16, '#e8e8e8', 1.8); pf(T.leap + .1, N(-9, 9, .5), 22, '#e8e8e8', 2);
  pf(T.hit, N(22, 2, 25), 50, '#ffd23a', 4); pf(T.hit + .15, N(22, 3, 4), 34, '#b35cff', 3.4); pf(106.2, N(20, 3, 22), 16, '#ffd23a', 2); pf(T.drop + 1.6, N(23, 11, .5), 12, '#d8c8a8', 1.4); pf(T.drop + 1.65, N(31, 7, .5), 12, '#d8c8a8', 1.4);
  pf(T.ban, N(23, 11, 5), 18, '#ffd23a', 1.8); pf(T.ban, N(31, 7, 5), 18, '#ffd23a', 1.8); pf(T.gone + .1, N(26, 9, .5), 24, '#e8e8e8', 2);
}

// ============ camera ============
function cam(t, st) {
  const [t0, t1, name] = st, u = clamp(seg(t, t0, t1), 0, 1);
  let pos, look, fov = 46, focus = null, aper = 14, span = 55, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 8.2)); pos = Nc(-6, 58, 122).lerp(Nc(-8, 22, 56), w); look = Nc(-8, 7, -10); span = 80; focus = Nc(-6, 4, 0); aper = 6; break; }
    case 'deck': pos = L(Nc(TX + 20, DK + 12, TZ + 44), Nc(TX + 8, DK + 6, TZ + 26)); look = L(Nc(TX + 4, DK + 2, TZ), Nc(TX, DK + 4, TZ)); focus = Nc(TX, DK + 4, TZ); aper = 8; break;
    case 'three': { const c = lerp(-3.4, 3.4, ss(clamp(seg(t, 15.4, 19.2), 0, 1))); pos = Nc(TX + c * .8, DK + 5.6, TZ + 17); look = Nc(TX + c, DK + 5.2, TZ); fov = 42; focus = Nc(TX + c, DK + 5, TZ); aper = 10; break; }
    case 'alarm': pos = L(Nc(TX - 14, DK + 9, TZ + 20), Nc(TX - 13, DK + 8, TZ + 17)); look = Nc(TX + 3, DK + 4, TZ - 1); fov = 48; focus = Nc(TX, DK + 4, TZ); shake = .15; break;
    case 'land': pos = L(Nc(8, 10, 47), Nc(9, 9, 42)); look = L(Nc(20, 12, 0), Nc(20, 9.5, 0)); fov = 48; focus = Nc(21, 8, 2); aper = 9; shake = sk([T.landA, T.landB], .6, .9); break;
    case 'plan': pos = L(Nc(TX + 5, DK + 11, TZ + 19), Nc(TX + 1, DK + 6, TZ + 20)); look = L(Nc(TX, DK + 3, TZ), Nc(TX, DK + 6, TZ)); focus = Nc(TX, DK + 4, TZ); aper = 10; break;
    case 'come': pos = L(Nc(-4, 15, 50), Nc(-6, 11, 44)); look = L(Nc(-20, 13, -8), Nc(-16, 6.5, 2)); fov = 50; focus = Nc(-15, 5, 6); aper = 7; span = 62; break;
    case 'snaky': pos = L(Nc(4, 9, 39), Nc(9, 9, 41)); look = L(Nc(8, 6, 2), Nc(16, 8, 1)); focus = Nc(11, 7, 4); aper = 9; shake = sk(T.bite); break;
    case 'fast': pos = L(Nc(12, 24, 48), Nc(26, 20, 48)); look = Nc(21, 5.5, 0); fov = 48; focus = Nc(21, 5, 2); aper = 7; shake = sk(T.swings, .3, .5); break;
    case 'armor': pos = L(Nc(0, 6, 40), Nc(-3, 9, 45)); look = L(Nc(16, 9, 0), Nc(0, 7.5, 1)); fov = 50; focus = L(Nc(16, 8, 2), Nc(2, 7, 4)); aper = 8; shake = sk([T.slam], .7, 1.1) || (inn(t, ...T.march) ? .16 : 0); break;
    case 'beams': pos = L(Nc(0, 12, 50), Nc(3, 11, 47)); look = Nc(4, 8, 0); fov = 54; focus = Nc(2, 8, 3); aper = 7; span = 64; shake = t > T.fire ? .16 : 0; break;
    case 'clash': pos = L(Nc(3, 9, 40), Nc(3, 10, 48)); look = Nc(4, 9, 1); fov = 50; focus = Nc(3, 9, 2); aper = 8; span = 62; shake = t < T.burst ? .15 + .3 * u : 1; break;
    case 'dark': pos = L(Nc(12, 8, 41), Nc(14, 9, 44)); look = L(Nc(22, 10, 0), Nc(21, 11, 0)); fov = 48; focus = Nc(22, 9, 1); aper = 9; shake = .15 + .35 * u; break;
    case 'giant': pos = L(Nc(8, 6, 46), Nc(2, 4.5, 50)); look = L(Nc(20, 13, 0), Nc(15, 14, 0)); fov = 52; focus = Nc(20, 13, 2); aper = 7; span = 64; shake = sk([T.fuse], .9, 1.1) || (inn(t, 74.4, 77) ? .2 : 0); break;
    case 'crack': pos = L(Nc(0, 9, 58), Nc(-2, 8, 64)); look = L(Nc(13, 20, -20), Nc(8, 27, -20)); fov = 58; focus = Nc(16, 12, 0); aper = 4; span = 80; shake = t > T.crack[0] ? .35 : 0; break;
    case 'hold': pos = L(Nc(1, 8, 40), Nc(3, 6, 31)); look = L(Nc(-15, 6, 4), Nc(-10, 5.5, 6)); fov = 48; focus = Nc(-12, 5, 8); aper = 8; shake = .22; break;
    case 'join': pos = L(Nc(2, 6, 34), Nc(4, 5, 42)); look = L(Nc(-8, 7.5, 7), Nc(-7, 16, 6)); fov = 52; focus = Nc(-9, 9, 8); aper = 8; span = 60; shake = sk([T.merge + .4], .4, .5); break;
    case 'wrap': pos = L(Nc(8, 10, 46), Nc(13, 9, 41)); look = L(Nc(14, 9, 2), Nc(20, 9.5, 2)); fov = 50; focus = Nc(20, 7, 5); aper = 8; shake = sk([T.wrap[1]], .4, .4); break;
    case 'leap': pos = L(Nc(-2, 8, 56), Nc(2, 12, 54)); look = L(Nc(0, 14, 2), Nc(8, 24, 1)); fov = 58; focus = Nc(4, 20, 3); aper = 5; span = 76; break;
    case 'hit': pos = L(Nc(6, 14, 58), Nc(8, 13, 56)); look = L(Nc(12, 20, 1), Nc(15, 12, 1)); fov = 56; focus = Nc(18, 16, 2); aper = 5; span = 76; shake = sk([T.hit], .8, 1.5); break;
    case 'close': pos = L(Nc(-2, 8, 62), Nc(-2, 9, 60)); look = L(Nc(6, 25, -20), Nc(4, 20, -20)); fov = 58; focus = Nc(0, 6, 4); aper = 4; span = 80; break;
    case 'ban': { const w = up(t, T.gone, 116); pos = L(Nc(9, 8, 44), Nc(10, 8, 45)); look = Nc(14, 5.5, 5).lerp(Nc(27, 30, -20), w); fov = 50; focus = Nc(14, 5, 8); aper = 6; span = 64; shake = sk([T.ban], .4, .6); break; }
    case 'peace': pos = L(Nc(-6, 9, 50), Nc(-6, 12, 54)); look = L(Nc(-7, 8, 4), Nc(-7, 12, 0)); fov = 50; focus = Nc(-7, 5, 10); aper = 6; span = 66; break;
    case 'endcard': pos = Nc(-6, 12, 54).lerp(Nc(-4, 38, 96), eio(u)); look = Nc(-7, 12, 0).lerp(Nc(-4, 12, -12), eio(u)); fov = 50; focus = Nc(-7, 5, 8); aper = 5; span = 82; break;
    default: pos = Nc(0, 18, 50); look = Nc(0, 5, 0);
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 20', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const headOf = (n, dy = 9.4) => ACT[n].f.root.position.clone().add(V(0, dy, 0));
function hpBar(t) {
  const two = inn(t, 41.4, 57.6) || inn(t, 58.4, 68), one = inn(t, 74.6, 78) || inn(t, 95.2, T.hit + 1); if (!two && !one) return;
  const bar = (x, w, h, name, col) => { const y = 62; g.save(); g.fillStyle = 'rgba(18,20,26,.72)'; g.beginPath(); g.roundRect(x - 24, y - 34, w + 48, 112, 30); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = '700 34px Fredoka'; g.fillText(name, x + w / 2, y - 6); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.roundRect(x, y + 20, w, 34, 17); g.fill(); if (h > .01) { g.fillStyle = col; g.beginPath(); g.roundRect(x, y + 20, Math.max(34, w * h), 34, 17); g.fill(); } g.restore(); };
  if (one) return bar(W / 2 - 380, 760, t < T.hit ? 1 : 1 - clamp(seg(t, T.hit, T.hit + .4), 0, 1), 'DARK FUSION HULKBUSTER', '#a63cff');
  const d = i => 1 - .12 * clamp(seg(t, T.bite[i], T.bite[i] + .3), 0, 1) - .28 * clamp(seg(t, T.fire + .2, T.back), 0, 1);
  bar(990, 380, d(0), "IRON MAN", '#e4231b'); bar(1450, 380, d(1), "BATMAN", '#8a94a8');
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  if (inn(t, T.alarm, 23.4)) { g.fillStyle = `rgba(255,30,30,${.14 + .14 * Math.sin((t - T.alarm) * 10)})`; g.fillRect(0, 0, W, H); }
  flash(T.landA, .25, '255,240,200', .35); flash(T.landB, .25, '255,240,200', .35); flash(T.slam, .3, '255,240,200', .5); flash(T.burst - .05, .7, '255,255,255', .95); flash(T.fuse - .05, .7, '190,110,255', .95); flash(T.crack[0], .4, '220,150,255', .7); flash(T.merge + .4, .5, '255,225,120', .8); flash(T.hit, .6, '255,255,255', .95); flash(T.ban, .3, '255,225,120', .6);
  hpBar(t);
  nameTag(t, 15.1, 17.0, 'Mayor Ricky', headOf('ricky', 11), '#1d6fd6'); nameTag(t, 16.5, 18.6, 'The First Mayor', headOf('mayor', 12.4), '#6b3fa0'); nameTag(t, 18.2, 20.3, 'Robot Mayor', headOf('bot0', 11), '#1f8fb0');
  nameTag(t, 25.0, 27.8, 'Iron Man', hulks[0].root.position.clone().add(V(0, 18, 0)), '#b3121b'); nameTag(t, 26.2, 27.8, 'Batman', hulks[1].root.position.clone().add(V(0, 18.6, 0)), '#2a2d31');
  [['toast', 'Mr. Toast', '#55595f', 9.8], ['dragon', 'Dragon Server', '#c91a09', 9.8], ['botA', 'Central Server', '#1f8fb0', 9.8], ['fusion', 'Fusion Server', '#a83fd0', 9.4], ['water', 'Water Server', '#1d6fd6', 9.4], ['villager', 'Villager Server', '#7a5230', 9.4], ['chill', 'Chill Bro', '#8a5a33', 9.2], ['wolfy', 'Mr. Wolfy', '#46526a', 9.4]].forEach(([n, l, c, d], i) => nameTag(t, T.come + .9 + i * .5, T.come + 2.1 + i * .5, l, headOf(n, d), c));
  nameTag(t, 40.4, 41.6, 'Snaky', headOf('snaky', 6), '#2f9e44');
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
  burst(t, T.alarm + .1, 420, 260, 'ALARM!', '#ff9a9a', 1.3); burst(t, T.landA, 640, 420, 'BOOM!', '#ffae2a', 1); burst(t, T.landB, 1240, 380, 'BOOM!', '#ffae2a', 1); stamp(t, 31.2, 33.5, 'TEAM UP!', '#1d6fd6', 720, 190);
  T.bite.forEach((b, i) => burst(t, b, 860 + i * 260, 380, ['CHOMP!', 'BONK!'][i], '#7dff7a', .9)); T.swings.forEach((w, i) => burst(t, w, [520, 1380, 900][i], 420 + i * 30, 'MISS!', '#d8e8ff', .8)); burst(t, T.slam, 900, 400, 'SMASH!', '#ffae2a', 1.2);
  burst(t, T.fire, 640, 330, 'ZAP!', '#7ff0ff', .8); burst(t, T.fire + .5, 860, 260, 'PEW!', '#ffd23a', .7); burst(t, T.back, 1300, 330, 'ZZZAP!', '#ff9a9a', .9); burst(t, T.burst, 960, 400, 'KABOOM!', '#ffd23a', .9);
  stamp(t, T.fuse + .9, 77.6, 'DARK FUSION!', '#7a2ae0', 900, 735); burst(t, T.crack[0], 1000, 260, 'CRRRACK!', '#d8b0ff', 1.3);
  stamp(t, T.giant + .5, 94.9, 'GIANT MAYOR HAMMER!', '#d99a10', 1280, 725); burst(t, T.wrap[1], 1330, 620, 'SQUEEZE!', '#7dff7a', 1.2);
  ['3', '2', '1'].forEach((x, i) => bigWord(t, 101.55 + i * .68, .66, x, '#ffd23a')); burst(t, T.hit, 1000, 330, 'BONK!!!', '#ffd23a', 1.8);
  burst(t, T.ban, 1240, 380, 'BONK!', '#ffd23a', .8); stamp(t, T.ban + .5, 116.3, 'BANNED!', '#e4231b', 700, 260); stamp(t, T.cheer + .6, T.end - .2, 'GALAXY SAVED!', '#2fbf4a', 980, 130);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 21!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); [15.0, 16.3, 18.0].forEach(x => A('ding', x, { v: .6 }));
  A('alarm', T.alarm, { d: 2.8, v: .7 }); [T.landA, T.landB].forEach(x => { A('fall', x - .8, { v: .5 }); A('boom', x); A('thud', x + .1); }); A('power', 26.4, { d: 1.6, v: .5 });
  for (let k = 0; k < 4; k++) A('click', 28.4 + k * .6, { v: .5 }); A('horn', 31.0, { v: .7 }); A('stamp', 31.2); A('horn', 32.3, { v: .5 });
  ARR.forEach((n, i) => { A('whoosh', T.come + .3 + i * .5, { v: .5 }); A(n === 'toast' ? 'roar' : 'thud', T.come + 1.25 + i * .5, { v: .5 }); }); A('march', 34, { d: 4, v: .3 }); A('cheer', 38.0, { d: 2, v: .5 });
  A('creep', 40.4, { d: 1.2, v: .5 }); T.bite.forEach((b, i) => { A('whoosh', b - .6, { v: .6 }); A(i ? 'bonk' : 'chomp', b); A('clang', b + .05, { v: .7 }); }); for (let k = 0; k < 6; k++) A('zip', T.fast[0] + .2 + k * .85, { d: .5, v: .5 }); T.swings.forEach(w => { A('whoosh', w - .2, { v: .6 }); A('boom', w, { v: .6 }); }); A('boing', 50.1, { v: .5 });
  A('power', 50.7, { d: 1, v: .6 }); for (let k = 0; k < 8; k++) A('clunk', T.march[0] + k * .48, { v: .8 }); A('stomp', T.march[0], { d: 3.8 }); A('whoosh', T.slam - .3); A('boom', T.slam); A('crack', T.slam, { d: .6, v: .6 }); A('fall', T.slam + .1, { v: .4 }); A('sad', 56.6, { v: .4 });
  A('power', T.fire - .6, { d: .6, v: .6 }); A('beam', T.fire, { d: 1.8, v: .7 }); A('zap', T.fire); A('zap', T.fire + .4); A('roar', T.fire + .2, { v: .5 }); A('sting', T.back - .5, { v: .5 }); A('zap', T.back); A('beam', T.back, { d: T.burst - T.back, v: .75 }); for (let k = 0; k < 6; k++) A('boom', T.back + .5 + k * .9, { v: .25 }); A('power', T.clash, { d: 4.2, v: .7 }); A('boom', T.burst); A('crack', T.burst, { d: .8, v: .7 }); A('fall', T.burst + .1, { v: .4 });
  A('power', T.dark, { d: 4, v: .7 }); A('creep', T.dark, { d: 4, v: .7 }); for (let k = 0; k < 5; k++) A('whoosh', T.spin + [0, .75, 1.3, 1.7, 2][k], { v: .7 }); A('suck', T.fuse - .9, { d: .9, v: .6 }); A('boom', T.fuse); A('thud', T.fuse + .7); A('stamp', T.fuse + .9); A('roar', 74.4); A('stomp', 75.4, { d: 1 }); A('roar', 76.2, { v: .6 });
  A('crack', T.crack[0], { d: 3, v: 1 }); A('boom', T.crack[0]); A('boom', T.crack[0] + 1.4, { v: .6 }); A('rumble', 80, { d: 9.5, v: .5 }); A('suck', 81.4, { d: 2.4, v: .4 }); for (let k = 0; k < 4; k++) A('whoosh', 83 + k * 1.3, { v: .3 }); for (let k = 0; k < 6; k++) A('step', 86.9 + k * .25, { v: .5 });
  A('horn', T.raise - .1, { v: .6 }); [0, .15, .3].forEach(x => A('shing', T.raise + .4 + x, { v: .6 })); A('magic', T.raise + 1.1); A('shimmer', T.merge, { v: .8 }); A('boom', T.merge + .45, { v: .8 }); A('stamp', T.giant + .5); A('zip', T.wrap[0], { d: .7, v: .6 }); A('strain', T.wrap[0] + .9, { d: 1.2, v: .6 }); A('thwack', T.wrap[1]); A('creak', T.wrap[1], { d: 1.6, v: .6 }); A('roar', T.wrap[1] + .3, { v: .5 });
  A('whoosh', T.leap); A('jet', T.leap, { d: 1.8, v: .4 }); [0, 1, 2].forEach(i => A('ding', 101.55 + i * .68, { v: .9 })); A('whoosh', T.hit - .4); A('bonk', T.hit); A('boom', T.hit); A('clang', T.hit, { v: .9 }); A('crack', T.hit + .3, { d: 1.6, v: .9 }); A('boom', T.hit + .45, { v: .7 }); A('fall', T.drop, { v: .5 }); A('thud', T.drop + 1.6); A('thud', T.drop + 1.7); A('dizzy', T.drop + 1.8, { d: 1.6, v: .5 });
  A('suck', T.close[0], { d: 2.6, v: .5 }); A('magic', T.close[0]); A('shimmer', T.close[1] - .1, { v: .9 }); A('whoosh', T.ban - .2); A('bonk', T.ban); A('bonk', T.ban + .08, { v: .7 }); A('stamp', T.ban + .5); A('jet', T.gone, { d: 1.8, v: .6 }); A('fall', T.gone + .1, { v: .5 });
  A('cheer', T.cheer, { d: 5, v: .7 }); A('stamp', T.cheer + .6); [.4, 1.8, 3.2, 5, 6.6].forEach(x => A('firework', T.cheer + x, { v: .5 }));
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
