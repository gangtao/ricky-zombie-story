// The Hero and the Impostor — season 8 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, makeQuad, CAST, COW, glow } from './figs.js';
import { addCollar, makeStars, makeAura } from './figs2.js';
import { makeCrown, makeTag, makeConfetti } from './figs3.js';
import { makeIron } from './figs5.js';
import { makeAstronaut, makeHacker, makeBlaster, makeSky, makePortal } from './figs7.js';
import { OWNER_RED, RED_PLAYER, makePolice, makeMayor, makeMask, ghostable, makeTable, makeTaskConsole, makeReactor, makeWindow, makeTower } from './figs8.js';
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

// ============ worlds ============
const W_DUEL = t => t < T.flash, W_HOME = t => t >= T.home;
const EJ = [[T.eject1, T.ghost1 - .1], [T.eject2, T.mayor - .1], [T.eject3, T.imp - .1]];
const W_SPACE = t => EJ.some(([a, b]) => inn(t, a, b));
const W_SHIP = t => !W_DUEL(t) && !W_HOME(t) && !W_SPACE(t);

// space, for the ejections (far in front of the bed, inside its own sky)
const SP = V(0, 140, 520);
const sky = makeSky(160); sky.root.position.copy(SP); scene.add(sky.root);
const spaceLight = new THREE.PointLight('#ff8ad0', 900, 220, 1.2); spaceLight.position.copy(SP).add(V(-30, 40, 40)); scene.add(spaceLight);
const hull = new THREE.Group(); scene.add(hull);
{ for (let k = 0; k < 3; k++) { const b = brick(8, 6, k === 1 ? '#bfc3c8' : '#8f9497', { h: BRICK * 2 }); b.position.set(SP.x - 30, SP.y - 4 + k * BRICK * 2, SP.z - 6); hull.add(b); }
  const door = new THREE.Mesh(new THREE.BoxGeometry(.3, 4, 3.4), glow('#ffb347', 1.2)); door.position.set(SP.x - 25.9, SP.y + 0, SP.z - 6); hull.add(door); }

// the duel: two sniper towers inside the blocky town
const towerA = makeTower(7), towerB = makeTower(7, '#6c6e68');
towerA.position.set(-11, TOP, 3); towerB.position.set(11, TOP, -3); scene.add(towerA, towerB);
const TT = TOP + towerA.userData.top;
const portal = makePortal(4.6); scene.add(portal.root);

// the spaceship deck on the baseplate
const deck = new THREE.Group(); scene.add(deck);
const dk = (m, x, y, z, ry = 0) => { m.position.set(x, y, z); m.rotation.y = ry; deck.add(m); m.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); return m; };
dk(brick(56, 40, '#7d848c', { h: PLATE, tile: true }), 0, TOP, 0);
for (const [x, z, w, d, c] of [[0, 0, 22, 22, '#9aa1a8'], [-20, -12, 14, 14, '#6f8a9a'], [20, -12, 14, 14, '#8a7f9a'], [19, 12, 14, 12, '#7d9a86']]) dk(plate(w, d, c, { tile: true }), x, TOP + .01, z).scale.y = .25;
const DY = TOP + PLATE;
const WC = ['#d9dde2', '#bfc3c8'];
const wallX = (x0, x1, z, h = 4) => { for (let k = 0; k < h; k++) for (let x = x0 + (k % 2); x < x1; x += 4) { const w = Math.min(4, x1 - x); if (w > 0) dk(brick(w, 1, k === h - 1 ? '#f2a81d' : WC[k % 2]), x + w / 2, DY + k * BRICK, z); } };
const wallZ = (z0, z1, x, h = 4) => { for (let k = 0; k < h; k++) for (let z = z0 + (k % 2); z < z1; z += 4) { const d = Math.min(4, z1 - z); if (d > 0) dk(brick(1, d, k === h - 1 ? '#f2a81d' : WC[k % 2]), x, DY + k * BRICK, z + d / 2); } };
wallX(-28, 28, -19.5, 6); wallZ(-20, 20, -27.5, 4); wallZ(-20, 20, 27.5, 4);
wallZ(-19, -6, -12.5, 3); wallZ(-19, -6, 12.5, 3); wallX(-27, -18, -5.5, 3); wallX(18, 27, -5.5, 3); wallX(13, 27, 5.5, 3);
for (const x of [-16, 0, 16]) { const w = makeWindow(9, 4.2); w.position.set(x, DY + 4.2, -18.95); deck.add(w); }
const table = makeTable(); dk(table.root, 0, DY, 0);
const consoles = [makeTaskConsole('#3aff7a'), makeTaskConsole('#5ff3ff'), makeTaskConsole('#ffd23a')];
dk(consoles[0].root, -20, DY, -17); dk(consoles[1].root, -24, DY, -11, PI / 2); dk(consoles[2].root, 22, DY, -17);
const reactor = makeReactor(); dk(reactor.root, 22, DY, 13);
const deckLights = [[0, 0], [-20, -12], [20, -12], [20, 12]].map(([x, z]) => { const l = new THREE.PointLight('#cfe6ff', 0, 40, 1.4); l.position.set(x, TOP + 12, z); scene.add(l); return l; });
const alarm = new THREE.PointLight('#ff2a1a', 0, 80, 1.2); alarm.position.set(0, TOP + 14, 0); scene.add(alarm);

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const OWNER2 = { skin: '#c68c5c', shirt: '#1f7a4a', shirt2: '#1f7a4a', pants: '#2a3a2a', crown: true, cape: '#1d4fa0', eyes: 'dots', belt: COL.yellow, beard: '#5a3a22' };
const ricky = add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }));
const rCrown = makeCrown(); rCrown.position.y = 2 + PLATE; ricky.head.add(rCrown);
const owner1 = add(makeFig(OWNER_RED)), owner2 = add(makeFig(OWNER2)), rex = add(makeFig(RED_PLAYER));
const spider = add(makeFig(CAST.spider)), iron = add(makeIron()), steve = add(makeFig(CAST.steve)), alex = add(makeAstronaut());
const police = add(makePolice()), mayor = add(makeMayor()), hacker = add(makeHacker());
const moo = add(makeQuad(COW)); addCollar(moo);
const ghost1 = ghostable(owner1), ghost2 = ghostable(spider);
const masks = [[ricky, 2.14], [owner1, 2.14], [iron, 2.3], [rex, 2.24], [steve, 2.14], [alex, 2.14], [police, 2.14]].map(([f, s]) => { const m = makeMask(s); f.head.add(m); return m; });
const sniper = makeBlaster('#0a63d6', '#f2cd37'); sniper.scale.set(1, 1, 1.8); sniper.position.set(0, -.3, .4); sniper.rotation.set(PI / 2, 0, 0); ricky.arms[1].hand.add(sniper);
const hBlaster = makeBlaster('#1b1b22', '#b3121b'); hBlaster.scale.set(1, 1, 1.8); hBlaster.position.set(0, -.3, .4); hBlaster.rotation.set(PI / 2, 0, 0); hacker.arms[1].hand.add(hBlaster);
const aura = makeAura(); aura.material.color.set('#7dffb0'); ricky.root.add(aura);
const starsK = [makeStars(), makeStars(), makeStars()]; starsK.forEach(s => { s.scale.setScalar(.6); scene.add(s); });
const beam = P.makeBeam(scene, 14, '#3aff7a'), shotBeam = P.makeBeam(scene, 12, '#7ff0ff');
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfetti(scene);
const TAGS = {}; const tag = (k, n) => { TAGS[n] = makeTag(k); TAGS[n].visible = false; scene.add(TAGS[n]); };
['q0', 'q1', 'q2', 'q3', 'q4', 'q5'].forEach(n => tag('q', n)); ['h0', 'h1'].forEach(n => tag('heart', n)); ['b0', 'b1', 'b2'].forEach(n => tag('bang', n));

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const both = (p, t, k, h = .7) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const jumpPose = p => { p.armL = p.armR = [-2.5, .4]; p.legs = [.5, -.4]; return p; };
const walk = (p, t, k = 0) => { const s = Math.sin(t * 10 + k); p.legs = [s * .6, -s * .6]; p.armL = [-s * .4, .06]; p.armR = [s * .4, .06]; p.y += Math.abs(Math.cos(t * 10 + k)) * .15; return p; };
function arc(a, b, u, h = 3) { const e = ss(u); return { x: lerp(a[0], b[0], e), y: lerp(a[1], b[1], e) + Math.sin(u * PI) * h, z: lerp(a[2], b[2], e) }; }
const aim = p => { p.armR = [-1.55, 0]; p.armL = [-1.4, -.5]; return p; };
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const lying = (x, z, ry = 0) => ({ x, y: DY + .55, z, ry, lean: -PI / 2, armL: [-.2, .3], armR: [-.2, .3], look: 0 });

// seats around the meeting table
const R = 8.6;
const SEAT = { owner1: -.31, spider: .31, iron: .94, police: 1.57, ricky: 2.20, moo: 2.83, alex: -2.83, mayor: -2.20, steve: -1.57, rex: -.94 };
const seat = k => { const a = SEAT[k], x = Math.sin(a) * R, z = -Math.cos(a) * R; return { x, y: DY, z, ry: faceTo(x, z, 0, 0) }; };
const MEET = [T.meet, T.vote1, T.voteEnd1];
const CREW = ['ricky', 'owner1', 'owner2', 'spider', 'iron', 'steve', 'alex', 'rex', 'moo'];

// —— the duel and going home: everyone except the game's police and mayor ——
function outside(k, t) {
  const i = CREW.indexOf(k);
  const row = { owner1: [-6, 9], owner2: [-3.5, 10], spider: [-1, 9.5], iron: [1.5, 10], steve: [4, 9], alex: [6.5, 10], rex: [9, 9.5], moo: [-8.5, 10], ricky: [-11, 3] };
  if (W_DUEL(t)) {
    if (k === 'ricky') {
      let p = { x: -11, y: TT, z: 3, ry: PI / 2 + .25 };
      if (t >= T.aim - .4 && t < T.win) aim(p);
      if (inn(t, T.win, T.portal + .2)) both(p, t, 0, .6);
      if (t >= T.portal + .2) { const u = seg(t, T.portal + .2, T.portal + 1.2); const r = arc([-11, TT, 3], [-5, TOP, 5], u, 3); p.x = r.x; p.y = r.y; p.z = r.z; if (u < 1) jumpPose(p); else p.ry = faceTo(-5, 5, 0, -2); }
      return dive(p, t, 0, [-5, TOP, 5]);
    }
    const [x, z] = row[k];
    let p = { x, y: TOP, z, ry: PI + faceTo(x, z, 0, 0) * 0 + (x < 0 ? .5 : -.5) + PI };
    p.ry = faceTo(x, z, 0, 0);
    if (t < T.hit) p.look = Math.sin(t * .9 + i) * .3;
    if (inn(t, T.shot, T.hit + .6)) { p.lean = -.1; p.armL = p.armR = [-1.2, .6]; }
    if (inn(t, T.win, T.portal + 1)) both(p, t, i, .6);
    if (k === 'moo' && inn(t, T.win, T.portal + 1)) p.y += hop(t, T.win + (t % .6), .3, .3);
    return dive(p, t, i, [x, TOP, z]);
  }
  // home: back in the blocky world, in a row facing us
  const homeRow = { ricky: [-12, 12], owner1: [-9, 13], owner2: [-6, 12], spider: [-3, 13], iron: [0, 12], steve: [3, 13], alex: [6, 12], rex: [9, 13], moo: [12, 12.5], police: [15, 13], mayor: [-15, 13] };
  const [x, z] = homeRow[k];
  const j = Object.keys(homeRow).indexOf(k), t0 = T.home + .1 + j * .12, u = seg(t, t0, t0 + .7);
  if (u <= 0) return HIDE;
  const p = { x, y: TOP + (1 - ss(u)) * 14, z, ry: 0 };
  if (u < 1) jumpPose(p); else if (t > T.home + 2.2) both(p, t, j, .6);
  return p;
}
function dive(p, t, i, from) {
  if (t < T.dive) return p;
  const t0 = T.dive + i * .2, u = seg(t, t0, t0 + 1.1), pp = portal.root.position;
  if (u <= 0) return p;
  const r = arc(from, [pp.x + (i - 4) * .3, pp.y - 1.5, pp.z], u, 4); Object.assign(p, r); p.ry = faceTo(from[0], from[2], pp.x, pp.z);
  if (u < 1) jumpPose(p); if (u > .85) p.scale = Math.max(.001, (1 - u) / .15); if (u >= 1) return HIDE;
  return p;
}
function ghostFloat(p, t, k) { p.y += 1.6 + Math.sin(t * 1.6 + k) * .5; p.armL = [-.4, .5]; p.armR = [-.4, .5]; p.legs = [.3, -.1]; return p; }

// —— on the ship ——
function onShip(k, t) {
  const i = CREW.indexOf(k), s = seat(k);
  const pop = seg(t, T.ship + Math.max(0, i) * .1, T.ship + .4 + Math.max(0, i) * .1);
  let p = { ...s };
  if (pop < 1) p.scale = Math.max(.001, eo(pop));
  // a little looking around
  p.look = Math.sin(t * .7 + i * 1.3) * .25;
  const meeting = inn(t, T.meet, T.eject1) || inn(t, T.clue2 - 2.8, T.eject2) || inn(t, T.clue3 - 2.2, T.eject3);
  if (meeting) p.look = 0;
  if (inn(t, T.button, T.button + .6)) p.y += hop(t, T.button + i * .03, .35, .8);
  if (inn(t, T.win2, T.portal2 + .8)) both(p, t, i, .7);
  if (t >= T.portal2 + .8) { const from = [p.x, p.y, p.z]; return dive(p, t + (T.dive - T.dive2), Math.max(0, i), from); }
  return p;
}
function rickyPose(t) {
  if (!W_SHIP(t)) return outside('ricky', t);
  let p = onShip('ricky', t);
  if (inn(t, T.hero - .6, T.heroIcons + 4)) { p.look = 0; if (inn(t, T.hero, T.hero + 1.6)) both(p, t, 0, .5); }
  // walk to the body room and find Owner Two
  if (inn(t, T.walk, T.meet)) {
    const a = seat('ricky'), b = [15.5, -9.5], u = ss(seg(t, T.walk, T.found));
    p = { x: lerp(a.x, b[0], u), y: DY, z: lerp(a.z, b[1], u), ry: faceTo(a.x, a.z, b[0], b[1]) };
    if (u > 0 && u < 1) walk(p, t);
    if (t >= T.found) { p.ry = faceTo(b[0], b[1], 20, -12); p.lean = -.15; p.armL = p.armR = [-1.3, .7]; p.y += hop(t, T.found, .3, .7); }
    if (t >= T.report) { p.armR = [-2.9, .1]; p.armL = [-.3, .2]; p.lean = 0; }
  }
  if (inn(t, T.say, T.secret + 3.8)) { p.armR = [-1.2 + Math.sin(t * 5) * .3, .3]; if (t >= T.secret) { p.armR = [-2.0, -.5]; p.armL = [0, 0]; p.nod = .1; } }
  // the task room: the police officer
  if (inn(t, T.task, T.clue2 - 2.8)) {
    p = { x: -20, y: DY, z: -12.5, ry: PI, armL: [-1.3 + Math.sin(t * 7) * .2, .2], armR: [-1.3 + Math.cos(t * 7) * .2, -.2] };
    if (t >= T.police) { p.ry = faceTo(-20, -12.5, -16, -9); p.armL = p.armR = [-1.1, .5]; p.lean = -.1; }
    if (inn(t, T.police - .2, T.police + .4)) p.y += hop(t, T.police - .2, .3, .7);
    if (t >= T.revive1) { p.lean = 0; p.armL = p.armR = [-1.55, .15]; }
    if (t >= T.saved1) both(p, t, 0, .5);
  }
  // the reactor: the mayor
  if (inn(t, T.mayor, T.clue3 - 2.2)) {
    p = { x: 17.5, y: DY, z: 10, ry: faceTo(17.5, 10, 22, 13), armL: [-1.4 + Math.sin(t * 8) * .25, .2], armR: [-1.4 + Math.cos(t * 8) * .25, -.2] };
    if (t >= T.revive2 - .3) { p.ry = faceTo(17.5, 10, 14, 14.5); p.armL = p.armR = [-1.55, .15]; }
    if (t >= T.saved2) both(p, t, 0, .5);
  }
  return p;
}
function crewPose(k, t) {
  if (!W_SHIP(t)) { if (W_SPACE(t)) return HIDE; return outside(k, t); }
  if (k === 'owner2') {
    const p = lying(20, -12, -PI / 2 + .3); p.y = DY + .9;
    if (t >= T.win2) { const u = ss(seg(t, T.win2, T.win2 + .6)); p.lean = -PI / 2 * (1 - u); p.y = DY + .9 * (1 - u); if (u >= 1) both(p, t, 2, .6); }
    if (t >= T.portal2 + .8) return dive(p, t + (T.dive - T.dive2), 2, [p.x, p.y, p.z]);
    return p;
  }
  let p = onShip(k, t);
  if (k === 'owner1') {
    if (t >= T.ghost1 && t < T.win2) ghostFloat(p, t, 1);
    if (inn(t, T.ghost1, T.ghost1 + 2.2)) { p.armR = [-2.7 + Math.sin(t * 8) * .3, -.3]; }
  }
  if (k === 'spider') { if (t >= T.ghost2 && t < T.win2) ghostFloat(p, t, 3); if (inn(t, T.eject2, T.ghost2)) return HIDE; }
  if (k === 'owner1' && inn(t, T.eject1, T.ghost1)) return HIDE;
  if (k === 'iron') {
    if (t >= T.eject3) return HIDE;
    if (inn(t, T.two, T.eject3)) { p.look = Math.sin(t * 2.2) * .7; p.armL = [-.3, .5]; p.armR = [-.6, .2]; }
    if (inn(t, T.tally, T.eject3)) { p.armR = [-1.4, .3]; p.armL = [-.4, .6]; p.nod = .1; }
  }
  if (['owner1', 'spider', 'iron', 'rex'].includes(k) && inn(t, T.reds, T.walk)) { p.look = Math.sin(t * 3 + CREW.indexOf(k)) * .4; p.armL = p.armR = [-.5, .4]; }
  if (inn(t, T.masks, T.masksOff)) { p.ry = 0; p.look = Math.sin(t * 2 + CREW.indexOf(k)) * .3; p.armL = p.armR = [-1.0, .5]; }
  return p;
}
function npcPose(who, t) {
  if (W_HOME(t)) return outside(who, t);
  if (!W_SHIP(t)) return HIDE;
  const [lx, lz, ry, rev, sv, meetT] = who === 'police' ? [-16, -9, .4, T.revive1, T.saved1, T.clue2 - 2.8] : [14, 14.5, -.6, T.revive2, T.saved2, T.clue3 - 2.2];
  if (t < sv) { const p = lying(lx, lz, ry); p.y = DY + .9; if (t >= rev) p.roll = Math.sin(t * 20) * .05; return p; }
  if (t < meetT) { const u = ss(seg(t, sv, sv + .5)); const p = { x: lx, y: DY + .9 * (1 - u), z: lz, ry: faceTo(lx, lz, who === 'police' ? -20 : 17.5, who === 'police' ? -12.5 : 10), lean: -PI / 2 * (1 - u) }; if (u >= 1) both(p, t, 4, .5); return p; }
  const s = seat(who), p = { ...s, look: Math.sin(t * .7 + 3) * .25 };
  if (inn(t, T.masks, T.masksOff)) { p.ry = 0; p.armL = p.armR = [-1.0, .5]; }
  if (inn(t, T.win2, T.portal2 + .8)) both(p, t, who === 'police' ? 5 : 6, .7);
  if (t >= T.portal2 + .8) return dive(p, t + (T.dive - T.dive2), who === 'police' ? 9 : 10, [p.x, p.y, p.z]);
  return p;
}
function hackerPose(t) {
  if (!W_DUEL(t) || t >= T.hit + 1.0) return HIDE;
  const p = { x: 11, y: TT, z: -3, ry: -PI / 2 - .25 };
  if (t >= T.aim - .4) aim(p);
  if (t >= T.hit) { const u = seg(t, T.hit, T.hit + 1.0); p.x += u * 10; p.y += Math.sin(u * PI * .6) * 5 - u * u * 12; p.roll = -u * 5; p.lean = u * 2; jumpPose(p); }
  return p;
}
// the one who gets ejected tumbles past in space
function ejectPose(t) {
  const k = EJ.findIndex(([a, b]) => inn(t, a, b)); if (k < 0) return null;
  const [a, b] = EJ[k], u = seg(t, a, b - .2);
  return { k, p: { x: SP.x - 24 + u * 48, y: SP.y - 1 + Math.sin(u * PI) * 2, z: SP.z, ry: u * 3, roll: u * 7, lean: u * 2, armL: [-2.6, .8], armR: [-2.6, .8], legs: [.5, -.3], vis: u < .995 } };
}

// ============ state ============
let lastGhost = [null, null];
function state(t0) {
  const t = q(t0), st = shotAt(t0);
  set.town.visible = W_DUEL(t0) || W_HOME(t0); towerA.visible = towerB.visible = W_DUEL(t0);
  deck.visible = W_SHIP(t0);
  sky.root.visible = W_SPACE(t0); sky.space.visible = true; sky.void.visible = false; spaceLight.intensity = W_SPACE(t0) ? 900 : 0; hull.visible = W_SPACE(t0);
  deckLights.forEach(l => l.intensity = W_SHIP(t0) ? 70 : 0);
  const alarmOn = inn(t0, T.report, T.meet + 1.4);
  alarm.intensity = alarmOn ? 220 * (Math.floor(t0 * 3) % 2) : 0;
  table.btn.material.emissiveIntensity = inn(t0, T.button, T.button + .4) ? 3 : .6;
  consoles.forEach((c, k) => { c.scr.material.emissiveIntensity = 1.1 + .4 * Math.sin(t0 * 3 + k); c.bar.scale.x = k === 0 && inn(t0, T.task, T.police) ? Math.max(.05, seg(t0, T.task, T.police - .3)) : .5 + .5 * Math.sin(t0 + k); });
  reactor.core.material.emissiveIntensity = inn(t0, T.mayor, T.saved2) ? 1.0 + 1.6 * Math.abs(Math.sin(t0 * 6)) : 1.6;
  // portal: in the duel and on the ship at the end
  const pOn = inn(t0, T.portal - .2, T.flash) || inn(t0, T.portal2 - .2, T.flash2);
  portal.root.visible = pOn; if (pOn) { const t1 = t0 < T.flash ? T.portal : T.portal2; portal.root.scale.setScalar(Math.max(.001, eo(seg(t0, t1 - .2, t1 + .5)))); portal.disk.rotation.z = -t0 * 2; portal.root.position.set(0, t0 < T.flash ? TOP + 5 : DY + 9, t0 < T.flash ? -2 : 0); }
  // cast
  ricky.pose({ ...rickyPose(t), blink: blink(t, 0) });
  const F = { owner1, owner2, spider, iron, steve, alex, rex };
  for (const [k, f] of Object.entries(F)) f.pose({ ...crewPose(k, t), blink: blink(t, CREW.indexOf(k)) });
  const mp = crewPose('moo', t);
  moo.pose(mp === HIDE || mp.vis === false ? { ...HIDE } : { x: mp.x, y: mp.y, z: mp.z, ry: mp.ry, gait: t * 9, gaitAmp: mp.legs ? .6 : 0, rear: mp.armL && mp.armL[0] < -2.5 ? .35 : 0, look: mp.look, scale: .8 * (mp.scale ?? 1) });
  police.pose(npcPose('police', t)); mayor.pose(npcPose('mayor', t));
  hacker.pose(hackerPose(t));
  // ejection overrides the figure's own pose
  const ej = ejectPose(t);
  if (ej) [owner1, spider, iron][ej.k].pose(ej.p);
  // ghosts
  const g1 = W_SHIP(t0) && t0 >= T.ghost1 && t0 < T.win2, g2 = W_SHIP(t0) && t0 >= T.ghost2 && t0 < T.win2;
  if (lastGhost[0] !== g1) { ghost1(g1); lastGhost[0] = g1; } if (lastGhost[1] !== g2) { ghost2(g2); lastGhost[1] = g2; }
  // props
  sniper.visible = hBlaster.visible = W_DUEL(t0);
  masks.forEach(m => m.visible = inn(t0, T.masks, T.masksOff));
  const glowOn = inn(t0, T.hero, T.heroIcons + 4) ? ss(seg(t0, T.hero, T.hero + .5)) : inn(t0, T.revive1, T.saved1 + .6) || inn(t0, T.revive2, T.saved2 + .6) ? .8 : 0;
  aura.material.opacity = glowOn * (.07 + .03 * Math.sin(t0 * 6)); aura.visible = glowOn > 0;
  const starAt = (s, on, f) => { s.visible = on; if (on) { s.position.copy(f.root.position).add(V(0, 1.4, 0)); s.position.x += f === owner2 ? 3.4 : 0; s.rotation.y = t0 * 3; } };
  starAt(starsK[0], W_SHIP(t0) && t0 < T.win2, owner2);
  starAt(starsK[1], W_SHIP(t0) && t0 < T.saved1, police); starAt(starsK[2], W_SHIP(t0) && t0 < T.saved2, mayor);
  starsK[1].position.copy(police.root.position).add(V(1.6, 1.4, 1.6)); starsK[2].position.copy(mayor.root.position).add(V(-1.6, 1.4, 2.6));
  starsK[0].position.copy(owner2.root.position).add(V(-2.6, 1.4, 0));
  const hand = f => { f.root.updateMatrixWorld(true); return f.arms[1].hand.getWorldPosition(V()); };
  beam.update(t0, -9, 0, V(), V()); shotBeam.update(t0, -9, 0, V(), V());
  if (inn(t0, T.revive1, T.saved1)) beam.update(t0, T.revive1, T.saved1 - T.revive1, hand(ricky), police.root.position.clone().add(V(0, 1, 0)));
  if (inn(t0, T.revive2, T.saved2)) beam.update(t0, T.revive2, T.saved2 - T.revive2, hand(ricky), mayor.root.position.clone().add(V(0, 1, 0)));
  if (inn(t0, T.shot, T.hit + .1)) shotBeam.update(t0, T.shot, T.hit + .1 - T.shot, hand(ricky), V(11, TT + 4.5, -3));
  // tags
  const tagAt = (n, on, pos, s = 2.6) => { const tg = TAGS[n]; tg.visible = on; if (on) { tg.position.copy(pos); tg.scale.setScalar(s * eo(clamp(seg(t0, on === true ? 0 : on, (on === true ? 0 : on) + .3), 0, 1)) || s); } };
  const top = (f, dy = 8.6) => f.root.position.clone().add(V(0, dy, 0));
  [owner1, spider, iron, rex].forEach((f, i) => tagAt('q' + i, inn(t0, T.reds + i * .3, T.walk), top(f)));
  tagAt('q4', inn(t0, T.two + .4, T.vote3), top(spider)); tagAt('q5', inn(t0, T.two + .7, T.vote3), top(iron));
  tagAt('h0', inn(t0, T.saved1, T.saved1 + 1.8), top(police, 7.5)); tagAt('h1', inn(t0, T.saved2, T.saved2 + 1.6), top(mayor, 7.5));
  tagAt('b0', inn(t0, T.found, T.report), V(20, DY + 6, -12));
  tagAt('b1', inn(t0, T.police, T.revive1), top(police, 6)); tagAt('b2', false, V());
  // the duel winner and the victory
  confetti.update(t0, T.win2, inn(t0, T.win2, T.portal2 + 2));
  setDusk(set, scene, 0);
  puffs.update(t);
  return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.hit, V(11, TT + 4, -3), 18, '#7ff0ff', 1.1); pf(T.hit + 1.0, V(19, TOP + 2, -3), 16, '#ff4f4f', 1);
  pf(T.saved1, V(-16, DY + 1, -9), 16, '#7dffb0', 1); pf(T.saved2, V(14, DY + 1, 14.5), 16, '#7dffb0', 1);
  pf(T.ghost1, V(seat('owner1').x, DY + 3, seat('owner1').z), 14, '#e8f6ff', .9); pf(T.ghost2, V(seat('spider').x, DY + 3, seat('spider').z), 14, '#e8f6ff', .9);
  pf(T.ship, V(0, DY + 3, 0), 30, '#5ff3ff', 2); pf(T.home, V(0, TOP + 3, 6), 30, '#c06bff', 2.2);
  pf(T.masks, V(0, DY + 7, -6), 26, '#c91a09', 1.6); pf(T.masksOff, V(0, DY + 7, -6), 20, '#e8e8e8', 1.4);
}

// ============ camera ============
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 40, focus = null, aper = 300, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const S = (x, y, z) => V(SP.x + x, SP.y + y, SP.z + z);
  const sp = k => { const s = seat(k); return V(s.x, DY, s.z); };
  switch (name) {
    case 'open': { const w = eio(seg(t, .5, 7.5)); pos = V(0, 46, 72).lerp(V(0, 24, 40), w); look = V(0, 7, 0); fov = 40; focus = V(0, 6, 4); aper = 70; span = 55; break; }
    case 'snipe': pos = L(V(-23, TT + 5.5, -7), V(-22.5, TT + 5.3, -6.5)); look = V(4, TT + 1, 0); fov = 40; focus = V(-11, TT + 4, 3); aper = 200; span = 40; break;
    case 'hit': { pos = L(V(1, TT + 2, 12), V(1.5, TT + 2, 11.5)); look = V(11, TT + 3, -3); fov = 40; focus = V(11, TT + 3, -3); aper = 160; span = 45; shake = inn(t, T.hit, T.hit + .5) ? .3 : 0; if (t >= T.win - .2) { look = V(-9, TT + 3, 3); focus = look.clone(); } break; }
    case 'portal': pos = L(V(0, 14, 34), V(0, 13, 31)); look = V(0, 5, 0); fov = 48; focus = V(0, 5, 4); aper = 100; span = 50; break;
    case 'ship': { const w = eio(u); pos = V(0, 42, 50).lerp(V(0, 24, 28), w); look = V(0, 3, -2); fov = 46; focus = V(0, 3, 0); aper = 80; span = 50; break; }
    case 'hero': { const r = sp('ricky'); pos = r.clone().add(L(V(-9, 6.5, -8.5), V(-8, 6.4, -7.5))); look = r.clone().add(V(3.2, 4.4, -1.2)); fov = 40; focus = look.clone(); aper = 300; span = 35; break; }
    case 'clue1': pos = L(V(0, 17, 22), V(0, 16, 20)); look = V(0, 4, -4); fov = 48; focus = V(0, 4, -5); aper = 100; span = 45; break;
    case 'reds': pos = L(V(-2, 9, 5), V(-1, 9, 4)); look = V(0, 5.2, -7.5); fov = 52; focus = V(0, 5, -7.5); aper = 200; span = 40; break;
    case 'find': pos = L(V(12, 11, 3.5), V(12.5, 10.5, 2.5)); look = V(17, 3, -10); fov = 46; focus = V(18, 3, -11); aper = 160; span = 40; break;
    case 'report': { if (t < T.button - .1) { pos = V(14, 8, -3); look = V(18, 4.5, -10); fov = 42; focus = V(17, 4, -10); } else { pos = V(0, 15, 19); look = V(0, 4, -2); fov = 46; focus = V(0, 3, 0); shake = inn(t, T.button, T.button + .6) ? .25 : 0; } aper = 200; span = 40; break; }
    case 'meeting': { const r = sp('ricky'); pos = L(V(-4, 9.5, -4), V(-3.5, 9.3, -3.2)); look = r.clone().add(V(0, 4.6, 0)); fov = 40; focus = look.clone(); aper = 250; span = 40; break; }
    case 'vote1': case 'vote2': case 'vote3': pos = L(V(0, 26, 24), V(0, 25, 22)); look = V(0, 2, -2); fov = 46; focus = V(0, 3, 0); aper = 80; span = 45; break;
    case 'eject1': case 'eject2': case 'eject3': pos = S(0, 3, 30); look = S(0, 0, 0); fov = 46; focus = S(0, 0, 0); aper = 60; span = 50; break;
    case 'ghost1': { const o = sp('owner1'); pos = o.clone().add(V(1.5, 7.5, 13)); look = o.clone().add(V(0, 6, 0)); fov = 40; focus = look.clone(); aper = 250; span = 35; break; }
    case 'task': pos = L(V(-12, 9, -2), V(-13, 8.6, -3)); look = V(-20, 4, -14); fov = 44; focus = V(-20, 4, -13); aper = 200; span = 35; break;
    case 'police': pos = L(V(-9, 9, -2), V(-9.5, 8.8, -2.5)); look = V(-17.5, 3, -10.5); fov = 46; focus = V(-17, 3, -10); aper = 200; span = 35; break;
    case 'clue2': pos = L(V(0, 17, 22), V(0, 16, 20)); look = V(0, 4, -4); fov = 48; focus = V(0, 4, -5); aper = 100; span = 45; break;
    case 'masks': pos = L(V(0, 9.5, 7), V(0, 9.2, 5.6)); look = V(0, 5.2, -6); fov = 56; focus = V(0, 5, -6); aper = 160; span = 40; break;
    case 'mayor': pos = L(V(6, 10, 24), V(7, 9.6, 23)); look = V(17, 4, 12); fov = 46; focus = V(17, 4, 12); aper = 200; span = 35; break;
    case 'clue3': pos = L(V(0, 17, 22), V(0, 16, 20)); look = V(0, 4, -4); fov = 48; focus = V(0, 4, -5); aper = 100; span = 45; break;
    case 'two': { const a = sp('spider'), b = sp('iron'), m = a.clone().lerp(b, .5); pos = m.clone().add(L(V(-3, 7.5, 12), V(-2.6, 7.4, 11))); look = m.clone().add(V(0, 5.4, 0)); fov = 42; focus = look.clone(); aper = 250; span = 35; break; }
    case 'seasons': { const b = sp('iron'); pos = b.clone().add(L(V(-6.5, 6.8, 7.5), V(-6, 6.7, 7))); look = b.clone().add(V(0, 4.6, 0)); fov = 38; focus = look.clone(); aper = 300; span = 30; break; }
    case 'win': pos = L(V(0, 20, 26), V(0, 19, 24)); look = V(0, 4, -1); fov = 48; focus = V(0, 4, 0); aper = 100; span = 45; break;
    case 'home': pos = L(V(0, 20, 26), V(0, 22, 24)); look = V(0, 6, 0); fov = 50; focus = V(0, 6, 0); aper = 100; span = 45; if (t >= T.flash2) { pos = V(0, 14, 40); look = V(0, 5, 4); } break;
    default: { pos = V(0, 14, 40).lerp(V(0, 12, 34), name === 'endcard' ? 1 : eio(u)); look = V(0, 5, 4); fov = 48; focus = V(0, 5, 6); aper = 100; span = 50; }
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
function pill(text, yBottom, loud) {
  g.font = '600 46px Fredoka'; const lines = wrap(text, 1300), tw = Math.max(...lines.map(l => g.measureText(l).width)), pw = tw + 150, ph = 30 + lines.length * 56, x = (W - pw) / 2, y = yBottom - ph;
  g.fillStyle = loud ? 'rgba(120,10,10,.78)' : 'rgba(18,20,26,.62)'; g.beginPath(); g.roundRect(x, y, pw, ph, 40); g.fill();
  brickIcon(x + 30, y + ph / 2 - 17, 1, loud ? '#ff7a6a' : '#f2cd37');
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
// little drawn icons for the clue cards
function icon(kind, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round';
  if (kind === 'shirt') { g.fillStyle = '#e4231b'; g.beginPath(); g.moveTo(-34, -30); g.lineTo(-14, -38); g.quadraticCurveTo(0, -26, 14, -38); g.lineTo(34, -30); g.lineTo(44, -8); g.lineTo(28, -2); g.lineTo(26, 36); g.lineTo(-26, 36); g.lineTo(-28, -2); g.lineTo(-44, -8); g.closePath(); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke(); }
  if (kind === 'spider') { g.fillStyle = '#c91a09'; g.beginPath(); g.roundRect(-38, -38, 76, 76, 14); g.fill(); g.strokeStyle = '#1b1b22'; g.lineWidth = 3; for (let k = 1; k < 4; k++) { g.beginPath(); g.arc(0, 6, k * 14, 0, 7); g.stroke(); } for (const sx of [-1, 1]) { g.save(); g.translate(sx * 16, -8); g.rotate(sx * .45); g.fillStyle = '#1b1b22'; g.beginPath(); g.ellipse(0, 0, 14, 10, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 10, 7, 0, 0, 7); g.fill(); g.restore(); } }
  if (kind === 'helmet') { g.fillStyle = '#b3121b'; g.beginPath(); g.roundRect(-38, -38, 76, 76, 14); g.fill(); g.fillStyle = '#d9a62a'; g.beginPath(); g.roundRect(-26, -22, 52, 50, 8); g.fill(); g.fillStyle = '#c8f6ff'; g.fillRect(-20, -12, 16, 6); g.fillRect(4, -12, 16, 6); }
  if (kind === 'heart') { g.fillStyle = '#ff4f8b'; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-46, 0, -34, -38, 0, -16); g.bezierCurveTo(34, -38, 46, 0, 0, 30); g.fill(); }
  if (kind === 'glass') { g.strokeStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.arc(-6, -6, 20, 0, 7); g.stroke(); g.lineWidth = 12; g.beginPath(); g.moveTo(9, 9); g.lineTo(30, 30); g.stroke(); }
  if (kind === 'shield') { g.fillStyle = '#2fbf4a'; g.beginPath(); g.moveTo(0, -40); g.lineTo(34, -26); g.quadraticCurveTo(32, 18, 0, 40); g.quadraticCurveTo(-32, 18, -34, -26); g.closePath(); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#fff'; g.fillRect(-5, -22, 10, 40); g.fillRect(-18, -8, 36, 10); }
  if (kind === 'lock') { g.fillStyle = '#f2cd37'; g.beginPath(); g.roundRect(-24, -6, 48, 38, 6); g.fill(); g.strokeStyle = '#f2cd37'; g.lineWidth = 8; g.beginPath(); g.arc(0, -8, 15, PI, 0); g.stroke(); }
  g.restore();
}
function clueCard(t, t0, t1, l1, l2, ic, col) {
  if (!inn(t, t0, t1)) return;
  const u = seg(q(t), t0, t0 + .3), a = 1 - seg(t, t1 - .3, t1), dx = (1 - eo(u)) * 700;
  g.save(); g.globalAlpha = a; const x = W - 720 + dx, y = 60, h = 170;
  g.fillStyle = 'rgba(18,20,26,.82)'; g.beginPath(); g.roundRect(x, y, 650, h, 28); g.fill(); g.lineWidth = 5; g.strokeStyle = col; g.stroke();
  icon(ic, x + 95, y + h / 2, 1.2);
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = col; g.font = '700 34px Fredoka'; g.fillText(l1, x + 180, y + 52);
  g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(l2, x + 180, y + 110);
  g.restore();
}
// the role roulette: lots of roles flash by and land on HERO
const ROLES = ['SHERIFF', 'MEDIC', 'ENGINEER', 'DETECTIVE', 'TRACKER', 'GUARDIAN', 'SPY', 'MAYOR', 'SWAPPER', 'LOOKOUT', 'HERO'];
const CHIPS = [['SHERIFF', 0], ['MEDIC', 0], ['ENGINEER', 0], ['SHAPESHIFTER', 1], ['DETECTIVE', 0], ['VAMPIRE', 1], ['TRACKER', 0], ['GUARDIAN', 0], ['SNEAK', 1], ['SPY', 0], ['LOOKOUT', 0], ['BOMBER', 1], ['MAYOR', 0], ['SWAPPER', 0]];
function roles(t) {
  if (inn(t, T.roles, T.hero + .4)) CHIPS.forEach(([n, bad], i) => {
    const t0 = T.roles + i * .35, u = seg(t, t0, t0 + .3); if (u <= 0) return;
    const a = 1 - seg(t, T.hero - .4, T.hero + .4);
    const x = 160 + hash(i * 3.3) * (W - 520), y = 130 + hash(i * 7.1) * 520;
    g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(eo(u), eo(u)); g.font = '700 38px Fredoka'; const w = g.measureText(n).width + 56;
    g.fillStyle = bad ? '#b3121b' : '#1d6fd6'; g.beginPath(); g.roundRect(-w / 2, -32, w, 64, 32); g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke();
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 0, 3); g.restore();
  });
  if (inn(t, T.roles + 1.6, T.heroEnd + 4.6)) {
    const tt = t - (T.roles + 1.6), landed = t >= T.hero;
    const idx = landed ? ROLES.length - 1 : Math.floor(Math.pow(tt, .8) * 6) % (ROLES.length - 1);
    const a = seg(t, T.roles + 1.6, T.roles + 2) * (1 - seg(t, T.heroEnd + 4.2, T.heroEnd + 4.6));
    const s = landed ? 1 + .25 * Math.max(0, 1 - (t - T.hero) * 3) : 1, y = landed && t > T.heroEnd ? lerp(560, 300, ss(seg(t, T.heroEnd, T.heroEnd + .5))) : 560;
    g.save(); g.globalAlpha = a; g.translate(W * .66, y); g.scale(s, s);
    g.fillStyle = landed ? '#1f8f3f' : 'rgba(18,20,26,.86)'; g.beginPath(); g.roundRect(-330, -150, 660, 300, 36); g.fill(); g.lineWidth = 8; g.strokeStyle = landed ? '#bfffd0' : '#fff'; g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = landed ? '#d8ffe2' : '#9fb3c8'; g.font = '700 40px Fredoka'; g.fillText("RICKY'S ROLE", 0, -92);
    g.fillStyle = '#fff'; g.font = '700 120px Fredoka'; g.fillText(ROLES[idx], landed ? 50 : 0, 20);
    if (landed) icon('shield', -210, 20, 1.3);
    g.font = '600 34px Fredoka'; g.fillStyle = landed ? '#eaffef' : '#9fb3c8'; g.fillText(landed ? 'Save people. Find clues!' : 'choosing...', 0, 112); g.restore();
  }
  if (inn(t, T.heroIcons, T.heroIcons + 5.4)) {
    [['heart', 'SAVE & REVIVE', '#ff4f8b'], ['glass', 'FIND CLUES', '#5ff3ff']].forEach(([ic, txt, col], i) => {
      const t0 = T.heroIcons + .2 + i * 1.6, u = seg(t, t0, t0 + .3); if (u <= 0) return; const a = 1 - seg(t, T.heroIcons + 5, T.heroIcons + 5.4);
      g.save(); g.globalAlpha = a; g.translate(W / 2 + (i ? 330 : -330), 640); g.scale(eo(u), eo(u));
      g.fillStyle = 'rgba(18,20,26,.8)'; g.beginPath(); g.roundRect(-270, -70, 540, 140, 70); g.fill(); g.lineWidth = 5; g.strokeStyle = col; g.stroke();
      icon(ic, -185, 0, 1.2); g.fillStyle = '#fff'; g.font = '700 46px Fredoka'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(txt, -120, 4); g.restore();
    });
  }
}
// the vote screen
const VROWS = [['Owner One', '#c91a09'], ['Spider-Man', '#c91a09'], ['Iron Man', '#b3121b'], ['Rex', '#e4231b'], ['Steve', '#1f8f8a'], ['Alex', '#f4f4f1'], ['Ricky', '#0a63d6'], ['Moo Moo', '#f4f4f1'], ['Police', '#1f3f8f'], ['Mayor', '#1b1b22']];
function voteScreen(t, t0, t1, out, votes, result, resT) {
  if (!inn(t, t0, t1)) return;
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .3, t1));
  g.save(); g.globalAlpha = a; const x0 = 300, y0 = 70, pw = W - 600, ph = 760;
  g.fillStyle = 'rgba(14,22,44,.9)'; g.beginPath(); g.roundRect(x0, y0, pw, ph, 36); g.fill(); g.lineWidth = 6; g.strokeStyle = '#9fd8ff'; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = '700 56px Fredoka'; g.fillText('WHO IS THE IMPOSTOR?', W / 2, y0 + 62);
  const rows = VROWS.filter(r => !out.hidden?.includes(r[0]));
  rows.forEach(([n, c], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = x0 + 50 + col * (pw / 2 - 20), y = y0 + 140 + row * 104, w = pw / 2 - 80;
    const dead = out.ghosts?.includes(n);
    g.globalAlpha = a * (dead ? .45 : 1);
    g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.roundRect(x, y, w, 84, 20); g.fill();
    g.fillStyle = c; g.beginPath(); g.roundRect(x + 16, y + 14, 56, 56, 12); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
    g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = '600 40px Fredoka'; g.fillText(n + (dead ? ' (ghost)' : ''), x + 92, y + 44);
    votes.filter(v => v[0] === n && t >= v[1]).forEach((v, k) => { const vx = x + w - 54 - k * 52, s = eo(seg(t, v[1], v[1] + .2)); g.save(); g.translate(vx, y + 42); g.scale(s, s); g.fillStyle = v[2] || '#f2cd37'; g.beginPath(); g.arc(0, 0, 20, 0, 7); g.fill(); g.strokeStyle = '#1b1b22'; g.lineWidth = 3; g.stroke(); g.restore(); });
  });
  g.globalAlpha = a;
  const sy = y0 + 140 + Math.ceil(rows.length / 2) * 104 + 6;
  g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.roundRect(x0 + 50, sy, 300, 70, 20); g.fill();
  g.textAlign = 'left'; g.fillStyle = '#cfe6ff'; g.font = '700 38px Fredoka'; g.fillText('SKIP', x0 + 80, sy + 37);
  votes.filter(v => v[0] === 'SKIP' && t >= v[1]).forEach((v, k) => { const s = eo(seg(t, v[1], v[1] + .2)); g.save(); g.translate(x0 + 400 + k * 52, sy + 35); g.scale(s, s); g.fillStyle = '#9fb3c8'; g.beginPath(); g.arc(0, 0, 20, 0, 7); g.fill(); g.restore(); });
  if (t >= resT) { g.textAlign = 'right'; g.fillStyle = '#ffd23a'; g.font = '700 42px Fredoka'; g.fillText(result, x0 + pw - 50, sy + 37); }
  g.restore();
}
function ejectText(t, t0, text, t1) {
  if (!inn(t, t0, t1)) return;
  const n = Math.floor(seg(t, t0, t0 + 1.4) * text.length), a = 1 - seg(t, t1 - .3, t1);
  g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 72px Fredoka'; g.lineWidth = 12; g.strokeStyle = 'rgba(0,0,0,.6)';
  g.strokeText(text.slice(0, n), W / 2, 330); g.fillStyle = '#fff'; g.fillText(text.slice(0, n), W / 2, 330); g.restore();
}
function bubble(t, t0, t1, text, x, y) {
  if (!inn(t, t0, t1)) return;
  const u = seg(q(t), t0, t0 + .25), a = 1 - seg(t, t1 - .3, t1);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(eo(u), eo(u)); g.font = '700 56px Fredoka'; const w = g.measureText(text).width + 90;
  g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-w / 2, -70, w, 140, 60); g.fill(); g.beginPath(); g.moveTo(-40, 60); g.lineTo(-80, 140); g.lineTo(10, 64); g.fill();
  g.lineWidth = 6; g.strokeStyle = '#1b1b22'; g.beginPath(); g.roundRect(-w / 2, -70, w, 140, 60); g.stroke();
  g.fillStyle = '#1b1b22'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 4); g.restore();
}
function secretBadge(t, t0, t1) {
  if (!inn(t, t0, t1)) return;
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .3, t1));
  g.save(); g.globalAlpha = a; const x = W - 640, y = 60;
  g.fillStyle = 'rgba(18,20,26,.82)'; g.beginPath(); g.roundRect(x, y, 570, 150, 26); g.fill();
  icon('lock', x + 80, y + 78, 1.3);
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#7dffb0'; g.font = '700 30px Fredoka'; g.fillText('SECRET ROLE', x + 150, y + 48);
  g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText('Hero... shhh!', x + 150, y + 100); g.restore();
}
function tally(t, t0, t1) {
  if (!inn(t, t0, t1)) return;
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .3, t1));
  g.save(); g.globalAlpha = a; const x = 120, y = 90;
  g.fillStyle = 'rgba(18,20,26,.84)'; g.beginPath(); g.roundRect(x, y, 760, 330, 30); g.fill();
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#ffd23a'; g.font = '700 40px Fredoka'; g.fillText('SEASONS AS A BAD GUY', x + 40, y + 56);
  [['Iron Man', 3, '#b3121b', t0 + 1.2], ['Spider-Man', 2, '#c91a09', t0 + 3.2]].forEach(([n, k, c, tk], i) => {
    const yy = y + 150 + i * 110; g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(n, x + 40, yy);
    for (let j = 0; j < k; j++) { const s = eo(seg(t, tk + j * .3, tk + j * .3 + .25)); if (s <= 0) continue; g.save(); g.translate(x + 380 + j * 110, yy - 22); g.scale(s, s); brickIcon(-46, -10, 1.6, c); g.restore(); }
  });
  g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ff5a3c'; g.fillText('SEASON 8', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(255,255,255,${(1 - u) * .95})`; g.fillRect(0, 0, W, H); } };
  flash(T.flash, .9); flash(T.flash2, .9);
  for (const f of [T.flash, T.flash2]) if (inn(t, f - .5, f)) { g.fillStyle = `rgba(255,255,255,${seg(t, f - .5, f)})`; g.fillRect(0, 0, W, H); }
  if (inn(t, T.report, T.meet + 1.4) && Math.floor(t * 3) % 2) { g.fillStyle = 'rgba(255,30,20,.16)'; g.fillRect(0, 0, W, H); }
  roles(t);
  voteScreen(t, T.vote1, T.voteEnd1, {}, [['SKIP', 63.6], ['SKIP', 64.0], ['SKIP', 64.4], ['SKIP', 64.8], ['SKIP', 65.2], ['SKIP', 65.5], ['Owner One', T.ownerVote, '#f2cd37']], 'Owner One is ejected', 66.6);
  voteScreen(t, T.vote2, T.voteEnd2, { ghosts: ['Owner One'] }, [0, 1, 2, 3, 4, 5].map(k => ['Spider-Man', T.spVotes + k * .3]), 'Spider-Man is ejected', 97.2);
  voteScreen(t, T.vote3, T.voteEnd3, { ghosts: ['Owner One', 'Spider-Man'] }, [0, 1, 2, 3, 4, 5, 6].map(k => ['Iron Man', T.ironVotes + k * .3]), 'Iron Man is ejected', 119.6);
  ejectText(t, T.notImp1, 'Owner One was not the impostor.', T.ghost1 - .1);
  ejectText(t, T.notImp2, 'Spider-Man was not the impostor.', T.mayor - .1);
  ejectText(t, T.wasImp, 'Iron Man WAS the impostor!', T.imp - .1);
  clueCard(t, T.clue1, T.walk, 'CLUE 1', 'The impostor wears red', 'shirt', '#ff6a5a');
  clueCard(t, T.clue2, T.masksOff, 'CLUE 2', "Spider-Man's skin", 'spider', '#ff6a5a');
  clueCard(t, T.clue3, T.vote3, 'CLUE 3', 'A helmet or a mask', 'helmet', '#ffd23a');
  secretBadge(t, T.secret, T.vote1);
  tally(t, T.tally, T.eject3);
  bubble(t, T.say, T.secret - .2, "It's someone in red!", W * .5, H * .3);
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(v.text, H - 70, v.id === 'v27'); }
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
    brickIcon(26, 26, .8, '#c91a09');
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f2cd37'; g.font = '700 30px Fredoka'; g.fillText(ch[1], 90, 40);
    g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(ch[2], 90, 88); g.restore();
  }
  burst(t, T.hit, 1300, 360, 'ZAP!', '#9ff6ff');
  burst(t, T.report, 1240, 330, 'REPORT!', '#ffd23a', 1.0);
  burst(t, T.saved1, 760, 330, 'SAVED!', '#7dffb0', 1.2);
  burst(t, T.saved2, 1180, 330, 'SAVED!', '#7dffb0', 1.2);
  burst(t, T.no, 1300, 380, 'NOOO!', '#ffd23a', 1.0);
  burst(t, T.masks + .1, 480, 330, 'WAIT...', '#ffd23a', 1.4);
  stamp(t, T.win, T.portal, 'WINNER!', '#2fbf4a', 900);
  stamp(t, T.button + .1, T.meet + 1.6, 'EMERGENCY MEETING!', '#e4231b', 1500);
  stamp(t, T.imp + .1, T.win2, 'IMPOSTOR CAUGHT!', '#e4231b', 1300);
  stamp(t, T.win2, T.portal2, 'VICTORY!', '#2fbf4a', 900);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 9!', 0, H / 2 + 166);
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
  A('power', T.aim - .4, { d: .8, v: .5 }); A('zap', T.shot, { d: .5 }); A('boom', T.hit, { v: .6 }); A('whoosh', T.hit + .1); A('fall', T.hit + .2); A('pop', T.hit + 1.0); A('cheer', T.win, { d: 2.4 });
  A('magic', T.portal); A('march', T.dive - .3, { d: 1.6 }); for (let i = 0; i < 9; i++) A('whoosh', T.dive + i * .2 + .8, { v: .35 }); A('suck', T.flash - 1, { d: 1 });
  A('ship', T.ship - .2, { d: 6, v: .3 }); A('magic', T.ship);
  for (let k = 0; k < 14; k++) A('click', T.roles + 1.6 + Math.pow(k / 14, 1.2) * 6, { pitch: 1.2 });
  A('ding', T.hero); A('shimmer', T.hero); A('cheer', T.hero + .1, { d: 1.2, v: .4 }); A('ding', T.heroIcons + .2, { v: .5 }); A('ding', T.heroIcons + 1.8, { v: .5 });
  A('sting', T.clue1, { v: .5 }); A('shimmer', T.clue1);
  [0, 1, 2, 3].forEach(i => A('pop', T.reds + i * .3, { v: .5 }));
  A('march', T.walk, { d: 2 }); A('sting', T.found); A('alarm', T.report, { d: 3.0 }); A('click', T.button, { pitch: .8 }); A('boom', T.button + .05, { v: .5 }); A('stamp', T.button + .1);
  A('shimmer', T.secret, { v: .5 });
  for (const tv of [63.6, 64.0, 64.4, 64.8, 65.2, 65.5]) A('click', tv); A('ding', T.ownerVote); A('stamp', 66.6, { v: .5 });
  A('suck', T.eject1 - .1, { d: .6 }); A('wind', T.eject1, { d: 4 }); A('sad', T.notImp1, { v: .6 }); A('magic', T.ghost1);
  A('march', T.task - .2, { d: .8 }); A('buzz', T.task + .5); A('sting', T.police); A('power', T.revive1, { d: 1.2 }); A('ding', T.saved1); A('cheer', T.saved1 + .1, { d: 1, v: .4 });
  A('sting', T.clue2, { v: .5 }); A('shimmer', T.clue2); A('pop', T.masks); A('boing', T.masks + .1); A('pop', T.masksOff);
  A('alarm', T.vote2 - .8, { d: 1 }); [0, 1, 2, 3, 4, 5].forEach(k => A('click', T.spVotes + k * .3)); A('stamp', 97.2, { v: .5 });
  A('suck', T.eject2 - .1, { d: .6 }); A('wind', T.eject2, { d: 4 }); A('sad', T.notImp2, { v: .6 }); A('magic', T.ghost2);
  A('buzz', T.mayor + .2); A('power', T.mayor + .4, { d: 2 }); A('power', T.revive2, { d: 1.2 }); A('ding', T.saved2); A('cheer', T.saved2 + .1, { d: 1, v: .4 });
  A('sting', T.clue3, { v: .6 }); A('shimmer', T.clue3); A('pop', T.two + .4, { v: .5 }); A('pop', T.two + .7, { v: .5 });
  A('alarm', T.vote3 - .3, { d: 1 }); [0, 1, 2, 3, 4, 5, 6].forEach(k => A('click', T.ironVotes + k * .3)); A('stamp', 119.6, { v: .5 });
  [0, 1, 2].forEach(j => A('pop', T.tally + 1.2 + j * .3, { v: .5 })); [0, 1].forEach(j => A('pop', T.tally + 3.2 + j * .3, { v: .5 }));
  A('suck', T.eject3 - .1, { d: .6 }); A('wind', T.eject3, { d: 3.6 }); A('sting', T.wasImp);
  A('stamp', T.imp + .1); A('boom', T.win2, { v: .5 }); A('cheer', T.win2, { d: 3 }); A('firework', T.win2 + .2, { v: .5 });
  A('magic', T.portal2); A('march', T.dive2 - .3, { d: 1.6 }); for (let i = 0; i < 9; i++) A('whoosh', T.dive2 + i * .2 + .8, { v: .35 }); A('suck', T.flash2 - 1, { d: 1 });
  A('thud', T.home + .8); A('cheer', T.home + 2.2, { d: 2.4, v: .6 });
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
