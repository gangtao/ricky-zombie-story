// The Time Machine — season 34 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, placeAt, SHOTS, PLACES, L, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { glow, makeFig, makeQuad, ZHORSE, ZCOW, makeSword, CAST } from './figs.js';
import { makeStars } from './figs2.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeMonster } from './figs7.js';
import { makeMayor, MAYOR, makeBatman } from './figs14m.js';
import { makeSnake, makeMoo, makeFish, makeRod, makeLine } from './figs9.js';
import { makeGon, makeGoku } from './figs10.js';
import { makeOPM, makeHulk, makeBigBeam } from './figs11.js';
import { makeAuraFx } from './figs18.js';
import { makePlush, CHILL, WOLFY } from './figs19.js';
import { makeDebris } from './figs20.js';
import { makeSky } from './figs21.js';
import { makeBanHammer, makeConfettiBlast } from './figs22.js';
import { makeSplitter, makeTitleHammer } from './figs25.js';
import { makeSlash, makeChampCrown } from './figs26.js';
import { makeCore, addSuitParts, makeComet } from './figs27.js';
import { makeGround, makeRickyTower, openSuit } from './figs28.js';
import { label } from './figs29.js';
import { makeDad, addTech, makeTechShield } from './figs31.js';
import { SEG, SPC, makeSnakyMech } from './figs32.js';
import { makePiece, makeOldSign, makeDeco, makeBreath } from './figs33.js';
import { makeGoten, makePiccolo, makeWicky, makeBadSpider, makeTimeMachine, makeWarp, makeBigBed, makeBedRoom, makeBedBase, makeUnderLab, makeClayLand, makeClayHydra, makeInfection, makeGrayCore, makeSpade34, makeGamingLake, makeGiantFish, makeBackRoom, addFrost, makeMayorHome, makeOldMayor, makeOutfit, makeStool, makeRealServer, makeCozyBed, makeTimeDoor, makeSeasonWall, makeGamingHole } from './figs34.js';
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
const PP = [...Array(40)].map((_, i) => i && i < 36 ? +(L['v' + String(i).padStart(2, '0')] - .7).toFixed(2) : 0);
const WORLD = {}, put = (pl, m, x, z, y = 0) => { const o = m.root || m; if (!WORLD[pl]) { WORLD[pl] = new THREE.Group(); WORLD[pl].position.copy(N(0, 0)); scene.add(WORLD[pl]); } o.position.set(x, y, z); WORLD[pl].add(o); return m; };
const blue = makeSky(480, [[0, '#2f86e0'], [.42, '#8fd0ff'], [.56, '#dff2ff'], [1, '#7ab0e8']], 30), dusk = makeSky(480, [[0, '#1f1a5a'], [.4, '#5a4ab0'], [.52, '#ffb07a'], [1, '#3a2a6a']], 18), sandS = makeSky(480, [[0, '#1f7ac0'], [.42, '#6ac8e8'], [.54, '#ffe8c0'], [1, '#e8b078']], 0), storm = makeSky(480, [[0, '#2a2a5a'], [.4, '#7a5a9a'], [.52, '#ffb48a'], [1, '#4a3a5a']], 24), voidS = makeSky(480, [[0, '#05040f'], [.4, '#160f36'], [.55, '#3a1a5a'], [1, '#070512']], 0);
const SKY = { hall: dusk, warp: voidS, bed: voidS, under: voidS, sand: sandS, game: blue, back: voidS, mayor: blue, smash: storm, real: blue, night: voidS }; new Set(Object.values(SKY)).forEach(m => { m.position.copy(N(0, 0)); scene.add(m); });
// the hall with the time machine
put('hall', makeGround(190, 96, '#6a6fb0', '#3a3a6a', '#ffd23a'), 0, -4); { const c = new THREE.Mesh(new THREE.CylinderGeometry(24, 24, .3, 64), plastic('#8a90d8')); c.receiveShadow = true; put('hall', c, 0, 8, .1); } const TM = put('hall', makeTimeMachine(), 0, -18); put('hall', makeSeasonWall(33), 0, -46);
const warpG = put('warp', makeWarp(), 0, 0, 14);
// the bed: by day with the old base, by night with everybody's beds
const BX = 14, BZ = -16; put('bed', makeBigBed(), 0, 0); put('bed', makeBedRoom(0), 0, 0); const oldBase = put('bed', makeBedBase(), BX, BZ, .1), hole1 = new THREE.Group(); { const l = makeGamingHole(); hole1.add(l); put('bed', hole1, -14, 14); }
const lab = put('under', makeUnderLab(), 0, 0);
// clay and sand
const HYX = -30, IFX = 22, FZ = -18, CORE = [40, -14]; put('sand', makeClayLand(), 0, 0); const hydra = put('sand', makeClayHydra(), HYX, FZ), infect = put('sand', makeInfection(), IFX, FZ), gcore = put('sand', makeGrayCore(), ...CORE), pit = put('sand', makeGamingHole('#c88a50', '#e0a868', '#5a3420'), ...CORE); hydra.root.rotation.y = .95; infect.root.rotation.y = -1.25;
const lake = put('game', makeGamingLake(), 0, 0), bigFish = put('game', makeGiantFish(), 0, 28, -18), mooFish = put('game', makeFish('#ff8a2a', '#ffd23a'), 0, 0), rod = put('game', makeRod(), 0, 0), line = makeLine(); scene.add(line);
const backR = put('back', makeBackRoom(), 0, 0);
put('mayor', makeMayorHome(), 0, 0); const MO = [0, 4], outfit = makeOutfit(), stool = put('mayor', makeStool(), ...MO, .3); [outfit.coat, outfit.hat, outfit.st].forEach(o => scene.add(o));
// the smashed copy of the server, and the real one
const EXP = { T: [0, 0, 0], A: [-34, 10, -20], C: [-30, -8, 14], B: [32, -6, 14], M: [36, 13, -26] }, IS = {}, PCOL = { T: ['#ecd9ac', '#a8885a'], A: ['#58a83f', '#6a5a4a'], C: ['#7ac04a', '#6a5a4a'], B: ['#4a9a5a', '#5a5a4a'], M: ['#a08a6c', '#4a3a2a'] };
for (const k in EXP) { IS[k] = put('smash', new THREE.Group(), 0, 0); IS[k].add(makePiece(k, ...PCOL[k]), makeDeco(k)); } const tower = makeRickyTower(); tower.position.set(0, 0, -16); IS.T.add(tower); tower.set(1); const sign = makeOldSign(); sign.position.set(0, 0, -31); IS.T.add(sign); const copyTag = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(20, 7, .8), plastic('#ffffff')); copyTag.add(b); const l = label(18.6, 5.6, 'JUST A COPY!', '#e4231b', '#ffffff'); l.position.z = .45; copyTag.add(l); copyTag.position.set(8, 27.4, -29.6); copyTag.rotation.z = -.1; IS.T.add(copyTag); }
const realS = put('real', makeRealServer(), 0, 0);
put('night', makeBigBed(), 0, 0); const nightR = put('night', makeBedRoom(1), 0, 0);
const DOOR = { bed: [-60, 6], sand: [-4, 30], game: [-58, -14], mayor: [-54, 4], smash: [-14, 20], real: [-6, 30], night: [-60, 20] }, door = makeTimeDoor(); scene.add(door);
const HL = [[Nc(-14, 34, 40), '#ffe8d0', 170, 160], [Nc(24, 30, 34), '#ffd0a0', 95, 120], [Nc(-32, 50, 14), '#ffe8d0', 70, 60]]
  .map(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); l.userData.i = i; return l; });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 70, 1.2); scene.add(fxLight);



// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ACT = {}; let kn = 0;
const reg = (name, f, type = 'fig', o = {}) => ACT[name] = { f: add(f), k: kn++, type, ...o };
const TEAM = ['ricky', 'dad', 'wicky', 'spider', 'goku', 'goten', 'piccolo', 'gon', 'moo', 'toast', 'snaky', 'chill'], TI = Object.fromEntries(TEAM.map((n, i) => [n, i]));
const crownC = makeChampCrown(); { const f = makeFig({ ...CAST.ricky, cape: '#f2cd37' }); crownC.position.y = 2; f.head.add(crownC); reg('ricky', f); } reg('dad', makeDad()); reg('wicky', makeWicky()); reg('spider', makeFig(CAST.spider)); reg('goku', makeGoku()); reg('goten', makeGoten()); reg('piccolo', makePiccolo()); reg('gon', makeGon());
reg('moo', makeMoo(.24), 'moo'); reg('toast', makeDragon(), 'plush'); reg('snaky', makeSnake(), 'snake'); reg('chill', makePlush(CHILL), 'plush'); reg('wolfy', makePlush(WOLFY), 'plush');
reg('opm', makeOPM()); reg('batman', makeBatman()); reg('steve', makeFig(CAST.steve)); reg('own1', makeFig(CAST.owner)); reg('mayor', makeMayor()); reg('mayor2', makeFig({ ...MAYOR, shirt: '#e08a1a', shirt2: '#e08a1a', sleeves: '#e08a1a', beard: null, hair: '#3b2a1e', cape: '#1d6fd6', scale: 1.05 })); reg('mayorO', makeOldMayor());
for (let i = 0; i < 6; i++) reg('z' + i, makeFig(CAST.zombie)); reg('zcow', makeQuad(ZCOW), 'quad'); reg('zhorse', makeQuad(ZHORSE), 'quad'); for (let i = 0; i < 3; i++) reg('m' + i, addFrost(makeMonster()));
reg('bad', makeBadSpider()); reg('old', makeFig(CAST.ricky)); { const s = makeSword(true); s.rotation.x = PI / 2 + .3; ACT.old.f.arms[1].hand.add(s); } reg('iron', makeIron());
const DIG_ = ['ricky', 'dad', 'wicky', 'goku', 'piccolo', 'gon', 'spider', 'goten'], SPD = DIG_.map(n => { const s = makeSpade34(); s.rotation.set(PI - .5, 0, 0); s.position.y = -.3; ACT[n].f.arms[1].hand.add(s); return s; });
const first = makeSword(true); first.scale.setScalar(1.7); first.rotation.x = PI / 2 + .3; ACT.ricky.f.arms[1].hand.add(first);
const tech = addTech(ACT.dad.f), shieldD = add(makeTechShield(6)), hStache = outfit.st;
reg('hulk', makeHulk(), 'hulk'); const suit = openSuit(ACT.hulk.f), crk = addSuitParts(ACT.hulk.f);
const mech = add(makeSnakyMech()), breath = add(makeBreath(40)), slash = add(makeSlash()), slash2 = add(makeSlash('#7ff0ff')), giantH = new THREE.Group(); { const h = makeBanHammer(1.8); h.children[0].rotation.y = PI / 2; giantH.add(h); scene.add(giantH); }
const hams = [['MAYOR', '#6b3fa0', '#f2cd37'], ['CDO', '#1d6fd6', '#ffffff'], ['BAN', '#e4231b', '#26282d']].map(([s, a, b]) => { const h = makeTitleHammer(s, a, b); h.rotation.y = PI / 2; const g = new THREE.Group(); g.add(h); scene.add(g); return g; }), splitG = new THREE.Group(); { const s = makeSplitter(); s.rotation.z = PI; s.position.y = 0; splitG.add(s); splitG.m = s; scene.add(splitG); }
const bedC = ['#1d6fd6', '#0f9a9a', '#2fae5a', '#e4231b', '#ff8a2a', '#ffb84a', '#7a5ac0', '#3fbf5a'], SLEEP = ['wicky', 'goku', 'piccolo', 'ricky', 'dad', 'spider', 'goten', 'gon'], SLEEP2 = ['steve', 'z0', 'own1', 'opm', 'batman', 'mayor2', 'z1', 'mayorO'], beds = [...SLEEP, ...SLEEP2].map((n, i) => { const r = i < 8 ? 0 : 1, b = makeCozyBed(r ? RC8[i % 7] : bedC[i]); b.scale.setScalar(1.12); put('night', b, ((i % 8) - 3.5) * 10.4, r ? -47 : -20); return b; }), ironBed = put('night', makeCozyBed('#c8203a'), 56, -20); ironBed.scale.setScalar(1.12); const BED = Object.fromEntries([...SLEEP, ...SLEEP2].map((n, i) => [n, [((i % 8) - 3.5) * 10.4, i < 8 ? -20 : -47]])); BED.iron = [56, -20];
// effects
const setI = (m, i, v, s, r = 0) => { O3.position.copy(v); O3.scale.setScalar(Math.max(1e-4, s)); O3.rotation.set(r, r * 1.3, 0); O3.updateMatrix(); m.setMatrixAt(i, O3.matrix); }, O3 = new THREE.Object3D();
const dirt = makeDebris(scene, 60), rocks = makeDebris(scene, 70), core = add(makeCore('#ff8a2a', '#ffd23a', 1)), stars = add(makeStars()), auraR = makeAuraFx('#ffd23a', 7); scene.add(auraR); auraR.children[0].material.opacity = .08;
const sun = new THREE.Group(); { [['#ffffff', 1, 1], ['#fff0a0', .5, 1.35], ['#ffb03a', .3, 1.8], ['#ff5a2a', .16, 2.4]].forEach(([c, o, r], i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 24), new THREE.MeshBasicMaterial({ color: c, transparent: i > 0, opacity: o, depthWrite: !i, blending: i ? THREE.AdditiveBlending : THREE.NormalBlending })); sun.add(m); }); scene.add(sun); }
const BC = ['#ff4f6a', '#19d8d8', '#ffd23a', '#3fd05a', '#2a9aff', '#ff8a1a'], BM = BC.map(c => { const b = makeBigBeam(c, .8); scene.add(b); return b; }), comets = [0, 1, 2, 3].map(i => add(makeComet(['#19d8d8', '#ffd23a', '#7ff0ff', '#ff8a5a'][i], 1.2)));
const MN = 120, motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.42, 1), glow('#ffe8b0', 2.2), MN); motes.frustumCulled = false; scene.add(motes);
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
// the places of the travellers next to each other
const G_ = { ricky: [0, 0], dad: [6.2, -.5], wicky: [-6.2, -.5], spider: [-12.4, -1], goku: [12.4, -1], goten: [18, 1], piccolo: [-18.6, -2], gon: [23.6, -1], moo: [-3.6, 6.4], toast: [4.2, 6.6], snaky: [11, 6.4], chill: [-10.6, 6.2] };
const HALL = { ricky: [0, 16], dad: [7, 15], wicky: [-7, 15], spider: [-14, 14], goku: [14, 14], goten: [20.5, 15.5], piccolo: [27.5, 13], gon: [34.5, 14], opm: [-21, 13], batman: [-28, 13], steve: [-35, 13], own1: [41.5, 12], mayor2: [-42, 12], toast: [-21, 22], moo: [-14, 23.5], snaky: [4, 24], chill: [-35, 21], wolfy: [-28, 22], z0: [-38, 3], z1: [-31, 2], z2: [31, 2], z3: [38, 3], z4: [45, 2], z5: [-45, 2], zcow: [52, 11], zhorse: [-52, 9], mayor: [48, 14] };
const hitB = T.w[0] + .15, hitS = T.w[1] + .3, hitM = T.w[2] + .4, hitH = [0, .26, .52].map(x => T.w[3] + .15 + x), hitW = T.w[4] + .95, DC = T.every + .1, DH = T.every + 1.7, SHB = T.every + 3.1, DB = T.every + 4.7, HITS = [[hitB, .2], [hitS, .26], [hitM, .14], [hitM + .4, .14], ...hitH.map(x => [x, .26]), [hitW, .4], [DC, .12], [DC + .26, .14], [DH, .3], [DB, .32]];
const FIGHT = { ricky: [14, 10], dad: [3, 14], wicky: [-7, 10], spider: [-14, 16], goku: [-2, 1], goten: [-20, 6], piccolo: [-12, -2], gon: [-27, 13], moo: [-9, 22], toast: [-21, 23], snaky: [-25, 27], chill: [-32, 21], steve: [-36, 4], own1: [-42, 14], opm: [-27, -4], batman: [-46, 0], mayor2: [-50, 18], z0: [-40, -10], z1: [-30, -14], mayorO: [-54, 8] };
const CHAMP = { ricky: [0, 6], dad: [8, 8], wicky: [-8, 8] };
function hulkPose(p, t) {
  const P_ = pl(t); p.scale = P_ === 'smash' ? 4.4 : HS; p.eyeOn = 1; p.breakU = 0; p.spread = 0; p.melt = 0; p.bob = Math.sin(t * 2.1) * .1; p.armL = p.armR = -.15; p.lean = 0; p.roll = 0; p.look = 0;
  if (P_ === 'smash') { const s = Math.min(t, T.freeze); p.x = 0; p.z = -84; p.y = -8; const a = up(s, PP[23] - .6, PP[23] + .5), b = up(s, T.smash - .1, T.smash + .15); p.armL = p.armR = lerp(lerp(-.3, -2.95, a), -1.15, b); p.lean = -.12 * a + .5 * b; p.bob = 0; return p; }
  if (P_ !== 'night' || t < T.ruin - .15 || t > T.swing + 2) return OFF; p.x = HX; p.z = HZ; p.ry = -.85; p.y = lerp(-64, 0, eo(clamp(seg(t, T.ruin, T.ruin + 1.3), 0, 1))); const jolt = (x, d, k) => { p.lean -= k * pulse(t, x, d); if (inn(t, x, x + d)) p.roll += Math.sin(t * 40) * .03; };
  if (t < PP[29]) { const k = Math.max(up(t, T.ruin + 1.2, T.ruin + 1.7) * (1 - up(t, PP[27] - .1, PP[27])), up(t, T.iron, T.iron + .3)); p.armL = p.armR = lerp(-.35, -2.3 + Math.sin(t * 8) * .15, k); p.spread = .15 + .6 * k; if (inn(t, T.lab, PP[28])) { p.armR = -1.4 + Math.sin(t * 9) * .15; } return p; }
  HITS.forEach(([x, k]) => jolt(x, .7, k)); p.armL = -.6 + Math.sin(t * 2.3) * .3; p.armR = -.7 - Math.sin(t * 2.3) * .3; p.look = -.2 + Math.sin(t * 1.7) * .2; { const u = pulse(t, SHB - .55, 1.1); if (u > 0) p.armR = lerp(p.armR, -1.6, u); } if (t > hitW) p.roll += Math.sin(t * 4) * .03; if (t > DB) { p.roll += Math.sin(t * 3.2) * .05; p.lean += .06; }
  if (t > T.swing) { const u = clamp(seg(t, T.swing, T.swing + 1.5), 0, 1); p.breakU = eo(u); p.y -= 46 * u * u; p.armL = p.armR = -2.5; p.spread = .9; } return p;
}
function ironP(p, t) {
  if (pl(t) === 'smash') return OFF; if (pl(t) !== 'night' || t < T.swing) return OFF; if (t > PP[34]) return bedP(p, 'iron', t);
  const u = clamp(seg(t, T.swing, T.swing + 1.5), 0, 1), S = [40, -22]; p.x = lerp(HX - 4, S[0], u); p.z = lerp(HZ, S[1], u); p.y = lerp(34, 0, u) + Math.sin(u * PI) * 13; p.scale = 1.25; p.ry = -.5; if (u < 1) { p.lean = u * PI * 4; p.armL = p.armR = [-2.6, .8]; return p; } p.sit = 1; p.y = .5; p.armL = p.armR = [-.4, .6]; p.look = Math.sin(t * 5) * .3; p.tilt = Math.sin(t * 3) * .12; return p;
}
function bedP(p, n, t) { const [x, z] = BED[n], ty = ACT[n].type; void ty; p.x = x; p.z = z + 2.3; p.y = 3.75; p.lean = -PI / 2; p.armL = p.armR = [-.05, .05]; p.legs = [0, 0]; p.blink = 1; p.look = Math.sin(t * .6 + ACT[n].k) * .1; p.bob = 0; if (n === 'wicky') { p.scale = .8; p.z -= 1.5; p.y = 3.5; p.nod = .75; p.look = 0; p.armL = p.armR = [0, -.12]; } return p; }
const PETBED = { moo: [-33, -8], toast: [-17, -7.5], snaky: [12, -7.5], chill: [33, -8], wolfy: [22, -7] };
// hop out of the ring of light
function arrive(p, n, t, t0, D, x, z) { const i = TI[n], a = t0 + .1 + i * .075, u = clamp(seg(t, a, a + .75), 0, 1); if (t < a) return OFF; p.x = lerp(D[0], x, u); p.z = lerp(D[1], z, u); p.y = lerp(5, 0, u) + Math.sin(u * PI) * 7; if (u < 1) { p.armL = p.armR = [-2.7, .7]; p.go = 1; p.ry = faceTo(D[0], D[1], x, z) * .6; } return p; }
function actorPose(n, t) {
  const A = ACT[n], k = A.k, ty = A.type, fig = ty === 'fig', cr = () => fig ? cheerA(p, t, k) : ty === 'quad' ? (p.rear = .2 * Math.abs(Math.sin(t * 5 + k)), p.gait = t * 8, p.gaitAmp = .3, p) : glad(p, n, t, k), at2 = (a, y = 0) => { p.x = a[0]; p.z = a[1]; p.y = y; return p; }, i = TI[n] ?? -1, tm = i >= 0, W_ = pl(t);
  const p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.15, .15], armR: [-.15, .15], legs: [0, 0], vis: true, wag: t * .6, flap: Math.sin(t * 8 + k) * .5, phase: t * 3, rise: ty === 'snake' ? .7 : 0, t }; p.look = Math.sin(t * .9 + k * 2) * .25; const z_ = n[0] === 'z' && n.length === 2;
  if (ty === 'hulk') return hulkPose({ ...p, armL: 0, armR: 0 }, t); if (n === 'iron') return ironP(p, t);
  const shiver = () => { p.x += Math.sin(t * 40 + k) * .09; return p; }, scare = () => fig ? scared(p, t, k) : shiver();
  if (W_ === 'warp') { if (!tm) return OFF; const a = i * 2.4 + t * .5, r = i ? 6 + (i % 4) * 2.2 : 0; p.x = Math.cos(a) * r; p.y = 11 + Math.sin(a) * r * .62; p.z = 14 - i * 3.2 + Math.sin(t * 2 + i) * 2; p.roll = Math.sin(t * 2.2 + i * 1.7) * .7; p.lean = -.35 + Math.sin(t * 1.7 + i) * .2; p.armL = p.armR = [-2.6 + Math.sin(t * 12 + i) * .35, .7]; p.legs = [Math.sin(t * 9 + i) * .5, -Math.sin(t * 9 + i) * .5]; return p; }
  if (W_ === 'hall') {
    const H = HALL[n]; if (!H) return OFF; at2(H); p.ry = -p.x * .012; const zo = z_ || ty === 'quad';
    if (n === 'wicky' && t > 8 && t < PP[5]) { if (t < PP[4]) return OFF; const u = clamp(seg(t, PP[4] + .1, T.wicky - .2), 0, 1); p.x = lerp(34, -7, u); p.z = lerp(29, 17, u); p.ry = u < 1 ? -1.2 : 0; return u < 1 ? walkA(p, t, k, .7) : t > T.wicky - .05 ? (p.y += 2.4 * pulse(t, T.wicky, .5), raiseP(p, t, k)) : p; }
    if (t < 8.1) return fig ? (k % 2 ? wave(p, t, k) : cr()) : cr();
    if (t < PP[3]) { const q = ['goku', 'goten', 'piccolo', 'gon'].indexOf(n); if (q >= 0) { const x = T.names[q]; if (inn(t, x - .05, T.more + 1)) { p.y += 2.6 * pulse(t, x, .45); p.ry = 0; return q === 1 ? cr() : q === 2 ? crossed(p) : q ? raiseP(p, t, k) : champ(p); } } return t < PP[2] + 1 || t > T.more ? cr() : fig && k % 2 ? wave(p, t, k) : p; }
    if (t < PP[4]) { if (t < T.chaos - .1) { if (zo) { if (z_) { p.z += 17.5 * up(t, PP[3] - .3, T.zom + .2); p.armL = p.armR = [-1.55 + Math.sin(t * 5 + k) * .15, .1]; p.y += Math.abs(Math.sin(t * 5 + k)) * .5; p.roll = Math.sin(t * 5 + k) * .1; return p; } return cr(); } return fig ? wave(p, t, k) : p; } const e = t - T.chaos, a = k * 1.7 + e * (2.4 + k % 3 * .5) * (k % 2 ? 1 : -1), r = 4.5 * Math.min(1, e * 2), q0 = [p.x, p.z]; if (n === 'ricky') return huh(p); if (ty === 'quad') { p.x = H[0] * Math.cos(e * 1.25); p.z = 5 + 4 * Math.sin(e * 3); p.ry = (H[0] > 0 ? -1 : 1) * PI / 2; p.gait = t * 16; p.gaitAmp = .7; return p; } p.x = q0[0] + Math.cos(a) * r - Math.cos(k * 1.7) * r; p.z = q0[1] * .9 + Math.sin(a) * r * .7; p.ry = a + (k % 2 ? 0 : PI); p.ry = Math.atan2(-Math.sin(a) * (k % 2 ? 1 : -1), Math.cos(a) * (k % 2 ? 1 : -1)); if (z_) { run(p, t, k); p.armL = p.armR = [-1.6, .1]; return p; } return fig ? (run(p, t, k), p.armL = p.armR = [-2.7, .5], p) : cr(); }
    if (t < PP[5]) { if (n === 'ricky' && t > T.noR - .1) { p.ry = -.7; p.look = 0; if (t < T.wicky) { p.look = Math.sin((t - T.noR) * 16) * .5; return huh(p); } return cr(); } { const w = clamp(seg(t, PP[4] + .1, T.wicky - .2), 0, 1); p.ry = clamp(faceTo(p.x, p.z, lerp(34, -7, w), lerp(29, 17, w)), -1.2, 1.2) * .8; } return t > T.wicky + .1 ? cr() : p; }
    if (t < PP[6]) { if (t < T.build) return fig && !zo && k % 2 ? huh(p) : p; if (t < T.done - .1) { const s = p.x < 0 ? -1 : 1; p.x *= .92; p.z = lerp(p.z, Math.max(2, p.z - 6), .6); p.ry = PI * .86 * s * -1; p.ry = PI + s * .5; return fig ? work(p, t, k) : (p.y += Math.abs(Math.sin(t * 9 + k)), p); } return cr(); }
    if (t < PP[7]) { if (n === 'ricky') { at2([0, 18]); return t > T.secr ? raiseP(p, t, k) : t > T.back ? aim1(Object.assign(p, { ry: -.5 })) : p; } return t > T.secr + .8 ? cr() : fig && k % 3 === 0 ? clap(p, t, k) : p; }
    if (tm) { const G = G_[n], sx = G[0] * .95, sz = 6 + G[1] * .9, a = T.go - .08 + i * .055, u = clamp(seg(t, a, a + .62), 0, 1), r = up(t, PP[7], PP[7] + .9); p.x = lerp(H[0], sx, r); p.z = lerp(H[1], sz, r); p.ry = PI * r; if (t < a) { T.cd.forEach(x => { p.y += 1.3 * pulse(t, x, .35); }); return p.y > .2 && fig ? raiseP(p, t, k) : p; } p.x = lerp(sx, 0, u); p.z = lerp(sz, -18, u); p.y = lerp(0, 12, u) + Math.sin(u * PI) * 5; p.scale = 1 - .75 * u; p.roll = u * 3 * (i % 2 ? 1 : -1); p.armL = p.armR = [-2.8, .6]; return u >= 1 ? OFF : p; }
    const s = p.x < 0 ? -1 : 1; p.x += s * 6; p.z -= 1; p.ry = faceTo(p.x, p.z, 0, -4) * .8; return fig ? wave(p, t, k) : cr();
  }
  if (W_ === 'bed') {
    const foe = { z0: [4, 0], z1: [11, 3.4], z2: [18, 1.2], z3: [24, 4], z4: [30, 0], z5: [8, 8] }[n]; if (foe) { at2(foe); p.ry = PI + (BX - foe[0]) * -.02; const s = Math.sin(t * 6 + k); p.armL = p.armR = [-1.9 - .5 * s, .1]; p.y = .2 + Math.abs(s) * .6; p.lean = .12; walkA; p.legs = [s * .4, -s * .4]; return p; } if (n === 'zcow') { at2([38, 5]); p.ry = -2.4; p.gait = t * 9; p.gaitAmp = .4; p.y = .3; return p; }
    if (n === 'old') { at2([BX - 9, -6.8], 8.7); p.ry = Math.sin(t * 2) * .3; p.armR = [-1.7 + Math.sin(t * 9) * 1.1, .2]; p.armL = [-.6, .7]; return p; } if (n === 'steve' || n === 'own1') { at2([BX + (n === 'steve' ? 2 : 10), -6.8], 8.7); p.armR = [-2 + Math.sin(t * 8 + k) * .8, .2]; return p; }
    if (n === 'bad') { at2([BX + 20, -7], 13.4); p.ry = t < PP[9] ? -.2 : -.55; p.scale = 1.25; p.armL = p.armR = [-2.5 + Math.sin(t * 7) * .25, .5]; p.lean = -.06; return p; }
    if (!tm) return OFF; const G = G_[n]; let x = -34 + G[0] * .78, z = 15 + G[1] * 1.05; arrive(p, n, t, PP[8], DOOR.bed, x, z); if (p.vis === false || p === OFF) return OFF; if (t < PP[8] + .1 + i * .075) return OFF; if (p.go) return p;
    if (n === 'spider') { const u = up(t, T.dont, T.dont + .9); p.x = lerp(x, -13, u); p.z = lerp(z, 25, u); if (u > 0 && u < 1) { p.ry = .9; return walkA(p, t, k, .7); } if (u >= 1 && t < PP[10]) { p.ry = .15; return t > T.ours ? raiseP(p, t, k) : p; } } else p.ry = faceTo(p.x, p.z, BX, -4) * .75;
    if (t > PP[10] - .1) { const j = T.jump - .15 + i * .06, u = clamp(seg(t, j, j + .7), 0, 1); if (u > 0) { const x0 = p.x, z0 = p.z; p.x = lerp(x0, -14, u); p.z = lerp(z0, 14, u); p.y = Math.sin(u * PI) * 9 - 9 * u * u; p.armL = p.armR = [-2.8, .6]; return u >= 1 ? OFF : p; } return cr(); } if (t > PP[9] && t < T.dont) return n === 'ricky' ? aim1(p) : scare(); return t > T.ours && n !== 'spider' ? cr() : n === 'ricky' ? aim1(p) : fig && k % 2 ? huh(p) : p;
  }
  const inUnder = (hz, spots, t0, st = .055) => { const [x, z] = spots, a = t0 + i * st, u = clamp(seg(t, a, a + .55), 0, 1), w = clamp(seg(t, a + .55, a + 1), 0, 1); if (t < a) return false; p.x = lerp(Math.cos(i * 2.4) * 2.4, x, w); p.z = lerp(2 + Math.sin(i * 2.4) * 2, z, w); p.y = u < 1 ? hz * (1 - u * u) : Math.sin(w * PI) * 3; if (w < 1) { p.armL = p.armR = [-2.8, .6]; p.go = 1; } return true; };
  if (W_ === 'under') {
    if (z_) { const j = +n[1]; if (j > 2) return OFF; const q = lab.pots[j], a = T.made + .15 + j * .5, u = clamp(seg(t, a, a + .5), 0, 1); if (u <= 0) return OFF; at2([q.x, q.z + 1], lerp(-1, q.s * 1.6, u) + Math.sin(u * PI) * 3); p.armL = p.armR = [-1.7 + Math.sin(t * 5 + k) * .3, .2]; p.roll = Math.sin(t * 4 + k) * .12; return t > T.under ? wave(p, t, k) : p; }
    if (!tm) return OFF; const G = G_[n], s = [G[0] * 1.12, 12 + G[1] * .9]; if (Math.abs(s[0]) < 9 && s[1] < 13) s[0] += n === 'ricky' ? -3 : 0; if (!inUnder(30, s, T.down - .3)) return OFF; if (p.go) return p; const q = up(t, T.look, T.look + .4) * (1 - up(t, T.under - .5, T.under)); p.ry = PI * (p.x < 0 ? .72 : -.72) * q; if (t > T.under) { p.nod = -.45; return n === 'ricky' || k % 2 ? raiseP(p, t, k) : fig ? huh(p) : cr(); } return t > T.made && fig ? (k % 2 ? huh(p) : aim1(p)) : p;
  }
  if (W_ === 'sand') {
    if (!tm) return OFF; const G = G_[n]; let x = G[0] * .95 - 2, z = 13 + G[1] * 1.0; const D2 = { ricky: [46.5, -5.5], dad: [32, -4], wicky: [26, -1], spider: [54.5, -11], goku: [52.5, -4.5], goten: [57, -3], piccolo: [60, -8.5], gon: [20, 4], moo: [32, 8], toast: [50, 8], snaky: [57, 5], chill: [25, 10] }[n];
    if (t < PP[14]) { arrive(p, n, t, PP[12], DOOR.sand, x, z); if (t < PP[12] + .1 + i * .075) return OFF; if (p.go) return p; if (t > PP[13]) { p.ry = faceTo(p.x, p.z, n === 'ricky' || k % 2 ? HYX : IFX, FZ) * .8; return n === 'ricky' ? aim1(p) : k % 3 ? cr() : p; } return t > T.nos ? (fig && k % 2 ? huh(p) : p) : cr(); }
    at2(D2); p.ry = faceTo(p.x, p.z, ...CORE); if (t < T.core - .1) return fig ? digP(p, t, k) : (p.y += Math.abs(Math.sin(t * 8 + k)) * .8, p); if (t < PP[15]) { p.y += 1.6 * pulse(t, T.core, .5); return fig ? huh(p) : cr(); }
    if (n === 'ricky') { const u = up(t, T.touch - .9, T.touch - .2), v = up(t, T.crazy, T.crazy + .4); p.x = lerp(D2[0], 45.6, u); p.z = lerp(D2[1], -11.6, u); p.ry = faceTo(p.x, p.z, ...CORE) * (1 - v); if (u > 0 && u < 1) return walkA(p, t, k, .4, 9); if (t < T.touch - .9) return scare(); if (v > 0) return huh(p); const s = t > T.touch ? Math.sin((t - T.touch) * 11) * .12 * (t < T.noth + 1 ? 1 : 0) : 0; p.armR = [-1.5 + s, -.1]; p.armL = [-.3, .8]; p.lean = .1; return p; } const c = CORE, dx = p.x - c[0], dz = p.z - c[1], b = 1 + .38 * up(t, PP[15], PP[15] + .6); p.x = c[0] + dx * b; p.z = c[1] + dz * b; if (t < T.noth + .3) return scare(); return t > T.crazy ? (p.ry *= .4, fig ? huh(p) : p) : p;
  }
  if (W_ === 'game') {
    const DG = { ricky: [-15, -3], dad: [-29, -3], wicky: [-22, 0], spider: [-31, -10], goku: [-13, -10], goten: [-9, -1], piccolo: [-26, -17], gon: [-17, -17], moo: [-7, -9], toast: [-36, -2], snaky: [-38, -9], chill: [-4, -4] }[n], SH = { ricky: [-6, 0], dad: [-13, -1], wicky: [1, -1.5], spider: [-20, 0], goku: [-27, -1], goten: [-33, 1], piccolo: [-40, -2], gon: [8, -3], moo: [31, 9], toast: [-10, 4], snaky: [-17, 4.4], chill: [38, 8.6] }[n];
    if (!tm) { const Q = { steve: [18, -18], opm: [27, -19], own1: [-2, -24], batman: [10, -22] }[n]; if (!Q) return OFF; at2(Q); p.ry = -Q[0] * .01; return discoP(p, t, k); }
    if (t < PP[17]) { const G = G_[n]; arrive(p, n, t, PP[16], DOOR.game, G[0] * .95 - 8, -11 + G[1] * 1.0); if (t < PP[16] + .1 + i * .075) return OFF; if (p.go) return p; p.ry = 0; return t < T.two ? dance2(p, n, t, k) : raise2(p, n, t, k); }
    if (t < PP[18]) { at2(DG); p.ry = faceTo(p.x, p.z, -22, -8); return fig ? digP(p, t, k) : cr(); }
    const a = PP[18] + .1 + i * .06, u = clamp(seg(t, a, a + .9), 0, 1); if (t < a) return OFF; p.x = lerp(-22, SH[0], u); p.z = lerp(-8, SH[1], u); p.y = Math.sin(u * PI) * 11 + (n === 'moo' || n === 'chill' ? .9 * u : 0); if (u < 1) { p.armL = p.armR = [-2.7, .6]; return p; } if (n === 'moo') { if (t > T.but) { p.nod = .3; p.look = -.4; return shiver(); } if (t > T.got) return cr(); p.ry = .3; return p; }
    if (t < T.fish) { p.nod = .35; return t > T.notice && fig ? aim1(p) : p; } if (t < PP[19]) { p.nod = .3; return k % 2 ? cr() : fig ? huh(p) : p; } p.ry = faceTo(p.x, p.z, 31, 9) * .8; if (t > T.but) { p.ry = p.ry * .4; p.nod = .35; return fig ? huh(p) : p; } return t > T.got ? (fig ? clap(p, t, k) : cr()) : p;
  }
  if (W_ === 'back') {
    if (n[0] === 'm' && n.length === 2) { const M = [[-19, -15], [17, -17], [29, -6]][+n[1]]; at2(M); p.x += Math.sin(t * 46 + k) * .16; p.ry = -M[0] * .02; p.armL = p.armR = [-1.15 + Math.sin(t * 40 + k) * .06, -.72]; p.look = Math.sin(t * 38 + k) * .06; p.legs = [Math.sin(t * 40) * .05, 0]; return p; }
    if (!tm) return OFF; const G = G_[n], s = [G[0] * 1.02, 10 + G[1]]; if (!inUnder(24, s, T.drop - .35)) return OFF; if (p.go) return p; if (t < T.mon - .1) { p.ry = Math.sin(t * 2 + k) * .9; return fig && k % 2 ? huh(p) : p; } const j = i % 3, M = [[-19, -15], [17, -17], [29, -6]][j]; if (t < T.cold) { p.ry = faceTo(p.x, p.z, ...M) * .7; return scare(); } p.ry = 0; if (fig) { p.armL = p.armR = [-1.15, -.7]; } return shiver();
  }
  if (W_ === 'mayor') {
    if (n === 'mayor2') { at2([26, -6]); p.y += .3; return t > T.still ? clap(p, t, k) : t < PP[21] ? wave(p, t, k) : t > T.off && t < PP[22] ? huh(p) : p; }
    if (n === 'mayorO') { const u = up(t, T.tall - .55, T.tall); at2([MO[0] + lerp(0, 0, u), MO[1] + 0], 5.4); p.look = 0; if (t < T.off - .1) { p.armL = p.armR = [-.2, .35]; p.roll = Math.sin(t * 3) * .02; p.nod = Math.sin(t * 2.2) * .05; return p; } if (t < PP[22]) { p.y += .7 * pulse(t, T.off, .4) + 1 * pulse(t, T.fake, .4); if (t > T.fake) p.look = Math.sin(t * 9) * .2; return huh(p); } p.x = MO[0] + 6 * u; p.z = MO[1] + 4 * u; p.y = lerp(5.4, .3, u) + Math.sin(u * PI) * 3; if (t > T.still) return raiseP(p, t, k); return t > T.tall ? (p.look = -.3, p) : p; }
    if (!tm) return OFF; const Z = { ricky: [-9, 7], dad: [9, 7], wicky: [-16, 9], spider: [16, 8.6], goku: [23, 9.5], goten: [-22, 12], piccolo: [-29, 9], gon: [30, 11], moo: [-13, 16], toast: [13, 16], snaky: [21, 17], chill: [-21, 18] }[n]; arrive(p, n, t, PP[20], DOOR.mayor, ...Z); if (t < PP[20] + .1 + i * .075) return OFF; if (p.go) return p; p.ry = faceTo(p.x, p.z, ...MO) * .72; const y0 = p.y; p.y += .3; void y0;
    if (n === 'ricky' || n === 'dad') { const s = n === 'ricky' ? 1 : -1; if (inn(t, PP[21], T.off + .35)) { const u = up(t, PP[21], PP[21] + .6), b = up(t, T.off - .05, T.off + .2); p.x += s * 3.6 * u * (1 - b); p.lean = .15 * u - .35 * b; p.armL = p.armR = [lerp(-1.3, -2.5, b), .1]; if (u < 1) walkA(p, t, k, .4); return p; } if (n === 'ricky' && t > T.fake + .5 && t < PP[23]) { if (t > PP[22]) { p.ry = .55; } p.armR = [-2.0, .1]; return p; } }
    return t > T.still ? cr() : t > T.fake ? (k % 2 ? cr() : fig ? huh(p) : p) : t > T.old && fig && k % 2 ? huh(p) : p;
  }
  if (W_ === 'smash') {
    const F0 = { steve: ['A', -38, -14], own1: ['B', 38, 14], opm: ['C', -38, 14], mayor2: ['M', 40, -14] }[n]; if (F0) { const s = Math.min(t, T.freeze), u = clamp(seg(s, T.smash + .12, T.smash + 2.3), 0, 1), e = EXP[F0[0]], q = gone(s); at2([F0[1] + e[0] * q, F0[2] + e[2] * q], e[1] * q + Math.sin(u * PI) * 16); p.roll = u * 2.4 * (k % 2 ? 1 : -1); p.look = 0; if (u > 0) { p.armL = p.armR = [-2.7, .9]; p.legs = [.6, -.6]; } return p; }
    if (!tm) return OFF; const G = G_[n], x = G[0] * .78, z = 13 + G[1] * 1.1; arrive(p, n, t, PP[23], DOOR.smash, x, z); if (t < PP[23] + .1 + i * .075) return OFF; if (p.go) return p; if (t < T.freeze) { p.ry = PI * (x < 0 ? .8 : -.8); return scare(); } if (t < PP[24]) return n === 'ricky' ? (p.y += 1.6 * pulse(t, T.freeze, .5), p.armR = [-1.6, .9], p.armL = [-1.6, .9], p) : cr(); const w = Math.sin(t * 1.1 + k * 2); if (t < T.notreal) { p.x += w * 2; p.ry = PI + w * .5; p.nod = -.3; if (n === 'ricky') p.armR = [-1.9, -.5]; return p; } p.ry = Math.sin(k * 3) * .5; return fig ? huh(p) : p;
  }
  if (W_ === 'real') {
    const Q = { mayor: [54, -18, realS.top], opm: [-4.6, -8, 1.7], batman: [4.6, -8, 1.7], own1: [-58, -20, 2.4], steve: [-68, -18, 2.4], mayorO: [-48, -18, 2.4] }[n]; if (Q) { at2(Q, Q[2]); if (n === 'mayor') { p.scale = 1.25; return wave(p, t, k); } if (n === 'opm' || n === 'batman') { const s = n === 'opm' ? 1 : -1, w = Math.sin(t * 9) * s; p.ry = s * PI / 2; p.x += w * .5; p.y += Math.abs(Math.sin(t * 6)) * .4; p.armR = [-1.5 - .3 * w, .1 - .3 * w]; p.armL = [-1.5 + .3 * w, .1]; return p; } return cr(); }
    if (n === 'z2' || n === 'z3') { at2(n === 'z2' ? [-9, -28] : [9, -28], 4); return clap(p, t, k); } if (!tm) return OFF; const G = G_[n], x = G[0] * 1.05 - 2, z = 17 + G[1]; arrive(p, n, t, PP[25], DOOR.real, x, z); if (t < PP[25] + .1 + i * .075) return OFF; if (p.go) return p; return n === 'ricky' ? raiseP(p, t, k) : cr();
  }
  // the bedroom at night
  if (BED[n] || PETBED[n]) {
    const pet = PETBED[n], sl = t < T.ruin + .25 || t > PP[34]; if (sl) { if (pet) { at2(pet, .1); p.scale = 1; p.nod = .35; p.look = 0; p.rise = 0; p.coil = ty === 'snake' ? 1 : 0; p.bob = Math.sin(t * 1.6 + k) * .1; p.blink = 1; p.wag = 0; return p; } if (n === 'ricky' && t > PP[35] - .1) { bedP(p, n, t); p.lean = -.12; p.sit = 1; p.y = 2.4; p.z = BED.ricky[1] - 1; p.blink = 0; p.ry = 0; return wave(p, t, k); } return bedP(p, n, t); }
    if (t < PP[28]) { if (pet) { at2(pet, .1); p.ry = faceTo(pet[0], pet[1], HX, HZ) * .8; return shiver(); } const [x, z] = BED[n]; p.x = x; p.z = z - 1.4; p.y = 2.5; p.sit = 1; p.ry = .75; p.y += 2 * pulse(t, T.ruin + .25, .4); p.armL = p.armR = [-2.3, -.2]; p.x += Math.sin(t * 38 + k) * .07; return p; }
    const F = FIGHT[n]; if (!F) return OFF; at2(F); p.ry = faceTo(p.x, p.z, HX, HZ);
    if (t < PP[29]) return n === 'ricky' || n === 'dad' ? aimP(p, .5) : scare();
    if (t < PP[31]) { if (n === 'ricky') { if (t < T.w[0] - .25) return raiseP(p, t, k); if (t < T.w[1] - .1 || inn(t, T.w[2], T.w[3])) return aimP(p); if (t < PP[30]) { const x = t < hitS + .3 ? hitS : t < hitH[2] + .3 ? hitH[1] : hitW; p.y += 3 * pulse(t, x - .7, .8); return swingAt2(p, t, x); } return clap(p, t, k); } if (n === 'dad' && t > PP[30]) { if (t < T.every - .3) return raiseP(p, t, k); if (inn(t, SHB - .7, SHB + .7)) { p.armL = p.armR = [-1.55, .3]; return p; } if (inn(t, DH - .9, DH + .4)) return swingAt2(p, t, DH); return aimP(p); } return HITS.some(([x]) => inn(t, x, x + .8)) || k % 2 ? cr() : fig ? raiseP(p, t, k) : p; }
    if (t < PP[32]) { if (n === 'ricky') { at2([5, 16]); p.ry = 0; return t > T.all ? raiseP(p, t, k) : t > T.adv ? crossed(p) : p; } if (n === 'dad') { at2([-6, 16]); p.ry = t > T.all ? .7 : .1; return t > T.all ? clap(p, t, k) : t > T.three ? (p.armR = [-1.9, .5], p) : p; } p.z -= 6; p.x -= 10; p.ry *= .4; return t > T.all ? cr() : p; }
    if (t < PP[33]) { if (n === 'ricky') { const a = up(t, T.pull - .1, T.pull + .5), J = T.swing - 1.15, u = clamp(seg(t, J, T.swing), 0, 1), v = clamp(seg(t, T.swing + .05, T.swing + .9), 0, 1); if (u <= 0) { p.ry = lerp(.5, p.ry, up(t, T.s1, T.s1 + .3)); p.armR = [lerp(-.2, -2.85, a), .15]; p.armL = [-.5, .8]; return p; } const X = [36, -8]; p.x = lerp(lerp(F[0], X[0], u), 28, v); p.z = lerp(lerp(F[1], X[1], u), 2, v); p.y = v > 0 ? lerp(24, 0, v * v) : lerp(0, 24, eo(u)); p.lean = v > 0 ? 0 : u * PI * 2; const b = up(t, T.swing - .18, T.swing); p.armR = p.armL = [lerp(-3.0, -1.0, b), 0]; return p; } return t > T.swing ? cr() : k % 2 ? cr() : p; }
    const C = CHAMP[n]; if (C) at2(C); else { p.x = p.x * .9 - (p.x > -14 ? 10 : 0); p.z -= 4; } p.ry = -p.x * .012; if (n === 'ricky') { p.y += 3.2; return t > T.champ ? cheerA(p, t, k) : champ(p); } return cr();
  }
  return OFF;
}
const raise2 = (p, n, t, k) => ACT[n].type === 'fig' ? raiseP(p, t, k) : glad(p, n, t, k);
const gone = s => eo(clamp(seg(s, T.smash + .12, T.smash + 2.2), 0, 1));
const W3 = p => { if (p.vis === false) return HIDE; const v = N(p.x, p.z, p.y || 0); return { ...p, x: v.x, y: v.y, z: v.z }; };
const handOf = (n, i = 1, dy = -.6) => { const f = ACT[n].f; f.root.updateMatrixWorld(true); return f.arms ? (f.arms[i].hand).localToWorld(V(0, dy, 0)) : f.root.position.clone().add(V(0, 5, 0)); };
const HB = (x, y, z) => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.body.localToWorld(V(x, y, z)); }, HA = (i, y = -9.5) => { const h = ACT.hulk.f; h.root.updateMatrixWorld(true); return h.arms[i].localToWorld(V(0, y, 0)); };
const poseHulk = (r, t0) => { const h = ACT.hulk.f; h.pose({ ...W3(r), t: t0 }); if (r.vis === false) return; h.head.rotation.x = r.nodH || 0; h.head.rotation.y = r.look || 0; h.arms[0].rotation.z = -(r.spread || 0); h.arms[1].rotation.z = r.spread || 0; };
const crv = pts => new THREE.CatmullRomCurve3(pts, false, 'centripetal');
const fit = pts => { const c = crv(pts), o = []; for (let i = 0; i < SEG; i++) o.push(c.getPointAt(1 - i / (SEG - 1))); return o; };
const trail = (pts, hd, s) => { const c = crv(pts), L = c.getLength(), d0 = c.getTangentAt(0), o = []; for (let i = 0; i < SEG; i++) { const a = hd * L - i * SPC * s; o.push(a < 0 ? pts[0].clone().addScaledVector(d0, a) : c.getPointAt(Math.min(1, a / L))); } return o; };
const mixR = (A, B, w, lag = .5) => A.map((a, i) => a.clone().lerp(B[i], ss(clamp(w * (1 + lag) - lag * i / (SEG - 1), 0, 1))));
// a coil with a raised head. o.at: [x, y, z] the head strikes there, o.k how far
function coil(x, z, s, t, ry = 0, o = {}) { const pts = [], dx = Math.sin(ry), dz = Math.cos(ry), back = Math.atan2(-dz, -dx), n = 13, R = 6 * s; for (let i = 0; i <= n; i++) { const u = i / n, a = back - 1.45 * PI * 2 * (1 - u), r = R * (1 - .12 * u); pts.push(N(x + Math.cos(a) * r, z + Math.sin(a) * r, 1.6 * s + u ** 3 * 3.4 * s)); } const sw = Math.sin(t * (o.fr || 1.6)) * (o.sw ?? .8) * s, H = (o.h || 1) * s, nk = [N(x - dx * 1.5 * s + dz * sw * .5, z - dz * 1.5 * s, 8.4 * H), N(x + dx * 1 * s + dz * sw, z + dz * 1 * s, 12.6 * H + Math.sin(t * 2.1) * .4 * s), N(x + dx * 6.4 * s + dz * sw * 1.3, z + dz * 6.4 * s, 13 * H + Math.sin(t * 2.1 + .5) * .5 * s)]; if (o.k) { const e = Nc(...o.at), a = nk[0]; nk[2].lerp(e, o.k); nk[1].lerp(a.clone().lerp(e, .5).add(V(0, 3 * s, 0)), o.k); } pts.push(...nk); return fit(pts); }
const mouth = m => { m.head.updateWorldMatrix(true, false); return m.head.localToWorld(V(0, -.2, 6)); };
const doorK = t => { for (const [k, i] of [['bed', 8], ['sand', 12], ['game', 16], ['mayor', 20], ['smash', 23], ['real', 25]]) if (pl(t) === k && inn(t, PP[i] - .1, PP[i] + 2.4)) return [k, up(t, PP[i] - .1, PP[i] + .15) * (1 - up(t, PP[i] + 1.9, PP[i] + 2.3))]; return null; };
const FISHX = t => t < PP[19] ? lerp(-86, 16, up(t, T.fish - .9, T.fish + 1.9)) : lerp(-50, 30, up(t, T.but - .5, T.but + 2.2));

// ============ state ============
const LOOK = { hall: ['#ffd8b8', 2.0, 2.7, .5, .8], warp: ['#c0d0ff', 1.6, 2.6, .6, .7], bed: ['#fff0d8', 1.9, 2.2, .5, .5], under: ['#d8ffb0', .9, 1.7, .32, .5], sand: ['#fff0d8', 2.7, 2.9, .55, .3], game: ['#fff4e0', 2.5, 3.0, .6, .5], back: ['#fff6d0', 1.3, 2.7, .55, .5], mayor: ['#fff4e0', 2.6, 3.0, .6, .5], smash: ['#ffc0a0', 1.9, 2.6, .5, .5], frozen: ['#b8d8ff', 1.7, 2.8, .55, .5], real: ['#fff4e0', 2.7, 3.0, .6, .5], night: ['#b0c4ff', 1.1, 1.9, .36, .5], dark: ['#8090ff', .25, .3, .06, .05], fight: ['#ffd0b0', 1.15, 1.6, .36, .5] };
function state(t0) {
  const t = q(t0), sh_ = shotAt(t0), P_ = pl(t0), fr = P_ === 'smash' && t0 > T.freeze, R0 = ACT.ricky.f.root.position, nt = P_ === 'night', dk = nt && inn(t0, PP[27], T.iron - .02), fi = nt && inn(t0, T.iron - .02, PP[34]), [kc, ki, so, env, hl] = LOOK[fr ? 'frozen' : dk ? 'dark' : fi ? 'fight' : P_];
  setDusk(set, scene, .5); set.sky.key.color.set(kc); set.sky.key.intensity = ki; set.sky.softKey.intensity = so; scene.environmentIntensity = env; HL.forEach(l => l.intensity = l.userData.i * hl);
  new Set(Object.values(SKY)).forEach(m => m.visible = SKY[P_] === m); for (const k in WORLD) WORLD[k].visible = k === P_; DESK.forEach(o => o.visible = false);
  // the hall
  if (P_ === 'hall') TM.set(t0, t0 < 8.1 ? 1 : clamp(seg(t0, T.build + .1, T.done), 0, 1), t0 < 8.1 ? up(t0, .2, 1.6) : up(t0, PP[7] + .1, PP[7] + .9), t0 > T.cd[0] ? 4 : 1); if (P_ === 'warp') warpG.set(t0); if (P_ === 'under') lab.set(t0, inn(t0, T.made, T.made + 2) ? 1.6 : .6); if (nt) nightR.set(t0);
  hole1.visible = t0 > PP[10] - .6;
  // clay and sand
  if (P_ === 'sand') { const f = inn(t0, T.hydra, T.gray + 1.6) ? 1 : 0; hydra.set(t0, { roar: up(t0, T.hydra - .2, T.hydra + .1) * (1 - up(t0, T.gray + 1.5, T.gray + 1.9)) }); infect.set(t0, { hurt: f && t0 > T.gray ? 1 : 0 }); const u = up(t0, T.core - .3, T.core + .5); gcore.visible = t0 > T.core - .35; gcore.position.y = lerp(-3, 4.6, u) + Math.sin(t0 * 2) * .3 * (t0 > T.noth ? .2 : 1); gcore.set(t0, t0 < T.touch ? u : 1 - up(t0, T.touch + .1, T.touch + .4)); pit.visible = t0 > PP[14]; pit.scale.setScalar(lerp(.3, 1, up(t0, PP[14], T.near))); }
  // the lake
  if (P_ === 'game') { lake.set(t0, 1); lake.hole.visible = t0 > PP[17]; lake.hole.scale.setScalar(lerp(.3, 1, up(t0, PP[17], T.d3[2]))); const vis = inn(t0, T.fish - 1, PP[20]) && !inn(t0, PP[19], T.but - .6); bigFish.root.visible = vis; if (vis) { bigFish.root.position.set(FISHX(t0), t0 < PP[19] ? -17 : -15 + 3 * up(t0, T.but + .8, T.but + 2.2), 27); bigFish.root.rotation.z = t0 < PP[19] ? Math.sin(t0 * 1.3) * .05 : .22 * up(t0, T.but + .8, T.but + 2); bigFish.set(t0, t0 < PP[19] ? .3 + .3 * Math.sin(t0 * 3) : up(t0, T.but + 1.2, T.but + 2)); } }
  { const v = P_ === 'game' && t0 > PP[18] + 1.4; rod.visible = line.visible = v; if (v) { const M = ACT.moo.f.root.position.clone().sub(N(0, 0)); rod.position.copy(M).add(V(2, 2.6, 1)); rod.rotation.set(.5 - .3 * up(t0, T.got - .3, T.got), 0, -.55); rod.updateMatrixWorld(true); const tip = rod.userData.tip.getWorldPosition(V()), u = clamp(seg(t0, T.got - .35, T.got + .25), 0, 1), w = N(38, 15, -1), f = w.clone().lerp(tip.clone().add(V(0, -5, 0)), eo(u)); line.update(tip, f); const ff = mooFish.root || mooFish; ff.visible = u > 0; ff.position.copy(f).sub(N(0, 0)).add(V(0, -2.6, 0)); ff.rotation.set(0, -.3 + Math.sin(t0 * 5) * .2, PI / 2 + Math.sin(t0 * 13) * .12); ff.scale.setScalar(1.9); } else { (mooFish.root || mooFish).visible = false; } } if (P_ === 'back') backR.set(t0);
  { const d = doorK(t0); door.visible = !!d; if (d) { door.position.copy(N(...DOOR[d[0]], 7)); door.rotation.y = DOOR[d[0]][0] < -30 ? .7 : 0; door.set(t0, d[1]); } }
  // the smashed server stands still when time stops
  if (P_ === 'smash') { const s = Math.min(t0, T.freeze), g = gone(s); for (const k in IS) IS[k].position.set(EXP[k][0] * g, EXP[k][1] * g, EXP[k][2] * g); copyTag.visible = t0 > T.notreal; const e = eo(clamp(seg(t0, T.notreal, T.notreal + .25), 0, 1)); copyTag.scale.setScalar(Math.max(.01, lerp(2, 1, e))); }
  // the cast
  poseHulk(actorPose('hulk', t), t0); Object.entries(ACT).forEach(([n, a]) => { if (a.type === 'hulk') return; const r = actorPose(n, t); a.f.pose({ ...W3(r), t: t0, blink: r.blink || (blink(t, a.k) && a.type === 'fig') }); });
  SPD.forEach(s => s.visible = P_ === 'sand' && inn(t0, PP[14], T.core) || P_ === 'game' && inn(t0, PP[17], PP[18])); first.visible = nt && inn(t0, T.pull, PP[34]); crownC.visible = nt && inn(t0, T.champ - .02, PP[34]); tech.set(nt && inn(t0, PP[30], T.swing + 1) ? up(t0, PP[30] + .1, PP[30] + 1) : 0, t0);
  // the old mayor's outfit
  { const on = P_ === 'mayor', c = outfit.coat, h = outfit.hat, s = hStache; c.visible = h.visible = s.visible = false; if (on) { const e = t0 - T.off, O = N(...MO, .3), H_ = ACT.mayorO.f, hp = H_.head; H_.root.updateMatrixWorld(true); c.visible = e < 1.6; h.visible = e < 1.6; const w = Math.max(0, e); c.position.copy(O).add(V(18 * w, 20 * w - 12 * w * w, -10 * w)); c.rotation.set(-w * 1.4, w * 3, -w * 2.4); if (w > 0) { h.position.copy(O).add(V(-15 * w, 12.6 + 22 * w - 14 * w * w, -8 * w)); h.rotation.set(w * 2, w * 4, w * 3); } else { h.position.copy(hp.localToWorld(V(0, 1.95, 0))); h.rotation.set(0, 0, 0); } h.scale.setScalar(1.16); s.visible = true; const f = t0 - T.fake; if (f < 0) { s.position.copy(hp.localToWorld(V(0, .62, 1.2))); s.rotation.set(0, 0, 0); s.scale.setScalar(1.3); } else { const u = clamp(f / .6, 0, 1), A0 = hp.localToWorld(V(0, .62, 1.2)), B0 = handOf('ricky', 1, -.9).add(V(0, .6, .6)); s.position.copy(A0).lerp(B0, eo(u)); s.position.y += Math.sin(u * PI) * 6; s.rotation.set(0, 0, u < 1 ? u * 12.56 : Math.sin(t0 * 5) * .2); s.scale.setScalar(1.3 + .4 * u); } } }
  // the beds
  { const v = nt && !inn(t0, PP[28], PP[34]); beds.forEach((b, i) => { b.visible = v; const o = t0 > T.ruin + .25 && t0 < PP[34] || i === 3 && t0 > PP[35] - .1; b.bl.position.z = o ? 4.4 : 1.9; b.bl.position.y = (o ? 3.1 : 4.15) + (o ? 0 : .06 * Math.sin(t0 * 1.8 + i)); b.bl.scale.z = o ? .45 : 1; }); ironBed.visible = nt && t0 > PP[34]; }
  // the giant armor
  const hv = ACT.hulk.f.root.visible, h = ACT.hulk.f, brk = nt && t0 > T.swing; suit.F.forEach(m => m.visible = false); suit.core.visible = hv && !nt; h.head.visible = hv; { const e = t0 - T.swing; if (brk && hv) { h.head.position.set(-3 + 7 * e, 13 + 18 * e - 10 * e * e, -3 * e); h.head.rotation.set(e * 5, e * 3, e * 6); } else h.head.position.set(0, 13, .3); }
  const st = !nt ? 0 : t0 < hitB ? 0 : t0 < hitH[0] ? 1 : t0 < hitW ? 3 : t0 < DB ? 5 : 7; crk.set(t0, { gone: !hv || !nt || dk || brk, hole: 0, sockets: 0, cracks: st, sparks: t0 > hitW }); core.visible = hv && nt && !brk && !dk; if (core.visible) { core.position.copy(HB(0, 10.6, 3.3)); core.scale.setScalar(HS * (1 + .1 * Math.sin(t0 * 9))); core.set(t0, st > 3 ? 1.1 : .3); }
  // beams: [from, to, start, end, width]
  { BM.forEach(b => b.visible = false); const C = nt && hv ? HB(0, 10.6, 3.6) : null, sh = (i, n, a, b, w = 1) => { if (!C || !inn(t0, a, b)) return; BM[i].update(handOf(n), C, w * up(t0, a, a + .08) * (1 - up(t0, b - .15, b)), t0); }; sh(0, 'ricky', hitB - .15, T.w[1] - .1, 1.6); sh(1, 'dad', DB - .3, DB + 1.2, 2); if (hv && inn(t0, SHB - .15, SHB + .45)) BM[5].update(HA(1, -9), ACT.dad.f.root.position.clone().add(V(4.5, 6, -2)), 1.5, t0); }
  // Ricky's things from the past battles
  { const u = seg(t0, hitS - .45, hitS + .12); slash.fade(nt && u > 0 && u < 1 ? 1 - Math.max(0, u - .8) * 5 : 0); if (slash.visible) { slash.position.copy(R0).add(V(4, 8, 0)).lerp(HB(0, 10.6, 5), u); slash.rotation.set(0, -.15, .15 * Math.sin(t0 * 9)); slash.scale.setScalar(.6 + u * .9); } const w = seg(t0, T.swing - .1, T.swing + .6); slash2.fade(nt && w > 0 && w < 1 ? 1 - w : 0); if (slash2.visible) { slash2.position.copy(N(HX - 10, HZ + 12, 28)); slash2.rotation.set(0, -.3, -.7); slash2.scale.setScalar(2 + w * 1.6); } }
  { const a = hitM - .85, b = T.w[3] + .1, k = nt ? up(t, a, a + .3) * (1 - up(t, b - .2, b)) : 0, v = k > .02; mech.root.visible = v; if (v) { const f = inn(t0, hitM - .25, b) ? 1 : 0, s = 1.15 * k, M = coil(24, -6, s, t, 1.75, { h: 1.1, sw: .3 }); mech.draw(i => M[i], s, t0, { open: f * .9, hack: 0, glitch: 0 }); mech.root.updateMatrixWorld(true); } breath.visible = false; if (v && inn(t0, hitM - .3, b)) breath.draw(mouth(mech), HB(0, 9.5, 4), up(t0, hitM - .3, hitM), t0, 1.7); else if (P_ === 'sand' && inn(t0, T.hydra + .1, T.gray + 1.6)) breath.draw(hydra.mouthAt(1).clone(), N(IFX - 9, FZ + 5, 11), up(t0, T.hydra + .1, T.hydra + .5) * (1 - up(t0, T.gray + 1.3, T.gray + 1.6)), t0, 1.5); }
  hams.forEach((g, i) => { const x = hitH[i], v = nt && hv && inn(t0, x - .6, x + .55); g.visible = v; if (v) { const a = up(t0, x - .25, x), kk = eo(clamp(seg(t0, x - .6, x - .3), 0, 1)) * (1 - up(t0, x + .25, x + .55)); g.position.copy(N(HX - 14 + i * 7 - 6, HZ + 4, lerp(66, 47, a))); g.rotation.z = lerp(.5, 0, a) * (i - 1); g.scale.setScalar(1.05 * kk + .001); } });
  { const x = hitW, v = nt && inn(t0, x - .95, x + .8); splitG.visible = v; if (v) { const a = up(t0, x - .28, x), kk = eo(clamp(seg(t0, x - .95, x - .5), 0, 1)) * (1 - up(t0, x + .45, x + .8)); splitG.position.copy(N(18, -6, 14)); splitG.rotation.set(0, .25, lerp(.75, -.95, a)); splitG.scale.setScalar(4.2 * kk + .001); splitG.m.glow(1 + Math.sin(t0 * 20) * .3); } }
  { const x = DH, v = nt && inn(t0, x - .95, x + .7); giantH.visible = v; if (v) { const a = up(t0, x - .28, x), kk = eo(clamp(seg(t0, x - .95, x - .5), 0, 1)) * (1 - up(t0, x + .4, x + .7)); giantH.position.copy(N(HX - 32, HZ + 12, lerp(28, 33, a))); giantH.rotation.set(0, 0, lerp(PI + .6, PI / 2 + .05, a)); giantH.scale.setScalar(.95 * kk + .001); } }
  comets.forEach((c, i) => { c.visible = false; if (!nt || !hv) return; const a = DC - .9 + i * .13, b = DC + i * .13; if (!inn(t0, a, b + .25)) return; const A = ACT.dad.f.root.position.clone().add(V((i - 1.5) * 1.4, 8, 0)), B = HB((i - 1.5) * 1.8, 9.5 + i % 2 * 2, 3), side = [1, -.5, .5, -1][i], cv = new THREE.CatmullRomCurve3([A, A.clone().lerp(B, .35).add(V(0, 12 + side * 6, side * 14)), A.clone().lerp(B, .7).add(V(0, 8 - side * 5, side * 8)), B]); c.draw(cv, clamp(seg(t0, a, b), 0, 1), .3, 1 - up(t0, b, b + .25), t0); });
  { const k = nt ? up(t0, SHB - .75, SHB - .45) * (1 - up(t0, SHB + .7, SHB + 1)) : 0; shieldD.visible = k > .02; if (k > .02) { const a = faceTo(...FIGHT.dad, HX, HZ); shieldD.position.copy(ACT.dad.f.root.position).add(V(Math.sin(a) * 4, 5.5, Math.cos(a) * 4)); shieldD.rotation.set(0, a, 0); shieldD.set(t0, k, pulse(t0, SHB - .02, .4)); } }
  // dirt from the spades; the rubble of the smash, which hangs in the air when time stops
  { const A = P_ === 'sand' && inn(t0, PP[14] + .1, T.core + .5) ? CORE : P_ === 'game' && inn(t0, PP[17] + .1, PP[18]) ? [-22, -8] : null; for (let i = 0; i < 60; i++) { let s = 0, v = V(0, -500, 0); if (A) { const u = (t0 * 1.3 + hash(i)) % 1, a = hash(i + 40) * 6.28; v = N(A[0] + Math.cos(a) * u * 9, A[1] + Math.sin(a) * u * 7, 1 + Math.sin(u * PI) * (6 + hash(i + 3) * 6)); s = 1 * (1 - u * .5); } dirt.set(i, v, t0 * 6 + i, s); } dirt.done(!!A); }
  { const on = P_ === 'smash' && t0 > T.smash + .1; for (let i = 0; i < 70; i++) { let s = 0, v = V(0, -500, 0); if (on) { const e = (Math.min(t0, T.freeze) - T.smash) * .62, a = hash(i * 3) * 6.28, x = (hash(i) - .5) * 100, z = -30 + hash(i + 9) * 55; v = N(x + Math.cos(a) * 14 * e, z + Math.sin(a) * 10 * e, 2 + (22 + hash(i + 7) * 22) * e - 14 * e * e); s = 1 + hash(i + 3) * 1.4; } rocks.set(i, v, Math.min(t0, T.freeze) * 6 + i, s); } rocks.done(on); }
  { let s = 0, p = N(0, 0); const F = (x, v, k, d = .5) => { if (inn(t0, x, x + d)) { p = v(); s = k * Math.sin(seg(t0, x, x + d) * PI); } }; if (P_ === 'smash') F(T.smash + .12, () => N(0, -34, 4), 14, .6); if (hv && nt) { [[hitB, 4], [DB, 5], [hitW, 5.6]].forEach(([x, k]) => F(x, () => HB(0, 10.6, 4), k)); F(T.swing, () => N(HX - 6, HZ + 4, 28), 10, .6); } sun.visible = s > .05; sun.position.copy(p); sun.scale.setScalar(Math.max(.01, s)); }
  { const k = nt && inn(t0, T.pull, PP[34]) ? up(t0, T.pull, T.pull + .5) * (1 - up(t0, PP[34] - .5, PP[34])) : 0; auraR.set(t0, k * .18); auraR.position.copy(R0).add(V(0, 5, 0)); let on = false; const hall = P_ === 'hall' && inn(t0, PP[7], PP[8]); for (let i = 0; i < MN; i++) { let s = 0, v = V(0, -500, 0); const h1 = hash(i * 3 + 1), h2 = hash(i * 7 + 5); if (hall) { on = true; const u = (t0 * .8 + h1) % 1, a = h2 * 6.28 + t0 * 2; v = N(Math.cos(a) * 24 * (1 - u), -16 + 14 * (1 - u), 14.5 + Math.sin(a) * 20 * (1 - u)); s = u * 1.4; } else if (k > .1) { on = true; const u = (t0 * .9 + h1) % 1, a = h2 * 6.28 + t0 * 2; v = R0.clone().add(V(Math.sin(a) * 6, u * 15, Math.cos(a) * 6)); s = (1 - u) * .8; } setI(motes, i, v, s); } motes.visible = on; motes.instanceMatrix.needsUpdate = true; }
  { stars.visible = nt && inn(t0, T.swing + 1.5, PP[34]); if (stars.visible) { stars.position.copy(ACT.iron.f.root.position).add(V(0, 9, 0)); stars.scale.setScalar(1.3); stars.rotation.y = t0 * 4; } }
  { const CT = [T.wicky, T.still, T.champ]; blasts.forEach((b, i) => b.update(t0, CT[i], [t0 < PP[5], t0 < PP[23] - 1.7, t0 < PP[34]][i] ? 1e4 : 0, Nc([-7, 4, 0][i], 6, [6, 8, 8][i]), V([0, 0, .1][i], 1.05, 0))); }
  { let c = '#fff0d0', v = 60, p = Nc(0, 18, 24); const F = (a, b, cc, vv, pp) => { if (inn(t0, a, b)) { c = cc; v = vv; p = pp; } }; if (P_ === 'hall') { c = '#8af0ff'; v = t0 < 8 || t0 > PP[7] ? 420 : 60; p = Nc(0, 15, -6); F(T.wicky, PP[5], '#ffe08a', 200, Nc(-7, 18, 24)); } if (P_ === 'warp') { c = '#c8e8ff'; v = 500; p = Nc(0, 18, 36); } if (P_ === 'under') { c = '#9dff4a'; v = 330 + 60 * Math.sin(t0 * 9); p = Nc(0, 10, -4); } if (P_ === 'sand') { F(T.hydra, T.gray + 1.5, '#ff9a4a', 380, Nc(0, 16, 0)); F(T.core, T.touch + .3, '#d8ff7a', 190, Nc(40, 9, -4)); } if (P_ === 'back') { c = '#d0f0ff'; v = 200; p = Nc(0, 16, 14); } if (nt) { c = '#ffd8a0'; v = 90; p = Nc(-20, 20, 10); if (dk) { c = '#ff3a2a'; v = 900; p = Nc(HX + 10, 44, HZ - 26); } if (fi) { c = '#ffb07a'; v = 380; p = Nc(34, 30, 24); HITS.forEach(([x]) => F(x, x + .16, '#ffffff', 700, Nc(44, 26, 6))); F(T.pull, T.swing, '#8af0ff', 360, Nc(16, 16, 22)); F(T.swing, T.swing + .4, '#ffffff', 1800, Nc(42, 30, 6)); F(PP[33], PP[34], '#ffd23a', 380, Nc(0, 22, 26)); } } if (P_ === 'smash') F(T.smash, T.smash + .5, '#ffd0a0', 1500, Nc(0, 26, -20)); fxLight.color.set(c); fxLight.position.copy(p); fxLight.intensity = v; }
  puffs.update(t); return sh_;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s), HW = (dx, y, dz) => N(HX - 9 + dx, HZ + 9 + dz, y);
  for (let i = 0; i < 9; i++) pf(T.build + .3 + i * .36, N((i % 3 - 1) * 12, -12, 5 + i * 2.4), 14, RC8[i % 7], 2); pf(T.done, N(0, -12, 14), 40, '#ffffff', 3.4); pf(T.wicky, N(-7, 11, 6), 14, '#8dff9a', 1.8); for (let i = 0; i < 6; i++) pf(T.chaos + .2 + i * .5, N((i % 3 - 1) * 26, 8, 1), 14, '#c8c0e8', 1.8);
  for (const [k, i] of [['bed', 8], ['sand', 12], ['game', 16], ['mayor', 20], ['smash', 23], ['real', 25]]) pf(PP[i] + .15, N(...DOOR[k], 7), 26, '#8af0ff', 2.4);
  for (let i = 0; i < 12; i++) pf(PP[8] + .6 + i * .55, N(BX - 12 + (i * 7) % 26, 0, 3), 9, i % 2 ? '#d8dce0' : '#9ac88a', 1.4); pf(PP[10] + .05, N(-14, 14, 1), 26, '#efe6d2', 2.2); [0, 1, 2].forEach(i => { const q = lab.pots[i]; pf(T.made + .2 + i * .5, N(q.x, q.z, 9), 26, '#9dff4a', 2.2); }); for (let i = 0; i < 6; i++) pf(T.down + .25 + i * .11, N(Math.cos(i) * 3, 2, .5), 10, '#a8805a', 1.6);
  [0, .5, 1, 1.4].forEach((x, i) => pf(T.gray + x - .3, N(IFX - 10, FZ + 5, 8 + i * 2), 20, i % 2 ? '#ff8a3a' : '#ffd23a', 2.6)); pf(T.core, N(...CORE, 4), 34, '#d8ff8a', 2.6); for (let i = 0; i < 6; i++) pf(PP[14] + .5 + i * .6, N(CORE[0], CORE[1], 2), 14, '#e8b878', 2.2); T.d3.forEach(x => pf(x + .1, N(-22, -8, 2), 18, '#a8784a', 2.4)); pf(T.got - .1, N(40, 17, -1), 16, '#c8f2ff', 1.6); for (let i = 0; i < 6; i++) pf(T.drop + .25 + i * .11, N(Math.cos(i) * 3, 2, .5), 10, '#ffffff', 1.6);
  pf(T.off, N(...MO, 7), 34, '#ffffff', 2.8); pf(T.fake, N(MO[0], MO[1] + 1.5, 12), 14, '#ffffff', 1.3); pf(T.tall, N(MO[0] + 6, MO[1] + 4, .8), 12, '#e8e0c8', 1.4); pf(T.smash + .12, N(0, -32, 3), 50, '#ffffff', 4); for (let i = 0; i < 12; i++) pf(T.smash + .15 + i * .02, N([-20, 20][i % 2], -32 + i * 5, 2), 20, i % 3 ? '#c8a878' : '#ffffff', 3);
  for (let j = 0; j < 4; j++) pf(T.ruin + .3 + j * .2, N(HX - 10 + j * 5, HZ + 6, 2), 24, '#8fb3df', 3.4); pf(hitB, HW(0, 24, 0), 40, '#ff8a8a', 3); pf(hitS, HW(0, 25, 0), 40, '#ffd23a', 3); [0, .3, .6].forEach((x, i) => pf(hitM + x, HW(i * 3 - 3, 20 + i * 3, 0), 24, i % 2 ? '#ff8a3a' : '#ffd23a', 2.8)); hitH.forEach((x, i) => pf(x, HW(i * 6 - 6, 44, -4), 34, ['#c86aff', '#7ff0ff', '#ff8a8a'][i], 3)); pf(hitW, HW(0, 24, 0), 60, '#ffffff', 4); pf(hitW + .05, HW(0, 30, 0), 34, '#ff8af0', 3.4); [0, 1, 2, 3].forEach(i => pf(DC + i * .13, HW(i * 3 - 5, 18 + i % 2 * 7, 0), 20, i % 2 ? '#7ff0ff' : '#ffffff', 2.6)); pf(DH, HW(-4, 32, 0), 44, '#ff8a8a', 3.4); pf(SHB, N(9, 9, 7), 30, '#7ff0ff', 2.6); pf(DB, HW(0, 24, 0), 50, '#8affff', 3.8);
  pf(T.pull, N(14, 10, 8), 26, '#8af0ff', 1.8); pf(T.swing, HW(0, 28, 0), 70, '#ffffff', 4.6); pf(T.swing + .06, HW(3, 22, 0), 50, '#ffd23a', 4); pf(T.swing + .16, HW(6, 34, -4), 40, '#ff8a4a', 3.8); pf(T.swing + 1.5, N(40, -22, 1), 24, '#efe6d2', 2.2); [.1, .8, 1.6, 2.5].forEach((x, i) => pf(T.champ + x, N([-34, 30, -12, 18][i], -40, 40 + i % 2 * 6), 30, RC8[i * 2 % 7], 3));
}

// ============ camera ============
function cam(t, [a, b, name]) {
  const u = clamp((t - a) / (b - a), 0, 1); let pos, look, fov = 46, focus = null, aper = 14, span = 60, shake = 0;
  const L2 = (a, b) => a.clone().lerp(b, u), sk = (list, d = .35, a = .3) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const S = (p0, p1, l0, l1, f, fc, ap = 4, sp = 76) => { pos = L2(p0, p1); look = L2(l0, l1); fov = f; focus = fc; aper = ap; span = sp; };
  switch (name) {
    case 'open': { const w = eio(seg(t, .2, 7.8)); pos = Nc(50, 44, 100).lerp(Nc(0, 12, 52), w); look = Nc(0, 12, -10).lerp(Nc(0, 15, -10), w); fov = 54; span = 90; focus = Nc(0, 7, 12); aper = 3; break; }
    case 'everyone': S(Nc(-40, 22, 62), Nc(6, 20, 66), Nc(-16, 6, 6), Nc(8, 6, 6), 56, Nc(0, 6, 12), 2.4, 84); break;
    case 'names': { const i = T.names.filter(x => t > x - .12).length - 1, X = [14, 20.5, 27.5, 34.5], f = i < 1 ? X[0] : lerp(X[i - 1], X[i], up(t, T.names[i] - .12, T.names[i] + .12)); pos = Nc(f + 1, 7, 30); look = Nc(f, 5.2, 10); fov = 44; focus = Nc(f, 5, 14); aper = 6; span = 60; break; }
    case 'more': S(Nc(38, 18, 58), Nc(-20, 26, 74), Nc(14, 6, 8), Nc(-4, 7, 0), 56, Nc(0, 6, 12), 2.2, 88); break;
    case 'zombies': S(Nc(31, 8, 34), Nc(41, 8, 33), Nc(33, 5, 4), Nc(39, 5, 4), 48, Nc(37, 5, 7), 5, 64); break;
    case 'chaos': S(Nc(0, 34, 70), Nc(0, 28, 62), Nc(0, 3, 6), Nc(0, 4, 6), 58, Nc(0, 6, 12), 1.8, 88); shake = .5; break;
    case 'new': S(Nc(12, 14, 56), Nc(0, 11, 48), Nc(10, 6, 12), Nc(0, 6, 12), 52, Nc(4, 5, 18), 3, 74); break;
    case 'wicky': S(Nc(-2, 8, 35), Nc(-3.5, 7, 31), Nc(-3.5, 5.6, 14), Nc(-3.5, 5.4, 14), 46, Nc(-4, 5, 16), 6, 50); break;
    case 'why': S(Nc(16, 15, 52), Nc(8, 15, 54), Nc(4, 6, 8), Nc(2, 6, 8), 54, Nc(0, 6, 14), 3, 76); break;
    case 'build': S(Nc(-34, 20, 58), Nc(18, 18, 62), Nc(0, 13, -12), Nc(0, 15, -12), 56, Nc(0, 10, -10), 2, 80); shake = sk([T.done], .3, 1); break;
    case 'plan': S(Nc(-12, 10, 42), Nc(-8, 11, 44), Nc(-6, 12, 0), Nc(-6, 13, 0), 54, Nc(0, 6, 17), 4, 70); break;
    case 'count': S(Nc(0, 13, 52), Nc(0, 13, 40), Nc(0, 13, -16), Nc(0, 14, -18), 52, Nc(0, 10, -4), 2.6, 76); shake = sk([...T.cd, T.go], .25, .8); break;
    case 'warp': S(Nc(0, 15, 46), Nc(0, 14, 42), Nc(0, 12.6, 0), Nc(0, 12.6, 0), 58, Nc(0, 12, 8), 1.6, 60); pos.x += Math.sin(t * 5) * 1.2; shake = .4; break;
    case 'bedWide': S(Nc(-26, 34, 82), Nc(-10, 26, 70), Nc(-8, 6, -6), Nc(-4, 7, -8), 54, Nc(-6, 5, 4), 1.8, 92); break;
    case 'there': S(Nc(17, 13, 30), Nc(25, 16, 20), Nc(22, 13, -8), Nc(33, 18, -8), 48, Nc(34, 17, -7), 4, 60); break;
    case 'ours': S(Nc(-20, 7, 42), Nc(-17, 7.4, 40), Nc(-4, 8.4, 0), Nc(-3, 9, 0), 50, Nc(-13, 5, 25), 2.6, 74); break;
    case 'jump': S(Nc(-26, 20, 50), Nc(-20, 15, 42), Nc(-20, 4, 12), Nc(-15, 2, 13), 52, Nc(-14, 4, 14), 3, 64); break;
    case 'drop': S(Nc(0, 17, 47), Nc(0, 15, 46), Nc(0, 14, 0), Nc(0, 10, -4), 60, Nc(0, 8, 8), 2.4, 60); break;
    case 'made': S(Nc(9, 11, 33), Nc(-5, 12, 28), Nc(2, 9, -12), Nc(-1, 10, -14), 54, Nc(0, 8, -11), 4, 54); break;
    case 'whole': S(Nc(0, 8, 47), Nc(0, 6, 49), Nc(0, 10, 4), Nc(0, 16, 0), 60, Nc(0, 6, 12), 2.4, 62); break;
    case 'sandIn': S(Nc(26, 20, 62), Nc(4, 15, 56), Nc(0, 9, -6), Nc(-2, 10, -8), 56, Nc(0, 6, 12), 2, 84); break;
    case 'final': S(Nc(-12, 14, 46), Nc(2, 12, 40), Nc(-10, 13, -16), Nc(0, 12, -16), 58, Nc(-4, 10, -14), 2, 74); shake = sk([T.hydra], 1.4, .5); break;
    case 'dig': S(Nc(24, 15, 34), Nc(32, 14, 34), Nc(34, 6, -12), Nc(37, 5, -12), 54, Nc(38, 4, -8), 2.6, 64); break;
    case 'core': S(Nc(46, 16, 28), Nc(39, 11, 18), Nc(37, 5, -13), Nc(39, 5.4, -13), 54, Nc(40, 5, -12), 3, 54); shake = sk([T.core], .3, .6); break;
    case 'scared': S(Nc(34, 14, 34), Nc(37, 13, 30), Nc(39, 6, -8), Nc(39, 5.6, -8), 58, Nc(40, 5, -6), 2.6, 62); break;
    case 'touch': S(Nc(40, 9, 14), Nc(42, 7.6, 7.5), Nc(43, 5.6, -13), Nc(43, 5.4, -13), 46, Nc(44, 5, -11), 6, 44); break;
    case 'crazy': S(Nc(42, 8, 20), Nc(41, 9, 24), Nc(42.5, 5.6, -12), Nc(42, 5.6, -12), 54, Nc(43, 5, -9), 4, 54); break;
    case 'gaming': S(Nc(26, 24, 58), Nc(4, 15, 40), Nc(-2, 9, -18), Nc(-2, 11, -18), 58, Nc(-4, 6, -10), 2, 80); break;
    case 'dug': S(Nc(-6, 15, 26), Nc(-14, 13, 20), Nc(-20, 3, -8), Nc(-21, 3, -8), 54, Nc(-20, 4, -6), 3, 54); break;
    case 'backIn': S(Nc(0, 14, 44), Nc(0, 13, 43), Nc(0, 12, 0), Nc(0, 10, -4), 60, Nc(0, 7, 6), 2.4, 60); break;
    case 'cold': S(Nc(-3, 15, 30), Nc(9, 15, 28), Nc(-4, 8, -14), Nc(9, 8, -14), 58, Nc(0, 8, -12), 3, 56); break;
    case 'upAgain': S(Nc(-26, 16, 44), Nc(-14, 13, 40), Nc(-16, 5, -6), Nc(-10, 2, 0), 54, Nc(-10, 5, 0), 2.6, 70); break;
    case 'giant': S(Nc(0, 3, 98), Nc(6, 2, 94), Nc(-4, -8, 10), Nc(8, -8, 10), 54, Nc(4, -14, 28), 1.4, 90); break;
    case 'mooFish': S(Nc(22, 9, 36), Nc(26, 8.4, 32), Nc(31, 7, 6), Nc(33, 6.4, 8), 52, Nc(32, 5, 10), 4, 50); break;
    case 'notBig': S(Nc(24, 5, 76), Nc(20, 2, 92), Nc(26, -2, 10), Nc(20, -8, 14), 54, Nc(26, -8, 24), 1.6, 80); break;
    case 'mayor': S(Nc(-30, 17, 52), Nc(-4, 13, 44), Nc(-8, 9, -8), Nc(0, 10, 0), 54, Nc(0, 8, 5), 2.6, 76); break;
    case 'outfit': S(Nc(4, 12, 36), Nc(2, 13, 32), Nc(0, 9, 2), Nc(0, 11, 2), 52, Nc(0, 9, 5), 4, 56); shake = sk([T.off], .3, 1); break;
    case 'fake': S(Nc(-2, 13, 20), Nc(-3, 12.4, 22), Nc(-1, 11.4, 4), Nc(-3.5, 9.6, 5), 48, Nc(-1, 11, 5), 6, 40); break;
    case 'tall': S(Nc(2, 9, 34), Nc(2, 10, 38), Nc(1, 5.6, 5), Nc(1, 6.6, 5), 50, Nc(2, 5, 8), 4, 54); break;
    case 'smash': S(Nc(-16, 26, 84), Nc(-10, 30, 92), Nc(0, 16, -30), Nc(0, 12, -24), 60, Nc(0, 8, 6), 1.6, 130); shake = t < T.freeze ? sk([T.smash + .12], 1.6, 3) : 0; break;
    case 'frozen': S(Nc(52, 30, 78), Nc(-44, 30, 80), Nc(4, 14, -20), Nc(-2, 14, -20), 60, Nc(0, 8, 6), 1.6, 130); break;
    case 'closely': S(Nc(-12, 14, 44), Nc(4, 24, 30), Nc(-2, 14, -10), Nc(4, 30, -30), 58, Nc(2, 20, -20), 2, 80); break;
    case 'real': S(Nc(-28, 20, 56), Nc(-50, 17, 30), Nc(-20, 10, -8), Nc(-57, 13, -22), 56, Nc(-40, 10, -14), 1.8, 96); break;
    case 'boxing': S(Nc(-18, 16, 28), Nc(-4, 15, 28), Nc(-4, 10, -14), Nc(0, 11, -14), 56, Nc(0, 6, -8), 2.4, 60); break;
    case 'towerM': S(Nc(30, 12, 30), Nc(40, 30, 24), Nc(48, 22, -18), Nc(53, 33, -18), 54, Nc(54, 34, -18), 2.4, 70); break;
    case 'beds': S(Nc(-26, 34, 26), Nc(-8, 27, 14), Nc(-4, 2, -24), Nc(0, 3, -26), 56, Nc(-2, 4, -18), 2.4, 84); break;
    case 'ruin': S(Nc(-26, 14, 34), Nc(-34, 13, 44), Nc(24, 16, -22), Nc(30, 20, -22), 58, Nc(10, 6, -18), 1.8, 90); shake = sk([T.ruin], 2, 1.6); break;
    case 'guess': S(Nc(12, 10, 44), Nc(20, 11, 38), Nc(48, 24, -20), Nc(56, 25, -20), 56, Nc(HX, 24, HZ), 1.6, 80); shake = .25; break;
    case 'iron': S(Nc(20, 10, 40), Nc(8, 13, 54), Nc(54, 25, -20), Nc(40, 20, -20), 56, Nc(HX, 26, HZ), 1.8, 90); shake = sk([T.iron], .5, 2.4); break;
    case 'fight': S(Nc(-16, 16, 54), Nc(-10, 15, 50), Nc(32, 18, -12), Nc(36, 19, -12), 56, Nc(30, 12, 0), 1.6, 90); shake = sk([hitB], .4, 1.2); break;
    case 'aura': S(Nc(-4, 12, 46), Nc(0, 13, 44), Nc(38, 19, -12), Nc(40, 20, -12), 56, Nc(36, 16, -4), 1.6, 86); shake = sk([hitS], .35, 1.3); break;
    case 'snake': S(Nc(-14, 18, 50), Nc(-8, 17, 48), Nc(34, 18, -14), Nc(36, 18, -14), 58, Nc(34, 14, -6), 1.6, 90); shake = sk([hitM], .7, .7); break;
    case 'hammers': S(Nc(8, 20, 54), Nc(12, 22, 52), Nc(44, 30, -18), Nc(44, 30, -18), 58, Nc(HX - 10, 34, HZ), 1.6, 90); shake = sk(hitH, .2, 1.8); break;
    case 'split': S(Nc(-16, 20, 60), Nc(-10, 18, 54), Nc(32, 21, -14), Nc(36, 21, -14), 58, Nc(34, 18, -8), 1.6, 96); shake = sk([hitW], .6, 3); break;
    case 'dad': S(Nc(-20, 17, 54), Nc(-14, 16, 50), Nc(28, 17, -10), Nc(32, 18, -12), 56, Nc(22, 12, 0), 1.6, 92); shake = sk([DC, DC + .13, DC + .26, DC + .39, DH, SHB, DB], .3, 1.4); break;
    case 'adv': S(Nc(0, 9, 44), Nc(0, 8.4, 40), Nc(0, 9, 8), Nc(0, 9, 8), 52, Nc(0, 5, 16), 4, 70); break;
    case 'pull': S(Nc(17, 6, 30), Nc(17, 5, 27), Nc(15, 7, 6), Nc(15, 8.4, 6), 52, Nc(14, 6, 10), 5, 50); break;
    case 'swing': S(Nc(-18, 14, 52), Nc(-10, 18, 56), Nc(30, 17, -8), Nc(38, 19, -14), 58, Nc(34, 18, -8), 1.6, 96); shake = sk([T.swing], .8, 4); break;
    case 'champ': S(Nc(-12, 12, 40), Nc(8, 11, 34), Nc(0, 9, 2), Nc(0, 9.4, 2), 52, Nc(0, 8, 6), 3.4, 76); break;
    case 'sleep': S(Nc(-20, 24, 8), Nc(14, 32, 24), Nc(-10, 2, -22), Nc(6, 2, -26), 56, Nc(0, 4, -18), 2.4, 84); break;
    case 'see': S(Nc(-10, 10, 14), Nc(-8, 11, 20), Nc(-5, 6.6, -20), Nc(-4, 6.4, -22), 50, Nc(-5.2, 6, -20), 4, 60); break;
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 34', 0, cy - 118 * sc);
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
// the dial of the time machine: where they are going
const TRIPS = [['BACK TO', 'SEASON 2'], ['NEXT STOP', 'CLAY & SAND'], ['BACK TO', 'SEASON 9'], ['NEXT STOP', 'THE MAYORS'], ['BACK TO', 'SEASON 33'], ['AND NOW', 'HOME!']];
function dial(t) { const i = T.warp.findLastIndex(x => t >= x - 1.3); if (i < 0 || pl(t) !== 'warp') return; const a = PLACES.filter(p => p[1] === 'warp')[i]?.[0] ?? t, e = t - a, s = e < .25 ? .4 + 2.4 * e : 1; g.save(); g.translate(W / 2, 270); g.scale(s, s); g.fillStyle = 'rgba(16,20,60,.86)'; g.beginPath(); g.roundRect(-430, -150, 860, 300, 50); g.fill(); g.lineWidth = 11; g.strokeStyle = '#ffd23a'; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#8af0ff'; g.font = '700 58px Fredoka'; g.fillText(TRIPS[i][0], 0, -76); g.fillStyle = '#ffd23a'; g.font = '700 124px Fredoka'; g.fillText(TRIPS[i][1], 0, 42, 790); g.restore(); }
// a secret is found
const FOUND = [[T.under - .3, 'ZOMBIE LAB'], [T.noth + 1.5, 'CORE DOES NOTHING'], [T.nearly + .1, 'THE BACK ROOM'], [T.big2 + .9, 'THE GIANT FISH'], [T.fake + 1.6, 'FAKE MUSTACHE'], [T.notreal + 1.6, 'JUST A COPY']];
function found(t) { const i = FOUND.findIndex(([x]) => inn(t, x, x + 2.5)); if (i < 0) return; const [x, s] = FOUND[i], e = t - x, a = Math.min(1, (2.5 - e) / .3), dx = (1 - eo(clamp(e / .25, 0, 1))) * 620; g.save(); g.globalAlpha = a; g.translate(1300 + dx, 60); g.fillStyle = 'rgba(28,16,60,.88)'; g.beginPath(); g.roundRect(0, 0, 560, 150, 34); g.fill(); g.lineWidth = 8; g.strokeStyle = '#ffd23a'; g.stroke(); star(82, 76, 50, '#ffd23a'); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#5a1fa0'; g.font = '700 50px Fredoka'; g.fillText(String(i + 1), 82, 80); g.textAlign = 'left'; g.fillStyle = '#ffd23a'; g.font = '700 36px Fredoka'; g.fillText('SECRET FOUND!', 156, 46); g.fillStyle = '#fff'; g.font = '700 44px Fredoka'; g.fillText(s, 156, 102, 380); g.restore(); }
// the old seasons, on a card
function ticket(t, a, b) { if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .25, (b - t) / .25), R = [['THE BED BASE', '#4aa03c'], ['CLAY & SAND', '#e8804a'], ['THE GAMING PARTY', '#7a2ad0'], ['THE OLD MAYOR', '#c98a10'], ['THE SERVER SMASH', '#e4231b']]; g.save(); g.globalAlpha = al; g.translate(1180, 60); g.fillStyle = 'rgba(16,20,60,.88)'; g.beginPath(); g.roundRect(0, 0, 680, 640, 34); g.fill(); g.lineWidth = 8; g.strokeStyle = '#8af0ff'; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#8af0ff'; g.font = '700 56px Fredoka'; g.fillText('WHERE TO?', 340, 62); R.forEach(([s, c], i) => { const k = clamp((t - a - .5 - i * .42) / .22, 0, 1), y = 160 + i * 98; if (k <= 0) return; g.save(); g.translate(340, y); g.scale(k, k); g.fillStyle = c; g.beginPath(); g.roundRect(-300, -40, 600, 80, 20); g.fill(); g.fillStyle = '#fff'; g.font = '700 44px Fredoka'; g.fillText(s, 26, 3, 500); g.beginPath(); g.arc(-256, 0, 26, 0, 7); g.fill(); g.fillStyle = c; g.font = '700 40px Fredoka'; g.fillText(t > T.secr ? '?' : String(i + 1), -256, 3); g.restore(); }); g.restore(); }
// seasons played: Dad and Ricky
function seasons(t, a, b) { if (!inn(t, a, b)) return; const al = Math.min(1, (t - a) / .25, (b - t) / .25); [['DAD', T.three, 3, '#0f8a8a', -480, 'ABOUT 3 SEASONS'], ['RICKY', T.all, 33, '#1d6fd6', 480, 'EVERY SEASON!']].forEach(([n, x, m, c, X, s]) => { if (t < x - .1) return; const v = Math.round(m * clamp((t - x) / (m > 9 ? 1.6 : .5), 0, 1)), k = 1 + .25 * pulse(t, x + (m > 9 ? 1.6 : .5), .35); g.save(); g.globalAlpha = al; g.translate(W / 2 + X, 300); g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.roundRect(-240, -200, 480, 400, 40); g.fill(); g.lineWidth = 12; g.strokeStyle = c; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.font = '700 72px Fredoka'; g.fillText(n, 0, -136); g.font = '700 46px Fredoka'; g.fillText(s, 0, 146, 440); g.scale(k, k); g.font = '700 210px Fredoka'; g.fillText(String(v), 0, 14); g.restore(); }); }
// who is it?
function guessBig(t, a, b) { if (!inn(t, a, b)) return; const s = 1 + .08 * Math.sin(t * 7); g.save(); g.globalAlpha = Math.min(1, (t - a) / .2, (b - t) / .15); g.translate(1440, 330); g.rotate(Math.sin(t * 3) * .12); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 420px Fredoka'; g.lineWidth = 34; g.strokeStyle = '#fff'; g.lineJoin = 'round'; g.strokeText('?', 0, 0); g.fillStyle = '#e4231b'; g.fillText('?', 0, 0); g.restore(); }
// a clue, one after another
function clues(t) { [[T.badg, 'ALWAYS THE BAD GUY'], [T.hb, 'HAS THE HULKBUSTER'], [T.lab, 'WANTS HIS LAB BACK']].forEach(([x, s], i) => { if (!inn(t, x, PP[28])) return; const k = eo(clamp((t - x) / .25, 0, 1)); g.save(); g.translate(90 - (1 - k) * 700, 250 + i * 128); g.fillStyle = 'rgba(255,255,255,.93)'; g.beginPath(); g.roundRect(0, 0, 690, 104, 26); g.fill(); g.lineWidth = 8; g.strokeStyle = '#e4231b'; g.stroke(); g.fillStyle = '#e4231b'; g.beginPath(); g.arc(62, 52, 34, 0, 7); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = '700 46px Fredoka'; g.fillText(String(i + 1), 62, 55); g.textAlign = 'left'; g.fillStyle = '#c91a2a'; g.font = '700 50px Fredoka'; g.fillText(s, 120, 55, 540); g.restore(); }); }
// time stands still: a blue tint with a frosty edge and a stopped clock
function frozen(t) { if (!inn(t, T.freeze, PP[25])) return; const k = Math.min(1, (t - T.freeze) / .3, (PP[25] - t) / .3), v = g.createRadialGradient(W / 2, H / 2, 420, W / 2, H / 2, 1120); v.addColorStop(0, `rgba(110,190,255,${.1 * k})`); v.addColorStop(1, `rgba(190,235,255,${.72 * k})`); g.fillStyle = v; g.fillRect(0, 0, W, H); g.save(); g.globalAlpha = k; g.translate(1700, 210); g.fillStyle = 'rgba(255,255,255,.94)'; g.beginPath(); g.arc(0, 0, 112, 0, 7); g.fill(); g.lineWidth = 16; g.strokeStyle = '#2a8af0'; g.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; g.fillStyle = '#26304a'; g.beginPath(); g.arc(Math.sin(a) * 86, Math.cos(a) * 86, i % 3 ? 5 : 9, 0, 7); g.fill(); } g.fillStyle = '#e4231b'; g.fillRect(-38, -46, 26, 92); g.fillRect(12, -46, 26, 92); g.restore(); }
function zzz(t, a, b) { if (!inn(t, a, b)) return; for (let i = 0; i < 9; i++) { const u = ((t - a) * .32 + hash(i)) % 1, x = 260 + hash(i + 5) * 1400 + Math.sin(t * 2 + i) * 24, y = 560 - u * 380; g.save(); g.globalAlpha = Math.sin(u * PI) * .9; g.translate(x, y); g.rotate(-.2 + hash(i) * .4); g.font = `700 ${50 + u * 60}px Fredoka`; g.textAlign = 'center'; g.lineWidth = 12; g.lineJoin = 'round'; g.strokeStyle = '#3a4aa0'; g.strokeText('Z', 0, 0); g.fillStyle = '#d8e8ff'; g.fillText('Z', 0, 0); g.restore(); } }
function warn(t, a, b, c = '255,40,20') { if (!inn(t, a, b)) return; const k = (.35 + .35 * Math.sin(t * 14)) * Math.min(1, (t - a) / .2, (b - t) / .3), v = g.createRadialGradient(W / 2, H / 2, 480, W / 2, H / 2, 1120); v.addColorStop(0, `rgba(${c},0)`); v.addColorStop(1, `rgba(${c},${k})`); g.fillStyle = v; g.fillRect(0, 0, W, H); }
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } }, lf = (...a) => { g.save(); g.translate(-400, 0); stamp(...a); g.restore(); }, rt = (dx, dy, ...a) => { g.save(); g.translate(dx, dy); stamp(...a); g.restore(); };
  frozen(t); warn(t, T.ruin, PP[27] + .2); warn(t, T.iron, PP[29]); PLACES.forEach(([x]) => { if (x > 1) flash(x, .45, '235,250,255', 1); });
  flash(T.go + .5, .5, '255,255,255', 1); flash(T.done, .4, '255,255,255', .7); flash(T.wicky, .25, '200,255,200', .5); flash(T.core, .25, '230,255,170', .5); flash(T.off, .3); flash(T.smash + .12, .5, '255,255,255', 1); flash(T.freeze, .5, '190,230,255', 1); flash(T.iron, .35, '255,220,200', .9); HITS.forEach(([x, k]) => flash(x, .16, '255,255,255', Math.min(.8, k * 2.2))); flash(T.swing, .55, '255,255,255', 1); [2, 3, 4, 5, 6, 7, 9, 10, 11, 13, 14, 15, 17, 19, 21, 22, 24, 27, 28, 29, 30, 31, 32, 33, 34, 35].forEach(i => flash(PP[i], .3, '255,255,255', .45));
  dial(t); ticket(t, T.back, PP[7] - .05); seasons(t, T.three - .1, PP[32] - .05); guessBig(t, PP[27] + .2, PP[28]); clues(t);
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
  rt(230, 0, t, T.here + .7, T.names[0] - .35, 'EVERYONE IS HERE!', '#1d6fd6', 1140, 165); T.names.forEach((x, i) => { const b = T.names[i + 1] ?? T.more - .1; stamp(t, x, b - .01, ['GOKU!', 'GOTEN!', 'PICCOLO!', 'GON!'][i], ['#e4731b', '#c98a10', '#2f8a3a', '#1f7a3a'][i], [560, 620, 740, 460][i], 165); }); stamp(t, T.more, PP[3] - .05, 'AND MORE!', '#e0308a', 760, 165);
  stamp(t, T.zom, T.chaos - .15, 'EVEN THE ZOMBIES!', '#4a8a34', 1120, 165); stamp(t, T.chaos + .4, PP[4] - .05, 'A LITTLE CHAOTIC!', '#e4731b', 1120, 165); burst(t, PP[4] + .5, 1400, 330, 'WHO?', '#ffffff', 1.3); burst(t, T.noR, 1380, 330, 'NOPE!', '#ff9a8a', .8); rt(420, 0, t, T.wicky, PP[5] - .05, 'WICKY!', '#1f8a44', 600, 165);
  burst(t, T.why + .2, 1380, 330, 'HUH?', '#ffffff', 1.1); stamp(t, T.done + .1, PP[6] - .05, 'A TIME MACHINE!', '#1d6fd6', 1040, 165); T.cd.forEach((x, i) => bigWord(t, x, .5, ['3', '2', '1'][i], ['#ffd23a', '#ff9a2a', '#ff5a4a'][i])); bigWord(t, T.go, .8, 'GO!', '#7dff7a');
  rt(240, 0, t, T.base, PP[9] - .05, 'THE BED BASE!', '#2f8a3a', 900, 165); stamp(t, T.bad, T.dont - .1, 'THE BAD ONE!', '#8a0f1a', 840, 165); nameTag(t, T.ours, PP[10] - .05, 'OURS: GOOD!', ACT.spider.f.root.position.clone().add(V(0, 10.6, 0)), '#2fa84a'); nameTag(t, T.ours, PP[10] - .05, 'THE OLD, BAD ONE', ACT.bad.f.root.position.clone().add(V(0, 11.4, 0)), '#8a0f1a'); [0, .3, .6].forEach((d, i) => burst(t, T.jump + d, [1360, 520, 1300][i], [330, 380, 480][i], 'JUMP!', RC8[i * 2], .55));
  stamp(t, T.made + .1, PP[11] - .05, 'THE ZOMBIE LAB!', '#3a8a1a', 1020, 165); lf(t, T.whole, (PP[12] - 1.7) - .1, 'THE WHOLE TIME!', '#e4731b', 1020, 165);
  rt(240, 0, t, T.nos, PP[13] - .05, 'NOT A SEASON!', '#c85a2a', 900, 165); rt(0, 0, t, T.final, T.hydra - .1, 'THE FINAL BATTLE!', '#e4231b', 1100, 165); burst(t, T.hydra + .1, 420, 330, 'ROAR!', '#ff9ac8', 1); burst(t, T.gray + .5, 1480, 360, 'HISS!', '#d8ff8a', .9); for (let i = 0; i < 5; i++) burst(t, T.dig + i * .55, [1400, 560][i % 2], 320 + i % 3 * 60, 'DIG!', ['#ffd23a', '#ffb07a'][i % 2], .5); stamp(t, T.core + .1, PP[15] - .05, 'THE CORE!', '#6a8a1a', 760, 165); burst(t, T.scared, 1380, 330, 'EEEK!', '#ffffff', .9); burst(t, T.touch, 1330, 330, 'BOOP!', '#d8ff8a', .8); lf(t, T.crazy, (PP[16] - 1.7) - .1, 'IT DOES NOTHING!', '#5a6474', 1080, 165);
  rt(250, 0, t, T.party, T.two - .1, 'THE GAMING PARTY!', '#7a2ad0', 1120, 165); rt(250, 0, t, T.two, PP[17] - .05, 'TWO SECRETS!', '#e0308a', 880, 165); T.d3.forEach((x, i) => burst(t, x, [1420, 500, 1360][i], [330, 400, 470][i], 'DIG!', RC8[i * 2 + 1], .5)); lf(t, T.room, T.mon - .15, 'THE BACK ROOM!', '#8a7430', 980, 165); burst(t, T.mon + .5, 460, 330, 'BRRR!', '#c8f0ff', 1.1); stamp(t, T.cold, PP[18] - .05, 'NEARLY FREEZING!', '#1d7ac8', 1080, 165);
  stamp(t, T.fish + .1, PP[19] - .05, 'A GIANT FISH!', '#1d6fd6', 880, 165); lf(t, T.got, T.but - .1, 'THE BIG CATCH!', '#e4731b', 940, 165); lf(t, T.big2, T.big2 + 2.3, 'THE BIGGEST FISH!', '#0f5ab0', 1080, 165);
  rt(250, 0, t, T.old, PP[21] - .05, 'SO OLD!', '#6b3fa0', 620, 165); burst(t, T.off, 560, 400, 'POOF!', '#ffffff', .7); lf(t, T.fake + .1, PP[22] - .05, 'A FAKE MUSTACHE!', '#e4231b', 1100, 165); lf(t, T.tall + .1, T.still - .1, 'NOT THAT TALL!', '#c98a10', 940, 165); stamp(t, T.still, T.still + 2.6, 'STILL A MAYOR!', '#6b3fa0', 960, 165);
  bigWord(t, T.smash + .12, .7, 'SMASH!', '#ffd23a'); lf(t, T.freeze + .1, PP[24] - .05, 'TIME STOPS!', '#1d7ac8', 840, 165); burst(t, T.closely, 460, 340, 'HMMM...', '#ffffff', 1.1); lf(t, T.notreal, PP[25] - .05, 'NOT REAL!', '#e4231b', 660, 165);
  rt(0, 0, t, T.tour, T.box - .1, 'TOURNAMENT!', '#6b3fa0', 820, 165); burst(t, T.box + .1, 1500, 420, 'DING!', '#ffd23a', .9); lf(t, T.tow + .1, (PP[26] - 1.7) - .1, 'THE TOWER!', '#c98a10', 760, 165);
  zzz(t, PP[26] + .3, T.ruin); burst(t, T.ruin + .3, 1330, 330, 'BOOM!', '#ff8a5a', .9); stamp(t, T.ruin + 1.4, PP[27] - .05, 'WHO DID THAT?', '#e4231b', 920, 165); stamp(t, T.iron, PP[29] - .05, 'IRON MAN!', '#e4231b', 780, 165);
  { const A = [['THE CORE!', T.w[0], '#e4731b', 720], ['AURA SWORD!', T.w[1], '#c98a10', 880], ['SNAKY MECH!', T.w[2], '#2fa84a', 900], ['OLD HAMMERS!', T.w[3], '#6b3fa0', 940], ['WORLD SPLITTER!', T.w[4], '#c81f9a', 1040], ["DAD'S TURN!", PP[30] + .3, '#0f8a8a', 840], ['HOMING BEAMS!', DC - .7, '#0f8a8a', 980], ['BAN HAMMER!', DH - .75, '#e4231b', 900], ['TECH SHIELD!', SHB - .7, '#0f8a8a', 900], ['MEGA BEAM!', DB - .6, '#0f8a8a', 840]]; A.forEach(([s, x, c, w], i) => { const e = i === 4 ? PP[30] - .05 : A[i + 1] ? A[i + 1][1] - .02 : PP[31] - .05; if (inn(t, x, e)) lf(t, x, e, s, c, w, 165); }); }
  hitH.forEach((x, i) => burst(t, x, [1240, 1420, 1330][i], [380, 480, 330][i], 'BONK!', ['#c8a0ff', '#8af0ff', '#ff9a8a'][i], .5)); burst(t, hitW, 1040, 440, 'CRACK!', '#ff9af0', .8); burst(t, SHB, 760, 440, 'CLANG!', '#7ff0ff', .7);
  stamp(t, T.adv, T.three - .15, 'THE ADVANTAGE!', '#1d6fd6', 1000, 165); stamp(t, T.s1, T.swing - .3, 'THE SEASON 1 SWORD!', '#0f8ac8', 1200, 165); bigWord(t, T.swing, .9, 'SLASH!', '#8af0ff'); stamp(t, T.main, T.champ - .05, 'THE MAIN CHARACTER!', '#1d6fd6', 1270, 165); stamp(t, T.champ, PP[34] - .05, 'UNMATCHED!', '#c98a10', 800, 165);
  zzz(t, PP[34] + .4, PP[35]); stamp(t, T.sleep, PP[35] - .05, 'GOOD NIGHT!', '#3a4aa0', 820, 165); found(t);
  [PP[6]].forEach(x => wipe(t, x));
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0); titleBlock(H / 2 - 60, .95); brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 35!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32)); g.restore();
  }
}
function render(t0) { const st = state(t0); cam(t0, st); post.composer.render(); if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0); }
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o }), W0 = (a, b, v = .6, d = .26) => { for (let x = a; x < b; x += d) A('step', x, { v }); };
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0])); A('power', .3, { d: 1.4, v: .5 }); A('shimmer', 1.4, { v: .5 }); A('cheer', 1.6, { d: 4, v: .5 }); A('horn', T.title[0], { v: .6 }); A('moo', 5.6, { v: .5 });
  A('cheer', PP[2] + .2, { d: 2.4, v: .5 }); A('stamp', T.here + .7); T.names.forEach(x => { A('thwack', x, { v: .6 }); A('stamp', x, { v: .5 }); }); A('stamp', T.more); A('cheer', T.more, { d: 2.2, v: .7 }); A('groan', PP[3] + .1, { v: .5 }); A('groan', T.zom + .5, { v: .6 }); A('stamp', T.zom); W0(T.chaos - .1, PP[4], .5, .11); for (let i = 0; i < 6; i++) A(i % 2 ? 'boing' : 'pop', T.chaos + .2 + i * .5, { v: .5 }); A('moo', T.chaos + .5, { v: .6 }); A('groan', T.chaos + 1.4, { v: .5 }); A('stamp', T.chaos + .4); A('moo', T.chaos + 2.6, { v: .6 });
  W0(PP[4] + .1, T.wicky - .2, .5, .27); A('tick', T.noR, { v: .6 }); A('tick', T.noR + .2, { v: .6 }); A('stamp', T.wicky); A('ding', T.wicky); A('cheer', T.wicky + .1, { d: 2, v: .6 }); A('horn', T.wicky + .1, { v: .5 }); A('boing', T.why, { v: .4 }); for (let i = 0; i < 24; i++) A(i % 3 ? 'clunk' : 'clang', T.build + .25 + i * .125, { v: .32 }); A('power', T.build, { d: 3, v: .35 }); A('boom', T.done, { v: .7 }); A('stamp', T.done + .1); A('magic', T.done, { v: .7 }); A('cheer', T.done + .2, { d: 2.4, v: .8 });
  for (let i = 0; i < 5; i++) A('pop', T.back + .5 + i * .42, { v: .5 }); A('shimmer', T.secr, { v: .6 }); A('ding', T.secr, { v: .5 }); A('power', PP[7] + .1, { d: 1.2, v: .6 }); A('buzz', PP[7] + .3, { v: .3 }); T.cd.forEach(x => { A('tick', x, { v: 1 }); A('thump', x, { v: .7 }); }); A('horn', T.go, { v: .7 }); for (let i = 0; i < 12; i++) A('whoosh', T.go + i * .055, { v: .3 }); A('boom', T.go + .5, { v: .6 });
  PLACES.filter(p => p[1] === 'warp').forEach(([x], i) => { A('ship', x, { d: i ? 1.6 : 2.7, v: .6 }); A('zip', x + .1, { d: 1.3, v: .6 }); for (let k = 0; k < 6; k++) A('tick', x + .2 + k * .22, { v: .6 }); A('magic', x + .1, { v: .6 }); }); for (const i of [8, 12, 16, 20, 23, 25]) { A('suck', PP[i], { v: .5 }); for (let k = 0; k < 6; k++) A('pop', PP[i] + .15 + k * .15, { v: .4 }); }
  for (let i = 0; i < 15; i++) A(i % 3 ? 'clunk' : 'clang', PP[8] + .8 + i * .55, { v: .3 }); A('groan', PP[8] + 1.4, { v: .4 }); A('stamp', T.base); A('power', T.there, { d: .8, v: .5 }); A('stamp', T.bad); A('buzz', T.bad, { v: .4 }); W0(T.dont, T.dont + .9, .5, .2); A('ding', T.ours); A('cheer', T.ours + .7, { d: 1.8, v: .5 }); for (let i = 0; i < 10; i++) A('whoosh', T.jump - .1 + i * .07, { v: .3 }); A('fall', T.jump + .2, { v: .5 }); for (let i = 0; i < 10; i++) A('thud', T.down + .28 + i * .06, { v: .35 });
  A('bubble', T.down, { d: PP[12] - T.down - 2, v: .4 }); [0, 1, 2].forEach(i => { A('pop', T.made + .15 + i * .5); A('splash', T.made + .2 + i * .5, { v: .5 }); A('groan', T.made + .4 + i * .5, { v: .5 }); }); A('stamp', T.made + .1); A('shimmer', T.under - .3, { v: .8 }); A('stamp', T.whole); A('cheer', T.whole + 1.4, { d: 1.8, v: .4 });
  A('wind', PP[12] + .4, { d: 4, v: .3 }); A('stamp', T.nos); A('boing', T.diff, { v: .4 }); A('horn', T.final, { v: .5 }); A('stamp', T.final); A('beast', T.hydra, { v: .8 }); A('jet', T.hydra + .1, { d: T.gray + 1.4 - T.hydra, v: .5 }); A('beast', T.gray + .4, { v: .5 }); A('rumble', T.hydra, { d: 2.6, v: .4 }); for (let x = PP[14] + .2, i = 0; x < T.core - .2; x += .42, i++) A(i % 2 ? 'thud' : 'step', x, { v: .5 }); A('magic', T.core); A('stamp', T.core + .1); A('shimmer', T.core, { v: .6 }); for (let i = 0; i < 12; i++) A('tick', PP[15] + .5 + i * .13, { v: .4 }); W0(T.touch - .9, T.touch - .2, .5, .3); A('pop', T.touch); A('ding', T.touch + .02, { v: .3 }); A('crickets', T.touch + .5, { d: 1.6, v: .8 }); A('sad', T.noth + .3, { v: .4 }); A('stamp', T.crazy); A('shimmer', T.noth + 1.5, { v: .7 }); A('crickets', T.crazy + 1.5, { d: 1.6, v: .7 });
  A('cheer', PP[16] + .8, { d: 3, v: .4 }); for (let i = 0; i < 10; i++) A(i % 2 ? 'ding' : 'zap', PP[16] + .8 + i * .38, { v: .22 }); A('stamp', T.party); A('stamp', T.two); for (let x = PP[17] + .15; x < T.drop - .2; x += .28) A('thud', x, { v: .45 }); T.d3.forEach(x => A('crack', x + .1, { d: .3, v: .4 })); A('fall', T.drop - .3, { v: .5 }); for (let i = 0; i < 10; i++) A('thud', T.drop + .2 + i * .06, { v: .35 }); A('buzz', T.drop + .3, { v: .35 }); A('buzz', T.mon, { v: .3 }); A('stamp', T.room); A('shimmer', T.nearly + .1, { v: .6 }); A('wind', T.mon - .1, { d: 5, v: .5 }); A('freeze', T.cold, { v: .6 }); for (let i = 0; i < 22; i++) A('tick', T.mon + i * .14, { v: .3 }); A('stamp', T.cold);
  for (let i = 0; i < 6; i++) A('whoosh', PP[18] + .1 + i * .11, { v: .3 }); A('bubble', T.notice, { d: 3.4, v: .5 }); A('whoosh', T.fish - .2, { v: .8 }); A('stamp', T.fish + .1); A('rumble', T.fish - .4, { d: 2.4, v: .5 }); A('splash', T.got - .3); A('moo', T.got + .5, { v: .8 }); A('cheer', T.got + .4, { d: 1.6, v: .6 }); A('stamp', T.got); A('bubble', T.but, { d: 4.4, v: .6 }); A('rumble', T.but, { d: 3, v: .5 }); A('stamp', T.big2); A('beast', T.big2 + 1.4, { v: .5 }); A('shimmer', T.big2 + .9, { v: .7 }); A('moo', T.big2 + 2, { v: .7 });
  A('stamp', T.old); A('creak', T.old + .6, { d: .8, v: .5 }); A('strain', PP[21] + .6, { d: 1, v: .5 }); A('whoosh', T.off); A('pop', T.off); A('crash', T.off, { v: .3 }); A('snap', T.fake); A('boing', T.fake + .1); A('stamp', T.fake + .1); A('shimmer', T.fake + 1.6, { v: .7 }); A('boing', T.tall - .5, { v: .6 }); A('thud', T.tall, { v: .5 }); A('stamp', T.tall + .1); A('stamp', T.still); A('horn', T.still, { v: .5 }); A('cheer', T.still + .4, { d: 2.4, v: .7 });
  A('rumble', PP[23], { d: T.smash - PP[23], v: .6 }); A('strain', PP[23] + .3, { d: 1.2, v: .5 }); A('boom', T.smash + .12); A('crash', T.smash + .12); A('crash', T.smash + .35, { v: .7 }); for (let i = 0; i < 6; i++) A('crack', T.smash + .15 + i * .17, { d: .3, v: .6 }); A('freeze', T.freeze); A('stamp', T.freeze + .1); A('tick', T.freeze + .4, { v: 1 }); A('wind', T.freeze + .3, { d: 4, v: .25 }); W0(PP[24] + .3, T.notreal - .2, .4, .24); for (let i = 0; i < 5; i++) A('tick', T.closely + i * .3, { v: .4 }); A('stamp', T.notreal); A('buzz', T.notreal, { v: .6 }); A('shimmer', T.notreal + 1.6, { v: .6 }); A('unfreeze', PP[25] - .1, { v: .6 });
  A('cheer', PP[25] + .6, { d: 3, v: .4 }); A('horn', T.tour, { v: .6 }); A('stamp', T.tour); A('ding', T.box, { v: .9 }); A('ding', T.box + .18, { v: .9 }); for (let i = 0; i < 4; i++) A('thwack', T.box + .3 + i * .3, { v: .5 }); A('stamp', T.tow + .1); A('cheer', T.tow + 1.4, { d: 2.4, v: .7 }); A('horn', T.tow + 2, { v: .5 });
  A('crickets', PP[26] + .3, { d: 3.2, v: .5 }); A('rumble', T.ruin - .3, { d: 2.2 }); A('boom', T.ruin); A('crash', T.ruin + .2); A('stamp', T.ruin + 1.4); A('groan', T.ruin + 1.2, { v: .6 }); A('moo', T.ruin + 1.8, { v: .7 }); [T.badg, T.hb, T.lab].forEach(x => { A('thump', x); A('ding', x, { v: .4 }); }); for (let x = PP[27] + .4; x < PP[28]; x += .62) A('tick', x, { v: .4 }); A('rumble', PP[27], { d: 6, v: .3 }); A('boom', T.iron); A('clang', T.iron); A('stamp', T.iron); A('beast', T.iron + .5); A('alarm', T.iron + 1, { d: 1.6, v: .3 });
  A('horn', T.used - .4, { v: .6 }); A('cheer', PP[29] + .3, { d: 1.8, v: .4 }); T.w.forEach(x => A('stamp', x, { v: .7 })); A('beam', hitB - .15, { d: .7, v: .7 }); A('boom', hitB, { v: .6 }); A('thwack', hitS - .3); A('whoosh', hitS - .4); A('boom', hitS, { v: .5 }); A('beast', hitM - .4, { v: .5 }); A('jet', hitM - .3, { d: .9, v: .6 }); hitH.forEach(x => { A('whoosh', x - .2, { v: .5 }); A('bonk', x); A('clang', x, { v: .6 }); }); A('whoosh', hitW - .28); A('boom', hitW); A('crash', hitW, { v: .8 }); [0, .12, .24].forEach(d => A('crack', hitW + d, { d: .3, v: .7 })); A('cheer', hitW + 1, { d: 2.4, v: .7 });
  A('power', PP[30] + .1, { d: 1, v: .6 }); A('stamp', PP[30] + .3); A('stamp', DC - .7); [0, 1, 2, 3].forEach(i => { A('zip', DC - .8 + i * .13, { d: .7, v: .4 }); A('boom', DC + i * .13, { v: .5 }); }); A('stamp', DH - .75); A('whoosh', DH - .28); A('bonk', DH); A('boom', DH, { v: .7 }); A('stamp', SHB - .7); A('beam', SHB - .15, { d: .6, v: .6 }); A('clang', SHB); A('stamp', DB - .6); A('beam', DB - .3, { d: 1.4, v: .7 }); A('boom', DB); A('crash', DB, { v: .5 }); A('cheer', DB + .8, { d: 1.8, v: .5 });
  A('ding', T.adv, { v: .6 }); A('stamp', T.adv); for (let i = 0; i < 3; i++) A('tick', T.three + i * .16, { v: .6 }); A('ding', T.three + .5, { v: .5 }); for (let i = 0; i < 16; i++) A('tick', T.all + i * .1, { v: .5 }); A('ding', T.all + 1.6); A('cheer', T.all + 1.7, { d: 2, v: .7 }); A('horn', T.all + 1.7, { v: .5 });
  A('shimmer', T.pull); A('magic', T.pull + .2); A('power', T.pull, { d: 2.4, v: .4 }); A('stamp', T.s1); A('jet', T.swing - 1.15, { d: 1, v: .5 }); A('whoosh', T.swing - .2); A('thwack', T.swing); A('boom', T.swing); A('crash', T.swing); A('crash', T.swing + .3, { v: .7 }); for (let i = 0; i < 6; i++) A('clang', T.swing + .3 + i * .16, { v: .4 }); A('fall', T.swing + .3, { v: .6 }); A('thud', T.swing + 1.5); A('dizzy', T.swing + 1.7, { v: .5 }); A('cheer', T.swing + .8, { d: 2.4 });
  A('stamp', T.main); A('stamp', T.champ); A('horn', T.champ, { v: .8 }); [.1, .8, 1.6, 2.5].forEach(x => A('firework', T.champ + x, { v: .5 })); A('cheer', T.champ + .3, { d: 3.4, v: .8 }); A('crickets', PP[34] + .3, { d: 5, v: .45 }); A('shimmer', T.sleep, { v: .4 }); A('stamp', T.sleep, { v: .5 }); A('pop', PP[35] + .1, { v: .4 }); A('moo', T.see + 1.8, { v: .4 }); A('shimmer', T.end - .4, { v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene, step: t => { cam(t, state(t)); hud(t); } };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
