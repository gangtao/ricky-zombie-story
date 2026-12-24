// The King Phantom — season 24 of a brick toy film of a story by Ricky (8)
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
import { makePortal } from './figs7.js';
import { makeMoo, makeSnake } from './figs9.js';
import { makeGoku } from './figs10.js';
import { makeOPM, makeShield, makeBigBeam } from './figs11.js';
import { makeBot } from './figs12.js';
import { makeNightSky } from './figs13.js';
import { makeMayor, makeSash, makeTopHat, makeBatman, makeWeb } from './figs14m.js';
import { makeHammer, makeGohan } from './figs15c.js';
import { VILLAGER, DRAGON, WATER, FUSION, addNose, addHorns } from './figs16c.js';
import { makeLights, PLAYERS } from './figs17c.js';
import { makeAuraFx, makePetBed } from './figs18.js';
import { makePlush, CHILL, makeMoon } from './figs19.js';
import { makeMiniServer } from './figs20.js';
import { NORMAL, makeSky } from './figs21.js';
import { makeShieldSoldier, makeCannon, makeConfettiBlast, makeBanner, makePopcorn } from './figs22.js';
import { makeHub, makeTurret, PARK, NEO, makeObby, makeObbyDock, makeBridge, makeGiantTower, makeTeleporter } from './figs23.js';
import { makePhantom, makePhantomRay, makeCatcher, makeSkyDeck, makeCorner, makePlaza, makeStatue, makeFusion, makeGiantCake, makeSmallCake, makeMovie } from './figs24.js';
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
const DESK = scene.children.filter(o => { let l = false; o.traverse(m => l ||= m.isLight || m.isCamera); return !l; });   // the real desk far below, hidden while we are in the servers
// Every place is its own set at the same spot; only the one we are in is visible.
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const HERE = { day: 'home', night: 'plaza' };
const SETS = {}; for (const k of ['home', 'corner', 'obby', 'sky', 'plaza']) { SETS[k] = new THREE.Group(); scene.add(SETS[k]); }
const put = (k, m, x, z, y = 0) => { const o = m.root || m; o.position.copy(N(x, z, y)); SETS[k].add(o); return m; };
const nsky = makeNightSky(318); nsky.position.copy(N(0, 0)); scene.add(nsky);
const SKY = { day: makeSky(316, [[0, '#2f86e0'], [.45, '#8fd0ff'], [.55, '#e8f6ff'], [1, '#6a9ad0']], 26), corner: makeSky(316, [[0, '#5a4ad0'], [.4, '#c88af0'], [.53, '#ffd0e8'], [1, '#8a6ac0']], 16), obby: makeSky(316, [[0, '#0c0824'], [.45, '#2a1a5a'], [.55, '#3a2472'], [1, '#07040f']], 0, 700), sky: makeSky(316, [[0, '#2a3fa8'], [.38, '#7a86e0'], [.5, '#ffb890'], [.58, '#ffe0c0'], [1, '#8a9ad8']], 0) };
SKY.plaza = SKY.day; new Set(Object.values(SKY)).forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
// home: the hub from last season, with the tower and the machine
const hub = put('home', makeHub(), 0, -6), tower = put('home', makeGiantTower(), 28, -15), MX = -15, MZ = -4, machine = put('home', makeTeleporter(), MX, MZ); put('home', makeObbyDock(), 92, -6); put('home', makeBridge(), 52, -6);
const mini = k => [[-104, -84, 24, '#a08a6c', '#7a7f86', '#6b4a2a'], [-40, -124, 40, '#8fd48a', '#ffd0dc', '#ff7a98'], [46, -124, 44, '#262c3e', '#2a3148', '#2ad4ff'], [118, -90, 34, '#eef4fa', '#d8b088', '#c91a09']].map(([x, z, y, a, b, c], i) => { const g = makeMiniServer(a, b, c); g.userData = { x, z, y, i }; g.rotation.y = i * .5 - .7; g.scale.setScalar(1.2); SETS[k].add(g); return g; });
const MINI = [...mini('home'), ...mini('plaza')];
put('corner', makeCorner(), 0, -4);
put('obby', makeObby(), 0, 0); const arch = put('obby', makeArch(22, 12, 'FINISH'), 0, 4.6); arch.rotation.y = -PI / 2;
// high in the sky
put('sky', makeSkyDeck(), 0, 0); const ray = put('sky', makePhantomRay(), -13, 1), turrets = [[-30, -9], [-3, -13], [-33, 7]].map(([x, z], i) => put('sky', makeTurret(['#2ad4ff', '#ff4ad8', '#2ad4ff'][i]), x, z));
const king = makePhantom(true), small = [0, 1, 2, 3, 4].map(() => makePhantom()), catcher = makeCatcher(); [king, ...small, catcher].forEach(o => scene.add(o.root));
// the plaza
put('plaza', makePlaza(), 0, -6); const SX = -24, SZ = -27, statue = put('plaza', makeStatue(), SX, SZ);
const moon = put('plaza', makeMoon(12), -80, -190, 100), banner = put('plaza', makeBanner(), 0, -13, 33), cake = put('plaza', makeGiantCake(), 0, -4), cake2 = put('plaza', makeSmallCake(), 25, 9), movie = put('plaza', makeMovie(), 17, -16, 19);
const CAN = [[-22, 7, .25], [0, 3, 0], [22, 7, -.25]], cannons = CAN.map(([x, z, r]) => { const c = put('plaza', makeCannon(), x, z); c.tilt.rotation.z = r; return c; });
const POLE = [[-46, -12], [-16, -15], [16, -15], [46, -12], [-46, 24], [46, 24]], lights = [[0, 1], [1, 2], [2, 3], [0, 4], [3, 5]].map(([a, b]) => { const l = makeLights(14); l.set(Nc(POLE[a][0], 17, POLE[a][1]), Nc(POLE[b][0], 17, POLE[b][1])); SETS.plaza.add(l); return l; });
POLE.forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(.6, 17, .6), plastic('#d8d2c4')); p.position.copy(N(x, z, 8.5)); SETS.plaza.add(p); lights.push(p); });
const BC = ['#1d6fd6', '#6b3fa0', '#1f9fb8', '#1f8f8a', '#a87443', '#7a8088', '#f4f4f1', '#2fbf4a', '#f2cd37', '#6b3fa0', '#ff7a1a', '#c91a09'], bedAt = i => [17 + (i % 6 - 2.5) * 7.6, i < 6 ? 14 : -.5], beds = BC.map((c, i) => { const b = makePetBed(c, 5.4, 11), [x, z] = bedAt(i); put('plaza', b, x, z); b.rotation.y = PI; return b; });
const GX = 22, GZ = -9, GS = 1.7, GR = -.72, giant = makeFusion(); scene.add(giant.root);
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);


// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); const h = makeTopHat(); h.position.y = 2; f.head.add(h); f.body.add(makeSash()); reg('ricky', f); }
reg('mayor', makeMayor()); { const f = makeBot(); const h = makeTopHat(); h.position.y = 2; f.head.add(h); f.body.add(makeSash()); reg('bot0', f); }
reg('steve', makeFig(CAST.steve)); reg('chill', makePlush(CHILL), 'plush'); reg('toast', makeDragon(), 'plush'); reg('moo', makeMoo(.24), 'moo'); reg('snaky', makeSnake(), 'snake');
reg('opm', makeOPM()); reg('gohan', makeGohan()); reg('goku', makeGoku()); reg('spider', makeFig(CAST.spider));
reg('iron', makeIron()); reg('cap', makeShieldSoldier()); reg('bat', makeBatman());
const CREW = ['ricky', 'steve', 'chill', 'toast', 'moo', 'snaky'], TRIO = ['ricky', 'mayor', 'bot0'], SQUAD = ['toast', 'chill', 'ricky', 'steve', 'opm', 'gohan', 'goku'], BAD = ['iron', 'cap', 'bat'], SLEEP = ['ricky', 'mayor', 'bot0', 'steve', 'chill', 'toast', 'moo', 'snaky', 'opm', 'gohan', 'goku', 'spider'];
const FOLK = [VILLAGER, DRAGON, WATER, FUSION, NORMAL[0], NORMAL[1], NORMAL[2], NORMAL[3], PLAYERS[1], PLAYERS[2]]; FOLK.forEach((s, i) => { const f = makeFig(s); if (i === 0) addNose(f); if (i === 1) addHorns(f); reg('f' + i, f, 'fig', { i }); });
// things they hold
const hammers = TRIO.map(n => { const h = makeHammer(); ACT[n].f.arms[1].hand.add(h); return h; });
const shield = makeShield(); shield.scale.setScalar(1.5); shield.position.set(0, -.3, .7); ACT.steve.f.arms[0].hand.add(shield); const flyShield = makeShield(); flyShield.scale.setScalar(1.7); scene.add(flyShield); const goldAura = makeAuraFx('#ffd23a', 3.2); scene.add(goldAura);
const POPN = ['ricky', 'steve', 'chill', 'goku'], popcorn = POPN.map(() => { const p = makePopcorn(); scene.add(p); return p; });
const auras = ['ricky', 'mayor', 'bot0', 'steve', 'chill', 'spider'].map(n => { const a = makeAuraFx('#ffd23a', 3); scene.add(a); a.userData.n = n; return a; });
const BM = { a: '#5affd0', b: '#2ad4ff', c: '#ff4ad8', d: '#2ad4ff', bad: '#c04cff', bad2: '#c04cff', ice: '#7fe4ff', fire: '#ff7a1a', gold: '#ffd23a', gold2: '#ffd23a', gold3: '#ffd23a', toast: '#ff5a1a', opm: '#ffe04a', gohan: '#b35cff', goku: '#4a9aff', pop: '#7dff7a' };
const beams = Object.fromEntries(Object.entries(BM).map(([k, c]) => { const b = makeBigBeam(c, ['ice', 'fire', 'a', 'toast', 'opm', 'gohan', 'goku'].includes(k) ? 1.1 : .7); scene.add(b); return [k, b]; }));
const webs = [0, 1].map(() => { const w = makeWeb(); w.scale.set(3, 1, 3); scene.add(w); return w; });
const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), glow('#fff4d0', 3)), orbs = new THREE.Mesh(new THREE.SphereGeometry(1.5, 28, 18), new THREE.MeshBasicMaterial({ color: '#c08aff', transparent: true, opacity: .4, depthWrite: false, blending: THREE.AdditiveBlending })); orb.add(orbs); scene.add(orb);
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const blasts = [0, 1, 2].map(() => makeConfettiBlast(scene, 520));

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
const hop = (p, t, L, t0, r, dx = 0, dz = 0) => { const n = L.length, u = clamp((t - t0) / r, 0, n - 1.001), i = Math.floor(u), f = u - i, a = L[i], b = L[i + 1], w = t < t0 ? 0 : ss(clamp((f - .3) / .62, 0, 1)); let mx = 0; if (L === NEO && i === 1) mx = 3 * Math.sin(w * PI); p.x = lerp(a[0], b[0], w) + mx + dx; p.z = lerp(a[2], b[2], w) + dz; p.y = lerp(a[1], b[1], w) + Math.sin(w * PI) * 4; p.ry = Math.atan2(b[0] - a[0], b[2] - a[2]); if (w > 0 && w < 1) { p.armL = p.armR = [-2.4, .5]; p.legs = [.6, -.6]; } return p; };
const aim = (p, a = -1.5) => { p.armL = [a, -.12]; p.armR = [a, -.12]; return p; };
const scared = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.x += Math.sin(t * 38 + k) * .07; p.look = Math.sin(t * 7 + k) * .35; return p; };
const dance = (p, t, k) => { const s = Math.sin(t * 7.5 + k); p.armL = [-1.6 - s * 1.1, .4]; p.armR = [-1.6 + s * 1.1, .4]; p.roll = s * .1; p.y = Math.abs(s) * .8; p.ry += Math.sin(t * 2 + k) * .4; return p; };
const walkTo = (p, t, k, A, D, a, b) => { const u = clamp(seg(t, a, b), 0, 1); p.x = lerp(A[0], D[0], u); p.z = lerp(A[1], D[1], u); if (u > 0 && u < 1) { walkA(p, t, k); p.ry = faceTo(A[0], A[1], ...D); if (ACT_T(k) !== 'fig') p.y = Math.abs(Math.sin(t * 9 + k)) * .7; } return u; };
const ACT_T = k => Object.values(ACT)[k].type;
const SKYP = { ricky: [-13, 7.5], steve: [-22, 9], chill: [-6, 12], toast: [-25, 2], moo: [-31, 14], snaky: [-14, 15], mayor: [-20, 14], bot0: [-1, 7] };
const FIGHT = { ricky: [-9, 9], steve: [2, 7], chill: [-5, 14], toast: [-22, 13], moo: [-37, 15], snaky: [-31, 19], mayor: [-16, 5], bot0: [-2, 1], spider: [-10, 1], opm: [-27, 7], gohan: [-34, 8], goku: [-22, 2] };
const WAIT = { chill: [-14, 1], ricky: [-20, 3], steve: [-26, 1], mayor: [-32, 5], bot0: [-17, -6], spider: [-23, -6], goku: [-29, -5], opm: [-38, 2], gohan: [-36, -5], toast: [-44, 1], moo: [-39, 9], snaky: [-31, 12] };
const LINE = i => [-33 + i * 6.3, 13 - Math.abs(i - 3) * .9];
const SEAT = i => [17 + (i % 6 - 2.5) * 6 + (i > 11 ? 3 : 0), [2, 9, 16][Math.floor(i / 6)]];
const PARTY = i => [-38 + (i % 9) * 9.2 + (Math.floor(i / 9) % 2) * 4, [16, 8, 0][Math.floor(i / 9)]];

function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, pl = placeAt(t), folk = A.i !== undefined, idx = CREW.indexOf(n), bad = BAD.indexOf(n), all = Object.keys(ACT).filter(x => !BAD.includes(x)), j = all.indexOf(n);
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0 }; p.look = Math.sin(t * .9 + k * 2) * .25;
  if (bad >= 0) {   // the three heroes who fuse
    if (pl !== 'plaza' || t < L.v14 - .7) return OFF; const X = [13, 22, 31][bad], Z = [-3, -6, -3][bad]; p.x = X; p.z = Z; p.ry = -.5;
    if (t < T.fuse - .9) { const u = clamp(seg(t, L.v14 - .4 + bad * .2, L.v14 + .3 + bad * .2), 0, 1); p.y = (1 - u * u) * 34; if (u >= 1) { p.armL = p.armR = [-.5, .95]; if (t > L.v14 + .7 + bad * .6 && t < L.v14 + 1.6 + bad * .6) p.armR = [-2.8, .3]; } return p; }
    if (t < T.fuse + .35) { const u = up(t, T.fuse - .9, T.fuse + .3); const a = u * 5 + bad * 2.1, r = 9 * (1 - u); p.x = lerp(X, GX + Math.cos(a) * r, Math.min(1, u * 3)); p.z = lerp(Z, GZ + Math.sin(a) * r, Math.min(1, u * 3)); p.y = u * 10; p.ry = a * 2; p.scale = 1 - u * .6; p.armL = p.armR = [-2.6, .5]; return p; }
    if (t < T.boom + .15) return OFF; { const s = t - T.boom - .15, u = clamp(s / 1.0, 0, 1), D = [[10, 9], [22, 14], [33, 8]][bad]; if (u < 1) { const v = arc(V(GX, 14, GZ), V(D[0], 0, D[1]), u, 12); p.x = v.x; p.y = v.y; p.z = v.z; p.roll = u * PI * 4; p.armL = p.armR = [-2.5, .8]; return p; } p.x = D[0]; p.z = D[1]; if (s < 1.9) { p.tilt = Math.sin(t * 7 + k) * .35; p.look = Math.sin(t * 5 + k) * .5; p.armL = p.armR = [-.9, .8]; p.roll = Math.sin(t * 6 + k) * .08; return p; } p.x += (s - 1.9) * 26; if (p.x > 58) return OFF; p.ry = PI / 2; walkA(p, t, k, .8, 18); p.armL = p.armR = [-2.7 + Math.sin(t * 20) * .3, .5]; return p; }
  }
  if (pl === 'day') {
    if (t < 8) { const S = idx >= 0 ? [[0, 13], [7, 12], [-7, 13], [14, 13], [-14, 14], [20, 15]][idx] : folk ? [-40 + A.i * 8.6, A.i === 3 ? 7.5 : A.i % 2 ? 0 : 5] : { mayor: [-20, 10], bot0: [26, 10] }[n]; if (!S) return OFF; p.x = S[0]; p.z = S[1]; p.ry = -S[0] * .01; if (inn(t, 1, 5.2)) { if (ty === 'fig' || n === 'chill') p.armR = [-2.7 + Math.sin(t * 8 + k) * .3, .35]; else glad(p, n, t, k); } return p; }
    if (t < T.corner) { if (idx >= 0) { const x0 = -34 - idx * 5.2; p.x = x0 + (t - 8) * 9; p.z = 11 + (idx % 2) * 3.4; p.ry = PI / 2; if (ty === 'fig' || ty === 'plush') walkA(p, t, k); p.y = ty === 'fig' ? 0 : Math.abs(Math.sin(t * 9 + k)) * .6; p.look = -.5; if (n === 'ricky') p.armR = [-1.9, .2]; return p; } if (folk) { p.x = -40 + A.i * 8.6; p.z = A.i === 3 ? 6.5 : A.i % 2 ? 0 : 4; p.ry = .2; if (A.i % 3 === 0) p.armR = [-2.5 + Math.sin(t * 7 + k) * .3, .3]; return p; } return OFF; }
    if (idx < 0) { if (!folk) return OFF; p.x = A.i < 5 ? 8 + A.i * 7 : -46 + (A.i - 5) * 4; p.z = A.i < 5 ? 2 : 6 + (A.i % 2) * 5; p.ry = faceTo(p.x, p.z, MX, 8) * .7; if (t > T.count[0]) p.armR = [-2.6 + Math.sin(t * 9 + k) * .3, .3]; return p; }
    const D = [[MX, MZ + 3.4], [MX + 3.6, MZ + 1.6], [MX - 3.6, MZ + 1.6], [MX - 6.6, MZ + 4], [MX + 6.4, MZ + 4], [MX + .4, MZ + 6]][idx], s = P3 + .2, Q = [MX + 4 - idx * 4, 15 + idx % 2 * 2]; p.x = Q[0] + 16; p.z = Q[1];
    if (t < s + 1.9) { const u = walkTo(p, t, k, [Q[0] + 18, Q[1] + 2], Q, s, s + 1.5); if (u >= 1) { p.ry = faceTo(Q[0], Q[1], MX, MZ); p.armL = p.armR = [-2.2, .6]; } return p; }
    { const a = s + 2.1 + idx * .12, u = clamp(seg(t, a, a + .55), 0, 1), v = arc(V(Q[0], 0, Q[1]), V(D[0], idx === 5 ? 0 : idx > 2 ? 1.0 : 1.6, D[1]), u, 5); p.x = v.x; p.y = v.y; p.z = v.z; p.ry = u < 1 ? PI : 0; if (u >= 1) { p.ry = -D[0] * .0; if (t > T.count[0]) { p.armL = p.armR = [-1.4, -.2 - Math.abs(Math.sin(t * 12 + k)) * .2]; p.y += Math.abs(Math.sin(t * 13 + k)) * .15; } } if (t > T.zap) { const w = seg(t, T.zap, T.zap + .5); p.y += w * w * 22; p.scale = Math.max(.02, 1 - w); p.ry = w * 12; if (w >= 1) p.vis = false; } return p; }
  }
  if (pl === 'corner') { if (idx < 0) return OFF; const Q = [-2 - idx * 5 + (idx > 2 ? 26 : 0), 14 + (idx % 2) * 3], s = T.corner; walkTo(p, t, k, [Q[0] - 14, Q[1]], Q, s, s + 1.3); if (t > s + 1.3) { p.ry = [2.6, -2.7, .3, 2.9, .1, .3][idx]; if (idx % 2) { p.armL = p.armR = [-2.3, .8]; p.y = Math.abs(Math.sin(t * 7 + k)) * .9; } else p.armR = [-1.9 + Math.sin(t * 5) * .15, .5]; p.nod = -.3; } return p; }
  if (pl === 'obby') {
    if (idx < 0) return OFF; const s = PLACES[3][0];
    if (t < T.made) {
      if (t < P5) { if (n === 'ricky') return hop(p, t, PARK, L.v04 - .5, .78); if (n === 'steve') return t < L.v04 + .6 ? hop(p, t, PARK, L.v04 + .6, .78) : hop(p, t, PARK, L.v04 + .6, .78);
        if (n === 'toast') { const [X, Y, Z] = NEO[1]; if (t < T.slip) { p.x = X; p.y = Y; p.z = Z; p.ry = .5; if (t > T.slip - .8) { p.armL = p.armR = [-1.6 + Math.sin(t * 22) * .9, .9]; p.roll = Math.sin(t * 11) * .3; } return p; } const u = t - T.slip; p.x = X + Math.min(1, u * 2) * 2; p.z = Z + 5; if (u < 1.2) { p.y = Y + Math.sin(clamp(u / .4, 0, 1) * PI) * 1.5 - Math.max(0, u - .3) ** 2 * 26; p.roll = -u * 4; } else { p.y = lerp(-19, 9, up(t, T.slip + 1.2, T.slip + 2.2)) + Math.sin(t * 5) * .5; p.flap = Math.sin(t * 26) * 1.1; p.ry = .1; } p.armL = p.armR = [-2.4, .7]; return p; } }
      else if (t < T.nerve) { if (n === 'ricky' || n === 'steve') { const a = n === 'ricky'; hop(p, t, PARK, P5 + .1, .62, a ? -1.15 : 1.15, 0); if (t > T.team - .1) { p[a ? 'armR' : 'armL'] = [-1.4, .9]; } return p; } }
      if (t < T.nerve) { const D = { chill: [-6, 10], toast: [-3, 12], moo: [1, 11], snaky: [-10, 13], ricky: [-14, 7], steve: [-12, 9] }[n]; p.x = D[0]; p.z = D[1]; p.ry = faceTo(D[0], D[1], -30, -4); if (t < s + 1.1) { const u = clamp(seg(t, s + idx * .08, s + .6 + idx * .08), 0, 1); p.y = (1 - u * u) * 24; return p; } if (n === 'chill' && t < P5) return hop(p, t, PARK, L.v04 + 1.7, .78); p.armR = [-2.4 + Math.sin(t * 8 + k) * .4, .4]; return p; }
      const B = { ricky: 1, chill: 2, steve: 3, moo: 4, toast: 0, snaky: 5 }[n]; [p.x, p.y, p.z] = NEO[B]; p.ry = .9; p.nod = .35; return scared(p, t, k);
    }
    const D = [[0, 12], [5, 11], [-5, 11], [9.5, 13], [-9.8, 13], [0, 15.4]][idx], u = clamp(seg(t, T.made + idx * .1, T.made + .6 + idx * .1), 0, 1); const v = arc(V(D[0] * 1.6, 3, -4), V(D[0], 0, D[1]), u, 6); p.x = v.x; p.y = v.y; p.z = v.z; if (u < 1) { p.armL = p.armR = [-2.4, .5]; return p; } return glad(p, n, t, k);
  }
  if (pl === 'sky') {
    if (n === 'spider') { if (t < T.spidey - .5) return OFF; const c = catchAt(t); p.x = c.pos.x - SP.x; p.y = c.pos.y - NY + 1.3 * CS; p.z = c.pos.z - SP.z; p.ry = -.35; p.armL = [-1.3, .6]; p.armR = t < T.grab ? [-2.7 + Math.sin(t * 7) * .15, .4] : [-1.4, .1]; p.legs = [.12, -.12]; if (t > T.down + 1) cheerA(p, t, k); return p; }
    const D = SKYP[n]; if (!D) return OFF; p.x = D[0]; p.z = D[1]; const K = kingAt(t), kx = K.pos.x - SP.x, kz = K.pos.z - SP.z; p.ry = faceTo(D[0], D[1], kx, kz + 14); p.nod = ty === 'fig' || ty === 'plush' ? -.25 : 0;
    if (t < T.king) { p.ry = .5 + Math.sin(t * .8 + k) * .5; if (t < L.v06 + .8) { p.nod = 0; return p; } p.armR = [-2.3, .4]; return p; }
    if (t < P7) return t > T.king + .7 ? scared(p, t, k) : p;
    if (t < P8) { const i = T.pops.findIndex(x => t < x + .15), W0 = ['ricky', 'steve', 'chill', 'mayor', 'toast'][Math.max(0, i)]; if (i >= 0 && n === W0 && t > T.pops[Math.max(0, i)] - .4) { aim(p, -2.0); const s = small[i].root.position; p.ry = faceTo(D[0], D[1], s.x - SP.x, s.z - SP.z); } else if (n === 'steve' || n === 'ricky' || n === 'mayor' || n === 'bot0') p.armR = [-2.2, .3]; if (t > T.pops[4] + .2) glad(p, n, t, k); return p; }
    if (n === 'ricky') { p.x = -16.5; p.z = 4; if (t < T.upg) aim(p, -1.5); }
    if (inn(t, T.ray, T.thick)) { if (n !== 'ricky') p.armR = [-2.6 + Math.sin(t * 9 + k) * .3, .3]; return p; }
    if (inn(t, T.thick, P9)) { p.armL = p.armR = [-.6, .95]; p.tilt = Math.sin(t * 2.4 + k) * .16; return p; }
    if (inn(t, T.upg, P10)) return scared(p, t, k);
    if (inn(t, P10, T.spidey + .3)) { const i = T.fire.findIndex(x => Math.abs(t - x - .15) < .4), H0 = i >= 0 ? HITP[i] : null; if (H0) { const dx = D[0] - H0[0], dz = D[1] - H0[1], q0 = Math.hypot(dx, dz) || 1, a = pulse(t, T.fire[i] - .1, .8) * clamp(1.3 - q0 / 16, 0, 1); p.x += dx / q0 * a * 5; p.z = Math.min(17, p.z + Math.abs(dz) / q0 * a * 2); p.y = a * 5; } return scared(p, t, k); }
    if (t < T.grab) { p.armR = [-2.6 + Math.sin(t * 9 + k) * .3, .3]; const c = catchAt(t).pos; p.ry = faceTo(D[0], D[1], c.x - SP.x, c.z - SP.z + 14); return p; }
    if (t > T.lock) return glad(p, n, t, k); p.armL = p.armR = [-2.3, .7]; return p;
  }
  // the plaza, by day
  if (pl === 'plaza') {
    if (t < L.v14 - .7) { const i = j, side = i % 2 ? 1 : -1, m = Math.floor(i / 2); p.x = SX + side * (15 + (m % 4) * 5.4); p.z = -14 + (m % 4) * 5.5 + Math.floor(m / 4) * 6.5; if (n === 'ricky') { p.x = SX - 5; p.z = -4; } if (n === 'spider') { p.x = SX + 5; p.z = -4; } if (n === 'mayor') { p.x = SX - 12; p.z = 0; } if (n === 'bot0') { p.x = SX + 12; p.z = 0; } p.ry = faceTo(p.x, p.z, SX, SZ); p.nod = -.2; if (t > T.statue + .5) { if (t < T.cheer) p.armL = p.armR = [-2.3, .7]; else { p.ry = -(p.x - SX) * .02; p.nod = 0; glad(p, n, t, k); } } return p; }
    if (folk) { p.x = -56 + (A.i % 5) * 5; p.z = 2 + Math.floor(A.i / 5) * 8 + (A.i % 2) * 2; p.ry = 1.3; const hot = t > T.giant && t < T.web; if (hot || inn(t, T.punch[0], T.throwT)) return scared(p, t, k); if (t > T.boom || t > T.crack) return cheerA(p, t, k); p.armR = [-2.5 + Math.sin(t * 8 + k) * .3, .3]; return p; }
    const D = [...(t < P15 ? FIGHT : WAIT)[n]]; if (t >= P18 && t < P19) { const m = { ricky: [-9, 10], mayor: [-18, 8], bot0: [0, 8] }[n]; if (m) [D[0], D[1]] = m; } p.x = D[0]; p.z = D[1]; p.ry = faceTo(D[0], D[1], GX, GZ);
    if (t < T.giant) { if (t > T.fuse) scared(p, t, k); else { p.armL = p.armR = [-1.4, -.1]; } return p; }
    if (t < L.v15 - .7) { p.nod = -.3; const b = up(t, T.giant + 1, T.giant + 1.4); p.x -= b * 3; p.lean = -.12 * b; p.armL = p.armR = [-2.3, .6]; return p; }
    if (n === 'spider') { const a = L.v15 - .4; if (t < P16) { const u = clamp(seg(t, a, a + .9), 0, 1), v = arc(V(...[D[0], 0, D[1]]), V(3, 0, 6), u, 11); p.x = v.x; p.y = v.y; p.z = v.z; p.ry = faceTo(p.x, p.z, GX, GZ); if (u < 1) { p.roll = -u * PI * 2; return p; } aim(p, -1.9); if (t > T.web + .5) { p.lean = -.25; p.x += Math.sin(t * 24) * .08; } return p; } p.x = lerp(3, D[0], up(t, P16, P16 + .5)); p.z = lerp(6, D[1], up(t, P16, P16 + .5)); }
    if (t < P20) {
      if (n === 'chill' && inn(t, P16, P17)) { p.x = 1; p.z = 9; p.ry = faceTo(1, 9, GX, GZ); if (t > T.iceT - 1.2) aim(p, t > T.iceT ? -1.75 : -1.2); if (t > T.iceT) { p.lean = -.12; p.x += Math.sin(t * 30) * .06; } return p; }
      if (n === 'steve') { if (inn(t, P17, P18)) { p.x = 9; p.z = 3; p.ry = faceTo(9, 3, GX, GZ); p.armL = [-1.65, -.35]; T.punch.forEach(x => { const a = pulse(t, x, .45); p.x -= a * 1.6; p.lean = -(a * .25); }); const w = up(t, T.throwT - .5, T.throwT - .1) * (1 - up(t, T.throwT - .05, T.throwT + .12)); if (t > T.throwT - .55 && t < T.throwT + .8) { p.armL = [-1.4 + w * -1.5, .5 * w - .3]; p.lean = -.2 * w + .3 * pulse(t, T.throwT - .05, .5); } return p; } if (inn(t, P19, P20)) { p.x = 0; p.z = 8; p.ry = faceTo(0, 8, GX, GZ); p.armL = [-1.6, -.2]; if (t > T.smash) cheerA(p, t, k); return p; } }
      if (n === 'ricky' && inn(t, P19, P20)) { p.x = -4.4; p.z = 9.6; p.ry = faceTo(-4.4, 9.6, GX, GZ); const w = up(t, T.smash - .9, T.smash - .3); p.armR = [-2.9 * w + 1.7 * up(t, T.smash - .12, T.smash), .1]; if (t > T.smash + .4) p.armR = [-2.8, .4]; return p; }
      if (TRIO.includes(n) && inn(t, P18, P19)) { p.armR = t > T.power - .3 ? [-2.85, .12] : [-.5, .2]; if (t > T.crack - .35) p.armR = [-1.75, .05]; if (t > T.owners + .6) { p.armR = [-2.85 + Math.sin(t * 7 + k) * .12, .25]; p.ry = .5; p.y = Math.abs(Math.sin(t * 6 + k)) * .6; } return p; }
      if (t > T.owners) return glad(p, n, t, k); if (inn(t, T.iceT, P17) || inn(t, T.web + .5, P16)) { p.armR = [-2.6 + Math.sin(t * 9 + k) * .3, .3]; return p; } p.armL = p.armR = [-1.3, -.1]; return p;
    }
    const s = SQUAD.indexOf(n); if (s < 0) { p.x = { mayor: -30, bot0: -22, spider: -14, moo: -38, snaky: -6 }[n]; p.z = n === 'snaky' ? 3 : 1; if (n === 'moo') p.z = 4; p.ry = t < P21 ? .4 : faceTo(p.x, p.z, GX, GZ); if (t > T.boom + .2) return glad(p, n, t, k); p.armR = [-2.5 + Math.sin(t * 9 + k) * .3, .3]; return p; }
    { const Q = LINE(s); p.x = Q[0]; p.z = Q[1]; if (t < P21 - .1) { p.ry = .25; const a = T.names[s]; if (t > a - .1) { const b = pulse(t, a - .1, .45); p.y = b * 2.2; p.armL = p.armR = t < a + .5 ? [-2.8, .5] : [-.4, .95]; if (n === 'ricky') p.armR = [-2.85, .3]; } else p.armL = p.armR = [-.2, .2]; return p; }
      p.ry = faceTo(p.x, p.z, GX, GZ); if (t < T.blast) { aim(p, -1.1); p.lean = -.12; p.x += Math.sin(t * 34 + k) * .05 * seg(t, P21, T.blast); if (n === 'ricky') p.armR = [-2.85, .1]; return p; } if (t < T.boom + .3) { aim(p, -1.75); p.lean = -.16; p.x += Math.sin(t * 40 + k) * .08; return p; } p.ry = lerp(p.ry, .3, up(t, T.boom + 1, T.boom + 1.4)); return glad(p, n, t, k); }
  }
  // the party, at night
  if (t < P24 || (folk && t < P25)) { let [x, z] = PARTY(j); if (t > P24) { z = [18, 12.5, -5][Math.floor(j / 9)]; } p.x = x; p.z = z; return t < P24 ? (ty === 'fig' || ty === 'plush' ? dance(p, t, k) : glad(p, n, t, k)) : glad(p, n, t, k); }
  if (t < P25) { let [x, z] = PARTY(j); p.z = [18, 13.5, -5][Math.floor(j / 9)]; p.x = x; if (Math.abs(Math.abs(x) - 22) < 4 && j < 18) p.x += 5; if (t < T.cannon) { p.armL = p.armR = [-2.4, -.3]; p.ry = Math.sin(k) * .3; } else glad(p, n, t, k); return p; }
  if (t < L.v26 - .7) { if (n === 'ricky') { p.x = 0; p.z = 17; if (t > T.small - .1) { p.x = 14; p.z = 18; p.ry = .3; p.armL = p.armR = [-1.5, .95]; if (t > T.small + 1.2) cheerA(p, t, k); return p; } if (t < T.cake - .4) { p.armL = p.armR = [-1.4, .9]; p.y = Math.abs(Math.sin(t * 5)) * .5; } else if (t < T.cake + .3) { p.ry = up(t, T.cake - .4, T.cake - .1) * 2.8; p.armL = p.armR = [-2.4, .7]; } else { p.ry = 2.8 * (1 - up(t, T.cake + .4, T.cake + .7)); cheerA(p, t, k); } return p; }
    if (n === 'mayor') { p.x = 32; p.z = 16; p.ry = t > T.small ? faceTo(32, 16, 0, 0) * .4 : -.5; if (t > T.small) { p.armL = p.armR = [-2.3, .7]; p.nod = -.3; } else glad(p, n, t, k); return p; }
    const jj = j - 2, s = jj % 2 ? 1 : -1, m = Math.floor(jj / 2); p.x = s * (8 + (m % 5) * 6.4); p.z = m < 5 ? 19 - (m % 2) * 2 : 11; if (m >= 5) p.x = s * (20 + (m - 5) * 6); if (s > 0 && t > T.small - .3) { if (p.x > 5 && p.x < 40) { p.x = -p.x - 3; p.z -= 5; if (p.x > -18) p.x -= 14; } } p.ry = -p.x * .012; if (t < T.cake) { p.armL = p.armR = [-1.5, -.3 - Math.abs(Math.sin(t * 10 + k)) * .2]; p.y = Math.abs(Math.sin(t * 5 + k)) * .4; return p; } return glad(p, n, t, k); }
  if (t < T.over - .2) { const [x, z] = SEAT(j < 12 ? j : j); if (j > 17) { p.x = 17 + (j - 19.5) * 9 + (j > 19 ? 14 : -14); p.z = 5; } else { p.x = x; p.z = z; } p.ry = PI; if (ty === 'fig') p.sit = 1; p.y = ty === 'fig' ? .2 : 0; if (POPN.includes(n)) p.armL = p.armR = [-1.15, -.2]; if (n === 'steve') { if (t > T.steve - .1) { p.sit = 0; p.y = Math.abs(Math.sin((t - T.steve) * 5)) * 1.2; p.armL = p.armR = [-2.8, .45]; } } else if (t > T.steve + .2) { p.armL = p.armR = [-2.6 + Math.sin(t * 9 + k) * .25, .4]; p.y += Math.abs(Math.sin(t * 6 + k)) * .4; } if (t > T.steve && ty !== 'fig') glad(p, n, t, k); return p; }
  { const i = SLEEP.indexOf(n); if (i < 0) return OFF; const [x, z] = bedAt(i), br = Math.sin(t * 1.6 + i) * .12; p.x = x; p.look = 0; p.blink = true; p.armL = p.armR = [-.1, .05]; if (n === 'snaky') { p.z = z - 1; p.y = 2.2; p.coil = 1; p.rise = 0; p.nod = .2; return p; } if (n === 'moo') { p.z = z + 1; p.y = 2.8 + br; p.lean = -1.35; return p; } p.z = z + (ty === 'plush' ? 3.4 : 3.8); p.y = (ty === 'plush' ? 3.2 : 2.35) + br * .5; p.lean = -PI / 2; p.flap = 0; return p; }
}
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const Pn = i => +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2), [P3, P5, P6, P7, P8, P9, P10, P11, P12, P15, P16, P17, P18, P19, P20, P21, P24, P25, P26] = [3, 5, 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18, 19, 20, 21, 24, 25, 26].map(Pn);
// ---- the king, and the flying machine that catches it
const HITP = [[-26, 6], [-6, 10], [-18, 12], [-10, 4]], CS = 2;
function kingAt(t) {
  const u = up(t, T.upg, T.upg + 1.6), o = { t, up: u, scale: 1.9 + u * .4, flap: Math.sin(t * 3.2) * .8, flap2: Math.sin(t * 3.2 - .9) * .9, wag: t * 3, rx: .1, ry: -.72, rz: Math.sin(t * .9) * .08 }; let x = 17 + Math.sin(t * .7) * 3, y = 24 + Math.sin(t * 1.3) * 1.6, z = -20;
  if (t < T.king + 1.4) { const w = eo(clamp(seg(t, T.king - .3, T.king + 1.4), 0, 1)); x = lerp(74, x, w); y = lerp(66, y, w); z = lerp(-130, z, w); o.vis = t > T.king - .3; }
  if (inn(t, P7, P8)) { x += 22; z -= 34; y += 8; } if (t >= P8 && t < P8 + .7) { const w = 1 - up(t, P8, P8 + .7); x += 22 * w; z -= 34 * w; y += 8 * w; }
  if (u > 0 && u < 1) { x += Math.sin(t * 44) * .5; o.flap = 1; o.flap2 = .6; o.rx = -.3; }
  T.fire.forEach(f => { o.rx += pulse(t, f - .25, .6) * .3; }); [T.ray + .1, T.tur + .2].forEach(f => { x += pulse(t, f, .3) * .6; });
  if (t > T.grab) { const w = up(t, T.grab, T.grab + .5), s = 1 - up(t, T.lock, T.down); x = lerp(x, 14, w) + Math.sin(t * 31) * .5 * s; z = lerp(z, -15, w); y = lerp(y, 25, w) + Math.sin(t * 23) * .5 * s; o.rz = Math.sin(t * 17) * .16 * s; o.flap = Math.sin(t * 17) * .9 * s - .55 * (1 - s); o.flap2 = Math.sin(t * 17 - 1) * s - .8 * (1 - s); o.rx = lerp(.1, .3, 1 - s); const d = up(t, T.lock + .2, T.down + .5); y = lerp(y, 13, d); o.up = u * (1 - up(t, T.down - .4, T.down + .3)); o.wag = t * 3 * s; }
  o.pos = N(x, z, y); return o;
}
function catchAt(t) {
  const K = kingAt(t), o = { t, scale: CS, ry: -.35, drop: 3, open: 1, vis: placeAt(t) === 'sky' && t > T.spidey - .5 }, k = K.pos, H0 = N(-4, -2, 27), w = eo(clamp(seg(t, T.spidey - .4, T.spidey + 1.3), 0, 1)); let p = N(-88, 10, 60).lerp(H0, w); p.y += Math.sin(t * 2.2) * .8; o.rz = -(1 - w) * .5;
  const u = up(t, T.grab - 1.3, T.grab - .35), top = k.clone().add(V(0, 17.8, -1)); if (u > 0) { p.lerp(top, u); o.rz = -.3 * Math.sin(u * PI); } if (t > T.grab) p = top; o.drop = lerp(3, 7.1, up(t, T.grab - .35, T.grab - .02)); o.open = 1 - up(t, T.grab - .06, T.grab + .14); o.pos = p; return o;
}
const RAD = [[-24, 28, -22], [2, 34, -30], [26, 26, -28], [-8, 22, -26], [14, 38, -34]];
const smallAt = (i, t) => { const a = t * (.7 + i * .08) + i * 1.9, [x, y, z] = RAD[i]; return { pos: Nc(x + Math.cos(a) * 9, y - (t > P7 ? 6 : 0) + Math.sin(a * 1.7) * 3, z + Math.sin(a) * 7 + (t > P7 ? 6 : 0)), ry: Math.atan2(-Math.sin(a), Math.cos(a) * .8), rz: .25, flap: Math.sin(t * 6 + i * 2), flap2: Math.sin(t * 6 + i * 2 - .8), wag: t * 5 + i, scale: .95 }; };
// ---- the fused giant
const chest = (dy = 0, dx = 0) => N(GX + Math.sin(GR) * 5.2 + Math.cos(GR) * dx, GZ + Math.cos(GR) * 5.2 - Math.sin(GR) * dx, 17.6 + dy);
function giantAt(t) {
  const u = eo(clamp(seg(t, T.fuse + .25, T.giant + .5), 0, 1)), v = N(GX, GZ, 0), o = { x: v.x, y: v.y, z: v.z, ry: GR, t, scale: GS * Math.max(.02, u), vis: placeAt(t) === 'plaza' && t > T.fuse + .25 && t < T.boom + 1.6, walk: 0, bob: Math.sin(t * 2) * .08, armL: -.15 + Math.sin(t * 1.4) * .1, armR: -.15 - Math.sin(t * 1.4) * .1 };
  if (inn(t, T.giant + .5, T.giant + 2.4)) { const w = pulse(t, T.giant + .5, 1.9); o.armL = o.armR = -2.6 * Math.min(1, w * 1.6); o.lean = -.1 * w; }
  o.web = up(t, T.web, T.web + 1.5); if (t > T.punch[0] - .5) o.web *= .5; if (t > T.web + .4 && t < P17) { o.roll = Math.sin(t * 9) * .035; o.armL = -.5 + Math.sin(t * 8) * .15; o.armR = -.5 - Math.sin(t * 8) * .15; }
  o.ice = up(t, T.iceT + .1, T.iceT + 1.2) * (1 - up(t, P18, P18 + .6)); o.fire = up(t, T.iceT + .1, T.iceT + 1.2) * (1 - up(t, P18, P18 + .6));
  T.punch.forEach((x, i) => { const a = up(t, x - .35, x) * (1 - up(t, x + .1, x + .4)); o[i % 2 ? 'armL' : 'armR'] = -.2 - .85 * a; o.lean = (o.lean || 0) + a * .3; }); if (t > T.punch[0] - .4 && t < T.throwT) { const i = T.punch.findIndex(x => t < x + .4); T.punch.forEach((x, m) => { if (m !== i && m % 2 !== i % 2) o[m % 2 ? 'armL' : 'armR'] = -.2; }); if (i >= 0) { const x = T.punch[i], a = up(t, x - .35, x) * (1 - up(t, x + .1, x + .4)); o[i % 2 ? 'armL' : 'armR'] = -.2 - .85 * a; } }
  [[T.throwT + .45, .16], [T.crack + .1, .16], [T.smash + .5, .28]].forEach(([x, k]) => { const a = pulse(t, x, .7); o.lean = (o.lean || 0) - a * k; }); o.crack = up(t, T.crack, T.crack + .9) * .6 + up(t, T.smash + .5, T.smash + .8) * .3 + up(t, T.blast + .5, T.boom) * .3;
  if (t > T.blast + .2) { o.lean = -.16; o.roll = Math.sin(t * 40) * .03; o.armL = o.armR = -2.3; } o.breakU = clamp((t - T.boom) / 1.5, 0, 1); if (o.breakU > 0) { o.roll = 0; o.scale = GS * (1 - up(t, T.boom + 1.1, T.boom + 1.6) * .9); } return o;
}
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return (f.arms[i].hand).localToWorld(V(0, dy, 0)); };

// ============ state ============
const LOOK = { day: ['#fff4e4', 2.5, 3.0, .62, .45], corner: ['#fff0f8', 2.4, 3.0, .62, .45], obby: ['#e8e0ff', 2.1, 2.6, .5, .5], sky: ['#ffe4c8', 2.5, 3.0, .6, .3], plaza: ['#fff4e4', 2.5, 3.0, .6, .4], night: ['#b8c0ff', 1.1, 1.7, .32, .55] };
function state(t0) {
  const t = q(t0), st = shotAt(t0), pl = placeAt(t0), here = HERE[pl] || pl, night = pl === 'night', mov = t0 >= P26, slp = t0 >= T.over - .2, LK = [...LOOK[pl]]; if (slp) { LK[1] = .8; LK[2] = 1.25; LK[4] = .28; } else if (mov) LK[4] = .3; const [kc, ki, sk, env, hl] = LK;
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = sk; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  Object.entries(SETS).forEach(([k, g]) => g.visible = k === here); Object.values(SKY).forEach(m => m.visible = false); nsky.visible = night; if (SKY[pl]) SKY[pl].visible = true; DESK.forEach(o => o.visible = false);
  MINI.forEach(g => { const u = g.userData; g.position.copy(N(u.x, u.z, u.y + Math.sin(t0 * .6 + u.i * 2) * 1.5)); });
  if (here === 'home') { hub.flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * 3 + i) * .25); machine.set(t0, t0 > T.count[0] - .6 ? up(t0, T.count[0] - .6, T.count[0]) : .25); }
  // sky battle
  const sky = pl === 'sky', K = kingAt(t), C = catchAt(t); king.pose({ ...K, vis: sky && K.vis !== false }); catcher.pose({ ...C, t: t0 });
  small.forEach((m, i) => { const s = smallAt(i, Math.min(t, T.pops[i])), dead = t > T.pops[i], in0 = eo(clamp(seg(t, L.v06 + .2 + i * .12, L.v06 + 1.6 + i * .12), 0, 1)); s.pos.y += (1 - in0) * 40; s.pos.z -= (1 - in0) * 80; m.pose({ ...s, vis: sky && !dead && t > L.v06 }); });
  const KP = K.pos.clone().add(V(-3, 0, 5)); if (sky) { SETS.sky.updateMatrixWorld(true); ray.head.lookAt(KP); turrets.forEach((g, i) => g.head.lookAt(KP)); }
  // the plaza
  const day3 = pl === 'plaza'; { const u = clamp(seg(t0, T.statue - .5, T.statue), 0, 1); statue.visible = t0 > T.statue - .5; statue.position.copy(N(SX, SZ, 60 * (1 - u * u))); const b = pulse(t0, T.statue, .35) * .08; statue.scale.set(1 + b, 1 - b, 1 + b); }
  const G = giantAt(t); giant.pose(G); moon.visible = night; lights.forEach(l => l.visible = night && !mov); banner.visible = night && t0 >= P25 && !mov; movie.visible = mov && t0 < T.end + .7; if (mov) movie.set(t0 - P26, T.steve - P26, T.over - P26 - .3);
  { const u = clamp(seg(t0, T.cake - .6, T.cake), 0, 1); cake.visible = night && inn(t0, T.cake - .6, P26); cake.position.copy(N(0, -4, 60 * (1 - u * u))); const b = pulse(t0, T.cake, .4) * .1; cake.scale.set(1 + b, 1 - b, 1 + b); cake.set(t0, 1); cake2.visible = night && inn(t0, T.small - .3, P26); cake2.set(t0, 1); }
  cannons.forEach((c, i) => { c.visible = night && inn(t0, P24, P25); c.tilt.position.y = 3 - pulse(t0, T.cannon + i * .12, .5) * 1.1; c.scale.setScalar(1.15 + (inn(t0, P24 + .6, T.cannon) ? Math.sin(t0 * 40 + i) * .012 : 0)); blasts[i].update(t0, T.cannon + i * .12, P25, Nc(CAN[i][0] - CAN[i][2] * 14, 10, CAN[i][1]), V(-CAN[i][2] * .8, 1.05, -.1)); });
  beds.forEach(b => b.visible = slp);
  // the cast
  Object.entries(ACT).forEach(([n, a]) => { const p = W3(actorPose(n, t)); a.f.pose({ ...p, blink: p.blink || (blink(t, a.k) && a.type === 'fig') }); });
  const ham = day3 && t > P18; hammers.forEach((m, i) => m.visible = ham && (i === 0 || t < P20)); popcorn.forEach((m, i) => { m.visible = mov && !slp && ACT[POPN[i]].f.root.visible; if (m.visible) { const r = ACT[POPN[i]].f.root.position; m.position.set(r.x, r.y + (ACT[POPN[i]].type === 'fig' ? 2.6 : 2.6), r.z - 2.4); m.visible = !(POPN[i] === 'steve' && t > T.steve - .1); } });
  // Steve's shield: in his hand, thrown, and thrown again with the mayor power
  const TH = [[T.throwT, .45, .5, 0], [T.smash, .5, 0, 1], [T.blast + .15, .5, 0, 1]].find(x => t >= x[0] && t < x[0] + x[1] + x[2] + .02), sbat = t > L.v14 - .7 && day3; shield.visible = sbat && !TH && !(t > T.smash && t < P20) && !(t > T.blast); flyShield.visible = !!TH; if (TH) { const s = t - TH[0], from = TH[3] && TH[0] === T.smash ? N(0.6, 7, 4.5) : N(...(TH[0] === T.throwT ? [9.6, 4, 4] : [LINE(3)[0], LINE(3)[1] - 2, 5])), v = s < TH[1] ? from.clone().lerp(chest(1), s / TH[1]) : arc(chest(1), from, (s - TH[1]) / TH[2], 5); flyShield.position.copy(v); flyShield.rotation.set(.4, s * 26, 0); }
  { const on = TH && TH[3] ? 1 : inn(t, T.smash - .45, T.smash) ? .7 : 0; goldAura.set(t0, on); if (on) goldAura.position.copy(TH ? flyShield.position : handOf('steve', 0)); }
  auras.forEach((a, i) => { const on = up(t0, T.power - .1 + i * .06, T.power + .5 + i * .06) * (1 - up(t0, P19 + .2, P19 + .7)); a.set(t0, day3 ? on : 0); if (on > 0) a.position.copy(ACT[a.userData.n].f.root.position).add(V(0, 4, 0)); });
  // beams
  Object.values(beams).forEach(b => b.visible = false); const pw = (a, b) => up(t0, a, a + .12) * (1 - up(t0, b - .15, b)), B = (k, a, b, f, g) => { const o = inn(t0, a, b) ? pw(a, b) : 0; if (o > .01) beams[k].update(f(), g(), o, t0); };
  if (sky) {
    T.pops.forEach((x, i) => B('pop', x - .16, x + .08, () => handOf(['ricky', 'steve', 'chill', 'mayor', 'toast'][i]), () => smallAt(i, x).pos)); const tip = V(); ray.tip.getWorldPosition(tip); const kp = (dx, dy) => K.pos.clone().add(V(dx, dy, 6));
    [[T.ray, T.ray + 1.3], [T.upg + 2.0, T.upg + 2.8]].forEach(([a, b]) => B('a', a, b, () => tip, () => kp(-3, 0))); const tt = i => { const v = V(0, .2, 5); turrets[i].head.localToWorld(v); return v; }; [0, 1, 2].forEach(i => { for (let m = 0; m < 3; m++) { const a = T.tur + i * .1 + m * .36; B('bcd'[i], a, a + .24, () => tt(i), () => kp(-6 + i * 5, -1 + i)); } });
    T.fire.forEach((x, i) => { const g = () => N(HITP[i][0], HITP[i][1], .4), f = s => K.pos.clone().add(V(s * 6, -2, 6)); B('bad', x - .1, x + .28, () => f(-1), g); B('bad2', x - .1, x + .28, () => f(1), g); });
  }
  webs.forEach((w, i) => { const on = day3 && inn(t, T.web - .1, P16); if (on) { const u = clamp(seg(t0, T.web - .1, T.web + .25), 0, 1), a = handOf('spider', i); w.update(a, a.clone().lerp(chest(i ? 3 : -3, i ? 3 : -3), u), true); w.scale.x = w.scale.z = 2.2; } else w.visible = false; });
  if (day3) {
    B('ice', T.iceT, P17 - .2, () => handOf('chill', 0), () => chest(0, -3.4)); B('fire', T.iceT, P17 - .2, () => handOf('chill', 1), () => chest(0, 3.4));
    [['gold', 'ricky'], ['gold2', 'mayor'], ['gold3', 'bot0']].forEach(([k, n], i) => B(k, T.crack - .2, T.crack + 1.5, () => handOf(n, 1, -3.8), () => chest(1 - i, i * 2 - 2)));
    const a = T.blast, b = T.boom + .1; [['toast', () => ACT.toast.f.head.localToWorld(V(0, .8, 2.4))], ['ice', () => handOf('chill', 0)], ['fire', () => handOf('chill', 1)], ['gold', () => handOf('ricky', 1, -3.8)], ['opm', () => handOf('opm', 1)], ['gohan', () => handOf('gohan', 1)], ['goku', () => handOf('goku', 1)]].forEach(([k, f], i) => B(k, a + i * .05, b, f, () => chest(Math.sin(i * 2) * 2.4, Math.cos(i * 2) * 2.6)));
  }
  { const u = day3 && inn(t0, T.fuse - .5, T.giant + .5) ? up(t0, T.fuse - .5, T.fuse + .3) * (1 - up(t0, T.fuse + .5, T.giant + .3)) : 0, w = day3 && inn(t0, T.blast + .4, T.boom + .5) ? seg(t0, T.blast + .4, T.boom) * (1 - up(t0, T.boom + .1, T.boom + .5)) : 0; orb.visible = u + w > .01; if (u > 0) { orb.scale.setScalar(6 * u * (1 + .08 * Math.sin(t0 * 30))); orb.position.copy(N(GX, GZ, 11)); } else if (w > 0) { orb.scale.setScalar(4.6 * w * (1 + .1 * Math.sin(t0 * 34))); orb.position.copy(chest()); } }
  { let c = '#7ae0ff', v = 0, p = Nc(0, 16, 14); if (pl === 'obby') v = 40; if (sky && inn(t0, T.upg, T.upg + 1.8)) { c = '#c04cff'; p = K.pos.clone().add(V(-4, -4, 12)); v = 500; } if (day3 && inn(t0, T.fuse - .4, T.giant + .5)) { c = '#d8a8ff'; p = Nc(12, 14, 8); v = 260; } if (day3 && inn(t0, T.iceT, P17 - .2)) { c = '#ffc8a0'; p = chest().add(V(-6, 0, 8)); v = 140; } if (day3 && inn(t0, T.blast, T.boom + .6)) { c = '#fff0c0'; p = chest().add(V(-8, 0, 10)); v = 420 * (1 - up(t0, T.boom, T.boom + .6)); } if (mov && !slp) { c = '#a8d8ff'; p = Nc(17, 14, -4); v = 150 * (1 + .12 * Math.sin(t0 * 9)); } if (slp) { c = '#8aa0ff'; p = Nc(17, 20, 4); v = 40; } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.zap + .1, N(MX, 0, 4), 22, '#9af0ff', 1.3); T.pops.forEach((x, i) => pf(x, smallAt(i, x).pos, 20, '#8ab4ff', 1.6)); T.fire.forEach((x, i) => pf(x + .1, N(HITP[i][0], HITP[i][1], 1), 14, '#e0b0ff', 1.2)); pf(T.upg + 1.5, kingAt(T.upg + 1.5).pos, 26, '#c98aff', 2.6); pf(T.grab, kingAt(T.grab).pos.add(V(0, 4, 0)), 18, '#ffffff', 2); pf(T.down + .5, N(10, -8, 1), 20, '#ffffff', 1.6);
  for (const s of [-1, 1]) { pf(T.statue, N(SX + s * 8, SZ + 9, 1), 14, '#d8c8a8', 1.5); pf(T.cake, N(s * 13, 11, 1), 14, '#ffd8e8', 1.7); pf(T.giant + .5, N(GX + s * 6, GZ + 9, 1), 14, '#d8c8a8', 1.5); } BAD.forEach((_, i) => pf(L.v14 + .3 + i * .2, N([13, 22, 31][i], i === 1 ? -4 : -1, .5), 9, '#d8c8a8', .9)); T.punch.forEach(x => pf(x, N(11, 4, 1), 9, '#ffe08a', .9)); pf(T.throwT + .45, chest(1), 14, '#ffe08a', 1.2); pf(T.smash + .5, chest(1), 24, '#ffd23a', 2);
  pf(T.boom, chest(), 34, '#ffd23a', 3); pf(T.boom + .1, chest(6), 24, '#ffffff', 3); pf(T.boom + .25, chest(-8), 24, '#ff9a5a', 3); CAN.forEach(([x, z, r], i) => pf(T.cannon + i * .12, Nc(x - r * 14, 11, z), 14, '#ffffff', 1.3));
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 5, sp = 66) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 7.8)); pos = Nc(-26, 58, 128).lerp(Nc(-1, 14, 47), w); look = Nc(0, 10, -10).lerp(Nc(0, 8, 0), w); span = 80; focus = Nc(0, 4, 8); aper = 5; break; }
    case 'expA': S(Nc(-18, 9, 42), Nc(0, 10, 44), Nc(-24, 7, 6), Nc(-6, 9, 4), 50, L2(Nc(-26, 4, 12), Nc(-8, 4, 12))); break;
    case 'corner': S(Nc(4, 12, 50), Nc(-3, 9, 42), Nc(0, 11, -6), Nc(0, 9, -4), 54, Nc(0, 5, 10)); break;
    case 'macA': { const w = eio(u); pos = Nc(-8, 13, 48).lerp(Nc(-14, 9, 30), w); look = Nc(-11, 7, 2).lerp(Nc(-15, 8.4, -4), w); fov = 50; focus = Nc(-15, 6, 0); aper = 6; shake = inn(t, T.count[0], T.zap + .5) ? .15 : 0; break; }
    case 'obA': S(Nc(18, 30, 60), Nc(-4, 19, 42), Nc(0, 4, -12), Nc(-12, 4, -4), 54, Nc(-4, 3, 6), 4, 72); break;
    case 'obPark': S(Nc(-22, 12, 32), Nc(-28, 13, 30), Nc(-24, 5, 2), Nc(-30, 7, 0), 48, Nc(-26, 6, 3), 6, 50); break;
    case 'obSlip': pos = L2(Nc(27, 13, 30), Nc(27, 13, 29)); look = Nc(24, 4, 4).lerp(Nc(25, -2, 6), pulse(t, T.slip + .2, 1.9)); fov = 48; focus = Nc(25, 4, 6); aper = 6; span = 50; break;
    case 'obHop': S(Nc(-18, 10, 30), Nc(-22, 11, 28), Nc(-20, 5, 3), Nc(-26, 6, 2), 44, Nc(-24, 5, 3), 7, 50); break;
    case 'obTeam': S(Nc(-60, 13, 18), Nc(-64, 16, 8), Nc(-35, 10, 0), Nc(-44, 14, -10), 48, L2(Nc(-35, 10, 0), Nc(-43, 13, -9)), 6, 56); break;
    case 'obNerve': S(Nc(42, 17, 23), Nc(44, 16, 18), Nc(29, 6, -4), Nc(30, 6, -5), 48, Nc(28, 6, -4), 6, 50); break;
    case 'obMade': S(Nc(5, 9, 40), Nc(0, 8.4, 36), Nc(0, 7.4, 8), Nc(0, 7.2, 8), 48, Nc(0, 5, 12), 7, 50); break;
    case 'skyA': S(Nc(-14, 7, 40), Nc(-8, 7, 44), Nc(-14, 8, 2), Nc(-2, 18, -14), 54, Nc(-14, 6, 6), 4, 70); break;
    case 'kingIn': S(Nc(-16, 6, 42), Nc(-13, 7, 40), Nc(8, 22, -20), Nc(3, 16, -14), 56, Nc(6, 16, -14), 4, 80); shake = sk([T.king + 1.2], .8, .4); break;
    case 'pops': S(Nc(-14, 12, 52), Nc(-10, 11, 48), Nc(-4, 13, -8), Nc(-4, 13, -8), 56, Nc(-6, 10, -4), 4, 70); shake = sk(T.pops, .2, .25); break;
    case 'rayA': S(Nc(-30, 9, 34), Nc(-27, 10, 36), Nc(-6, 10, -2), Nc(2, 14, -8), 52, Nc(-12, 6, 2), 4, 70); shake = inn(t, T.ray, T.ray + 1.2) ? .18 : 0; break;
    case 'turA': S(Nc(-40, 17, 26), Nc(-38, 17, 28), Nc(-4, 12, -12), Nc(-2, 13, -12), 56, Nc(-10, 10, -8), 4, 70); shake = .12; break;
    case 'thick': S(Nc(-7, 15, 29), Nc(-4, 17, 26), Nc(12, 21, -18), Nc(14, 22, -18), 52, Nc(13, 21, -16), 5, 70); break;
    case 'upg': { const w = up(t, T.upg - .8, T.upg + 2.4); pos = Nc(-2, 17, 26).lerp(Nc(-12, 10, 42), w); look = Nc(17, 23, -20).lerp(Nc(9, 19, -16), w); fov = 52; focus = Nc(14, 21, -14); aper = 4; span = 80; shake = inn(t, T.upg, T.upg + 1.7) ? .5 : 0; break; }
    case 'hard': S(Nc(-22, 13, 48), Nc(-18, 12, 46), Nc(-6, 11, -4), Nc(-6, 11, -4), 56, Nc(-12, 6, 4), 4, 72); shake = sk(T.fire, .35, .5); break;
    case 'spidey': S(Nc(-16, 8, 46), Nc(-12, 10, 40), Nc(-14, 18, -4), Nc(-5, 23, -4), 54, Nc(-4, 24, -2), 5, 74); break;
    case 'grab': { const w = up(t, T.grab + .5, T.grab + 3); pos = Nc(-14, 14, 50).lerp(Nc(-9, 16, 45), w); look = Nc(8, 26, -12).lerp(Nc(12, 27, -14), w); fov = 58; focus = Nc(12, 25, -10); aper = 4; span = 84; shake = sk([T.grab], .5, .8) || (t < T.lock ? .12 : 0); break; }
    case 'down': S(Nc(-10, 11, 48), Nc(-6, 13, 52), Nc(2, 17, -8), Nc(3, 21, -8), 60, Nc(-4, 9, 2), 4, 80); break;
    case 'statue': S(Nc(SX + 14, 8, 26), Nc(SX + 10, 10, 34), Nc(SX, 13, SZ), Nc(SX, 15, SZ), 56, Nc(SX, 10, SZ + 8), 4, 74); shake = sk([T.statue], .5, .9); break;
    case 'statueB': S(Nc(SX - 8, 11, 40), Nc(SX - 2, 14, 46), Nc(SX, 11, -12), Nc(SX, 13, -14), 52, Nc(SX, 8, -8), 4, 74); break;
    case 'villA': S(Nc(12, 8, 27), Nc(8, 10, 38), Nc(21, 6, -5), Nc(19, 9, -7), 50, Nc(21, 6, -4), 6, 60); shake = sk([L.v14 + .3, L.v14 + .5, L.v14 + .7], .2, .3) || (t > T.fuse ? .3 : 0); break;
    case 'giant': S(Nc(-8, 6, 36), Nc(-14, 8, 46), Nc(14, 12, -8), Nc(10, 14, -8), 56, Nc(14, 12, -6), 4, 80); shake = sk([T.giant + .4], .8, .9); break;
    case 'webs': S(Nc(-14, 10, 42), Nc(-10, 11, 38), Nc(8, 11, -4), Nc(12, 13, -5), 54, Nc(8, 9, 0), 4, 74); break;
    case 'icefire': S(Nc(-19, 11, 34), Nc(-16, 12, 32), Nc(4, 10, 0), Nc(8, 12, -3), 52, Nc(0, 7, 6), 4, 70); shake = inn(t, T.iceT, P17) ? .15 : 0; break;
    case 'block': S(Nc(-6, 8, 29), Nc(-4, 8, 27), Nc(13, 9, -2), Nc(13, 9, -2), 54, Nc(10, 6, 2), 5, 66); shake = sk(T.punch, .25, .7); break;
    case 'throwS': S(Nc(-8, 9, 32), Nc(-7, 10, 34), Nc(11, 10.6, -2), Nc(12, 11, -3), 52, Nc(8, 10, 0), 5, 70); shake = sk([T.throwT + .45], .3, .6); break;
    case 'mayors': S(Nc(-5, 9, 38), Nc(-8, 9, 35), Nc(-9, 8.6, 4), Nc(-9, 9, 4), 50, Nc(-9, 6, 6), 6, 60); break;
    case 'crack': S(Nc(2, 16, 24), Nc(4, 17, 20), chest(), chest(), 54, chest(), 5, 66); shake = sk([T.crack + .05], 1, .4); break;
    case 'owners': S(Nc(-9, 9, 36), Nc(-9, 9.4, 38), Nc(-9, 9, 4), Nc(-9, 9.2, 4), 48, Nc(-9, 6, 6), 6, 60); break;
    case 'combo': S(Nc(0, 7.5, 27), Nc(-1, 7.5, 24), Nc(-2, 6, 8), Nc(-2, 6.4, 8), 44, Nc(-2, 5, 9), 8, 56); break;
    case 'comboHit': S(Nc(-15, 10, 34), Nc(-14, 11, 36), Nc(6, 11, -1), Nc(8, 12, -2), 54, Nc(8, 11, 0), 5, 70); shake = sk([T.smash, T.smash + .5], .4, .9); break;
    case 'lineup': { const w = up(t, T.names[0] - .2, T.names[6] + .2), x = lerp(-29, 0, seg(t, T.names[0], T.names[6])), W1 = 1 - up(t, T.names[0] - .6, T.names[0]); pos = Nc(x + 5, 8, 31).lerp(Nc(-12, 11, 48), W1); look = Nc(x, 6.6, 10).lerp(Nc(-12, 7, 8), W1); void w; fov = 46; focus = Nc(x, 5, 12); aper = 6; break; }
    case 'ready': S(Nc(-30, 9, 34), Nc(-34, 10, 32), Nc(-8, 8, 4), Nc(-4, 9, 2), 52, Nc(-14, 6, 11), 4, 74); shake = .06 + .2 * u; break;
    case 'blast': S(Nc(-32, 15, 44), Nc(-26, 15, 46), Nc(-2, 11, 0), Nc(2, 12, -2), 56, Nc(0, 10, 2), 4, 80); shake = .45; break;
    case 'boom': S(Nc(-14, 13, 44), Nc(-10, 13, 50), Nc(12, 12, -4), Nc(8, 10, 0), 56, Nc(14, 10, 0), 4, 84); shake = Math.max(0, 1.6 - (t - T.boom) * 1.8); break;
    case 'party': S(Nc(-24, 17, 46), Nc(14, 14, 48), Nc(-12, 6, 0), Nc(4, 7, 0), 54, L2(Nc(-14, 4, 10), Nc(4, 4, 10)), 4, 72); break;
    case 'cannons': { const w = up(t, T.cannon - .1, T.cannon + 1); pos = Nc(0, 10, 46).lerp(Nc(0, 12, 58), w); look = Nc(0, 9, 0).lerp(Nc(0, 18, -4), w); fov = 54; focus = Nc(0, 6, 8); aper = 4; span = 74; shake = sk([T.cannon], .7, 1.2); break; }
    case 'bday': { const w = up(t, T.cake - 1.6, T.cake - .4); pos = Nc(2, 7.5, 33).lerp(Nc(4, 11, 56), w); look = Nc(0, 7, 14).lerp(Nc(0, 15, 0), w); fov = 52; focus = Nc(0, 6, 15); aper = 5; span = 74; shake = sk([T.cake], .6, 1.1); break; }
    case 'cakes': S(Nc(18, 12, 50), Nc(15, 14, 56), Nc(16, 10, 2), Nc(11, 14, 0), 54, Nc(18, 8, 8), 5, 74); break;
    case 'movieA': S(Nc(17, 15, 48), Nc(17, 13, 40), Nc(17, 13, -8), Nc(17, 14, -10), 52, Nc(17, 10, 2), 4, 66); break;
    case 'movieB': S(Nc(17, 13, 33), Nc(17, 14, 30), Nc(17, 15, -14), Nc(17, 16, -14), 52, Nc(17, 16, -14), 5, 66); break;
    case 'faces': S(Nc(12, 9, -12), Nc(14, 9, -11), Nc(18, 4, 8), Nc(18, 4.4, 8), 56, Nc(17, 4, 6), 5, 60); break;
    case 'sleep': S(Nc(17, 18, 38), Nc(17, 27, 54), Nc(17, 3, 4), Nc(17, 8, -2), 50, Nc(17, 3, 6), 4, 66); break;
    case 'endcard': pos = Nc(17, 27, 54).lerp(Nc(10, 44, 96), eio(u)); look = Nc(17, 8, -2).lerp(Nc(6, 24, -14), eio(u)); fov = 50; focus = Nc(10, 6, 0); aper = 3; span = 96; break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 24', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const headOf = (n, dy = 9.4) => ACT[n].f.root.position.clone().add(V(0, dy, 0));
const heart = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.6, y - r * .2, x - r * .8, y - r * 1.3, x, y - r * .4); g.bezierCurveTo(x + r * .8, y - r * 1.3, x + r * 1.6, y - r * .2, x, y + r); g.fill(); };
// a bright swirl wipe when we go through the portal
function wipe(t, c) { const u = seg(t, c - .35, c + .45); if (u <= 0 || u >= 1) return; const a = Math.sin(u * PI); g.save(); g.globalAlpha = Math.min(1, a * 1.5); const gr = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 1150); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, '#e0b0ff'); gr.addColorStop(1, '#6b2ad0'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.translate(W / 2, H / 2); g.rotate(t * 5); g.lineCap = 'round'; for (let k = 0; k < 6; k++) { g.strokeStyle = ['rgba(255,255,255,.7)', 'rgba(255,79,216,.6)', 'rgba(95,224,255,.6)'][k % 3]; g.lineWidth = 34; g.beginPath(); for (let q0 = .2; q0 < 5; q0 += .1) g.lineTo(Math.cos(q0 + k * 1.05) * q0 * 250, Math.sin(q0 + k * 1.05) * q0 * 250); g.stroke(); } g.restore(); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  flash(T.zap + .1, .6, '180,240,255', .8); flash(T.upg + 1.5, .4, '220,150,255', .7); flash(T.fuse + .25, .6, '255,240,255', .95); flash(T.smash + .5, .35, '255,230,140', .7); flash(T.boom, .8, '255,255,255', 1); flash(T.cannon, .4, '255,240,200', .7); T.punch.forEach(x => flash(x, .12, '255,240,200', .3)); [Pn(6), Pn(13), Pn(14), Pn(23), P26].forEach(x => flash(x, .4, x > Pn(20) ? '10,12,30' : '255,255,255', .8)); { const u = seg(t, T.over - .7, T.over - .2), v = seg(t, T.over - .2, T.over + .6); const a = t < T.over - .2 ? clamp(u, 0, 1) : 1 - clamp(v, 0, 1); if (a > 0) { g.fillStyle = `rgba(6,8,20,${a})`; g.fillRect(0, 0, W, H); } }
  nameTag(t, T.king + 1.5, Pn(7) - .05, 'KING PHANTOM', kingAt(q(t)).pos.add(V(0, 15.5, 0)), '#2b3a78'); nameTag(t, T.spidey + 1.2, T.grab - .75, 'Spider-Man', headOf('spider', 9.6), '#c91a09'); [['iron', 'Iron Man', '#b3121b'], ['cap', 'Captain America', '#1d4fa8'], ['bat', 'Batman', '#262a33']].forEach(([n, l, c], i) => nameTag(t, L.v14 + .7 + i * .6, T.fuse - .9, l, headOf(n, [9.6, 12.2, 10.2][i]), c));
  [['Mr. Toast', '#6b7076', 9.8], ['Chill Bro', '#8a5a33', 9.8], ['Ricky', '#1d6fd6', 11.6], ['Steve', '#1f8f8a', 9.6], ['One Punch Man', '#d99a10', 9.6], ['Gohan', '#6b3fa0', 9.4], ['Goku', '#e4631b', 10.6]].forEach(([l, c, d], i) => nameTag(t, T.names[i], Math.min(Pn(21), T.names[i] + (i === 4 ? 1.1 : 1.0)), l, headOf(SQUAD[i], d), c));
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
  stamp(t, T.corner + 1.4, Pn(3) - .05, 'WHOA!', '#a83fd0', 520, 200); T.count.forEach((x, i) => bigWord(t, x, [.42, .3, .29][i], '321'[i], '#ffd23a')); burst(t, T.zap, 1400, 300, 'WHOOSH!', '#7ff0ff', .8);
  burst(t, L.v04 + 2.4, 420, 300, 'HOP!', '#7dff7a', .8); burst(t, T.slip, 1420, 300, 'OOPS!', '#ffd23a', .9); burst(t, T.slip + 1.5, 480, 330, 'FLAP FLAP!', '#d8e8ff', 1.2); burst(t, L.v05 + .3, 1480, 300, 'HOP!', '#7dff7a', .8); burst(t, T.team + .3, 440, 300, 'TEAMWORK!', '#ffd23a', 1.2); burst(t, T.nerve + .6, 440, 320, 'GULP!', '#e0b0ff', 1.3); stamp(t, T.made + .7, Pn(6) - .05, 'WE MADE IT!', '#2fbf4a', 860, 125);
  T.pops.forEach((x, i) => { const [a, b] = proj(smallAt(i, x).pos); burst(t, x, clamp(a, 260, 1660), clamp(b, 200, 640), 'POP!', ['#7ff0ff', '#ffd23a', '#7dff7a', '#ff9ac0', '#ffd23a'][i], .6); }); burst(t, T.ray, 380, 300, 'ZZZAP!', '#7dffca', 1); burst(t, T.tur + .1, 420, 300, 'PEW PEW!', '#ff9ae8', 1); burst(t, T.thick + .2, 520, 330, 'TINK!', '#d8d8e0', .9); stamp(t, T.thick + 1.0, Pn(9) - .05, 'TOO THICK!', '#5a6270', 800, 190);
  burst(t, T.upg + .1, 460, 330, 'ROAAAR!', '#d8a8ff', 1.4); stamp(t, T.upg + 1.6, Pn(10) - .05, 'UPGRADED!', '#a02ae0', 820, 200); T.fire.forEach((x, i) => burst(t, x + .1, [520, 1080, 700, 980][i], [360, 330, 300, 400][i], ['BOOM!', 'YIKES!', 'BOOM!', 'EEK!'][i], '#e0b0ff', .7)); burst(t, T.spidey + .5, 1460, 320, 'VROOOM!', '#ff9a9a', 1.1); burst(t, T.grab, 520, 330, 'GOTCHA!', '#ffd23a', 1.2); burst(t, T.lock, 520, 330, 'CLICK!', '#d8e8ff', 1); stamp(t, T.down + .8, Pn(13) - .05, 'DEFEATED!', '#2fbf4a', 760, 110);
  burst(t, T.statue, 1440, 320, 'THUNK!', '#ffd23a', .9); burst(t, T.fuse + .3, 520, 330, 'FUSION!', '#e0b0ff', 1.1); stamp(t, T.giant + 1.2, Pn(15) - .1, 'SO MASSIVE!', '#b3121b', 880, 190); burst(t, T.web, 460, 300, 'THWIP!', '#f4f4f1', .9); burst(t, T.web + 1.5, 1500, 260, 'STUCK!', '#d8e8ff', 1.1); burst(t, T.iceT + .1, 420, 270, 'FREEZE!', '#a8e8ff', 1.1); burst(t, T.iceT + 1.1, 1560, 330, 'SIZZLE!', '#ff9a5a', 1.1); T.punch.forEach((x, i) => burst(t, x, [820, 960, 860][i], [270, 330, 240][i], 'CLANG!', '#ffd23a', .55)); burst(t, T.throwT + .45, 900, 280, 'BONK!', '#ffd23a', .8);
  stamp(t, T.power + .5, T.crack - .35, 'MAYOR POWERS!', '#d99a10', 960, 125); burst(t, T.crack + .1, 470, 300, 'CRACK!', '#ffd23a', 1.2); stamp(t, T.owners + .6, Pn(19) - .05, 'MAYORS > OWNERS', '#6b3fa0', 1040, 125); burst(t, T.smash + .02, 420, 300, 'DING!', '#ffe08a', .5); burst(t, T.smash + .5, 1000, 290, 'KA-BOOM!', '#ffd23a', 1); T.cd.forEach((x, i) => bigWord(t, x, [.5, .36, .35][i], '321'[i], '#ffd23a')); bigWord(t, T.blast, .7, 'GO!', '#7dff7a'); burst(t, T.boom + .1, 1000, 330, 'KA-BOOOM!', '#ffae2a', 1.2); stamp(t, T.boom + 1.7, Pn(23) - .05, 'SMASHED FOR GOOD!', '#e4231b', 1220, 190);
  stamp(t, T.bigger - 1.2, T.bigger + .1, 'NOT A NETHER PARTY!', '#c91a09', 1260, 190); stamp(t, T.bigger + .15, Pn(24) - .05, 'EVEN BIGGER!', '#a83fd0', 960, 190); [0, 1, 2].forEach(i => burst(t, T.cannon + i * .12, [430, 960, 1490][i], [420, 330, 420][i], 'BOOM!', ['#ffae2a', '#ffd23a', '#ff9ac0'][i], 1)); burst(t, T.cake, 420, 300, 'WOW!', '#ff9ac0', 1.1); burst(t, T.steve + .1, 330, 760, 'WOOHOO!', '#7dff7a', 1.3);
  if (t > T.over + .3 && t < T.end + 1) SLEEP.forEach((n, i) => { if (i % 2 === 0) zzzAt(t, N(bedAt(i)[0], bedAt(i)[1] - 4, 5), i); });
  wipe(t, T.zap + .9); wipe(t, T.corner);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 25!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b) => { for (let x = a; x < b; x += .26) A('step', x, { v: .6 }); };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); W0(8, T.corner); A('cheer', 1, { d: 3, v: .3 }); A('whoosh', T.corner, { v: .5 }); W0(T.corner + .1, T.corner + 1.3); A('shimmer', T.corner + .8, { v: .7 }); A('stamp', T.corner + 1.4, { v: .6 }); for (let k = 0; k < 5; k++) A('boing', T.corner + 1.5 + k * .35, { v: .3 });
  W0(Pn(3) + .2, Pn(3) + 1.7); for (let k = 0; k < 6; k++) A('boing', Pn(3) + 2.3 + k * .12, { v: .4 }); A('power', T.count[0] - .5, { d: 1.6, v: .6 }); T.count.forEach(x => A('ding', x, { v: .8 })); A('magic', T.zap); A('whoosh', T.zap + .1); A('suck', T.zap + .3, { d: .6, v: .5 }); for (let k = 0; k < 6; k++) A('thud', T.zap + 1.5 + k * .08, { v: .35 });
  for (let k = 0; k < 5; k++) A('boing', L.v04 + k * .78 - .2, { v: .45 }); A('wind', L.v04 - 1.5, { d: 7, v: .5 }); A('boing', T.slip); A('fall', T.slip + .3, { v: .7 }); A('propeller', T.slip + 1.2, { d: 1.8, v: .6 }); for (let k = 0; k < 6; k++) A('boing', Pn(5) + .3 + k * .62, { v: .45 }); A('rattle', T.nerve + .3, { v: .7 }); A('rattle', T.nerve + 1.1, { v: .7 }); A('creak', T.nerve + .4, { d: 1.6, v: .3 }); A('wind', T.nerve, { d: 2.6, v: .5 }); A('stamp', T.made + .7); A('cheer', T.made + .5, { d: 2.6, v: .8 }); A('horn', T.made + .7, { v: .5 });
  A('wind', Pn(6), { d: 7, v: .6 }); for (let k = 0; k < 4; k++) A('whoosh', L.v06 + .3 + k * .5, { v: .35 }); A('sting', T.king - .1); A('beast', T.king + 1.1); A('rumble', T.king + .8, { d: 2, v: .6 }); T.pops.forEach(x => { A('zip', x - .16, { d: .2, v: .6 }); A('pop', x); A('firework', x, { v: .35 }); }); A('cheer', T.pops[4] + .2, { d: .9, v: .4 });
  A('power', T.ray - 1, { d: 1.1, v: .6 }); A('beam', T.ray, { d: 1.3, v: .9 }); A('clang', T.ray + .15, { v: .6 }); for (let i = 0; i < 3; i++) for (let m = 0; m < 3; m++) A('zip', T.tur + i * .1 + m * .36, { d: .2, v: .4 }); A('clang', T.tur + .2, { v: .4 }); A('clang', T.thick + .2); A('stamp', T.thick + 1, { v: .7 }); A('sad', T.thick + 1.1, { v: .35 });
  A('sting', Pn(9) + .5, { v: .5 }); A('power', T.upg, { d: 1.7 }); A('beast', T.upg + .1); A('boom', T.upg + 1.5); A('stamp', T.upg + 1.6); A('beam', T.upg + 2, { d: .8, v: .4 }); T.fire.forEach(x => { A('beam', x - .1, { d: .35, v: .7 }); A('boom', x + .1, { v: .8 }); }); A('groan', Pn(10) + 2.6, { v: .4 });
  A('jet', T.spidey - .4, { d: 1.8, v: .8 }); A('propeller', T.spidey, { d: 9, v: .5 }); A('horn', T.spidey + .6, { v: .6 }); A('cheer', T.spidey + .8, { d: 2, v: .5 }); A('whoosh', T.grab - .4); A('clunk', T.grab); A('clang', T.grab + .05); A('boom', T.grab, { v: .5 }); A('beast', T.grab + .5, { v: .7 }); A('strain', T.grab + .6, { d: 2.2, v: .4 }); A('click', T.lock); A('clunk', T.lock + .05); A('fall', T.lock + .4, { v: .4 }); A('thud', T.down + .5); A('stamp', T.down + .8); A('cheer', T.down + .4, { d: 3, v: .9 }); A('dizzy', T.down + .9, { d: 1.8, v: .4 }); A('firework', T.down + 1.4, { v: .4 });
  A('fall', T.statue - 1.1, { v: .4 }); A('thud', T.statue); A('boom', T.statue, { v: .5 }); A('shimmer', T.statue + .2); A('cheer', T.cheer - .1, { d: 2.9, v: .9 }); [.4, 1.3, 2].forEach(x => A('firework', T.cheer + x, { v: .45 }));
  A('sting', L.v14 - .4); [0, .2, .4].forEach(x => A('thud', L.v14 + .3 + x, { v: .7 })); A('power', T.fuse - .9, { d: 1.4 }); A('magic', T.fuse); A('boom', T.fuse + .3); A('rumble', T.fuse, { d: 3, v: .8 }); A('stomp', T.giant + .4, { d: .7 }); A('beast', T.giant + .9); A('stamp', T.giant + 1.2);
  A('whoosh', L.v15 - .4); A('zip', T.web - .1, { d: .3 }); A('zip', T.web + .1, { d: .3 }); A('strain', T.web + .6, { d: 2, v: .5 }); A('creak', T.web + 1, { d: 1.8, v: .4 }); A('meow', L.v16, { v: .8 }); A('power', T.iceT - 1.1, { d: 1.2, v: .6 }); A('freeze', T.iceT, { v: .8 }); A('crackle', T.iceT, { d: Pn(17) - T.iceT, v: .9 }); A('beam', T.iceT, { d: Pn(17) - T.iceT - .2, v: .6 }); T.punch.forEach(x => { A('whoosh', x - .3, { v: .6 }); A('clang', x); A('thwack', x, { v: .7 }); }); A('whoosh', T.throwT); A('clang', T.throwT + .45); A('bonk', T.throwT + .45); A('whoosh', T.throwT + .55, { v: .5 }); A('clunk', T.throwT + .97, { v: .7 });
  [0, .1, .2].forEach(x => A('shing', T.power - .2 + x, { v: .6 })); A('power', T.power, { d: 2.6, v: .7 }); A('horn', T.power + .4, { v: .7 }); A('stamp', T.power + .5, { v: .6 }); A('beam', T.crack - .2, { d: 1.7, v: .8 }); A('cracks', T.crack, { d: 1.2 }); A('glass', T.crack + .2, { v: .5 }); A('stamp', T.owners + .6); A('cheer', T.owners + .5, { d: 2, v: .5 }); A('power', T.smash - 1.4, { d: 1.4, v: .6 }); A('shing', T.smash - .6, { v: .6 }); A('clang', T.smash); A('ding', T.smash); A('whoosh', T.smash + .1); A('boom', T.smash + .5); A('cracks', T.smash + .5, { d: .9, v: .7 }); A('cheer', T.smash + .8, { d: 1, v: .5 });
  T.names.forEach((x, i) => { A('ding', x, { v: .7 }); A('boing', x - .1, { v: .4 }); void i; }); A('meow', T.names[1] + .2, { v: .5 }); A('power', Pn(21), { d: T.blast - Pn(21), v: .9 }); T.cd.forEach(x => A('ding', x)); A('beam', T.blast, { d: T.boom - T.blast + .1 }); A('jet', T.blast, { d: 2.6, v: .6 }); A('boom', T.blast, { v: .6 }); A('rumble', T.blast, { d: 3.2 }); A('cracks', T.boom - 1, { d: 1 }); A('boom', T.boom); A('glass', T.boom); A('firework', T.boom + .1); A('boom', T.boom + .25, { v: .7 }); for (let k = 0; k < 9; k++) A('clack', T.boom + .7 + k * .13, { v: .7 }); BAD.forEach((_, i) => A('bonk', T.boom + 1.15 + i * .08, { v: .6 })); A('dizzy', T.boom + 1.2, { d: .8, v: .5 }); W0(T.boom + 2.05, T.boom + 3.3); A('stamp', T.boom + 1.7); A('cheer', T.boom + 1.2, { d: 2.3, v: .9 });
  A('cheer', Pn(23), { d: 4, v: .5 }); [.4, 2, 3.8, 5.6].forEach(x => A('firework', Pn(23) + x, { v: .4 })); A('stamp', T.bigger - 1.2, { v: .7 }); A('stamp', T.bigger + .15); A('crackle', Pn(24), { d: T.cannon - Pn(24), v: .9 }); [0, .12, .24].forEach(x => { A('boom', T.cannon + x); A('firework', T.cannon + x + .15); }); A('cheer', T.cannon + .3, { d: 2.6, v: .9 }); A('horn', T.cannon + .3, { v: .5 });
  A('cheer', L.v25 + .3, { d: 2.4, v: .3 }); A('fall', T.cake - 1.1, { v: .4 }); A('thud', T.cake); A('splat', T.cake, { v: .5 }); A('boom', T.cake, { v: .4 }); A('shimmer', T.cake + .2); A('cheer', T.cake + .4, { d: 3, v: .6 }); A('horn', T.small + .8, { v: .4 }); A('ding', T.small, { v: .6 });
  A('lamp', P26 + .1); A('motor', P26 + .2, { d: T.over - P26 - .8, v: .25 }); for (let x = P26 + 1; x < T.over - 1; x += .8) A('clack', x + (x * 7 % 1) * .3, { v: .2 }); A('horn', T.steve - .3, { v: .5 }); A('pop', T.steve); A('cheer', T.steve + 1.1, { d: 2.3, v: .8 }); A('crickets', T.over - .3, { d: DUR - T.over - .5, v: .7 }); A('purr', T.over + 1.5, { d: 5, v: .4 }); A('shimmer', T.end - .4, { v: .4 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
