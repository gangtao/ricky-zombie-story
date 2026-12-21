// Iron Man's Revenge — season 11 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeBan, makeStars, makeAura } from './figs2.js';
import { makeCrown } from './figs3.js';
import { makeDragon } from './figs4.js';
import { makeIron, makeMech } from './figs5.js';
import { makeIsland } from './figs7.js';
import { OWNER_RED } from './figs8.js';
import { makeSnake, makeMoo, makeLine } from './figs9.js';
import { makeGon, makeGoku, makeLava, makeNetherFort, makeNetherSky } from './figs10.js';
import { makeOPM, makeMinion, makeShield, makeHulk, makeBigBeam, makeCocoon, makeLoop, makeConfettiAt } from './figs11.js';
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

// ============ the Nether island (season 10's world, now the team's home) ============
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const NP = (x, z, ry = 0, y = 0) => { const v = N(x, z, y); return { x: v.x, y: v.y, z: v.z, ry }; };
const nsky = makeNetherSky(170); nsky.position.copy(SP); scene.add(nsky);
const nethW = new THREE.Group(); scene.add(nethW);
const nw = (m, p, ry = 0) => { m.position.copy(p); m.rotation.y = ry; nethW.add(m); sh(m); return m; };
nw(makeIsland(88, 68, '#5a1a14', '#3a0f0d', '#ff5a1a'), N(0, 0));
const netherLights = [new THREE.PointLight('#ff6a2a', 650, 160, 1.1), new THREE.PointLight('#ffb070', 380, 120, 1.2), new THREE.PointLight('#ffe8d0', 260, 90, 1.3)];
netherLights[0].position.copy(N(-10, 30, 40)); netherLights[1].position.copy(N(20, 24, -10)); netherLights[2].position.copy(N(-6, 34, 20)); netherLights.forEach(l => scene.add(l));
const LAV = [makeLava(9, 11), makeLava(11, 8)]; nethW.add(LAV[0]); LAV[0].position.copy(N(36, 7, .05)); nethW.add(LAV[1]); LAV[1].position.copy(N(-31, -26, .05));
const fort = makeNetherFort(); nw(fort.root, N(0, -24)); fort.root.rotation.y = PI; fort.doors.forEach((d, i) => d.rotation.y = (i ? -1 : 1) * 1.6);

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const OWNER2 = { skin: '#c68c5c', shirt: '#1f7a4a', shirt2: '#1f7a4a', pants: '#2a3a2a', crown: true, cape: '#1d4fa0', eyes: 'dots', belt: COL.yellow, beard: '#5a3a22' };
const toast = add(makeDragon()), snaky = add(makeSnake()), moo = add(makeMoo(.24));
const ricky = add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }));
const rCrown = makeCrown(); rCrown.position.y = 2 + PLATE; ricky.head.add(rCrown);
const owner1 = add(makeFig(OWNER_RED)), owner2 = add(makeFig(OWNER2));
const steve = add(makeFig(CAST.steve)), spider = add(makeFig(CAST.spider));
const goku = add(makeGoku()), gon = add(makeGon()), opm = add(makeOPM());
const fake = add(makeIron()), iron = add(makeIron());
const minions = [0, 1, 2, 3, 4, 5].map(() => add(makeMinion()));
const hulk = add(makeHulk());
const mech = makeMech(); mech.setLook('dark'); mech.setOneLeg(1); scene.add(mech.root);
const shield = makeShield(); shield.position.set(-.2, -.2, .6); steve.arms[0].hand.add(shield);
const snakyMats = []; snaky.root.traverse(o => { if (o.isMesh && o.material.emissive && !snakyMats.includes(o.material)) snakyMats.push(o.material); });
// effects
const cocoon = makeCocoon(); scene.add(cocoon);
const webs = [makeLine(), makeLine(), makeLine()]; webs.forEach(w => { w.material = new THREE.MeshBasicMaterial({ color: '#ffffff' }); w.scale.x = w.scale.y = 3; scene.add(w); });
const gokuBeam = makeBigBeam('#5fb8ff', .8); scene.add(gokuBeam);
const zapBeam = makeBigBeam('#ff3a2a', .35); scene.add(zapBeam);
const hulkBeam = makeBigBeam('#ff5a2a', .55); scene.add(hulkBeam);
const mega = makeBigBeam('#ffb52a', 1.7); scene.add(mega);
const orb = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), glow('#ffd27a', 3)); orb.visible = false; scene.add(orb);
const BEAMC = ['#ff4f4f', '#ffd23a', '#7dff7a', '#5fb8ff', '#ff8ad8', '#ffae2a'];
const beams = BEAMC.map(c => P.makeBeam(scene, 14, c));
const ban = makeBan(); ban.visible = false; scene.add(ban);
const dz = [makeStars(), makeStars(), makeStars()]; dz.forEach(s => { s.scale.setScalar(.6); s.visible = false; scene.add(s); });
const gaura = makeAura(); gaura.material.color.set('#ffe14a'); scene.add(gaura);
const ward = new THREE.Mesh(new THREE.SphereGeometry(10, 28, 18), new THREE.MeshBasicMaterial({ color: '#7ff0ff', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); scene.add(ward);
const loop = makeLoop(); scene.add(loop);
const drips = [...Array(10)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.35, 10, 8), glow('#ff7a1a', 2.2)); m.visible = false; scene.add(m); return m; });
const flyers = [...Array(14)].map((_, i) => { const m = brick(1, 1, ['#c91a09', '#d9a31a', '#c91a09'][i % 3], { h: BRICK }); m.castShadow = true; m.visible = false; scene.add(m); return m; });
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene);
const megaLight = new THREE.PointLight('#ffb52a', 0, 60, 1.3); scene.add(megaLight);

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const both = (p, t, k, h = .7) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const jumpPose = p => { p.armL = p.armR = [-2.5, .4]; p.legs = [.5, -.4]; return p; };
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const walk = (p, t, k, amp = .6) => { const s = Math.sin(t * 12 + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
const lerp2 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const E = [10, 1], HB = [12, 0];
const M = [[5, -6], [4, 7], [8, 10], [17, 9], [18, -7], [21, 2]];
const HOME = { ricky: [-12, -3], owner1: [-16, -1], owner2: [-8, -1.5], steve: [-6, 2], spider: [-11, 3.5], goku: [-3, -2], gon: [-15, 5], opm: [-2, 4.5], toast: [-20, 2], moo: [-21, -3.5], snaky: [-6, 7] };
const SHOOTERS = ['ricky', 'owner1', 'owner2', 'goku', 'gon', 'spider'];
const OWNERS = ['ricky', 'owner1', 'owner2'];
const enemyAt = t => t < T.hulkIn ? E : HB;
const attackOn = t => inn(t, T.attack, T.attackEnd) || inn(t, T.gather, T.megaEnd) || inn(t, T.beamDark, T.beamDarkEnd);
const cheerOn = t => inn(t, T.blastEnd, T.getUp) || inn(t, T.punch + .5, T.minionStamp + 1) || inn(t, T.lastPunch + .4, T.attack - .4) || inn(t, T.breakdown + .8, T.powerUp) || t >= T.cheer;

// —— the team's brick figures ——
function figPose(name, t) {
  const k = ['ricky', 'owner1', 'owner2', 'steve', 'spider', 'goku', 'gon', 'opm'].indexOf(name);
  if (name === 'opm' && t < T.opmIn) return HIDE;
  let [x, z] = HOME[name];
  const en = enemyAt(t);
  const p = NP(x, z, t < T.ironIn ? .2 * Math.sin(k) : faceTo(x, z, en[0], en[1]));
  // relaxing before Iron Man shows up
  if (t < T.ironIn) { p.armL = [-.3 + Math.sin(t * 2 + k) * .2, .2]; p.armR = [-.3 - Math.sin(t * 2 + k) * .2, .2]; if (k % 3 === 0) p.y += hop(t % 2.5, .5 + k * .1, .4, .5); }
  else if (t < T.ironLand + .6) { p.armL = p.armR = [-.6, .7]; p.look = .3; }
  // Spider-Man: swing in, web him up, get zapped later
  if (name === 'spider') {
    if (inn(t, T.swing, T.hulkIn)) {
      const u = seg(t, T.swing, T.swingEnd), to = [4, 3];
      const r = lerp2([x, z], to, ss(u)); p.x = N(r[0], r[1]).x; p.z = N(r[0], r[1]).z; p.y += Math.sin(u * PI) * 9; p.ry = faceTo(r[0], r[1], E[0], E[1]);
      if (u < 1) jumpPose(p);
      if (inn(t, T.web - .2, T.wrap + .4)) { p.armL = p.armR = [-1.55, .05]; }
      if (t >= T.crash + .4 && t < T.blast) both(p, t, k, .4);
    }
    if (inn(t, T.zap, T.zap + 1.8)) { p.roll = Math.sin(t * 40) * .12; p.armL = p.armR = [-2.4 + Math.sin(t * 30) * .5, .9]; p.blink = true; }
    if (inn(t, T.zap + 1.8, T.block + .6)) { p.lean = -.12; p.nod = .2; }
  }
  // Goku: power up and blast
  if (name === 'goku' && inn(t, T.gokuUp, T.getUp)) { p.x = N(-1, 0).x; p.z = N(-1, 0).z; p.ry = faceTo(-1, 0, E[0], E[1]); p.armL = p.armR = [-1.0, .2]; p.legs = [.3, -.3]; if (inn(t, T.blast - .3, T.blastEnd)) { p.armL = p.armR = [-1.57, -.15]; p.lean = .08; } }
  // One Punch Man
  if (name === 'opm') {
    if (t < T.opmLand) { const u = seg(t, T.opmIn, T.opmLand); const v = N(2, 5); p.x = v.x; p.z = v.z; p.y = N(0, 0).y + (1 - u * u) * 30; p.ry = -PI / 2; p.armL = [-.3, .3]; p.armR = [-2.9, .1]; }
    else if (t < T.hulkIn) {
      const u = seg(t, T.opmLand + 1.0, T.punch - .3), r = lerp2([2, 5], [7.4, 1.2], ss(u)), v = N(r[0], r[1]); p.x = v.x; p.z = v.z; p.ry = faceTo(r[0], r[1], E[0], E[1]); if (u > 0 && u < 1) walk(p, t, 1);
      if (inn(t, T.punch - .3, T.punch + .5)) { p.armR = [-1.57, 0]; p.armL = [-.8, .2]; p.lean = .1; }
      if (t >= T.punch + .5) { p.armL = p.armR = [-.2, .3]; p.ry = 0; }
    }
    if (inn(t, T.lastPunch - 1.6, T.attack)) {
      const u = seg(t, T.lastPunch - 1.6, T.lastPunch - .3), r = lerp2(HOME.opm, [18.6, 2.2], ss(u)), v = N(r[0], r[1]); p.x = v.x; p.z = v.z; p.ry = faceTo(r[0], r[1], M[5][0], M[5][1]); if (u > 0 && u < 1) walk(p, t, 2, .9);
      if (inn(t, T.lastPunch - .3, T.lastPunch + .5)) { p.armR = [-1.57, 0]; p.lean = .1; }
      if (t >= T.lastPunch + .6) { p.ry = 0; p.armL = [-.2, .3]; p.armR = [-2.9, .1]; }
    }
  }
  // Steve blocks the blast with his shield
  if (name === 'steve' && inn(t, T.zap + 1.6, T.lastPunch)) { const u = seg(t, T.zap + 1.6, T.block - .5), r = lerp2([x, z], [-8.4, 3.6], ss(u)), v = N(r[0], r[1]); p.x = v.x; p.z = v.z; p.ry = faceTo(r[0], r[1], M[5][0], M[5][1]); if (u > 0 && u < 1) walk(p, t, 3); if (t >= T.block - .5) { p.armL = [-1.5, -.3]; p.legs = [.35, -.35]; } }
  // the owners: ban
  if (OWNERS.includes(name)) {
    if (inn(t, T.ban1 - .4, T.ban1 + 1.2)) { p.armL = p.armR = [-2.9, .3]; p.ry = faceTo(x, z, M[4][0], M[4][1]); }
    if (inn(t, T.banTry - .5, T.banFail + .3)) { p.armL = p.armR = [-2.9, .3]; p.y += Math.abs(Math.sin(t * 20)) * .15; }
    if (inn(t, T.banFail + .3, T.banFail + 2.4)) { p.armL = p.armR = [-.6, .8]; p.nod = .3; p.look = Math.sin(t * 6) * .5; }
  }
  // attacks: everyone points at the enemy
  if (attackOn(t) && SHOOTERS.includes(name)) { p.armR = [-1.57, -.1]; p.armL = [-1.2, .3]; p.lean = .05; }
  if (inn(t, T.gather, T.mega) && name !== 'opm') { p.armL = p.armR = [-2.6, -.2]; }
  // cheering
  if (cheerOn(t) && !attackOn(t)) both(p, t, k, .6);
  if (t >= T.unwrap && t < T.cheer) { p.ry = faceTo(x, z, 6, 4); }
  return p;
}
// —— Iron Man: the fake one, then the real one ——
function fakePose(t) {
  if (t < T.ironIn || t >= T.punch) return HIDE;
  const p = NP(E[0], E[1], -PI / 2);
  if (t < T.ironLand) { const u = seg(t, T.ironIn, T.ironLand); p.x = N(lerp(40, E[0], ss(u)), 0).x; p.y += (1 - ss(u)) * 24; p.z = N(0, lerp(-12, E[1], ss(u))).z; p.lean = .5 * (1 - u); p.armL = p.armR = [.2, .3]; p.legs = [.3, .3]; }
  else if (t < T.web) { p.armL = [-1.2, .5]; p.armR = [-1.57, 0]; p.y += hop(t, T.ironLand, .3, -.3); }
  else if (t < T.crash) { p.armL = p.armR = [0, .05]; if (t > T.wrap) p.roll = Math.sin(t * 9) * .06; }
  else if (t < T.getUp) { const u = ss(seg(t, T.crash, T.crash + .6)); p.lean = -1.45 * u; p.y += Math.sin(u * PI) * .8; p.armL = p.armR = [0, .1]; if (inn(t, T.blast, T.blastEnd + .4)) { p.x += seg(t, T.blast, T.blastEnd) * 2.2; p.roll = Math.sin(t * 30) * .1; } if (t >= T.blastEnd) p.x = N(E[0] + 2.2, 0).x; }
  else { const u = ss(seg(t, T.getUp, T.getUp + 1)); p.x = N(lerp(E[0] + 2.2, E[0], u), 0).x; p.lean = -1.45 * (1 - u); p.armL = [-1.2 * u, .4]; p.armR = [-1.6 * u, .1]; }
  return p;
}
function ironPose(t) {
  if (t < T.breakdown || t >= T.powerUp + .4) return HIDE;
  const p = NP(HB[0], HB[1], -PI / 2); p.armL = [-.4, .4]; p.armR = [-.4, .4];
  if (t < T.breakdown + 1.2) { p.lean = .2; p.blink = true; }
  if (t >= T.powerUp - 1.2) { p.armL = p.armR = [-2.9, .4]; p.y += hop(t, T.powerUp - 1.2, .5, 1); }
  return p;
}
function minionPose(i, t) {
  if (t < T.minIn + i * .3) return HIDE;
  const [mx, mz] = M[i]; const p = NP(mx, mz, faceTo(mx, mz, -8, 1));
  const u = seg(t, T.minIn + i * .3, T.minIn + i * .3 + .5); p.y += (1 - ss(u)) * 14;
  p.armL = [-1.2, .2]; p.armR = [-1.2, .2]; p.y += Math.abs(Math.sin(t * 5 + i)) * .2;
  if (i < 4) { const kt = T.kicks[i]; if (t >= kt) { const v = seg(t, kt, kt + 1.2); if (v >= 1) return HIDE; p.x += v * 12; p.y += Math.sin(v * PI * .7) * 10; p.z += (i % 2 ? 1 : -1) * v * 6; p.lean = -v * 6; p.roll = v * 4; jumpPose(p); } }
  if (i === 4 && t >= T.ban1 + .8) return HIDE;
  if (i === 4 && t >= T.ban1) { p.roll = Math.sin(t * 30) * .1; p.armL = p.armR = [-.4, .8]; }
  if (i === 5) {
    if (inn(t, T.zap - .3, T.zap + 1) || inn(t, T.block - .3, T.block + .9)) { p.armR = [-1.57, 0]; p.ry = faceTo(mx, mz, t < T.block - .3 ? HOME.spider[0] : -8.4, t < T.block - .3 ? HOME.spider[1] : 3.6); }
    if (t >= T.lastPunch) { const v = seg(t, T.lastPunch, T.lastPunch + 1.4); if (v >= 1) return HIDE; p.x += v * 16; p.y += Math.sin(v * PI * .8) * 14; p.lean = -v * 7; jumpPose(p); }
  }
  return p;
}
function hulkPose(t) {
  if (t < T.hulkIn || t >= T.breakdown + 2) return HIDE;
  const p = NP(HB[0], HB[1], -PI / 2);
  if (t < T.hulkLand) { const u = seg(t, T.hulkIn, T.hulkLand); p.y += (1 - u * u) * 40; }
  p.bob = inn(t, T.hulkLand, T.hulkLand + .4) ? -.8 * Math.sin(seg(t, T.hulkLand, T.hulkLand + .4) * PI) : 0;
  p.armL = -.2; p.armR = -.2;
  if (inn(t, T.attack, T.attackEnd + .6)) { p.roll = Math.sin(t * 25) * .03; }
  if (inn(t, T.attackEnd, T.attackEnd + 1)) p.lean = -.15;
  if (inn(t, T.fireBack - .4, T.snakyHit + .3)) p.armR = -1.57;
  if (inn(t, T.snakyHit2, T.snakyHit2 + .6)) { p.lean = -.18; p.roll = .05; }
  if (inn(t, T.banTry, T.banFail)) { p.roll = Math.sin(t * 30) * .03; }
  if (inn(t, T.banFail, T.banFail + 1.2)) { p.armL = p.armR = -2.6; }
  if (t >= T.hurt) { p.lean = .12; p.bob = -.4; p.roll = .04 + Math.sin(t * 13) * .01; }
  if (t >= T.mega) { p.roll = Math.sin(t * 25) * .04; p.lean = .14; }
  p.melt = ss(seg(t, T.melt, T.meltEnd));
  p.eyeOn = t < T.breakdown;
  p.breakU = clamp((t - T.breakdown) / 1.6, 0, 1.25);
  return p;
}
function mechPose(t) {
  if (t < T.powerUp) return HIDE;
  const p = NP(HB[0], HB[1], -PI / 2); p.scale = Math.max(.001, eo(seg(t, T.powerUp, T.powered)));
  p.armL = p.armR = 0; p.bob = Math.sin(t * 2) * .2;
  if (inn(t, T.powered, T.beamDark)) { p.armL = p.armR = -.6; p.look = Math.sin(t * 2) * .3; }
  if (inn(t, T.beamDark, T.beamDarkEnd)) { p.lean = -.05; p.bob = Math.sin(t * 20) * .1; }
  if (t >= T.loop) { p.bob = Math.sin(t * 30) * .15 * (1 - seg(t, T.shut, T.shut + .5)); }
  if (t >= T.shut) { const u = ss(seg(t, T.shut, T.shut + 1)); p.lean = .3 * u; p.bob = -1.2 * u; p.armL = p.armR = .5 * u; p.look = .3 * u; }
  return p;
}
// —— Mr. Toast, Mr. Moo Moo and Snaky ——
function toastPose(t) {
  const [x, z] = HOME.toast, en = enemyAt(t); const p = NP(x, z, t < T.ironIn ? .3 : faceTo(x, z, en[0], en[1]));
  if (cheerOn(t) && !attackOn(t)) { p.armL = [-2.7 + Math.sin(t * 9) * .3, .4]; p.armR = [-1.9, .15]; p.y += Math.abs(Math.sin(t * 6.5)) * .9; p.flap = .5 + .5 * Math.sin(t * 12); }
  if (attackOn(t)) { p.armL = p.armR = [-1.4, .5]; p.flap = .5 + .5 * Math.sin(t * 14); }
  return p;
}
function mooPose(t) {
  const [x, z] = HOME.moo, en = enemyAt(t); const p = NP(x, z, t < T.ironIn ? .3 : faceTo(x, z, en[0], en[1]));
  if (cheerOn(t)) { p.y += Math.abs(Math.sin(t * 6.5 + 2)) * 1.0; p.roll = Math.sin(t * 6) * .12; }
  return p;
}
let snakyScale = 1, snakyHeat = 0;
function snakyPose(t) {
  snakyScale = 1; snakyHeat = 0;
  const tongue = Math.floor(t * 4) % 5 === 0;
  let [x, z] = HOME.snaky; const en = enemyAt(t);
  const P0 = (x, z) => { const p = NP(x, z, faceTo(x, z, en[0], en[1])); Object.assign(p, { rise: .6, wiggle: .6, phase: t * 1.6, tongue, coil: .3 }); return p; };
  let p = P0(x, z);
  const slither = (a, b, t0, t1) => { const u = ss(seg(t, t0, t1)), r = lerp2(a, b, u); p = P0(r[0], r[1]); p.ry = faceTo(a[0], a[1], b[0], b[1]); if (u > 0 && u < 1) { p.wiggle = 1.3; p.phase = t * 9; p.coil = 0; } return r; };
  if (inn(t, T.snakyGo, T.stun + .1)) { slither(HOME.snaky, [HB[0] - 3.5, HB[1] + 2], T.snakyGo, T.wrapH - .3); if (t >= T.wrapH) { const v = N(HB[0], HB[1] + 1.4); p = { x: v.x, y: v.y + .2, z: v.z, ry: 0, coil: 1, rise: .3, wiggle: .2, phase: t * 3, tongue: true }; snakyScale = lerp(1, 1.5, ss(seg(t, T.wrapH, T.wrapH + .4))); } }
  if (inn(t, T.stun + .1, T.kicks[0] - .5)) { const u = seg(t, T.stun + .1, T.stun + .8), r = lerp2([HB[0], HB[1] + 1.4], [4, 4], ss(u)); p = P0(r[0], r[1]); p.y += Math.sin(u * PI) * 6; p.roll = u < 1 ? u * 6 : 0; if (u >= 1) { p.rise = .1; p.nod = .5; p.blink = t < T.stunEnd; p.wiggle = .1; p.tongue = false; } if (t >= T.stunEnd) { p.rise = .5 + hop(t, T.stunEnd, .5, .6); p.nod = 0; } }
  if (inn(t, T.kicks[0] - .5, T.fireBack - .6)) {
    let at = [4, 4];
    T.kicks.forEach((kt, i) => { if (t >= kt - .5) { const to = [M[i][0] - 2.6, M[i][1]]; if (t < kt) { const u = ss(seg(t, kt - .5, kt - .1)); at = lerp2(at, to, u); } else at = to; } });
    if (t >= T.kicks[3] + .8) { const u = ss(seg(t, T.kicks[3] + .8, T.kicks[3] + 2)); at = lerp2([M[3][0] - 2.6, M[3][1]], [2, 4], u); }
    p = P0(at[0], at[1]);
    T.kicks.forEach((kt, i) => { if (inn(t, kt - .5, kt + .6)) { p.ry = faceTo(at[0], at[1], M[i][0], M[i][1]); p.lunge = Math.sin(clamp(seg(t, kt - .1, kt + .3), 0, 1) * PI) * 2.6; p.rise = .9; p.tongue = true; } });
    if (t >= T.kicks[3] + .8 && t < T.kicks[3] + 2) { p.wiggle = 1.2; p.phase = t * 9; }
  }
  if (inn(t, T.fireBack - .6, T.gather)) {
    p = P0(2, 4);
    if (inn(t, T.snakyHit, T.snakyBack)) { const u = seg(t, T.snakyHit, T.snakyHit + .6), r = lerp2([2, 4], [-1, 5], ss(u)); p = P0(r[0], r[1]); p.roll = Math.sin(u * PI) * .8; p.rise = .2; p.blink = true; }
    if (inn(t, T.snakyBack, T.snakyHit2 + 1)) { const u = seg(t, T.snakyBack, T.snakyHit2), r = lerp2([-1, 5], [HB[0] - 4, 2], ss(u)); p = P0(r[0], r[1]); p.lunge = Math.sin(clamp(seg(t, T.snakyHit2 - .3, T.snakyHit2 + .3), 0, 1) * PI) * 3; p.rise = 1; p.tongue = true; }
    if (inn(t, T.snakyHit2 + 1, T.gather)) { const u = ss(seg(t, T.snakyHit2 + 1, T.snakyHit2 + 2)), r = lerp2([HB[0] - 4, 2], [2, 4], u); p = P0(r[0], r[1]); }
  }
  if (inn(t, T.gather, T.snakyWrap)) { p = P0(1, 5); if (attackOn(t)) { p.rise = 1; p.lunge = .4 + Math.sin(t * 8) * .2; } }
  // Snaky heats up, then wraps the dark armor
  if (t >= T.meltSnaky) snakyHeat = ss(seg(t, T.meltSnaky, T.snakyWrap));
  if (inn(t, T.meltSnaky, T.snakyWrap)) { p.rise = lerp(.6, .1, snakyHeat); p.wiggle = .3; p.nod = .3 * snakyHeat; }
  if (inn(t, T.snakyWrap, T.unwrap)) {
    const u = seg(t, T.snakyWrap, T.wrapped), v = N(HB[0], HB[1] + 1.9), from = N(1, 5);
    p = { x: lerp(from.x, v.x, ss(u)), y: lerp(from.y, v.y + 6.2, ss(u)) + Math.sin(u * PI) * 6, z: lerp(from.z, v.z, ss(u)), ry: 0, coil: u < .5 ? 0 : 1, rise: 0, wiggle: .2, phase: t * 3, tongue: true };
    snakyScale = lerp(1, 1.9, ss(u)); snakyHeat = 1;
  }
  if (t >= T.unwrap) {
    const u = seg(t, T.unwrap, T.unwrap + .9), v = N(HB[0], HB[1] + 1.9), to = N(5, 4);
    p = { x: lerp(v.x, to.x, ss(u)), y: lerp(v.y + 6.2, to.y, ss(u)) + Math.sin(u * PI) * 3, z: lerp(v.z, to.z, ss(u)), ry: -PI / 2, coil: u < 1 ? .6 : .3, rise: .6, wiggle: .6, phase: t * 1.6, tongue };
    snakyScale = lerp(1.9, 1, ss(u)); snakyHeat = 1 - ss(seg(t, T.unwrap + .6, T.cheer + .6));
    if (t >= T.cheer) { p.rise = .9 + Math.abs(Math.sin(t * 6)) * .35; p.wiggle = 1.3; p.phase = t * 7; p.tongue = true; }
  }
  return p;
}

// ============ state ============
const chest = (o, y = 10.6) => o.root.position.clone().add(V(0, y, 0));
const handOf = f => { f.root.updateMatrixWorld(true); return f.arms[1].hand.getWorldPosition(V()); };
function state(t0) {
  const t = q(t0), st = shotAt(t0);
  setDusk(set, scene, .8);
  LAV.forEach((l, i) => { l.userData.tex.offset.set(t0 * .02 * (i ? -1 : 1), t0 * .015); });
  const F = { ricky, owner1, owner2, steve, spider, goku, gon, opm };
  Object.entries(F).forEach(([k, f], i) => { const p = figPose(k, t); f.pose({ ...p, blink: p.blink ?? blink(t, i + 3) }); });
  fake.pose({ ...fakePose(t), blink: false }); iron.pose({ ...ironPose(t) });
  minions.forEach((f, i) => f.pose(minionPose(i, t)));
  hulk.pose(hulkPose(t)); mech.pose(mechPose(t));
  mech.eyeMat.emissiveIntensity = t >= T.shut ? Math.max(0, 1 - seg(t, T.shut, T.shut + .4)) * 3 * (Math.floor(t * 12) % 2) : 3;
  const tp = toastPose(t); toast.pose({ ...tp, blink: blink(t, 0) }); moo.pose(mooPose(t));
  const sp = snakyPose(t); snaky.pose({ ...sp, blink: sp.blink ?? blink(t, 1) }); snaky.root.scale.setScalar(snakyScale);
  snakyMats.forEach(m => { m.emissive.set('#ff5a10'); m.emissiveIntensity = snakyHeat * .9; });
  // webs and the cocoon
  webs.forEach((w, i) => { w.visible = inn(t0, T.web, T.wrap + .3); if (w.visible) { const a = handOf(spider).add(V(0, i * .3, 0)), b = chest(fake, 4 + i * 1.2); w.update(a, b); } });
  cocoon.visible = inn(t0, T.wrap, T.blast); if (cocoon.visible) { cocoon.position.copy(fake.root.position).add(V(0, 3.8, 0)); cocoon.rotation.set(fake.body.rotation.x * 0, 0, t0 >= T.crash ? -1.45 * ss(seg(t0, T.crash, T.crash + .6)) : 0); if (t0 >= T.crash) { cocoon.rotation.set(0, 0, 0); cocoon.rotation.z = -1.45 * ss(seg(t0, T.crash, T.crash + .6)); cocoon.position.add(V(3.4 * ss(seg(t0, T.crash, T.crash + .6)), -1.9 * ss(seg(t0, T.crash, T.crash + .6)), 0)); } }
  // Goku's blast
  gaura.visible = inn(t0, T.gokuUp, T.getUp); if (gaura.visible) { gaura.position.copy(goku.root.position).add(V(0, -.5, 0)); gaura.scale.set(1.5, 1.1, 1.5); gaura.material.opacity = .12 + .05 * Math.sin(t0 * 10); }
  gokuBeam.update(handOf(goku), fake.root.position.clone().add(V(0, 1.5, 0)), inn(t0, T.blast, T.blastEnd) ? Math.min(1, seg(t0, T.blast, T.blast + .2) * 1.2) : 0, t0);
  // the pieces of the fake Iron Man
  flyers.forEach((m, i) => { const u = t0 - T.punch; m.visible = u >= 0 && u < 2.2; if (!m.visible) return; const a = (i / 14) * PI * 2; m.position.copy(N(E[0], E[1], 3 + (i % 4))).add(V(Math.cos(a) * u * 9 + u * 6, Math.sin(u * 2.4) * 6 - u * u * 3, Math.sin(a) * u * 9)); m.rotation.set(u * 8 + i, u * 6, i); });
  // minion zaps, and Steve's shield
  const zapOn = inn(t0, T.zap, T.zap + .9) ? 1 : inn(t0, T.block, T.block + .8) ? 1 : 0;
  if (zapOn) { const a = minions[5].head.getWorldPosition(V()); const b = t0 < T.block ? spider.root.position.clone().add(V(0, 4.5, 0)) : shield.getWorldPosition(V()); zapBeam.update(a, b, .8, t0); } else zapBeam.update(V(), V(1, 0, 0), 0);
  // the Hulkbuster fires at Snaky
  if (inn(t0, T.fireBack, T.snakyHit)) { hulk.root.updateMatrixWorld(true); const a = hulk.arms[1].children[3].getWorldPosition(V()); hulkBeam.update(a, snaky.root.position.clone().add(V(0, 2, 0)), 1, t0); } else hulkBeam.update(V(), V(1, 0, 0), 0);
  // ban rings: one works, one fails
  ban.visible = false;
  if (inn(t0, T.ban1, T.ban1 + .9)) { ban.visible = true; ban.position.copy(minions[4].root.position).add(V(0, 9, 0)); ban.scale.setScalar(eo(seg(t0, T.ban1, T.ban1 + .3)) + .001); ban.rotation.set(0, 0, 0); }
  if (inn(t0, T.banTry, T.banFail + .25)) { ban.visible = true; ban.position.copy(hulk.root.position).add(V(0, 19, 0)); const s = eo(seg(t0, T.banTry, T.banTry + .4)) * 3.2; const crack = seg(t0, T.banFail - .9, T.banFail); ban.scale.setScalar(s * (1 + seg(t0, T.banFail, T.banFail + .25) * .8) + .001); ban.rotation.z = Math.sin(t0 * 40) * .12 * crack; }
  // the team's beams
  beams.forEach((b, i) => {
    const f = F[SHOOTERS[i]];
    let target = null, t1 = 0, d = 0;
    if (inn(t0, T.attack, T.attackEnd)) { target = chest(hulk, 10); t1 = T.attack; d = T.attackEnd - T.attack; }
    else if (inn(t0, T.gather, T.mega)) { target = orb.position.clone(); t1 = T.gather; d = T.mega - T.gather; }
    else if (inn(t0, T.beamDark, T.beamDarkEnd)) { target = chest(mech, 11); t1 = T.beamDark; d = T.beamDarkEnd - T.beamDark; }
    if (target) b.update(t0, t1, d, handOf(f), target); else b.update(t0, -9, 0, V(), V());
  });
  // the combined super beam
  const OC = N(-6, 1, 8);
  orb.visible = inn(t0, T.gather, T.megaEnd); if (orb.visible) { orb.position.copy(OC); orb.scale.setScalar(.5 + 2.2 * ss(seg(t0, T.gather, T.mega)) + .2 * Math.sin(t0 * 14)); }
  const mOn = inn(t0, T.mega, T.megaEnd) ? Math.min(1, seg(t0, T.mega, T.mega + .3)) * (1 - seg(t0, T.megaEnd - .3, T.megaEnd)) : 0;
  mega.update(OC, chest(hulk, 10), mOn, t0); megaLight.intensity = mOn * 500; megaLight.position.copy(chest(hulk, 10)).add(V(-4, 2, 4));
  // drips of melted armor
  drips.forEach((m, i) => { const ph = ((t0 - T.melt) * .8 + i / 10) % 1; m.visible = inn(t0, T.melt + .6, T.breakdown) && ph >= 0; if (!m.visible) return; hulk.root.updateMatrixWorld(true); const a = hulk.arms[1].children[3].getWorldPosition(V()); m.position.copy(a).add(V((hash(i) - .5) * 1.6, -ph * 4, (hash(i * 3) - .5) * 1.6)); m.scale.set(1, 1 + ph, 1); });
  // the dark armor shrugs off the beams
  ward.visible = inn(t0, T.beamDark, T.beamDarkEnd + .4); if (ward.visible) { ward.position.copy(chest(mech, 10)); ward.material.opacity = .14 * (1 - seg(t0, T.beamDarkEnd, T.beamDarkEnd + .4)) + .05 * Math.sin(t0 * 20); }
  // the energy loop
  loop.visible = inn(t0, T.loop, T.shut + 1.2); if (loop.visible) { loop.position.copy(chest(mech, 7.5)); loop.rotation.y = t0 * 6; const s = ss(seg(t0, T.loop, T.loop + .8)) * (1 + .4 * seg(t0, T.shut, T.shut + 1.2)); loop.scale.setScalar(s + .001); loop.children.forEach((c, i) => c.material.emissiveIntensity = 2.6 * (1 - seg(t0, T.shut + .4, T.shut + 1.2)) + Math.sin(t0 * 30 + i) * .6); }
  // dizzy stars
  dz.forEach(s => s.visible = false);
  if (inn(t0, T.stun + .8, T.stunEnd)) { dz[0].visible = true; dz[0].position.copy(snaky.root.position).add(V(0, 4, 0)); dz[0].rotation.y = t0 * 3; }
  if (inn(t0, T.zap + .9, T.block + .6)) { dz[1].visible = true; dz[1].position.copy(spider.root.position).add(V(0, 8, 0)); dz[1].rotation.y = t0 * 3; }
  if (t0 >= T.shut + 1) { dz[2].visible = true; dz[2].scale.setScalar(1.4); dz[2].position.copy(mech.root.position).add(V(-3, 16, 0)); dz[2].rotation.y = t0 * 3; }
  confetti.update(t0, T.cheer, t0 >= T.cheer, N(-2, 0));
  puffs.update(t);
  return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.ironLand, N(E[0], E[1], 1), 20, '#e8e8e8', 1.6);
  pf(T.crash + .5, N(E[0] + 2, E[1], 1), 18, '#e8e8e8', 1.4);
  pf(T.blastEnd - .3, N(E[0] + 2, E[1], 2), 24, '#5fb8ff', 2);
  pf(T.opmLand, N(2, 5, 1), 22, '#e8e8e8', 1.8);
  pf(T.punch, N(E[0], E[1], 4), 26, '#ffd23a', 2);
  pf(T.hulkLand, N(HB[0], HB[1], 1), 34, '#e8e8e8', 3);
  M.forEach((m, i) => pf(T.minIn + i * .3 + .5, N(m[0], m[1], 1), 8, '#ff6a6a', .8));
  pf(T.stun, N(HB[0], HB[1] + 1, 3), 20, '#7ff0ff', 1.6);
  T.kicks.forEach((k, i) => pf(k, N(M[i][0], M[i][1], 3), 14, '#ffd23a', 1.1));
  pf(T.ban1 + .8, N(M[4][0], M[4][1], 3), 20, '#ff6a6a', 1.4);
  pf(T.block, N(-8, 3.6, 5), 16, '#ffd23a', 1.1);
  pf(T.lastPunch, N(M[5][0], M[5][1], 4), 22, '#ffd23a', 1.6);
  pf(T.attackEnd - .4, N(HB[0], HB[1], 10), 28, '#ffae2a', 2.4);
  pf(T.snakyHit, N(2, 4, 2), 16, '#ff8a2a', 1.2); pf(T.snakyHit2, N(HB[0] - 1.5, HB[1] + 1, 6), 18, '#7dff7a', 1.4);
  pf(T.banFail, N(HB[0], HB[1], 19), 30, '#ff3a3a', 2.4);
  for (let k = 0; k < 4; k++) pf(T.hurt + k * .9, N(HB[0] + (k % 2 ? 1 : -1), HB[1], 11 + k), 10, '#55595c', 1.4);
  pf(T.mega + .3, N(HB[0], HB[1], 10), 26, '#ffae2a', 2.6);
  pf(T.breakdown, N(HB[0], HB[1], 8), 34, '#ffae2a', 3.2);
  pf(T.powerUp, N(HB[0], HB[1], 6), 30, '#ff3a2a', 3);
  pf(T.loop, N(HB[0], HB[1], 8), 24, '#7ff0ff', 2.4); pf(T.shut, N(HB[0], HB[1], 9), 30, '#ffe14a', 3);
  pf(T.unwrap + .9, N(5, 4, 1), 16, '#7dff7a', 1.4);
}

// ============ camera ============
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 46, focus = null, aper = 100, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const sk = (list, d = .35, a = .25) => list.some(h => inn(t, h, h + d)) ? a : 0;
  switch (name) {
    case 'open': { const w = eio(seg(t, .5, 7.8)); pos = Nc(10, 46, 86).lerp(Nc(-4, 22, 50), w); look = Nc(0, 0, -8).lerp(Nc(-4, 3, -4), w); fov = 44; focus = Nc(-8, 3, 0); aper = 50; span = 70; break; }
    case 'arrive': pos = L(Nc(-4, 15, 42), Nc(-2, 14, 39)); look = Nc(0, 5, -1); focus = Nc(-6, 4, 0); aper = 70; span = 55; shake = sk([T.ironLand]); break;
    case 'web': pos = L(Nc(-6, 12, 32), Nc(-5, 12, 30)); look = Nc(2, 5, 1); focus = Nc(4, 4, 2); aper = 100; span = 45; break;
    case 'crash': pos = L(Nc(18, 9, 22), Nc(17, 8.5, 21)); look = Nc(10, 2.5, 1); focus = Nc(10, 2, 1); aper = 160; span = 35; shake = sk([T.crash + .5]); break;
    case 'goku': pos = L(Nc(-14, 10, 22), Nc(-13, 10, 21)); look = Nc(4, 4, 0); focus = Nc(-1, 4, 0); aper = 120; span = 40; shake = inn(t, T.blast, T.blastEnd) ? .2 : 0; break;
    case 'getup': pos = L(Nc(16, 8, 18), Nc(15.5, 8, 17)); look = Nc(10, 4, 1); focus = Nc(10, 4, 1); aper = 180; span = 35; break;
    case 'opm': pos = L(Nc(6, 10, 28), Nc(5, 9.5, 26)); look = Nc(3, 6, 3); focus = Nc(2, 4, 5); aper = 140; span = 40; shake = sk([T.opmLand]); break;
    case 'punch': pos = L(Nc(6, 10, 24), Nc(6.5, 10, 23)); look = Nc(9, 4, 1); focus = Nc(8, 4, 1); aper = 140; span = 40; shake = sk([T.punch], .4, .4); break;
    case 'hulk': pos = L(Nc(-4, 15, 48), Nc(-2, 13, 44)); look = Nc(9, 7, 0); focus = Nc(10, 6, 0); aper = 70; span = 55; shake = sk([T.hulkLand], .5, .5); break;
    case 'snakyWrap': pos = L(Nc(2, 10, 28), Nc(3, 10, 27)); look = Nc(11, 5, 0); focus = Nc(11, 3, 1); aper = 120; span = 40; shake = sk([T.stun]); break;
    case 'kicks': pos = L(Nc(2, 18, 38), Nc(3, 17, 36)); look = Nc(11, 3, 1); focus = Nc(10, 3, 2); aper = 80; span = 50; shake = sk(T.kicks, .25, .15); break;
    case 'zap': pos = L(Nc(-2, 16, 40), Nc(-1, 15, 38)); look = Nc(4, 4, 1); focus = Nc(0, 4, 2); aper = 60; span = 55; shake = sk([T.zap, T.block]); break;
    case 'lastPunch': pos = L(Nc(27, 7, 24), Nc(26.5, 7, 23)); look = Nc(21, 5, 2); focus = Nc(20, 4, 2); aper = 140; span = 40; shake = sk([T.lastPunch], .4, .35); break;
    case 'attack': pos = L(Nc(-4, 17, 46), Nc(-3, 16, 43)); look = Nc(0, 6, 0); focus = Nc(0, 5, 0); aper = 60; span = 60; shake = inn(t, T.attackEnd - .5, T.attackEnd) ? .25 : 0; break;
    case 'fireBack': pos = L(Nc(-2, 12, 32), Nc(-1, 12, 31)); look = Nc(6, 5, 2); focus = Nc(4, 4, 3); aper = 90; span = 45; shake = sk([T.snakyHit, T.snakyHit2]); break;
    case 'banFail': pos = L(Nc(-8, 11, 38), Nc(-7, 11, 36)); look = Nc(8, 11, 0); focus = Nc(10, 12, 0); aper = 80; span = 50; shake = sk([T.banFail], .5, .4); break;
    case 'hurt': pos = L(Nc(2, 10, 24), Nc(3, 10, 23)); look = Nc(12, 8, 0); focus = Nc(12, 8, 0); aper = 140; span = 40; break;
    case 'superBeam': pos = L(Nc(-8, 18, 46), Nc(-6, 16, 42)); look = Nc(1, 7, 0); focus = Nc(0, 6, 0); aper = 50; span = 60; shake = inn(t, T.mega, T.megaEnd) ? .15 : 0; break;
    case 'melt': pos = L(Nc(6, 15, 36), Nc(7, 14.5, 35)); look = Nc(12, 9, 0); focus = Nc(12, 7, 3); aper = 120; span = 40; shake = .1; break;
    case 'breakdown': pos = L(Nc(-2, 13, 38), Nc(-1, 12, 36)); look = Nc(10, 6, 0); focus = Nc(12, 5, 0); aper = 80; span = 50; shake = sk([T.breakdown], .6, .45); break;
    case 'powerUp': pos = L(Nc(-1, 11, 34), Nc(0, 11, 32)); look = Nc(11, 8, 0); focus = Nc(12, 7, 0); aper = 90; span = 50; shake = inn(t, T.powerUp, T.powered) ? .3 : 0; break;
    case 'beamDark': pos = L(Nc(-6, 15, 44), Nc(-5, 14, 41)); look = Nc(2, 7, 0); focus = Nc(0, 6, 0); aper = 50; span = 60; shake = .08; break;
    case 'snakyMelt': pos = L(Nc(0, 10, 28), Nc(1, 10, 26)); look = Nc(8, 6, 2); focus = Nc(4, 4, 4); aper = 100; span = 45; break;
    case 'loop': pos = L(Nc(-2, 12, 36), Nc(-1, 12, 34)); look = Nc(11, 8, 0); focus = Nc(12, 8, 0); aper = 80; span = 50; shake = inn(t, T.loop, T.shut + .6) ? .2 : 0; break;
    default: { const e = name === 'endcard' ? 1 : eio(u); pos = Nc(-8, 14, 38).lerp(Nc(-5, 12, 33), e); look = Nc(-3, 4, 0); focus = Nc(-4, 4, 1); aper = 60; span = 55; }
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
// a health bar for the big bad, top right
function hpBar(t) {
  let label = null, v = 0, col = '#e4231b', t0 = 0;
  if (inn(t, T.hulkLand + .6, T.breakdown + 1.6)) {
    label = 'HULKBUSTER'; t0 = T.hulkLand + .6;
    v = 1 - .25 * ss(seg(t, T.attackEnd - .6, T.attackEnd)) - .12 * ss(seg(t, T.snakyHit2, T.snakyHit2 + .4)) - .43 * ss(seg(t, T.mega + .3, T.megaEnd)) - .2 * ss(seg(t, T.breakdown, T.breakdown + .6));
  } else if (inn(t, T.powered, T.shut + 2.2)) {
    label = 'DARK ARMOR'; t0 = T.powered; col = '#8a2ad0';
    v = 1 - ss(seg(t, T.loop + .6, T.shut + .3));
  } else return;
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, (label === 'DARK ARMOR' ? T.shut + 1.8 : T.breakdown + 1.2), (label === 'DARK ARMOR' ? T.shut + 2.2 : T.breakdown + 1.6)));
  const hitNow = [T.attackEnd - .5, T.snakyHit2, T.mega + .3, T.breakdown, T.beamDark, T.loop + .6].some(h => inn(t, h, h + .3));
  const x = W - 640, y = 60, w = 580, sh = hitNow ? (hash(Math.floor(t * 24)) - .5) * 10 : 0;
  g.save(); g.globalAlpha = a; g.translate(sh, 0);
  g.fillStyle = 'rgba(18,20,26,.72)'; g.beginPath(); g.roundRect(x, y, w, 130, 26); g.fill();
  g.fillStyle = '#fff'; g.font = '700 40px Fredoka'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(label, x + 30, y + 38);
  g.fillStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.roundRect(x + 30, y + 72, w - 60, 36, 18); g.fill();
  if (v > .005) { g.fillStyle = col; g.beginPath(); g.roundRect(x + 30, y + 72, (w - 60) * v, 36, 18); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x + 44, y + 78, (w - 88) * v, 8); }
  if (label === 'DARK ARMOR' && inn(t, T.beamDark, T.loop)) { g.fillStyle = '#7ff0ff'; g.font = '700 30px Fredoka'; g.textAlign = 'right'; g.fillText('NO DAMAGE', x + w - 30, y + 38); }
  g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ff5a3c'; g.fillText('SEASON 11', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  [T.punch, T.hulkLand, T.banFail, T.breakdown, T.shut].forEach(f => flash(f, .7));
  flash(T.mega, 1, '255,170,60', .45); flash(T.powerUp, 1, '200,40,40', .4); flash(T.loop, .9, '127,240,255', .4);
  // heat glow during the super beam
  if (inn(t, T.mega, T.megaEnd)) { g.fillStyle = `rgba(255,120,30,${.08 + .04 * Math.sin(t * 20)})`; g.fillRect(0, 0, W, H); }
  hpBar(t);
  nameTag(t, T.gokuUp + .2, T.blast, 'Goku', goku.root.position.clone().add(V(0, 11.5, 0)), '#ff7a1a');
  nameTag(t, T.opmLand + .3, T.punch - .3, 'One Punch Man', opm.root.position.clone().add(V(0, 10.6, 0)), '#d9a31a');
  nameTag(t, T.hulkLand + .8, T.snakyGo - .2, 'Hulkbuster', hulk.root.position.clone().add(V(0, 18, 0)), '#c91a09');
  nameTag(t, T.snakyGo + .1, T.wrapH - .1, 'Snaky', snaky.head.getWorldPosition(V()).add(V(0, 3.2, 0)), '#3a8a2a');
  nameTag(t, T.block - .3, T.block + 1.8, 'Steve', steve.root.position.clone().add(V(0, 10.6, 0)), '#1f8fbf');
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
    brickIcon(26, 26, .8, '#c91a09');
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f2cd37'; g.font = '700 30px Fredoka'; g.fillText(ch[1], 90, 40);
    g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(ch[2], 90, 88); g.restore();
  }
  burst(t, T.ironLand, 1300, 330, 'REVENGE!', '#ff6a3a', 1.4);
  burst(t, T.wrap, 1300, 330, 'WEBBED!', '#ffffff', 1.2);
  burst(t, T.crash + .4, 1250, 360, 'THUD!', '#ffd23a', .8);
  stamp(t, T.blastEnd - .3, T.getUp - .3, 'SERIOUS DAMAGE!', '#e4731b', 1100, 320);
  burst(t, T.punch, 1250, 330, 'POW!', '#ffd23a', 1);
  stamp(t, T.minionStamp, T.minionStamp + 3.2, 'ROBOT MINION!', '#2f6fd0', 1000, 320);
  burst(t, T.hulkLand, 1300, 330, 'BOOM!', '#ffae2a', 1.2);
  stamp(t, T.stun, T.stunEnd, 'STUNNED!', '#2fa8bf', 820, 320);
  T.kicks.forEach((k, i) => burst(t, k + .05, 1050 + i * 120, 330 + (i % 2) * 70, ['KICK!', 'BONK!', 'WHAM!', 'KICK!'][i], '#ffd23a', .6));
  stamp(t, T.ban1 + .2, T.ban1 + 1.8, 'BANNED!', '#e4231b', 760, 320);
  burst(t, T.zap + .2, 760, 360, 'ZAP!', '#ff8a8a', .9);
  stamp(t, T.block, T.block + 2.2, 'BLOCKED!', '#1f8fbf', 780, 320);
  burst(t, T.lastPunch, 1250, 330, 'ONE PUNCH!', '#ffd23a', 1.3);
  stamp(t, T.attackEnd - .5, T.attackEnd + 1.8, 'SERIOUS DAMAGE!', '#e4731b', 1100, 320);
  burst(t, T.fireBack + .3, 760, 380, 'OUCH!', '#ff8a5a', .9);
  burst(t, T.snakyHit2, 1250, 330, 'TAKE THAT!', '#7dff7a', 1.1);
  stamp(t, T.banFail, T.hurt - .3, 'BAN FAILED!', '#e4231b', 960, 320);
  stamp(t, T.mega + .2, T.mega + 2.4, 'SUPER BEAM!', '#ff8a1a', 1000, 320);
  stamp(t, T.melt + .2, T.meltEnd + .4, 'MELTING!', '#ff5a1a', 820, 320);
  burst(t, T.breakdown, 1250, 340, 'KA-BOOM!', '#ffae2a', 1.4);
  stamp(t, T.tooStrong, T.beamDarkEnd + .4, 'TOO STRONG!', '#8a2ad0', 960, 320);
  burst(t, T.wrapped, 1250, 330, 'HUG!', '#7dff7a', 1);
  stamp(t, T.shut, T.unwrap, 'SHUT DOWN!', '#2fbf4a', 960, 320);
  stamp(t, T.cheer + .4, T.end, 'HERO OF THE DAY!', '#2fbf4a', 1140, 320);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 12!', 0, H / 2 + 166);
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
  A('power', T.ironIn - .3, { d: 1.6 }); A('whoosh', T.ironIn); A('boom', T.ironLand, { v: .7 });
  A('whoosh', T.swing); A('splat', T.web, { v: .6 }); A('splat', T.wrap, { v: .7 }); A('fall', T.crash); A('crash', T.crash + .4, { v: .6 });
  A('power', T.gokuUp, { d: 1.8 }); A('boom', T.blast, { v: .8 }); A('whoosh', T.blast + .1); A('stamp', T.blastEnd - .3); A('cheer', T.blastEnd, { d: 2, v: .5 });
  A('creak', T.getUp, { d: 1.2 }); A('sad', T.getUp + .3, { v: .4 });
  A('whoosh', T.opmIn); A('boom', T.opmLand, { v: .5 }); A('thwack', T.punch); A('boom', T.punch, { v: .8 }); A('crash', T.punch + .1); A('stamp', T.minionStamp); A('bonk', T.minionStamp + .3, { v: .5 });
  A('boom', T.hulkLand, { v: 1 }); A('crash', T.hulkLand + .1); M.forEach((m, i) => A('poof', T.minIn + i * .3 + .5, { v: .5 }));
  A('whoosh', T.snakyGo, { v: .5 }); A('strain', T.wrapH, { d: 2 }); A('crack', T.stun); A('wobble', T.stun + .5, { d: 1.5 }); A('stamp', T.stun);
  A('boing', T.stunEnd, { v: .6 }); T.kicks.forEach(k => { A('thwack', k); A('whoosh', k + .1, { v: .5 }); A('fall', k + .4, { v: .4 }); });
  A('power', T.ban1 - .2, { d: .8 }); A('stamp', T.ban1 + .2); A('poof', T.ban1 + .8);
  A('power', T.zap - .2, { d: .5, v: .6 }); A('zap', T.zap); A('bonk', T.zap + .4, { v: .6 }); A('power', T.block - .2, { d: .4, v: .5 }); A('clang', T.block); A('stamp', T.block);
  A('thwack', T.lastPunch); A('boom', T.lastPunch, { v: .7 }); A('cheer', T.lastPunch + .4, { d: 2.4 });
  A('power', T.attack, { d: 3 }); A('boom', T.attackEnd - .5, { v: .9 }); A('stamp', T.attackEnd - .5);
  A('zap', T.fireBack, { v: .7 }); A('boom', T.snakyHit, { v: .6 }); A('sad', T.snakyHit + .2, { v: .4 }); A('whoosh', T.snakyBack); A('thwack', T.snakyHit2); A('cheer', T.snakyHit2 + .2, { d: 1.6, v: .5 });
  A('power', T.banTry, { d: 2 }); A('strain', T.banTry + 1, { d: 1 }); A('crack', T.banFail); A('boom', T.banFail, { v: .7 }); A('stamp', T.banFail); A('sad', T.banFail + .4, { v: .5 });
  for (let k = 0; k < 4; k++) A('crack', T.hurt + k * .9, { v: .4 });
  A('magic', T.gather); A('power', T.gather + .5, { d: 4 }); A('shimmer', T.mega - .5); A('boom', T.mega, { v: .9 }); A('whoosh', T.mega + .1); A('stamp', T.mega + .2);
  A('bubble', T.melt, { d: 3 }); A('creak', T.melt + .3, { d: 2.5 }); A('stamp', T.melt + .2);
  A('boom', T.breakdown, { v: 1 }); A('crash', T.breakdown + .1); for (let k = 0; k < 5; k++) A('fall', T.breakdown + .3 + k * .15, { v: .4 }); A('cheer', T.breakdown + .8, { d: 2.6 });
  A('power', T.powerUp, { d: 1.8 }); A('boom', T.powered, { v: .6 }); A('sad', T.powered + .3, { v: .4 });
  A('power', T.beamDark, { d: 5 }); A('clang', T.beamDark + 1, { v: .5 }); A('clang', T.beamDark + 2.4, { v: .5 }); A('stamp', T.tooStrong);
  A('bubble', T.meltSnaky, { d: 3 }); A('whoosh', T.snakyWrap); A('strain', T.wrapped, { d: 2 });
  A('magic', T.loop); A('power', T.loop + .3, { d: 3.4 }); A('crack', T.shut - .6, { v: .5 }); A('boom', T.shut, { v: .8 }); A('stamp', T.shut); A('crickets', T.shut + 1.6, { d: 1.6, v: .4 });
  A('shimmer', T.unwrap); A('ding', T.unwrap + .9);
  A('cheer', T.cheer, { d: 5 }); A('firework', T.cheer + .3, { v: .5 }); A('firework', T.cheer + 1.4, { v: .4 }); A('stamp', T.cheer + .4);
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
