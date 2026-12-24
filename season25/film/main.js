// The Supreme CDO — season 25 of a brick toy film of a story by Ricky (8)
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
import { makePortal, makeIsland, makeGlitch } from './figs7.js';
import { makeMoo, makeSnake } from './figs9.js';
import { makeGoku, makeGon } from './figs10.js';
import { makeOPM, makeBigBeam } from './figs11.js';
import { makeBot, makeLanes, makeStreak } from './figs12.js';
import { makeJail } from './figs13.js';
import { makeMayor, makeSash, makeTopHat, makeWeb } from './figs14m.js';
import { VILLAGER, DRAGON, WATER, FUSION, addNose, addHorns } from './figs16c.js';
import { makeLights, PLAYERS } from './figs17c.js';
import { makeAuraFx, makeFoodTable } from './figs18.js';
import { makePlush, CHILL, makeMoon } from './figs19.js';
import { makeNightSky } from './figs13.js';
import { NORMAL, makeSky } from './figs21.js';
import { makeBanHammer, makeCannon, makeConfettiBlast } from './figs22.js';
import { makeHub } from './figs23.js';
import { makeGlitchWorld, makeGlitchBoss, makeHulkFig, makeFusion2, makePrison, makeRelay, RSTEP, relayY, makeRank, makeSoccer, makeSoccerBall, makeBasketball, makeCourt, HOOP, makeLegend, makeCdoCrown, NCDO, makeCdoTower, makeOffice, makeTwinWorlds, makeSplitter, makeTitleHammer, makeTowerPlaza } from './figs25.js';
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
const HERE = { day: 'home', night: 'tower' };
const SETS = {}; for (const k of ['home', 'race', 'glitch', 'relay', 'rank', 'soccer', 'court', 'tower', 'office']) { SETS[k] = new THREE.Group(); scene.add(SETS[k]); }
const put = (k, m, x, z, y = 0) => { const o = m.root || m; o.position.copy(N(x, z, y)); SETS[k].add(o); return m; };
const nsky = makeNightSky(318); nsky.position.copy(N(0, 0)); scene.add(nsky);
const blue = makeSky(316, [[0, '#2f86e0'], [.45, '#8fd0ff'], [.55, '#e8f6ff'], [1, '#6a9ad0']], 26);
const SKY = { day: blue, race: blue, rank: blue, tower: blue, office: blue, soccer: blue, glitch: makeSky(316, [[0, '#1a0a3a'], [.4, '#5a1a8a'], [.52, '#ff5ab8'], [.6, '#4ad8ff'], [1, '#120824']], 0, 400), court: makeSky(316, [[0, '#101838'], [.45, '#2a3a78'], [.56, '#5a6ab0'], [1, '#0a1024']], 0, 200) }; SKY.relay = SKY.glitch;
new Set(Object.values(SKY)).forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
const hub = put('home', makeHub(), 0, -6), portal = makePortal(4.4); portal.light.intensity = 0; scene.add(portal.root); const glitches = makeGlitch(scene, 70);
put('race', makeIsland(170, 52, '#3f7fd0', '#3a3e43', '#f2cd37'), 0, 0); const lanes = put('race', makeLanes(150, [-9, 0, 9]), 0, 0, .1), arch = put('race', makeArch(26, 14, 'FINISH'), 46, 0); arch.rotation.y = -PI / 2;
const world = put('glitch', makeGlitchWorld(), 0, 0), prison = put('glitch', makePrison(), 31, -10), relay = put('relay', makeRelay(), 0, 0);
put('rank', makeRank(), 0, 0); const field = put('soccer', makeSoccer(), 0, 0), court = put('court', makeCourt(), 0, 0); put('office', makeOffice(), 0, 0);
put('tower', makeTowerPlaza(), 0, -6); const TX = -25, TZ = -29, tower = put('tower', makeCdoTower(), TX, TZ), twins = put('tower', makeTwinWorlds(11), 38, -70, 62);
const moon = put('tower', makeMoon(12), 90, -190, 105), food = put('tower', makeFoodTable(), 30, -4), podium = put('tower', new THREE.Group(), 0, 4); [['#f2b81a', 6, 1.6, 0], ['#f8fafc', 4.6, 1.4, 1.6]].forEach(([c, r, hh, y]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, hh, 44), plastic(c)); m.position.y = y + hh / 2 + .3; m.castShadow = m.receiveShadow = true; podium.add(m); });
const CAN = [[-26, -4, .25], [26, -8, -.25]], cannons = CAN.map(([x, z, r]) => { const c = put('tower', makeCannon(), x, z); c.tilt.rotation.z = r; return c; });
twins.scale.setScalar(1.75); const POLE = [[-46, -8], [-14, -17], [16, -17], [46, -12], [-46, 24], [46, 24]], lights = [[0, 1], [1, 2], [2, 3], [0, 4], [3, 5]].map(([a, b]) => { const l = makeLights(14); l.set(Nc(POLE[a][0], 17, POLE[a][1]), Nc(POLE[b][0], 17, POLE[b][1])); SETS.tower.add(l); return l; });
POLE.forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(.6, 17, .6), plastic('#d8d2c4')); p.position.copy(N(x, z, 8.5)); SETS.tower.add(p); lights.push(p); });
const GX = 22, GZ = -9, GS = 1.7, GR = -.72, giant = makeFusion2(); scene.add(giant.root); const cage = makeJail(15, 11, 10); cage.root.scale.setScalar(.95); scene.add(cage.root);
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const hatR = makeTopHat(), crownR = makeCdoCrown();
{ const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); hatR.position.y = 2; crownR.position.y = 2; f.head.add(hatR, crownR); f.body.add(makeSash()); reg('ricky', f); }
reg('mayor', makeMayor()); { const f = makeBot(); const h = makeTopHat(); h.position.y = 2; f.head.add(h); f.body.add(makeSash()); reg('bot0', f); }
reg('steve', makeFig(CAST.steve)); reg('toast', makeDragon(), 'plush'); reg('moo', makeMoo(.24), 'moo'); reg('snaky', makeSnake(), 'snake'); reg('chill', makePlush(CHILL), 'plush');
reg('opm', makeOPM()); reg('gon', makeGon()); reg('goku', makeGoku()); reg('spider', makeFig(CAST.spider));
reg('own1', makeFig(CAST.owner)); reg('own2', makeFig({ ...CAST.owner, shirt: '#2f9e44', pants: '#1f4a2a', cape: '#f2cd37', skin: '#c99a6e' })); reg('own3', makeFig({ ...CAST.owner, shirt: '#d8691a', pants: '#5a2a14', cape: '#1d6fd6', skin: '#8a5a3a' }));
{ const f = makeFig(NCDO), c = makeCdoCrown(); c.position.y = 2; f.head.add(c); reg('ncdo', f); } for (let i = 0; i < 4; i++) reg('leg' + i, makeLegend(i));
reg('boss', makeGlitchBoss()); reg('hulk', makeHulkFig()); reg('iron', makeIron());
const BAD = ['boss', 'hulk', 'iron'], CDOS = ['ricky', 'own1', 'ncdo'], TEAM = ['steve', 'snaky', 'goku', 'gon', 'opm'], CREW = ['ricky', 'steve', 'opm', 'goku', 'gon', 'toast', 'moo', 'snaky', 'spider'], OWN = ['own1', 'own2', 'own3'], LEG = ['leg0', 'leg1', 'leg2', 'leg3'];
const FOLK = [VILLAGER, DRAGON, WATER, FUSION, NORMAL[0], NORMAL[1], NORMAL[2], NORMAL[3], PLAYERS[1], PLAYERS[2]]; FOLK.forEach((s, i) => { const f = makeFig(s); if (i === 0) addNose(f); if (i === 1) addHorns(f); reg('f' + i, f, 'fig', { i }); });
// things they hold
const banH = CDOS.map(n => { const h = makeBanHammer(); ACT[n].f.arms[1].hand.add(h); return h; });
const wpnC = makeSplitter(), wpnR = makeSplitter(); [[wpnC, 'ncdo'], [wpnR, 'ricky']].forEach(([w, n]) => { w.scale.setScalar(.72); ACT[n].f.arms[1].hand.add(w); });
const TH = [['CDO', '#f8fafc', '#f2b81a', '#1d4fa8'], ['MAYOR', '#f2b81a', '#6b3fa0', '#3a1a5e'], ['BAN', '#e4231b', '#1b1b22', '#ffffff']].map(a => add(makeTitleHammer(...a)));
const sball = add(makeSoccerBall(1.05)), bball = add(makeBasketball(1.05)); const baton = add(new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 2.6, 14), glow('#ffd23a', 2)));
const orbs3 = ['#ffd23a', '#5ae8ff', '#ff6ad0'].map(c => { const o = add(new THREE.Mesh(new THREE.IcosahedronGeometry(.85, 3), glow(c, 2.4))), s = new THREE.Mesh(new THREE.SphereGeometry(1.4, 24, 16), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .35, depthWrite: false, blending: THREE.AdditiveBlending })); o.add(s); return o; });
const streaks = CREW.concat(OWN).map((n, i) => { const s = makeStreak(['#ffd23a', '#7ff0ff', '#ff9ae8', '#7dff7a'][i % 4]); scene.add(s); s.userData.n = n; return s; });
const auraR = makeAuraFx('#ffd23a', 4.6), auraR2 = makeAuraFx('#5ae8ff', 3.4); scene.add(auraR, auraR2);
const BM = { gold: '#ffd23a', goku: '#4a9aff', spl1: '#3fe07a', spl2: '#ff4ad8', light: '#ffe9a0', pun: '#ffe04a' }, beams = Object.fromEntries(Object.entries(BM).map(([k, c]) => { const b = makeBigBeam(c, k === 'light' ? 5 : k === 'goku' ? 1.5 : 1); scene.add(b); return [k, b]; }));
const webs = [0, 1].map(() => { const w = makeWeb(); w.scale.set(3, 1, 3); scene.add(w); return w; });
const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), glow('#fff4d0', 3)), orbs = new THREE.Mesh(new THREE.SphereGeometry(1.5, 28, 18), new THREE.MeshBasicMaterial({ color: '#c08aff', transparent: true, opacity: .4, depthWrite: false, blending: THREE.AdditiveBlending })); orb.add(orbs); scene.add(orb);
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
const Pn = i => +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2), PP = [...Array(30)].map((_, i) => i && i < 29 ? Pn(i) : 0);
const aim = (p, a = -1.5) => { p.armL = [a, -.12]; p.armR = [a, -.12]; return p; };
const scared = (p, t, k) => { p.armL = p.armR = [-2.5, -.35]; p.x += Math.sin(t * 38 + k) * .07; p.look = Math.sin(t * 7 + k) * .35; return p; };
const dance = (p, t, k) => { const s = Math.sin(t * 7.5 + k); p.armL = [-1.6 - s * 1.1, .4]; p.armR = [-1.6 + s * 1.1, .4]; p.roll = s * .1; p.y = (p.y || 0) + Math.abs(s) * .8; p.ry += Math.sin(t * 2 + k) * .4; return p; };
const run = (p, t, k) => walkA(p, t * 1.7, k, .95), wave = (p, t, k) => { p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .35]; return p; };
const walkTo = (p, t, k, A, D, a, b) => { const u = clamp(seg(t, a, b), 0, 1); p.x = lerp(A[0], D[0], u); p.z = lerp(A[1], D[1], u); if (u > 0 && u < 1) { walkA(p, t, k); p.ry = faceTo(A[0], A[1], ...D); } return u; };
// super speed: everybody dashes between marks, then teleports between them
const SLOT = [[0, 12], [-26, 8], [14, 13], [-12, 14], [26, 9], [7, 5], [-18, 3], [-6, 6], [20, 1], [-32, 14], [34, 14], [0, 1]];
const zoomAt = (i, t) => { const e = .85, u = (t - PP[2] - .3) / e + i * .17, n = Math.max(0, Math.floor(u)), f = u < 0 ? 1 : u - n, S = k => SLOT[(i * 5 + k * 7 + 1200) % 12]; return { a: S(n - 1), b: S(n), f, n }; };
const RLEG = ['steve', 'gon', 'goku', 'ricky'], RA = PP[9] + .35, RB2 = PP[10] - .35, RX = 24 * RSTEP, rx = t => clamp(seg(t, RA, RB2), 0, 1) * RX;
const ry = x => { const i = Math.floor(x / RSTEP), f = x / RSTEP - i; return lerp(relayY(i), relayY(i + 1), f) + Math.sin(f * PI) * 2.2; };
const LINEUP = { steve: -24, snaky: -15.5, goku: -7, gon: 7.5, opm: 16, ricky: 0 }, BOSS = [0, -8];
const FIGHT = { ricky: [-6, 8], own1: [-14, 5], ncdo: [2, 4], steve: [-20, 10], goku: [-27, 5], opm: [-33, 10], gon: [-39, 5], spider: [-22, 1], snaky: [-28, 15], toast: [-42, 14], moo: [-48, 8], leg0: [-34, 0], leg1: [-41, -1], leg2: [-47, 1], leg3: [-53, 4], own2: [-54, 11], own3: [-59, 6] };
const PARTY = i => { const r = Math.floor(i / 9), c = i % 9; return [-37 + c * 9.2 + (r % 2) * 4, [19, 12, -3, -9][r]]; };
const BLK = [[-2, 2], [6, -5], [12, 5], [18, -3], [25, 4]], DRIB = [[-22, 6], [-6, 6], [1, -3], [9, 1], [15, 8], [22, 0], [30, -1]];
const drib = t => { const u = eio(clamp(seg(t, T.brk - .1, T.kick2 - .1), 0, 1)) * (DRIB.length - 1), i = Math.min(DRIB.length - 2, Math.floor(u)), f = u - i; return [lerp(DRIB[i][0], DRIB[i + 1][0], f), lerp(DRIB[i][1], DRIB[i + 1][1], f), Math.atan2(DRIB[i + 1][0] - DRIB[i][0], DRIB[i + 1][1] - DRIB[i][1])]; };
const jumpAt = t => { const u = clamp(seg(t, T.jump + .5, T.slam), 0, 1), r = clamp(seg(t, T.jump - .3, T.jump + .5), 0, 1), d = up(t, T.slam + .5, T.slam + .95); return { x: lerp(lerp(-4, 9, r), HOOP.x - 2.9, u), y: (8.6 * Math.sin(u * PI / 2) + Math.sin(u * PI) * 3) * (1 - d), z: lerp(3, 0, u), u, d }; };

function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, pl = placeAt(t), folk = A.i !== undefined, idx = CREW.indexOf(n), ow = OWN.indexOf(n), lg = LEG.indexOf(n), fig = ty === 'fig', plu = ty === 'plush';
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25;
  if (pl === 'day') {
    if (t < PP[2]) { const S = idx >= 0 ? [[0, 14], [7, 12], [-7, 12], [14, 13], [-14, 13], [20.5, 14], [-21, 14], [27, 15], [-27, 9]][idx] : ow >= 0 ? [-10 + ow * 10, 3] : folk ? [-40 + A.i * 8.8, -4 - (A.i % 2) * 5] : null; if (!S) return OFF; p.x = S[0]; p.z = S[1]; p.ry = -S[0] * .01; if (inn(t, 1, 5.4)) { if (fig) wave(p, t, k); else glad(p, n, t, k); } return p; }
    if (t < PP[3]) { if (idx < 0 && ow < 0) return OFF; const i = idx >= 0 ? idx : 9 + ow, z = zoomAt(i, t), tele = t > T.tele - .1; if (tele) { const f = z.f; [p.x, p.z] = f < .14 ? z.a : z.b; p.scale = f < .14 ? Math.max(.02, 1 - f / .14) : Math.min(1, .02 + (f - .14) / .16); p.y = f < .3 ? Math.sin(f / .3 * PI) * 2 : 0; if (f > .35) glad(p, n, t, k); return p; } const u = eo(clamp(z.f / .24, 0, 1)); p.x = lerp(z.a[0], z.b[0], u); p.z = lerp(z.a[1], z.b[1], u); if (u < 1) { p.ry = Math.atan2(z.b[0] - z.a[0], z.b[1] - z.a[1]); p.lean = .4; run(p, t, k); } else if (fig) p.armL = p.armR = [-.5, .95]; return p; }
    if (idx < 0 && ow < 0) return OFF; const Q = { ricky: [0, 11], steve: [7, 11], opm: [-7, 11], goku: [14, 9], gon: [-14, 9], toast: [20.5, 11], moo: [-21, 12], snaky: [27, 13], spider: [-28, 9], own1: [-10.5, 3], own2: [0, 4], own3: [10.5, 3] }[n]; [p.x, p.z] = Q; p.ry = -Q[0] * .02;
    if (t < T.rip) { if (fig && ow < 0) { p.sit = 1; p.armL = p.armR = [-.5, .5]; p.nod = Math.sin(t * 2.4 + k) * .12; } if (t > T.rip - .45 && fig) p.look = .6 * Math.sin(k); return p; }
    p.ry = PI + Q[0] * .05 * (Q[0] ? 1 : 0); const u = clamp(seg(t, T.rip, T.rip + .35), 0, 1); p.y = Math.sin(u * PI) * 2.4; p.z += up(t, T.rip, T.rip + .5) * 3; return u < 1 ? p : scared(p, t, k);
  }
  if (pl === 'race') {
    if (idx >= 0 && idx < 6) { const ln = [0, 9, -9, 3.4, -5.6, 12.4][idx], x0 = -44 - (idx > 2 ? 6 : 0); const u = clamp(seg(t, T.blink + idx * .03, T.blink + .3 + idx * .03), 0, 1), y0 = [57, 64, 60, 69, 74, 53][idx]; p.x = lerp(x0, y0, u); p.z = ln; p.ry = PI / 2; if (t < T.blink) { p.lean = .3; p.armL = [-.9, .1]; p.armR = [.7, .1]; p.legs = [.4, -.4]; p.y = Math.abs(Math.sin(t * 6 + k)) * .25; } else if (u < 1) { p.lean = .5; run(p, t, k); } else { p.ry = -.6; glad(p, n, t, k); } return p; }
    if (folk && A.i < 6) { const ln = [-3.4, 5.6, -12.4, 0, 0, 0][A.i]; if (A.i > 2) { p.x = -20 + (A.i - 3) * 24; p.z = -19; return wave(p, t, k); } p.x = -40 + Math.max(0, t - T.blink) * 5; p.z = ln; p.ry = PI / 2; if (t < T.blink) { p.lean = .3; p.legs = [.4, -.4]; } else if (t < T.blink + 1) run(p, t, k); else { p.ry = .5; p.armL = p.armR = [-.6, .95]; p.look = .6; p.x = -35; } return p; } return OFF;
  }
  if (pl === 'glitch') {
    if (t < T.smash) return OFF; const inP = n === 'moo' || n === 'toast', prY = prisonY(t);
    if (n === 'boss') { if (t < T.pop - .1) return OFF; const u = clamp(seg(t, T.pop - .1, T.pop + .7), 0, 1), v = arc(V(0, 9, -20), V(BOSS[0], 0, BOSS[1]), u, 7); p.x = v.x; p.y = v.y; p.z = v.z; p.cape = 1; if (u < 1) { p.armL = p.armR = [-2.4, .8]; return p; } if (t < PP[7]) { p.armL = p.armR = t > T.steal - .3 ? [-1.9, .5] : [-2.6, .7]; if (t > T.steal + 1) p.nod = -.3 + Math.sin(t * 12) * .12; } else if (t < PP[8]) { p.ry = faceTo(p.x, p.z, 31, -8); p.armR = [-1.7, .1]; } else if (t < PP[9]) { p.armL = p.armR = [-.5, .95]; p.nod = Math.sin(t * 5) * .1; } else { const g = seg(t, T.grab, T.grab + 1.1); if (g > 0) { p.ry = g * 16; p.roll = Math.sin(g * 9) * .3; p.armL = p.armR = [-1.6, 1.3]; if (g > .5) { const w = clamp((g - .5) * 2, 0, 1), a = arc(V(...[BOSS[0], 0, BOSS[1]]), V(0, 10, -20), w, 6); p.x = a.x; p.y = a.y; p.z = a.z; p.scale = 1 - w * .95; if (w >= 1) return OFF; } } } return p; }
    if (inP) { if (t < PP[7] - .1) { if (t < PP[6]) return OFF; p.x = n === 'moo' ? 22 : 29; p.z = 9; p.ry = -.5; return scared(p, t, k); } if (t < T.lock) { p.x = n === 'moo' ? 28.6 : 33.6; p.z = -9; return scared(p, t, k); } if (t < T.open + .4) { p.x = n === 'moo' ? 28.6 : 33.6; p.z = -9.4; p.y = 3 + Math.max(0, prY); p.ry = -.15; return scared(p, t, k); } const u = clamp(seg(t, T.open + .4 + (n === 'moo' ? 0 : .25), T.open + 1.1 + (n === 'moo' ? 0 : .25)), 0, 1), v = arc(V(31, 3, -7), n === 'moo' ? V(19, 0, 9) : V(27, 0, 8), u, 6); p.x = v.x; p.y = v.y; p.z = v.z; p.ry = -.3; return u < 1 ? p : glad(p, n, t, k); }
    if (ow >= 0) { p.x = [-24, -15, -30][ow]; p.z = [5, 9, 11][ow]; if (t < PP[6]) { p.ry = .6; return scared(p, t, k); } p.ry = faceTo(p.x, p.z, ...BOSS); if (t < T.steal) return scared(p, t, k); if (t < T.steal + .9) { p.armL = p.armR = [-1.5, .3]; p.lean = .15; return p; } if (t < T.grab + 1) { p.nod = .5; p.armL = p.armR = [-.1, .05]; p.y = -0; if (t > PP[8]) { p.x -= 14; } return p; } p.ry = .3; return glad(p, n, t, k); }
    if (t < PP[6]) { const S = { ricky: [0, 12], steve: [8, 13], opm: [-8, 13], goku: [15, 11], gon: [15, 3], snaky: [4, 18], spider: [-6, 5], }[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = Math.sin(t * 2 + k) * .8; return scared(p, t, k); }
    if (t < PP[8]) { const S = { ricky: [12, 5], steve: [18.5, 7], opm: [17, 0], goku: [24, 3], gon: [25.5, 9] }[n]; if (!S || t > PP[7]) return OFF; [p.x, p.z] = S; p.ry = faceTo(p.x, p.z, ...BOSS); return scared(p, t, k); }
    if (t < PP[9]) { if (n === 'spider') { if (t < T.swing - .2) return OFF; const u = clamp(seg(t, T.swing - .2, T.swing + .95), 0, 1); p.x = lerp(-62, 24.5, eio(u)); p.y = 26 * (1 - Math.sin(u * PI / 2 * 1)) + Math.cos(u * PI) * -0 + (u < 1 ? 4 * Math.sin(u * PI) : 0); p.z = 12; if (u < 1) { p.ry = PI / 2; p.armR = [-2.9, .1]; p.legs = [.8, .3]; p.lean = .3; return p; } p.ry = -.15; p.armL = p.armR = [-1.5, .2]; p.legs = [.3, -.3]; return p; } if (!(n in LINEUP)) return OFF; p.x = LINEUP[n]; p.z = 12; const i = TEAM.indexOf(n), a = i < 0 ? 0 : T.names[i]; if (n === 'ricky') { p.armR = [-2.85, .2]; p.armL = [-.5, .9]; return p; } if (t > a - .1) { p.y = pulse(t, a - .1, .45) * 2.2; p.armL = p.armR = t < a + .5 ? [-2.8, .5] : [-.4, .95]; } return p; }
    { const S = (t > T.reboot - .1 ? { ricky: [0, 19], steve: [-13, 15], goku: [-6.5, 16], gon: [6.5, 16], opm: [13, 15], snaky: [-20, 17], spider: [-19, 6] } : { ricky: [-3, 5], steve: [-15, 0], goku: [-21, -3], gon: [-28, 1], opm: [14, -6], snaky: [-36, 4], spider: [20, -7] })[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = faceTo(p.x, p.z, ...BOSS); if (n === 'ricky') { const u = clamp(seg(t, PP[10], T.grab + .15), 0, 1); if (t < T.reboot - .1) { p.x = lerp(-34, 9, u); p.z = lerp(8, 2, u); } if (u < 1) { p.ry = PI / 2 + .1; p.lean = .35; run(p, t, k); if (u > .5) p.armR = [-1.6, -.2]; return p; } p.ry = 0; if (t < T.open - .1) { p.armL = p.armR = [-2.85, .3]; return p; } } if (t > T.reboot - .1) p.ry = 0; return glad(p, n, t, k); }
  }
  if (pl === 'relay') {
    const X = rx(t), c = Math.min(3, Math.floor(X / (6 * RSTEP))), r = RLEG.indexOf(n);
    if (n === 'boss') { p.x = 25 * RSTEP; p.y = relayY(25); p.ry = -PI / 2 + .3; p.armL = p.armR = [-.6, .95]; return p; }
    if (n === 'spider') { p.x = X - 5 + Math.sin(t * 2) * 3; p.y = 9 + Math.sin(t * 4) * 3; p.z = -5; p.ry = PI / 2; p.armR = [-2.9, .1]; p.armL = [-1, .5]; p.legs = [.7 * Math.sin(t * 4), .5]; p.lean = .3; return p; }
    if (r < 0) return OFF; if (r > c) { p.x = r * 6 * RSTEP; p.y = relayY(r * 6); p.ry = PI / 2 - .3; p.look = -.9; p.armL = [.9, .3]; p.armR = [-.5, .2]; p.y += Math.abs(Math.sin(t * 9)) * .4; return p; }
    p.x = Math.max(0, X - 4.6 * (c - r)); p.y = ry(p.x); p.z = c === r ? 1.2 : [-2.2, 2.6, -2.4, 0][r]; p.ry = PI / 2; p.lean = .35; run(p, t, k); if (X % (6 * RSTEP) > 5 * RSTEP && r === c) p.armR = [-1.6, 0]; return p;
  }
  if (pl === 'rank') {
    const at2 = (i, x) => { p.x = x; p.z = -6 * i + .9; p.y = 6 * (i + 1) + .27; const a = T.rank[i]; if (t > a - .1) { const b = pulse(t, a - .1, .5); p.y += b * 2; if (t < a + 1.6 || i === 4) { p.armL = p.armR = [-2.7 + Math.sin(t * 9 + k) * .2, .4]; } } return p; };
    if (folk && A.i < 7) return at2(0, -19.5 + A.i * 6.5); if (folk) return at2(1, (A.i - 8) * 10); if (ow >= 0) return at2(2, [0, -8, 8][ow]); if (n === 'ricky' || n === 'mayor' || n === 'bot0') return at2(3, { ricky: 3.9, mayor: -5.2, bot0: 7.9 }[n]); if (n === 'ncdo') return at2(4, 0); return OFF;
  }
  if (pl === 'soccer') {
    if (t < PP[15]) {
      if (n === 'leg0') { p.x = 35; p.z = 1; p.ry = -PI / 2 + .5; if (t < T.kick - 1) { p.x = 14; p.z = 5; p.ry = -.1; if (inn(t, L.v14 + 1, L.v14 + 3.2)) { const a = pulse(t, L.v14 + 1.4, .7); p.y = a * 3.5; p.armL = p.armR = a > .1 ? [-2.8, .3] : [.3, .75]; } return p; } if (t > T.kick + .5) { const u = clamp(seg(t, T.kick + .5, T.goal), 0, 1); p.z = lerp(1, 6, u); p.y = Math.sin(u * PI * .8) * 3 * (t < T.goal + .3 ? 1 : 0); p.roll = u * -1.0 * (t < T.goal + .4 ? 1 : 0); p.armL = p.armR = [-2.9, .3]; if (t > T.goal + .4) { p.armL = p.armR = [-1.2, .1 + Math.abs(Math.sin(t * 12)) * .15]; p.ry = -.6; } } else { p.x = 35; p.z = lerp(5, 1, up(t, T.kick - 1, T.kick)); p.armL = p.armR = [-.8, .9]; p.x += Math.sin(t * 8) * .3; } return p; }
      if (n === 'ricky') { p.x = 4; p.z = 6; p.ry = PI / 2; if (t < T.kick - 1) { p.ry = .4; p.armL = p.armR = [-.5, .95]; return p; } const u = clamp(seg(t, T.kick - .9, T.kick), 0, 1); p.x = lerp(4, 11.6, u); if (u < 1) { run(p, t, k); return p; } if (t < T.kick + .5) { p.legs = [.4, -1.3 * (1 - seg(t, T.kick + .2, T.kick + .5))]; p.lean = -.2; p.armL = [-1.4, .6]; return p; } p.ry = t > T.goal ? .5 : PI / 2; if (t > T.goal) glad(p, n, t, k); return p; }
    } else {
      if (n === 'leg1') { p.x = 30; p.z = 5; p.ry = -.6; if (t < T.brk - 1.2) { p.x = 6; p.z = 9; p.ry = 0; p.armL = p.armR = t > L.v15 + 1.1 && t < L.v15 + 2.4 ? [-2.8, .3] : [-.5, .95]; p.y = pulse(t, L.v15 + 1.1, .5) * 2; return p; } p.x = 34; const u = up(t, T.kick2, T.goal2); p.z = lerp(-1, 5, u); if (t > T.goal2 + .3) { p.ry = -.5; p.armL = p.armR = [-1.2, .1 + Math.abs(Math.sin(t * 12)) * .15]; } else { p.ry = -PI / 2; p.armL = p.armR = [-.9, .9]; } return p; }
      if (folk && A.i < 5) { const B0 = BLK[A.i], d = drib(t); if (t < T.brk - .1) { const a = A.i / 5 * PI * 2 + t * .6; p.x = -22 + Math.cos(a) * 6; p.z = 5 + Math.sin(a) * 5; p.ry = faceTo(p.x, p.z, -22, 5); p.armL = p.armR = [-1.4, .9]; return p; } p.x = B0[0]; p.z = B0[1]; const past = clamp((d[0] - B0[0] + 3) / 5, 0, 1); p.ry = -PI / 2; if (past > 0) { p.ry += past * 7; p.roll = past < 1 ? .4 * Math.sin(past * PI) : 0; p.sit = past; p.armL = p.armR = [-1.8, .8]; if (past >= 1) p.tilt = Math.sin(t * 7 + k) * .3; } else { p.armL = p.armR = [-1.4, 1]; run(p, t * .6, k); p.armL = p.armR = [-1.4, 1]; } return p; }
      if (n === 'ricky') { if (t < T.brk - .1) { p.x = -22; p.z = 5; p.ry = PI / 2 + Math.sin(t * 5) * .7; p.x += Math.sin(t * 5) * 1; return walkA(p, t, k); } const d = drib(t); p.x = d[0]; p.z = d[1]; p.ry = d[2]; if (t < T.kick2 - .1) { run(p, t, k); p.lean = .25; return p; } p.ry = PI / 2; if (t < T.kick2 + .4) { p.legs = [.4, -1.3]; p.lean = -.2; return p; } if (t > T.goal2) { p.ry = .4; glad(p, n, t, k); } return p; }
    }
    const S = { steve: -26, goku: -18, gon: -10, opm: -2, toast: 6, moo: 14, snaky: 22, own1: -34, spider: 30 }[n]; if (S === undefined) return OFF; p.x = S; p.z = -25; return t > (t < PP[15] ? T.goal : T.goal2) - .05 ? glad(p, n, t, k) : wave(p, t, k);
  }
  if (pl === 'court') {
    if (t < PP[17]) {
      if (n === 'leg2') { if (t < T.shoot - .4) { p.x = 13; p.z = 1; p.ry = t < L.v16 + 2 ? .1 : -PI / 2 + .3; p.armL = p.armR = t < L.v16 + 2 ? [-.5, .95] : [-2, .9]; if (inn(t, L.v16 + 1.2, L.v16 + 1.9)) p.armR = [-2.9, .2]; return p; } p.x = 13; p.z = 1; p.ry = -PI / 2 + .1; const a = pulse(t, T.shoot + .05, 1); p.y = a * 3.4; p.armL = p.armR = [-2.9, .2]; if (t > T.inn) { p.ry = .4; p.y = 0; p.armL = p.armR = [-1.2, .1 + Math.abs(Math.sin(t * 12)) * .15]; } return p; }
      if (n === 'ricky') { p.x = 1; p.z = 3; p.ry = PI / 2; if (t < T.shoot - .1) { p.x += Math.sin(t * 3) * 1.5; walkA(p, t, k); p.armR = [-.9 + Math.sin(t * 11) * .3, .1]; return p; } const a = pulse(t, T.shoot - .05, 1.1); p.y = a * 5; p.armL = p.armR = [-2.75, -.1]; if (t > T.inn) { p.y = 0; p.ry = .6; glad(p, n, t, k); } return p; }
    } else {
      if (n === 'leg3') { if (t < T.jump - .5) { p.x = 13; p.z = 2; p.ry = -.1; p.armL = p.armR = [-.5, .95]; if (inn(t, L.v17 + 1.3, L.v17 + 2.2)) p.armR = [-2.9, .2]; return p; } p.x = 21; p.z = -3; p.ry = -PI / 2 + .2; p.y = pulse(t, T.jump + .7, 1.3) * 3; p.armL = p.armR = [-2.9, .3]; if (t > T.slam + .4) { p.y = 0; p.x = 20; p.z = -4; p.ry = .6; p.armL = p.armR = [-1.2, .1 + Math.abs(Math.sin(t * 12)) * .15]; } return p; }
      if (n === 'ricky') { if (t < T.jump - .4) { p.x = 3; p.z = 4; p.ry = .5; p.armR = [-.9 + Math.sin(t * 11) * .3, .1]; if (t < L.v17 + 2.2) p.look = .5; return p; } const j = jumpAt(t); p.x = j.x; p.y = j.y; p.z = j.z; p.ry = PI / 2; if (j.u <= 0) { run(p, t, k); p.lean = .3; } else if (j.d < 1) { p.armR = t < T.slam - .1 ? [-2.95, .1] : [-2.2, .1]; p.armL = [-.9, .8]; p.legs = [.8, -.5]; p.lean = .1; } if (j.d >= 1) { p.ry = .3; p.x = HOOP.x - 6; glad(p, n, t, k); } else if (j.d > 0) p.x = lerp(HOOP.x - 2.9, HOOP.x - 6, j.d); return p; }
    }
    const S = { steve: -30, goku: -23, gon: -16, opm: -9, toast: -1, moo: 7, snaky: 15, own1: 23, spider: 30 }[n]; if (S === undefined) return OFF; p.x = S; p.z = -19.5; return t > (t < PP[17] ? T.inn : T.slam) - .05 ? glad(p, n, t, k) : wave(p, t, k);
  }
  if (pl === 'office') {
    if (n === 'ncdo') { p.x = -7; p.z = -7; p.ry = .5; if (t < T.choose) p.armR = [-1.5, .9]; else glad(p, n, t, k); return p; }
    if (n === 'ricky') { p.x = 3; p.z = -5; p.ry = .5; if (t < T.choose - .3) { p.armR = [-1.9, .1]; p.ry = .7 + Math.sin(t * 1.8) * .5; p.tilt = .15; return p; } p.ry = faceTo(3, -5, 7, 4); if (t < T.choose + 1.3) { p.armR = [-1.6, -.1]; return p; } p.ry = PI / 2 * .85; const w = T.choose + 2; if (t > w - .4 && t < w + .5) { p.armR = [-2.4, -.1]; return p; } return t > w ? cheerA(p, t, k) : p; }
    const S = { own1: [9, 5], steve: [16, 4], goku: [22.5, 2], opm: [28, -1], toast: [22, -6], gon: [24, 8], snaky: [-15, 1], moo: [30, 7] }[n]; if (!S) return OFF; [p.x, p.z] = S; p.ry = faceTo(p.x, p.z, 0, -6) * .55;
    if (n === 'own1' && t > T.choose + .4) { const u = walkTo(p, t, k, S, [9.2, -4.4], T.choose + .4, T.choose + 1.4); if (u >= 1) { p.ry = -PI / 2 * .8; const w = T.choose + 2; if (t > w - .4 && t < w + .5) p.armR = [-2.4, -.1]; else if (t > w) { p.ry = -.5; cheerA(p, t, k); } } return p; }
    if (t < T.choose) { if (fig) wave(p, t, k); else p.y = Math.abs(Math.sin(t * 6 + k)) * .6; return p; } return t > T.choose + 1.6 ? glad(p, n, t, k) : p;
  }
  // the tower plaza, by day
  if (pl === 'tower') {
    if (t < PP[14]) {   // the two worlds are stuck; the CDO has the weapon
      if (n === 'ncdo') { p.x = -2; p.z = 2; if (t < T.weap - .1) { p.ry = PI * .8; p.nod = -.3; return p; } p.ry = t < PP[12] ? .1 : -.5; p.armR = [-2.9, .1]; if (t > PP[13]) { p.armR = [-1.1, .5]; p.armL = [-.5, .9]; if (inn(t, T.four, T.four + 3)) p.armL = [-2.6, .5]; } return p; }
      if (n === 'ricky') { p.x = t > PP[13] ? -10 : -9; p.z = t > PP[13] ? 5 : 9; p.ry = t > PP[13] ? 1 : 2.6; p.nod = t < T.weap ? -.35 : 0; if (t > PP[13] && inn(t, L.v13 + 2.6, L.v13 + 4.4)) { p.armR = [-1.5, 0]; p.y = Math.abs(Math.sin(t * 7)) * .3; } else if (t > T.four + 2.6) cheerA(p, t, k); else if (t < T.weap) p.armR = [-2.3, .3]; return p; }
      const S = { own1: [-17, 7], steve: [-23, 11], goku: [6, 11], gon: [13, 9], opm: [20, 11], toast: [-30, 8], moo: [27, 12], snaky: [-15, 14], spider: [-37, 11], mayor: [34, 8], bot0: [40, 12] }[n]; if (!S) return OFF; [p.x, p.z] = S; if (t < T.weap) { p.ry = PI - .4 - p.x * .012; p.nod = -.35; p.armR = [-2.2, .4]; return p; } p.ry = faceTo(p.x, p.z, -4, 3) * .7; if (t > T.four + 2.6) glad(p, n, t, k); return p;
    }
    if (t < PP[20]) {
      if (lg >= 0) { const X = [-20, -12.5, 12.5, 21][lg], a = PP[18] + .3 + lg * .35, u = clamp(seg(t, a, a + .55), 0, 1); p.x = X; p.z = 6; if (t < PP[19]) { p.y = (1 - u) * 0 + Math.sin(u * PI) * 5; p.x = lerp(X * 3.2, X, u); if (u <= 0) return OFF; if (u >= 1) p.armL = p.armR = t > T.crown ? [-2.7 + Math.sin(t * 9 + k) * .2, .4] : [-.5, .95]; p.ry = -X * .02; return p; } }
      if (n === 'ncdo') { p.x = -6; p.z = 1; p.ry = .8; if (t < T.crown) p.armR = [-1.6 - .9 * up(t, T.crown - .8, T.crown), .1]; else { p.ry = .3; glad(p, n, t, k); } if (t > PP[19]) { p.x = -11; p.armL = p.armR = [-2.2, .7]; p.y = 0; if (t > T.split) glad(p, n, t, k); } return p; }
      if (n === 'ricky') { p.z = 7; if (t < T.crown) { p.y = Math.sin(clamp(seg(t, T.crown - .5, T.crown), 0, 1) * PI) * .4; return p; } if (t < PP[19]) { p.armL = p.armR = [-2.85, .5]; p.y = 1 + Math.sin(t * 3) * .5; return p; } p.armR = [-2.95, .06]; p.armL = [-2.85, .0]; if (t < T.hold) return p; if (t < T.split) { p.x = Math.sin(t * 33) * .25 + Math.sin(t * 5) * .8; p.roll = Math.sin(t * 9) * .14; p.legs = [.3, -.3]; p.armR = [-2.95, .06 + Math.sin(t * 11) * .1]; if (t > T.fire) { p.ry = PI * .8; p.roll *= .4; p.armR = [-2.5, .05]; p.armL = [-2.4, 0]; } return p; } p.ry = t > T.split + 1.8 ? 0 : PI * .8; p.armR = [-2.5, .05]; if (t > T.split + 1.8) glad(p, n, t, k); return p; }
      const S = { own1: [-17, 0], steve: [-27, 10], goku: [27, 9], gon: [34, 11], opm: [18, 0], toast: [-34, 8], moo: [40, 9], snaky: [-20, 14], spider: [26, 1] }[n] || (lg >= 0 ? [[-22, 4], [-29, 2], [12, 4], [20, 6]][lg] : 0); if (!S) return OFF; [p.x, p.z] = S; if (t < PP[19]) return t > T.crown ? glad(p, n, t, k) : p; if (t < T.split) { p.ry = faceTo(p.x, p.z, 0, 7) * .8; p.armL = p.armR = [-2.2, .7]; return p; } p.ry = t < T.split + 1.8 ? PI - .4 : 0; return glad(p, n, t, k);
    }
    // the three villains
    const bi = BAD.indexOf(n); if (bi >= 0) {
      const X = [32, GX, 12][bi], Z = [-3, -8, -3][bi], a = [L.v22 - .35, T.hulk - .3, L.v22 - .1][bi]; if (t < a) return OFF; p.x = X; p.z = Z; p.ry = -.6; const u = clamp(seg(t, a, a + .55), 0, 1);
      if (t < T.fuse - .7) { p.y = (1 - u * u) * 36; if (u < 1) { p.armL = p.armR = [-2.4, .6]; return p; } p.armL = p.armR = [-.6, .95]; if (n === 'hulk') { if (t < T.trap - .6) { const w = Math.sin(t * 9); p.armL = [-2.3 + w * .5, .4]; p.armR = [-2.3 - w * .5, .4]; p.nod = -.2; } else if (t < PP[22]) { const th = up(t, T.trap + .3, T.trap + .6); p.armL = p.armR = [lerp(-2.95, -1.3, th), .1]; } } if (t > T.fail) p.nod = -.3 + Math.sin(t * 13) * .12; return p; }
      if (t < T.fuse + .5) { const w = up(t, T.fuse - .7, T.fuse + .45), an = w * 5 + bi * 2.1, r = 9 * (1 - w); p.x = lerp(X, GX + Math.cos(an) * r, Math.min(1, w * 3)); p.z = lerp(Z, GZ + Math.sin(an) * r, Math.min(1, w * 3)); p.y = w * 10; p.ry = an * 2; p.scale = 1 - w * .6; p.armL = p.armR = [-2.6, .5]; return p; }
      if (t < T.boom + .15) return OFF; { const s = t - T.boom - .15, w = clamp(s, 0, 1), D = [[33, 8], [22, 14], [10, 9]][bi]; if (w < 1) { const v = arc(V(GX, 14, GZ), V(D[0], 0, D[1]), w, 12); p.x = v.x; p.y = v.y; p.z = v.z; p.roll = w * PI * 4; p.armL = p.armR = [-2.5, .8]; return p; } p.x = D[0]; p.z = D[1]; if (s < 2.1) { p.tilt = Math.sin(t * 7 + k) * .35; p.sit = n === 'iron' ? 0 : .7; p.armL = p.armR = [-.9, .8]; return p; } p.x += (s - 2.1) * 26; if (p.x > 60) return OFF; p.ry = PI / 2; run(p, t, k); p.armL = p.armR = [-2.7 + Math.sin(t * 20) * .3, .5]; return p; }
    }
    if (!(n in FIGHT)) return OFF; const D = [...FIGHT[n]]; p.x = D[0]; p.z = D[1]; p.ry = faceTo(D[0], D[1], GX, GZ); const cd = CDOS.indexOf(n);
    if (t < T.hulk) { p.ry = 0; return dance(p, t, k); }
    if (t < PP[22]) { if (cd >= 0 && t > T.trap + .3) { const u = up(t, T.trap + .45, T.trap + .85); p.x -= u * (cd === 2 ? 9.5 : 6); p.y = Math.sin(u * PI) * 4; p.armL = p.armR = [-2.4, .6]; return p; } return scared(p, t, k); }
    if (t < PP[23]) { if (cd >= 0) { p.x = D[0]; if (t < T.ban - .1) { p.armR = [-2.95, .15]; return p; } if (t < T.fail) { p.armR = [-1.2, .1]; p.lean = .2 * pulse(t, T.ban, .5); return p; } p.lean = -.1; } if (t > T.giant + .8) { p.nod = -.3; p.x -= 2.5; } return t > T.fail + .3 ? scared(p, t, k) : p; }
    if (t < PP[24]) {
      if (n === 'spider') { p.x = 2; p.z = 9; p.ry = faceTo(2, 9, GX, GZ); aim(p, -1.9); if (t > T.web + .3) p.lean = -.2; if (t > T.aura - .5) { p.x = D[0]; p.z = D[1]; } return p; }
      if (n === 'goku') { p.x = -7; p.z = 12; p.ry = faceTo(-7, 12, GX, GZ); aim(p, t > T.goku ? -1.75 : -1.1); if (t > T.aura - .5) { p.x = D[0]; p.z = D[1]; } return p; }
      if (n === 'opm') { p.x = 4; p.z = 2; p.ry = faceTo(4, 2, GX, GZ); const u = clamp(seg(t, T.opm - .35, T.opm + .1), 0, 1), b = clamp(seg(t, T.opm + .3, T.opm + .9), 0, 1); if (t < T.aura - .5) { const c = chest(-1).sub(N(0, 0)), a = V(4, 0, 2), f = V(c.x - 5, c.y - 3, c.z + 5); const v = b > 0 ? arc(f, a, b, 3) : a.clone().lerp(f, u); p.x = v.x; p.y = v.y; p.z = v.z; p.armR = u > .5 && b < .2 ? [-1.55, 0] : [-.4, .3]; p.armL = [-.4, .5]; if (u > 0 && b <= 0) p.lean = .4; } else { p.x = D[0]; p.z = D[1]; } return p; }
      if (n === 'ricky') { if (t < T.aura - .4) { p.x = -16; p.z = 10; return wave(p, t, k); } p.x = -4; p.z = 9; p.ry = .5; const u = up(t, T.aura, T.aura + .5); p.y = u * 2.2 + Math.sin(t * 3) * .4 * u; p.armL = p.armR = u < .3 ? [-.4, .3] : [-.7, 1.1]; p.nod = -.2 * u; return p; }
      if (cd >= 0 || lg >= 0) { p.x -= cd === 2 ? 14 : 8; } return t > T.aura ? glad(p, n, t, k) : scared(p, t, k);
    }
    if (n === 'ricky') { p.x = -4; p.z = 9; p.ry = faceTo(-4, 9, GX, GZ);
      if (t < PP[25]) { if (t < L.v24 + 1.2) { p.ry = .3; p.armR = [-.4, .3]; p.armL = [-2.2, -.3]; p.look = .3; if (t > L.v24 + .8) p.armR = [-1.6, .3]; return p; } const w = up(t, T.slash - .5, T.slash - .12), s = up(t, T.slash - .05, T.slash + .15); p.armR = [-1.4 - 1.5 * w * (1 - s), .1]; p.lean = -.15 * w + .4 * s; return p; }
      if (t < T.hit - .2) { p.ry = .4; const u = up(t, T.all, T.hit - .3); p.y = u * 6; p.ry += t > T.all ? (t - T.all) * 7 * u : 0; p.armL = p.armR = [-2.9, t > T.all ? 1.2 : .4]; return p; } if (t < T.boom) { p.y = 6 * (1 - up(t, T.boom - .3, T.boom)); p.armL = p.armR = [-1.4, .1]; p.lean = .2; return p; } p.ry = .3; return glad(p, n, t, k); }
    if (cd > 0) { p.x -= cd === 2 ? 14 : 8; p.z -= 2; } if (t > T.boom) { p.ry = .2; return glad(p, n, t, k); } if (t > T.crack && t < PP[25]) return cheerA(p, t, k); return fig ? wave(p, t, k) : (p.y = Math.abs(Math.sin(t * 5 + k)) * .6, p);
  }
  // the victory party, at night
  if (BAD.includes(n)) return OFF; const all = NIGHT, j = all.indexOf(n); if (j < 0) return OFF;
  if (CDOS.includes(n)) { const X = { ricky: 0, own1: -8.5, ncdo: 8.5 }[n]; p.x = X; p.z = n === 'ricky' ? 4 : 7; p.y = n === 'ricky' ? 3.3 : 0; const y = p.y; if (t < T.supreme) { dance(p, t, k); if (n === 'ricky') { p.x += Math.sin(t * 3) * .4; } return p; } p.y = y; if (n === 'ricky') { p.armL = [-.5, .95]; p.armR = [-2.9, .15]; if (t > T.supreme + 2.6) p.armL = p.armR = [-2.8 + Math.sin(t * 6) * .15, .45]; return p; } p.ry = X < 0 ? .5 : -.5; p.armL = p.armR = [-1.2, .1 + Math.abs(Math.sin(t * 11)) * .15]; return p; }
  if (lg >= 0) { p.x = [-27, -18, 18, 27.5][lg]; p.z = 12; p.ry = -p.x * .012; if (t > T.supreme) return glad(p, n, t, k); return inn(t, T.legends, T.supreme - .3) ? cheerA(p, t, k) : dance(p, t, k); }
  { const q0 = NIGHT.filter(x => !CDOS.includes(x) && !LEG.includes(x)).indexOf(n), Q = [[-11, 13], [12, 13], [-22, 4], [22, 3], [-34, 6], [35, 8], [-16, -3], [15, -4], [-15.5, 18], [16, 18], [-36, 16], [36, 17], [-28, -3], [-44, 11], [44, 2], [-6, -8], [6, -9], [-41, 4], [-24, 19], [25, 19], [-46, 1], [45, 13]][q0]; if (!Q) return OFF; [p.x, p.z] = Q; p.ry = -Q[0] * .012; if (t > T.supreme) { p.ry = Q[1] > 10 ? p.ry : p.ry; return glad(p, n, t, k); } return fig || plu ? dance(p, t, k) : glad(p, n, t, k); }
}
const NIGHT = ['ricky', 'own1', 'ncdo', ...LEG, 'steve', 'goku', 'gon', 'opm', 'mayor', 'spider', 'bot0', 'own2', 'toast', 'chill', 'moo', 'own3', 'f0', 'f1', 'f2', 'f3', 'snaky', 'f4', 'f5', 'f6', 'f7'];
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const prisonY = t => 62 * (1 - eo(clamp(seg(t, T.lock - .45, T.lock), 0, 1)) ** 1) * (t < T.lock ? 1 : 0);
// ---- the fused giant
const chest = (dy = 0, dx = 0) => N(GX + Math.sin(GR) * 5.2 + Math.cos(GR) * dx, GZ + Math.cos(GR) * 5.2 - Math.sin(GR) * dx, 17.6 + dy);
function giantAt(t) {
  const u = eo(clamp(seg(t, T.fuse + .45, T.giant + .35), 0, 1)), v = N(GX, GZ, 0), o = { x: v.x, y: v.y, z: v.z, ry: GR, t, scale: GS * Math.max(.02, u), vis: placeAt(t) === 'tower' && t > T.fuse + .45 && t < T.boom + 1.6, walk: 0, bob: Math.sin(t * 2) * .08, armL: -.15 + Math.sin(t * 1.4) * .1, armR: -.15 - Math.sin(t * 1.4) * .1 };
  if (inn(t, T.giant + .5, T.giant + 2.6)) { const w = pulse(t, T.giant + .5, 2.1); o.armL = o.armR = -2.6 * Math.min(1, w * 1.6); o.lean = -.1 * w; }
  o.web = up(t, T.web, T.web + .9) * (1 - up(t, T.aura - .6, T.aura - .4)); if (inn(t, T.web, T.aura - .4)) o.roll = Math.sin(t * 9) * .03;
  [[T.goku + .1, .1], [T.opm + .1, .22], [T.crack, .24], [T.hit, .3]].forEach(([x, k]) => { o.lean = (o.lean || 0) - pulse(t, x, .8) * k; }); o.crack = up(t, T.crack, T.crack + .7) * .75 + up(t, T.hit, T.hit + .4) * .5;
  if (inn(t, T.all, T.hit)) { o.armL = o.armR = -1.9; o.lean = -.1; } if (t > T.hit) { o.roll = Math.sin(t * 40) * .035; o.armL = o.armR = -2.3; o.lean = -.16; }
  o.breakU = clamp((t - T.boom) / 1.5, 0, 1); if (o.breakU > 0) { o.roll = 0; o.scale = GS * (1 - up(t, T.boom + 1.1, T.boom + 1.6) * .9); } return o;
}
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return (f.arms[i].hand).localToWorld(V(0, dy, 0)); };
const bossC = () => ACT.boss.f.root.position.clone().add(V(0, 7, 0));

// ============ state ============
const LOOK = { day: ['#fff4e4', 2.5, 3.0, .62, .45], glitch: ['#ffd8f4', 2.2, 2.7, .52, .45], court: ['#fff4e4', 2.3, 2.8, .5, .5], office: ['#fff6ea', 2.0, 2.6, .55, .35], night: ['#b8c0ff', 1.1, 1.7, .32, .55] };
function state(t0) {
  const t = q(t0), st = shotAt(t0), pl = placeAt(t0), here = HERE[pl] || pl, night = pl === 'night', [kc, ki, sk, env, hl] = LOOK[pl] || (pl === 'relay' ? LOOK.glitch : LOOK.day);
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = sk; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  Object.entries(SETS).forEach(([k, g]) => g.visible = k === here); Object.values(SKY).forEach(m => m.visible = false); nsky.visible = night; if (SKY[pl]) SKY[pl].visible = true; DESK.forEach(o => o.visible = false);
  if (here === 'home') hub.flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * 3 + i) * .25);
  // the portal and the glitch
  { const d = pl === 'day' && t0 > T.rip - .05, g2 = pl === 'glitch' && t0 > T.smash; portal.root.visible = d || g2; const s = d ? eo(seg(t0, T.rip, T.rip + .6)) * 2.3 : 2; portal.root.scale.setScalar(Math.max(.01, s * (1 + .03 * Math.sin(t0 * 20)))); portal.root.position.copy(d ? N(0, -7, 12) : N(0, -21, 11)); portal.disk.rotation.z = -t0 * 4; glitches.update(t0, d, N(0, -7), 34, 12, clamp(seg(t0, T.rip, T.rip + 3), 0, 1), NY, 26); }
  if (pl === 'glitch') { world.set(t0, clamp(seg(t0, PP[5] + .2, T.smash), 0, 1) ** 2.2); prison.visible = t0 > T.lock - .45; prison.position.copy(N(31, -10, prisonY(t0))); prison.set(t0, t0 > T.open ? .15 : t0 > T.spin ? 1.6 : .8); const j = prison.jail; if (j.door) j.door.rotation.y = -up(t0, T.open, T.open + .4) * 2; }
  if (pl === 'relay') relay.set(t0, rx(t0) - 8);
  if (pl === 'soccer') field.set(t0, Math.max(up(t0, T.goal - .1, T.goal + .1) * (1 - up(t0, PP[15], PP[15] + .3)), up(t0, T.goal2 - .1, T.goal2 + .1)));
  if (pl === 'court') { const g1 = t0 < PP[17], m = clamp(3 - Math.max(0, t0 - W16) * 3 / (T.inn - W16), 0, 3); court.set(t0, g1 ? up(t0, T.inn - .05, T.inn + .1) : up(t0, T.slam - .05, T.slam + .1), g1 ? '0:0' + m.toFixed(1) : 'FINAL', g1 ? (t0 > T.inn ? 'RICKY WINS!' : 'LAST SHOT') : t0 > T.slam ? 'RICKY WINS!' : 'SHOWDOWN'); }
  // the tower plaza
  const day3 = pl === 'tower'; tower.set(t0); twins.visible = day3 && t0 < PP[20]; twins.set(t0, clamp(seg(t0, T.split, T.split + 2.2), 0, 1)); const G = giantAt(t); giant.pose(G);
  moon.visible = night; lights.forEach(l => l.visible = night || (day3 && inn(t0, PP[21], PP[27]) && false)); food.visible = night; podium.visible = night; cannons.forEach((c, i) => { c.visible = night; c.scale.setScalar(1.1); c.tilt.position.y = 3 - pulse(t0, PP[27] + .8 + i * .12, .5) * 1.1; });
  const CT = [PP[27] + .8, PP[27] + .95, T.supreme + .5]; blasts.forEach((b, i) => b.update(t0, CT[i], t0 > PP[27] ? 1e4 : 0, i < 2 ? Nc(CAN[i][0] - CAN[i][2] * 14, 10, CAN[i][1]) : Nc(0, 12, -6), V(i < 2 ? -CAN[i][2] * .8 : 0, 1.05, -.05)));
  { const v = day3 && inn(t, T.trap - .6, PP[22]); cage.root.visible = v; if (v) { const u = clamp(seg(t, T.trap + .4, T.trap + .85), 0, 1), a = V(GX, 17.6, -8), b = V(3.5, .6, 6), w = arc(a, b, u, 7); cage.root.position.copy(N(w.x, w.z, w.y)); cage.root.rotation.set(0, u < 1 ? u * 2 : .3, u < 1 ? u * .4 : 0); } }
  // the cast
  hatR.visible = t < T.crown; crownR.visible = !hatR.visible;
  Object.entries(ACT).forEach(([n, a]) => { const p = W3(actorPose(n, t)); a.f.pose({ ...p, t: t0, blink: p.blink || (blink(t, a.k) && a.type === 'fig') }); });
  banH.forEach(m => m.visible = day3 && inn(t, PP[22], PP[23])); wpnC.visible = day3 && inn(t, T.weap - .1, PP[14]); wpnR.visible = day3 && (inn(t, PP[19], PP[20]) || inn(t, L.v24 + .8, PP[25])) || (night && t > T.supreme); [wpnC, wpnR].forEach(w => w.glow(.4 + .35 * Math.sin(t0 * 11) + (inn(t0, T.hold, T.split) ? .8 : 0)));
  // speed streaks
  streaks.forEach((s, i) => { let L0 = 0, a = 1, dx = 1, dz = 0; const p = ACT[s.userData.n].f.root; if (pl === 'day' && inn(t, PP[2] + .3, T.tele - .1)) { const z = zoomAt(i, t); if (z.f < .34) { dx = z.b[0] - z.a[0]; dz = z.b[1] - z.a[1]; L0 = Math.hypot(dx, dz) * Math.min(1, z.f / .2) * .8; a = 1 - clamp((z.f - .2) / .14, 0, 1); } } if (pl === 'race' && i < 6 && inn(t, T.blink, T.blink + .75)) { L0 = 60 * clamp((t - T.blink) / .25, 0, 1); a = 1 - clamp((t - T.blink - .4) / .35, 0, 1); } if (pl === 'relay' && RLEG.includes(s.userData.n) && p.visible) L0 = rx(t) > 4 && (rx(t) >= RLEG.indexOf(s.userData.n) * 6 * RSTEP) ? 9 : 0; if (pl === 'glitch' && i === 0 && inn(t, PP[10], T.grab + .2)) L0 = 16; s.set(L0, a); s.position.copy(p.position); s.rotation.y = Math.atan2(-dz, dx); });
  // the three stolen powers
  { const st0 = pl === 'glitch' || pl === 'relay'; orbs3.forEach((o, i) => { o.visible = st0 && inn(t, T.steal, T.grab + 1.9); if (!o.visible) return; const a = t0 * 3 + i * 2.1, B0 = bossC().add(V(Math.cos(a) * 5, 2 + Math.sin(a * 1.3), Math.sin(a) * 5)), ow = ACT[OWN[i]].f.root.position.clone().add(V(0, 5, 0)); const u = up(t0, T.steal + i * .12, T.steal + .9 + i * .12), g = up(t0, T.grab + .1, T.grab + .4), r = up(t0, T.grab + .8 + i * .12, T.grab + 1.6 + i * .12); if (pl === 'relay') { o.position.copy(B0); return; } if (g > 0) { const rk = ACT.ricky.f.root.position.clone().add(V((i - 1) * 2.6, 12, 0)); o.position.copy(o.userData.p || B0).lerp(rk, g).lerp(ow, r); o.scale.setScalar(1 - r * .8); } else { o.position.copy(ow).lerp(B0, u); o.position.y += Math.sin(u * PI) * 4; o.scale.setScalar(1); if (u >= 1) o.userData.p = N(BOSS[0], BOSS[1], 9); } }); }
  { baton.visible = pl === 'relay'; if (baton.visible) { const c = Math.min(3, Math.floor(rx(t) / (6 * RSTEP))); baton.position.copy(handOf(RLEG[c], 1, -.4)); baton.rotation.set(0, 0, .5); } }
  // balls
  { sball.visible = pl === 'soccer'; if (sball.visible) { let p; if (t < PP[15]) { const u = clamp(seg(t0, T.kick, T.goal), 0, 1); p = u <= 0 ? V(13.5, 1.7, 6) : arc(V(13.5, 1.7, 6), V(48.5, 7, -5), u, 3.5); if (t0 > T.goal) p.y = Math.max(1.7, 7 - (t0 - T.goal) ** 2 * 20); } else { const u = clamp(seg(t0, T.kick2, T.goal2), 0, 1), d = drib(t); p = t < T.brk - .1 ? V(-20 + Math.sin(t * 5), 1.7, 5) : u <= 0 ? V(d[0] + Math.sin(d[2]) * 2.6, 1.7, d[1] + Math.cos(d[2]) * 2.6) : arc(V(32.6, 1.7, -1), V(49, 5.5, -5.5), u, 2.5); if (t0 > T.goal2) p.y = Math.max(1.7, 5.5 - (t0 - T.goal2) ** 2 * 20); } sball.position.copy(N(p.x, p.z, p.y)); sball.rotation.set(0, 0, -t0 * 12 * (t0 > T.goal && t < PP[15] ? 0 : 1)); }
    bball.visible = pl === 'court'; if (bball.visible) { const rm = V(HOOP.x, HOOP.y + .5, 0); let p; if (t < PP[17]) { if (t < T.shoot + .3) { const h = handOf('ricky', 1, -.9); p = h.clone().sub(N(0, 0)); if (t < T.shoot - .1) p.y = lerp(1.7, p.y, Math.abs(Math.sin(t0 * 5.5))); else p.y += 1; } else { const u = clamp(seg(t0, T.shoot + .3, T.inn), 0, 1); p = arc(V(2, 11.5, 2.4), rm, u, 9); if (t0 > T.inn) p.y = Math.max(1.7, rm.y - (t0 - T.inn) ** 2 * 26); } } else { const h = handOf('ricky', 1, -1.2).sub(N(0, 0)); p = h; if (t < T.jump - .4) p.y = lerp(1.7, h.y, Math.abs(Math.sin(t0 * 5.5))); if (t0 > T.slam) { p = rm.clone(); p.y = Math.max(1.7, rm.y - .5 - (t0 - T.slam) ** 2 * 30); } } bball.position.copy(N(p.x, p.z, p.y)); bball.rotation.set(t0 * 5, 0, -t0 * 3); } }
  // three giant hammers
  TH.forEach((m, i) => { const a = T.h[i] - .25; m.visible = day3 && inn(t0, a, T.boom + .1); if (!m.visible) return; const u = eo(clamp(seg(t0, a, a + .5), 0, 1)), sp = Math.max(0, t0 - T.all), w = (t0 - T.h[0]) * .5 + sp * sp * 3.2 + i * PI * 2 / 3, r = 9.5, c = N(-4, 9, 17), hu = clamp(seg(t0, T.hit - .32, T.hit), 0, 1); const O = c.clone().add(V(Math.sin(w) * r, (1 - u) * 24 + Math.sin(t0 * 3 + i) * .6, Math.cos(w) * r * .55)); const D = chest([3.5, -1, -4][i], [-3, 3.4, -.6][i]).add(V(-4, 0, 5)); m.position.copy(O).lerp(D, hu * hu); m.scale.setScalar(.72 * Math.max(.02, u)); m.rotation.set(0, lerp(PI / 2 - .25 + (t0 > T.all ? sp * 6 : Math.sin(t0 * 2 + i) * .2), GR + PI, hu > 0 ? 1 : 0), hu > 0 ? .5 : Math.sin(t0 * 2.4 + i) * .14); if (t0 > T.hit) m.position.add(V(0, 0, 0)); });
  // auras
  { const on = day3 ? up(t0, T.aura, T.aura + .5) * (1 - up(t0, T.boom + .5, T.boom + 1.2)) : 0, r = ACT.ricky.f.root.position; [auraR, auraR2].forEach(a => { a.set(t0, on); a.position.copy(r).add(V(0, 4, 0)); }); }
  // beams
  Object.values(beams).forEach(b => b.visible = false); const pw = (a, b) => up(t0, a, a + .12) * (1 - up(t0, b - .15, b)), B = (k, a, b, f, g) => { const o = inn(t0, a, b) ? pw(a, b) : 0; if (o > .01) beams[k].update(f(), g(), o, t0); };
  if (day3) { const tip = d => wpnR.localToWorld(V(d, wpnR.tipY, 0)), tw = s => twins.localToWorld(V(s, 0, 0)); ACT.ricky.f.root.updateMatrixWorld(true);
    B('light', T.crown - .5, T.crown + 1.3, () => N(0, 1, 0), () => N(0, 1, 70)); B('spl1', T.fire + .2, T.split + 1, () => tip(-.4), () => tw(-1.5)); B('spl2', T.fire + .2, T.split + 1, () => tip(.4), () => tw(1.5));
    B('goku', T.goku, T.opm + .1, () => handOf('goku', 0).lerp(handOf('goku', 1), .5), () => chest(2)); if (inn(t0, T.slash, T.crack + .9)) { B('spl1', T.slash, T.crack + .9, () => tip(-.4), () => chest(2, -1.5)); B('spl2', T.slash, T.crack + .9, () => tip(.4), () => chest(-2, 1.5)); } }
  webs.forEach((w, i) => { let a, b; if (day3 && inn(t, T.web - .1, T.aura - .5)) { const u = clamp(seg(t0, T.web - .1, T.web + .2), 0, 1); a = handOf('spider', i); b = a.clone().lerp(chest(i ? 3 : -3, i ? 3 : -3), u); } else if (i === 0 && pl === 'glitch' && inn(t, T.swing - .2, T.swing + .95)) { a = handOf('spider', 1); b = N(-18, 6, 62); } else if (i === 0 && pl === 'relay') { a = handOf('spider', 1); b = N(rx(t) + 2, -6, 46); } if (a) { w.update(a, b, true); w.scale.x = w.scale.z = 2.2; } else w.visible = false; });
  { const u = day3 && inn(t0, T.fuse - .3, T.giant + .5) ? up(t0, T.fuse - .3, T.fuse + .5) * (1 - up(t0, T.fuse + .7, T.giant + .3)) : 0, w = day3 && inn(t0, T.hit - .05, T.boom + .5) ? seg(t0, T.hit - .05, T.boom) * (1 - up(t0, T.boom + .1, T.boom + .5)) : 0; orb.visible = u + w > .01; if (u > 0) { orb.scale.setScalar(6 * u * (1 + .08 * Math.sin(t0 * 30))); orb.position.copy(N(GX, GZ, 11)); } else if (w > 0) { orb.scale.setScalar(4.6 * w * (1 + .1 * Math.sin(t0 * 34))); orb.position.copy(chest()); } }
  { let c = '#7ae0ff', v = 0, p = Nc(0, 16, 14); if (pl === 'day' && t0 > T.rip) { c = '#c27aff'; p = Nc(0, 14, 2); v = 320 * up(t0, T.rip, T.rip + .5); } if (pl === 'glitch' && t0 > T.smash) { c = '#ff8ae8'; v = 90; } if (pl === 'glitch' && inn(t0, PP[7], PP[8])) { c = '#fff0e0'; p = Nc(29, 9, 3); v = 240; } if (day3 && inn(t0, T.crown - .5, T.crown + 1.6)) { c = '#ffe9a0'; p = Nc(0, 16, 16); v = 220; } if (day3 && inn(t0, T.fuse - .4, T.giant + .5)) { c = '#d8a8ff'; p = Nc(12, 14, 8); v = 260; } if (day3 && inn(t0, T.aura, PP[24])) { c = '#ffe08a'; p = Nc(-4, 12, 16); v = 140; } if (day3 && inn(t0, T.hit, T.boom + .6)) { c = '#fff0c0'; p = chest().add(V(-8, 0, 10)); v = 380 * (1 - up(t0, T.boom, T.boom + .6)); } if (night) { c = '#ffd8a0'; p = Nc(0, 18, 20); v = 120; } fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return st;
}
const W16 = L.v16 + 2.4;
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  for (let i = 0; i < 12; i++) for (let n = 0; n < 9; n++) { const t = PP[2] + .3 + (n - i * .17) * .85; if (t > T.tele && t < PP[3]) { const S = SLOT[(i * 5 + n * 7 + 1200) % 12]; pf(t + .12, N(S[0], S[1], 3), 7, ['#9af0ff', '#ffe08a', '#ffb0e8'][i % 3], .9); } }
  pf(T.rip, N(0, -4, 12), 30, '#c98aff', 2.4); for (let i = 0; i < 6; i++) pf(T.smash + i * .03, N((i % 2 ? 3 : -3), -20 + i * 8, 2), 14, i % 2 ? '#ff9ae8' : '#d8c8a8', 2.4); pf(T.pop, N(0, -16, 9), 18, '#ff8af0', 1.6); pf(T.lock, N(22, 0, 1), 12, '#d8c8a8', 1.5); pf(T.lock, N(40, 0, 1), 12, '#d8c8a8', 1.5); pf(T.grab, N(3, -4, 7), 18, '#ffd23a', 1.4); pf(T.grab + 1.1, N(0, -18, 10), 18, '#ff8af0', 1.6);
  pf(T.kick, N(13, 6, 1), 9, '#ffffff', .9); pf(T.goal, N(48, -4, 6), 12, '#ffffff', 1.2); pf(T.goal2, N(48, -5, 5), 12, '#ffffff', 1.2); BLK.forEach((b, i) => pf(T.brk + .5 + i * .35, N(b[0], b[1], .6), 6, '#bfe8a0', .8)); pf(T.slam, N(HOOP.x, 0, 14), 16, '#ffd23a', 1.4);
  LEG.forEach((_, i) => pf(PP[18] + .85 + i * .35, N([-20, -12.5, 12.5, 21][i], 8, .6), 8, '#ffe08a', .9)); pf(T.crown, N(0, 7, 10), 20, '#ffe08a', 1.4); pf(T.hulk + .25, N(GX - 5, 0, 1), 16, '#d8c8a8', 1.8); pf(T.hulk + .25, N(GX + 5, 0, 1), 16, '#d8c8a8', 1.8); pf(T.trap + .85, N(3.5, 13, 1), 16, '#d8c8a8', 1.4); [[32, -1], [12, -1]].forEach(([x, z], i) => pf(L.v22 + .2 + i * .25, N(x, z, .5), 9, '#d8c8a8', .9)); for (const s of [-1, 1]) pf(T.giant + .3, N(GX + s * 6, GZ + 9, 1), 14, '#d8c8a8', 1.5);
  pf(T.opm + .1, chest(-1), 20, '#ffe08a', 1.8); pf(T.crack, chest(1), 22, '#ffb0f0', 2); TH.forEach((_, i) => pf(T.hit + i * .04, chest([3.5, -1, -4][i], [-3, 3.4, -.6][i]), 18, ['#ffffff', '#ffd23a', '#ff8a7a'][i], 2)); pf(T.boom, chest(), 34, '#ffd23a', 3); pf(T.boom + .1, chest(6), 24, '#ffffff', 3); pf(T.boom + .25, chest(-8), 24, '#ff9ae8', 3);
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 5, sp = 66) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 7.8)); pos = Nc(26, 56, 126).lerp(Nc(1, 13, 48), w); look = Nc(0, 10, -10).lerp(Nc(0, 8, 0), w); span = 80; focus = Nc(0, 4, 10); aper = 5; break; }
    case 'zoomA': S(Nc(-6, 17, 48), Nc(6, 14, 46), Nc(0, 5, 2), Nc(0, 5, 2), 54, Nc(0, 3, 8), 3, 80); break;
    case 'raceA': S(Nc(-26, 9, 28), Nc(-28, 8, 26), Nc(-38, 5, 0), Nc(-38, 5, 0), 50, Nc(-42, 5, 4), 5, 66); break;
    case 'raceB': { const w = eo(seg(t, T.blink + .05, T.blink + .75)); pos = Nc(-10, 16, 44).lerp(Nc(52, 11, 36), w); look = Nc(-14, 5, 0).lerp(Nc(60, 6, 0), w); fov = 54; focus = Nc(lerp(-20, 62, w), 5, 0); aper = 4; span = 84; shake = sk([T.blink], .4, .4); break; }
    case 'chill': S(Nc(8, 8, 40), Nc(0, 8, 38), Nc(2, 3.6, 6), Nc(0, 4.4, 4), 52, Nc(0, 4, 11), 5, 66); break;
    case 'rip': S(Nc(0, 10, 44), Nc(0, 13, 52), Nc(0, 10, -4), Nc(0, 11, -6), 56, Nc(0, 8, 4), 4, 76); shake = inn(t, T.rip, T.rip + .8) ? .7 : t > T.rip ? .15 : 0; break;
    case 'smash': S(Nc(0, 58, 100), Nc(0, 46, 86), Nc(0, 2, -10), Nc(0, 2, -8), 56, Nc(0, 2, 0), 2, 170); shake = sk([T.smash], .9, 1.8); break;
    case 'fused': S(Nc(24, 13, 44), Nc(-6, 11, 42), Nc(0, 6, 0), Nc(0, 7, -2), 54, Nc(0, 5, 10), 4, 80); shake = .08; break;
    case 'boss': S(Nc(5, 6, 15), Nc(6, 6, 12.5), Nc(0, 9, -12), Nc(0, 8, -10), 60, Nc(0, 7, -9), 5, 70); shake = sk([T.pop + .7], .4, .7); break;
    case 'steal': S(Nc(6, 13, 40), Nc(3, 13, 36), Nc(-10, 7, 0), Nc(-7, 8, -2), 54, Nc(-9, 7, 1), 4, 74); break;
    case 'prison': S(Nc(16, 11, 34), Nc(24, 8, 17), Nc(25, 11, -4), Nc(29, 8, -8), 56, Nc(30, 7, -5), 4, 78); shake = sk([T.lock], .5, 1); break;
    case 'team': S(Nc(-12, 6.4, 38), Nc(8, 6.4, 38), Nc(-9, 6, 10), Nc(6, 6, 10), 50, L2(Nc(-9, 5, 12), Nc(6, 5, 12)), 6, 62); break;
    case 'swing': S(Nc(0, 9, 46), Nc(0, 9, 44), Nc(-2, 11, 8), Nc(1, 8, 10), 56, Nc(0, 6, 12), 5, 70); break;
    case 'relayA': { const X = rx(t); pos = Nc(X + 12, 10, 27); look = Nc(X + 3, 4, 0); fov = 54; focus = Nc(X, 4, 0); aper = 4; span = 76; shake = .1; break; }
    case 'relayB': { const X = rx(t); pos = Nc(X - 24, 15, 20); look = Nc(X + 8, 3, 0); fov = 58; focus = Nc(X, 4, 0); aper = 3; span = 80; shake = .16; break; }
    case 'relayC': { const X = rx(t); pos = Nc(lerp(X + 20, 178, .4), 9, 25); look = Nc(lerp(X, 187, .45), 6, 0); fov = 58; focus = Nc(X + 4, 5, 0); aper = 3; span = 80; shake = .12; break; }
    case 'grab': S(Nc(12, 10, 32), Nc(9, 10, 34), Nc(-6, 7, -2), Nc(2, 9, -4), 56, Nc(2, 7, 0), 4, 74); shake = sk([T.grab], .4, .8); break;
    case 'openJ': S(Nc(14, 9, 32), Nc(12, 10, 34), Nc(28, 7, -4), Nc(25, 6, 0), 54, Nc(27, 5, 0), 4, 74); break;
    case 'reboot': S(Nc(2, 12, 46), Nc(0, 14, 50), Nc(0, 7, 2), Nc(0, 9, 0), 56, Nc(0, 5, 14), 4, 76); break;
    case 'twin': S(Nc(-10, 6, 42), Nc(-8, 8, 46), Nc(14, 34, -30), Nc(10, 28, -30), 60, Nc(0, 10, 0), 2, 120); break;
    case 'weapon': S(Nc(3, 7, 24), Nc(1, 7, 19), Nc(-3, 9, 0), Nc(-2, 9.5, 1), 50, Nc(-2, 7, 2), 6, 60); break;
    case 'rank': { const R = T.rank, i = R.filter(x => t >= x - .4).length, w = i ? eio(seg(t, R[i - 1] - .4, R[i - 1] + .15)) : 0, y = lerp(Math.max(0, i - 1), i, w) - 1, d = i >= 5 ? w : 0, z0 = clamp(seg(t, a, R[0] - .4), 0, 1); const yy = Math.max(0, y); pos = Nc(5, 9 + yy * 6, 26 - yy * 6); look = Nc(0, 8 + yy * 6, -yy * 6); if (i === 0) { pos = Nc(16, 22, 62).lerp(pos, eio(z0)); look = Nc(0, 18, -12).lerp(look, eio(z0)); } if (t > R[4] + 1.1) { const v = eio(seg(t, R[4] + 1.1, b)); pos.lerp(Nc(8, 28, 58), v); look.lerp(Nc(0, 19, -12), v); } void d; fov = 52; focus = Nc(0, 9 + yy * 6, -yy * 6); aper = 4; span = 70; break; }
    case 'deal': S(Nc(4, 8, 30), Nc(0, 9, 34), Nc(-5, 8, 2), Nc(-5, 11, 0), 50, Nc(-5, 6, 4), 5, 64); break;
    case 'ron': S(Nc(20, 7, 29), Nc(15, 7, 25), Nc(8, 8, 0), Nc(12, 7, 2), 52, Nc(13, 6, 5), 5, 70); break;
    case 'kick': { const w = up(t, T.kick, T.goal); pos = Nc(-8, 10, 26).lerp(Nc(12, 13, 28), w); look = Nc(14, 5, 2).lerp(Nc(42, 7, -2), w); fov = 54; focus = Nc(lerp(12, 42, w), 5, 2); aper = 4; span = 76; shake = sk([T.kick, T.goal], .3, .5); break; }
    case 'goalA': S(Nc(2, 8, 32), Nc(4, 9, 36), Nc(14, 7, 0), Nc(14, 8, -4), 54, Nc(14, 5, 4), 4, 74); break;
    case 'messi': S(Nc(12, 7, 32), Nc(-14, 9, 30), Nc(6, 7, 6), Nc(-20, 5, 4), 50, L2(Nc(6, 6, 9), Nc(-20, 5, 5)), 5, 66); break;
    case 'dribble': { const d = drib(t), w = up(t, T.kick2, T.goal2); pos = Nc(d[0] + 2, 13, 34); look = Nc(d[0] + 5 + w * 9, 5, 0); fov = 54; focus = Nc(d[0] + 2, 5, 2); aper = 4; span = 76; shake = sk([T.goal2], .4, .5); break; }
    case 'goalB': S(Nc(24, 8, 26), Nc(23, 9, 31), Nc(31, 7, -2), Nc(30, 8, -4), 54, Nc(30, 5, 0), 4, 74); break;
    case 'leb': S(Nc(13, 7, 27), Nc(8, 9, 32), Nc(10, 8, 0), Nc(8, 9, -4), 52, Nc(11, 6, 1), 5, 68); break;
    case 'shot': { const w = up(t, T.shoot + .3, T.inn); pos = Nc(2, 10, 34).lerp(Nc(14, 14, 32), w); look = Nc(8, 10, 0).lerp(Nc(26, 14, -2), w); fov = 56; focus = Nc(lerp(6, 28, w), 10, 0); aper = 4; span = 76; shake = sk([T.inn], .4, .4); break; }
    case 'cheerB': S(Nc(6, 8, 28), Nc(8, 9, 34), Nc(8, 8, 0), Nc(8, 10, -6), 54, Nc(8, 6, 2), 4, 74); break;
    case 'mj': S(Nc(16, 6, 26), Nc(10, 7, 26), Nc(12, 8, 0), Nc(9, 7.4, 1), 52, Nc(11, 6, 2), 5, 68); break;
    case 'dunk': { const j = jumpAt(t); pos = Nc(lerp(4, 13, j.u), lerp(6, 7, j.u), 27); look = Nc(lerp(j.x + 2, 27, j.u), lerp(7, 13, j.u), -1); fov = 56; focus = Nc(j.x, 8 + j.y * .6, 1); aper = 4; span = 74; shake = sk([T.slam], .5, 1.2); break; }
    case 'dunkB': S(Nc(17, 8, 27), Nc(16, 9, 32), Nc(22, 7, 0), Nc(21, 8, -3), 54, Nc(22, 5, 0), 4, 74); break;
    case 'legends': S(Nc(6, 9, 40), Nc(0, 9, 36), Nc(0, 9, 2), Nc(0, 8, 4), 54, Nc(0, 6, 7), 5, 72); break;
    case 'crown': S(Nc(3, 7, 27), Nc(0, 9, 36), Nc(0, 9, 5), Nc(0, 11, 4), 50, Nc(0, 8, 7), 5, 66); shake = sk([T.crown], .4, .3); break;
    case 'power': S(Nc(5, 6, 29), Nc(-3, 6, 24), Nc(0, 9.6, 6), Nc(0, 9.6, 7), 54, Nc(0, 8, 7), 5, 66); shake = t > T.hold ? .22 : 0; break;
    case 'split': { const w = eio(seg(t, T.fire, T.split + .4)); pos = Nc(-12, 6, 30).lerp(Nc(-16, 8, 44), w); look = Nc(4, 16, -6).lerp(Nc(16, 32, -40), w); fov = 58; focus = Nc(0, 10, 4); aper = 2; span = 130; shake = sk([T.split], .9, .8) || (t < T.split ? .25 : 0); break; }
    case 'office': S(Nc(-8, 11, 34), Nc(4, 10, 32), Nc(2, 9, -8), Nc(8, 7, -3), 56, Nc(5, 6, 0), 4, 72); break;
    case 'choose': S(Nc(8, 8, 28), Nc(6, 7, 20), Nc(8, 6.4, 0), Nc(5.5, 7, -4), 52, Nc(7, 6, -3), 5, 64); break;
    case 'hulk': S(Nc(-12, 9, 42), Nc(-10, 9, 38), Nc(4, 9, -4), Nc(9, 9, -4), 56, Nc(6, 8, 0), 4, 76); shake = sk([T.hulk + .25], .7, 1.4); break;
    case 'trap': S(Nc(-6, 9, 42), Nc(-8, 11, 44), Nc(8, 13, -4), Nc(4, 11, -2), 58, Nc(6, 10, 0), 4, 76); shake = sk([T.trap + .85], .5, 1); break;
    case 'ban': S(Nc(-14, 8, 34), Nc(-12, 9, 36), Nc(4, 7, 0), Nc(6, 8, -1), 56, Nc(2, 7, 2), 4, 74); shake = sk([T.ban + .1], .3, .5); break;
    case 'fuse': S(Nc(10, 9, 32), Nc(6, 11, 40), Nc(21, 9, -6), Nc(19, 11, -7), 54, Nc(21, 9, -5), 4, 70); shake = t > T.fuse - .3 ? .35 : 0; break;
    case 'giant': S(Nc(-10, 6, 36), Nc(-16, 8, 47), Nc(14, 12, -8), Nc(9, 14, -8), 56, Nc(14, 12, -6), 4, 82); shake = sk([T.giant + .3], .8, .9); break;
    case 'help': S(Nc(-14, 10, 36), Nc(-12, 11, 36), Nc(8, 11, -3), Nc(9, 12, -4), 56, Nc(6, 9, 2), 4, 74); shake = t > T.goku ? .15 : 0; break;
    case 'punch': S(Nc(-10, 12, 32), Nc(-12, 11, 36), Nc(13, 14, -4), Nc(12, 12, -4), 54, Nc(13, 13, -2), 4, 72); shake = sk([T.opm + .05], .5, 1); break;
    case 'aura': S(Nc(0, 6, 29), Nc(-2, 7, 25), Nc(-4, 8, 8), Nc(-4, 9, 8), 48, Nc(-4, 7, 9), 6, 58); shake = sk([T.aura], .6, .5); break;
    case 'remember': S(Nc(1, 7, 26), Nc(-1, 7, 22), Nc(-4, 7, 9), Nc(-3.4, 7, 9), 46, Nc(-4, 6, 9), 7, 56); break;
    case 'crack': S(Nc(-17, 11, 33), Nc(-14, 12, 34), Nc(7, 11, -1), Nc(9, 12, -3), 56, Nc(8, 10, 0), 4, 74); shake = sk([T.crack], .8, .8); break;
    case 'hammers': S(Nc(2, 8, 42), Nc(-2, 9, 38), Nc(-4, 10.4, 8), Nc(-4, 10.4, 8), 58, Nc(-4, 10, 10), 4, 74); break;
    case 'swirl': S(Nc(-10, 9, 40), Nc(-20, 11, 42), Nc(-3, 14, 6), Nc(3, 13, 0), 58, Nc(-2, 12, 6), 4, 78); shake = .1 + u * .3; break;
    case 'hit': S(Nc(-16, 12, 42), Nc(-14, 13, 44), Nc(8, 13, -3), Nc(10, 13, -4), 56, Nc(10, 12, -2), 4, 80); shake = sk([T.hit], .6, 1.5) || (t > T.hit ? .3 : 0); break;
    case 'boom': S(Nc(-14, 13, 44), Nc(-10, 13, 50), Nc(10, 12, -4), Nc(6, 9, 0), 56, Nc(12, 10, 0), 4, 84); shake = Math.max(0, 1.6 - (t - T.boom) * 1.8); break;
    case 'party': S(Nc(26, 20, 58), Nc(-6, 17, 56), Nc(0, 14, -8), Nc(-4, 15, -10), 56, Nc(0, 6, 6), 3, 86); break;
    case 'partyB': S(Nc(-22, 9, 42), Nc(20, 9, 42), Nc(-14, 7, 4), Nc(12, 7, 4), 50, L2(Nc(-14, 5, 10), Nc(12, 5, 10)), 4, 70); break;
    case 'supreme': { const w = eio(seg(t, a + 1.6, b)); pos = Nc(1, 9, 27).lerp(Nc(4, 22, 70), w); look = Nc(0, 9, 3).lerp(Nc(-6, 20, -12), w); fov = 52; focus = Nc(0, 8, 4); aper = 4; span = 80; break; }
    case 'endcard': pos = Nc(4, 22, 70).lerp(Nc(10, 40, 104), eio(u)); look = Nc(-6, 20, -12).lerp(Nc(-2, 28, -16), eio(u)); fov = 52; focus = Nc(0, 8, 0); aper = 3; span = 100; break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 25', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const headOf = (n, dy = 9.4) => ACT[n].f.root.position.clone().add(V(0, dy, 0));
const heart = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.6, y - r * .2, x - r * .8, y - r * 1.3, x, y - r * .4); g.bezierCurveTo(x + r * .8, y - r * 1.3, x + r * 1.6, y - r * .2, x, y + r); g.fill(); };
// a bright swirl wipe when we go through the portal
function wipe(t, c) { const u = seg(t, c - .35, c + .45); if (u <= 0 || u >= 1) return; const a = Math.sin(u * PI); g.save(); g.globalAlpha = Math.min(1, a * 1.5); const gr = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 1150); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, '#e0b0ff'); gr.addColorStop(1, '#6b2ad0'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.translate(W / 2, H / 2); g.rotate(t * 5); g.lineCap = 'round'; for (let k = 0; k < 6; k++) { g.strokeStyle = ['rgba(255,255,255,.7)', 'rgba(255,79,216,.6)', 'rgba(95,224,255,.6)'][k % 3]; g.lineWidth = 34; g.beginPath(); for (let q0 = .2; q0 < 5; q0 += .1) g.lineTo(Math.cos(q0 + k * 1.05) * q0 * 250, Math.sin(q0 + k * 1.05) * q0 * 250); g.stroke(); } g.restore(); }
// four mystery cards for the four legends
function cards(t) {
  const a = T.four - .2, b = PP[14] - .05; if (t < a || t > b) return; const out = seg(t, b - .3, b);
  for (let i = 0; i < 4; i++) { const u = eo(clamp(seg(t, a + i * .22, a + .4 + i * .22), 0, 1)) * (1 - out); if (u <= 0) continue; const x = 960 + (i - 1.5) * 330, y = 250 + Math.sin(t * 3 + i) * 10; g.save(); g.translate(x, y - (1 - u) * 420); g.rotate((i - 1.5) * .04); g.fillStyle = '#1d3f8a'; g.strokeStyle = '#ffd23a'; g.lineWidth = 12; g.beginPath(); g.roundRect(-125, -160, 250, 320, 28); g.fill(); g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd23a'; g.font = '700 190px Fredoka'; g.fillText('?', 0, -34); g.fillStyle = i < 2 ? '#ffffff' : '#ff8a2a'; g.beginPath(); g.arc(0, 104, 34, 0, 7); g.fill(); g.strokeStyle = '#1b1b22'; g.lineWidth = 5; g.stroke(); if (i < 2) { g.fillStyle = '#1b1b22'; g.beginPath(); for (let k = 0; k < 5; k++) { const w = k * PI * .4 - PI / 2; g.lineTo(Math.cos(w) * 14, 104 + Math.sin(w) * 14); } g.fill(); } else { g.beginPath(); g.moveTo(-34, 104); g.lineTo(34, 104); g.moveTo(0, 70); g.lineTo(0, 138); g.stroke(); } g.restore(); }
}
// legends counter: four gold stars, one more for each win
function counter(t) {
  const W1 = [T.goal, T.goal2, T.inn, T.slam]; if (t < PP[14] || t > PP[18]) return; for (let i = 0; i < 4; i++) { const on = t > W1[i], b = on ? 1 + pulse(t, W1[i], .6) * .7 : 1; g.save(); star(1590 + i * 82, 84, 36 * b, on ? '#ffd23a' : 'rgba(20,24,40,.45)'); g.restore(); }
}
function rebootBar(t) {
  const a = T.reboot - .1, b = PP[11] - .05; if (t < a || t > b) return; const u = clamp(seg(t, a + .1, a + 1.5), 0, 1); g.fillStyle = 'rgba(16,14,34,.82)'; g.beginPath(); g.roundRect(560, 90, 800, 190, 30); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = u >= 1 ? '#7dff7a' : '#ffffff'; g.font = '700 66px Fredoka'; g.fillText(u >= 1 ? 'BOTH SERVERS OK!' : 'REBOOTING...', 960, 150); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.roundRect(610, 210, 700, 36, 18); g.fill(); g.fillStyle = '#7dff7a'; g.beginPath(); g.roundRect(610, 210, Math.max(36, 700 * u), 36, 18); g.fill();
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  flash(T.blink, .35, '180,240,255', .6); flash(T.rip, .5, '220,150,255', .8); flash(T.smash, .7, '255,220,255', 1); flash(T.grab, .3, '255,240,180', .5); flash(T.reboot + 1.4, .5, '200,255,220', .6); flash(T.crown, .5, '255,240,180', .7); flash(T.split, .7, '255,255,255', .9); flash(T.fuse + .45, .6, '255,220,255', .95); flash(T.opm + .05, .25, '255,240,180', .6); flash(T.aura, .4, '255,235,150', .6); flash(T.crack, .4, '255,210,250', .7); flash(T.hit, .4, '255,240,200', .8); flash(T.boom, .8, '255,255,255', 1); [3, 4, 5, 9, 10, 11, 12, 13, 14, 16, 18, 20, 21, 27].forEach(i => flash(PP[i], .35, i === 27 ? '10,12,30' : '255,255,255', .75));
  nameTag(t, T.pop + .8, T.steal - .35, 'GLITCH BOSS', headOf('boss', 16.2), '#a01aa8'); nameTag(t, T.names[0] - 1.1, T.names[0] - .1, 'Ricky', headOf('ricky', 11.6), '#1d6fd6'); [['Steve', '#1f8f8a', 9.4], ['Snaky', '#2f9e44', 6.6], ['Goku', '#e4631b', 10.6], ['Gon', '#2f7a3a', 10.8], ['One Punch Man', '#d99a10', 9.4]].forEach(([l, c, d], i) => nameTag(t, T.names[i], T.swing - .1, l, headOf(TEAM[i], d), c)); nameTag(t, T.swing + .9, PP[9] - .05, 'Spider-Man', headOf('spider', 9.6), '#c91a09');
  nameTag(t, L.v14 + 1.2, T.kick - 1.05, 'Cristiano Ronaldo', headOf('leg0', 10), '#c9201a'); nameTag(t, L.v15 + 1.2, L.v15 + 3.1, 'Lionel Messi', headOf('leg1', 10), '#2a7ab0'); nameTag(t, L.v16 + 1.2, L.v16 + 3.4, 'LeBron James', headOf('leg2', 11.6), '#6b3fa0'); nameTag(t, L.v17 + 1.1, T.jump - .5, 'Michael Jordan', headOf('leg3', 11.6), '#c9201a'); nameTag(t, T.weap + .4, PP[12] - .05, 'the CDO', headOf('ncdo', 12.8), '#1d4fa8'); nameTag(t, T.choose + 1.4, PP[21] - .05, 'First Owner', headOf('own1', 10.6), '#6b3fa0'); nameTag(t, T.hulk + .9, T.trap - .4, 'Hulk', headOf('hulk', 19), '#3f8a2f');
  [['iron', 'Iron Man', '#b3121b', 9.8], ['boss', 'Glitch Boss', '#a01aa8', 16.2]].forEach(([n, l, c, d]) => nameTag(t, L.v22 + .7, T.fuse - .8, l, headOf(n, d), c));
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
  cards(t); counter(t); rebootBar(t);
  burst(t, PP[2] + 1.0, 420, 300, 'ZOOM!', '#7ff0ff', .9); burst(t, PP[2] + 2.4, 1480, 300, 'ZIP!', '#ffd23a', .8); burst(t, T.tele + .1, 460, 300, 'POOF!', '#ff9ae8', .9); burst(t, T.tele + 1.4, 1460, 320, 'POOF!', '#7dff7a', .9); burst(t, T.blink + .05, 520, 300, 'WHOOSH!', '#7ff0ff', .8); stamp(t, T.blink + .9, PP[4] - .05, 'WINNERS!', '#2fbf4a', 720, 150); burst(t, T.rip + .1, 420, 300, 'RRRIP!', '#e0a8ff', 1.2); stamp(t, T.rip + 1.6, PP[5] - .05, 'GLITCH!', '#a02ae0', 660, 150);
  burst(t, T.smash + .05, 960, 330, 'KA-SMASH!', '#ffd23a', 1.2); stamp(t, T.smash + 2.2, PP[6] - .05, 'BLOCKY MULTIVERSE!', '#a02ae0', 1180, 150); burst(t, T.steal + .9, 1440, 300, 'MINE!', '#ff9ae8', 1); burst(t, T.lock, 480, 320, 'CLANG!', '#d8e8ff', 1); burst(t, T.spin + .3, 470, 320, 'HELP!', '#ffd23a', 1.3); burst(t, T.swing + .2, 960, 260, 'THWIP!', '#f4f4f1', .7);
  bigWord(t, PP[9] + .1, .5, 'GO!', '#7dff7a'); burst(t, L.v09 + 1.3, 440, 330, 'CRUMBLE!', '#ffb06a', .9); burst(t, L.v09 + 2.9, 1450, 300, 'PASS IT!', '#7ff0ff', .8); burst(t, L.v09 + 4.6, 420, 300, 'FASTER!', '#ffd23a', .9); burst(t, T.grab + .05, 480, 300, 'GOT THEM!', '#ffd23a', 1); burst(t, T.open + .5, 470, 300, 'FREE!', '#7dff7a', .9);
  stamp(t, L.v11 + .5, T.weap - .15, 'STUCK!', '#a02ae0', 560, 130); T.rank.slice(0, 4).forEach((x, i) => stamp(t, x - .2, T.rank[i + 1] - .3, (i + 1) + '. ' + ['NORMAL PEOPLE', 'ADMINS', 'OWNERS', 'MAYORS'][i], ['#5a6474', '#1f8f3a', '#6b3fa0', '#1d6fd6'][i], i ? 720 : 1000, 125)); stamp(t, T.rank[4] + .1, PP[13] - .05, 'THE VERY TOP!', '#d99a10', 960, 125); burst(t, L.v13 + 3.3, 1440, 300, 'DEAL!', '#7dff7a', 1.2);
  burst(t, T.kick, 460, 320, 'BOOT!', '#ffffff', .6); bigWord(t, T.goal, 1.0, 'GOAL!', '#ffd23a'); burst(t, L.v15 + 3.6, 460, 300, 'BLOCKED?', '#ff9a8a', 1.1); burst(t, T.brk + .6, 1440, 300, 'ZIG!', '#7dff7a', .6); burst(t, T.brk + 1.3, 480, 300, 'ZAG!', '#7ff0ff', .6); bigWord(t, T.goal2, 1.0, 'GOAL!', '#ffd23a'); [0, 1, 2].forEach(i => bigWord(t, W16 + i * .62, .55, '321'[i], '#ff7a5a')); burst(t, T.inn, 520, 320, 'SWISH!', '#7ff0ff', 1); burst(t, T.inn + .25, 1400, 330, 'BZZZT!', '#ff9a5a', .9); bigWord(t, T.slam, .95, 'SLAM DUNK!', '#ffd23a');
  stamp(t, T.crown + .8, PP[19] - .05, 'RICKY THE CDO!', '#1d4fa8', 960, 125); burst(t, T.hold + .2, 430, 300, 'WOBBLE!', '#7dff7a', 1.2); burst(t, T.hold + 1.4, 1480, 300, 'SO STRONG!', '#ff9ae8', 1.1); burst(t, T.split, 620, 560, 'KRAKOOM!', '#ffd23a', 1.1); stamp(t, T.split + 1.6, PP[20] - .05, 'SPLIT!', '#2fbf4a', 560, 130); burst(t, T.choose + 2, 500, 300, 'BEST FRIENDS!', '#ffd23a', 1.8);
  burst(t, T.hulk + .25, 460, 300, 'STOMP!', '#7dff7a', 1); burst(t, T.trap + .85, 520, 330, 'CLANG!', '#d8e8ff', .9); burst(t, T.ban + .05, 480, 300, 'BAN!', '#ff7a6a', .55); stamp(t, T.fail + .15, T.fuse - .5, 'BAN FAILED!', '#c91a09', 840, 125); burst(t, T.fuse + .5, 480, 330, 'FUSION!', '#e0b0ff', 1); stamp(t, T.giant + 1.2, PP[23] - .05, 'UNSTOPPABLE?!', '#3f8a2f', 960, 125); burst(t, T.web, 440, 300, 'THWIP!', '#f4f4f1', .8); burst(t, T.goku, 1500, 270, 'KAAA!', '#8ac0ff', .8); burst(t, T.opm + .05, 760, 260, 'POW!', '#ffd23a', .9); stamp(t, T.aura + .5, PP[24] - .05, 'AURA ON!', '#d99a10', 720, 125);
  burst(t, L.v24 + .4, 1420, 280, 'AHA!', '#7ff0ff', 1); burst(t, T.crack, 440, 300, 'CRACK!', '#ff9ae8', 1.2); [['CDO HAMMER!', '#1d4fa8'], ['MAYOR HAMMER!', '#d99a10'], ['BAN HAMMER!', '#c91a09']].forEach(([l, c], i) => stamp(t, T.h[i], i < 2 ? T.h[i + 1] - .05 : T.all - .05, l, c, 1040, 115)); burst(t, T.hit, 960, 300, 'TRIPLE HIT!', '#ffd23a', 1.1); burst(t, T.boom + .1, 1000, 330, 'KA-BOOOM!', '#ffae2a', 1.2); stamp(t, T.boom + 1.7, PP[27] - .05, 'VICTORY!', '#2fbf4a', 760, 130);
  [0, 1].forEach(i => burst(t, PP[27] + .8 + i * .15, i ? 1480 : 440, 330, 'BOOM!', ['#ffae2a', '#ff9ac0'][i], .9)); stamp(t, T.supreme + .3, T.supreme + 3.0, 'SUPREME CDO!', '#1d4fa8', 900, 120);
  wipe(t, PP[9]); wipe(t, PP[14]); wipe(t, PP[16]);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 26!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6) => { for (let x = a; x < b; x += .26) A('step', x, { v }); };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('cheer', 1, { d: 3, v: .3 }); for (let x = PP[2] + .5; x < T.tele - .1; x += .43) A('whoosh', x, { v: .4 }); for (let x = T.tele; x < PP[3] - .2; x += .5) { A('magic', x, { v: .4 }); A('pop', x + .1, { v: .5 }); }
  A('sting', PP[3] + .3, { v: .4 }); A('jet', T.blink, { d: .7 }); A('whoosh', T.blink); A('boom', T.blink + .05, { v: .4 }); A('stamp', T.blink + .9, { v: .7 }); A('cheer', T.blink + .7, { d: 1.8, v: .8 }); A('crickets', PP[4] + .5, { d: 3, v: .3 }); A('rumble', T.rip - .5, { d: 4 }); A('strain', T.rip - .1, { d: 1, v: .6 }); A('zap', T.rip, { d: .9, v: .8 }); A('boom', T.rip); A('magic', T.rip + .3); A('stamp', T.rip + 1.6); for (let k = 0; k < 5; k++) A('buzz', T.rip + .6 + k * .5, { v: .5 });
  A('power', PP[5] + .3, { d: T.smash - PP[5] - .3 }); A('wind', PP[5], { d: 3, v: .7 }); A('boom', T.smash); A('crash', T.smash); A('rumble', T.smash, { d: 2.4 }); for (let k = 0; k < 9; k++) A('clack', T.smash + .5 + k * .15, { v: .6 }); A('stamp', T.smash + 2.2); A('buzz', T.smash + 2.6, { v: .5 });
  A('magic', T.pop); A('sting', T.pop); A('stomp', T.pop + .65, { d: .6 }); A('zap', T.steal, { d: .8 }); [0, .12, .24].forEach(x => A('suck', T.steal + x, { d: .7, v: .5 })); A('dizzy', T.steal + 1.3, { d: 1.2, v: .4 }); A('fall', T.lock - .6, { v: .5 }); A('clang', T.lock); A('thud', T.lock); A('moo', T.lock + .8, { v: .7 }); A('rattle', T.lock + 1.2); A('propeller', T.spin, { d: 2.4, v: .4 }); A('moo', T.spin + 1.4, { v: .5 });
  T.names.forEach(x => { A('ding', x, { v: .7 }); A('boing', x - .1, { v: .4 }); }); A('zip', T.swing - .2, { d: .3 }); A('whoosh', T.swing + .1); A('thud', T.swing + .95, { v: .6 }); A('horn', PP[9]); W0(RA, RB2, .9); for (let x = RA + .8; x < RB2; x += .55) { A('crack', x, { d: .5, v: .4 }); A('thud', x + .2, { v: .35 }); } [1, 2, 3].forEach(i => A('ding', RA + (RB2 - RA) * i / 4)); A('jet', RA, { d: RB2 - RA, v: .4 }); A('wind', PP[9], { d: 6, v: .5 });
  A('whoosh', T.grab - .2); A('thwack', T.grab); A('magic', T.grab + .1); A('dizzy', T.grab + .3, { d: .8, v: .5 }); A('suck', T.grab + .7, { d: .5 }); A('clunk', T.open); A('creak', T.open, { d: .5, v: .5 }); A('boing', T.open + .4); A('boing', T.open + .65); A('moo', T.open + 1, { v: .7 }); A('power', T.reboot, { d: 1.4, v: .7 }); A('ding', T.reboot + 1.4); A('shimmer', T.reboot + 1.4); A('cheer', T.reboot + 1.3, { d: 1.4, v: .7 });
  A('buzz', PP[11] + .6, { v: .5 }); A('buzz', PP[11] + 1.6, { v: .5 }); A('stamp', L.v11 + .5, { v: .6 }); A('shing', T.weap); A('shimmer', T.weap + .3); A('horn', T.weap + 2.4, { v: .4 }); T.rank.forEach((x, i) => { A('ding', x, { v: .6 + i * .1 }); A('boing', x - .1, { v: .4 }); if (i) A('whoosh', x - .4, { v: .35 }); }); A('horn', T.rank[4]); A('stamp', T.rank[4] + .1); A('cheer', T.rank[4] + .3, { d: 1.8, v: .6 }); A('clunk', L.v13 + 3.3, { v: .6 }); for (let i = 0; i < 4; i++) A('zip', T.four - .2 + i * .22, { d: .2, v: .5 }); A('cheer', T.four + 2.6, { d: 1.6, v: .5 });
  A('cheer', PP[14], { d: 4.5, v: .45 }); A('horn', L.v14 + 1.3, { v: .5 }); W0(T.kick - .9, T.kick); A('thwack', T.kick); A('whoosh', T.kick + .1); A('horn', T.goal); A('cheer', T.goal, { d: 2.4, v: 1 }); A('firework', T.goal + .3, { v: .5 }); A('cheer', PP[15] + .4, { d: 4, v: .35 }); W0(T.brk, T.kick2); [.5, .85, 1.2, 1.55, 1.9].forEach(x => { A('boing', T.brk + x, { v: .4 }); A('thud', T.brk + x + .2, { v: .4 }); }); A('thwack', T.kick2); A('whoosh', T.kick2 + .05); A('horn', T.goal2); A('cheer', T.goal2, { d: 2.2, v: 1 }); A('firework', T.goal2 + .3, { v: .5 });
  A('cheer', PP[16], { d: 3, v: .35 }); for (let x = PP[16] + .4; x < T.shoot - .2; x += .571) A('thud', x, { v: .5 }); [0, 1, 2].forEach(i => A('tick', W16 + i * .62)); [0, 1, 2].forEach(i => A('ding', W16 + i * .62, { v: .6 })); A('whoosh', T.shoot + .3); A('shing', T.inn, { v: .5 }); A('alarm', T.inn + .15, { d: .8 }); A('cheer', T.inn, { d: 2.8, v: 1 }); A('cheer', PP[17] + .2, { d: 3, v: .35 }); for (let x = PP[17] + .4; x < T.jump - .5; x += .571) A('thud', x, { v: .5 }); W0(T.jump - .3, T.jump + .5); A('whoosh', T.jump + .5); A('power', T.jump + .5, { d: T.slam - T.jump - .5, v: .6 }); A('boom', T.slam); A('clang', T.slam, { v: .7 }); A('cheer', T.slam, { d: 2.4, v: 1 }); A('firework', T.slam + .4, { v: .5 });
  [0, 1, 2, 3].forEach(i => { A('boing', PP[18] + .3 + i * .35); A('thud', PP[18] + .85 + i * .35, { v: .5 }); }); A('magic', T.crown); A('shimmer', T.crown + .1); A('horn', T.crown + .2); A('stamp', T.crown + .8); A('cheer', T.crown + .5, { d: 2.2, v: .9 }); A('shing', PP[19] + .5); A('power', PP[19] + .8, { d: T.fire - PP[19] - .8, v: .8 }); A('rattle', T.hold); A('rattle', T.hold + .8); A('rattle', T.hold + 1.6); A('strain', T.hold + .3, { d: 2.2, v: .6 }); A('beam', T.fire + .2, { d: T.split - T.fire + .8 }); A('boom', T.split); A('cracks', T.split, { d: 1.2 }); A('rumble', T.split, { d: 2.4 }); A('shimmer', T.split + .8); A('stamp', T.split + 1.6); A('cheer', T.split + .9, { d: 2.6, v: .8 });
  A('shimmer', PP[20] + .4, { v: .5 }); A('ding', T.choose); W0(T.choose + .4, T.choose + 1.4); A('thwack', T.choose + 2); A('cheer', T.choose + 2, { d: 2.4, v: .7 }); A('cheer', PP[21], { d: 1.4, v: .4 }); A('fall', T.hulk - .5, { v: .6 }); A('boom', T.hulk + .25); A('stomp', T.hulk + .25, { d: .8 }); A('beast', T.hulk + .7); A('whoosh', T.trap + .4); A('clang', T.trap + .85); A('thud', T.trap + .85); [0, .25].forEach(x => A('thud', L.v22 + .2 + x)); A('sting', L.v22 - .2, { v: .6 }); A('whoosh', T.ban - .15); [0, .08, .16].forEach(x => A('bonk', T.ban + x)); A('alarm', T.fail, { d: .7, v: .7 }); A('sad', T.fail + .2, { v: .6 }); A('stamp', T.fail + .15);
  A('power', T.fuse - .7, { d: 1.2 }); A('magic', T.fuse); A('boom', T.fuse + .45); A('rumble', T.fuse, { d: 3, v: .8 }); A('stomp', T.giant + .3, { d: .7 }); A('beast', T.giant + .8); A('stamp', T.giant + 1.2); A('zip', T.web - .1, { d: .3 }); A('strain', T.web + .3, { d: 1.4, v: .4 }); A('beam', T.goku, { d: T.opm - T.goku + .1 }); A('whoosh', T.opm - .3); A('thwack', T.opm + .08); A('boom', T.opm + .08, { v: .8 }); A('power', T.aura - .3, { d: 2.4 }); A('magic', T.aura); A('shimmer', T.aura + .3); A('stamp', T.aura + .5); A('ding', L.v24 + .4); A('shing', L.v24 + .8); A('whoosh', T.slash - .1); A('beam', T.slash, { d: 1.1 }); A('cracks', T.crack, { d: 1.2 }); A('glass', T.crack); A('boom', T.crack, { v: .7 }); A('groan', T.crack + .6, { v: .6 }); A('cheer', T.crack + .8, { d: 1.6, v: .5 });
  T.h.forEach(x => { A('whoosh', x - .25); A('clang', x + .15, { v: .8 }); A('stamp', x, { v: .5 }); }); A('propeller', T.all, { d: T.hit - T.all }); for (let k = 0; k < 6; k++) A('whoosh', T.all + .3 + k * .38, { v: .4 + k * .08 }); A('power', T.all, { d: T.hit - T.all }); [0, .05, .1].forEach(x => { A('clang', T.hit + x); A('boom', T.hit + x); }); A('cracks', T.hit, { d: 1.2 }); A('rumble', T.hit, { d: 3 }); A('boom', T.boom); A('glass', T.boom); A('firework', T.boom + .1); A('boom', T.boom + .25, { v: .7 }); for (let k = 0; k < 9; k++) A('clack', T.boom + .7 + k * .13, { v: .7 }); BAD.forEach((_, i) => A('bonk', T.boom + 1.15 + i * .08, { v: .6 })); A('dizzy', T.boom + 1.2, { d: 1, v: .5 }); A('stamp', T.boom + 1.7); A('cheer', T.boom + 1.2, { d: 3, v: .9 }); W0(T.boom + 2.3, T.boom + 3.6);
  [.8, .95].forEach(x => { A('boom', PP[27] + x); A('firework', PP[27] + x + .15); }); A('cheer', PP[27] + .9, { d: 5, v: .5 }); [2.4, 4.2, 6, 7.6].forEach(x => A('firework', PP[27] + x, { v: .4 })); A('cheer', T.legends, { d: 2.4, v: .6 }); A('horn', T.supreme); A('stamp', T.supreme + .3); A('shing', T.supreme + .2); A('firework', T.supreme + .5); A('cheer', T.supreme + .5, { d: 4, v: .9 }); [2, 3.4, 5].forEach(x => A('firework', T.supreme + x, { v: .4 })); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
