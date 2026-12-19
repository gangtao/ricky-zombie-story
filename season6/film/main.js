// Don't Splash! — season 6 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP, ground } from './set.js';
import { makeFig, makeQuad, CAST, COW, makeSword } from './figs.js';
import { addCollar, makeBan } from './figs2.js';
import { makeCrown, makeWand, makeTag, makeConfetti } from './figs3.js';
import { makeIron, makeConsole } from './figs5.js';
import { makeCarpet, makeArch, makeWave, makeSun } from './figs6.js';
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
set.town.visible = false; set.bigSword.visible = false;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const inn = (t, a, b) => t >= a && t < b;
const HIDE = { x: 0, z: -900, vis: false };
const PI = Math.PI;
const LINES = await (await fetch('lines.json')).json();
VO.forEach(v => v.text = LINES.find(l => l.id === v.id).text);

// —— the parkour course on the quilt (along x, at z = PZ) ——
const PZ = 32;
const PX = [-36, -30, -24, -18, -12, -6, 0, 6, 12, 18, 24, 30], PHB = [3, 4, 3, 5, 4, 3, 4, 5, 3, 4, 3, 4];
const START = [-42, PZ], FIN = [41, PZ], PADH = 2 * BRICK;
const course = new THREE.Group(); scene.add(course);
const pcol = ['#e4231b', '#f2cd37', '#0a63d6', '#4f9e3a'];
const PTOP = PX.map((x, i) => { const b = brick(2, 2, pcol[i % 4], { h: PHB[i] * BRICK }); const y0 = ground(x, PZ); b.position.set(x, y0, PZ); b.castShadow = b.receiveShadow = true; course.add(b); return y0 + PHB[i] * BRICK + .15; });
const pad = (x, w, d, c) => { const y0 = ground(x, PZ); for (let k = 0; k < 2; k++) { const b = brick(w, d, c, { tile: k === 1 }); b.position.set(x, y0 + k * BRICK, PZ); b.castShadow = b.receiveShadow = true; course.add(b); } return y0 + PADH; };
const STOP_Y = pad(START[0], 6, 12, '#6c6e68'), FIN_Y = pad(FIN[0], 8, 10, '#6c6e68');
const arch1 = makeArch(10, 8.4); arch1.position.set(FIN[0] - 1, FIN_Y, PZ); course.add(arch1);
const stop = i => i < 0 ? [START[0] + 1.5, STOP_Y] : i >= PX.length ? [FIN[0] - 1, FIN_Y] : [PX[i], PTOP[i]];

// —— the Don't Splash pool on the baseplate (x -24..24, z -14..14) ——
const WY = TOP + 1.0, LANES = { steve: -9, spider: -3, moo: 3, iron: 9 };
const pool = new THREE.Group(); scene.add(pool);
for (const sz of [-1, 1]) for (let x = -24; x < 24; x += 4) { const b = brick(4, 1, '#d9eef7'); b.position.set(x + 2, TOP, sz * 14.5); pool.add(b); }
for (const sx of [-1, 1]) for (let z = -14; z < 14; z += 4) { const b = brick(1, 4, '#d9eef7'); b.position.set(sx * 24.5, TOP, z + 2); pool.add(b); }
const wtex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#2f9fe0'; x.fillRect(0, 0, 256, 256); x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = 5; for (let k = 0; k < 8; k++) { x.beginPath(); for (let i = 0; i <= 256; i += 8) x.lineTo(i, k * 32 + 10 + Math.sin(i / 20 + k) * 6); x.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 4); return t; })();
const water = new THREE.Mesh(new THREE.PlaneGeometry(48, 28), new THREE.MeshPhysicalMaterial({ map: wtex, transparent: true, opacity: .86, roughness: .08, clearcoat: 1 })); water.rotation.x = -PI / 2; water.position.set(0, WY, 0); pool.add(water);
const PLAT_Y = TOP + 3 * BRICK + .15;
const L1 = new THREE.Group(), L2 = new THREE.Group(); pool.add(L1, L2);
const L1X = [-18, -12, -6, 0, 6, 12, 18];
const lcol = ['#ff7a2a', '#f2cd37', '#3aff7a', '#ff4f8b'];
Object.values(LANES).forEach((z, li) => L1X.forEach(x => { const b = brick(3, 3, lcol[li], { h: 3 * BRICK }); b.position.set(x, TOP, z); L1.add(b); }));
const L2P = [[-15, 7], [-6, 1], [1, 7], [10, 1], [17, 7]];   // [centre x, length]: giant long and tiny short platforms
Object.values(LANES).forEach((z, li) => L2P.forEach(([x, l]) => { const b = brick(l, l > 1 ? 2 : 1, lcol[li], { h: 3 * BRICK }); b.position.set(x, TOP, z); L2.add(b); }));
const L1S = [-26, ...L1X, 26], L2S = [-26, -18, -6, -2, 10, 13.6, 26];   // where feet land (long platforms: on the edge)
const arch2 = makeArch(34, 9.6); arch2.position.set(28.6, TOP, 0); pool.add(arch2);
const wave = makeWave(28); wave.visible = false; pool.add(wave);
const sun = makeSun(); sun.position.set(4, 22, -6); sun.visible = false; scene.add(sun);
const sunLight = new THREE.PointLight('#ffc870', 0, 260, 1.2); sun.add(sunLight);

// —— cast ——
const add = o => { scene.add(o.root || o); return o; };
const OWNER2 = { skin: '#c68c5c', shirt: '#1f7a4a', shirt2: '#1f7a4a', pants: '#2a3a2a', crown: true, cape: '#1d4fa0', eyes: 'dots', belt: COL.yellow, beard: '#5a3a22' };
const BOB = { skin: '#f0c8a0', shirt: '#f2cd37', pants: '#6b4426', hair: '#c47a2c', eyes: 'dots', shoes: '#3a3a3a' };
const FRIEND = { skin: '#d7a77e', shirt: '#2f7d32', shirt2: '#2f7d32', sleeves: '#2f7d32', pants: '#2a2d31', hair: '#2b1d14', eyes: 'dots', belt: '#1d4a20' };
const owners = [add(makeFig(CAST.owner)), add(makeFig(OWNER2)), add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }))];
const kCrown = makeCrown(); kCrown.position.y = 2 + PLATE; owners[2].head.add(kCrown);
const steve = add(makeFig(CAST.steve)), spider = add(makeFig(CAST.spider)), iron = add(makeIron()), bob = add(makeFig(BOB)), friend = add(makeFig(FRIEND));
const moo = add(makeQuad(COW)); addCollar(moo);
const wands = owners.map(o => { const w = makeWand(); w.position.set(0, -.2, .1); w.rotation.set(PI / 2 + .3, 0, 0); o.arms[1].hand.add(w); return w; });
const carpet = makeCarpet(); scene.add(carpet);
const con = makeConsole(); scene.add(con.root);
const jets = [-1, 1].map(sx => { const c = new THREE.Mesh(new THREE.ConeGeometry(.35, 1.4, 12), glow('#7fe8ff', 3)); c.rotation.x = PI; c.position.set(sx * .5, -.5, 0); iron.root.add(c); return c; });
function glow(c, i) { return new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i }); }
const ban = makeBan(); ban.visible = false; scene.add(ban);
const tags = { q: makeTag('q'), check: makeTag('check'), bang: makeTag('bang'), heart: makeTag('heart') };
Object.values(tags).forEach(t => { t.visible = false; scene.add(t); });
const web = P.makeBeam(scene, 16, '#ffffff');
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfetti(scene);

// —— helpers ——
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const both = (p, t, k, h = .7) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const jumpPose = p => { p.armL = p.armR = [-2.5, .4]; p.legs = [.5, -.4]; return p; };
// a hop between two points: stand for the first part of each step, then a quick arc
function arc(a, b, u, h = 3) { const e = ss(u); return { x: lerp(a[0], b[0], e), y: lerp(a[1], b[1], e) + Math.sin(u * PI) * h, z: lerp(a[2], b[2], e) }; }
function along(stops, prog, z, h = 3) {   // stops [[x, y]]; prog in hops (float); returns {x,y,z,air}
  const n = stops.length - 1, p = clamp(prog, 0, n), i = Math.min(Math.floor(p), n - 1), f = p - i;
  const u = clamp((f - .45) / .55, 0, 1);
  if (p >= n) return { x: stops[n][0], y: stops[n][1], z, air: false };
  const r = arc([stops[i][0], stops[i][1], z], [stops[i + 1][0], stops[i + 1][1], z], u, h);
  return { ...r, air: u > 0 && u < 1 };
}
const figAt = (r, ry, o = {}) => { const p = { x: r.x, y: r.y, z: r.z, ry, ...o }; if (r.air) jumpPose(p); return p; };

// —— chapter 1: the parkour race ——
const RACERS = ['spider', 'steve', 'iron', 'moo', 'bob', 'friend'];
const COURSE = [stop(-1), ...PX.map((_, i) => stop(i)), stop(PX.length)];
const WAITZ = [27, 29, 31, 33, 35, 37];
function raceProg(t) {   // leader's progress in hops along COURSE (index 0 = start pad)
  if (t < T.race) return 0;
  if (t < T.pause) return (t - T.race) / 1.1;
  if (t < T.resume) return (T.pause - T.race) / 1.1;
  return (T.pause - T.race) / 1.1 + (t - T.resume) / .85;
}
function racerAt(name, t) {
  const k = RACERS.indexOf(name);
  let pr = raceProg(t) - k * 1.0;
  if ((name === 'bob' || name === 'friend') && t >= T.resume) pr = raceProg(T.resume) - k;   // they hesitate...
  if (pr <= 0) return { x: START[0] + 1, y: STOP_Y, z: WAITZ[k], ry: PI / 2, wait: true };
  const r = along(COURSE, pr, PZ);
  return { ...r, ry: PI / 2 };
}

// —— chapter 2/3: the pool ——
const deck = (side, z) => ({ x: side * 26, y: TOP, z });
function poolAt(name, t) {   // the four players in Don't Splash
  const z = LANES[name], stopsY = (S, l2) => S.map((x, i) => [x, i === 0 || i === S.length - 1 ? TOP : PLAT_Y]);
  if (t < T.l2) {
    const S = stopsY(L1S);
    let pr = 0;
    const st = { steve: 0, spider: .15, moo: .3, iron: .45 }[name];
    if (t >= T.cross + st) pr = (t - T.cross - st) / .8;
    if (name === 'steve') pr = Math.min(pr, 6);   // waits on the platform at x 12...
    let r = along(S, pr, z);
    if (name === 'steve' && t >= T.slip) {   // ...slips into the water, gets pulled back up by Spider-Man
      const a = [12, PLAT_Y, z], w = [15.4, WY - 2.2, z], top = [18, PLAT_Y, z];
      if (t < T.splashIn) r = { ...arc(a, w, seg(t, T.slip, T.splashIn), 2), air: true };
      else if (t < T.pull) r = { x: w[0], y: WY - 2.2 + Math.sin(t * 9) * .15, z, air: false, swim: true };
      else if (t < T.pulled) { const u = ss(seg(t, T.pull, T.pulled)); r = { x: lerp(w[0], 17.2, u), y: lerp(w[1], PLAT_Y, u), z, air: false, swim: true }; }
      else r = along([[18, PLAT_Y], [26, TOP]], (t - 61.0) / .8, z);
    }
    if (name === 'spider' && t >= T.help - .6) {   // back from the finish to help
      if (t < T.help) r = { ...arc([26, TOP, z], [18.8, PLAT_Y, LANES.steve], seg(t, T.help - .6, T.help), 3), air: true };
      else if (t < 61.2) r = { x: 18.8, y: PLAT_Y, z: LANES.steve, air: false };
      else r = { ...along([[18.8, PLAT_Y], [26, TOP]], (t - 61.2) / .8 * 1, LANES.steve - 1.4) };
    }
    return r;
  }
  // level 2
  const S = stopsY(L2S);
  if (name === 'iron') {
    if (t < T.liftoff) return { ...deck(-1, z) };
    const u = seg(t, T.liftoff, T.liftoff + 1.2), x = -26 + Math.max(0, t - T.liftoff - 1.2) * 1.05;
    return { x, y: TOP + 7 * ss(u) + Math.sin(t * 2) * .3, z, air: false, fly: true };
  }
  if (name === 'spider') {
    if (t < T.zip) return deck(-1, z);
    const legs = [[-26, TOP], [-6, PLAT_Y], [10, PLAT_Y], [26, TOP]], u = seg(t, T.zip, T.zipEnd) * 3, i = Math.min(2, Math.floor(u)), f = u - i;
    if (u >= 3) return deck(1, z);
    return { ...arc([legs[i][0], legs[i][1], z], [legs[i + 1][0], legs[i + 1][1], z], f, 7), air: true, swing: i };
  }
  const iv = name === 'moo' ? 3.25 : 1.5, pr = t < T.hop2 ? 0 : (t - T.hop2 - (name === 'moo' ? .4 : 0)) / iv;
  return along(S, pr, z, name === 'moo' ? 2.2 : 3);
}

// —— per character ——
const ENDLINE = { o0: -10.5, o1: -7.5, o2: -4.5, steve: -1.5, spider: 1.5, moo: 4.8, bob: 8.5, friend: 11.5 };
function endAt(key, t) {   // chapter 5: line up, cross together, relax
  const z = ENDLINE[key], u = ss(seg(t, T.cross2, T.cross2 + 1.0));
  if (t < T.relax) return { x: lerp(25.6, 31.5, u), y: ground(lerp(25.6, 31.5, u), z) + hop(t, T.cross2, 1.0, 1.4), z, ry: PI / 2, cross: u > 0 && u < 1 };
  return { x: 33, y: ground(33, z), z, ry: PI / 2 - .15 * Math.sign(z), relax: true };
}
function figPose(key, t) {
  let p;
  const isOwner = key[0] === 'o', oi = isOwner ? +key[1] : -1;
  if (t >= T.line) {
    if (key === 'iron') return HIDE;
    const e = endAt(key, t); p = { x: e.x, y: e.y, z: e.z, ry: e.ry };
    if (e.cross) jumpPose(p);
    if (inn(t, T.cross2 + 1.0, T.relax)) both(p, t, oi + 5, .8);
    if (e.relax) { p.sit = 1; p.y += .2; p.armL = [-.2, .5]; p.armR = [-.2, .5]; p.lean = -.25; p.look = Math.sin(t * .7 + z(key)) * .2; }
    return p;
  }
  if (t < T.l1) {   // chapter 1
    if (isOwner) {
      const sp = [START[0] - 2.2, STOP_Y, [29, 32, 35][oi]];
      if (t < T.board) p = { x: sp[0], y: sp[1], z: sp[2], ry: PI / 2 };
      else {
        const c = carpetAt(t), off = [-2, 0, 2][oi];
        const u = seg(t, T.board + oi * .25, T.board + .6 + oi * .25), from = [sp[0], sp[1], sp[2]], to = [c.x, c.y + .3, c.z + off];
        p = u < 1 ? { ...arc(from, to, u, 2), ry: PI / 2 } : { x: c.x, y: c.y + .3, z: c.z + off, ry: PI / 2 };
        if (u > 0 && u < 1) jumpPose(p);
        if (t >= T.land + .4) { const v = seg(t, T.land + .4 + oi * .2, T.land + 1 + oi * .2); const fp = [FIN[0] + 2, FIN_Y, [29, 32, 35][oi]]; p = v < 1 ? { ...arc([c.x, c.y + .3, c.z + off], fp, v, 1.5), ry: PI / 2 } : { x: fp[0], y: fp[1], z: fp[2], ry: -PI / 2 }; }
        if (inn(t, T.rise, T.land)) { p.armL = [-2.7, .5]; p.armR = [-2.4, .2]; p.look = Math.sin(t * 2 + oi) * .3; }
      }
      if (inn(t, T.buy - .2, T.buy + .9)) { p.armR = [-2.7, .1]; p.y += hop(t, T.buy, .35, .5); }
      if (inn(t, T.pause, 26.6) && t > T.land + 1.5) { p.armL = [-.4, .9]; p.armR = [-.4, .9]; p.look = .2; }   // hands on hips, waiting
      if (inn(t, T.flung, 31)) both(p, t, oi, .5);
    } else {
      if (key === 'moo') { /* handled below */ }
      const r = racerAt(key, t);
      p = { x: r.x, y: r.y, z: r.z, ry: r.ry };
      if (r.air) jumpPose(p);
      if (r.wait) { p.ry = PI / 2; if (inn(t, T.buy, T.race)) p.look = -.6; }
      if (inn(t, T.pause, T.web) && key !== 'spider') { p.armL = [-2.8 + Math.sin(t * 9) * .2, .5]; p.armR = [-2.0, .2]; p.y += hop(t, T.pause + .1 * RACERS.indexOf(key), .35, .6); p.ry = PI / 2 + .5; }
      if (key === 'spider') {
        if (inn(t, T.pause, T.web)) { p.armL = [-2.7, .4]; p.armR = [-1.0, .2]; }
        if (inn(t, T.web, T.fling)) { p.armR = [-1.9, 0]; p.armL = [-.6, .4]; p.lean = -.1; }
        if (inn(t, T.fling, T.flung)) { const u = seg(t, T.fling, T.flung); const a = [PX[8], PTOP[8], PZ], b = [FIN[0] - 2.4, FIN_Y, PZ - 1.6]; Object.assign(p, arc(a, b, u, 13)); p.armR = [-2.9, 0]; p.armL = [-2.2, .5]; p.lean = .3; p.legs = [.6, -.4]; }
        if (t >= T.flung) { p = { x: FIN[0] - 2.4, y: FIN_Y, z: PZ - 1.6, ry: PI / 2 }; if (t < 31.5) both(p, t, 3, .8); }
      }
      if ((key === 'bob' || key === 'friend') && t >= T.resume) {
        const k = RACERS.indexOf(key), i0 = Math.floor(raceProg(T.resume) - k) - 1, a = COURSE[i0 + 1], f0 = key === 'bob' ? T.fall[0] : T.fall[1];
        p = { x: a[0], y: a[1], z: PZ, ry: PI / 2, roll: Math.sin(t * 7 + k) * .08, armL: [-1.4, 1.0], armR: [-1.4, 1.0] };
        if (t >= f0) { const u = seg(t, f0, f0 + .9); const gx = a[0] + 3.6, gy = ground(a[0] + 3.6, PZ + (key === 'bob' ? 2.4 : -2.4)); Object.assign(p, arc([a[0], a[1], PZ], [gx, gy, PZ + (key === 'bob' ? 2.4 : -2.4)], u, 2)); p.lean = -PI / 2 * ss(seg(u, .5, 1)); p.armL = p.armR = [-2.8, .8]; p.roll = 0; }
      }
      if (t >= 34.5 && !['bob', 'friend'].includes(key) && p.x > FIN[0] - 6) { const z0 = { spider: PZ - 1.6, steve: PZ + 1.6, iron: PZ - 3.6, moo: PZ + 3.6 }[key]; p.z = lerp(PZ, z0, ss(seg(t, 34.5, 35.2))); if (key === 'spider') p.z = PZ - 1.6; both(p, t, RACERS.indexOf(key), .5); }
    }
  } else {        // chapters 2–4: the pool
    if (isOwner) {
      const zs = [-12.4, 12.4, 16.6][oi], side = t >= T.tele + .5 + oi * .2 ? 1 : -1;
      p = { ...deck(side, zs), ry: side < 0 ? PI / 2 : -PI / 2 };
      const tu = seg(t, T.tele + oi * .2, T.tele + .5 + oi * .2); if (tu > 0 && tu < 1) p.scale = Math.abs(1 - 2 * tu) + .001;
      if (t >= T.l2 && t < T.l2 + .1) p = { ...deck(1, zs), ry: -PI / 2 };
      if (t >= T.l2) p = { ...deck(1, zs), ry: -PI / 2 };
      if (t >= T.scan) { p.armR = [-1.6 + Math.sin(t * 3 + oi) * .3, .2 + Math.sin(t * 2 + oi) * .3]; p.look = Math.sin(t * 1.3 + oi) * .4; }
      if (inn(t, T.ban - .4, T.ban + 1.0)) { p.armR = [-2.9, .1]; p.lean = -.05; }
      if (inn(t, T.gone, 104.6)) both(p, t, oi, .6);
    } else if (key === 'bob' || key === 'friend') return HIDE;
    else {
      const r = poolAt(key, t);
      p = { x: r.x, y: r.y, z: r.z, ry: PI / 2 };
      if (r.air) jumpPose(p);
      if (t < T.cross && t < T.l2) { p.x = -26; p.y = TOP; p.z = LANES[key]; if (inn(t, T.wave0, T.wave0 + 1.6)) { p.lean = -.15; p.armL = p.armR = [-1.3, .7]; } }
      if (r.swim) { p.armL = [-2.9 + Math.sin(t * 12) * .3, .3]; p.armR = [-2.9 - Math.sin(t * 12) * .3, .3]; }
      if (key === 'spider' && inn(t, T.help, T.pulled)) { p.ry = PI; p.lean = .5; p.armR = [-1.2, 0]; p.armL = [-1.2, 0]; p.z = LANES.steve - 1.4; p.x = 16.2; }
      if (key === 'spider' && r.swing !== undefined) { p.armR = [-3.0, 0]; p.armL = [-2.3, .5]; p.legs = [.6, -.4]; }
      if (key === 'iron') {
        if (inn(t, T.code - .2, T.liftoff)) { p.armL = [-1.3 + Math.sin(t * 14) * .12, .1]; p.armR = [-1.3 + Math.sin(t * 14 + 2) * .12, .1]; p.nod = .25; }
        if (r.fly) { p.armL = p.armR = [-.2, .35]; p.lean = .2; p.legs = [.15, -.15]; p.look = inn(t, 78, 81) ? -.4 : 0; }
        if (inn(t, T.ban, T.gone)) { p.roll = Math.sin(t * 18) * .15; }
        if (t >= T.gone) return HIDE;
      }
      if (t >= T.l2 && t < T.hop2 && key !== 'iron') { p.x = -26; p.y = TOP; }
      // cheering at the finish
      const done = p.x >= 25.9;
      if (done && key !== 'iron' && (inn(t, 56.6, 57.4) || inn(t, 61.9, 62.9) || inn(t, 84.9, 86.6))) both(p, t, z(key), .7);
      if (done) p.ry = -PI / 2;
      if (done && key === 'spider' && t >= T.l2) p.z = LANES.spider;
    }
  }
  return p;
}
const z = k => k.length;
function carpetAt(t) {
  const hx = START[0] - 6.5, hy = STOP_Y + 1.2;
  if (t < T.rise) return { x: hx, y: hy + Math.sin(t * 2) * .2, z: PZ, rz: 0 };
  if (t < T.fly) { const u = ss(seg(t, T.rise, T.fly)); return { x: hx, y: lerp(hy, 15, u), z: PZ, rz: Math.sin(t * 3) * .05 }; }
  if (t < T.land) { const u = seg(t, T.fly, T.land); return { x: lerp(hx, FIN[0] + 3, eio(u)), y: 15 + Math.sin(u * PI) * 3, z: PZ, rz: Math.sin(t * 3) * .06 }; }
  const u = ss(seg(t, T.land, T.land + .6)); return { x: FIN[0] + 3, y: lerp(15, FIN_Y + 5, u), z: PZ, rz: 0 };
}
function mooPose(t) {
  const p = figPose('moo', t); if (p === HIDE) return p;
  const air = p.legs && p.legs[0] === .5;
  return { x: p.x, y: p.y + (air ? .0 : 0), z: p.z, ry: p.ry, gait: t * 9, gaitAmp: air ? .6 : 0, rear: air ? .25 : (p.armL && p.armL[0] < -2.5 ? .35 : 0), roll: p.roll, look: p.look, vis: p.vis, scale: .8, headDown: p.sit ? .3 : 0 };
}

// —— state ——
let curT = 0;
function state(t0) {
  const t = q(t0), st = shotAt(t0); curT = t;
  ['o0', 'o1', 'o2'].forEach((k, i) => owners[i].pose({ ...figPose(k, t), blink: blink(t, i) }));
  const F = { steve, spider, iron, bob, friend };
  for (const [k, f] of Object.entries(F)) f.pose({ ...figPose(k, t), blink: k !== 'iron' && blink(t, z(k) + 4) });
  moo.pose(mooPose(t));
  wands.forEach(w => { w.visible = t >= T.scan - .3 && t < T.line; w.userData.tip.material.emissiveIntensity = 1.5 + Math.sin(t0 * 8) * .8; });
  // levels
  course.visible = t0 < T.l1 + .01 || st[2] === 'open';
  L1.visible = t < T.l2; L2.visible = t >= T.l2;
  wtex.offset.set(t0 * .02, Math.sin(t0 * .5) * .02);
  // the wave
  const wt = [T.wave0, ...T.waves].find(w => inn(t0, w, w + 1.0));
  wave.visible = wt !== undefined && t0 < T.l2;
  if (wave.visible) { const u = seg(t0, wt, wt + 1.0); wave.position.set(lerp(-23, 23, u), WY - .4, 0); wave.scale.set(1, .6 + .4 * Math.sin(u * PI), 1); }
  // carpet
  const c = carpetAt(t); carpet.position.set(c.x, c.y, c.z); carpet.rotation.set(0, 0, c.rz);
  carpet.visible = inn(t, T.buy, T.l1); carpet.scale.setScalar(Math.max(.001, ss(seg(t0, T.buy, T.buy + .4))));
  // console + jets
  con.root.visible = inn(t, T.code - .4, T.liftoff + .6);
  con.root.position.set(-26 + 1.6, TOP, LANES.iron); con.root.rotation.y = PI / 2;
  con.scr.material.opacity = .5 + Math.sin(t0 * 20) * .15; con.ring.rotation.z = t0 * 2; con.lines.forEach((l, k) => l.scale.x = .4 + .6 * Math.abs(Math.sin(t0 * 3 + k)));
  jets.forEach(j => { j.visible = inn(t, T.liftoff, T.gone); j.scale.setScalar(.6 + .3 * Math.abs(Math.sin(t0 * 30 + j.position.x))); });
  // ban
  ban.visible = inn(t0, T.ban, T.gone + .4);
  if (ban.visible) { ban.position.copy(iron.root.position).add(V(.5, 4.2, 0)); ban.rotation.y = -PI / 2 + .3; ban.scale.setScalar(2.2 * eo(seg(t0, T.ban, T.ban + .3)) + .001); }
  // tags (face the camera)
  const tagAt = (tg, on, obj, dy = 9) => { tg.visible = on; if (on) { tg.position.copy(obj.root.position).add(V(0, dy, 0)); tg.scale.setScalar(2.6); } };
  tagAt(tags.q, inn(t, T.q, T.clear), spider); tagAt(tags.check, inn(t, T.clear, T.bang + 1.6) || inn(t, T.mooIn + .2, T.mooIn + 2.6), inn(t, T.clear, 99) ? spider : moo, inn(t, T.clear, 99) ? 9 : 7);
  tagAt(tags.bang, inn(t, T.bang, T.gone), iron, 9.5);
  // web
  const sp = spider;
  const webOn = (a, b) => { sp.root.updateMatrixWorld(true); const A = sp.arms[1].hand.getWorldPosition(V(0, 0, 0)); web.update(t0, a, b - a, A, WEBTO(t0)); };
  if (inn(t0, T.web, T.flung)) webOn(T.web, T.flung);
  else if (inn(t0, T.zip, T.zipEnd)) { const i = Math.floor(seg(t0, T.zip, T.zipEnd) * 3); webOn(T.zip + i, T.zip + i + 1); }
  else web.update(t0, -9, 0, V(0, 0, 0), V(0, 0, 0));
  // ending
  sun.visible = t0 >= T.relax - .5; sun.position.y = lerp(8, 22, eo(seg(t0, T.relax - .5, T.relax + 1.5))); sun.rotation.z = t0 * .1;
  sunLight.intensity = sun.visible ? 2500 : 0;
  setDusk(set, scene, ss(seg(t0, T.relax - .5, T.relax + 1.5)) * .8);
  confetti.update(t0, T.cross2 + 1.0, t0 > T.cross2 + 1.0);
  puffs.update(t);
  return st;
}
function WEBTO(t) {
  if (t < T.l1) return V(FIN[0] - 1, FIN_Y + 11, PZ);
  const i = Math.floor(seg(t, T.zip, T.zipEnd) * 3); return V([-12, 4, 20][i], 22, LANES.spider);
}
{
  const pf = (t, x, y, z, n = 14, c, s = 1) => puffs.add(t, V(x, y, z), n, c, s);
  pf(T.buy, START[0] - 6.5, STOP_Y + 1.5, PZ, 14, '#f2cd37', .9);
  pf(T.flung, FIN[0] - 2.4, FIN_Y, PZ - 1.6, 10, '#e8e8e8', .8);
  for (const [i, f] of T.fall.entries()) pf(f + .9, -14 + i * 2, 1, PZ + (i ? -2.4 : 2.4), 12, '#e8e8e8', 1);
  [0, 1, 2].forEach(oi => { pf(T.tele + oi * .2, -26, 3, [-12.4, 12.4, 16.6][oi], 12, '#c06bff', .8); pf(T.tele + .5 + oi * .2, 26, 3, [-12.4, 12.4, 16.6][oi], 12, '#c06bff', .8); });
  pf(T.splashIn, 15.4, WY + .5, LANES.steve, 20, '#bfe8ff', 1.3); pf(T.pulled - .2, 17, WY + .5, LANES.steve, 10, '#bfe8ff', .8);
  pf(T.liftoff, -26, TOP + .5, LANES.iron, 12, '#bff4ff', .8);
  pf(T.mooIn, 26, TOP + 1, LANES.moo, 10, '#ffe14a', .8);
  pf(T.gone, 0, 0, 0, 1, '#ffffff', .01);
  pf(T.cross2 + .9, 31, 2, 0, 20, '#ffe14a', 2);
}

// —— camera ——
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 40, focus = null, aper = 300, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const ironP = iron.root.position, ironTo = ironP.clone().add(V(0, 4, 0));
  switch (name) {
    case 'open': { const w = eio(seg(t, 1.2, 7)); pos = V(-90, 60, 120).lerp(V(-60, 26, 70), w); look = V(0, 0, 10).lerp(V(-30, 6, 30), w); fov = 40; focus = look.clone(); aper = 120; span = 90; break; }
    case 'start': pos = L(V(-24, 10, 39), V(-25, 10, 38)); look = V(-42, 5, 32); fov = 46; focus = V(-41, 5, 32); aper = 300; break;
    case 'carpet': pos = L(V(-60, 13, 54), V(-59, 14, 53)); look = V(-45, 6 + 5 * seg(t, T.rise, T.fly), 32); fov = 42; focus = V(-46, 7, 32); aper = 250; span = 50; break;
    case 'soar': { const cp = carpet.position; pos = cp.clone().add(V(-4, 9, 24)); look = cp.clone().add(V(4, -2, 0)); fov = 46; focus = cp.clone(); aper = 200; span = 70; break; }
    case 'unfair': pos = L(V(-12, 13, 54), V(-12, 13, 52)); look = V(-12, 7, 32); fov = 50; focus = V(-12, 7, 32); aper = 250; span = 60; break;
    case 'web': pos = L(V(26, 18, 62), V(24, 18, 60)); look = V(26, 9, 32); fov = 50; focus = V(28, 9, 32); aper = 150; span = 60; break;
    case 'hop': pos = L(V(10, 10, 52), V(14, 10, 52)); look = V(22, 7, 32); fov = 44; focus = V(22, 7, 32); aper = 250; span = 50; break;
    case 'fall': pos = L(V(-4, 11, 56), V(0, 11, 55)); look = V(-6, 5, 32); fov = 50; focus = V(-8, 5, 32); aper = 200; span = 60; break;
    case 'pool': pos = L(V(-62, 34, 46), V(-58, 32, 42)); look = V(-6, 2, 0); fov = 42; focus = V(-10, 3, 0); aper = 120; span = 60; break;
    case 'wave': pos = L(V(-38, 20, -30), V(-37, 20, -29)); look = V(-6, 2, 0); fov = 46; focus = V(-24, 4, 0); aper = 150; span = 55; shake = seg(t, T.wave0 + .3, T.wave0 + .35) * (1 - seg(t, T.wave0 + .4, T.wave0 + 1.2)) * .4; break;
    case 'tele': pos = L(V(0, 26, 40), V(0, 27, 38)); look = V(0, 2, 2); fov = 52; focus = V(0, 2, 0); aper = 100; span = 60; break;
    case 'cross': pos = L(V(-26, 16, 34), V(-20, 16, 33)); look = V(-6, 4, -1); fov = 48; focus = V(-8, 4, -2); aper = 150; span = 55; break;
    case 'first': pos = L(V(22, 16, 34), V(20, 16, 33)); look = V(10, 4, -1); fov = 48; focus = V(12, 4, -2); aper = 150; span = 55; break;
    case 'help': pos = L(V(6, 12, -24), V(7, 12, -23)); look = V(16, 2, -8); fov = 44; focus = V(16, 3, -8); aper = 250; span = 45; break;
    case 'l2': pos = L(V(-50, 30, 30), V(-46, 28, 32)); look = V(0, 2, 0); fov = 44; focus = V(-4, 3, 0); aper = 100; span = 60; break;
    case 'edge': pos = L(V(-14, 12, -30), V(-12, 12, -30)); look = V(-6, 4, -7); fov = 46; focus = V(-8, 4, -8); aper = 200; span = 50; break;
    case 'code': pos = L(V(-14, 9, 22), V(-15, 9, 21.5)); look = V(-25, 5.5, 9); fov = 40; focus = V(-25, 5, 9); aper = 300; span = 45; break;
    case 'slow': pos = ironP.clone().add(V(6, 4, 14)); look = ironTo; fov = 44; focus = ironTo; aper = 250; span = 45; break;
    case 'zip': pos = L(V(-10, 22, -30), V(6, 22, -30)); look = spider.root.position.clone().add(V(0, 3, 4)); fov = 50; focus = spider.root.position.clone(); aper = 120; span = 60; break;
    case 'moo': pos = L(V(14, 9, 14), V(15, 9, 13)); look = V(24, 4, 3); fov = 44; focus = V(24, 4, 3); aper = 300; span = 45; break;
    case 'scan': pos = L(V(10, 10, 26), V(11, 10, 25)); look = V(26, 5, 8); fov = 48; focus = V(26, 5, 8); aper = 200; span = 50; break;
    case 'who': pos = L(V(12, 20, 40), V(12, 20, 38)); look = V(10, 5, 2); fov = 54; focus = V(18, 5, 2); aper = 120; span = 60; break;
    case 'ban': pos = ironP.clone().add(V(10, 3, 12)); look = ironTo; fov = 42; focus = ironTo; aper = 250; span = 45; shake = seg(t, T.ban, T.ban + .05) * (1 - seg(t, T.ban + .1, T.ban + .5)) * .4; break;
    case 'together': pos = L(V(46, 12, 8), V(45, 12, 6)); look = V(28, 4, 0); fov = 50; focus = V(29, 4, 0); aper = 150; span = 55; break;
    default: { const w = name === 'endcard' ? 1 : eio(seg(t, T.relax, T.end)); pos = V(54, 8, 6).lerp(V(78, 22, 20), w); look = V(30, 8, 0).lerp(V(20, 12, -4), w); fov = 48; focus = V(33, 4, 0); aper = 150; span = 80; }
  }
  if (shake > 0) { const fr = Math.floor(t * 24); pos.add(V(hash(fr) - .5, hash(fr + 99) - .5, 0).multiplyScalar(shake * .9)); }
  camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  const k = set.key, fc = focus || look;
  k.target.position.copy(fc); k.position.copy(fc).add(V(-60, 110, 50)); k.target.updateMatrixWorld();
  Object.assign(k.shadow.camera, { left: -span, right: span, top: span, bottom: -span }); k.shadow.camera.updateProjectionMatrix();
  post.dof.focus = camera.position.distanceTo(fc); post.dof.aper = aper; post.dof.maxCoc = 16;
}

// —— 2D layer ——
const ov = document.getElementById('ov'), g = ov.getContext('2d');
let DURS = {};
try { const r = await fetch('voices/dur.json'); if (r.ok) DURS = await r.json(); } catch (e) { }
const voDur = v => DURS[v.id] ?? v.text.length * .065;
function brickIcon(x, y, s = 1, col = '#f2cd37') {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.roundRect(0, 8, 58, 26, 5); g.fill();
  g.beginPath(); g.roundRect(7, 0, 18, 10, 3); g.roundRect(33, 0, 18, 10, 3); g.fill(); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 28, 58, 6); g.restore();
}
function wrap(text, maxW) { const words = text.split(' '), lines = []; let cur = ''; for (const w of words) { const s = cur ? cur + ' ' + w : w; if (g.measureText(s).width > maxW && cur) { lines.push(cur); cur = w; } else cur = s; } lines.push(cur); return lines; }
function pill(text, yBottom) {
  g.font = '600 46px Fredoka'; const lines = wrap(text, 1300), tw = Math.max(...lines.map(l => g.measureText(l).width)), pw = tw + 150, ph = 30 + lines.length * 56, x = (W - pw) / 2, y = yBottom - ph;
  g.fillStyle = 'rgba(18,20,26,.62)'; g.beginPath(); g.roundRect(x, y, pw, ph, 40); g.fill();
  brickIcon(x + 30, y + ph / 2 - 17, 1);
  g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; lines.forEach((l, i) => g.fillText(l, x + 110, y + 15 + 28 + i * 56));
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
function badge(t, t0, t1, l1, l2, col, bar) {   // game-style notice in the top right
  if (!inn(t, t0, t1)) return;
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .3, t1));
  g.save(); g.globalAlpha = a; const x = W - 600, y = 60, h = bar !== undefined ? 160 : 120;
  g.fillStyle = 'rgba(18,20,26,.74)'; g.beginPath(); g.roundRect(x, y, 530, h, 26); g.fill();
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = col; g.font = '700 28px Fredoka'; g.fillText(l1, x + 34, y + 38);
  g.fillStyle = '#fff'; g.font = '600 40px Fredoka'; g.fillText(l2, x + 34, y + 82);
  if (bar !== undefined) { g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.roundRect(x + 34, y + 116, 462, 18, 9); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(x + 34, y + 116, 462 * bar + 10, 18, 9); g.fill(); }
  g.restore();
}
function players(t) {   // race counter
  if (!inn(t, 9, 37)) return;
  const a = seg(t, 9, 9.4) * (1 - seg(t, 36.6, 37)), n = t >= T.fall[1] + .9 ? 4 : t >= T.fall[0] + .9 ? 5 : 6;
  g.save(); g.globalAlpha = a; const x = W - 420, y = 60;
  g.fillStyle = 'rgba(18,20,26,.66)'; g.beginPath(); g.roundRect(x, y, 350, 120, 26); g.fill();
  g.fillStyle = '#9fe8ff'; g.font = '700 28px Fredoka'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('PLAYERS LEFT', x + 30, y + 36);
  for (let i = 0; i < 6; i++) { g.fillStyle = i < n ? '#f2cd37' : 'rgba(255,255,255,.2)'; g.beginPath(); g.roundRect(x + 30 + i * 50, y + 64, 38, 34, 8); g.fill(); }
  g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ff5a3c'; g.fillText('SEASON 6', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(104 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(v.text, H - 70); }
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
  players(t);
  badge(t, T.buy, T.buy + 3.2, 'OWNERS BOUGHT', 'Magic Carpet  -500 coins', '#f2cd37');
  badge(t, T.liftoff - .2, 86.6, 'HACK: FLIGHT MODE ON', 'Speed: super slow...', '#ff7a6a', seg(t, T.liftoff, 104) * .5);
  burst(t, T.splashIn, 1240, 360, 'SPLASH!', '#9fe0ff');
  burst(t, T.wave0 + .4, 960, 330, 'SPLASH!', '#9fe0ff');
  burst(t, T.fall[0] + .9, 760, 380, 'OOF!'); burst(t, T.fall[1] + .9, 1160, 360, 'OOF!');
  stamp(t, 23.6, 26.6, 'NOT FAIR!', '#e4231b', 860);
  stamp(t, T.tele, T.tele + 2.0, 'TELEPORT!', '#c06bff', 880);
  stamp(t, T.mooIn, T.mooIn + 2.2, 'MADE IT!', '#2fbf4a', 820);
  stamp(t, T.ban + .4, T.ban + 3.6, 'BANNED!', '#e4231b', 760);
  stamp(t, T.cross2 + .9, T.cross2 + 3.0, 'TIE! EVERYONE WINS!', '#f2a81d', 1260);
  stamp(t, 113.0, T.end, 'SEASON 7 COMING SOON', '#ff9a2a', 1340, 230);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 7!', 0, H / 2 + 166);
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

// —— sound events (for mix.py) ——
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0]));
  A('ding', T.buy); A('shimmer', T.buy + .1); A('magic', T.rise); A('whoosh', T.fly, { v: .6 }); A('wind', T.fly, { d: 3.3 }); A('thud', T.land + .6, { v: .5 });
  A('cheer', 23.7, { d: 2.4, v: .4 }); A('zip', T.web, { d: 1.0 }); A('whoosh', T.fling, { v: .9 }); A('thud', T.flung); A('cheer', T.flung + .1, { d: 1.6, v: .5 });
  T.fall.forEach(f => { A('fall', f + .1, { v: .6 }); A('thud', f + .9); });
  A('ding', 35.0, { v: .5 });
  [T.wave0, ...T.waves].forEach((w, i) => { A('wave', w, { v: i ? .6 : 1 }); });
  A('magic', T.tele); A('pop', T.tele + .5);
  A('splash', T.splashIn); A('zip', T.help - .6, { d: .5, v: .5 }); A('strain', T.pull, { d: .8 }); A('pop', T.pulled);
  A('cheer', 56.6, { d: 1, v: .4 }); A('cheer', 61.9, { d: 1.2, v: .5 });
  A('magic', T.l2, { v: .6 });
  for (let k = 0; k < 8; k++) A('tick', T.code + k * .16, { v: .5 }); A('power', T.liftoff - .2, { d: 1.4 }); A('jet', T.liftoff, { d: T.gone - T.liftoff, v: .25 });
  for (let i = 0; i < 3; i++) { A('zip', T.zip + i, { d: .7 }); A('whoosh', T.zip + i + .3, { v: .5 }); } A('thud', T.zipEnd);
  A('ding', T.mooIn); A('moo', T.mooIn + .3); A('cheer', T.mooIn + .2, { d: 1.4, v: .4 });
  A('power', T.scan, { d: 1.0, v: .5 }); A('sting', T.q, { v: .5 }); A('ding', T.clear); A('alarm', T.bang, { d: 1.6 });
  A('stamp', T.ban); A('zap', T.ban + .1, { d: .8 }); A('pop', T.gone); A('cheer', T.gone + .1, { d: 2 });
  A('march', T.cross2 - .4, { d: 1.2, v: .7 }); A('cheer', T.cross2 + .9, { d: 3 }); A('firework', T.cross2 + 1.0, { v: .5 });
  const last = {};
  for (let f = 0; f < T.line * 12; f++) {
    const t = f / 12; state(t);
    const figs = { steve, spider, iron, bob, friend, o0: owners[0], o1: owners[1], o2: owners[2] };
    for (const [k, fig] of Object.entries(figs)) {
      if (!fig.root.visible) { last[k] = null; continue; }
      const y = fig.root.position.y; if (last[k] != null && last[k] > y + .5 && Math.abs(y - (PTOP.find(v => Math.abs(v - y) < .01) ?? y)) < .01) A('step', t, { v: .4 });
      last[k] = y;
    }
  }
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
