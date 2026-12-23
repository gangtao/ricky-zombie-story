// The Double Ban Hammer — season 22 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeHacker } from './figs7.js';
import { makeConfettiAt } from './figs11.js';
import { makeBot } from './figs12.js';
import { makeNightSky } from './figs13.js';
import { makeMayor, makeSash, makeTopHat } from './figs14m.js';
import { makeLights } from './figs17c.js';
import { makePlush, CHILL, makeMoon } from './figs19.js';
import { makeHandHammer, makeMiniServer } from './figs20.js';
import { makeSky } from './figs21.js';
import { makeTinyServer, makeBanHammer, makeBigShield, makeShieldSoldier, makeBadBot, makeTub, makeCake, makeCannon, makeConfettiBlast, makeBanner, makeScreen, makeSofa, makePopcorn } from './figs22.js';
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
const world = new THREE.Group(); scene.add(world);
const put = (m, x, z, y = 0) => { const o = m.root || m; o.position.copy(N(x, z, y)); world.add(o); return m; };
const nsky = makeNightSky(318); nsky.position.copy(N(0, 0)); scene.add(nsky);
const SKY = { day: makeSky(316, [[0, '#2f86e0'], [.45, '#8fd0ff'], [.55, '#e8f6ff'], [1, '#6a9ad0']], 26), storm: makeSky(316, [[0, '#241a3a'], [.35, '#6a3a5a'], [.5, '#e0705a'], [.56, '#ffb070'], [1, '#3a2638']], 0) };
Object.values(SKY).forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const tiny = put(makeTinyServer(), 0, 0);
const moon = makeMoon(12); put(moon, 90, -180, 84);
const MINI = [[-92, -84, 14, '#a08a6c', '#7a7f86', '#6b4a2a'], [-46, -124, 34, '#8fd48a', '#ffd0dc', '#ff7a98'], [48, -124, 32, '#262c3e', '#2a3148', '#2ad4ff'], [94, -84, 16, '#6aa84f', '#efe6d2', '#a0522d']]
  .map(([x, z, y, a, b, c], i) => { const g = makeMiniServer(a, b, c); g.userData = { x, z, y, i }; g.rotation.y = i * .5 - .7; g.scale.setScalar(1.15); world.add(g); return g; });
// the party
const hot = put(makeTub(false), -20, 2), cold = put(makeTub(true), 20, 2), banner = put(makeBanner(), 0, -9.6, 16.4), cake = put(makeCake(), 0, -.5), cannon = put(makeCannon(), 10, 11), screen = put(makeScreen(), 0, -8.4, 12), sofa = put(makeSofa(), 0, 7);
sofa.rotation.y = PI; cannon.tilt.rotation.z = .34;
const lights = [[-29, 15, -20, 18, -9, -12], [-9.5, 17, -20, 9.5, 17, -20], [9, 18, -12, 29, 15, -20], [-29, 15, -20, -29, 13, 20], [29, 15, -20, 29, 13, 20]].map(([a, b, c, d, e, f], i) => { const l = makeLights(12); const A = i === 0 ? Nc(-29, 15, -20) : Nc(a, b, c), B = i === 0 ? Nc(-9.5, 17, -20) : i === 2 ? Nc(29, 15, -20) : Nc(d, e, f); l.set(i === 2 ? Nc(9.5, 17, -20) : A, B); world.add(l); return l; });
[[-29, 20], [29, 20]].forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(.5, 13, .5), plastic('#d8d2c4')); p.position.copy(N(x, z, 6.5)); world.add(p); lights.push(p); });
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig') => ACT[name] = { f: add(f), k: kn++, type };
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); const h = makeTopHat(); h.position.y = 2; f.head.add(h); f.body.add(makeSash()); reg('ricky', f); }
reg('mayor', makeMayor()); { const f = makeBot(); const h = makeTopHat(); h.position.y = 2; f.head.add(h); f.body.add(makeSash()); reg('bot0', f); } reg('chill', makePlush(CHILL), 'plush');
const MY = ['ricky', 'mayor', 'bot0'], ham = {}; MY.forEach(n => { const h = makeHandHammer(.3); ACT[n].f.arms[1].hand.add(h); ham[n] = h; });
const banH = makeBanHammer(.3); ACT.ricky.f.arms[0].hand.add(banH);
for (let i = 0; i < 3; i++) reg('h' + i, makeHacker()); for (let i = 0; i < 5; i++) reg('r' + i, makeBadBot(i));
reg('cap', makeShieldSoldier()); const shield = makeBigShield(2.6); scene.add(shield);
const fly = [makeHandHammer(.3), makeBanHammer(.3)].map(h => { h.children[0].position.y = -2; const g = new THREE.Group(); g.add(h); scene.add(g); return g; });
const corn = ['ricky', 'chill'].map(() => add(makePopcorn()));
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene, 110), blast = makeConfettiBlast(scene, 800);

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

const DEF = { ricky: [-6, 8], mayor: [-14, 4], bot0: [-3.5, -2.5], chill: [1.6, 6] }, EAST = PI / 2 - .3;
const HS = [[8, 1], [14, 8], [15, -3]], RS = [[7, 8], [12, -1], [19, 5], [13, 12], [22, -3]], CAP = [15, 3];
const HB = { ricky: 1, mayor: 0, bot0: 2 }, RB = { ricky: 0, mayor: 1, bot0: 3 };       // who bonks which hacker / robot, and when
const HT = { mayor: T.hbonk[0], ricky: T.hbonk[1], bot0: T.hbonk[2] }, RT = { ricky: T.bbonk[0], mayor: T.bbonk[1], bot0: T.bbonk[2] }, RK = [T.bbonk[0], T.bbonk[1], T.bbonk[3], T.bbonk[2], T.bbonk[4]];
const SEAT = { bot0: -7.2, mayor: -2.4, ricky: 2.6, chill: 7.4 };
// run up to a target, swing the hammer, come back; returns false when not busy
function strike(p, t, k, D, G, at) {
  if (t < at - .8 || t > at + 1.0) return false; const L = Math.hypot(G[0] - D[0], G[1] - D[1]), S = [G[0] - (G[0] - D[0]) / L * 4.7, G[1] - (G[1] - D[1]) / L * 4.7], u = up(t, at - .8, at - .2) * (1 - up(t, at + .45, at + 1)); p.x = lerp(D[0], S[0], u); p.z = lerp(D[1], S[1], u); p.ry = faceTo(D[0], D[1], ...G); if (u > .02 && u < .98) walkA(p, t, k);
  const a = up(t, at - .5, at - .16), s = up(t, at - .14, at); p.armR = [lerp(-.6, -2.8, a) + 1.6 * s * (1 - up(t, at + .4, at + .8)), .05]; p.swing = 1.4 * s * (1 - up(t, at + .4, at + .8)); p.lean = .3 * s * (1 - up(t, at + .3, at + .6)); return true;
}
function flung(p, t, at, i) { const u = seg(t, at, at + 1.3); if (u > 1) return OFF; const e = u * u * .6 + u * .4; p.x += e * (34 + i * 5); p.z -= e * 40; p.y = Math.sin(u * PI * .6) * 26 + e * 16; p.roll = u * PI * 5; p.lean = u * PI * 3; p.armL = p.armR = [-2.6, .8]; p.scale = 1 - u * .5; return p; }
function actorPose(n, t) {
  const k = ACT[n].k, i = +n.slice(1), my = MY.indexOf(n), p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6 }, R = n === 'ricky', M = n === 'mayor', C = n === 'chill';
  // ---- the bad guys
  if (n[0] === 'h' && n.length === 2) { if (t < T.hack || t > 41) return OFF; [p.x, p.z] = HS[i]; p.ry = -EAST - .1; const s = T.hack + i * .25, u = clamp(seg(t, s, s + .8), 0, 1), at = [HT.mayor, HT.ricky, HT.bot0][i]; if (u <= 0) return OFF; if (u < 1) { const v = arc(V(48, 18, HS[i][1] - 20), V(p.x, 0, p.z), u, 10); p.x = v.x; p.y = v.y; p.z = v.z; p.armL = p.armR = [-2.4, .6]; return p; } if (t > at) return flung(p, t, at, i); p.armL = [-1.4 + Math.sin(t * 12 + i) * .3, .1]; p.armR = [-1.4 - Math.sin(t * 12 + i) * .3, .1]; p.y = Math.abs(Math.sin(t * 7 + i)) * .3; return p; }
  if (n[0] === 'r' && n.length === 2) { if (t < T.bots || t > 48) return OFF; const at = RK[i], u = clamp(seg(t, T.bots + i * .1, T.bots + 1.9), 0, 1); p.x = RS[i][0] + (1 - u) * 26; p.z = RS[i][1]; p.ry = -EAST - .1; if (t > at) return flung(p, t, at, i); walkA(p, t, k, .5, 11); p.armL = [-1.5 + Math.sin(t * 9 + i) * .15, .1]; p.armR = [-1.5 - Math.sin(t * 9 + i) * .15, .1]; if (u >= 1) { p.x -= Math.sin(t * 3 + i) * .3; p.legs = [0, 0]; p.y = Math.abs(Math.sin(t * 8 + i)) * .35; } return p; }
  if (n === 'cap') {
    if (t < T.cap - .7 || t > T.ban + 1.6) return OFF; [p.x, p.z] = CAP; p.ry = -EAST + .25; if (t < T.cap) { const u = seg(t, T.cap - .7, T.cap); p.y = 46 * (1 - u * u); p.armL = p.armR = [-2.6, .5]; return p; }
    p.y = -pulse(t, T.cap, .35) * .8; const th = T.shield[0]; if (inn(t, T.cap + .4, th - .7)) { p.armL = [-.6, .75]; p.armR = [-1.45, .1]; } if (inn(t, th - .7, th + .5)) { const a = up(t, th - .7, th - .2) * (1 - up(t, th - .1, th + .1)); p.armR = [-1.5, 1.3 * a - .1]; p.twist = 0; p.ry += a * .9; } if (inn(t, th + .5, T.shield[1] - .3)) { p.armL = p.armR = [-.5, .75]; p.nod = -.1; p.y = Math.abs(Math.sin(t * 5)) * .2; } if (inn(t, T.shield[1] - .3, 66.5)) p.armR = [-1.45, .05]; if (inn(t, 66.5, T.hit)) { p.armR = [-1.9, 0]; p.armL = [-2.1, .5]; p.look = Math.sin(t * 14) * .7; p.lean = -.1; }
    if (t >= T.hit) { p.armL = p.armR = [-.2, .5]; p.y = -pulse(t, T.hit, .35); p.tilt = Math.sin(t * 7) * .35; p.roll = Math.sin(t * 5) * .12; p.x += Math.sin(t * 5) * .5; } if (t >= T.ban) { const u = seg(t, T.ban, T.ban + 1.5), e = u * u; p.x += e * 50; p.z -= e * 90; p.y = e * 78; p.roll = u * PI * 6; p.lean = u * PI * 4; p.armL = p.armR = [-2.7, .8]; p.scale = 1 - u * .4; } return p;
  }
  // ---- the three mayors and Chill Bro
  let D = DEF[n];
  if (t < 26.4) {
    if (C && t > 8.4) return OFF; D = t < 8.4 ? { ricky: [-3, 9], mayor: [-9.5, 7], bot0: [3.5, 7], chill: [10, 9] }[n] : { ricky: [0, 9], mayor: [-6.4, 8], bot0: [6.4, 8] }[n]; p.x = D[0]; p.z = D[1]; p.ry = -D[0] * .03; p.look = Math.sin(t * .9 + k * 2) * .3;
    if (inn(t, 1, 5)) { p.armR = [-2.7 + Math.sin(t * 9 + k) * .3, .35]; } if (inn(t, 9.2, 13)) p.armL = p.armR = [-.5, .5 + Math.sin(t * 3 + k) * .1];
    if (my >= 0 && inn(t, 15.6, 20.6)) { const a = T.names[my]; if (t > a && t < a + 1.1) { p.armR = [-2.8 + Math.sin(t * 11) * .2, .35]; p.y = Math.abs(Math.sin((t - a) * 6)) * 1.2; } if (t > 19.3) { p.armL = [-.6, .95]; p.armR = [-.6, .95]; p.y = Math.abs(Math.sin(t * 6)) * .5; p.look = 0; } }
    if (t > 20.9) { if (M) { p.x = 0; p.z = 10; p.ry = 0; p.look = 0; if (t > T.bday) cheerA(p, t, k); } else { p.x = R ? -6.6 : 6.6; p.z = 8; p.ry = R ? .75 : -.75; p.look = 0; if (t > T.bday) { p.armL = [-1.5 + Math.sin(t * 16) * .1, -.3 - Math.sin(t * 16) * .18]; p.armR = [-1.5 + Math.sin(t * 16) * .1, -.3 - Math.sin(t * 16) * .18]; p.y = Math.abs(Math.sin(t * 6 + k)) * .5; } } } return p;
  }
  if (t < 74.6) {
    p.x = D[0]; p.z = D[1]; p.ry = EAST;
    if (C) {
      if (t < T.chill) return OFF; { const u = clamp(seg(t, T.chill, T.chill + .9), 0, 1); if (u < 1) { const v = arc(V(-34, 20, -30), V(D[0], 0, D[1] + 3), u, 12); p.x = v.x; p.y = v.y; p.z = v.z; p.roll = u * PI * 2; p.armL = p.armR = [-2.5, .6]; return p; } }
      if (t < 35.8) { p.z += 3; p.ry = .35; p.armL = [-.55, .9]; p.armR = t > 34.2 ? [-2.7, .3] : [-.55, .9]; p.tilt = Math.sin(t * 3) * .1; return p; }
      if (inn(t, 44.4, 47.2)) { const u = up(t, 44.5, 45.3), v = up(t, 45.4, 45.9), w = up(t, 46.4, 47.1); p.x = lerp(lerp(lerp(D[0], 15.4, u), 18.4, v), D[0], w); p.z = lerp(lerp(lerp(D[1], 5, u), -1, v), D[1], w); const s = up(t, 44.4, 44.9) * (1 - up(t, 46.4, 47.1)); p.ry = EAST + (t - 44.4) * 17 * s; p.armL = p.armR = [-1.5 * s, 1.3 * s]; p.y = s * .6; return p; }
      if (inn(t, 56.7, 57.6)) { p.lean = .5 * pulse(t, 56.7, .9); p.y = -1.2 * pulse(t, 56.7, .9); return p; }
    } else {
      if (t < 31.7) { p.y = pulse(t, T.alarm, .5) * 1.8; p.look = Math.sin(t * 9 + k) * .6 * (1 - up(t, 29.4, 30)); if (t < 29.4) p.armL = p.armR = [-2.3 + Math.sin(t * 14 + k) * .15, .7]; else p.armR = [-1.3, .1]; return p; }
      if (t < 35.8) { p.ry = faceTo(D[0], D[1], -1, 6); p.y = t > 33.6 ? Math.abs(Math.sin(t * 6 + k)) * .5 : 0; p.armR = [-1.3, .1]; if (t > 33.6) p.armL = [-2.7, .4]; return p; }
      if (strike(p, t, k, D, HS[HB[n]], HT[n])) return p; if (strike(p, t, k, D, RS[RB[n]], RT[n])) return p;
    }
    if (t < T.win) { p.armR = [-1.2 + Math.sin(t * 6 + k) * .1, .1]; p.armL = [-.8, .2]; return p; }
    if (t < 48.4) return glad(p, n, t, k);
    if (t < T.shield[0]) { p.y = pulse(t, T.cap, .4) * 1.4; p.x -= up(t, 50.4, 51.4) * 1.5; p.armL = p.armR = [-.7, .4]; return p; }
    if (t < 58.8) { p.x -= 1.5 * (1 - up(t, 58, 58.6)); const b = M ? T.bounce[1] : n === 'bot0' ? T.bounce[2] : 0; if (b && t > b) { const u = clamp(seg(t, b, b + .5), 0, 1); p.x -= u * 2; p.y = Math.sin(u * PI) * 3; if (u >= 1) { p.sit = 1; p.tilt = Math.sin(t * 7) * .2; } p.armL = p.armR = [-1.6, .8]; } else { p.armL = p.armR = [-2.2 + Math.sin(t * 13 + k) * .12, .7]; if (R) { p.y = pulse(t, 55.7, .6) * 4; p.roll = pulse(t, 55.7, .6) * .4; } } return p; }
    if (R) { if (t < T.throwT) { const a = up(t, T.pick[0] - .7, T.pick[0] - .1), b = up(t, T.pick[1] - .7, T.pick[1] - .1), w = up(t, 65.9, 66.7); p.armR = [lerp(-.2, -2.75, a) - w * .5, .5 * a]; p.armL = [lerp(-.2, -2.75, b) - w * .5, .5 * b]; p.ry = t < 63.6 ? .3 : lerp(.3, EAST, up(t, 63.6, 64.2)); p.lean = -.25 * w; p.y = Math.abs(Math.sin(t * 5)) * .12 * b; return p; } if (t < 69) { const u = up(t, T.throwT, T.throwT + .22); p.armL = p.armR = [lerp(-3.2, -1.2, u), .2]; p.lean = lerp(-.25, .4, u) * (1 - up(t, 67.8, 68.4)); p.legs = [.35 * u, -.35 * u]; return p; } glad(p, n, t, k); p.ry = t > T.cheer ? .1 : EAST; return p; }
    if (t < T.hit) { if (t < 59.6 && !C) { p.sit = 1 - up(t, 59, 59.5); } p.x -= C ? 0 : 1; p.ry = faceTo(p.x, p.z, ...DEF.ricky) * (t < 64 ? 1 : 0) + (t < 64 ? 0 : EAST); p.armL = p.armR = [-1.6 + Math.sin(t * 9 + k) * .4, .4]; return p; }
    glad(p, n, t, k); if (t > T.cheer) p.ry = -p.x * .01 + .1; return p;
  }
  // ---- the party
  if (t < 80.9) { D = { ricky: [-3.5, 10], mayor: [3, 9.5], bot0: [-10, 7], chill: [9.5, 8] }[n]; p.x = D[0] + Math.sin(t * 3 + k) * .7; p.z = D[1]; const s = Math.sin(t * 7.5 + k); p.armL = [-1.6 - s * 1.1, .4]; p.armR = [-1.6 + s * 1.1, .4]; p.roll = s * .1; p.y = Math.abs(Math.sin(t * 7.5 + k)) * .8; p.ry = Math.sin(t * 1.9 + k) * .5; if (inn(t, 78 + k * .4, 78.8 + k * .4)) p.ry += seg(t, 78 + k * .4, 78.8 + k * .4) * PI * 2; return p; }
  if (t < 87.7) { const cd = t >= 84.1, H1 = { ricky: [-22.6, 2.6], mayor: [-17.6, 2.6] }, C1 = { chill: [22.6, 2.6], bot0: [17.4, 2.6] }; D = (H1[n] || C1[n]); p.x = D[0]; p.z = D[1]; p.y = .2 + Math.sin(t * 2 + k) * .12; p.ry = D[0] < 0 ? .18 : -.18; if (H1[n]) { p.nod = -.18; p.tilt = Math.sin(t * 1.4 + k) * .1; p.armL = p.armR = [-1.9, .95]; } else { p.x += Math.sin(t * 46 + k) * .09; p.armL = p.armR = [-1.4 + Math.sin(t * 30) * .06, -.3]; p.roll = Math.sin(t * 40 + k) * .02; if (inn(t, 86, 87.7)) { p.y += Math.abs(Math.sin((t - 86) * 5 + k)) * 2.2; p.armL = p.armR = [-2.7, .5]; } } return p; }
  if (t < 93) { D = { ricky: [-10.5, 7], mayor: [-4, 11], bot0: [10.5, 7], chill: [5, 11.5] }[n]; p.x = D[0]; p.z = D[1]; p.ry = -D[0] * .05; p.y = pulse(t, T.cake, .4) * 1.6; if (t < T.cake) { p.nod = -.4; p.armL = p.armR = [-2.2, .5]; return p; } if (M) { p.ry = lerp(.2, 2.6, up(t, 90.6, 91.2)) * (1 - up(t, 92.3, 92.8)); if (t > 91) { const b = up(t, 91, 91.6); p.lean = -.22 * b + .45 * up(t, 91.65, 91.85) * (1 - up(t, 92.2, 92.6)); p.armL = p.armR = [-.4 * b, .7 * b]; } else cheerA(p, t, k); if (t > 92.4) cheerA(p, t, k); return p; } const s = Math.sin(t * 11); if (t < T.blow) { p.armL = p.armR = [-1.5, -.3 - s * .18]; p.y += Math.abs(Math.sin(t * 5.5 + k)) * .4; } else glad(p, n, t, k); return p; }
  if (t < 98.6) { D = { ricky: [4.6, 13], mayor: [-6, 12], bot0: [-12.5, 9], chill: [-1, 10] }[n]; p.x = D[0]; p.z = D[1]; p.ry = -D[0] * .02 + (R ? 1.2 : .3); if (t < T.boom) { if (R) { p.armR = [-1.55, .05]; p.lean = .1; if (t > 95.2) { p.armL = p.armR = [-2.4, -.35]; p.ry = .2; p.nod = .15; } } else p.armL = p.armR = t > 95.2 ? [-2.4, -.35] : [-.6 + Math.sin(t * 9 + k) * .3, .4]; } else { p.y = pulse(t, T.boom, .4) * 1.8; p.ry = 0; glad(p, n, t, k); } return p; }
  p.x = SEAT[n]; p.z = 7 - .6; p.y = C ? .6 : 1.75; p.ry = PI; p.sit = 1; if (C) p.legs = [-1.4, -1.4]; p.nod = -.12; p.look = Math.sin(t * .7 + k) * .12; const mt = t - T.movie; if (R || C) { const e = pulse((t + k) % 2.2, .2, .9); p.armR = [-.9 - e * 1.4, -.2]; p.armL = [-.85, -.1]; } else p.armL = p.armR = [-.6, .1]; const h2 = mt > 4.6 ? (mt - 4.6) % 3.2 : 0; if (h2 > 1.6 && h2 < 2.7) { p.armL = p.armR = [-2.7 + Math.sin(t * 12 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 9 + k)) * .4; } if (n === 'mayor' && t > 110) p.tilt = .2; if (R && t > 110) p.tilt = -.2; return p;
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const BP = [[-19, 9, -10.4], [-14.5, 6.5, 4], [-4, 6.5, .5], [19, 8, -10.4], [24, 9, -4.4]];
function flight(i, t) {   // the two thrown hammers: one goes straight at the shield, the other curls around behind
  if (t < T.throwT || t > T.hit + 1.0) return null; const u = clamp(seg(t, T.throwT, T.hit), 0, 1), A = V(-5.4, 9.5, i ? 5 : 8), B = i ? V(CAP[0] + 3.7, 7, CAP[1] - .5) : V(CAP[0] - 3.7, 7, CAP[1] + .5), M = i ? V(12, 24, -12) : V(3, 15, 15), v = A.multiplyScalar((1 - u) * (1 - u)).addScaledVector(M, 2 * u * (1 - u)).addScaledVector(B, u * u), w = seg(t, T.hit, T.hit + 1); let r = (1 - u) * PI * 6 * (i ? 1 : -1) + (i ? 1.25 : -1.25), s = 1 + Math.sin(u * PI / 2) * .75; if (w > 0) { v.x += (i ? 1 : -1) * w * 7; v.y += Math.sin(Math.min(1, w * 1.1) * PI) * 5 - w * 4; r += (i ? 1 : -1) * -w * 5; s *= 1 - up(t, T.hit + .7, T.hit + 1); } return { v, r, s };
}

// ============ state ============
const LOOK = { day: ['#fff4e4', 2.5, 3.0, .62, .45], storm: ['#ffb890', 2.1, 2.5, .44, .55], night: ['#b8c0ff', 1.1, 1.7, .32, .62] };
function state(t0) {
  const t = q(t0), st = shotAt(t0), pl = placeAt(t0), night = pl === 'night', mov = t0 >= 98.6, [kc, ki, sk, env, hl] = LOOK[pl];
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki * (mov ? .8 : 1); set.sky.softKey.intensity = sk * (mov ? .7 : 1); scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl * (mov ? .45 : 1));
  nsky.visible = moon.visible = night; Object.entries(SKY).forEach(([k, m]) => m.visible = k === pl); tiny.flag.userData.flag.rotation.y = Math.sin(t0 * 3) * .25; tiny.sign.visible = !night;
  MINI.forEach(g => { const u = g.userData; g.position.copy(N(u.x, u.z, u.y + Math.sin(t0 * .6 + u.i * 2) * 1.5)); });
  lights.forEach(l => l.visible = night); hot.root.visible = cold.root.visible = night; hot.set(t0); cold.set(t0); banner.visible = night && !mov; sofa.visible = screen.visible = mov; if (mov) screen.set(clamp(t0 - T.movie, 0, 99));
  { const u = clamp(seg(t0, T.cake - .6, T.cake), 0, 1); cake.visible = inn(t0, T.cake - .6, 93); cake.position.copy(N(0, -.5, 34 * (1 - u * u))); const b = pulse(t0, T.cake, .35) * .12; cake.scale.set(1 + b, 1 - b, 1 + b); cake.set(t0, 1 - up(t0, T.blow, T.blow + .2)); }
  cannon.visible = inn(t0, 93, 98.6); cannon.position.copy(N(10, 11)); cannon.tilt.position.y = 3 - pulse(t0, T.boom, .5) * 1.1; cannon.scale.setScalar(1 + (inn(t0, 95.4, T.boom) ? Math.sin(t0 * 40) * .012 * seg(t0, 95.4, T.boom) : 0));
  const poses = {}; Object.entries(ACT).forEach(([n, a]) => { const p = poses[n] = actorPose(n, t), w = W3(p); a.f.pose({ ...w, blink: p.blink || (blink(t, a.k) && a.type === 'fig') }); a.f.root.updateMatrixWorld(true); });
  MY.forEach(n => { const p = poses[n], h = ham[n], R = n === 'ricky'; h.rotation.x = -PI - (p.armR ? p.armR[0] : 0) + (p.swing || 0); let s = up(t, 29.4, 29.9) * (1 - up(t, 48.1, 48.4)); if (R && t >= 48.4) s = up(t, T.pick[0] - .15, T.pick[0] + .1) * (t < T.throwT ? 1 : 0) * (1 + pulse(t, T.pick[0], .4) * .4); h.visible = s > .01; h.scale.setScalar(Math.max(.01, s)); });
  { const p = poses.ricky, s = up(t, T.pick[1] - .15, T.pick[1] + .1) * (t < T.throwT ? 1 : 0) * (1 + pulse(t, T.pick[1], .4) * .4); banH.rotation.x = -PI - p.armL[0]; banH.visible = s > .01; banH.scale.setScalar(Math.max(.01, s)); }
  fly.forEach((g, i) => { const f = flight(i, t0); g.visible = !!f; if (f) { g.position.copy(Nc(f.v.x, f.v.y, f.v.z)); g.rotation.set(0, 0, f.r); g.scale.setScalar(Math.max(.01, f.s)); } });
  { // the shield: on his arm, bouncing around, or knocked away
    const c = ACT.cap.f, hand = c.arms[1].hand.getWorldPosition(V()), held = hand.clone().add(V(-1.1, .3, 1)); shield.visible = c.root.visible; const [a, b] = T.shield; shield.rotation.order = 'YXZ';
    if (t0 < a || (t0 >= b && t0 < T.hit)) { shield.position.copy(held); shield.rotation.set(0, -EAST + .3, 0); }
    else if (t0 < b) { const ts = [a, ...T.bounce, b], ps = [held, ...BP.map(v => Nc(...v)), held]; let j = 0; while (j < ts.length - 2 && t0 >= ts[j + 1]) j++; const u = clamp(seg(t0, ts[j], ts[j + 1]), 0, 1); shield.position.copy(ps[j]).lerp(ps[j + 1], u); shield.position.y += Math.sin(u * PI) * 1.5; shield.rotation.set(-.9 + Math.sin(t0 * 9) * .3, Math.sin(t0 * 5) * .4, t0 * 22); }
    else { const u = clamp(seg(t0, T.hit, T.hit + 1.2), 0, 1); shield.position.copy(Nc(CAP[0] - 1 + u * 3, .5 + (1 - u) * 6 + Math.sin(u * PI) * 11, CAP[1] + 2 + u * 5)); shield.rotation.set(-u * PI * 4.5, 0, u * 7); if (t0 > T.ban + .3) shield.visible = t0 < 72.4; }
    shield.scale.setScalar(1); if (t0 >= T.hit && t0 < 72.4) shield.visible = true; }
  corn.forEach((c, i) => { c.visible = mov; const x = SEAT[['ricky', 'chill'][i]]; c.position.copy(N(x - (i ? 0 : 0), i ? 3.4 : 2.35, i ? 2.9 : 3.4)); c.scale.setScalar(i ? 1 : .8); });
  const f = (a, d) => { const u = seg(t0, a, a + d); return u > 0 && u < 1 ? 1 - u : 0; }; const boomL = f(T.boom, .8), hitL = f(T.hit, .7), cd = inn(t0, T.cake, T.blow) ? 1 : 0;
  fxLight.color.set(mov ? '#9ac8ff' : cd ? '#ffb860' : '#ffe0a0'); fxLight.position.copy(mov ? Nc(0, 11, -4) : cd ? Nc(0, 15, 8) : hitL ? Nc(CAP[0], 11, 12) : Nc(4, 16, 12)); fxLight.intensity = mov ? 190 * (1 + .18 * Math.sin(t0 * 7) + .1 * Math.sin(t0 * 17)) : cd ? 70 * (1 + .08 * Math.sin(t0 * 19)) : 260 * Math.max(boomL, hitL);
  const cf = t0 < 74.6 ? T.cheer : 75; confetti.update(t0, cf, (t0 >= T.cheer && t0 < 80.9), N(0, 4, 0));
  blast.update(t0, T.boom, 98.6, Nc(6.8, 9.2, 11), V(-.42, .95, -.12));
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.chill + .9, N(-1, 6, .5), 12, '#e8e8e8', 1.1); HS.forEach((h, i) => { pf(T.hack + .8 + i * .25, N(h[0], h[1], .5), 9, '#d8c8a8', 1); pf([HT.mayor, HT.ricky, HT.bot0][i], N(h[0], h[1], 6), 12, '#ffd23a', 1); });
  RS.forEach((h, i) => pf(RK[i], N(h[0], h[1], 6), 12, i % 2 ? '#ffd23a' : '#e8e8e8', 1.1)); pf(T.cap, N(CAP[0], CAP[1], .5), 30, '#d8c8a8', 2); T.bounce.forEach((b, i) => pf(b, Nc(...BP[i]), 9, '#ffd23a', .9));
  pf(T.hit, N(CAP[0], CAP[1] + 2, 7), 26, '#ffd23a', 1.7); pf(T.ban, N(CAP[0], CAP[1], 1), 16, '#e8e8e8', 1.2); pf(T.cake, N(0, 7, .5), 26, '#ffd8e8', 1.8); pf(T.blow + .1, N(0, 0, 13), 12, '#d8d8e0', .7); pf(T.boom, Nc(7, 10, 11), 20, '#ffffff', 1.3);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 8.2)); pos = Nc(-20, 56, 118).lerp(Nc(1, 13, 43), w); look = Nc(0, 6, -6).lerp(Nc(0, 8, 0), w); span = 70; focus = Nc(0, 4, 6); aper = 5; break; }
    case 'tiny': pos = L(Nc(30, 32, 64), Nc(20, 15, 47)); look = L(Nc(2, 2, -4), Nc(4, 4, 0)); fov = 48; focus = Nc(2, 4, 2); aper = 4; span = 60; break;
    case 'three': pos = L(Nc(0, 7.5, 30), Nc(0, 6.6, 26)); look = Nc(0, 5.8, 6); focus = Nc(0, 5, 9); aper = 9; break;
    case 'bday': pos = L(Nc(4, 6, 31), Nc(0, 6.5, 25)); look = Nc(0, 6.4, 6); focus = Nc(0, 5, 10); aper = 9; break;
    case 'alarm': pos = L(Nc(6, 8, 33), Nc(9, 7, 28)); look = Nc(-8, 6, 2); fov = 48; focus = Nc(-8, 5, 5); aper = 8; shake = .12; break;
    case 'chill': pos = L(Nc(0, 8, 34), Nc(1, 6, 24)); look = L(Nc(-6, 9, 0), Nc(-3.4, 5.4, 5)); fov = 46; focus = Nc(-2, 5, 6); aper = 9; break;
    case 'hackers': pos = L(Nc(4, 11, 40), Nc(6, 9, 35)); look = L(Nc(5, 7, 2), Nc(6, 7, 1)); fov = 48; focus = Nc(5, 5, 5); aper = 7; span = 56; shake = sk(T.hbonk, .25, .4); break;
    case 'robots': pos = L(Nc(8, 10, 42), Nc(6, 9, 36)); look = L(Nc(10, 5, 2), Nc(5, 6, 3)); fov = 48; focus = Nc(7, 5, 5); aper = 7; span = 56; shake = sk(T.bbonk.slice(0, 3), .25, .4) || .06; break;
    case 'spin': pos = L(Nc(12, 8, 33), Nc(8, 10, 36)); look = L(Nc(13, 6, 2), Nc(4, 6, 2)); fov = 48; focus = Nc(12, 5, 3); aper = 7; shake = sk(T.bbonk.slice(3), .25, .5); break;
    case 'cap': pos = L(Nc(4, 5, 34), Nc(10, 4.4, 25)); look = L(Nc(12, 10, 0), Nc(14.6, 7.2, 2)); fov = 48; focus = Nc(15, 6, 3); aper = 8; shake = sk([T.cap], .5, 1); break;
    case 'shield': pos = L(Nc(2, 15, 46), Nc(2, 13, 42)); look = Nc(0, 6, 0); fov = 50; focus = Nc(0, 6, 2); aper = 5; span = 60; shake = sk(T.bounce, .2, .5); break;
    case 'pick': pos = L(Nc(-1, 5.5, 31), Nc(-4, 4.8, 24.5)); look = L(Nc(-6, 7.4, 6), Nc(-5.8, 8.6, 6)); fov = 48; focus = Nc(-6, 6, 8); aper = 9; shake = sk(T.pick, .25, .4); break;
    case 'aim': pos = L(Nc(-17, 8.5, 24), Nc(-15, 8, 21)); look = L(Nc(2, 7.5, 4), Nc(3, 7.5, 4)); fov = 50; focus = L(Nc(-6, 6, 8), Nc(4, 7, 5)); aper = 6; span = 56; break;
    case 'hit': pos = L(Nc(5, 9, 42), Nc(11, 8, 33)); look = L(Nc(5, 10, 2), Nc(14, 8, 2)); fov = 50; focus = Nc(12, 7, 3); aper = 6; span = 58; shake = sk([T.hit], .6, 1.4); break;
    case 'banned': pos = L(Nc(9, 8, 40), Nc(8, 8, 42)); look = L(Nc(15, 9, 0), Nc(24, 24, -20)); fov = 52; focus = Nc(16, 7, 2); aper = 5; span = 60; break;
    case 'saved': pos = L(Nc(-4, 9, 36), Nc(-5, 8, 32)); look = Nc(-7, 6.6, 3); fov = 48; focus = Nc(-7, 5, 5); aper = 7; break;
    case 'party': pos = L(Nc(2, 26, 62), Nc(0, 10, 41)); look = L(Nc(0, 6, -2), Nc(0, 8, 0)); fov = 50; focus = Nc(0, 5, 8); aper = 5; span = 60; break;
    case 'hot': pos = L(Nc(-17, 13, 27), Nc(-18.5, 12, 23)); look = Nc(-20, 4.6, 2); fov = 44; focus = Nc(-20, 5, 3); aper = 9; break;
    case 'cold': pos = L(Nc(17, 13, 27), Nc(18.5, 12, 23)); look = Nc(20, 5, 2); fov = 44; focus = Nc(20, 5, 3); aper = 9; break;
    case 'cake': pos = L(Nc(-3, 11, 45), Nc(1, 11, 38)); look = L(Nc(0, 10, 0), Nc(0, 8.4, 0)); fov = 48; focus = Nc(0, 7, 6); aper = 6; shake = sk([T.cake], .4, .7); break;
    case 'cannon': { const w = up(t, T.boom - .1, T.boom + .9); pos = Nc(3, 7, 35).lerp(Nc(1, 9, 50), w); look = Nc(4, 6.4, 8).lerp(Nc(-1, 13, 0), w); fov = 48; focus = Nc(3, 6, 11); aper = 6; span = 58; shake = sk([T.boom], .6, 1.4); break; }
    case 'movA': pos = L(Nc(0, 11, 34), Nc(0, 10, 27)); look = Nc(0, 9.4, -8); fov = 48; focus = Nc(0, 9, -2); aper = 5; break;
    case 'movB': pos = L(Nc(-3, 6.4, -6.2), Nc(3, 6.4, -6.2)); look = Nc(0, 5.2, 7); fov = 58; focus = Nc(0, 5, 6); aper = 7; break;
    case 'fin': pos = L(Nc(0, 11, 30), Nc(0, 27, 62)); look = L(Nc(0, 9.4, -8), Nc(0, 10, -8)); fov = 50; focus = Nc(0, 8, 0); aper = 4; span = 62; break;
    case 'endcard': pos = Nc(0, 27, 62).lerp(Nc(0, 42, 92), eio(u)); look = Nc(0, 10, -8).lerp(Nc(0, 10, -12), eio(u)); fov = 50; focus = Nc(0, 6, 0); aper = 4; span = 70; break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 22', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const headOf = (n, dy = 9.4) => ACT[n].f.root.position.clone().add(V(0, dy, 0));
const heart = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.6, y - r * .2, x - r * .8, y - r * 1.3, x, y - r * .4); g.bezierCurveTo(x + r * .8, y - r * 1.3, x + r * 1.6, y - r * .2, x, y + r); g.fill(); };
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  if (inn(t, T.alarm, 30.4)) { g.fillStyle = `rgba(255,30,30,${.13 + .13 * Math.sin((t - T.alarm) * 10)})`; g.fillRect(0, 0, W, H); }
  T.hbonk.forEach(x => flash(x, .15, '255,240,200', .35)); flash(T.cap, .3, '255,240,200', .5); flash(T.hit, .5, '255,255,255', .95); flash(T.boom, .4, '255,240,200', .8); [26.4, 72.4, 74.6].forEach(x => flash(x, .4, x === 74.6 ? '10,12,30' : '255,255,255', .8));
  [['ricky', 'Mayor Ricky', 11.4, '#1d6fd6'], ['mayor', 'The Normal Mayor', 12.8, '#6b3fa0'], ['bot0', 'The Robot Mayor', 11.4, '#1f8fb0']].forEach(([n, l, d, c], i) => nameTag(t, T.names[i], 20.7, l, headOf(n, d), c));
  nameTag(t, 33.7, 35.7, 'Chill Bro', headOf('chill', 9.6), '#8a5a33'); nameTag(t, 37.0, 38.0, 'Hackers', headOf('h1', 9.6), '#1b1b22'); nameTag(t, 42.0, 43.1, 'Angry robots', headOf('r1', 10), '#7a2a2a'); nameTag(t, 51.6, 53.8, 'Captain America', headOf('cap', 12.2), '#1d4fa8');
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
  stamp(t, 12.6, 14.9, 'ONLY 3 PEOPLE!', '#1d6fd6', 960, 190); stamp(t, T.bday + .2, 26.2, 'HAPPY BIRTHDAY!', '#a83fd0', 1080, 180);
  burst(t, T.alarm + .1, 1480, 260, 'ALARM!', '#ff9a9a', 1.4); burst(t, T.chill + .9, 1420, 330, 'TA-DA!', '#7dff7a', .9); T.hbonk.forEach((x, i) => burst(t, x, [980, 1240, 1340][i], [300, 340, 250][i], 'BONK!', '#ffd23a', .65)); [0, 1, 2].forEach(i => burst(t, T.bbonk[i], [1080, 1240, 1380][i], [330, 250, 360][i], ['CLANG!', 'BONK!', 'CRASH!'][i], '#ffd23a', .65)); burst(t, T.bbonk[3], 1180, 280, 'SPIN!', '#7ff0ff', .7); burst(t, T.bbonk[4], 1460, 320, 'WHACK!', '#7ff0ff', .7);
  burst(t, T.cap, 620, 330, 'BOOM!', '#ffae2a', 1); stamp(t, 50.6, 53.4, 'FINAL THREAT!', '#b3121b', 940, 170); T.bounce.forEach((x, i) => burst(t, x, [380, 520, 700, 1480, 1540][i], [250, 420, 360, 260, 430][i], ['CLANG!', 'OOF!', 'OUCH!', 'PING!', 'DING!'][i], i === 1 || i === 2 ? '#ff9a9a' : '#d8e8ff', .55));
  burst(t, T.pick[0], 1420, 330, 'MAYOR!', '#ffd23a', 1.1); burst(t, T.pick[1], 480, 330, 'BAN!', '#ff9a9a', 1.1); stamp(t, 64.2, 66.8, 'TWO HAMMERS!', '#d99a10', 960, 170); burst(t, T.hit, 960, 300, 'BONK!', '#ffd23a', 1.4); burst(t, T.hit + .1, 1500, 330, 'BONK!', '#ff9a9a', 1.3); stamp(t, T.ban + .1, 72.35, 'BANNED FOR GOOD!', '#e4231b', 1180, 230); stamp(t, T.cheer + .2, 74.5, 'SERVER SAVED!', '#2fbf4a', 980, 170);
  stamp(t, 77.4, 80.6, 'VICTORY PARTY!', '#a83fd0', 1020, 160); burst(t, 82.3, 1500, 260, 'AHHH!', '#ffc890', 1.5); burst(t, 85.6, 420, 270, 'BRRRR!', '#d8f0ff', 1.5); burst(t, T.cake, 430, 330, 'WOW!', '#ff9ac0', 1); burst(t, T.blow, 1450, 260, 'WHOOSH!', '#d8f0ff', .9);
  ['3', '2', '1'].forEach((x, i) => bigWord(t, 95.1 + i * .54, .52, x, '#ffd23a')); burst(t, T.boom, 1240, 330, 'BOOM!', '#ffae2a', 1.2);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 23!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); const W0 = (a, b) => { for (let x = a; x < b; x += .26) A('step', x, { v: .6 }); };
  T.names.forEach(x => { A('ding', x, { v: .6 }); A('boing', x + .1, { v: .4 }); }); A('stamp', 12.6, { v: .7 }); A('stamp', T.bday + .2); A('cheer', T.bday, { d: 2.6, v: .5 }); A('firework', 24.4, { v: .4 });
  A('alarm', T.alarm, { d: 3.2, v: .7 }); [0, .12, .24].forEach(x => A('shing', 29.5 + x, { v: .5 })); A('whoosh', T.chill + .1); A('thud', T.chill + .9); A('meow', 33.8, { v: .8 });
  [0, 1, 2].forEach(i => { A('whoosh', T.hack + i * .25, { v: .5 }); A('thud', T.hack + .8 + i * .25, { v: .5 }); }); A('creep', 36, { d: 1.8, v: .5 }); [...T.hbonk, ...T.bbonk.slice(0, 3)].forEach(x => { A('whoosh', x - .22, { v: .6 }); A('bonk', x); A('fall', x + .1, { v: .35 }); }); W0(37.3, 39.2);
  A('march', T.bots, { d: 2.6, v: .9 }); for (let k = 0; k < 5; k++) A('clunk', 41 + k * .4, { v: .6 }); T.bbonk.slice(0, 3).forEach(x => A('clang', x, { v: .6 })); A('propeller', 44.4, { d: 2.4, v: .9 }); T.bbonk.slice(3).forEach(x => { A('thwack', x); A('clang', x, { v: .7 }); A('fall', x + .1, { v: .35 }); }); A('cheer', T.win, { d: 1.7, v: .5 });
  A('sting', 48.8); A('fall', T.cap - .8, { v: .5 }); A('boom', T.cap); A('stamp', 50.6); A('shing', 52.4, { v: .5 }); A('whoosh', T.shield[0]); T.bounce.forEach((x, i) => { A('clang', x, { v: .9 }); if (i === 1 || i === 2) A('bonk', x, { v: .7 }); A('whoosh', x + .2, { v: .5 }); }); A('clang', T.shield[1], { v: .5 }); A('sad', 57.4, { v: .3 });
  A('shing', T.pick[0]); A('horn', T.pick[0] + .05, { v: .5 }); A('shing', T.pick[1]); A('horn', T.pick[1] + .05, { v: .7 }); A('power', 64, { d: 2.9, v: .7 }); A('stamp', 64.2, { v: .7 }); A('whoosh', T.throwT); A('whoosh', T.throwT + .1); A('propeller', T.throwT, { d: 1.15, v: .9 }); A('bonk', T.hit); A('bonk', T.hit + .09); A('boom', T.hit); A('clang', T.hit); A('dizzy', 69, { d: 1.8, v: .6 }); A('clang', 69.4, { v: .5 }); A('stamp', T.ban + .1); A('jet', T.ban, { d: 1.4, v: .6 }); A('fall', T.ban + .1, { v: .5 }); A('cheer', T.cheer, { d: 2.2, v: .7 });
  A('stamp', 77.4); A('cheer', 75, { d: 4, v: .5 }); [75.2, 76.6, 78, 79.6].forEach(x => A('firework', x, { v: .45 })); A('bubble', 80.9, { d: 3.2, v: .9 }); A('splash', 81.2, { v: .6 }); A('splash', 84.3); A('glass', 84.7, { v: .5 }); A('rattle', 85.4, { v: .7 }); A('rattle', 86.0, { v: .6 }); A('splash', 86.4, { v: .6 }); A('splash', 87.0, { v: .6 });
  A('fall', T.cake - 1.2, { v: .3 }); A('thud', T.cake); A('splat', T.cake, { v: .5 }); A('shimmer', T.cake + .3, { v: .8 }); [0, .4, .8, 1.2, 1.6, 2].forEach(x => A('clack', 89.2 + x, { v: .5 })); A('wind', T.blow - .3, { d: 1, v: 1.6 }); A('cheer', T.blow + .5, { d: 1.4, v: .6 });
  A('crackle', T.fuse, { d: T.boom - T.fuse, v: .9 }); [0, 1, 2].forEach(i => A('ding', 95.1 + i * .54, { v: .9 })); A('boom', T.boom); A('firework', T.boom + .1); A('firework', T.boom + .5, { v: .8 }); A('cheer', T.boom + .3, { d: 1.9, v: .8 }); A('horn', T.boom + .2, { v: .5 });
  A('lamp', 98.8); A('motor', 99, { d: 5, v: .3 }); [0, .8, 1.6].forEach(x => A('ding', T.movie + x, { v: .5 })); for (let x = 101; x < 113; x += .9) A('clack', x + (x * 7 % 1) * .3, { v: .22 }); for (let k = 0; k < 3; k++) { const b = T.movie + 4.6 + 1.6 + k * 3.2; A('bonk', b, { v: .5 }); A('cheer', b + .1, { d: 1.1, v: .4 }); } A('crickets', 107, { d: 12, v: .7 }); A('firework', 112, { v: .3 }); A('meow', 112.4, { v: .4 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
