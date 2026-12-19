// The Cosmic Drift — season 7 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP, ground, quiltY, MOMO } from './set.js';
import { makeFig, makeQuad, CAST, COW, glow } from './figs.js';
import { addCollar, makeBan } from './figs2.js';
import { makeCrown, makeWand, makeTag, makeConfetti } from './figs3.js';
import { makeIron, makeConsole } from './figs5.js';
import { makeWave } from './figs6.js';
import { makeAstronaut, makeHacker, makeMonster, makeBoss, ghostOf, makeBlaster, makeSky, makeVortex, makePortal, makeIsland, makeGlitch } from './figs7.js';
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
post.vig.uniforms.amt.value = .36; post.vig.uniforms.warm.value = -.3; post.vig.uniforms.contrast.value = .24; post.vig.uniforms.sat.value = 1.12;

const set = await buildSet(scene, renderer);
set.bigSword.visible = false;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const inn = (t, a, b) => t >= a && t < b;
const HIDE = { x: 0, y: -500, z: -900, vis: false };
const PI = Math.PI;
const LINES = await (await fetch('lines.json')).json();
VO.forEach(v => v.text = LINES.find(l => l.id === v.id).text);

// ============ SPACE (far in front of the bed, inside its own sky) ============
const SP = V(0, 140, 520);
const sky = makeSky(160); sky.root.position.copy(SP); scene.add(sky.root);
const PY = SP.y - 10;                       // top of the launch pad / void island
const pad = makeIsland(30, 20); pad.position.set(SP.x, PY, SP.z); scene.add(pad);
const isle = makeIsland(30, 20, '#3b2466', '#2a1a4a', '#b35cff'); isle.position.set(SP.x, PY, SP.z); scene.add(isle);
const vortex = makeVortex(26); vortex.position.set(SP.x + 40, PY - 40, SP.z); scene.add(vortex);
const spaceLight = new THREE.PointLight('#ff8ad0', 900, 220, 1.2); spaceLight.position.copy(SP).add(V(-30, 40, 40)); scene.add(spaceLight);
const voidLight = new THREE.PointLight('#a46bff', 0, 120, 1.2); voidLight.position.set(SP.x, PY + 25, SP.z + 15); scene.add(voidLight);
const SHIP_S = 2.4;
const ships = [0, 1, 2, 3].map(() => { const s = P.makeShip(); s.root.scale.setScalar(SHIP_S); scene.add(s.root); s.root.traverse(o => { if (o.isMesh && o.geometry.type === 'SphereGeometry') { o.material = o.material.clone(); o.material.opacity = .14; o.castShadow = false; } }); return s; });
const SHIP_TOP = BRICK * 1.5 * SHIP_S;
const radio = makeConsole(); scene.add(radio.root);
const rings = [0, 1, 2].map(() => { const r = new THREE.Mesh(new THREE.TorusGeometry(1, .12, 8, 48), new THREE.MeshBasicMaterial({ color: '#7ff0ff', transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending })); r.rotation.x = PI / 2; scene.add(r); return r; });
function shipAt(i, t) {   // [x, y, z, ry, roll]
  if (i === 0) {
    if (t < T.glitch - .3) { const x = SP.x - 34 + t * .9; return [x, SP.y + 18 + Math.sin(t * .6) * 1.2, SP.z - 30, PI / 2, Math.sin(t * .5) * .06]; }
    return [SP.x - 7, PY + 1.6, SP.z - 8.5, PI / 2, 0];
  }
  const parked = [[SP.x + 9, PY + 1.6, SP.z - 8.5], [SP.x - 10, PY - 300, SP.z + 6.5], [SP.x + 4, PY - 300, SP.z + 7]][i - 1];
  if (t >= T.glitch - .3) return [...parked, PI / 2, 0];
  const base = [[SP.x - 4, SP.y + 30, SP.z - 60], [SP.x + 26, SP.y + 8, SP.z - 52], [SP.x - 44, SP.y + 4, SP.z - 70]][i - 1];
  return [base[0] + t * .9, base[1] + Math.sin(t * .7 + i) * 1.4, base[2], PI / 2, Math.sin(t * .5 + i) * .06];
}

// ============ ON THE BED: Don't Splash pool, Rivals arena, the Backrooms, the blocky world ============
const WY = TOP + 1.0, LANES = [-9, -3, 3, 9];
const pool = new THREE.Group(); scene.add(pool);
for (const sz of [-1, 1]) for (let x = -24; x < 24; x += 4) { const b = brick(4, 1, '#d9eef7'); b.position.set(x + 2, TOP, sz * 14.5); pool.add(b); }
for (const sx of [-1, 1]) for (let z = -14; z < 14; z += 4) { const b = brick(1, 4, '#d9eef7'); b.position.set(sx * 24.5, TOP, z + 2); pool.add(b); }
const wtex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#2f9fe0'; x.fillRect(0, 0, 256, 256); x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = 5; for (let k = 0; k < 8; k++) { x.beginPath(); for (let i = 0; i <= 256; i += 8) x.lineTo(i, k * 32 + 10 + Math.sin(i / 20 + k) * 6); x.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 4); return t; })();
const water = new THREE.Mesh(new THREE.PlaneGeometry(48, 28), new THREE.MeshPhysicalMaterial({ map: wtex, transparent: true, opacity: .86, roughness: .08, clearcoat: 1 })); water.rotation.x = -PI / 2; water.position.set(0, WY, 0); pool.add(water);
const PLAT_Y = TOP + 3 * BRICK + .15;
const lcol = ['#ff7a2a', '#f2cd37', '#3aff7a', '#ff4f8b'];
LANES.forEach((z, li) => [-12, -4, 4, 12].forEach(x => { const b = brick(3, 3, lcol[li], { h: 3 * BRICK }); b.position.set(x, TOP, z); pool.add(b); }));
const wave = makeWave(28); pool.add(wave);
const waveEyes = [-4, 4, -4.01, 4.01].map((z, k) => { const e = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.2, 1.8), glow('#ff2a1a', 3)); e.position.set(k < 2 ? 2.6 : -2.6, 1.6, z); wave.add(e); return e; });

const arena = new THREE.Group(); scene.add(arena);
const AP = (m, x, y, z, ry = 0) => { m.position.set(x, y, z); m.rotation.y = ry; arena.add(m); m.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); return m; };
for (const [x, z, w, d, c] of [[-16, 4, 1, 6, '#ff7a2a'], [16, -2, 1, 6, '#0a63d6'], [-6, -14, 8, 1, '#0a63d6'], [8, 12, 8, 1, '#ff7a2a'], [-22, -10, 4, 1, '#f2cd37'], [22, 10, 4, 1, '#f2cd37']])
  for (let k = 0; k < 3; k++) AP(brick(w, d, k === 2 ? '#f4f4f1' : c), x, TOP + k * BRICK, z);
const CRATES = [[-13, -6], [13, 5]];
for (const [x, z] of CRATES) for (let k = 0; k < 2; k++) AP(brick(3, 3, k ? '#9c6b3c' : '#8a5a33'), x, TOP + k * BRICK, z);
AP(brick(10, 3, '#6c6e68'), 0, TOP, -6); AP(plate(10, 3, '#3a3e43', { tile: true }), 0, TOP + BRICK, -6);
const RACK = [-3.6, -1.2, 1.2, 3.6].map((x, i) => AP(makeBlaster(['#ff7a2a', '#3aff7a', '#ff4f8b', '#f2cd37'][i]), x, TOP + BRICK + PLATE + .6, -6, PI / 2 + .2));
for (const b of RACK) b.rotation.set(0, 0, PI / 2);

const maze = new THREE.Group(); scene.add(maze);
const MW = '#d8c46a', MW2 = '#cdb85c';
const mz = (m, x, y, z) => { m.position.set(x, y, z); maze.add(m); m.castShadow = m.receiveShadow = true; return m; };
mz(brick(56, 40, '#b5a053', { h: PLATE, tile: true }), 0, TOP, 0);
const MH = 7;
const wallX = (x0, x1, z) => { for (let k = 0; k < MH; k++) for (let x = x0 + (k % 2); x < x1; x += 4) { const w = Math.min(4, x1 - x); if (w > 0) mz(brick(w, 1, k % 3 ? MW : MW2), x + w / 2, TOP + PLATE + k * BRICK, z); } };
const wallZ = (z0, z1, x) => { for (let k = 0; k < MH; k++) for (let z = z0 + (k % 2); z < z1; z += 4) { const d = Math.min(4, z1 - z); if (d > 0) mz(brick(1, d, k % 3 ? MW : MW2), x, TOP + PLATE + k * BRICK, z + d / 2); } };
wallX(-28, 28, -4.5); wallX(-28, 6, 4.5); wallX(14, 28, 4.5);          // main hall along x, side opening at x 6..14 (z +)
wallZ(4.5, 20, 6); wallZ(4.5, 20, 14);                                 // the side corridor the monster comes from
wallX(-28, -14, -14); wallZ(-14, -4.5, -14); wallZ(-20, -4.5, 20); wallZ(-4.5, 4.5, 28);   // other rooms behind
const ceil = new THREE.Mesh(new THREE.BoxGeometry(56, .3, 40), new THREE.MeshStandardMaterial({ color: '#e8dfb0', roughness: .9, side: THREE.DoubleSide })); ceil.position.set(0, TOP + PLATE + MH * BRICK + .15, 0); maze.add(ceil); ceil.receiveShadow = true; ceil.visible = !QS.has('noceil');
const lamps = []; for (const x of [-22, -12, -2, 8, 18]) for (const z of [0, 12]) { const l = new THREE.Mesh(new THREE.BoxGeometry(3, .2, 1.2), glow('#fffbe0', 2.4)); l.position.set(x, TOP + PLATE + MH * BRICK - .2, z); maze.add(l); lamps.push(l); }
const mazeLights = [[-20, 0], [-8, 0], [4, 0], [16, 0], [10, 12]].map(([x, z]) => { const l = new THREE.PointLight('#fff0b0', 260, 40, 1.4); l.position.set(x, TOP + 7.5, z); maze.add(l); return l; });
const mazeHemi = new THREE.HemisphereLight('#fff6c8', '#8a7a3a', 0); scene.add(mazeHemi);

const portal = makePortal(4.6); portal.root.position.set(0, TOP + 5.0, -6); scene.add(portal.root);
const glitch = makeGlitch(scene, 70);

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const OWNER2 = { skin: '#c68c5c', shirt: '#1f7a4a', shirt2: '#1f7a4a', pants: '#2a3a2a', crown: true, cape: '#1d4fa0', eyes: 'dots', belt: COL.yellow, beard: '#5a3a22' };
const owners = [add(makeFig(CAST.owner)), add(makeFig(OWNER2)), add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }))];
const kCrown = makeCrown(); kCrown.position.y = 2 + PLATE; owners[2].head.add(kCrown);
const alex = add(makeAstronaut()), steve = add(makeFig(CAST.steve)), spider = add(makeFig(CAST.spider)), iron = add(makeIron());
const moo = add(makeQuad(COW)); addCollar(moo);
const hackers = [0, 1, 2, 3].map(() => add(makeHacker()));
const monster = add(makeMonster()), boss = add(makeBoss());
const ghosts = [0, 1, 2].map(() => { const g = ghostOf(); scene.add(g.f.root); return g; });
const wands = owners.map(o => { const w = makeWand(); w.position.set(0, -.2, .1); w.rotation.set(PI / 2 + .3, 0, 0); o.arms[1].hand.add(w); return w; });
const crowns = [alex, steve, spider].map((f, i) => { const c = makeCrown(['#ff4f8b', '#3aff7a', '#f2cd37'][i]); c.position.y = (f === alex ? 2.9 : 2 + PLATE); f.head.add(c); return c; });
const blasters = [alex, spider, steve].map((f, i) => { const b = makeBlaster(['#ff7a2a', '#3aff7a', '#ff4f8b'][i]); b.position.set(0, -.3, .2); b.rotation.set(PI / 2, 0, 0); f.arms[1].hand.add(b); return b; });
const bans = [0, 1].map(() => { const b = makeBan(); b.visible = false; scene.add(b); return b; });
const TAGS = {}; const tag = (k, n) => { TAGS[n] = makeTag(k); TAGS[n].visible = false; scene.add(TAGS[n]); };
['q0', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6'].forEach(n => tag('q', n)); ['c0', 'c1', 'c2', 'c3', 'c4'].forEach(n => tag('check', n)); ['b0', 'b1', 'b2'].forEach(n => tag('bang', n));
const beams = [0, 1, 2, 3, 4, 5].map(() => P.makeBeam(scene, 12, '#3aff7a'));
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfetti(scene);
const bolts = [0, 1, 2, 3, 4].map(i => { const g = new THREE.Group(); let y = 0, x = 0; for (let k = 0; k < 6; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(.5, 4.2, .5), glow(k % 2 ? '#e7c6ff' : '#b35cff', 3)); const nx = x + (hash(i * 9 + k) - .5) * 4; s.position.set((x + nx) / 2, y - 2, 0); s.rotation.z = Math.atan2(nx - x, 4); g.add(s); x = nx; y -= 4; } g.visible = false; scene.add(g); return g; });

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const both = (p, t, k, h = .7) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const jumpPose = p => { p.armL = p.armR = [-2.5, .4]; p.legs = [.5, -.4]; return p; };
const walk = (p, t, k = 0) => { const s = Math.sin(t * 10 + k); p.legs = [s * .6, -s * .6]; p.armL = [-s * .4, .06]; p.armR = [s * .4, .06]; p.y += Math.abs(Math.cos(t * 10 + k)) * .15; return p; };
function arc(a, b, u, h = 3) { const e = ss(u); return { x: lerp(a[0], b[0], e), y: lerp(a[1], b[1], e) + Math.sin(u * PI) * h, z: lerp(a[2], b[2], e) }; }
const aim = p => { p.armR = [-1.55, 0]; return p; };
const scanPose = (p, t, k) => { p.armR = [-1.5 + Math.sin(t * 3 + k) * .25, Math.sin(t * 2 + k) * .25]; return p; };
const CREW = ['alex', 'spider', 'steve', 'moo', 'o0', 'o1', 'o2'];

// which world are we in?
const W_SPACE = t => t < T.land - .2, W_VOID = t => inn(t, T.land - .2, T.pool), W_POOL = t => inn(t, T.pool, T.rivals), W_RIV = t => inn(t, T.rivals, T.back);
const W_MAZE = t => inn(t, T.back, T.wakeFlash), W_WAKE = t => inn(t, T.wakeFlash, T.blocky), W_BLOCK = t => t >= T.blocky;

// —— where each crew member stands, per world ——
function crewPose(k, t) {
  const i = CREW.indexOf(k), isO = k[0] === 'o', oi = isO ? +k[1] : -1;
  let p;
  if (W_SPACE(t)) {
    if (t < T.glitch - .3) {
      if (k !== 'alex') return HIDE;
      const s = shipAt(0, t); return { x: s[0] + 3.0, y: s[1] + 3.1, z: s[2], ry: s[3], sit: 1, armL: [-1.0, .2], armR: [-1.0, .2], look: inn(t, T.crackle, T.radioEnd) ? .0 : Math.sin(t * .8) * .4 };
    }
    const spots = { alex: [-2, -3], spider: [1, -6], steve: [-1, 3], moo: [3, 6], o0: [-5, -1], o1: [-6, 4], o2: [-3, 7] };
    const [sx, sz] = spots[k];
    p = { x: SP.x + sx, y: PY, z: SP.z + sz, ry: PI / 2 };
    if (inn(t, T.glitch, T.run)) { p.look = Math.sin(t * 3 + i) * .5; p.armL = [-1.2, .6]; p.armR = [-1.2, .6]; p.y += hop(t, T.glitch + .3 + i * .15, .3, .5); }
    if (t >= T.run) {
      const t0 = T.run + i * .12, u = seg(t, t0, T.leap + i * .12), edge = SP.x + 14.5;
      const xr = lerp(SP.x + sx, edge, ss(u));
      p.x = xr; if (u > 0 && u < 1) walk(p, t, i);
      const tl = T.leap + i * .12;
      if (t >= tl) { const v = clamp((t - tl) / 2.2, 0, 1); p.x = edge + v * 14; p.y = PY + Math.sin(Math.min(v, .5) * PI) * 4 - Math.max(0, v - .25) ** 2 * 60; jumpPose(p); p.lean = .3 * v; }
    }
    return p;
  }
  if (W_VOID(t)) {
    const spots = { alex: [-4, -2], spider: [-1, -6], steve: [-2, 3], moo: [-6, 6], o0: [-9, -4], o1: [-10, 1], o2: [-8, 6] };
    const [sx, sz] = spots[k];
    p = { x: SP.x + sx, y: PY, z: SP.z + sz, ry: PI / 2 };
    const tl = T.land + i * .1; if (t < tl + .6) { const u = clamp((t - tl) / .6, 0, 1); p.y = PY + (1 - u * u) * 24; jumpPose(p); }
    if (inn(t, T.surge, T.surge + 2.0)) { p.armL = p.armR = [-2.9 + Math.sin(t * 20 + i) * .15, .5]; p.y += Math.abs(Math.sin(t * 14 + i)) * .4; p.nod = -.2; }
    if (inn(t, T.crowns + 1.6, T.crowns + 3.2)) both(p, t, i, .6);
    if (isO && inn(t, T.kicks[0] - .5, T.lastGone)) { const n = T.kicks.filter(x => t >= x - .5).length, tgt = t >= T.lastBan - .5 ? 2 : Math.max(0, n - 1); if (oi === tgt) aim(p); else scanPose(p, t, oi); }
    if (inn(t, T.lastGone, T.pool)) both(p, t, i, .5);
    return p;
  }
  if (W_POOL(t)) {
    const spots = { alex: [4, LANES[0]], spider: [4, LANES[1]], steve: [4, LANES[2]], moo: [4, LANES[3]], o0: [26, -8], o1: [26, 0], o2: [26, 8] };
    const [sx, sz] = spots[k];
    p = { x: sx, y: isO ? TOP : PLAT_Y, z: sz, ry: isO ? -PI / 2 : PI / 2 };
    if (!isO) { p.ry = PI / 2 + .6; if (inn(t, T.waveUp, T.waveGone)) { p.ry = -PI / 2 - .2; p.armL = p.armR = [-1.3, .6]; p.lean = -.1; } }
    if (isO && inn(t, T.scanP, T.waveGone)) scanPose(p, t, oi);
    if (isO && inn(t, T.scanW, T.waveBan + .4)) { p.ry = -PI / 2 - .15 * (oi - 1); aim(p); }
    if (inn(t, T.waveGone + .1, T.rivals)) both(p, t, i, .6);
    return p;
  }
  if (W_RIV(t)) {
    const spots = { alex: [-6, 8], spider: [0, 9], steve: [6, 8], moo: [10, 12.5 - 10], o0: [-4, -1], o1: [0, -1], o2: [4, -1] };
    const [sx, sz] = spots[k];
    p = { x: sx, y: TOP, z: sz, ry: isO ? PI : PI + .0 };
    if (k === 'moo') { p.x = 18; p.z = 2; p.ry = -PI / 2; }
    if (!isO && k !== 'moo') { aim(p); p.ry = PI + (sx / 20); }
    if (inn(t, T.fizz[0], T.fizz[0] + 1.0) && k === 'alex') { p.lean = -.15; p.armL = [-1.8, .4]; p.look = .4; }
    if (inn(t, T.fizz[1], T.fizz[1] + 1.0) && k === 'steve') { p.lean = -.15; p.armL = [-1.8, -.4]; p.look = -.4; }
    if (isO && inn(t, T.scanG, T.gBan[1] + .6)) { scanPose(p, t, oi); p.ry = PI; }
    if (isO && inn(t, T.gBan[0] - .3, T.gBan[1] + .4)) { p.ry = oi === 0 ? PI + 1.2 : oi === 2 ? PI - 1.1 : PI; aim(p); }
    if (isO && inn(t, T.ironIn + .3, T.kick + .4)) { p.ry = PI - .9; scanPose(p, t, oi); if (t >= T.kick - .4) aim(p); }
    if (!isO && k !== 'moo' && t >= T.ironIn) { p.ry = PI - .7; p.armR = [-.2, .1]; }
    if (inn(t, T.kick + 1.0, T.back)) both(p, t, i, .5);
    return p;
  }
  if (W_MAZE(t)) {
    const order = { alex: 0, spider: 1, steve: 2, moo: 3, o0: 4, o1: 5, o2: 6 }[k];
    const zl = [-1.6, 1.6][order % 2];
    const stopX = -2 - order * 3.2, x0 = -18 - order * 1.4;
    const x = lerp(x0, stopX, ss(seg(t, T.back + .3, T.monster - .3)));
    p = { x, y: TOP + PLATE, z: zl, ry: PI / 2 };
    if (inn(t, T.back + .3, T.monster - .3)) walk(p, t, order);
    if (inn(t, T.monster, T.scanM)) { p.lean = -.12; p.armL = p.armR = [-1.4, .7]; p.x -= ss(seg(t, T.monster, T.monster + .6)) * 1.4; if (k === 'moo') p.y += hop(t, T.monster + .1, .3, .8); }
    if (isO && inn(t, T.scanM - .2, T.mGone)) aim(p);
    return p;
  }
  if (W_WAKE(t)) {
    const order = { alex: 0, spider: 1, steve: 2, moo: 3, o0: 4, o1: 5, o2: 6 }[k];
    const x = -34 + order * 4.4, z = -56, y = quiltY(x, z);
    const u = ss(seg(t, T.sitUp + order * .25, T.sitUp + order * .25 + .6));
    p = { x, y: y + .4 * (1 - u), z, ry: 0 + (order - 3) * .05, lean: -PI / 2 * (1 - u), sit: u, armL: [-.3, .5], armR: [-.3, .5] };
    if (k === 'moo') p = { x, y, z, ry: 0, roll: (1 - u) * 1.4 };
    if (u >= 1) { p.look = Math.sin(t * 2 + order) * .4; p.tilt = .15; }
    if (u < 1 && k !== 'moo') p.y += 1.0 * (1 - u);
    return p;
  }
  // the blocky world
  const out = { alex: [-6, 13], spider: [-3, 14], steve: [0, 13], moo: [3, 14.5], o0: [6, 13], o1: [9, 14], o2: [12, 13] };
  const inside = { alex: [-6, 3], spider: [-3, 3.6], steve: [0, 3], moo: [3, 4], o0: [6, 3], o1: [9, 3.6], o2: [-9, 3.6] };
  const [ox, oz] = t < T.back2 ? out[k] : inside[k];
  p = { x: ox, y: TOP, z: oz, ry: t < T.back2 ? 0 : PI };
  if (t < T.back2) {
    if (inn(t, T.glitch2, T.restGone)) { p.look = Math.sin(t * 3 + i) * .5; p.armL = [-1.2, .6]; p.armR = [-1.2, .6]; }
    const gone = k === 'alex' ? T.alexGone : k === 'spider' ? T.spiderGone : T.restGone;
    const keyT = k === 'alex' ? T.altf4 : k === 'spider' ? T.ctrlw : T.esc[0];
    if (inn(t, keyT - .3, gone) && (k === 'alex' || k === 'spider' || isO)) { p.armL = [-1.0, .2]; p.armR = [-1.0, -.2]; p.nod = .25; p.look = 0; }
    if (t >= gone) { const u = seg(t, gone, gone + .5); if (u >= 1) return HIDE; p.scale = 1 - u; p.y += u * 2; }
    return p;
  }
  const back = seg(t, T.back2 + i * .12, T.back2 + .5 + i * .12); if (back <= 0) return HIDE; if (back < 1) p.scale = back;
  if (inn(t, T.zoom, T.stop)) { p.ry = PI + Math.sin((t - T.zoom) * 1.6) * .9 * (1 - (i % 2) * 2) * 0 + (boss.root.position.x - ox) * -.03; p.armL = p.armR = [-1.3, .6]; }
  if (isO && inn(t, T.scanB - .2, T.bossGone)) scanPose(p, t, oi);
  if (inn(t, T.beams - .3, T.bossGone)) { aim(p); p.ry = PI + Math.atan2(boss.root.position.x - ox, -(boss.root.position.z - oz)) * -1; }
  if (inn(t, T.cheer, T.peek + .4)) both(p, t, i, .7);
  if (inn(t, T.peek + .4, T.dive)) { p.look = -.5; }
  if (t >= T.dive) {
    const t0 = T.dive + i * .18, u = seg(t, t0, t0 + 1.1);
    const tgt = [portal.root.position.x + (i - 3) * .4, TOP + 3, portal.root.position.z];
    const r = arc([ox, TOP, oz], tgt, u, 3); p.x = r.x; p.y = r.y; p.z = r.z; p.ry = PI;
    if (u > 0 && u < 1) jumpPose(p); if (u > .85) p.scale = Math.max(.001, (1 - u) / .15); if (u >= 1) return HIDE;
  }
  return p;
}
function mooPose(t) {
  const p = crewPose('moo', t); if (p === HIDE || p.vis === false) return { ...HIDE };
  const air = p.legs && p.legs[0] === .5;
  return { x: p.x, y: p.y, z: p.z, ry: p.ry, gait: t * 9, gaitAmp: air || (p.legs && Math.abs(p.legs[0]) > .1) ? .6 : 0, rear: air ? .25 : (p.armL && p.armL[0] < -2.5 ? .35 : 0), roll: p.roll, look: p.look, scale: .8 * (p.scale ?? 1), headDown: 0 };
}

// —— everyone else ——
function hackerPose(i, t) {
  if (W_VOID(t)) {
    const z = [-6, -1.5, 3, 7][i], x = SP.x + 10 - (i % 2) * 1.5;
    const p = { x, y: PY, z: SP.z + z, ry: -PI / 2, armL: [-.4, .9], armR: [-.4, .9] };
    if (t < T.kicks[0] - 1.5) { p.look = Math.sin(t * 2 + i) * .3; }
    const k = i < 3 ? T.kicks[i] : null;
    if (k !== null && t >= k) { const u = seg(t, k, k + 1.0); if (u >= 1) return HIDE; p.x += u * 16; p.y += Math.sin(u * PI * .6) * 14 + u * 10; p.lean = -u * 4; p.roll = u * 3; jumpPose(p); }
    if (i === 3) { if (inn(t, T.lastBan, T.lastGone)) { p.roll = Math.sin(t * 18) * .15; p.armL = p.armR = [-2.6, .5]; } if (t >= T.lastGone) return HIDE; }
    return p;
  }
  if (W_RIV(t) && i < 2) {
    const [cx, cz] = CRATES[i], p = { x: cx + (i ? -2.6 : 2.6) * 0, y: TOP, z: cz - 2.8 * (i ? -1 : 1), ry: i ? 0 : PI };
    p.x = cx; p.z = cz + (i ? 2.6 : -2.6);
    p.sit = .55; p.armL = p.armR = [-1.0, .2]; p.look = Math.sin(t * 1.5 + i) * .3;
    const tb = T.gBan[i];
    if (t >= tb - .6) { p.sit = 0; p.y += ss(seg(t, tb - .6, tb - .2)) * 3.2; p.armL = p.armR = [-2.6, .5]; p.roll = Math.sin(t * 18) * .12; }
    if (t < T.scanG) return { ...p, vis: true };
    if (t >= tb + .9) return HIDE;
    return p;
  }
  if (W_BLOCK(t) && i === 0 && inn(t, T.peek, T.peek + 1.4)) {   // one more, peeking from behind the corner tower
    const u = ss(seg(t, T.peek, T.peek + .4)) * (1 - ss(seg(t, T.peek + 1.0, T.peek + 1.4)));
    return { x: -16.8 + u * 1.4, y: TOP, z: 11.2, ry: PI / 2 - .6, lean: .1, armL: [-.3, .2], armR: [-.3, .2] };
  }
  return HIDE;
}
function ironPose(t) {
  if (!W_RIV(t) || t < T.ironIn - .1) return HIDE;
  const p = { x: 12, y: TOP, z: 4, ry: -1.25 };
  const u = seg(t, T.ironIn, T.ironIn + .4); if (u < 1) p.scale = Math.max(.001, u);
  if (inn(t, T.ironIn + .5, T.ironIn + 1.6)) { p.armR = [-2.7, -.2]; p.y += hop(t, T.ironIn + .5, .3, .5); }   // waves hello
  if (inn(t, T.scanI, T.ironOk)) { p.armL = p.armR = [-.4, .8]; }
  if (inn(t, T.ironOk, T.kick)) { p.armL = [-.4, .9]; p.armR = [-2.4, .3]; p.look = .3; }
  if (t >= T.kick) { const v = seg(t, T.kick, T.kick + 1.4); if (v >= 1) return HIDE; p.y += Math.sin(v * PI * .5) * 30; p.x += v * 12; p.roll = v * 6; p.lean = v * 2; p.armL = p.armR = [-2.8, .9]; }
  return p;
}
function monsterPose(t) {
  if (!W_MAZE(t) || t < T.monster - .2 || t >= T.reveal) return HIDE;
  const u = ss(seg(t, T.monster, T.monster + 1.2));
  const p = { x: 10, y: TOP + PLATE, z: lerp(9, .5, u), ry: PI - u * .0, armL: [-1.2, .2], armR: [-1.6, -.2] };
  p.ry = lerp(PI, -PI / 2 + 0.0 + PI, 0); p.ry = u < 1 ? PI : PI + (t > T.monster + 1.4 ? -PI / 2 : 0); if (t > T.monster + 1.2) p.ry = -PI / 2;
  if (u > 0 && u < 1) walk(p, t * .6, 0);
  if (inn(t, T.scanM, T.reveal)) p.roll = Math.sin(t * 30) * .06;
  return p;
}
function revealPose(t) {   // the hacker who was the monster
  if (!W_MAZE(t) || t < T.reveal) return HIDE;
  const p = { x: 10, y: TOP + PLATE, z: .5, ry: -PI / 2, armL: [-1.4, .5], armR: [-1.4, .5] };
  if (inn(t, T.mBan, T.mGone)) { p.roll = Math.sin(t * 18) * .15; }
  if (t >= T.mGone) return HIDE;
  return p;
}
function bossX(t) {   // zooms back and forth across the courtyard
  if (t < T.zoom) return 13;
  if (t < T.stop) { const u = (t - T.zoom) / (T.stop - T.zoom) * 5.5; const ph = u % 1, dir = Math.floor(u) % 2; return dir ? lerp(-13, 13, ss(ph)) : lerp(13, -13, ss(ph)); }
  return lerp(-13, 2, ss(seg(t, T.stop, T.stop + .6)));
}
function bossPose(t) {
  if (!W_BLOCK(t) || t < T.back2 + .4 || t >= T.bossGone) return HIDE;
  const p = { x: bossX(t), y: TOP, z: -2.5, ry: 0, armL: [-.5, .3], armR: [-.5, .3] };
  if (inn(t, T.zoom, T.stop)) { const v = bossX(t + .05) - bossX(t); p.ry = v > 0 ? PI / 2 : -PI / 2; p.lean = .35; walk(p, t * 2, 0); }
  if (t < T.zoom) { p.armL = p.armR = [-2.4, .4]; p.y += hop(t, T.back2 + 1.4, .4, .6); }
  if (inn(t, T.bossHack, T.bossGone)) { p.roll = Math.sin(t * 16) * .08; }
  if (inn(t, T.beams, T.bossGone)) { p.roll = Math.sin(t * 30) * .14; p.armL = p.armR = [-2.6, .6]; }
  return p;
}

// ============ state ============
function state(t0) {
  const t = q(t0), st = shotAt(t0);
  // worlds
  const space = W_SPACE(t0) || W_VOID(t0);
  sky.root.visible = space; sky.space.visible = W_SPACE(t0); sky.void.visible = W_VOID(t0);
  pad.visible = W_SPACE(t0) && t0 >= T.glitch - .4; isle.visible = W_VOID(t0);
  vortex.visible = inn(t0, T.run, T.land); vortex.rotation.z = -t0 * .8;
  spaceLight.intensity = W_SPACE(t0) ? 900 : 0; voidLight.intensity = W_VOID(t0) ? 1400 + (inn(t0, T.surge, T.surge + 1.2) ? 4000 * Math.abs(Math.sin(t0 * 25)) : 0) : 0;
  ships.forEach((s, i) => { const a = shipAt(i, t0); s.root.position.set(a[0], a[1], a[2]); s.root.rotation.set(0, a[3], a[4]); s.root.visible = W_SPACE(t0) && (i === 0 || (t0 >= T.rings - 1 && (i === 1 || t0 < T.glitch - .3))); s.flame.visible = t0 < T.glitch - .3; s.flame.scale.setScalar(.7 + .3 * Math.abs(Math.sin(t0 * 30 + i))); });
  radio.root.visible = inn(t0, T.crackle - .2, T.glitch - .3);
  { const s = ships[0].root.position; radio.root.position.set(s.x + 4.0, s.y + 4.0, s.z); radio.root.rotation.y = PI / 2; radio.scr.material.opacity = inn(t0, T.radio, T.radioEnd) ? .55 + Math.sin(t0 * 20) * .15 : .25 + (hash(Math.floor(t0 * 12)) > .5 ? .2 : 0); radio.ring.rotation.z = t0 * 2; radio.lines.forEach((l, k) => l.scale.x = .3 + .7 * Math.abs(Math.sin(t0 * 9 + k * 1.7))); }
  rings.forEach((r, k) => { const u = (t0 - T.rings - k * .5) / 3.2; r.visible = u > 0 && u < 1 && W_SPACE(t0); const s = ships[0].root.position; r.position.copy(s); r.scale.setScalar(2 + u * 60); r.material.opacity = .8 * (1 - u); });
  pool.visible = W_POOL(t0); arena.visible = W_RIV(t0); maze.visible = W_MAZE(t0);
  set.town.visible = W_BLOCK(t0);
  portal.root.visible = t0 >= T.portal - .2 && W_BLOCK(t0); portal.root.scale.setScalar(Math.max(.001, eo(seg(t0, T.portal - .2, T.portal + .5)))); portal.disk.rotation.z = -t0 * 2;
  // glitches: in space, then in the blocky world
  if (inn(t0, T.glitch, T.flash)) glitch.update(t0, true, V(SP.x, 0, SP.z), 60, 30, seg(t0, T.glitch, T.leap), PY - 6, 30);
  else if (inn(t0, T.glitch2, T.back2 - .3)) glitch.update(t0, true, V(0, 0, 6), 34, 18, seg(t0, T.glitch2, T.restGone), TOP, 16);
  else glitch.update(t0, false);
  // cast
  ['o0', 'o1', 'o2'].forEach((k, i) => owners[i].pose({ ...crewPose(k, t), blink: blink(t, i) }));
  alex.pose({ ...crewPose('alex', t), blink: blink(t, 5) }); steve.pose({ ...crewPose('steve', t), blink: blink(t, 6) }); spider.pose(crewPose('spider', t));
  moo.pose(mooPose(t));
  hackers.forEach((h, i) => h.pose(hackerPose(i, t)));
  iron.pose(ironPose(t)); monster.pose(monsterPose(t)); boss.pose(bossPose(t));
  hackers[2].root.visible = hackers[2].root.visible || false;
  const rv = revealPose(t); if (rv !== HIDE) hackers[3].pose(rv);
  // boss after-images
  ghosts.forEach((g, k) => { const on = inn(t0, T.zoom, T.stop); g.f.root.visible = on; if (on) { const tt = t - (k + 1) * .09; g.f.pose({ ...bossPose(tt), }); g.m.opacity = .32 - k * .09; } });
  // props
  wands.forEach(w => { w.visible = t0 >= T.kicks[0] - .8; w.userData.tip.material.emissiveIntensity = 1.5 + Math.sin(t0 * 8) * .8; });
  crowns.forEach((c, i) => { const u = seg(t0, T.crowns + i * .25, T.crowns + .3 + i * .25); c.visible = t0 >= T.crowns + i * .25 && t0 < T.back; c.scale.setScalar(Math.max(.001, u < 1 ? eo(u) * 1.3 : 1)); });
  blasters.forEach(b => { b.visible = W_RIV(t0); });
  wave.visible = inn(t0, T.waveUp, T.waveGone);
  if (wave.visible) { const u = eo(seg(t0, T.waveUp, T.waveUp + .8)); wave.position.set(-17 + Math.sin(t0 * 2) * .4, WY - .4, 0); wave.scale.set(1.5, Math.max(.01, u) * 1.5 * (1 + .06 * Math.sin(t0 * 5)), 1); wave.rotation.z = inn(t0, T.waveBan, T.waveGone) ? Math.sin(t0 * 20) * .04 : 0; }
  waveEyes.forEach(e => { e.visible = t0 >= T.waveHack; e.scale.y = blink(t, 3) ? .15 : 1; });
  // bans
  const banAt = (b, on, pos, s = 2.2, t1 = 0) => { b.visible = on; if (on) { b.position.copy(pos); b.rotation.y = 0; b.lookAt(camera.position); b.scale.setScalar(s * eo(seg(t0, t1, t1 + .3)) + .001); } };
  const hp = (f, dy = 4.2) => f.root.position.clone().add(V(0, dy, 0));
  if (inn(t0, T.lastBan, T.lastGone + .3)) banAt(bans[0], true, hp(hackers[3]), 2.2, T.lastBan);
  else if (inn(t0, T.waveBan, T.waveGone + .3)) banAt(bans[0], true, V(-13, WY + 5, 0), 3.4, T.waveBan);
  else if (inn(t0, T.gBan[0], T.gBan[0] + 1.0)) banAt(bans[0], true, hp(hackers[0], 4.6), 2.2, T.gBan[0]);
  else if (inn(t0, T.mBan, T.mGone + .3)) banAt(bans[0], true, V(10, TOP + 5, .5), 2.4, T.mBan);
  else banAt(bans[0], false);
  if (inn(t0, T.gBan[1], T.gBan[1] + 1.0)) banAt(bans[1], true, hp(hackers[1], 4.6), 2.2, T.gBan[1]); else banAt(bans[1], false);
  // tags (floating icons)
  const tagAt = (n, on, pos) => { const tg = TAGS[n]; tg.visible = on; if (on) { tg.position.copy(pos); tg.scale.setScalar(2.6); } };
  const crewF = [alex, spider, steve];
  // pool: each player checked
  [0, 1, 2, 3].forEach(i => { const ts = T.scanP + .6 + i * .65; tagAt('c' + i, inn(t0, ts, T.waveUp), i < 3 ? hp(crewF[i], 9) : moo.root.position.clone().add(V(0, 6.5, 0))); });
  tagAt('c4', inn(t0, T.ironOk, T.kick), hp(iron, 9));
  tagAt('b0', inn(t0, T.waveHack, T.waveGone), V(-14, WY + 11, 0));
  tagAt('b1', inn(t0, T.scanG + .8, T.gBan[1] + .6), RACK[1].getWorldPosition(V()).add(V(0, 3.5, 0)));
  tagAt('b2', inn(t0, T.scanG + 1.2, T.gBan[1] + .6) || inn(t0, T.reveal, T.mGone) || inn(t0, T.bossHack, T.bossGone), inn(t0, T.reveal, T.mGone) ? V(10, TOP + 9.5, .5) : inn(t0, T.bossHack, T.bossGone) ? hp(boss, 19) : RACK[3].getWorldPosition(V()).add(V(0, 3.5, 0)));
  ['q0', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6'].forEach((n, i) => tagAt(n, inn(t0, T.sitUp + 1.0 + i * .2, T.blocky - .2), [alex, spider, steve, moo, owners[0], owners[1], owners[2]][i].root.position.clone().add(V(0, i === 3 ? 6 : 8.5, 0))));
  // scanner beams: wands to target
  const wandTip = o => { o.root.updateMatrixWorld(true); return o.arms[1].hand.getWorldPosition(V()); };
  const beamTo = (k, on, t1, dur, from, to) => beams[k].update(t0, on ? t1 : -9, on ? dur : 0, from, to);
  const tgtW = (on, t1, dur, to, list = [0, 1, 2]) => list.forEach(i => beamTo(i, on, t1, dur, wandTip(owners[i]), to));
  for (const b of beams) b.update(t0, -9, 0, V(), V());
  if (inn(t0, T.kicks[0] - .5, T.lastGone)) { const k = T.kicks.findIndex(x => t0 < x + .3); const i = k < 0 ? 3 : k; const tt = i < 3 ? T.kicks[i] - .5 : T.lastBan - .5; beamTo(0, true, tt, .9, wandTip(owners[Math.min(i, 2)]), hp(hackers[i], 4)); }
  else if (inn(t0, T.scanW, T.waveBan + .4)) tgtW(true, T.scanW, T.waveBan + .4 - T.scanW, V(-15, WY + 2.5, 0));
  else if (inn(t0, T.gBan[0] - .3, T.gBan[1] + .4)) { beamTo(0, true, T.gBan[0] - .3, 1.2, wandTip(owners[0]), hp(hackers[0], 4)); beamTo(2, true, T.gBan[1] - .3, 1.2, wandTip(owners[2]), hp(hackers[1], 4)); }
  else if (inn(t0, T.scanI, T.ironOk)) tgtW(true, T.scanI, T.ironOk - T.scanI, hp(iron, 4));
  else if (inn(t0, T.scanM, T.reveal + .3)) tgtW(true, T.scanM, T.reveal + .3 - T.scanM, V(10, TOP + 6, .5));
  else if (inn(t0, T.scanB, T.bossHack + .4)) tgtW(true, T.scanB, T.bossHack + .4 - T.scanB, hp(boss, 9));
  else if (inn(t0, T.beams, T.bossGone)) { tgtW(true, T.beams, T.bossGone - T.beams, hp(boss, 8)); [alex, spider, steve].forEach((f, i) => beamTo(3 + i, true, T.beams, T.bossGone - T.beams, wandTip(f), hp(boss, 8))); }
  // lightning surge
  bolts.forEach((b, i) => { const on = inn(t0, T.surge + i * .12, T.surge + 1.2) && hash(Math.floor(t0 * 12) + i) > .35; b.visible = on; if (on) b.position.set(SP.x - 12 + i * 5, PY + 26, SP.z - 6 + (i % 3) * 6); });
  // backrooms lamps flicker
  lamps.forEach((l, k) => l.material.emissiveIntensity = (k === 3 && inn(t0, T.monster - .6, T.reveal)) ? (hash(Math.floor(t0 * 12)) > .4 ? 2.4 : .2) : 2.4);
  mazeLights.forEach(l => l.intensity = W_MAZE(t0) ? 90 : 0); mazeHemi.intensity = W_MAZE(t0) ? .35 : 0;
  // blocky sky darkens with the glitches; the end is calm
  setDusk(set, scene, W_BLOCK(t0) ? (inn(t0, T.glitch2, T.back2) ? .9 : 0) : 0);
  confetti.update(t0, T.bossGone, inn(t0, T.bossGone, T.peek));
  puffs.update(t);
  return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  T.kicks.forEach((k, i) => pf(k, V(SP.x + 10 - (i % 2) * 1.5, PY + 1, SP.z + [-6, -1.5, 3][i]), 10, '#c06bff', .8));
  pf(T.lastGone, V(SP.x + 8.5, PY + 2, SP.z + 7), 16, '#ff4f4f', 1);
  pf(T.waveGone, V(-16, WY + 2, 0), 24, '#bfe8ff', 1.6);
  pf(T.fizz[0] + .1, V(-6, TOP + 6, 4), 8, '#9a9a9a', .6); pf(T.fizz[1] + .1, V(6, TOP + 6, 4), 8, '#9a9a9a', .6);
  T.gBan.forEach((b, i) => pf(b + .9, V(CRATES[i][0], TOP + 4, CRATES[i][1] + (i ? 2.6 : -2.6)), 14, '#ff4f4f', 1));
  pf(T.ironIn, V(12, TOP + 2, 4), 14, '#c06bff', .9); pf(T.kick, V(12, TOP + 1, 4), 10, '#e8e8e8', .8);
  pf(T.reveal, V(10, TOP + 6, .5), 20, '#d8d2bc', 1.3); pf(T.mGone, V(10, TOP + 3, .5), 16, '#ff4f4f', 1);
  for (const [k, tg] of [['alex', T.alexGone], ['spider', T.spiderGone]]) pf(tg, V(k === 'alex' ? -6 : -3, TOP + 3, 13.5), 14, '#2affff', .8);
  for (const x of [0, 3, 6, 9, -9]) pf(T.restGone, V(x, TOP + 3, 13.5), 8, '#ff2aff', .7);
  pf(T.bossGone, V(2, TOP + 8, -1), 40, '#5a5f66', 2.2);
}

// ============ camera ============
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 40, focus = null, aper = 300, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const S = (x, y, z) => V(SP.x + x, SP.y + y, SP.z + z);
  const sh0 = ships[0].root.position;
  switch (name) {
    case 'open': { const w = eio(seg(t, .5, 7.5)); pos = sh0.clone().add(V(-40, 22, 60).lerp(V(-14, 9, 30), w)); look = sh0.clone().add(V(4, 1, 0)); fov = 40; focus = sh0.clone(); aper = 60; span = 60; break; }
    case 'drift': pos = sh0.clone().add(L(V(30, 6, 26), V(22, 4, 22))); look = sh0.clone().add(V(-4, 2, -6)); fov = 44; focus = sh0.clone(); aper = 80; span = 60; break;
    case 'cockpit': pos = sh0.clone().add(L(V(17, 8.5, 6), V(16, 8.3, 5.5))); look = sh0.clone().add(V(3, 6.4, 0)); fov = 30; focus = sh0.clone().add(V(3, 6.6, 0)); aper = 300; span = 30; break;
    case 'radio': pos = sh0.clone().add(L(V(13, 7.5, -8), V(12, 7.5, -7.5))); look = sh0.clone().add(V(4, 6.6, 0)); fov = 32; focus = sh0.clone().add(V(4, 6.8, 0)); aper = 300; span = 30; break;
    case 'fleet': pos = sh0.clone().add(L(V(-10, 26, 70), V(-4, 24, 66))); look = sh0.clone().add(V(20, -2, -20)); fov = 48; focus = sh0.clone(); aper = 40; span = 90; break;
    case 'glitch': pos = L(S(-30, 12, 28), S(-28, 13, 26)); look = S(0, -6, 0); fov = 46; focus = S(-2, -8, 0); aper = 120; span = 50; shake = .15; break;
    case 'jump': { const v = seg(t, T.leap, T.flash); pos = L(S(10, 4, 36), S(14, -2, 34)); look = S(14, -9 - v * 16, 0); fov = 50; focus = S(14, -10 - v * 10, 0); aper = 80; span = 60; break; }
    case 'surge': pos = L(S(26, 16, 26), S(24, 15, 24)); look = S(-4, -4, 0); fov = 50; focus = S(-5, -6, 0); aper = 100; span = 50; shake = inn(t, T.surge, T.surge + 1) ? .3 : 0; break;
    case 'crowns': pos = L(S(-20, 0, 16), S(-19, -.5, 15)); look = S(-4, -5, 0); fov = 46; focus = S(-3, -5, 0); aper = 200; span = 40; break;
    case 'kick': pos = L(S(-16, 6, 20), S(-15, 6, 19)); look = S(4, -4, 0); fov = 48; focus = S(6, -5, 0); aper = 120; span = 50; break;
    case 'lastban': { const h = hackers[3].root.position; pos = h.clone().add(L(V(-14, 6, 16), V(-13, 6, 15))); look = h.clone().add(V(0, 4, 0)); fov = 44; focus = look.clone(); aper = 250; span = 40; break; }
    case 'pool': pos = L(V(46, 28, 40), V(42, 26, 38)); look = V(4, 2, 0); fov = 44; focus = V(8, 3, 0); aper = 100; span = 60; break;
    case 'wave': pos = L(V(-2, 12, 30), V(-3, 12, 29)); look = V(-13, 4, 0); fov = 46; focus = V(-14, 4, 0); aper = 150; span = 55; break;
    case 'wavehack': pos = L(V(-4, 7, 14), V(-4.5, 7, 13.5)); look = V(-14, 4, 0); fov = 44; focus = V(-15, 4, 0); aper = 250; span = 45; shake = inn(t, T.waveHack, T.waveHack + .5) ? .25 : 0; break;
    case 'rivals': pos = L(V(0, 15, -30), V(0, 14, -27)); look = V(0, 4, 5); fov = 46; focus = V(0, 4, 6); aper = 120; span = 55; break;
    case 'weapons': pos = L(V(0, 16, -22), V(1, 16, -21)); look = V(0, 3, 0); fov = 50; focus = V(0, 3, -5); aper = 150; span = 45; break;
    case 'ironin': pos = L(V(2, 14, 14), V(2.5, 14, 13.5)); look = V(12, 5, 4); fov = 44; focus = V(12, 5, 4); aper = 250; span = 45; break;
    case 'ironkick': { const ip = iron.root.position; pos = V(22, 12, 26).lerp(V(21, 12, 25), u); look = t >= T.kick ? ip.clone().add(V(0, 4, 0)) : V(10, 5, 4); fov = 50; focus = V(10, 5, 4); aper = 150; span = 50; break; }
    case 'maze': pos = L(V(6, 6, 0), V(4, 6, 0)); look = V(-12, 4, 0); fov = 50; focus = V(-6, 4, 0); aper = 150; span = 40; break;
    case 'corner': pos = V(-1, 8, -3.6); look = L(V(9, 6.5, 4), V(10, 7.5, 2.5)); fov = 44; focus = V(10, 6, 2); aper = 200; span = 40; shake = inn(t, T.monster + .8, T.monster + 1.2) ? .15 : 0; break;
    case 'disguise': pos = V(-1, 6.4, -2.6); look = V(10, 6, .5); fov = 50; focus = V(10, 5, .5); aper = 250; span = 35; break;
    case 'wake': pos = L(V(-20, 9, -30), V(-20, 8.5, -32)); look = V(-22, 2.5, -56); fov = 50; focus = V(-21, 3, -56); aper = 150; span = 45; break;
    case 'blocky': { const w = eio(u); pos = V(-60, 48, 70).lerp(V(-30, 18, 42), w); look = V(0, 3, 2); fov = 42; focus = V(0, 3, 6); aper = 80; span = 60; break; }
    case 'glitch2': pos = L(V(3, 9, 36), V(3, 9, 34)); look = V(3, 4, 12); fov = 50; focus = V(0, 4, 13); aper = 120; span = 50; shake = .12; break;
    case 'altf4': pos = L(V(-6, 7.5, 27), V(-6, 7.4, 26)); look = V(-6, 5, 13); fov = 38; focus = V(-6, 5, 13); aper = 300; span = 35; break;
    case 'ctrlw': pos = L(V(-3, 7.5, 27), V(-3, 7.4, 26)); look = V(-3, 5, 14); fov = 38; focus = V(-3, 5, 14); aper = 300; span = 35; break;
    case 'esc': pos = L(V(3, 12, 40), V(3, 12, 37)); look = V(3, 4, 13); fov = 50; focus = V(0, 4, 13); aper = 120; span = 50; shake = inn(t, T.shatter, T.shatter + .8) ? .35 : .1; break;
    case 'arena': pos = L(V(0, 22, 30), V(0, 21, 28)); look = V(0, 3, -1); fov = 50; focus = V(0, 3, 2); aper = 100; span = 50; break;
    case 'zoom': pos = V(0, 20, 30); look = V(bossX(t) * .35, 6, -2); fov = 50; focus = V(0, 5, 0); aper = 120; span = 45; shake = .1; break;
    case 'reveal': { const b = boss.root.position; pos = b.clone().add(L(V(-4, 13, 24), V(-3, 13, 23))); look = b.clone().add(V(0, 11, 0)); fov = 42; focus = look.clone(); aper = 250; span = 45; break; }
    case 'beat': pos = L(V(-8, 18, 26), V(-7, 18, 24)); look = V(1, 6, -2); fov = 48; focus = V(1, 6, 1); aper = 120; span = 50; shake = inn(t, T.bossGone, T.bossGone + .6) ? .35 : 0; break;
    case 'peek': pos = L(V(6, 9, 30), V(4, 9, 29)); look = V(-8, 4, 9); fov = 46; focus = V(-10, 4, 10); aper = 120; span = 50; break;
    case 'portal': pos = L(V(10, 16, 22), V(9, 16, 21)); look = V(0, 5, -5); fov = 48; focus = V(0, 5, -3); aper = 120; span = 50; break;
    default: { const w = name === 'endcard' ? 1 : eio(seg(t, T.dive + 2, T.end)); pos = V(9, 16, 21).lerp(V(0, 12, 18), w); look = V(0, 5.6, -6); fov = 48; focus = V(0, 5.6, -6); aper = 120; span = 50; }
  }
  if (shake > 0) { const fr = Math.floor(t * 24); pos.add(V(hash(fr) - .5, hash(fr + 99) - .5, 0).multiplyScalar(shake * .9)); }
  camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  const k = set.key, fc = focus || look;
  k.target.position.copy(fc); k.position.copy(fc).add(V(-60, 110, 50)); k.target.updateMatrixWorld();
  Object.assign(k.shadow.camera, { left: -span, right: span, top: span, bottom: -span }); k.shadow.camera.updateProjectionMatrix();
  post.dof.focus = camera.position.distanceTo(fc); post.dof.aper = aper; post.dof.maxCoc = 16;
}

// ============ 2D layer ============
const ov = document.getElementById('ov'), g = ov.getContext('2d');
let DURS = {};
try { const r = await fetch('voices/dur.json'); if (r.ok) DURS = await r.json(); } catch (e) { }
const voDur = v => DURS[v.id] ?? v.text.length * .065;
function brickIcon(x, y, s = 1, col = '#f2cd37') {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.roundRect(0, 8, 58, 26, 5); g.fill();
  g.beginPath(); g.roundRect(7, 0, 18, 10, 3); g.roundRect(33, 0, 18, 10, 3); g.fill(); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 28, 58, 6); g.restore();
}
function wrap(text, maxW) { const words = text.split(' '), lines = []; let cur = ''; for (const w of words) { const s = cur ? cur + ' ' + w : w; if (g.measureText(s).width > maxW && cur) { lines.push(cur); cur = w; } else cur = s; } lines.push(cur); return lines; }
function pill(text, yBottom, radio) {
  g.font = '600 46px Fredoka'; const lines = wrap(text, 1300), tw = Math.max(...lines.map(l => g.measureText(l).width)), pw = tw + 150, ph = 30 + lines.length * 56, x = (W - pw) / 2, y = yBottom - ph;
  g.fillStyle = radio ? 'rgba(10,40,48,.78)' : 'rgba(18,20,26,.62)'; g.beginPath(); g.roundRect(x, y, pw, ph, 40); g.fill();
  if (radio) { g.strokeStyle = '#7ff0ff'; g.lineWidth = 4; g.stroke(); }
  brickIcon(x + 30, y + ph / 2 - 17, 1, radio ? '#7ff0ff' : '#f2cd37');
  g.fillStyle = radio ? '#c8fbff' : '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; lines.forEach((l, i) => g.fillText(l, x + 110, y + 15 + 28 + i * 56));
}
function stamp(t, t0, t1, text, col, w, y = 250) {
  if (!inn(t, t0, t1)) return;
  const u = seg(q(t), t0, t0 + .2), s = u < 1 ? 2.2 - 1.2 * u : 1, a = 1 - seg(t, t1 - .4, t1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, y); g.rotate(-.1); g.scale(s, s);
  g.lineWidth = 12; g.strokeStyle = col; g.beginPath(); g.roundRect(-w / 2, -95, w, 190, 30); g.stroke();
  g.fillStyle = col; g.font = '700 120px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 8); g.restore();
}
function burst(t, t0, x, y, text, fill = '#ffd23a', d = .75) {
  const u = seg(q(t), t0, t0 + d); if (u <= 0 || u >= 1) return;
  const s = u < .2 ? .4 + 3 * u : 1, a = 1 - seg(u, .75, 1);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(-.15 + hash(t0) * .3); g.scale(s, s);
  g.fillStyle = fill; g.strokeStyle = '#1b1b22'; g.lineWidth = 8; g.beginPath();
  for (let k = 0; k < 24; k++) { const r = k % 2 ? 86 : 150, an = k / 24 * PI * 2; g.lineTo(Math.cos(an) * r * 1.25, Math.sin(an) * r * .85); }
  g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#e4231b'; g.font = '700 80px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#fff'; g.strokeText(text, 0, 6); g.fillText(text, 0, 6); g.restore();
}
function badge(t, t0, t1, l1, l2, col, wavef) {   // game-style notice in the top right
  if (!inn(t, t0, t1)) return;
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .3, t1));
  g.save(); g.globalAlpha = a; const x = W - 640, y = 60, h = wavef ? 170 : 124;
  g.fillStyle = 'rgba(18,20,26,.78)'; g.beginPath(); g.roundRect(x, y, 570, h, 26); g.fill();
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = col; g.font = '700 28px Fredoka'; g.fillText(l1, x + 34, y + 38);
  g.fillStyle = '#fff'; g.font = '600 40px Fredoka'; g.fillText(l2, x + 34, y + 82);
  if (wavef) { g.fillStyle = col; for (let k = 0; k < 34; k++) { const hh = 6 + Math.abs(Math.sin(t * 13 + k * .9) * Math.sin(t * 3.1 + k * .37)) * 34; g.fillRect(x + 34 + k * 15, y + 136 - hh / 2, 9, hh); } }
  g.restore();
}
function keycaps(t, t0, keys, t1) {   // big keyboard keys pressed one by one
  if (!inn(t, t0 - .2, t1)) return;
  const a = seg(t, t0 - .2, t0) * (1 - seg(t, t1 - .3, t1));
  g.save(); g.globalAlpha = a; g.font = '700 64px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const ws = keys.map(([k]) => Math.max(150, g.measureText(k).width + 80)), gap = 70, tot = ws.reduce((a, b) => a + b, 0) + gap * (keys.length - 1);
  let x = W / 2 - tot / 2; const y = 330;
  keys.forEach(([k, tk], i) => {
    const down = t >= tk && t < tk + .35, dy = down ? 10 : 0, lit = t >= tk;
    g.fillStyle = '#5a5f66'; g.beginPath(); g.roundRect(x, y - 70 + 14, ws[i], 140, 22); g.fill();
    g.fillStyle = lit ? '#7ff0ff' : '#f4f4f1'; g.beginPath(); g.roundRect(x, y - 70 + dy, ws[i], 128, 22); g.fill();
    g.fillStyle = '#1b1b22'; g.fillText(k, x + ws[i] / 2, y - 6 + dy);
    if (i < keys.length - 1) { g.fillStyle = '#fff'; g.lineWidth = 8; g.strokeStyle = '#1b1b22'; g.strokeText('+', x + ws[i] + gap / 2, y); g.fillText('+', x + ws[i] + gap / 2, y); }
    x += ws[i] + gap;
  });
  g.restore();
}
function glitchBars(t, amt) {
  if (amt <= 0) return; const fr = Math.floor(t * 12);
  g.save();
  for (let k = 0; k < 9; k++) { if (hash(fr * 3 + k) > amt) continue; const y = hash(fr + k * 7) * H, h = 6 + hash(fr * 5 + k) * 36; g.globalAlpha = .45; g.fillStyle = ['#ff2aff', '#2affff', '#ff2a6a', '#111114'][k % 4]; g.fillRect(hash(k + fr) * 300 - 150, y, W, h); }
  g.restore();
}
function crack(t, t0) {   // the sky shatters like glass
  const u = seg(t, t0, t0 + 2.0); if (u <= 0 || u >= 1) return;
  g.save(); g.globalAlpha = 1 - seg(u, .7, 1); g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.translate(W * .62, H * .28);
  for (let k = 0; k < 14; k++) { let x = 0, y = 0; g.beginPath(); g.moveTo(0, 0); const a = k / 14 * PI * 2; for (let s = 1; s < 6; s++) { x += Math.cos(a + (hash(k * 9 + s) - .5)) * 70; y += Math.sin(a + (hash(k * 7 + s) - .5)) * 70; g.lineTo(x, y); } g.stroke(); }
  g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ff5a3c'; g.fillText('SEASON 7', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(104 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  // glitch bars and flashes
  glitchBars(t, inn(t, T.glitch, T.flash) ? .25 + .5 * seg(t, T.glitch, T.leap) : inn(t, T.glitch2, T.back2 - .3) ? .2 + .5 * seg(t, T.glitch2, T.restGone) : (inn(t, T.surge, T.surge + 1.2) ? .3 : 0));
  crack(t, T.shatter);
  const flash = (t0, d) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(255,255,255,${(1 - u) * .95})`; g.fillRect(0, 0, W, H); } };
  flash(T.flash, .9); flash(T.surge, .5); flash(T.wakeFlash, 1.1); flash(T.bossGone, .4);
  if (inn(t, T.flash - .5, T.flash)) { g.fillStyle = `rgba(255,255,255,${seg(t, T.flash - .5, T.flash)})`; g.fillRect(0, 0, W, H); }
  if (inn(t, T.wakeFlash - .6, T.wakeFlash)) { g.fillStyle = `rgba(255,255,255,${seg(t, T.wakeFlash - .6, T.wakeFlash)})`; g.fillRect(0, 0, W, H); }
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(v.text, H - 70, v.id === 'v04'); }
  if (t >= T.title[0] && t < T.title[1]) {
    const u = seg(q(t), T.title[0], T.title[0] + .25), s = u < 1 ? .6 + .5 * Math.sin(u * PI * .75) : 1, a = 1 - seg(t, T.title[1] - .3, T.title[1]);
    g.save(); g.globalAlpha = a; g.translate(W / 2, 240); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(18,20,26,.55)'; g.beginPath(); g.roundRect(-640, -175, 1280, 330, 40); g.fill();
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 26; g.shadowOffsetY = 6;
    titleBlock(0, 1);
    g.shadowBlur = 0; g.shadowOffsetY = 0; g.font = '600 36px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, 116); g.restore();
  }
  const ch = CHAPTERS.find(c => t >= c[0] && t < c[0] + 3.2);
  if (ch) {
    const u = seg(q(t), ch[0], ch[0] + .25), a = 1 - seg(t, ch[0] + 2.8, ch[0] + 3.2), dx = (1 - eo(u)) * -500;
    g.save(); g.globalAlpha = a; g.translate(70 + dx, 70);
    g.font = '700 30px Fredoka'; const w1 = g.measureText(ch[1]).width; g.font = '600 44px Fredoka'; const w2 = g.measureText(ch[2]).width;
    g.fillStyle = 'rgba(18,20,26,.66)'; g.beginPath(); g.roundRect(0, 0, Math.max(w1, w2) + 120, 124, 26); g.fill();
    brickIcon(26, 26, .8, '#c91a09');
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f2cd37'; g.font = '700 30px Fredoka'; g.fillText(ch[1], 90, 40);
    g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(ch[2], 90, 88); g.restore();
  }
  badge(t, T.crackle, T.radio, 'RADIO', 'krrrsh... krrsh...', '#7ff0ff', true);
  badge(t, T.radio, T.radioEnd, 'INCOMING TRANSMISSION', 'Dave Bazucki', '#7ff0ff', true);
  badge(t, T.crowns, T.crowns + 3.4, 'SYSTEM SURGE', 'Everyone is an admin!', '#f2cd37');
  badge(t, T.kick + .2, T.back - .2, 'SERVER MESSAGE', 'Iron Man was kicked', '#ff7a6a');
  T.kicks.forEach(k => burst(t, k + .1, 1240, 330, 'KICKED!', '#d9a6ff'));
  burst(t, T.fizz[0] + .1, 700, 360, 'ERROR!', '#cfcfcf'); burst(t, T.fizz[1] + .1, 1220, 360, 'ERROR!', '#cfcfcf');
  burst(t, T.monster + .9, 1240, 330, 'EEK!', '#ffe14a');
  burst(t, T.alexGone, 760, 360, 'POOF!', '#9ff6ff'); burst(t, T.spiderGone, 1160, 360, 'POOF!', '#9ff6ff');
  burst(t, T.ironIn, 1260, 320, 'HI!', '#ffd23a');
  stamp(t, T.crowns + .2, T.crowns + 3.2, 'ADMIN POWERS!', '#f2a81d', 1060);
  stamp(t, T.lastBan + .3, T.lastGone + 1.0, 'BANNED!', '#e4231b', 760);
  stamp(t, T.waveHack + .2, T.waveGone + .6, 'THE WAVE IS A HACKER!', '#e4231b', 1460);
  stamp(t, T.gBan[0] + .2, T.gBan[1] + 1.4, 'BANNED!', '#e4231b', 760);
  stamp(t, T.ironOk, T.kick - .1, 'NOT A HACKER', '#2fbf4a', 1060);
  stamp(t, T.reveal + .1, T.mBan + .3, 'HACKER!', '#e4231b', 760);
  stamp(t, T.mBan + .3, T.wakeFlash - .6, 'BANNED!', '#e4231b', 760);
  stamp(t, T.bossHack, T.beams - .1, 'THE BOSS IS A HACKER!', '#e4231b', 1460);
  stamp(t, T.bossGone + .1, T.cheer + 1.8, 'BOSS DEFEATED!', '#2fbf4a', 1180);
  stamp(t, T.dive + 2.6, T.end, 'TO BE CONTINUED...', '#ff9a2a', 1280, 230);
  keycaps(t, T.altf4, [['ALT', T.altf4], ['F4', T.altf4 + .3]], T.alexGone + .8);
  keycaps(t, T.ctrlw, [['CTRL', T.ctrlw], ['W', T.ctrlw + .3]], T.spiderGone + .8);
  keycaps(t, T.esc[0], [['ESC', T.esc[0]], ['L', T.esc[1]], ['ENTER', T.esc[2]]], T.restGone + .8);
  if (inn(t, T.zoom, T.stop)) { g.save(); g.globalAlpha = .5; g.strokeStyle = '#fff'; g.lineWidth = 6; for (let k = 0; k < 10; k++) { const y = 200 + hash(Math.floor(t * 12) + k) * 600, x = hash(k * 3 + Math.floor(t * 12)) * W; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 260, y); g.stroke(); } g.restore(); }
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('To be continued in season 8!', 0, H / 2 + 166);
    g.font = '400 22px Fredoka'; g.fillStyle = 'rgba(255,255,255,.72)'; CREDITS.forEach((c, i) => g.fillText(c, 0, H - 92 + i * 32));
    g.restore();
  }
}
function render(t0) {
  const st = state(t0);
  cam(t0, st);
  post.composer.render();
  if (QS.has('nohud')) g.clearRect(0, 0, W, H); else hud(t0);
}

// ============ sound events (for mix.py) ============
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0]));
  A('ship', 0.5, { d: 15.5, v: .35 });
  A('crack', T.crackle, { d: 1.6 }); A('crack', T.radio - .3, { d: .5 }); A('alarm', T.radio - .2, { d: .9, v: .4 });
  A('zap', T.rings, { d: .6 }); A('zap', T.rings + .5, { d: .6 }); A('zap', T.rings + 1.0, { d: .6 });
  A('wobble', T.glitch, { d: 4.2 }); A('crack', T.glitch + 1, { d: 1.0 }); A('march', T.run, { d: .9 }); A('whoosh', T.leap, { v: 1 }); A('fall', T.leap + .3); A('wind', T.leap, { d: 2.4 }); A('suck', T.flash - 1.2, { d: 1.2 });
  A('thud', T.land + .6); A('boom', T.surge); A('zap', T.surge, { d: 1.2 }); A('power', T.surge + .2, { d: 1.6 });
  [0, 1, 2].forEach(i => A('ding', T.crowns + i * .25)); A('shimmer', T.crowns); A('cheer', T.crowns + 1.6, { d: 1.8, v: .5 });
  T.kicks.forEach(k => { A('beam', k - .5, { d: .6 }); A('boing', k); A('whoosh', k + .1, { v: .6 }); });
  A('beam', T.lastBan - .5, { d: .6 }); A('stamp', T.lastBan); A('zap', T.lastBan + .1, { d: .8 }); A('pop', T.lastGone); A('cheer', T.lastGone + .1, { d: 1.2, v: .4 });
  A('power', T.scanP, { d: 1.0, v: .5 }); [0, 1, 2, 3].forEach(i => A('ding', T.scanP + .6 + i * .65, { v: .5 }));
  A('wave', T.waveUp); A('beam', T.scanW, { d: T.waveBan - T.scanW }); A('sting', T.waveHack); A('alarm', T.waveHack + .2, { d: 1.2 }); A('stamp', T.waveBan); A('splash', T.waveGone); A('cheer', T.waveGone + .1, { d: 1, v: .4 });
  A('pop', T.fizz[0]); A('sad', T.fizz[0] + .1, { v: .5 }); A('pop', T.fizz[1]); A('splat', T.fizz[1] + .1);
  A('power', T.scanG, { d: 1.2, v: .5 }); A('alarm', T.scanG + .8, { d: 1.0 }); T.gBan.forEach(b => { A('beam', b - .3, { d: .5 }); A('stamp', b); A('pop', b + .9); });
  A('magic', T.ironIn); A('beam', T.scanI, { d: T.ironOk - T.scanI }); A('ding', T.ironOk); A('boing', T.kick); A('whoosh', T.kick + .1);
  A('creep', T.back, { d: T.wakeFlash - T.back }); A('buzz', T.back + 1); A('buzz', T.monster - .5); A('sting', T.monster + .8); A('groan', T.monster + 1.0);
  A('beam', T.scanM, { d: T.reveal + .3 - T.scanM }); A('pop', T.reveal); A('alarm', T.reveal + .1, { d: 1 }); A('stamp', T.mBan); A('pop', T.mGone);
  A('shimmer', T.wakeFlash - .6); A('rumble', T.sitUp - .2, { d: .6 });
  A('wobble', T.glitch2, { d: T.back2 - T.glitch2 - .4 });
  A('click', T.altf4, { pitch: 1.3 }); A('click', T.altf4 + .3, { pitch: 1.3 }); A('suck', T.alexGone, { d: .5 });
  A('click', T.ctrlw, { pitch: 1.3 }); A('click', T.ctrlw + .3, { pitch: 1.3 }); A('suck', T.spiderGone, { d: .5 });
  T.esc.forEach(e => A('click', e, { pitch: 1.3 })); A('crack', T.shatter, { d: 1.2 }); A('crash', T.shatter + .2); A('suck', T.restGone, { d: .6 });
  A('magic', T.back2); A('stomp', T.back2 + 1.2, { d: 1.6 }); A('roar', T.back2 + 1.4);
  for (let k = 0; k < 6; k++) A('whoosh', T.zoom + k * (T.stop - T.zoom) / 5.5, { v: .8 });
  A('thud', T.stop + .5); A('beam', T.scanB, { d: T.bossHack + .4 - T.scanB }); A('sting', T.bossHack); A('alarm', T.bossHack + .1, { d: 1.2 });
  A('beam', T.beams, { d: T.bossGone - T.beams }); A('boom', T.bossGone); A('crash', T.bossGone + .1); A('cheer', T.cheer, { d: 3 }); A('firework', T.bossGone + .2, { v: .5 });
  A('sting', T.peek + .1, { v: .4 }); A('magic', T.portal); A('march', T.dive - .3, { d: 1.4 }); for (let i = 0; i < 7; i++) A('whoosh', T.dive + i * .18 + 1.0, { v: .4 });
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
