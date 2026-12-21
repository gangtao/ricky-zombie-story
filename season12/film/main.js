// The Portal Adventure — season 12 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeStars, makeAura } from './figs2.js';
import { makeCrown } from './figs3.js';
import { makeArch } from './figs6.js';
import { makeIsland, makePortal } from './figs7.js';
import { OWNER_RED } from './figs8.js';
import { makeSnake } from './figs9.js';
import { makeGon, makeGoku, makeLava, makeNetherFort, makeNetherSky } from './figs10.js';
import { makeOPM, makeShield, makeConfettiAt } from './figs11.js';
import { makeBot, RIVAL, makePet, makeDigiSky, makeTunnel, makeLanes, makeTree, makeBall, makeStreak } from './figs12.js';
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
set.bigSword.visible = false; set.town.visible = false;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const inn = (t, a, b) => t >= a && t < b;
const HIDE = { x: 0, y: -500, z: -900, vis: false };
const PI = Math.PI;
const LINES = await (await fetch('lines.json')).json();
VO.forEach(v => v.text = LINES.find(l => l.id === v.id).text);
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };

// ============ three places: home (the Nether island), the tunnel, the new online world ============
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const NP = (x, z, ry = 0, y = 0) => { const v = N(x, z, y); return { x: v.x, y: v.y, z: v.z, ry }; };
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const DPp = V(0, 140, -520), DY = DPp.y - 10;
const D = (x, z, y = 0) => V(DPp.x + x, DY + y, DPp.z + z);
const DP = (x, z, ry = 0, y = 0) => { const v = D(x, z, y); return { x: v.x, y: v.y, z: v.z, ry }; };
const Dc = (x, y, z) => V(DPp.x + x, DY + y, DPp.z + z);
const TP = V(700, 140, 0);
// home
const nsky = makeNetherSky(170); nsky.position.copy(SP); scene.add(nsky);
const nethW = new THREE.Group(); scene.add(nethW);
const nw = (m, p, ry = 0) => { m.position.copy(p); m.rotation.y = ry; nethW.add(m); sh(m); return m; };
nw(makeIsland(88, 68, '#5a1a14', '#3a0f0d', '#ff5a1a'), N(0, 0));
const netherLights = [new THREE.PointLight('#ff6a2a', 650, 160, 1.1), new THREE.PointLight('#ffb070', 380, 120, 1.2), new THREE.PointLight('#ffe8d0', 260, 90, 1.3)];
netherLights[0].position.copy(N(-10, 30, 40)); netherLights[1].position.copy(N(20, 24, -10)); netherLights[2].position.copy(N(-6, 34, 20)); netherLights.forEach(l => scene.add(l));
const LAV = [makeLava(9, 11), makeLava(11, 8)]; nethW.add(LAV[0]); LAV[0].position.copy(N(36, 7, .05)); nethW.add(LAV[1]); LAV[1].position.copy(N(-31, -26, .05));
const fort = makeNetherFort(); nw(fort.root, N(0, -24)); fort.root.rotation.y = PI; fort.doors.forEach((d, i) => d.rotation.y = (i ? -1 : 1) * 1.6);
const portal = makePortal(7); portal.root.position.copy(N(14, 0, 8.2)); portal.root.rotation.y = PI / 2; scene.add(portal.root);
// the tunnel
const tunnel = makeTunnel(14, 240); tunnel.root.position.copy(TP); scene.add(tunnel.root);
const tunLight = new THREE.PointLight('#c8f4ff', 500, 60, 1.2); tunLight.position.copy(TP).add(V(0, 5, 14)); scene.add(tunLight);
// the new online world
const dsky = makeDigiSky(170); dsky.position.copy(DPp); scene.add(dsky);
const digW = new THREE.Group(); scene.add(digW);
const dw = (m, p, ry = 0) => { m.position.copy(p); m.rotation.y = ry; digW.add(m); sh(m); return m; };
dw(makeIsland(110, 64, '#3ac4e8', '#7a5ae0', '#ff4fd8'), D(0, 0));
dw(makeLanes(92, [-12, 0, 12]), D(0, 0, .01));
dw(makeArch(26, 10, 'START'), D(-36, 0));
dw(makeArch(26, 10, 'FINISH'), D(36, 0));
[[-48, -24, '#2fbf4a'], [-30, -26, '#ff8ad8'], [-8, -25, '#ffd23a'], [16, -26, '#2fbf4a'], [40, -24, '#ff8ad8'], [48, 22, '#ffd23a'], [-48, 24, '#2fbf4a']].forEach(([x, z, c], i) => dw(makeTree(4 + (i % 3), c), D(x, z)));
const pads = [-21, -15, -9, -3, 3, 9, 15, 21].map((x, i) => { const p = new THREE.Mesh(new THREE.BoxGeometry(4.4, .25, 4.4), glow(['#ff4fd8', '#3af0ff', '#7dff7a', '#ffd23a'][i % 4], .8)); p.position.copy(D(x, 20, .12)); p.receiveShadow = true; digW.add(p); return p; });
const skyPortal = makePortal(9); skyPortal.root.position.copy(D(-4, 18, 32)); skyPortal.root.rotation.x = PI / 2; scene.add(skyPortal.root);
const digLights = [new THREE.PointLight('#ffffff', 600, 140, 1.1), new THREE.PointLight('#ffc6e6', 350, 120, 1.2)];
digLights[0].position.copy(D(-10, 30, 40)); digLights[1].position.copy(D(30, 20, 20)); digLights.forEach(l => scene.add(l));

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const OWNER2 = { skin: '#c68c5c', shirt: '#1f7a4a', shirt2: '#1f7a4a', pants: '#2a3a2a', crown: true, cape: '#1d4fa0', eyes: 'dots', belt: COL.yellow, beard: '#5a3a22' };
const ricky = add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }));
const rCrown = makeCrown(); rCrown.position.y = 2 + PLATE; ricky.head.add(rCrown);
const owner1 = add(makeFig(OWNER_RED)), owner2 = add(makeFig(OWNER2));
const steve = add(makeFig(CAST.steve)), goku = add(makeGoku()), gon = add(makeGon()), opm = add(makeOPM());
const snaky = add(makeSnake());
const shield = makeShield(); shield.position.set(-.2, -.2, .6); steve.arms[0].hand.add(shield);
const F = { ricky, owner1, owner2, steve, goku, gon, opm };
const TEAM = ['owner1', 'ricky', 'owner2', 'steve', 'goku', 'gon', 'opm', 'snaky'];   // pad order, left to right
const OWNERS = ['ricky', 'owner1', 'owner2'];
const REST = ['steve', 'goku', 'gon', 'opm', 'snaky'];
const bots = [0, 1, 2, 3].map(() => add(makeBot()));
const rivals = RIVAL.map(s => add(makeFig(s)));
const PETC = [['#c8874a', 0], ['#f4f4f1', 1], ['#ff9ab0', 3], ['#55595c', 0], ['#ffd23a', 2], ['#f4f4f1', 2], ['#e4731b', 1], ['#9a7a5a', 0]];
const pets = PETC.map(([c, k]) => add(makePet(c, k)));
const rpets = [['#26292c', 1], ['#a83fd0', 0], ['#9aa0a6', 2]].map(([c, k]) => add(makePet(c, k)));
const streaks = TEAM.map((n, i) => { const s = makeStreak(['#3af0ff', '#ffd23a', '#ff4fd8', '#7dff7a'][i % 4]); scene.add(s); return s; });
const auras = TEAM.map(() => { const a = makeAura(); a.material = a.material.clone(); a.material.color.set('#7af6ff'); scene.add(a); return a; });
const gbeam = P.makeBeam(scene, 14, '#5fb8ff');
const ball = makeBall(); scene.add(ball);
const dz = makeStars(); dz.scale.setScalar(.6); dz.visible = false; scene.add(dz);
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene);

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const both = (p, t, k, h = .7) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const jumpPose = p => { p.armL = p.armR = [-2.5, .4]; p.legs = [.5, -.4]; return p; };
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const walk = (p, t, k, amp = .6, f = 12) => { const s = Math.sin(t * f + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
const lerp2 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const WORLD = t => t < T.tunnel ? 'home' : t < 39.6 ? 'tunnel' : t < T.home ? 'digi' : 'home';
const HOME = { ricky: [-4, 0], owner1: [-7, -4], owner2: [-7, 4], steve: [-11, -6], goku: [-11, -1.5], gon: [-11, 3], opm: [-11, 7.5], snaky: [-15, 1] };
const CHILL = { ricky: [-2, -9], owner1: [-14, -6], owner2: [-10, -10], steve: [-16, 1], opm: [-11, 3], goku: [-6, 11], gon: [8, 11], snaky: [27, 4] };
const LAND = { ricky: [-6, 16], owner1: [-11, 19], owner2: [-1, 19], steve: [-14, 13], goku: [0, 13], gon: [-8, 23], opm: [5, 17], snaky: [-3, 24] };
const PADX = k => -21 + k * 6;
const BOTS = [[10, 17], [9, 12], [10, 22], [6, 26]];
const HITTER = ['opm', 'goku', 'gon', 'snaky'];
const START = { ricky: [-38, 2], owner1: [-38, 4.6], owner2: [-38, 7.2], goku: [-38, 9.8], steve: [-41.5, 2], gon: [-41.5, 4.6], opm: [-41.5, 7.2], snaky: [-41.5, 9.8] };
const RSTART = [[-38, -3], [-38, -6.5], [-38, -10]];
// speed level 0..1 for the bars
function lvl(name, t) {
  if (t < T.run) return 0;
  let v = .12 * ss(seg(t, T.run, T.ownersGrind));
  if (OWNERS.includes(name)) v = Math.max(v, lerp(.12, .6, ss(seg(t, T.ownersGrind, T.speed - .2))), t >= T.speed ? 1 : 0);
  else { v = Math.max(v, .12 + .18 * ss(seg(t, 83.4, T.ups[0]))); T.ups.forEach((u, i) => { if (t >= u) v = Math.max(v, .3 + .17 * (i + 1)); }); if (t >= T.maxed) v = 1; }
  return clamp(v, 0, 1);
}
const runFast = (name, t) => (OWNERS.includes(name) && inn(t, T.ownersGrind, T.tele)) || (REST.includes(name) && inn(t, 83.4, T.maxed - .4));
const runSlow = (name, t) => inn(t, T.run, T.ownersGrind) || (REST.includes(name) && false);
const atFront = (name, t) => (OWNERS.includes(name) && t >= T.tele) || t >= T.maxed - .4;
const UPS = [['steve', 'goku'], ['gon', 'opm'], ['snaky'], ['steve', 'goku', 'gon', 'opm', 'snaky']];
// the race: where each racer is along x
function raceX(k, t) {
  const t0 = T.go + k * .05;
  if (t < t0) return { x: null, run: 0, speed: 0 };
  if (t < T.tele1 + k * .04) { const u = ss(seg(t, t0, T.tele1 - .1)); return { x: lerp(0, 30, u), run: 1, speed: u < 1 ? 1 : 0 }; }
  const t1 = T.tele1 + .2 + k * .04;
  if (t < t1) return { x: null, run: 0, speed: 0, gone: true };
  const u = seg(t, t1, T.finish + .3 + k * .05);
  return { x: lerp(62, 86, eo(u)), run: u < 1 ? 1 : 0, speed: u < 1 ? 1 : 0 };
}

// —— the team's brick figures ——
function teamPose(name, t) {
  const k = TEAM.indexOf(name), w = WORLD(t);
  if (w === 'home' && t < T.tunnel) {
    const [x, z] = HOME[name];
    const p = NP(x, z, t < T.idea ? .4 * Math.sin(k * 2) : name === 'ricky' ? .3 : faceTo(x, z, -4, 9));
    if (t < T.idea) { p.armL = [-.3 + Math.sin(t * 2 + k) * .2, .2]; p.armR = [-.3 - Math.sin(t * 2 + k) * .2, .2]; if (k % 3 === 0) p.y += hop(t % 2.6, .5 + k * .1, .4, .5); }
    if (name === 'ricky' && inn(t, T.idea, T.idea + 4)) { p.armR = [-2.9, .1]; p.y += hop(t, T.idea, .4, .8); }
    if (inn(t, T.idea + 4.4, 18.6)) both(p, t, k, .5);
    if (t >= 18.6) { p.ry = faceTo(x, z, 14, 0); p.armL = p.armR = [-.15, .15]; }
    if (name === 'steve' && inn(t, T.shield, 27.4)) { p.armL = [-1.5, -.3]; p.legs = [.3, -.3]; }
    if (name === 'goku' && inn(t, T.stretch, 27.4)) { p.armL = p.armR = [-2.9, .2]; p.roll = Math.sin((t - T.stretch) * 3) * .22; }
    if (name === 'gon' && inn(t, T.shoes, T.shoes + 1.8)) { p.lean = .55; p.nod = .4; p.armL = p.armR = [-.9, .15]; }
    if (OWNERS.includes(name) && inn(t, T.portal - .4, T.count[0])) { p.armR = [-1.57, -.05]; p.armL = [-1.3, .2]; }
    T.count.forEach(c => p.y += hop(t, c, .35, .5));
    const u = seg(t, T.jump + k * .07, T.jump + .8 + k * .07);
    if (u > 0) { if (u >= 1) return HIDE; const v = N(x, z).lerp(N(14, 0, 6), ss(u)); p.x = v.x; p.z = v.z; p.y = v.y + Math.sin(u * PI) * 6; jumpPose(p); p.scale = 1 - u * .5; }
    return p;
  }
  if (w === 'tunnel') {
    const a = k / 7 * PI * 2 + t * .6, s = t - T.tunnel;
    const p = { x: TP.x + Math.cos(a) * 5.5, y: TP.y - 3 + Math.sin(a) * 3.5, z: TP.z - 6 - k * 1.5 + Math.sin(s * 1.3 + k) * 1.5, ry: PI + Math.sin(s + k) * .5 };
    jumpPose(p); p.roll = Math.sin(s * 2 + k) * .5; p.lean = -.3; return p;
  }
  if (w === 'digi') {
    // landing, then the robot guards
    if (t < 69.0) {
      const [x, z] = LAND[name];
      const p = DP(x, z, 0);
      const u = seg(t, T.land + k * .18, T.land + .6 + k * .18);
      if (u < 1) { if (u <= 0) return HIDE; p.y += (1 - u * u) * 30; jumpPose(p); p.x = lerp(D(-4, 18).x, p.x, u); p.z = lerp(D(-4, 18).z, p.z, u); }
      else if (t < T.landEnd + 1) { p.y += hop(t, T.land + .6 + k * .18, .3, -.0); p.legs = [.3, -.3]; }
      if (inn(t, T.landEnd, T.bots)) { p.look = Math.sin(t * 1.4 + k) * .7; p.nod = -.15; }
      if (inn(t, T.bots, 61.6)) { p.ry = faceTo(x, z, 14, 18); p.armL = p.armR = [-.6, .5]; }
      const h = HITTER.indexOf(name);
      if (h >= 0 && h < 3 && inn(t, T.hits[h] - 1.2, T.hits[h] + 1.2)) {
        const b = BOTS[h], u2 = ss(seg(t, T.hits[h] - 1.2, T.hits[h] - .4)), r = lerp2([x, z], [b[0] - (h === 1 ? 7 : 3), b[1]], u2), v = D(r[0], r[1]);
        p.x = v.x; p.z = v.z; p.ry = faceTo(r[0], r[1], b[0], b[1]); if (u2 > 0 && u2 < 1) walk(p, t, k);
        if (h === 0 && inn(t, T.hits[0] - .3, T.hits[0] + .5)) { p.armR = [-1.57, 0]; p.lean = .1; }
        if (h === 1 && inn(t, T.hits[1] - .4, T.hits[1] + .6)) { p.armL = p.armR = [-1.57, -.15]; p.lean = .08; }
        if (h === 2 && inn(t, T.hits[2] - .25, T.hits[2] + .4)) { p.legs = [-1.3, .2]; p.lean = -.15; p.y += .5; }
      }
      if (h >= 0 && h < 3 && inn(t, T.hits[h] + 1.2, 61.6)) { const b = BOTS[h], v = D(b[0] - (h === 1 ? 7 : 3), b[1]); p.x = v.x; p.z = v.z; p.ry = faceTo(b[0] - 3, b[1], x, z); both(p, t, k, .4); }
      if (inn(t, 61.6, 69.0)) { p.ry = 0; p.nod = -.25; if (name === 'ricky') p.armR = [-2.5, .1]; if (t >= T.found) both(p, t, k, .6); }
      return p;
    }
    // the grinding pads
    if (t < 93.4) {
      const px = PADX(k), [lx, lz] = LAND[name];
      let p = DP(px, 20, PI / 2);
      const u = seg(t, 69.0, 70.6);
      if (u < 1) { const r = lerp2([lx, lz], [px, 20], ss(u)), v = D(r[0], r[1]); p.x = v.x; p.z = v.z; p.ry = faceTo(lx, lz, px, 20); walk(p, t, k); }
      else p.y += .25;
      if (runSlow(name, t)) walk(p, t, k, .6, 12);
      if (runFast(name, t)) { walk(p, t, k, 1.0, 24); p.lean = .2; }
      if (inn(t, T.ownersGrind, 83.4) && !OWNERS.includes(name) && !runFast(name, t)) { p.ry = faceTo(px, 20, -15, 20); }
      UPS.forEach((g, i) => { if (g.includes(name)) p.y += hop(t, T.ups[i], .35, 1); });
      if (atFront(name, t)) { const v = D(px, 27); p.x = v.x; p.z = v.z; p.y = v.y; p.ry = 0; p.armL = p.armR = [-.3, .3]; if (t >= T.maxed) { p.armL = p.armR = [-2.8, .4]; p.y += hop(t, T.maxed, .4, 1.2); } }
      return p;
    }
    // the race
    if (t < T.home) {
      const [sx, sz] = START[name];
      const p = DP(sx, sz, PI / 2);
      if (inn(t, T.set, T.go)) { p.lean = .3; p.armL = [.6, .1]; p.armR = [-.6, .1]; p.legs = [.4, -.4]; }
      const r = raceX(k, t);
      if (r.gone) return HIDE;
      if (r.x !== null) { const v = D(sx + r.x, sz); p.x = v.x; if (r.run) { walk(p, t, k, 1.1, 26); p.lean = .3; } }
      if (t >= T.finish + .4) both(p, t, k, .6);
      return p;
    }
  }
  // home again: chilling
  const [x, z] = CHILL[name];
  const p = NP(x, z, faceTo(x, z, 0, 0));
  if (['owner1', 'owner2', 'steve', 'opm'].includes(name)) { p.sit = 1; p.armL = [-.4, .3]; p.armR = [-.4, .3]; p.look = Math.sin(t * .8 + k) * .3; }
  if (name === 'goku' || name === 'gon') {
    p.ry = name === 'goku' ? PI / 2 : -PI / 2;
    const ph = ((t - T.home) / 2) % 2, mine = name === 'goku' ? ph < 1 : ph >= 1, u = ph % 1;
    if (!mine && u > .7) p.armL = p.armR = [-1.4, .3];
    if (mine && u < .15) { p.armR = [-2.2, .1]; }
  }
  if (name === 'ricky') { p.ry = 0; p.nod = -.45; p.armL = [-.2, .3]; p.armR = [-.2, .3]; if (t >= T.sky) p.nod = -.55; }
  return p;
}
let snakyScale = 1;
function snakyPose(t) {
  snakyScale = 1;
  const tongue = Math.floor(t * 4) % 5 === 0;
  const base = (x, y, z, ry) => ({ x, y, z, ry, rise: .6, wiggle: .6, phase: t * 1.6, tongue, coil: .3 });
  const fp = teamPose('snaky', t);
  if (fp.vis === false) return { ...HIDE };
  const p = base(fp.x, fp.y, fp.z, fp.ry);
  const w = WORLD(t);
  if (w === 'home' && t < T.tunnel) {
    if (inn(t, T.wiggle, 27.4)) { p.wiggle = 1.6; p.phase = t * 10; p.rise = .9; p.tongue = true; }
    if (t >= T.jump) { p.roll = (t - T.jump) * 5; p.coil = .8; }
  }
  if (w === 'tunnel') { p.coil = .2; p.roll = (t - T.tunnel) * 1.5; p.y += 2; }
  if (w === 'digi') {
    if (inn(t, T.hits[3] - 1.2, T.hits[3] + 1.2)) { const b = BOTS[3], u = ss(seg(t, T.hits[3] - 1.2, T.hits[3] - .4)), r = lerp2(LAND.snaky, [b[0] - 3.5, b[1]], u), v = D(r[0], r[1]); p.x = v.x; p.z = v.z; p.ry = faceTo(r[0], r[1], b[0], b[1]); if (u > 0 && u < 1) { p.wiggle = 1.3; p.phase = t * 9; p.coil = 0; } if (inn(t, T.hits[3] - .3, T.hits[3] + .4)) { p.lunge = 2.4; p.rise = .2; } }
    if (inn(t, T.hits[3] + 1.2, 61.6)) { const b = BOTS[3], v = D(b[0] - 3.5, b[1]); p.x = v.x; p.z = v.z; p.rise = 1; p.wiggle = 1.2; p.phase = t * 7; }
    const running = t >= 69 && t < 93.4 ? (runSlow('snaky', t) || runFast('snaky', t)) : (t >= T.go && t < T.finish + .4);
    if (running) { p.wiggle = 1.4; p.phase = t * (runFast('snaky', t) || t >= T.go ? 18 : 9); p.coil = 0; p.rise = .5; }
    if (t >= T.maxed && t < 93.4) { p.rise = 1.2; p.tongue = true; }
    if (t >= T.finish + .4 && t < T.home) { p.rise = .9 + Math.abs(Math.sin(t * 6)) * .35; p.wiggle = 1.3; p.phase = t * 7; p.tongue = true; }
  }
  if (w === 'home' && t >= T.home) { p.coil = 1; p.rise = 0; p.wiggle = .1; p.phase = t * .5; p.blink = true; p.tongue = false; p.ry = -PI / 2; }
  return p;
}
function petPose(i, t) {
  if (t < T.pets + i * .2 || t >= T.home) return HIDE;
  const name = TEAM[i], o = name === 'snaky' ? snaky.root : F[name].root;
  if (!o.visible) return HIDE;
  const race = t >= 93.4, run = race ? (t >= T.go && t < T.finish + .4) : (runSlow(name, t) || runFast(name, t));
  const off = race ? V(-2.8, 0, 0) : atFront(name, t) ? V(2.2, 0, 1.6) : V(0, 0, 2.6);
  const v = o.position.clone().add(off);
  const u = seg(t, T.pets + i * .2, T.pets + i * .2 + .3);
  const ry = race || !atFront(name, t) ? PI / 2 : 0;
  return { x: v.x, y: race ? DY : v.y - (atFront(name, t) ? 0 : .25) + .25, z: v.z, ry, scale: eo(u) + .001, run: run ? t : 0, wag: t, hop: run ? Math.abs(Math.sin(t * 14 + i)) * .5 : hop(t % 1.7, .2 + i * .1, .3, .4) };
}
function botPose(i, t) {
  if (t < T.bots || t >= 61.6) return HIDE;
  const b = BOTS[i], from = [b[0] + 30, b[1] - 6], u = ss(seg(t, T.bots + i * .25, T.botsStop + i * .15)), r = lerp2(from, b, u);
  const p = DP(r[0], r[1], faceTo(r[0], r[1], -4, 18));
  if (u < 1) walk(p, t, i, .5, 10); else p.armL = p.armR = [-1.2, .2];
  const th = T.hits[i]; if (t >= th) { const v = t - th; if (v > 1.4) return HIDE; p.x += v * 22; p.y += v * 14 - v * v * 6; p.lean = -v * 8; p.roll = v * 5; jumpPose(p); }
  return p;
}
function rivalPose(i, t) {
  if (t < T.rivals || t >= T.home) return HIDE;
  const [sx, sz] = RSTART[i], p = DP(sx, sz, PI / 2);
  if (inn(t, T.set, T.go)) { p.lean = .3; p.legs = [.4, -.4]; }
  if (t >= T.go + .3) { const u = seg(t, T.go + .3, T.home); p.x = D(sx + u * 9 + i * u * 2, sz).x; walk(p, t, i, .5, 9); }
  if (inn(t, T.win - .4, T.home)) { p.ry = PI / 2; p.armL = p.armR = [-.6, .8]; p.nod = .25; }
  return p;
}

// ============ state ============
const headOf = n => n === 'snaky' ? snaky.head.getWorldPosition(V()) : F[n].root.position.clone().add(V(0, 7.4, 0));
function state(t0) {
  const t = q(t0), st = shotAt(t0), w = WORLD(t0);
  setDusk(set, scene, w === 'digi' ? 0 : w === 'tunnel' ? .4 : .8);
  LAV.forEach((l, i) => { l.userData.tex.offset.set(t0 * .02 * (i ? -1 : 1), t0 * .015); });
  Object.entries(F).forEach(([k, f], i) => { const p = teamPose(k, t); f.pose({ ...p, blink: p.blink ?? blink(t, i + 3) }); });
  const sp = snakyPose(t); snaky.pose({ ...sp, blink: sp.blink ?? blink(t, 1) }); snaky.root.scale.setScalar(sp.vis === false ? .001 : snakyScale); snaky.root.visible = sp.vis !== false;
  pets.forEach((m, i) => m.pose(petPose(i, t)));
  bots.forEach((b, i) => b.pose(botPose(i, t)));
  rivals.forEach((r, i) => r.pose({ ...rivalPose(i, t), blink: blink(t, i + 9) }));
  rpets.forEach((m, i) => { const r = rivals[i].root; if (!r.visible) { m.pose(HIDE); return; } m.pose({ x: r.position.x - 2.8, y: DY, z: r.position.z, ry: PI / 2, run: t >= T.go + .3 ? t : 0, wag: t, hop: t >= T.go + .3 ? Math.abs(Math.sin(t * 9 + i)) * .3 : 0 }); });
  // the home portal
  const pu = ss(seg(t0, T.portal, T.portalBig)) * (1 - ss(seg(t0, T.jump + 1.4, T.jump + 2.2)));
  portal.root.visible = pu > .01; portal.root.scale.setScalar(pu + .001); portal.disk.rotation.z = t0 * 3; portal.light.intensity = 300 * pu;
  const su = ss(seg(t0, T.land - .6, T.land)) * (1 - ss(seg(t0, T.landEnd + .6, T.landEnd + 1.4)));
  skyPortal.root.visible = su > .01; skyPortal.root.scale.setScalar(su + .001); skyPortal.disk.rotation.z = -t0 * 3;
  // the tunnel flies past
  tunnel.tex.offset.y = -t0 * 1.6;
  tunnel.cubes.forEach((m, i) => { const a = hash(i) * PI * 2, r = 4 + hash(i * 3.3) * 8, z = ((hash(i * 7.1) * 140 + t0 * 70) % 140) - 110; m.position.set(Math.cos(a) * r, Math.sin(a) * r, z); m.rotation.set(t0 * 2 + i, t0 * 3, i); });
  // speed streaks and power glow
  TEAM.forEach((n, i) => {
    const o = n === 'snaky' ? snaky.root : F[n].root, s = streaks[i], a = auras[i];
    let L = 0;
    if (o.visible && w === 'digi') {
      if (t < 93.4 && runFast(n, t) && lvl(n, t) > .9) L = 7;
      if (t >= 93.4) { const r = raceX(i, t); if (r.speed) L = 12; }
    }
    s.set(L, 1); s.position.copy(o.position); s.rotation.y = 0;
    const glowOn = o.visible && ((OWNERS.includes(n) && inn(t0, T.speed, 93.4)) || inn(t0, T.maxed, 93.4));
    a.visible = glowOn; if (glowOn) { a.position.copy(o.position).add(V(0, -.5, 0)); a.scale.set(1.3, 1, 1.3); a.material.opacity = .14 + .06 * Math.sin(t0 * 10 + i); }
  });
  // Goku's blast at a guard
  gbeam.update(t0, T.hits[1] - .3, .8, goku.arms[1].hand.getWorldPosition(V()), D(BOTS[1][0], BOTS[1][1], 4));
  // catch
  const ph = ((t0 - T.home) / 2) % 2, bu = ph % 1, A = N(-4.4, 11, 5.5), B = N(6.4, 11, 5.5);
  ball.visible = t0 >= T.home; if (ball.visible) { ball.position.copy(ph < 1 ? A : B).lerp(ph < 1 ? B : A, bu); ball.position.y += Math.sin(bu * PI) * 6; }
  dz.visible = false;
  confetti.update(t0, T.finish, inn(t0, T.finish, T.home), D(46, 6));
  puffs.update(t);
  return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.portal, N(14, 0, 2), 14, '#c27aff', 1.4);
  pf(T.land + 1, D(-4, 18, 1), 24, '#e8e8e8', 2);
  BOTS.forEach((b, i) => pf(T.hits[i], D(b[0], b[1], 3), 16, '#3af0ff', 1.2));
  [0, 2].forEach(k => pf(T.tele, D(PADX(k), 20, 1), 12, '#7af6ff', 1.2));
  [0, 2].forEach(k => pf(T.tele + .1, D(PADX(k), 27, 1), 12, '#7af6ff', 1.2));
  pf(T.rivals, D(-38, -6.5, 1), 22, '#c27aff', 1.6);
  pf(T.tele1, D(-8, 6, 1), 24, '#7af6ff', 2); pf(T.tele1 + .2, D(24, 6, 1), 24, '#7af6ff', 2);
  pf(T.finish, D(38, 6, 1), 20, '#ffd23a', 1.6);
}

// ============ camera ============
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 46, focus = null, aper = 100, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const sk = (list, d = .35, a = .25) => list.some(h => inn(t, h, h + d)) ? a : 0;
  switch (name) {
    case 'open': { const w = eio(seg(t, .5, 7.8)); pos = Nc(10, 46, 86).lerp(Nc(-2, 20, 46), w); look = Nc(0, 0, -8).lerp(Nc(-6, 3, -1), w); fov = 44; focus = Nc(-8, 3, 0); aper = 50; span = 70; break; }
    case 'idea': pos = L(Nc(0, 11, 30), Nc(-1, 10.5, 28)); look = Nc(-7, 5, 0); focus = Nc(-6, 4, 0); aper = 90; span = 45; break;
    case 'gear': pos = L(Nc(10, 9, 20), Nc(9, 8.5, 19)); look = Nc(-9, 4, 1); focus = Nc(-9, 4, 1); aper = 100; span = 45; break;
    case 'portal': pos = L(Nc(-26, 12, 24), Nc(-24, 11, 22)); look = Nc(6, 7, 0); focus = Nc(14, 8, 0); aper = 60; span = 50; break;
    case 'jump': pos = L(Nc(0, 9, 32), Nc(1, 9, 30)); look = Nc(4, 6, 0); focus = Nc(4, 5, 0); aper = 70; span = 50; shake = sk([T.jump], .4, .2); break;
    case 'tunnel': pos = TP.clone().add(V(Math.sin(t) * 1.2, 1 + Math.cos(t * .8), 22)); look = TP.clone().add(V(0, -1, -10)); fov = 56; focus = TP.clone().add(V(0, -2, -8)); aper = 40; span = 30; shake = .15; break;
    case 'land': pos = L(Dc(-4, 13, 56), Dc(-4, 12, 52)); look = Dc(-4, 6, 18); focus = Dc(-4, 4, 18); aper = 60; span = 50; shake = sk([T.land + 1], .5, .3); break;
    case 'bots': pos = L(Dc(4, 14, 54), Dc(5, 13, 51)); look = Dc(5, 4, 18); focus = Dc(4, 4, 18); aper = 60; span = 55; break;
    case 'fight': pos = L(Dc(0, 11, 48), Dc(1, 11, 46)); look = Dc(4, 4, 18); focus = Dc(4, 4, 18); aper = 70; span = 50; shake = sk(T.hits, .3, .25); break;
    case 'games': pos = L(Dc(-6, 8, 48), Dc(-6, 8.5, 46)); look = Dc(-4, 9, 14); focus = Dc(-4, 4, 18); aper = 80; span = 45; break;
    case 'pets': pos = L(Dc(0, 14, 54), Dc(0, 13, 51)); look = Dc(0, 3, 20); focus = Dc(0, 3, 20); aper = 50; span = 55; break;
    case 'owners': pos = L(Dc(-12, 11, 52), Dc(-11, 11, 50)); look = Dc(-14, 4, 21); focus = Dc(-14, 4, 21); aper = 90; span = 45; shake = sk([T.tele], .3, .2); break;
    case 'levelup': pos = L(Dc(10, 11, 46), Dc(9, 11, 44)); look = Dc(8, 4, 20); focus = Dc(8, 4, 20); aper = 70; span = 50; break;
    case 'powerful': pos = L(Dc(0, 9, 52), Dc(0, 8.5, 49)); look = Dc(0, 5, 24); focus = Dc(0, 4, 27); aper = 50; span = 55; shake = sk([T.maxed], .4, .25); break;
    case 'rivals': pos = L(Dc(-18, 9, 6), Dc(-19, 8.5, 5)); look = Dc(-39, 4, 1); focus = Dc(-38, 4, 1); aper = 80; span = 45; break;
    case 'ready': pos = L(Dc(-19, 7.5, 6), Dc(-20, 7.5, 6)); look = Dc(-39, 4, 3); focus = Dc(-38, 4, 3); aper = 120; span = 40; break;
    case 'race': pos = Dc(0, 24, 62); look = Dc(2, 2, 0); fov = 48; focus = Dc(0, 2, 4); aper = 30; span = 70; shake = sk([T.go, T.tele1], .3, .2); break;
    case 'finish': pos = L(Dc(68, 10, 14), Dc(67, 10, 13)); look = Dc(44, 4, 5); focus = Dc(46, 4, 6); aper = 80; span = 45; break;
    case 'won': pos = L(Dc(-24, 9, 24), Dc(-25, 9, 23)); look = Dc(-36, 4, -5); focus = Dc(-34, 4, -6); aper = 90; span = 45; break;
    case 'chill': pos = L(Nc(4, 22, 50), Nc(2, 20, 46)); look = Nc(4, 2, 0); focus = Nc(0, 2, 2); aper = 50; span = 65; break;
    case 'catch': pos = L(Nc(1, 8, 30), Nc(1, 8, 28)); look = Nc(1, 5, 10); focus = Nc(1, 5, 11); aper = 80; span = 45; break;
    case 'sky': pos = L(Nc(3, 3.5, 6), Nc(3.5, 3.2, 5)); look = Nc(-3, 12, -14); focus = Nc(-2, 6, -9); aper = 100; span = 40; break;
    default: pos = Nc(4, 22, 50); look = Nc(4, 2, 0); focus = Nc(0, 2, 2); aper = 50; span = 65;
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
function serverIcon(x, y, r, col) {
  g.save(); g.translate(x, y); g.fillStyle = col; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = r * .08; g.beginPath(); g.ellipse(0, 0, r * .45, r, 0, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(-r, 0); g.lineTo(r, 0); g.stroke(); g.beginPath(); g.ellipse(0, 0, r, r * .4, 0, 0, 7); g.stroke();
  g.lineWidth = r * .1; g.strokeStyle = '#fff'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.restore();
}
// Ricky's idea: a whole new universe of servers and games
function ideaCard(t) {
  const t0 = T.idea + .3, t1 = 18.4; if (!inn(t, t0, t1)) return;
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .35, t1)), u = eo(seg(q(t), t0, t0 + .35));
  const cx = 1420, cy = 360;
  g.save(); g.globalAlpha = a; g.translate(cx, cy); g.scale(u, u);
  g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.roundRect(-380, -230, 760, 460, 60); g.fill();
  [[-330, 250, 26], [-380, 300, 16]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
  serverIcon(0, -40, 110, '#2f9fe0');
  const icons = [['#ff4fd8', -250, -120], ['#ffd23a', 250, -120], ['#7dff7a', -250, 60], ['#ff8a2a', 250, 60]];
  icons.forEach(([c, x, y], i) => { const s = seg(t, t0 + .5 + i * .3, t0 + .8 + i * .3); if (s <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.roundRect(-46, -46, 92, 92, 18); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.moveTo(-14, -22); g.lineTo(24, 0); g.lineTo(-14, 22); g.closePath(); g.fill(); g.restore(); });
  g.fillStyle = '#1b1b22'; g.font = '700 50px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A WHOLE NEW UNIVERSE!', 0, 170);
  g.restore();
}
// the list of games on the new server
const GAMES = [['Obby Tower', '#ff8a2a'], ['Block Tycoon', '#2f9fe0'], ['Hide and Seek', '#a83fd0'], ['Speed Run for Pets', '#2fbf4a'], ['Pizza Shop', '#ff4fd8']];
function gameList(t) {
  const t0 = T.list, t1 = T.listEnd; if (!inn(t, t0, t1)) return;
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .35, t1)), dx = (1 - eo(seg(q(t), t0, t0 + .35))) * 700;
  const x = 1100 + dx, y = 120, w = 720, h = 640;
  g.save(); g.globalAlpha = a;
  g.fillStyle = 'rgba(18,20,26,.88)'; g.beginPath(); g.roundRect(x, y, w, h, 36); g.fill(); g.lineWidth = 6; g.strokeStyle = '#3ac4e8'; g.stroke();
  g.fillStyle = '#fff'; g.font = '700 50px Fredoka'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('GAMES', x + 50, y + 70);
  const sel = t >= T.found ? 3 : Math.floor(clamp((t - t0 - .5) * 1.3, 0, 3.99));
  GAMES.forEach(([name, c], i) => {
    const ry = y + 150 + i * 96, on = i === sel, s = seg(t, t0 + .3 + i * .12, t0 + .5 + i * .12);
    g.globalAlpha = a * s;
    g.fillStyle = on ? (t >= T.found ? '#2fbf4a' : 'rgba(255,255,255,.22)') : 'rgba(255,255,255,.08)'; g.beginPath(); g.roundRect(x + 30, ry - 40, w - 60, 80, 20); g.fill();
    g.fillStyle = c; g.beginPath(); g.roundRect(x + 50, ry - 28, 56, 56, 12); g.fill();
    g.fillStyle = '#fff'; g.font = `${on ? 700 : 600} 40px Fredoka`; g.fillText(name, x + 130, ry + 2);
    if (i === 3) { for (let k = 0; k < 3; k++) { g.fillStyle = '#f2cd37'; g.beginPath(); g.arc(x + w - 150 + k * 34, ry, 9, 0, 7); g.fill(); } }
  });
  g.globalAlpha = a;
  if (t >= T.found) { const s = seg(q(t), T.found, T.found + .2), sc = s < 1 ? 1.8 - .8 * s : 1; g.save(); g.translate(x + w / 2, y + h - 40); g.rotate(-.06); g.scale(sc, sc); g.font = '700 54px Fredoka'; const tw = g.measureText('FOUND IT!').width + 60; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-tw / 2, -42, tw, 84, 22); g.fill(); g.fillStyle = '#2fbf4a'; g.textAlign = 'center'; g.fillText('FOUND IT!', 0, 4); g.restore(); }
  g.restore();
}
// speed bars over each racer's head
function speedBars(t) {
  if (!inn(t, T.run - .2, 93.4)) return;
  const a = seg(t, T.run - .2, T.run + .2) * (1 - seg(t, 93.0, 93.4));
  TEAM.forEach(n => {
    const o = n === 'snaky' ? snaky.root : F[n].root; if (!o.visible) return;
    const [x, y, z] = proj(n === 'snaky' ? snaky.head.getWorldPosition(V()).add(V(0, 3, 0)) : o.position.clone().add(V(0, 10, 0))); if (z > 1) return;
    const v = lvl(n, t), w = 120;
    g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(18,20,26,.7)'; g.beginPath(); g.roundRect(x - w / 2 - 8, y - 18, w + 16, 36, 12); g.fill();
    g.fillStyle = v >= 1 ? '#ffd23a' : '#3af0ff'; g.beginPath(); g.roundRect(x - w / 2, y - 10, w * v + .1, 20, 8); g.fill();
    if (v >= 1) { g.fillStyle = '#1b1b22'; g.font = '700 18px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MAX', x, y + 1); }
    g.restore();
  });
  UPS.forEach((grp, i) => grp.forEach((n, j) => {
    const t0 = T.ups[i]; if (!inn(t, t0, t0 + 1.1) || i === 3) return;
    const o = n === 'snaky' ? snaky.head.getWorldPosition(V()).add(V(0, 5, 0)) : F[n].root.position.clone().add(V(0, 12.5, 0)); const [x, y] = proj(o), u = seg(t, t0, t0 + 1.1);
    g.save(); g.globalAlpha = 1 - seg(u, .7, 1); g.translate(x, y - u * 60); g.font = '700 40px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 8; g.strokeStyle = '#1b1b22'; g.strokeText('LEVEL UP!', 0, 0); g.fillStyle = '#7dff7a'; g.fillText('LEVEL UP!', 0, 0); g.restore();
  }));
}
// race clock
function raceClock(t) {
  if (!inn(t, T.go, T.home - .3)) return;
  const a = seg(t, T.go, T.go + .2) * (1 - seg(t, T.home - .7, T.home - .3));
  const team = Math.min(t, T.finish) - T.go, other = t - T.go;
  const x = W - 560, y = 50;
  g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(18,20,26,.78)'; g.beginPath(); g.roundRect(x, y, 500, 170, 26); g.fill();
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '700 36px Fredoka';
  g.fillStyle = '#ffd23a'; g.fillText("RICKY'S TEAM", x + 30, y + 52); g.fillStyle = '#fff'; g.textAlign = 'right'; g.fillText(team.toFixed(1) + ' s', x + 470, y + 52);
  if (t >= T.finish) { g.fillStyle = '#2fbf4a'; g.textAlign = 'left'; g.font = '700 26px Fredoka'; g.fillText('FINISHED!', x + 30, y + 88); }
  g.textAlign = 'left'; g.font = '700 36px Fredoka'; g.fillStyle = '#c58aff'; g.fillText('OTHER SERVER', x + 30, y + 128); g.fillStyle = '#fff'; g.textAlign = 'right'; g.fillText(other.toFixed(1) + ' s', x + 470, y + 128);
  g.restore();
}
function bigWord(t, t0, d, text, col) {
  const u = seg(q(t), t0, t0 + d); if (u <= 0 || u >= 1) return;
  const s = u < .15 ? 2.2 - 8 * u : 1, a = 1 - seg(u, .75, 1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, H / 2 - 80); g.scale(s, s); g.font = '700 200px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 22; g.strokeStyle = '#1b1b22'; g.strokeText(text, 0, 0); g.fillStyle = col; g.fillText(text, 0, 0); g.restore();
}
function zzz(t) {
  if (!inn(t, T.home + .6, T.end)) return;
  const [x, y, z] = proj(snaky.head.getWorldPosition(V()).add(V(0, 2.5, 0))); if (z > 1 || x < 0 || x > W) return;
  g.save(); g.font = '700 44px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let k = 0; k < 3; k++) { const ph = ((t * .5 + k / 3) % 1); g.globalAlpha = Math.sin(ph * PI); g.lineWidth = 6; g.strokeStyle = '#1b1b22'; g.strokeText('z', x + ph * 50, y - ph * 90); g.fillStyle = '#fff'; g.fillText('z', x + ph * 50, y - ph * 90); }
  g.restore();
}
function skyTwinkle(t) {
  if (!inn(t, T.sky + .8, T.end)) return;
  const a = seg(t, T.sky + .8, T.sky + 1.6) * (.6 + .4 * Math.sin(t * 7));
  g.save(); g.globalAlpha = a; g.translate(1380, 200); g.rotate(t * .8);
  g.fillStyle = '#ff3a2a'; g.shadowColor = '#ff6a3a'; g.shadowBlur = 30; star(0, 0, 26, '#ff3a2a'); g.restore();
  if (t >= T.sky + 2.2) { const b = seg(t, T.sky + 2.2, T.sky + 2.6); g.save(); g.globalAlpha = b; g.font = '700 64px Fredoka'; g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = '#1b1b22'; g.strokeText('?', 1450, 150); g.fillStyle = '#ffd23a'; g.fillText('?', 1450, 150); g.restore(); }
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#3af0ff'; g.fillText('SEASON 12', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  flash(T.tunnel, .8, '200,120,255', .9); flash(39.6, .8); flash(T.home, .8); flash(T.maxed, .6, '120,240,255', .5); flash(T.tele, .5, '120,240,255', .5); flash(T.tele1, .5, '120,240,255', .5);
  ideaCard(t); gameList(t); speedBars(t); raceClock(t); zzz(t); skyTwinkle(t);
  nameTag(t, T.pets + 1.6, T.run + 1.5, 'Pets!', pets[1].root.position.clone().add(V(0, 4, 0)), '#ff4fd8');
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
  if (ch) {
    const u = seg(q(t), ch[0], ch[0] + .25), a = 1 - seg(t, ch[0] + 2.8, ch[0] + 3.2), dx = (1 - eo(u)) * -500;
    g.save(); g.globalAlpha = a; g.translate(70 + dx, 70);
    g.font = '700 30px Fredoka'; const w1 = g.measureText(ch[1]).width; g.font = '600 44px Fredoka'; const w2 = g.measureText(ch[2]).width;
    g.fillStyle = 'rgba(18,20,26,.66)'; g.beginPath(); g.roundRect(0, 0, Math.max(w1, w2) + 120, 124, 26); g.fill();
    brickIcon(26, 26, .8, '#3ac4e8');
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f2cd37'; g.font = '700 30px Fredoka'; g.fillText(ch[1], 90, 40);
    g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(ch[2], 90, 88); g.restore();
  }
  burst(t, T.idea, 560, 330, 'IDEA!', '#ffd23a', 1.2);
  burst(t, T.wiggle, 760, 420, 'WIGGLE!', '#7dff7a', 1.1);
  burst(t, T.portalBig - .6, 1250, 330, 'PORTAL!', '#c58aff', 1.3);
  T.count.forEach((c, i) => bigWord(t, c, .55, String(i + 1), '#fff'));
  bigWord(t, T.jump, .8, 'JUMP!', '#ffd23a');
  burst(t, T.tunnel + .6, 1300, 330, 'WHOOSH!', '#9ff6ff', 1.4);
  stamp(t, T.landEnd, T.landEnd + 2.4, 'NEW WORLD!', '#2f9fe0', 900, 320);
  burst(t, T.bots + .8, 1350, 330, 'GUARDS!', '#9ff6ff', 1.3);
  T.hits.forEach((h, k) => burst(t, h + .05, 1150 + (k % 2) * 160, 320 + (k % 2) * 60, ['POW!', 'ZAP!', 'KICK!', 'TRIP!'][k], '#ffd23a', .8));
  stamp(t, T.speed, T.speed + 1.7, 'SUPER SPEED!', '#e4731b', 1000, 320);
  burst(t, T.tele, 1200, 330, 'TELEPORT!', '#9ff6ff', 1.2);
  stamp(t, T.maxed, T.maxed + 2.6, 'MAX POWER!', '#2fbf4a', 940, 320);
  burst(t, T.rivals + .2, 1250, 330, 'CHALLENGE!', '#c58aff', 1.3);
  bigWord(t, T.ready, .75, 'READY', '#ff4f4f'); bigWord(t, T.set, .7, 'SET', '#ffd23a'); bigWord(t, T.go, .9, 'GO!', '#7dff7a');
  burst(t, T.go + .3, 1300, 360, 'ZOOM!', '#ffd23a', 1);
  burst(t, T.tele1, 900, 360, 'TELEPORT!', '#9ff6ff', 1);
  stamp(t, T.win, T.home - .3, 'WINNERS!', '#2fbf4a', 860, 320);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 13!', 0, H / 2 + 166);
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
  A('ding', T.idea); A('magic', T.idea + .3); [0, 1, 2, 3].forEach(i => A('pop', T.idea + .8 + i * .3, { v: .4 }));
  A('cheer', T.idea + 4.4, { d: 2, v: .5 });
  A('clang', T.shield, { v: .5 }); A('creak', T.stretch, { d: 1, v: .4 }); A('click', T.shoes + .6, { v: .6 }); A('click', T.shoes + 1, { v: .6 }); A('boing', T.wiggle, { v: .5 }); A('boing', T.wiggle + .5, { v: .4 });
  A('power', T.portal, { d: 1.6 }); A('magic', T.portal + .2); A('shimmer', T.portalBig);
  T.count.forEach(c => A('tick', c)); A('whoosh', T.jump); T.count.forEach((c, i) => A('boing', T.jump + i * .2, { v: .3 }));
  A('magic', T.tunnel); A('jet', T.tunnel, { d: 5.4, v: .6 }); A('whoosh', T.tunnel + 1); A('whoosh', T.tunnel + 3);
  A('magic', T.land - .5); for (let k = 0; k < 8; k++) A('thud', T.land + .6 + k * .18, { v: .4 }); A('shimmer', T.landEnd); A('stamp', T.landEnd);
  A('march', T.bots, { d: 3 }); A('buzz', T.bots + .8, { v: .4 });
  A('thwack', T.hits[0]); A('zap', T.hits[1]); A('boom', T.hits[1] + .1, { v: .5 }); A('thwack', T.hits[2]); A('bonk', T.hits[3]); T.hits.forEach(h => A('fall', h + .4, { v: .4 })); A('cheer', T.hits[3] + .6, { d: 2, v: .5 });
  A('pop', T.list); for (let k = 0; k < 4; k++) A('click', T.list + .6 + k * .77, { v: .5 }); A('ding', T.found); A('cheer', T.found + .2, { d: 1.6, v: .5 });
  for (let i = 0; i < 8; i++) A('pop', T.pets + i * .2, { v: .45 });
  A('step', T.run, { d: 4, v: .4 }); A('power', T.ownersGrind, { d: 2.6 }); A('shimmer', T.speed); A('stamp', T.speed); A('whoosh', T.speed + .2); A('poof', T.tele); A('magic', T.tele + .1);
  T.ups.forEach(u => A('ding', u)); A('power', 83.6, { d: 4 }); A('magic', T.maxed); A('stamp', T.maxed); A('cheer', T.maxed + .2, { d: 2.6 });
  A('poof', T.rivals); A('horn', T.rivals + .3, { v: .5 });
  A('tick', T.ready); A('tick', T.set); A('horn', T.go, { v: .8 }); A('whoosh', T.go + .1); A('jet', T.go, { d: 1.2, v: .6 }); A('poof', T.tele1); A('magic', T.tele1 + .1); A('whoosh', T.tele1 + .3); A('ding', T.finish); A('cheer', T.finish + .2, { d: 3 }); A('firework', T.finish + .4, { v: .5 });
  A('crickets', T.win - 1.4, { d: 1.2, v: .4 }); A('stamp', T.win); A('cheer', T.win + .1, { d: 3 }); A('firework', T.win + .8, { v: .4 });
  A('magic', T.home); for (let k = 0; k < 6; k++) A('boing', T.home + 2 + k * 2, { v: .18 }); A('shimmer', T.sky + .8);
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
