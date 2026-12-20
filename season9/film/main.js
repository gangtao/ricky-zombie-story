// The Epic Gaming Day — season 9 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow, makeSword } from './figs.js';
import { makeStars, makeAura } from './figs2.js';
import { makeCrown, makeTag, makeConfetti } from './figs3.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeArch } from './figs6.js';
import { makeAstronaut, makeSky, makeIsland } from './figs7.js';
import { OWNER_RED, RED_PLAYER } from './figs8.js';
import { NETHER, makeSnake, makeMoo, makeFish, makeRod, makeLine, makeBobber, makeBed, makeDiamond, makeRing, makeSlime } from './figs9.js';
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
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

// ============ worlds ============
const W_FISH = t => t < T.bed, W_BED = t => inn(t, T.bed, T.ring), W_RING = t => inn(t, T.ring, T.splash), W_SPLASH = t => inn(t, T.splash, T.home), W_HOME = t => t >= T.home;
const WY = TOP + 1.0;
const wtex = (rx, ry) => canvasTex(256, 256, (x) => { x.fillStyle = '#2f9fe0'; x.fillRect(0, 0, 256, 256); x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = 5; for (let k = 0; k < 8; k++) { x.beginPath(); for (let i = 0; i <= 256; i += 8) x.lineTo(i, k * 32 + 10 + Math.sin(i / 20 + k) * 6); x.stroke(); } });
const waterMat = (rx, ry) => { const t = wtex(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return new THREE.MeshPhysicalMaterial({ map: t, transparent: true, opacity: .86, roughness: .08, clearcoat: 1 }); };

// —— FishyMon: a pond in front, the bank behind ——
const fishW = new THREE.Group(); scene.add(fishW);
const fw = (m, x, y, z, ry = 0) => { m.position.set(x, y, z); m.rotation.y = ry; fishW.add(m); sh(m); return m; };
const pond = new THREE.Mesh(new THREE.PlaneGeometry(52, 19.5), waterMat(6, 3)); pond.rotation.x = -PI / 2; pond.position.set(0, WY, 9.75); fishW.add(pond);
for (let x = -26; x < 26; x += 4) { fw(brick(4, 1, x % 8 ? '#a0a5a9' : '#8f9497'), x + 2, TOP, 19.6); fw(brick(4, 1, x % 8 ? '#6c6e68' : '#8f9497', { h: PLATE * 2 }), x + 2, TOP, -.2); }
for (const sx of [-1, 1]) for (let z = 0; z < 20; z += 4) fw(brick(1, 4, '#a0a5a9'), sx * 26.5, TOP, z + 2);
for (const [x, z, r] of [[-17, 6, 1.6], [-12, 14, 1.2], [15, 5, 1.4], [19, 13, 1.8], [-3, 16, 1.1]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .12, 24, 1, false, .4, PI * 1.8), plastic('#4fa83a')); fw(p, x, WY + .06, z); }
for (const [x, z] of [[-24, -1.5], [-22.5, -1.2], [23, -1.4], [24.5, -1.6]]) for (let k = 0; k < 3; k++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.12, .16, 4 + k, 6), plastic('#2f7d32')); fw(r, x + k * .5, TOP + 2 + k * .5, z - k * .4); }
for (const [x, z, h] of [[-21, -12, 4], [21, -13, 5]]) { for (let k = 0; k < h; k++) fw(brick(1, 1, '#6b4426'), x, TOP + k * BRICK, z); for (let k = 0; k < 3; k++) fw(brick(4, 4, k === 2 ? '#4fa83a' : '#2f7d32'), x, TOP + (h + k) * BRICK - .3, z); }
{ // the FishyMon sign
  const tex = canvasTex(1024, 300, (x, w, h) => { x.fillStyle = '#1d6fd6'; x.fillRect(0, 0, w, h); x.fillStyle = '#f2cd37'; x.fillRect(14, 14, w - 28, h - 28); x.fillStyle = '#1d6fd6'; x.fillRect(30, 30, w - 60, h - 60); x.fillStyle = '#fff'; x.font = '700 150px Fredoka'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FishyMon', w / 2, h / 2 + 8); });
  for (const sx of [-1, 1]) fw(brick(1, 1, '#6b4426', { h: BRICK * 6 }), -12 + sx * 4.5, TOP, -14);
  const b = new THREE.Mesh(new THREE.BoxGeometry(10.5, 3.1, .4), [0, 1, 2, 3, 4, 5].map(i => i === 4 ? new THREE.MeshStandardMaterial({ map: tex, roughness: .7 }) : plastic('#1d6fd6'))); fw(b, -12, TOP + 6.2, -13.6);
}
const FX = [-8, 0, 8], FZ = -4;
const rods = [makeRod(), makeRod(), makeRod()], lines = [makeLine(), makeLine(), makeLine()], bobbers = [makeBobber(), makeBobber(), makeBobber()];
rods.forEach(r => scene.add(r)); lines.forEach(l => scene.add(l)); bobbers.forEach(b => scene.add(b));
const fishes = [makeFish('#ff7a2a'), makeFish('#3aa0ff', '#ffd23a'), makeFish('#ffc21a', '#ff7a2a')];
fishes[2].traverse(o => { if (o.isMesh && o.material.color && o.material.color.getHexString() === 'ffc21a') { o.material = o.material.clone(); o.material.emissive = new THREE.Color('#a86a00'); o.material.emissiveIntensity = .35; o.material.metalness = .5; o.material.roughness = .25; } });
const FSC = [1, 1.25, 1.9]; fishes.forEach((f, i) => { f.scale.setScalar(FSC[i]); scene.add(f); });
const goldLight = new THREE.PointLight('#ffd86a', 0, 30, 1.5); scene.add(goldLight);

// —— Bed Wars: floating islands in the void (inside its own sky, far in front of the bed) ——
const SP = V(0, 140, 520), BY = SP.y - 10;
const B = (x, z, y = 0) => V(SP.x + x, BY + y, SP.z + z);
const sky = makeSky(160); sky.root.position.copy(SP); scene.add(sky.root); sky.space.visible = false;
const voidLight = new THREE.PointLight('#a46bff', 0, 140, 1.2); voidLight.position.copy(B(0, 18, 26)); scene.add(voidLight);
const bedW = new THREE.Group(); scene.add(bedW);
const bw = (m, p, ry = 0) => { m.position.copy(p); m.rotation.y = ry; bedW.add(m); sh(m); return m; };
bw(makeIsland(22, 18, '#4f9e3a', '#55595c', '#1d6fd6'), B(-12, 2));
bw(makeIsland(14, 12, '#4f9e3a', '#55595c', '#e4231b'), B(22, -8));
bw(makeIsland(8, 8, '#3a3e43', '#55595c', '#7ff0ff'), B(4, -22));
for (let x = -1; x < 15; x += 2) bw(brick(2, 3, x % 4 ? '#f4f4f1' : '#d9dde2'), B(x + 1, -3, -BRICK));
for (let z = -7; z > -19; z -= 2) bw(brick(3, 2, '#f4f4f1'), B(1, z, -BRICK));
const ourBed = bw(makeBed('#1d6fd6'), B(-20, -2)), theirBed = bw(makeBed('#e4231b'), B(24, -10));
for (let k = 0; k < 2; k++) bw(brick(2, 2, '#7ff0ff', { h: BRICK * 2 }), B(4, -22, k * 0)).visible = k === 0;
const genDia = makeDiamond(1.4); bedW.add(genDia); genDia.position.copy(B(4, -22, 4.2));
for (const [x, z, c] of [[-4, 9, '#1d6fd6'], [-6, 9, '#1d6fd6'], [-4, 7, '#f4f4f1'], [-21, 8, '#f4f4f1'], [-21, 6, '#1d6fd6'], [-21, 6, '#1d6fd6']]) bw(brick(2, 2, c, { h: BRICK * 2 }), B(x, z));
const flyers = [...Array(14)].map((_, i) => { const m = brick(2, 2, ['#f4f4f1', '#e4231b', '#1d6fd6', '#f2cd37', '#8a5a33'][i % 5], { h: BRICK * 2 }); m.castShadow = true; m.visible = false; scene.add(m); return m; });
const DIA = []; { let i = 0; for (const [n, y] of [[5, 0], [3, 1], [2, 2], [1, 3]]) for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { DIA.push({ x: (a - (n - 1) / 2) * 1.5, z: (b - (n - 1) / 2) * 1.5, y: y * 1.5 + 1.0, i: i++ }); } }
const dias = DIA.map(() => { const d = makeDiamond(1.3); d.visible = false; scene.add(d); return d; });
const DIAC = B(-6.5, .5);

// —— the fighting ring ——
const ringW = new THREE.Group(); scene.add(ringW);
const ring = makeRing(22); ring.position.set(0, TOP, 0); ringW.add(ring);
const RY = TOP + ring.userData.top;
for (let k = 0; k < 3; k++) { const b = brick(44, 3, ['#3a3e43', '#55595c', '#3a3e43'][k], { h: BRICK * (k + 1) }); b.position.set(0, TOP, -14.5 - k * 2.6); ringW.add(sh(b)); }
for (const sx of [-1, 1]) for (let k = 0; k < 2; k++) { const b = brick(3, 18, k ? '#55595c' : '#3a3e43', { h: BRICK * (k + 1) }); b.position.set(sx * (16.5 + k * 2.6), TOP, -2); ringW.add(sh(b)); }
const spots = [[-12, '#ff4f8b'], [12, '#5fd0ff']].map(([x, c]) => { const l = new THREE.PointLight(c, 0, 60, 1.3); l.position.set(x, 20, 10); scene.add(l); return l; });
{ const tex = canvasTex(1024, 220, (x, w, h) => { x.fillStyle = '#1b1b22'; x.fillRect(0, 0, w, h); x.fillStyle = '#f2cd37'; x.font = '700 130px Fredoka'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FIGHT NIGHT', w / 2, h / 2 + 8); });
  for (const sx of [-1, 1]) { const p = brick(1, 1, '#1b1b22', { h: BRICK * 10 }); p.position.set(sx * 9, TOP, -23); ringW.add(sh(p)); }
  const b = new THREE.Mesh(new THREE.BoxGeometry(18, 3.9, .4), [0, 1, 2, 3, 4, 5].map(i => i === 4 ? new THREE.MeshStandardMaterial({ map: tex, roughness: .7, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: .35 }) : plastic('#1b1b22'))); b.position.set(0, TOP + 12.5, -22.6); ringW.add(sh(b)); }

// —— Don't Splash: the obstacle course over the water ——
const poolW = new THREE.Group(); scene.add(poolW);
for (const sz of [-1, 1]) for (let x = -24; x < 24; x += 4) { const b = brick(4, 1, '#d9eef7'); b.position.set(x + 2, TOP, sz * 14.5); poolW.add(sh(b)); }
const pw = new THREE.Mesh(new THREE.PlaneGeometry(48, 28), waterMat(6, 4)); pw.rotation.x = -PI / 2; pw.position.set(0, WY, 0); poolW.add(pw);
const LZ = [-5, 0, 5], PX = [-18, -12, -6, 0, 6, 12, 18], PTOP = TOP + 3 * BRICK;
const lcol = ['#ff7a2a', '#3aff7a', '#ff4f8b'];
const plats = LZ.map((z, li) => PX.map((x, i) => { const b = brick(3, 3, i === 6 ? '#e4231b' : lcol[li], { h: 3 * BRICK }); b.position.set(x, TOP, z); poolW.add(sh(b)); return b; }));
const pads = LZ.map(z => { const g = new THREE.Group(); const coil = new THREE.Mesh(new THREE.TorusGeometry(.8, .16, 8, 20), plastic('#f2cd37')); coil.rotation.x = PI / 2; coil.position.y = .3; g.add(coil); const top = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, .3, 20), plastic('#e4231b')); top.position.y = .7; g.add(top); g.userData.top = top; g.userData.coil = coil; g.position.set(18, PTOP, z); poolW.add(sh(g)); return g; });
const startPad = brick(5, 18, '#bfc3c8', { h: 3 * BRICK, tile: true }); startPad.position.set(-24, TOP, 0); poolW.add(sh(startPad));
const finPad = brick(6, 18, '#f2cd37', { h: 3 * BRICK, tile: true }); finPad.position.set(25, TOP, 0); poolW.add(sh(finPad));
const arch = makeArch(16, 9.6); arch.position.set(24.5, PTOP, 0); poolW.add(arch);
const slime = makeSlime(); slime.scale.setScalar(.55); slime.position.set(0, PTOP + .1, -5); poolW.add(slime);
const START = -23.5, FIN = 26;

// —— home: a cozy brick bed outside the town wall ——
const homeW = new THREE.Group(); scene.add(homeW);
const BX = 17, BZ = 14, MT = TOP + BRICK + PLATE * 2;
{ const hw = (m, x, y, z) => { m.position.set(x, y, z); homeW.add(sh(m)); return m; };
  hw(brick(12, 8, '#8a5a33'), BX, TOP, BZ);
  hw(brick(12, 7, '#f4f1ea', { h: PLATE * 2 }), BX, TOP + BRICK, BZ + .5);
  for (const dx of [-4, 0, 4]) hw(brick(3, 2, '#ffffff', { h: PLATE * 2 }), BX + dx, MT, BZ - 2.2);
  hw(plate(12, 3, '#3a6fd6'), BX, MT, BZ + 2.5); hw(plate(12, 1, '#f2cd37', { tile: true }), BX, MT, BZ + 1);
  for (let k = 0; k < 3; k++) hw(brick(12, 1, k === 2 ? '#c89b62' : '#8a5a33'), BX, TOP + k * BRICK, BZ - 3.6);
  const lamp = hw(new THREE.Mesh(new THREE.SphereGeometry(.7, 16, 12), glow('#ffd27a', 1.6)), BX + 7.2, TOP + 3.2 * BRICK, BZ - 3);
  hw(brick(1, 1, '#6b4426', { h: BRICK * 3 }), BX + 7.2, TOP, BZ - 3); void lamp; }
const bedLamp = new THREE.PointLight('#ffc27a', 0, 30, 1.4); bedLamp.position.set(BX + 6, TOP + 6, BZ); scene.add(bedLamp);
const partyL = ['#ff4f8b', '#5fd0ff', '#ffd23a'].map((c, i) => { const l = new THREE.PointLight(c, 0, 40, 1.4); l.position.set(-8 + i * 8, TOP + 11, -2); scene.add(l); return l; });

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const OWNER2 = { skin: '#c68c5c', shirt: '#1f7a4a', shirt2: '#1f7a4a', pants: '#2a3a2a', crown: true, cape: '#1d4fa0', eyes: 'dots', belt: COL.yellow, beard: '#5a3a22' };
const toast = add(makeDragon()), snaky = add(makeSnake()), moo = add(makeMoo(.24));
const ricky = add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }));
const rCrown = makeCrown(); rCrown.position.y = 2 + PLATE; ricky.head.add(rCrown);
const owner1 = add(makeFig(OWNER_RED)), nether = add(makeFig(NETHER)), owner2 = add(makeFig(OWNER2));
const steve = add(makeFig(CAST.steve)), spider = add(makeFig(CAST.spider)), iron = add(makeIron()), alex = add(makeAstronaut());
const rival1 = add(makeFig(RED_PLAYER)), rival2 = add(makeFig({ ...RED_PLAYER, beanie: '#1b1b22', shirt: '#b3121b', shirt2: '#b3121b' }));
const swords = [ricky, owner1].map(f => { const s = makeSword(); s.position.set(0, -.3, .3); s.rotation.set(PI / 2, 0, 0); f.arms[1].hand.add(s); return s; });
const dz = [makeStars(), makeStars()]; dz.forEach(s => { s.scale.setScalar(.6); scene.add(s); });
const aura = makeAura(); aura.material.color.set('#7dffb0'); scene.add(aura);
const beam = P.makeBeam(scene, 14, '#7dffb0');
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfetti(scene);
const hearts = [makeTag('heart'), makeTag('heart')]; hearts.forEach(h => scene.add(h));

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const both = (p, t, k, h = .7) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const jumpPose = p => { p.armL = p.armR = [-2.5, .4]; p.legs = [.5, -.4]; return p; };
function arc(a, b, u, h = 3) { const e = ss(u); return { x: lerp(a[0], b[0], e), y: lerp(a[1], b[1], e) + Math.sin(u * PI) * h, z: lerp(a[2], b[2], e) }; }
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const popIn = (p, t, t0) => { const u = seg(t, t0, t0 + .4); if (u <= 0) return HIDE; if (u < 1) p.scale = Math.max(.001, eo(u)) * (p.scale ?? 1); return p; };
const cheerT = (p, t, k) => { p.armL = p.armR = [-2.7 + Math.sin(t * 9 + k) * .25, .3]; p.y += Math.abs(Math.sin(t * 6 + k)) * .9; return p; };

// —— the three friends ——
// FishyMon: rod angle (0 = straight up, 1 = leaning out over the water)
const CATCH = [T.catch1, T.catch2, T.catch3];
function rodA(k, t) {
  const c0 = T.cast + k * .25, tc = CATCH[k];
  if (t < c0 - .5) return .25;
  if (t < c0) return lerp(.25, -.4, ss(seg(t, c0 - .5, c0)));
  if (t < c0 + .3) return lerp(-.4, 1.05, ss(seg(t, c0, c0 + .3)));
  if (t < tc - .1) { let a = 1.05 + Math.sin(t * 1.3 + k) * .03; if (k === 2 && t >= T.bite3) a += .18 + Math.sin(t * 14) * .08 * (1 + seg(t, T.bite3, tc)); return a; }
  if (t < tc + .25) return lerp(1.05, .3, ss(seg(t, tc - .1, tc + .25)));
  let a = .35 + Math.sin(t * 2 + k) * .04;
  if (t >= T.celebrate) a = .15 + Math.sin(t * 6 + k) * .12;
  return a;
}
const ROD_BASE = [[1.7, 3.4, 1.0], [.9, 3.1, 1.8], [1.9, 2.7, 1.5]];
const rodBase = k => V(FX[k] + ROD_BASE[k][0], TOP + ROD_BASE[k][1], FZ + ROD_BASE[k][2]);
const BOB = k => V(FX[k] + ROD_BASE[k][0], WY, 9 + k);
function fishPose(k, t) {
  const r = rods[k], tc = CATCH[k];
  const base = rodBase(k), a = rodA(k, t);
  r.visible = W_FISH(t); r.position.copy(base); r.rotation.set(a, 0, -.5 * ss(seg(t, tc, tc + .8)));
  r.updateMatrixWorld(true); const tip = r.userData.tip.getWorldPosition(V());
  const bob = bobbers[k], line = lines[k], f = fishes[k];
  bob.visible = line.visible = f.visible = false;
  if (!W_FISH(t)) return;
  const c0 = T.cast + k * .25;
  // bobber: flies out, floats, dips on a bite
  let bp = null;
  if (t >= c0 + .3 && t < tc) {
    const u = seg(t, c0 + .3, c0 + .9), to = BOB(k);
    if (u < 1) { bp = tip.clone().lerp(to, ss(u)); bp.y += Math.sin(u * PI) * 3; }
    else {
      bp = to.clone(); bp.y += Math.sin(t * 3 + k) * .08;
      const dips = k === 2 ? [27.0, 27.5, 27.9, 28.3] : [tc - 1.4, tc - .7];
      for (const d of dips) bp.y -= Math.sin(clamp(seg(t, d, d + .3), 0, 1) * PI) * .55;
      if (k === 2 && t >= T.bite3) bp.y -= .25 + Math.abs(Math.sin(t * 9)) * .3;
    }
    bob.visible = true; bob.position.copy(bp);
  }
  // the fish: leaps out of the water and dangles from the rod
  const s = FSC[k], hangLen = 1.7 * s + .2;
  if (t >= tc) {
    const u = seg(t, tc, tc + .9), hang = tip.clone().add(V(0, -hangLen, 0));
    f.visible = true;
    if (u < 1) { const from = BOB(k).add(V(0, -.6, 0)); f.position.copy(from.lerp(hang, ss(u))); f.position.y += Math.sin(u * PI) * (k === 2 ? 8 : 5); f.rotation.set(0, 0, PI / 2 + u * PI * 3); }
    else { f.position.copy(hang); f.rotation.set(Math.sin(t * 11 + k) * .35, Math.sin(t * 2.3 + k) * .6, PI / 2); }
    bp = f.position.clone().add(V(0, 1.6 * s, 0));
  }
  if (bp) { line.visible = true; line.update(tip, bp); }
  if (k === 2) { goldLight.intensity = t >= tc ? 60 * (1 + .25 * Math.sin(t * 8)) : 0; goldLight.position.copy(f.position).add(V(0, 0, 3)); }
}
function toastPose(t) {
  if (W_FISH(t)) {
    const p = { x: FX[0], y: TOP, z: FZ, ry: 0, armR: [-1.15, .15], armL: [-.3, .35], look: Math.sin(t * .8) * .15 };
    if (t < T.cast - 1) { p.armR = [-.6, .15]; if (inn(t, 1.0, 7.5)) p.armL = [-2.6 + Math.sin(t * 8) * .35, .5]; p.armR = [-.5, .2]; }
    if (inn(t, T.name1 - .2, T.name1 + .8)) { p.y += hop(t, T.name1 - .2, .4, .8); p.nod = -.15; }
    if (inn(t, T.catch1, T.catch1 + 1.6)) { p.armL = [-2.5, .4]; p.y += hop(t, T.catch1 + .7, .4, .8); }
    if (t >= T.celebrate) { p.armL = [-2.7 + Math.sin(t * 9) * .3, .4]; p.armR = [-1.9, .15]; p.y += Math.abs(Math.sin(t * 6.5)) * .9; p.flap = .5 + .5 * Math.sin(t * 12); }
    if (inn(t, T.catch3, T.catch3 + 1.4)) { p.look = .5; p.nod = -.2; }
    return p;
  }
  if (W_BED(t)) {
    const p = popIn({ x: B(-12, 6).x, y: BY, z: B(-12, 6).z, ry: .35 }, t, T.arrive);
    if (p === HIDE) return p;
    if (inn(t, T.crazy, T.crazyEnd)) { p.flap = .5 + .5 * Math.sin(t * 16); p.y += Math.abs(Math.sin(t * 5)) * 1.2; p.armL = p.armR = [-1.4, .5]; p.look = Math.sin(t * 3) * .5; }
    if (t >= T.diaWin) { p.armL = p.armR = [-2.7 + Math.sin(t * 9) * .3, .4]; p.y += Math.abs(Math.sin(t * 6.5)) * .9; p.flap = .5 + .5 * Math.sin(t * 12); }
    return p;
  }
  if (W_RING(t)) {
    if (t < T.r2 - .3) {
      const p = { x: -7, y: RY, z: 0, ry: PI / 2, armL: [-1.4, .3], armR: [-1.4, .3] };
      p.bob = Math.abs(Math.sin(t * 7)) * .3;
      if (t >= T.r1) { p.x = lerp(-7, -3.5, ss(seg(t, T.r1 + .8, T.r1 + 1.8))); }
      if (t >= T.punch) { p.x += Math.sin(clamp(seg(t, T.punch, T.punch + .35), 0, 1) * PI) * 1.4; if (inn(t, T.punch, T.punch + .4)) p.armR = [-1.7, 0]; }
      if (inn(t, T.kick, T.kick + .45)) { p.legs = [-1.1, .2]; p.lean = -.15; p.x += .6; }
      if (inn(t, T.tail, T.tail + .5)) p.ry = PI / 2 + ss(seg(t, T.tail, T.tail + .5)) * PI * 2;
      if (t >= T.ko1 + .3) { p.armL = p.armR = [-2.8 + Math.sin(t * 9) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5)) * .8; p.ry = PI / 2 - .9; p.flap = .5 + .5 * Math.sin(t * 12); }
      return p;
    }
    const p = { x: -15.5, y: TOP, z: 12.5, ry: .3, armL: [-.5, .3], armR: [-.5, .3] };
    if (inn(t, T.r2, T.ko2)) { p.ry = faceTo(-15.5, 12.5, -4, 0); }
    if (inn(t, T.comeback, T.ko2) || t >= T.ko2) cheerT(p, t, 1);
    if (inn(t, T.hits2[0], T.comeback)) { p.armL = p.armR = [-1.6, .8]; p.nod = .2; }
    return p;
  }
  if (W_SPLASH(t)) return splashPos(0, t);
  return homePos(0, t);
}
function snakyPose(t) {
  const tongue = Math.floor(t * 4) % 5 === 0;
  if (W_FISH(t)) {
    const p = { x: FX[1], y: TOP, z: FZ, ry: 0, rise: .7, wiggle: .5, phase: t * 1.4, look: Math.sin(t * .9) * .2, tongue };
    if (t < T.cast - 1 && inn(t, 1.0, 7.5)) { p.look = Math.sin(t * 4) * .5; p.wiggle = 1.1; p.phase = t * 4; }
    if (inn(t, T.name2 - .2, T.name2 + .9)) { p.rise = .7 + hop(t, T.name2 - .2, .5, .5); p.tongue = true; }
    if (inn(t, T.catch2, T.catch2 + 1.6)) { p.rise = 1.0; p.wiggle = 1.2; p.phase = t * 6; p.tongue = true; }
    if (t >= T.celebrate) { p.rise = .9 + Math.abs(Math.sin(t * 6)) * .35; p.wiggle = 1.3; p.phase = t * 7; p.tongue = true; }
    return p;
  }
  if (W_BED(t)) {
    const b = B(-4, 4); const p = popIn({ x: b.x, y: BY, z: b.z, ry: .3, rise: .6, phase: t * 1.4, wiggle: .5, tongue }, t, T.arrive + .1);
    if (p === HIDE) return p;
    if (inn(t, T.crazy, T.crazyEnd)) { p.rise = .9; p.lunge = Math.max(0, Math.sin(t * 5)) * 1.6; p.wiggle = 1.2; p.phase = t * 6; p.look = Math.sin(t * 2) * .4; }
    if (t >= T.diaWin) { p.rise = .9 + Math.abs(Math.sin(t * 6)) * .35; p.wiggle = 1.3; p.phase = t * 7; p.tongue = true; }
    return p;
  }
  if (W_RING(t)) {
    if (t < T.r2 - .3) { const p = { x: -18.5, y: TOP, z: 9.5, ry: .5, coil: .7, rise: .6, tongue, look: .4 }; if (t >= T.ko1 + .3) { p.rise = .9 + Math.abs(Math.sin(t * 6)) * .3; p.tongue = true; } return p; }
    const p = { x: -6.5, y: RY, z: 0, ry: PI / 2, coil: .85, rise: .9, tongue, phase: t * 2, look: 0 };
    if (t >= T.fight2 - 1) p.x = lerp(-6.5, -4.5, ss(seg(t, T.fight2 - 1, T.fight2)));
    T.hits2.forEach((h, i) => { if (t >= h) { const u = ss(seg(t, h, h + .3)); p.x -= u * 1.1; if (t < h + .4) { p.roll = Math.sin(seg(t, h, h + .4) * PI) * .35; p.blink = true; } } });
    if (inn(t, T.hits2[2] + .4, T.comeback)) { const u = ss(seg(t, T.hits2[2] + .4, T.hits2[2] + 1.0)); p.rise = lerp(.9, .1, u); p.nod = u * .55; p.blink = Math.floor(t * 2) % 3 === 0; p.tongue = false; p.roll = u * .15; }
    if (t >= T.comeback) {
      const u = ss(seg(t, T.comeback, T.comeback + .5)); p.rise = lerp(.1, 1.15, u); p.nod = lerp(.55, -.1, u);
      T.hits3.forEach(h => { if (t >= h) p.x += ss(seg(t, h, h + .25)) * 1.2; p.lunge = (p.lunge || 0) + Math.sin(clamp(seg(t, h, h + .3), 0, 1) * PI) * 2.6; });
      if (t >= T.ko2 + .3) { p.rise = 1.0 + Math.abs(Math.sin(t * 6)) * .35; p.wiggle = 1.3; p.phase = t * 7; p.tongue = true; p.coil = .7; }
    }
    return p;
  }
  if (W_SPLASH(t)) return splashPos(1, t);
  return homePos(1, t);
}
function mooPose(t) {
  if (W_FISH(t)) {
    const p = { x: FX[2], y: TOP, z: FZ, ry: 0, look: Math.sin(t * .7) * .2 };
    if (t < T.cast - 1 && inn(t, 1.0, 7.5)) p.y += hop(t, 1.0 + Math.floor((t - 1) / .6) * .6, .35, .5);
    if (inn(t, T.name3 - .2, T.name3 + .9)) { p.y += hop(t, T.name3 - .2, .4, 1); }
    if (inn(t, T.bite3, T.catch3)) { p.lean = .18 + Math.sin(t * 14) * .05; p.z += Math.sin(t * 7) * .15; }
    if (inn(t, T.catch3, T.catch3 + .5)) p.lean = -.25;
    if (inn(t, T.catch3 + .5, T.celebrate)) { p.y += hop(t, T.catch3 + .6 + Math.floor((t - T.catch3 - .6) / .5) * .5, .4, 1.1); p.nod = -.2; }
    if (t >= T.celebrate) { p.y += Math.abs(Math.sin(t * 6.5 + 2)) * 1.0; p.roll = Math.sin(t * 6) * .12; }
    return p;
  }
  if (W_BED(t)) {
    const b = B(-19, 7); const p = popIn({ x: b.x, y: BY, z: b.z, ry: .4 }, t, T.arrive + .2);
    if (p === HIDE) return p;
    if (inn(t, T.crazy, T.crazyEnd)) { p.y += Math.abs(Math.sin(t * 7)) * 1.0; p.look = Math.sin(t * 3) * .5; }
    if (t >= T.diaWin) { p.y += Math.abs(Math.sin(t * 6.5 + 2)) * 1.0; p.roll = Math.sin(t * 6) * .12; }
    return p;
  }
  if (W_RING(t)) {
    const p = t < T.r2 - .3 ? { x: -13, y: TOP, z: 14.5, ry: .4 } : { x: -10.5, y: TOP, z: 15.5, ry: .2 };
    if (t >= T.ko1 + .3 && t < T.r2 - .3) p.y += Math.abs(Math.sin(t * 6.5 + 2)) * 1.0;
    if (inn(t, T.hits2[0], T.comeback)) { p.lean = .15; p.nod = .3; }
    if (t >= T.comeback) p.y += Math.abs(Math.sin(t * 6.5 + 2)) * 1.0;
    return p;
  }
  if (W_SPLASH(t)) return splashPos(2, t);
  return homePos(2, t);
}

// —— Don't Splash: each friend hops along their lane ——
const stopX = i => i < 0 ? START : i >= PX.length ? FIN : PX[i];
const HOPS = k => {
  const L = [];
  T.hops.forEach((h, i) => L.push([h + k * .12, i - 1, i]));
  L.push([T.hop5 + k * .12, 3, 4]);
  if (k < 2) L.push([T.hop6 + k * .12, 4, 5]);
  L.push([T.spring + k * .12, 5, 6]);
  L.push([T.launch + k * .1, 6, 7]);
  return L;
};
function splashPos(k, t) {
  const z = LZ[k];
  const arrive = T.splash + .8 + k * .15;
  let x = START, y = PTOP, hopping = false, landed = -1;
  for (const [h, a, b] of HOPS(k)) {
    const d = b === 7 ? 1.4 : .42;
    if (t >= h + d) { x = stopX(b); landed = h + d; continue; }
    if (t >= h) { const u = seg(t, h, h + d); x = lerp(stopX(a), stopX(b), ss(u)); y = PTOP + Math.sin(u * PI) * (b === 7 ? 9 : 2.6); hopping = true; }
    break;
  }
  const base = k === 0 ? { x, y, z, ry: PI / 2 } : k === 1 ? { x, y, z, ry: PI / 2, coil: 1, rise: .5, tongue: Math.floor(t * 4) % 5 === 0 } : { x, y, z, ry: PI / 2 };
  if (k === 1) base.x -= .5;
  const p = popIn(base, t, arrive); if (p === HIDE) return p;
  if (k === 0 && hopping) { p.armL = p.armR = [-2.3, .5]; p.flap = 1; }
  if (k === 0 && !hopping) p.armL = p.armR = [-.6, .4];
  if (k === 1 && hopping) { p.rise = .9; p.coil = .9; }
  if (k === 2 && hopping) p.lean = -.15;
  // slime: Mr. Toast slips and slides
  if (k === 0 && inn(t, T.slip, T.slipEnd)) { const u = seg(t, T.slip, T.slipEnd); p.x += Math.sin(u * PI * 3) * 1.1 * (1 - u * .5); p.roll = Math.sin(t * 13) * .35 * (1 - u); p.armL = [-2.4 + Math.sin(t * 15) * .6, .9]; p.armR = [-2.4 + Math.cos(t * 15) * .6, .9]; p.legs = [Math.sin(t * 14) * .7, -Math.sin(t * 14) * .7]; }
  // Mr. Moo Moo's platform crumbles: he falls in, is revived and pulled back up
  if (k === 2 && t >= T.mooFall && t < T.pulled) {
    const u = seg(t, T.mooFall, T.splashT), wx = 8, wz = 5;
    if (t < T.splashT) { p.x = lerp(PX[4], wx, u); p.y = lerp(PTOP, WY - 1.8, u * u) + Math.sin(u * PI) * 1.2; p.roll = u * .9; p.lean = u * .4; }
    else { p.x = wx; p.y = WY - 2.2 + Math.sin(t * 4) * .25; p.roll = .5 + Math.sin(t * 3) * .2; p.lean = .2; p.look = Math.sin(t * 5) * .6; }
    if (t >= T.pull) { const v = seg(t, T.pull, T.pulled), r = arc([wx, WY - 2.2, wz], [PX[5], PTOP, wz], v, 5); Object.assign(p, r); p.roll = .5 * (1 - v); p.lean = .2 * (1 - v); }
  }
  if (k === 2 && t >= T.pulled && t < T.spring) { p.x = PX[5]; p.y = PTOP + hop(t, T.pulled + .3, .4, 1); }
  if (k === 1 && inn(t, T.pull - .3, T.pulled + .2)) { p.look = -1.4; p.lunge = Math.sin(seg(t, T.pull - .3, T.pulled + .2) * PI) * 2.5; p.rise = 1.0; p.tongue = true; }
  if (k === 0 && inn(t, T.revive - .2, T.pull)) { p.ry = faceTo(p.x, z, 8, 5); p.armL = p.armR = [-1.55, .15]; }
  if (inn(t, T.mooFall, T.splashT + 1) && k < 2) { p.ry = PI / 2 + .9; }
  if (t >= T.launch + 1.6) { const pp = k === 0 ? cheerT(p, t, k) : p; if (k === 1) { p.rise = 1 + Math.abs(Math.sin(t * 6)) * .3; p.tongue = true; } if (k === 2) p.y += Math.abs(Math.sin(t * 6.5 + 2)) * 1.0; p.ry = PI / 2 - .9 * ss(seg(t, T.launch + 1.6, T.launch + 2.2)); if (k === 0) { p.flap = .5 + .5 * Math.sin(t * 12); } void pp; }
  // the springs: squash before the big bounce
  if (t >= T.spring + .42 && t < T.launch) { p.y -= .4; }
  return p;
}

// —— home: the party, then bed ——
const DANCE = [[5, 15.5], [-.5, 16.5], [-6, 15.5]];
const BEDPOS = [[BX - 4, BZ - .2], [BX + .5, BZ + .3], [BX + 4.2, BZ - .2]];
function homePos(k, t) {
  const [dx, dz] = DANCE[k], arrive = T.home + .4 + k * .2;
  const u = seg(t, arrive, arrive + .8); if (u <= 0) return HIDE;
  let p = { x: dx, y: TOP + (1 - ss(u)) * 14, z: dz, ry: k === 1 ? PI / 2 : 0 };
  if (k === 1) { p.coil = .7; p.rise = .6; p.phase = t * 3; p.wiggle = .9; p.tongue = Math.floor(t * 4) % 5 === 0; }
  const bedT = [T.toBed, T.coil, T.mooBed][k];
  if (u >= 1 && t < bedT) {
    if (t > T.home + 2.4 && t < T.yawn) { if (k === 0) { p.armL = [-2.6 + Math.sin(t * 7) * .4, .4]; p.armR = [-2.6 + Math.cos(t * 7) * .4, .4]; p.y += Math.abs(Math.sin(t * 5)) * .7; p.ry = Math.sin(t * 2) * .4; } if (k === 1) { p.rise = .8 + Math.abs(Math.sin(t * 5)) * .3; p.phase = t * 6; } if (k === 2) { p.y += Math.abs(Math.sin(t * 5 + 1.5)) * .8; p.roll = Math.sin(t * 5) * .12; } }
    if (k === 0 && inn(t, T.yawn, T.toBed)) { const w = Math.sin(seg(t, T.yawn, T.toBed) * PI); p.armL = p.armR = [-2.9 * w, .5]; p.nod = -.45 * w; p.blink = w > .5; }
    if (k > 0 && t >= T.yawn) { p.ry = k === 1 ? PI / 2 : .4; }
  }
  const [bx, bz] = BEDPOS[k];
  if (t >= bedT) {
    const v = seg(t, bedT, bedT + (k === 2 ? 1.0 : .8));
    if (v < 1) { const r = arc([dx, TOP, dz], [bx, MT, bz], v, k === 2 ? 6 : 4); Object.assign(p, r); if (k === 0) p.armL = p.armR = [-2.2, .5]; if (k === 1) { p.coil = lerp(.7, 1, v); p.rise = .7; } }
    else {
      p = { x: bx, y: MT, z: bz, ry: k === 1 ? 0 : 0 };
      if (k === 0) { p.armL = p.armR = [-.4, .5]; const s = ss(seg(t, bedT + 1, bedT + 2)); p.nod = .45 * s; p.roll = .14 * s; p.blink = s > .5; p.bob = -.2 * s; }
      if (k === 1) { p.coil = 1; const s = ss(seg(t, bedT + .9, bedT + 1.8)); p.rise = lerp(.6, 0, s); p.nod = .35 * s; p.blink = s > .5; p.wiggle = .3; p.phase = 1; p.ry = -.5; }
      if (k === 2) { const s = ss(seg(t, bedT + 1, bedT + 2)); p.nod = .45 * s; p.roll = -.16 * s; p.y += Math.sin(t * 1.4) * .04 * s; }
      if (k !== 1) p.y += Math.sin(t * 1.4 + k) * .05;
    }
  }
  return p;
}

// —— the brick figures ——
function figPose(name, t) {
  const i = ['ricky', 'owner1', 'nether', 'owner2', 'steve', 'spider', 'iron', 'alex', 'rival1', 'rival2'].indexOf(name);
  if (W_FISH(t)) return HIDE;
  if (W_BED(t)) {
    if (name === 'ricky' || name === 'owner1') {
      const b = name === 'ricky' ? B(-16, -3.5) : B(-9, -4.5);
      const p = popIn({ x: b.x, y: BY, z: b.z, ry: name === 'ricky' ? .7 : .9 }, t, T.arrive + .3 + i * .1);
      if (p === HIDE) return p;
      if (inn(t, T.crazy, T.crazyEnd)) { const s = Math.sin(t * 9 + i * 2); p.armR = [-1.6 + s * 1.1, .2]; p.armL = [-.8, .3]; p.lean = s * .08; p.y += Math.abs(Math.sin(t * 4 + i)) * .4; }
      if (t >= T.diaWin) both(p, t, i, .7);
      return p;
    }
    if (name === 'rival1' || name === 'rival2') {
      const r = name === 'rival1' ? 0 : 1, kt = r ? 42.6 : 41.4, run0 = 39.4 + r * .6;
      if (t >= kt + 1.6) return HIDE;
      const home = B(20 + r * 4, -6 + r * 2);
      const p = { x: home.x, y: BY, z: home.z, ry: -PI / 2 + .4 };
      if (t >= run0) { const u = seg(t, run0, kt); const a = B(15, -3), b = B(-1 + r * 2, -3); if (u < .25) { p.x = lerp(home.x, a.x, u / .25); p.z = lerp(home.z, a.z, u / .25); } else { p.x = lerp(a.x, b.x, (u - .25) / .75); p.z = a.z; } p.ry = -PI / 2; const s = Math.sin(t * 12 + r); p.legs = [s * .7, -s * .7]; p.armL = [-s * .5, .1]; p.armR = [-1.4, .2]; }
      if (t >= kt) { const u = seg(t, kt, kt + 1.6); p.x += u * 6; p.y += Math.sin(u * PI * .5) * 6 - u * u * 40; p.roll = -u * 6; p.lean = u * 3; jumpPose(p); }
      return p;
    }
    return HIDE;
  }
  if (W_RING(t)) {
    if (name === 'nether') {
      if (t >= T.r2 - .3) return HIDE;
      const p = { x: 7, y: RY, z: 0, ry: -PI / 2, armL: [-1.4, .3], armR: [-1.4, .3] };
      p.y += Math.abs(Math.sin(t * 7 + 1)) * .25;
      if (t >= T.r1) p.x = lerp(7, 3.5, ss(seg(t, T.r1 + .8, T.r1 + 1.8)));
      [T.punch, T.kick, T.tail].forEach(h => { if (t >= h + .15) p.x += ss(seg(t, h + .15, h + .45)) * 1.0; if (inn(t, h + .15, h + .5)) { p.lean = -.35; p.armL = p.armR = [-.6, 1]; p.blink = true; } });
      if (t >= T.ko1) { const u = seg(t, T.ko1, T.ko1 + .7); p.x += u * 3; p.y = RY + Math.sin(u * PI) * 2.5 + (u >= 1 ? .55 : 0); p.lean = -PI / 2 * ss(u); p.armL = p.armR = [-.2, .4]; p.blink = true; }
      return p;
    }
    if (name === 'owner1') {
      if (t < T.r2 - .3) { const p = { x: 16, y: TOP, z: 12, ry: -.6 }; if (t >= T.ko1) { p.armL = [-1.4, .6]; p.armR = [-1.4, .6]; p.nod = .2; } return p; }
      const p = { x: 6.5, y: RY, z: 0, ry: -PI / 2, armL: [-1.4, .3], armR: [-1.4, .3] };
      p.y += Math.abs(Math.sin(t * 7 + 2)) * .25;
      if (t >= T.fight2 - 1) p.x = lerp(6.5, 3.5, ss(seg(t, T.fight2 - 1, T.fight2)));
      T.hits2.forEach(h => { if (inn(t, h - .2, h + .25)) { p.x -= Math.sin(seg(t, h - .2, h + .25) * PI) * 1.6; p.armR = [-1.75, 0]; } if (t >= h) p.x -= ss(seg(t, h, h + .3)) * 1.1; });
      if (inn(t, T.hits2[2] + .5, T.comeback)) { p.armL = p.armR = [-2.7, .3]; p.y += Math.abs(Math.sin(t * 6)) * .5; }
      T.hits3.forEach(h => { if (t >= h + .12) p.x += ss(seg(t, h + .12, h + .4)) * 1.3; if (inn(t, h + .12, h + .45)) { p.lean = -.35; p.armL = p.armR = [-.6, 1]; p.blink = true; } });
      if (t >= T.ko2) { const u = seg(t, T.ko2, T.ko2 + .7); p.x += u * 3; p.y = RY + Math.sin(u * PI) * 2.5 + (u >= 1 ? .55 : 0); p.lean = -PI / 2 * ss(u); p.armL = p.armR = [-.2, .4]; p.blink = true; }
      return p;
    }
    const AUD = { ricky: [-8, -14.5, 1], owner2: [-3, -17.1, 2], steve: [3, -14.5, 1], spider: [8, -17.1, 2], iron: [-17, -2, 1], alex: [17, -2, 1] };
    if (!AUD[name]) return HIDE;
    const [x, z, tier] = AUD[name];
    const p = { x, y: TOP + tier * BRICK, z, ry: faceTo(x, z, 0, 0) };
    if (Math.abs(x) > 15) p.y = TOP + BRICK * (Math.abs(x) > 18 ? 2 : 1);
    const loud = inn(t, T.ko1, T.r2) || inn(t, T.comeback, T.splash) || inn(t, T.ring, T.ring + 3);
    if (loud) both(p, t, i, .7); else { p.armL = [-.5 + Math.sin(t * 3 + i) * .4, .3]; p.armR = [-.5 - Math.sin(t * 3 + i) * .4, .3]; }
    return p;
  }
  if (W_SPLASH(t)) return HIDE;
  // home: the party inside the town walls
  if (name === 'rival1' || name === 'rival2') return HIDE;
  const PARTY = { ricky: [-6, -1], owner1: [-2, -3.5], nether: [5, -1.5], owner2: [1.5, -1], steve: [-10, 2], spider: [-3, 2.5], iron: [3, 2.5], alex: [10, 2] };
  const [x, z] = PARTY[name];
  const u = seg(t, T.home + .1 + i * .1, T.home + .8 + i * .1); if (u <= 0) return HIDE;
  const p = { x, y: TOP + (1 - ss(u)) * 14, z, ry: Math.sin(t * 1.5 + i) * .5 };
  if (u < 1) return jumpPose(p);
  const s = Math.sin(t * 6 + i * 1.3);
  p.armL = [-2.6 + s * .5, .5]; p.armR = [-2.6 - s * .5, .5]; p.y += Math.abs(Math.sin(t * 6 + i)) * .6; p.ry += s * .3;
  return p;
}

// ============ state ============
let lastSet = null;
function state(t0) {
  const t = q(t0), st = shotAt(t0);
  fishW.visible = W_FISH(t0); bedW.visible = W_BED(t0); ringW.visible = W_RING(t0); poolW.visible = W_SPLASH(t0); homeW.visible = W_HOME(t0);
  set.town.visible = W_HOME(t0);
  sky.root.visible = W_BED(t0); voidLight.intensity = W_BED(t0) ? 140 : 0;
  spots.forEach((l, i) => l.intensity = W_RING(t0) ? 260 * (.8 + .2 * Math.sin(t0 * 3 + i * 2)) : 0);
  const nite = W_HOME(t0) ? lerp(.55, 1, ss(seg(t0, T.home, T.party))) : 0;
  setDusk(set, scene, nite);
  renderer.toneMappingExposure = W_HOME(t0) ? lerp(1, .78, ss(seg(t0, T.home + 2, T.toBed))) : 1;
  bedLamp.intensity = W_HOME(t0) ? 120 * ss(seg(t0, T.home, T.toBed)) : 0;
  partyL.forEach((l, i) => { const on = W_HOME(t0); l.intensity = on ? (Math.floor(t0 * 3 + i) % 3 === 0 ? 260 : 70) * (t0 > T.sleep ? .5 : 1) : 0; });
  // the three friends
  toast.pose({ ...toastPose(t), blink: toastPose(t).blink ?? blink(t, 0) });
  const sp = snakyPose(t); snaky.pose({ ...sp, blink: sp.blink ?? blink(t, 1) });
  moo.pose(mooPose(t));
  for (let k = 0; k < 3; k++) fishPose(k, t);
  // brick figures
  const F = { ricky, owner1, nether, owner2, steve, spider, iron, alex, rival1, rival2 };
  Object.entries(F).forEach(([k, f], i) => { const p = figPose(k, t); f.pose({ ...p, blink: p.blink ?? blink(t, i + 3) }); });
  swords.forEach(s => s.visible = W_BED(t0));
  // Bed Wars: flying blocks, enemy bed, the diamond rain
  const crazy = W_BED(t0) && inn(t0, T.crazy, T.crazyEnd);
  flyers.forEach((m, i) => {
    m.visible = false; if (!crazy) return;
    const per = 1.3 + hash(i * 3.1) * .8, u = (((t - T.crazy) / per) + hash(i * 7.7)) % 1;
    const a = B(-26 + hash(i * 1.3) * 52, -18 + hash(i * 2.9) * 26, 1), b = B(-26 + hash(i * 4.1) * 52, -14 + hash(i * 5.3) * 24, 1);
    m.visible = true; m.position.copy(a.lerp(b, u)); m.position.y += Math.sin(u * PI) * (8 + hash(i) * 8) - 2;
    m.rotation.set(t * 4 + i, t * 3 + i, 0);
  });
  ourBed.rotation.z = crazy ? Math.sin(t0 * 30) * .04 : 0;
  theirBed.visible = t0 < T.bedBoom;
  genDia.rotation.y = t0 * 2; genDia.position.y = BY + 4.2 + Math.sin(t0 * 2) * .3;
  dias.forEach((d, j) => {
    const D = DIA[j], t1 = T.dia + j * .06, u = seg(t0, t1, t1 + .45);
    d.visible = W_BED(t0) && u > 0; if (!d.visible) return;
    d.position.set(DIAC.x + D.x, BY + D.y + (1 - u * u) * 16, DIAC.z + D.z); d.rotation.set(0, j + t0 * (u < 1 ? 6 : .5), 0);
  });
  // ring: dizzy stars over whoever is knocked out
  dz[0].visible = W_RING(t0) && inn(t0, T.ko1 + .7, T.r2 - .3); if (dz[0].visible) { dz[0].position.copy(nether.root.position).add(V(-2.8, 1.6, 0)); dz[0].rotation.y = t0 * 3; }
  dz[1].visible = W_RING(t0) && t0 >= T.ko2 + .7; if (dz[1].visible) { dz[1].position.copy(owner1.root.position).add(V(-2.8, 1.6, 0)); dz[1].rotation.y = t0 * 3; }
  aura.visible = false;
  if (W_RING(t0) && inn(t0, T.comeback, T.ko2 + .3)) { aura.visible = true; aura.position.copy(snaky.root.position).add(V(0, -1, 0)); aura.scale.set(1.6, .9, 1.6); aura.material.opacity = .08 + .04 * Math.sin(t0 * 8); }
  // Don't Splash: platforms fall away, Moo's platform crumbles, springs squash
  plats.forEach((row, li) => row.forEach((b, i) => {
    let y = TOP, rz = 0, vis = true;
    const fall = i === 2 ? T.platFall : (i === 4 && li === 2) ? T.mooFall - .2 : null;
    if (fall != null) {
      if (inn(t0, fall - .7, fall)) rz = Math.sin(t0 * 40) * .05;
      if (t0 >= fall) { const u = t0 - fall; y = TOP - u * u * 14; rz = u * .6 * (li - 1 || 1); vis = y > TOP - 8; }
    }
    b.position.y = y; b.rotation.z = rz; b.visible = vis;
  }));
  pads.forEach((g, li) => { const sq = inn(t0, T.spring + .42 + li * .12, T.launch + li * .1) ? .45 : 1; g.userData.coil.scale.set(1, 1, sq); g.userData.top.position.y = .7 - (1 - sq) * .4; });
  // beams and hearts
  beam.update(t0, -9, 0, V(), V());
  if (W_SPLASH(t0) && inn(t0, T.revive, T.pull)) beam.update(t0, T.revive, T.pull - T.revive, toast.root.position.clone().add(V(1, 4, 0)), moo.root.position.clone().add(V(0, 3, 0)));
  hearts.forEach((h, i) => { const on = false && W_SPLASH(t0) && inn(t0, T.revive + .5 + i * .3, T.pulled + .5); h.visible = on; if (on) { h.position.copy(moo.root.position).add(V(i ? 1.5 : -1.5, 7.5 + Math.sin(t0 * 4 + i) * .3, 0)); h.scale.setScalar(2.2); } });
  confetti.update(t0, T.diaWin, false);
  if (W_SPLASH(t0)) confetti.update(t0, T.clear, t0 >= T.clear); else if (W_RING(t0)) confetti.update(t0, T.ko2, t0 >= T.ko2 + .3); else if (W_HOME(t0)) confetti.update(t0, T.party, inn(t0, T.party, T.sleep));
  puffs.update(t);
  return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.catch1, V(FX[0] + 1.7, WY + .3, 9), 10, '#cfeeff', .6); pf(T.catch2, V(FX[1] + .9, WY + .3, 10), 10, '#cfeeff', .6); pf(T.catch3, V(FX[2] + 1.9, WY + .5, 11), 20, '#cfeeff', 1.4);
  pf(T.arrive, B(-12, 4, 2), 26, '#c06bff', 2);
  [[39.3, -6, 0], [40.2, -18, -6], [41.4, 2, -3], [42.0, 20, -6], [42.6, 4, -3], [43.4, -10, 8]].forEach(([tt, x, z]) => pf(tt, B(x, z, 1), 14, '#ffae2a', 1.2));
  pf(T.bedBoom, B(24, -10, 1), 24, '#e4231b', 1.6);
  pf(T.ring, V(0, RY + 2, 0), 26, '#ffd23a', 2);
  pf(T.ko1, V(8, RY + 2, 0), 16, '#ffd23a', 1); pf(T.ko2, V(9, RY + 2, 0), 16, '#ffd23a', 1);
  pf(T.splash, V(-23, PTOP + 2, 0), 26, '#5fd0ff', 2);
  pf(T.platFall + .9, V(-6, WY + .5, 0), 18, '#cfeeff', 1.4); pf(T.splashT, V(8, WY + .5, 5), 20, '#cfeeff', 1.4); pf(T.slip, V(0, PTOP + .5, -5), 10, '#7dff3a', .8);
  pf(T.pulled, V(PX[5], PTOP + 1, 5), 14, '#7dffb0', 1);
  pf(T.home, V(0, TOP + 3, 14), 30, '#c06bff', 2.2);
}

// ============ camera ============
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 40, focus = null, aper = 300, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const Bc = (x, y, z) => V(SP.x + x, BY + y, SP.z + z);
  switch (name) {
    case 'open': { const w = eio(seg(t, .5, 7.8)); pos = V(0, 34, 62).lerp(V(0, 15, 34), w); look = V(0, 4, -1); fov = 42; focus = V(0, 4, -3); aper = 70; span = 55; break; }
    case 'intro': pos = L(V(0, 9.5, 23), V(0, 9, 21)); look = V(0, 4.6, -4); fov = 44; focus = V(0, 4, -4); aper = 160; span = 40; break;
    case 'cast': pos = L(V(27, 11, 12), V(26, 10.5, 10)); look = V(0, 4.5, 2); fov = 44; focus = V(0, 4, 0); aper = 100; span = 45; break;
    case 'catch1': pos = L(V(-4, 6.5, 21), V(-4.5, 6.3, 19.5)); look = V(-6.5, 6.2, 0); fov = 44; focus = V(-7, 5, -2); aper = 160; span = 35; break;
    case 'catch2': pos = L(V(3, 6.5, 21), V(2.5, 6.3, 19.5)); look = V(.5, 6.2, 0); fov = 44; focus = V(0, 5, -2); aper = 160; span = 35; break;
    case 'catch3': pos = L(V(12, 7, 24), V(11.5, 7.5, 22)); look = V(9.5, 7, 1); fov = 46; focus = V(9, 5, -2); aper = 140; span = 40; shake = inn(t, T.bite3, T.catch3 + .3) ? .12 : 0; break;
    case 'celebrate': pos = L(V(0, 12, 30), V(0, 11, 27)); look = V(0, 6, -2); fov = 46; focus = V(0, 5, -3); aper = 100; span = 45; break;
    case 'bedOpen': { const w = eio(u); pos = Bc(14, 34, 54).lerp(Bc(2, 20, 40), w); look = Bc(-2, 0, -4); fov = 46; focus = Bc(-10, 2, 2); aper = 60; span = 55; break; }
    case 'crazy': pos = L(Bc(-6, 13, 31), Bc(-4, 12.5, 29)); look = Bc(-2, 3, -2); fov = 50; focus = Bc(-8, 3, 2); aper = 90; span = 45; shake = .25; break;
    case 'diamonds': pos = L(Bc(-2, 15, 22), Bc(-2.5, 14, 20)); look = Bc(-8, 2.5, 0); fov = 46; focus = Bc(-12, 3, 1.5); aper = 160; span = 35; break;
    case 'ring': { const w = eio(u); pos = V(0, 26, 50).lerp(V(0, 17, 36), w); look = V(0, 5, -1); fov = 46; focus = V(0, 4, 0); aper = 80; span = 50; break; }
    case 'r1': pos = L(V(0, 12.5, 23), V(0, 12, 21)); look = V(0, RY + 3, 0); fov = 44; focus = V(0, RY + 3, 0); aper = 160; span = 35; break;
    case 'r1fight': pos = L(V(2, 11.5, 19), V(2.5, 11.2, 18)); look = V(1.5, RY + 3, 0); fov = 46; focus = V(1, RY + 3, 0); aper = 180; span = 35; shake = [T.punch, T.kick, T.tail, T.ko1].some(h => inn(t, h + .1, h + .4)) ? .2 : 0; break;
    case 'r2': pos = L(V(0, 12.5, 23), V(0, 12, 21)); look = V(0, RY + 2.5, 0); fov = 44; focus = V(0, RY + 3, 0); aper = 160; span = 35; break;
    case 'r2low': pos = L(V(-2, 10.5, 16), V(-2.5, 10.2, 15)); look = V(-5, RY + 2, 0); fov = 46; focus = V(-6, RY + 2, 0); aper = 200; span = 35; shake = T.hits2.some(h => inn(t, h, h + .3)) ? .2 : 0; break;
    case 'r2win': pos = L(V(0, 12.5, 23), V(0, 12, 21)); look = V(1, RY + 2.5, 0); fov = 46; focus = V(0, RY + 3, 0); aper = 160; span = 35; shake = [...T.hits3, T.ko2].some(h => inn(t, h + .1, h + .35)) ? .2 : 0; break;
    case 'splashOpen': { const w = eio(u); pos = V(-36, 28, 42).lerp(V(-30, 17, 30), w); look = V(-10, 3, 0); fov = 44; focus = V(-18, 3, 0); aper = 80; span = 55; break; }
    case 'fallPlat': pos = L(V(-7, 13, 27), V(-5, 12.5, 26)); look = V(-3, 4, 0); fov = 46; focus = V(-3, 4, 0); aper = 120; span = 40; break;
    case 'slime': pos = L(V(2, 10, -20), V(2.5, 9.6, -18.5)); look = V(0, 5, -4); fov = 46; focus = V(0, 5, -5); aper = 200; span = 35; break;
    case 'mooFall': pos = L(V(9, 9, 25), V(9, 8.5, 23.5)); look = V(8, 3, 3); fov = 46; focus = V(8, 3, 5); aper = 160; span = 35; shake = inn(t, T.splashT, T.splashT + .3) ? .2 : 0; break;
    case 'revive': pos = L(V(11, 11, 25), V(11.5, 10.5, 23.5)); look = V(10, 4, 2); fov = 46; focus = V(10, 4, 3); aper = 160; span = 35; break;
    case 'bounce': { const w = eio(seg(t, T.spring, T.land + .4)); pos = V(30, 13, 26).lerp(V(42, 11, 13), w); look = V(17, 6, 0).lerp(V(24, 5, 0), w); } fov = 48; focus = look.clone(); aper = 100; span = 45; break;
    case 'homeArrive': { const w = eio(u); pos = V(-2, 24, 56).lerp(V(4, 14, 42), w); look = V(4, 5, 6); fov = 46; focus = V(2, 4, 12); aper = 70; span = 50; break; }
    case 'party': pos = L(V(-3, 13, 30), V(-2, 12.5, 28)); look = V(0, 6, 2); fov = 48; focus = V(0, 5, 4); aper = 100; span = 40; break;
    case 'toastBed': pos = L(V(13, 8.5, 31), V(13.5, 8.2, 29)); look = V(14, 4.5, 13); fov = 44; focus = V(14, 4, 13); aper = 160; span = 35; break;
    case 'snakyBed': pos = L(V(16.5, 8.5, 30), V(17, 8.2, 28.5)); look = V(16.5, 4, 13.5); fov = 44; focus = V(16.5, 4, 13.5); aper = 160; span = 35; break;
    case 'mooBed': pos = L(V(16, 9, 32), V(16.5, 8.6, 30)); look = V(17, 4.2, 13.5); fov = 46; focus = V(17, 4, 14); aper = 140; span = 35; break;
    default: { const e = name === 'endcard' ? 1 : eio(u); pos = V(16, 8.8, 31).lerp(V(8, 17, 48), e); look = V(17, 4.5, 13.5).lerp(V(8, 5, 6), e); fov = 46; focus = V(17, 4, 14); aper = 100; span = 50; }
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
function fishCard(t, t0, t1, n, label, col) {
  if (!inn(t, t0, t1)) return;
  const u = seg(q(t), t0, t0 + .3), a = 1 - seg(t, t1 - .3, t1), dx = (1 - eo(u)) * 800;
  const w = n === 3 ? 820 : 640, x = W - w - 70 + dx, y = 60, h = 190;
  g.save(); g.globalAlpha = a;
  g.fillStyle = 'rgba(18,20,26,.84)'; g.beginPath(); g.roundRect(x, y, w, h, 30); g.fill(); g.lineWidth = 6; g.strokeStyle = n === 3 ? '#ffd23a' : '#5fd0ff'; g.stroke();
  fishIcon(x + 110, y + h / 2, 1.4, col);
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = '700 44px Fredoka'; g.fillText(label, x + 210, y + 62);
  for (let k = 0; k < n; k++) { const s = eo(seg(t, t0 + .3 + k * .25, t0 + .5 + k * .25)); if (s > 0) star(x + 240 + k * 80, y + 132, 32 * s, '#ffd23a'); }
  g.restore();
}
function diaCounter(t) {
  if (!inn(t, T.dia - .2, T.ring)) return;
  const n = Math.floor(clamp(seg(t, T.dia, T.dia + DIA.length * .06 + .45), 0, 1) * 99), a = seg(t, T.dia - .2, T.dia + .1) * (1 - seg(t, T.ring - .3, T.ring));
  g.save(); g.globalAlpha = a; const x = W - 520, y = 60;
  g.fillStyle = 'rgba(18,20,26,.84)'; g.beginPath(); g.roundRect(x, y, 450, 150, 30); g.fill(); g.lineWidth = 6; g.strokeStyle = '#7ff0ff'; g.stroke();
  g.save(); g.translate(x + 85, y + 75); g.fillStyle = '#7ff0ff'; g.beginPath(); g.moveTo(0, -48); g.lineTo(38, -10); g.lineTo(0, 48); g.lineTo(-38, -10); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.moveTo(0, -48); g.lineTo(14, -10); g.lineTo(0, 48); g.lineTo(-14, -10); g.closePath(); g.fill(); g.restore();
  g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '700 84px Fredoka'; g.fillText('x ' + n, x + 160, y + 80); g.restore();
}
// health bars for the fights
function hpAt(list, t) { let v = 1; for (const [tt, vv] of list) if (t >= tt) v = vv; return v; }
function fightHud(t) {
  let A, Bn, ha, hb, ca, cb;
  if (inn(t, T.r1 - .2, T.r2 - .3)) { A = 'MR. TOAST'; Bn = 'NETHER OWNER'; ca = '#8d9196'; cb = '#ff5a1a'; ha = hpAt([[T.r1, 1], [61.0, .85]], t); hb = hpAt([[T.r1, 1], [T.punch + .2, .7], [T.kick + .2, .42], [T.tail + .3, .15], [T.ko1, 0]], t); }
  else if (inn(t, T.r2, T.splash - .4)) { A = 'SNAKY'; Bn = 'FIRST OWNER'; ca = '#4fa83a'; cb = '#c91a09'; ha = hpAt([[T.r2, 1], [T.hits2[0], .7], [T.hits2[1], .4], [T.hits2[2], .08]], t); hb = hpAt([[T.r2, 1], [T.hits3[0] + .1, .7], [T.hits3[1] + .1, .42], [T.hits3[2] + .1, .15], [T.ko2, 0]], t); }
  else return;
  const draw = (x, name, hp, col, right) => {
    g.save(); g.fillStyle = 'rgba(18,20,26,.8)'; g.beginPath(); g.roundRect(x, 50, 760, 130, 26); g.fill();
    g.textBaseline = 'middle'; g.font = '700 42px Fredoka'; g.fillStyle = '#fff'; g.textAlign = right ? 'right' : 'left'; g.fillText(name, right ? x + 730 : x + 30, 88);
    const bx = x + 30, bw = 700, by = 120, bh = 40; g.fillStyle = '#3a3e43'; g.beginPath(); g.roundRect(bx, by, bw, bh, 14); g.fill();
    const w = bw * hp; g.fillStyle = hp > .5 ? '#3ad65a' : hp > .2 ? '#ffc21a' : '#ff3a2a'; g.beginPath(); if (w > 2) { if (right) g.roundRect(bx + bw - w, by, w, bh, 14); else g.roundRect(bx, by, w, bh, 14); } g.fill();
    g.fillStyle = col; g.beginPath(); g.arc(right ? x + 760 - 6 : x + 6, 90, 0, 0, 7); g.fill();
    g.restore();
  };
  draw(80, A, ha, ca, false); draw(W - 840, Bn, hb, cb, true);
  g.save(); g.fillStyle = '#ffd23a'; g.font = '700 64px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#1b1b22'; g.strokeText('VS', W / 2, 115); g.fillText('VS', W / 2, 115); g.restore();
}
function levels(t) {
  if (!inn(t, T.splash + 1.2, T.home)) return;
  const a = seg(t, T.splash + 1.2, T.splash + 1.6) * (1 - seg(t, T.home - .4, T.home));
  g.save(); g.globalAlpha = a;
  T.levels.forEach((lt, i) => {
    const x = W - 140 - (4 - i) * 112, y = 70, done = t >= lt, s = done ? 1 + .3 * Math.max(0, 1 - (t - lt) * 4) : 1;
    g.save(); g.translate(x, y + 40); g.scale(s, s);
    g.fillStyle = done ? '#2fbf4a' : 'rgba(18,20,26,.75)'; g.beginPath(); g.roundRect(-48, -48, 96, 96, 22); g.fill(); g.lineWidth = 5; g.strokeStyle = '#fff'; g.stroke();
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (done) { g.lineWidth = 12; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(-22, 2); g.lineTo(-6, 18); g.lineTo(24, -16); g.stroke(); } else { g.font = '700 52px Fredoka'; g.fillText(String(i + 1), 0, 4); }
    g.restore();
  });
  g.fillStyle = '#fff'; g.font = '700 34px Fredoka'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.lineWidth = 8; g.strokeStyle = 'rgba(0,0,0,.55)';
  g.strokeText('LEVELS', W - 140 - 4 * 112 - 70, 110); g.fillText('LEVELS', W - 140 - 4 * 112 - 70, 110);
  g.restore();
}
function zzz(t) {
  if (!W_HOME(t)) return;
  [[T.toBed + 1.8, toast, 9.5], [T.coil + 1.6, snaky, 3.4], [T.mooBed + 1.8, moo, 7.4]].forEach(([t0, f, dy], i) => {
    if (t < t0) return;
    const base = proj(f.root.position.clone().add(V(0, dy, 0)));
    for (let k = 0; k < 3; k++) {
      const ph = ((t - t0) * .45 + k / 3) % 1, a = Math.sin(ph * PI) * clamp((t - t0) * 2, 0, 1);
      g.save(); g.globalAlpha = a; g.translate(base[0] + 30 + ph * 70 + Math.sin(ph * 6 + i) * 10, base[1] - ph * 130);
      g.font = `700 ${Math.round(40 + ph * 30)}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 8; g.strokeStyle = '#2a1450'; g.strokeText('z', 0, 0); g.fillStyle = '#fff'; g.fillText('z', 0, 0); g.restore();
    }
  });
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ff5a3c'; g.fillText('SEASON 9', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(255,255,255,${(1 - u) * .9})`; g.fillRect(0, 0, W, H); } };
  [T.bed, T.ring, T.splash, T.home].forEach(f => flash(f, .7));
  if (W_FISH(t)) {
    nameTag(t, T.name1, T.cast - .4, 'Mr. Toast', toast.root.position.clone().add(V(0, 10.6, 0)), '#6b7076');
    nameTag(t, T.name2, T.cast - .4, 'Snaky', snaky.head.getWorldPosition(V()).add(V(0, 3.2, 0)), '#3a8a2a');
    nameTag(t, T.name3, T.cast - .4, 'Mr. Moo Moo', moo.root.position.clone().add(V(0, 8.8, 0)), '#c8332b');
  }
  fishCard(t, T.catch1 + .6, T.catch2 - .2, 1, 'GOOD FISH', '#ff7a2a');
  fishCard(t, T.catch2 + .6, T.bite3 - .2, 2, 'VERY GOOD FISH', '#3aa0ff');
  fishCard(t, T.catch3 + .7, T.bed - .3, 3, 'VERY, VERY, VERY GOOD!', '#ffc21a');
  diaCounter(t);
  fightHud(t);
  levels(t);
  zzz(t);
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(v.text, H - 70); }
  if (t >= T.title[0] && t < T.title[1]) {
    const u = seg(q(t), T.title[0], T.title[0] + .25), s = u < 1 ? .6 + .5 * Math.sin(u * PI * .75) : 1, a = 1 - seg(t, T.title[1] - .3, T.title[1]);
    g.save(); g.globalAlpha = a; g.translate(W / 2, 240); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(18,20,26,.55)'; g.beginPath(); g.roundRect(-700, -175, 1400, 330, 40); g.fill();
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 26; g.shadowOffsetY = 6;
    titleBlock(0, 1);
    g.shadowBlur = 0; g.shadowOffsetY = 0; g.font = '600 36px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, 116); g.restore();
  }
  const ch = CHAPTERS.find(c => t >= c[0] && t < c[0] + 3.2);
  if (ch && !inn(t, T.r1 - .2, T.splash) && !inn(t, T.dia - .2, T.ring)) {
    const u = seg(q(t), ch[0], ch[0] + .25), a = 1 - seg(t, ch[0] + 2.8, ch[0] + 3.2), dx = (1 - eo(u)) * -500;
    g.save(); g.globalAlpha = a; g.translate(70 + dx, 70);
    g.font = '700 30px Fredoka'; const w1 = g.measureText(ch[1]).width; g.font = '600 44px Fredoka'; const w2 = g.measureText(ch[2]).width;
    g.fillStyle = 'rgba(18,20,26,.66)'; g.beginPath(); g.roundRect(0, 0, Math.max(w1, w2) + 120, 124, 26); g.fill();
    brickIcon(26, 26, .8, '#c91a09');
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f2cd37'; g.font = '700 30px Fredoka'; g.fillText(ch[1], 90, 40);
    g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(ch[2], 90, 88); g.restore();
  }
  burst(t, T.catch1, 520, 380, 'SPLASH!', '#9ff6ff');
  burst(t, T.catch3, 1300, 420, 'WOW!', '#ffd23a', 1.2);
  [39.3, 41.4, 42.6, 43.4].forEach((b, i) => burst(t, b, [700, 1250, 1400, 600][i], [330, 300, 380, 420][i], i % 2 ? 'BOOM!' : 'CRASH!', '#ffae2a', .8));
  burst(t, T.bedBoom, 1300, 330, 'BED GONE!', '#ff8a7a', 1.0);
  stamp(t, T.diaWin, T.ring - .2, 'DIAMOND WIN!', '#1d9fd6', 1100, 420);
  stamp(t, T.r1, T.r1 + 2.2, 'ROUND 1', '#e4231b', 760, 300);
  stamp(t, T.fight1, T.fight1 + 1.0, 'FIGHT!', '#e4231b', 640, 300);
  burst(t, T.punch + .1, 1150, 380, 'POW!', '#ffd23a', .6);
  burst(t, T.kick + .1, 1250, 330, 'KICK!', '#ff8a3a', .6);
  burst(t, T.tail + .15, 1120, 420, 'SWIPE!', '#9ff6ff', .7);
  stamp(t, T.ko1 + .1, T.r2 - .3, 'K.O.!', '#e4231b', 560, 330);
  stamp(t, T.r2, T.r2 + 2.2, 'ROUND 2', '#e4231b', 760, 300);
  stamp(t, T.fight2, T.fight2 + .9, 'FIGHT!', '#e4231b', 640, 300);
  T.hits2.forEach((h, i) => burst(t, h + .05, 760 - i * 40, 360 + i * 30, ['BAM!', 'BONK!', 'OOF!'][i], '#ff8a7a', .55));
  T.hits3.forEach((h, i) => burst(t, h + .1, 1150 + i * 50, 340 + i * 30, ['HIT!', 'HIT!', 'HIT!'][i], '#7dffb0', .5));
  stamp(t, T.ko2 + .3, T.splash - .2, 'COMEBACK WIN!', '#2fbf4a', 1200, 330);
  burst(t, T.platFall, 1000, 330, 'WHOA!', '#ffd23a', 1.0);
  burst(t, T.slip + .1, 1100, 330, 'SLIP!', '#9dff4a', 1.0);
  burst(t, T.splashT, 1050, 360, 'SPLASH!', '#9ff6ff', 1.1);
  burst(t, T.pulled - .3, 1150, 330, 'REVIVED!', '#7dffb0', 1.1);
  burst(t, T.launch, 1000, 330, 'BOING!', '#ffd23a', 1.0);
  stamp(t, T.clear, T.home - .2, 'ALL LEVELS CLEAR!', '#2fbf4a', 1300);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 10!', 0, H / 2 + 166);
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
  A('pop', T.name1, { v: .5 }); A('pop', T.name2, { v: .5 }); A('pop', T.name3, { v: .5 }); A('moo', T.name3 + .2, { v: .5 });
  [0, 1, 2].forEach(k => { A('whoosh', T.cast + k * .25); A('splat', T.cast + k * .25 + .9, { v: .5 }); });
  A('pop', T.catch1 - 1.4, { v: .3 }); A('pop', T.catch1 - .7, { v: .3 }); A('splash', T.catch1); A('boing', T.catch1 + .1); A('ding', T.catch1 + .7);
  A('pop', T.catch2 - 1.4, { v: .3 }); A('pop', T.catch2 - .7, { v: .3 }); A('splash', T.catch2); A('boing', T.catch2 + .1); A('ding', T.catch2 + .7); A('ding', T.catch2 + 1.0);
  [27.0, 27.5, 27.9, 28.3].forEach(d => A('pop', d, { v: .4 })); A('strain', T.bite3, { d: 2.3 }); A('splash', T.catch3, { v: 1 }); A('whoosh', T.catch3 + .1); A('shimmer', T.catch3 + .5); A('ding', T.catch3 + .8); A('ding', T.catch3 + 1.05); A('ding', T.catch3 + 1.3);
  A('cheer', T.celebrate, { d: 3 }); A('moo', T.celebrate + .6, { v: .5 });
  A('magic', T.bed); A('poof', T.arrive);
  [39.3, 40.2, 41.4, 42.0, 42.6, 43.4].forEach(b => A('boom', b, { v: .55 })); for (let k = 0; k < 10; k++) A('whoosh', T.crazy + k * .5, { v: .4 }); A('fall', 41.5); A('fall', 42.7);
  A('crash', T.bedBoom); A('boom', T.bedBoom, { v: .5 });
  for (let j = 0; j < DIA.length; j += 2) A('tick', T.dia + j * .06 + .45, { v: .6 }); A('shimmer', T.dia + 1); A('stamp', T.diaWin); A('cheer', T.diaWin, { d: 2 });
  A('magic', T.ring); A('cheer', T.ring + .2, { d: 3, v: .6 });
  A('clang', T.r1); A('stamp', T.fight1, { v: .6 }); A('thwack', T.punch + .1); A('thwack', T.kick + .1); A('whoosh', T.tail); A('thwack', T.tail + .2); A('boom', T.ko1, { v: .6 }); A('stamp', T.ko1 + .1); A('clang', T.ko1 + .3); A('cheer', T.ko1 + .4, { d: 2.4 });
  A('clang', T.r2); A('stamp', T.fight2, { v: .6 }); T.hits2.forEach(h => A('bonk', h)); A('sad', T.hits2[2] + .8, { v: .5 });
  A('power', T.comeback, { d: 1 }); T.hits3.forEach(h => A('thwack', h + .1)); A('boom', T.ko2, { v: .6 }); A('clang', T.ko2 + .2); A('stamp', T.ko2 + .3); A('cheer', T.ko2 + .3, { d: 3 });
  A('magic', T.splash);
  [0, 1, 2].forEach(k => { HOPS(k).forEach(([h, a, b]) => A(b >= 6 ? 'boing' : 'boing', h, { v: b === 7 ? 1 : .35 })); });
  A('creak', T.platFall - .7, { d: .7 }); A('crack', T.platFall, { d: .6 }); A('splash', T.platFall + .9, { v: .7 });
  A('splat', T.slip); A('wobble', T.slip, { d: 1.7 });
  A('creak', T.mooFall - .9, { d: .7 }); A('crack', T.mooFall - .2, { d: .5 }); A('fall', T.mooFall); A('splash', T.splashT); A('moo', T.splashT + .4, { v: .6 }); A('bubble', T.splashT + .3, { d: 2 });
  A('power', T.revive, { d: 1.1 }); A('whoosh', T.pull); A('ding', T.pulled); A('cheer', T.pulled + .1, { d: 1, v: .4 });
  A('boing', T.launch, { v: 1 }); A('whoosh', T.launch + .2); A('thud', T.land); A('stamp', T.clear); A('cheer', T.clear, { d: 2.5 }); A('firework', T.clear + .2, { v: .5 });
  A('magic', T.home); A('thud', T.home + 1.2); A('cheer', T.home + 2.4, { d: 2.4, v: .5 });
  for (let k = 0; k < 6; k++) A('firework', T.party + .3 + k * .55, { v: .25 });
  A('crickets', T.yawn, { d: 16 }); A('boing', T.toBed, { v: .3 }); A('boing', T.coil, { v: .25 }); A('boing', T.mooBed, { v: .3 }); A('moo', T.mooBed + 1.4, { v: .3 });
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
