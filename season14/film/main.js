// The Mayor's Tournament — season 14 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS, MATCHES, BRACKET } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeCrown } from './figs3.js';
import { makeIron } from './figs5.js';
import { makeIsland, makeBlaster } from './figs7.js';
import { NETHER, makeRing } from './figs9.js';
import { makeGon, makeGoku, FGUARD, makeFireball } from './figs10.js';
import { makeOPM, makeShield, makeHulk, makeMinion, makeBigBeam, makeConfettiAt } from './figs11.js';
import { makeBot, makeDigiSky } from './figs12.js';
import { makeMayor, makeSash, makeTopHat, makeBatman, SOLDIER, MINER, MINERKING, NATURE, PRO, NOOB, addArmor, makeBox, makeBalcony, makeFlag, makeDirt, makeWeb, makeOrb } from './figs14m.js';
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

// ============ the arena island in the sky ============
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const dsky = makeDigiSky(320); dsky.position.copy(N(0, 0)); scene.add(dsky);
const isl = makeIsland(96, 76, '#4f8a3a', '#3a3e43', COL.yellow); isl.position.copy(N(0, -6)); scene.add(sh(isl));
const ring = makeRing(26); ring.position.copy(N(0, 0)); scene.add(ring);
const RT = ring.userData.top;
const balc = makeBalcony(); balc.root.position.copy(N(0, -26)); scene.add(balc.root);
const BX = 27;
const boxes = [makeBox('#1d6fd6'), makeBox('#e4231b')];
boxes[0].root.position.copy(N(-BX, 0)); boxes[1].root.position.copy(N(BX, 0));
boxes.forEach(b => scene.add(b.root));
const flags = [];
[[-40, -30, '#e4231b'], [-20, -36, '#f2cd37'], [20, -36, '#1d6fd6'], [40, -30, '#2fbf4a'], [-44, 20, '#1d6fd6'], [44, 20, '#e4231b'], [-44, -6, '#f2cd37'], [44, -6, '#2fbf4a']]
  .forEach(([x, z, c]) => { const f = makeFlag(c); f.position.copy(N(x, z)); f.rotation.y = x < 0 ? .3 : -.3; scene.add(f); flags.push(f); });
// stands for the crowd of other citizens: rows of coloured studs
for (const sx of [-1, 1]) for (let r = 0; r < 3; r++) { const b = brick(4, 30, ['#d8d2c4', '#bfb8a8', '#a8a290'][r], { h: BRICK * (r + 1) }); b.position.copy(N(sx * (38 + r * 4), 8)); scene.add(sh(b)); }
const lights = [[N(-10, 30, 40), '#ffe8d0', 520, 160], [N(20, 24, -10), '#ffd0a0', 300, 120], [N(0, 40, 10), '#ffffff', 300, 120], [N(0, 30, -30), '#ffd8a0', 220, 90]];
lights.forEach(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 60, 1.2); scene.add(fxLight);
const goldL = new THREE.PointLight('#ffd23a', 0, 50, 1.2); scene.add(goldL);

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ricky = add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }));
const rCrown = makeCrown(); rCrown.position.y = 2 + PLATE; ricky.head.add(rCrown);
const rHat = makeTopHat(); rHat.position.y = 2; ricky.head.add(rHat); rHat.visible = false;
const rSash = makeSash(); ricky.body.add(rSash); rSash.visible = false;
const steve = add(makeFig(CAST.steve)), soldier = add(makeFig(SOLDIER)), gon = add(makeGon()), goku = add(makeGoku()), opm = add(makeOPM()), spider = add(makeFig(CAST.spider));
const sShield = makeShield(); sShield.position.set(-.2, -.2, .6); steve.arms[0].hand.add(sShield);
const sBlaster = makeBlaster('#4f6b3a', '#2a2d31'); sBlaster.position.set(0, -.3, .2); sBlaster.rotation.set(PI / 2, 0, 0); soldier.arms[1].hand.add(sBlaster);
const mayor = add(makeMayor());
const orb = makeOrb(1.0); scene.add(orb);
const hulk = add(makeHulk()), iron = add(makeIron()), batman = add(makeBatman());
const minions = [0, 1].map(() => add(makeMinion()));
const bots = [0, 1, 2, 3].map(() => add(makeBot())); bots[0].root.userData.big = 1.35;
const miners = [makeFig(MINERKING), makeFig(MINER), makeFig(MINER), makeFig(MINER)].map(add);
const neth = [makeFig(NETHER), makeFig(FGUARD), makeFig(FGUARD), makeFig(FGUARD)].map(add);
const nature = [0, 1, 2, 3].map(() => add(makeFig(NATURE)));
const natArmor = nature.map(f => addArmor(f));
const pros = [0, 1, 2, 3].map(() => add(makeFig(PRO)));
const noobs = [0, 1, 2, 3].map(() => add(makeFig(NOOB)));
// teams: members in slot order (front row first)
const TEAMS = {
  ricky: [['steve', steve], ['ricky', ricky], ['soldier', soldier], ['gon', gon], ['goku', goku], ['opm', opm], ['spider', spider]],
  central: bots.map((f, k) => ['bot' + k, f]),
  imb: [['hulk', hulk], ['batman', batman], ['min0', minions[0]], ['min1', minions[1]]],
  miner: miners.map((f, k) => ['miner' + k, f]),
  nether: neth.map((f, k) => ['neth' + k, f]),
  nature: nature.map((f, k) => ['nat' + k, f]),
  pro: pros.map((f, k) => ['pro' + k, f]),
  noob: noobs.map((f, k) => ['noob' + k, f]),
};
const SLOTS = {
  ricky: [[-4.5, -4.2], [-4.5, 0], [-4.5, 4.2], [-8.8, -6.3], [-8.8, -2.1], [-8.8, 2.1], [-8.8, 6.3]],
  four: [[-4.5, 0], [-7.5, -4.6], [-7.5, 4.6], [-10, 0]],
  imb: [[-6.8, 0], [-3.6, -7], [-9, -8.6], [-9, 8.6]],
};
const slotsOf = team => SLOTS[team] || SLOTS.four;
const BY = {}; Object.entries(TEAMS).forEach(([tm, list]) => list.forEach(([n, f], k) => BY[n] = { f, team: tm, k }));
// effects
const fballs = [...Array(10)].map(() => { const f = makeFireball(.8); scene.add(f); return f; });
const webs = [makeWeb(), makeWeb()]; webs.forEach(w => scene.add(w));
const hBeam = makeBigBeam('#8ad8ff', 1.6); scene.add(hBeam);
const zap = makeBigBeam('#7ff0ff', .45); scene.add(zap);
const gBeam = makeBigBeam('#ffd23a', .8); scene.add(gBeam);
const dirts = [0, 1, 2, 3].map(() => { const d = makeDirt(); scene.add(d); return d; });
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene);

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const walk = (p, t, k, amp = .6, f = 12) => { const s = Math.sin(t * f + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
const arc = (A, B, u, h) => { const v = A.clone().lerp(B, u); v.y += Math.sin(u * PI) * h; return v; };
// a match a team is in at time t (with its side), or null
function matchOf(team, t) {
  for (const m of MATCHES) {
    const side = m.L === team ? -1 : m.R === team ? 1 : 0; if (!side) continue;
    const open = side < 0 ? m.open : m.openR;
    if (t >= open && t < m.home + 1.6) return { m, side, open };
  }
  return null;
}
const winnerOf = m => m.R === 'ricky' || m.L === 'ricky' ? 'ricky' : ({ 'imb|miner': 'imb', 'nether|nature': 'nether', 'pro|noob': 'pro', 'imb|pro': 'imb' })[m.L + '|' + m.R];
const RING = (x, z) => N(x, z, RT);
const boxTop = side => N(side * BX, 0, 6.2);
// special fly-off times
function outTime(name, m, k) {
  if (m.R === 'miner' && name === 'miner0') return T.king;
  if (m.L === 'ricky' && m.R === 'imb') return name === 'batman' ? T.batOff : name === 'hulk' ? 999 : m.out - 1.6 + k * .2;
  return m.out + k * .18;
}
// the base place of a team member: hopping out, standing in the ring, flying off, hopping home
function base(name, t) {
  const b = BY[name], mm = matchOf(b.team, t);
  if (!mm) return null;
  const { m, side, open } = mm, k = b.k, sl = slotsOf(b.team)[k], sx = sl[0] * -side, sz = sl[1] * (side < 0 ? 1 : -1);
  const S = RING(sx, sz), face = side < 0 ? PI / 2 : -PI / 2;
  const tOut = open + .4 + k * .2, tIn = tOut + 1.1;
  const lose = winnerOf(m) !== b.team && !(m.L === 'ricky' && m.R === 'imb' && b.team === 'ricky');
  const p = { x: S.x, y: S.y, z: S.z, ry: face, state: 'stand' };
  if (t < tOut) return null;
  if (t < tIn) { const v = arc(boxTop(side), S, ss(seg(t, tOut, tIn)), 7); Object.assign(p, { x: v.x, y: v.y, z: v.z, state: 'jump' }); p.legs = [.6, -.6]; p.armL = p.armR = [-2.6, .3]; return p; }
  if (lose) {
    const to = outTime(name, m, k);
    if (t >= to) {
      const u = seg(t, to, to + 1.5); if (u >= 1) return null;
      const away = N(side * 70, sz * 3 + (hash(k + 3) - .5) * 30, 30);
      const v = S.clone().lerp(away, u * u * .9 + u * .1); v.y += Math.sin(Math.min(u, .5) * PI) * 12;
      Object.assign(p, { x: v.x, y: v.y, z: v.z, state: 'fly' }); p.lean = -u * 8; p.roll = u * 5; p.armL = p.armR = [-2.8, .8]; p.legs = [.8, -.8];
      return p;
    }
  } else if (t >= m.home) {
    const st = m.home + k * .12, u = seg(t, st, st + 1.0); if (u >= 1) return null;
    if (u > 0) { const v = arc(S, boxTop(side), ss(u), 7); Object.assign(p, { x: v.x, y: v.y, z: v.z, state: 'jump' }); p.legs = [.6, -.6]; p.armL = p.armR = [-2.6, .3]; return p; }
  }
  return p;
}
// hitting moments per match: [time, attacker, target team slot k]
const HITS = [];
const addHit = (t, who, tgt, kind) => HITS.push({ t, who, tgt, kind });
// match 1
addHit(T.m1.block, 'bot0', 'steve', 'punchAt'); addHit(T.m1.block + .3, 'steve', 'bot0', 'block');
addHit(T.m1.kick, 'gon', 'bot1', 'kick'); addHit(T.m1.fire, 'goku', 'bot2', 'fire'); addHit(T.m1.punch, 'opm', 'bot0', 'punch'); addHit(T.m1.zip, 'spider', 'bot3', 'zip');
// semi 1
addHit(T.s1.punch, 'opm', 'neth0', 'punch'); addHit(T.s1.fire, 'goku', 'neth1', 'fire'); addHit(T.s1.zip, 'spider', 'neth2', 'zip'); addHit(T.s1.block - .3, 'neth0', 'steve', 'fireAt'); addHit(T.s1.block, 'steve', 'neth0', 'block');
// final: everyone at once
[[0, 'goku', 'min0', 'fire'], [.2, 'soldier', 'min1', 'shoot'], [.5, 'gon', 'min0', 'kick'], [.9, 'spider', 'batman', 'zip'], [1.2, 'goku', 'hulk', 'fire'], [1.4, 'ricky', 'hulk', 'zap'], [1.7, 'opm', 'hulk', 'punch'], [2.1, 'soldier', 'hulk', 'shoot'], [2.4, 'goku', 'hulk', 'fire']]
  .forEach(([d, w, g, k]) => addHit(T.all + d, w, g, k));
[[0, 'soldier', 'neth3', 'shoot'], [.3, 'gon', 'neth1', 'kick'], [.5, 'ricky', 'neth0', 'zap']].forEach(([d, w, g, k]) => addHit(T.s1.all + d, w, g, k));
const HITD = { punch: .9, kick: .7, fire: .8, zip: 1.0, block: .9, punchAt: .9, fireAt: .7, shoot: .6, zap: 1.4 };
const hitsBy = (n, t) => HITS.filter(h => h.who === n && inn(t, h.t - .5, h.t + HITD[h.kind]));
const hitsOn = (n, t) => HITS.filter(h => h.tgt === n && h.kind !== 'block' && inn(t, h.t + .35, h.t + .9));
// the pose of an ordinary team member
function memberPose(name, t) {
  const b = BY[name], p0 = base(name, t);
  if (!p0) return HIDE;
  const p = { ...p0 }, k = b.k, mm = matchOf(b.team, t), m = mm.m, side = mm.side;
  if (p.state !== 'stand') return p;
  // ready stance with a little bounce
  p.armL = [-.6, .25]; p.armR = [-.6, .25]; p.y += Math.abs(Math.sin(t * 5 + k)) * .15;
  if (name === 'steve') p.armL = [-1.3, .1];
  if (name === 'soldier') p.armR = [-1.4, .05];
  // attacks
  for (const h of hitsBy(name, t)) {
    const u = seg(t, h.t - .5, h.t), tg = BY[h.tgt] && base(h.tgt, h.t);
    if (h.kind === 'punch') { const d = ss(u) * (tg ? Math.abs(tg.x - p0.x) - 3 : 3); p.x += -side * d; walk(p, t, k, .9, 18); if (t >= h.t) { p.armR = [-1.6, .05]; p.armL = [-.6, .3]; p.lean = .25; p.x += -side * (1 - seg(t, h.t + .3, h.t + .9)) * 0; } }
    if (h.kind === 'kick') { p.x += -side * ss(u) * 2.4; if (t >= h.t - .15) { p.legs = [-1.5, .2]; p.lean = -.25; p.y += .6; } }
    if (h.kind === 'fire' || h.kind === 'fireAt' || h.kind === 'shoot') { p.armR = [-1.6, .05]; if (h.kind === 'fire') p.armL = [-1.5, -.05]; p.lean = -.06; }
    if (h.kind === 'zip') { p.armR = [-1.9, .05]; p.armL = [-.4, .3]; }
    if (h.kind === 'block') { p.armL = [-1.5, .05]; p.lean = .15; p.legs = [.35, -.35]; }
    if (h.kind === 'punchAt') { p.x += -side * ss(u) * 2.5; p.armR = [-1.6, .05]; p.lean = .2; }
    if (h.kind === 'zap') { p.armL = p.armR = [-1.6, .1]; p.lean = -.05; }
  }
  // getting hit
  for (const h of hitsOn(name, t)) { const u = seg(t, h.t + .35, h.t + .9); p.lean = -.35 * Math.sin(u * PI); p.x += side * Math.sin(u * PI) * 1.2; p.armL = p.armR = [-2.4, .6]; }
  if (h0(name, t)) { const u = seg(t, h0(name, t).t, h0(name, t).t + .8); p.x += side * Math.sin(u * PI) * 2.0; }
  // cheering after a win
  const won = winnerOf(m) === b.team && t >= m.out + .8 && t < m.home;
  if (won || (b.team === 'ricky' && t >= T.won && !(name === 'ricky' && t >= T.rise))) { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * .7; }
  // zip pull: the web yanks its target towards the attacker
  return p;
}
const h0 = (n, t) => HITS.find(h => h.tgt === n && h.kind === 'zip' && inn(t, h.t, h.t + .8));
addHit(T.block, 'steve', 'hulk', 'block');
const MAYOR_AT = N(-3.5, -24.6, 12.4), RICKY_UP = N(3.5, -24.6, 12.4);
function rickyPose(t) {
  if (t < T.rise) return memberPose('ricky', t);
  const S = base('ricky', T.rise) || { x: RING(-4.5, 0).x, y: RING(0, 0).y, z: RING(0, 0).z };
  const A = V(S.x, S.y, S.z), u = ss(seg(t, T.rise, T.risen)), v = A.clone().lerp(RICKY_UP, u); v.y += Math.sin(u * PI) * 4;
  const p = { x: v.x, y: v.y, z: v.z, ry: lerp(PI / 2, 0, u) };
  if (t < T.risen) { p.armL = p.armR = [-2.8, .5]; p.legs = [.3, -.3]; return p; }
  p.armL = [-.2, .1]; p.armR = [-.2, .1];
  if (t >= T.hat) { p.armR = [-2.7 + Math.sin(t * 8) * .25, .2]; p.y += hop(t, T.hat, .5, 1); }
  if (t >= T.twoOwners) p.look = -.3;
  return p;
}
function mayorPose(t) {
  const p = { x: MAYOR_AT.x, y: MAYOR_AT.y, z: MAYOR_AT.z, ry: 0, armL: [-.2, .1], armR: [-.3, .15] };
  if (inn(t, T.mayorIn, T.mayorIn + 2.2)) { p.armR = [-2.7 + Math.sin(t * 9) * .3, .3]; p.y += hop(t, T.mayorIn, .5, .6); }
  if (inn(t, T.mayorIn + 2.2, T.beam)) p.armR = [-2.9, .1];        // holding up the power orb
  if (inn(t, 19.4, 22.6)) { p.armL = [-2.0, .5]; }
  if (inn(t, 23.2, 26)) { p.armL = p.armR = [-2.4, .6]; }
  if (inn(t, T.beam, T.beamEnd)) { p.armR = [-2.2, -.3]; p.ry = .3; }
  if (t >= T.risen) { p.ry = .5; p.armL = [-1.2, .3]; }
  if (t >= T.hat + .4) { p.armL = [-2.6 + Math.sin(t * 7) * .2, .3]; }
  if (Math.floor(t * 2) % 7 === 0) p.nod = .1;
  return p;
}
function hulkPose(t) {
  const b = base('hulk', t); if (!b || t >= T.beam) return HIDE;
  const p = { x: b.x, y: b.y, z: b.z, ry: b.ry, armL: -.2, armR: -.2 };
  if (b.state === 'jump') { p.armL = p.armR = -.8; return p; }
  if (inn(t, T.whoop, T.hbeam)) { const w = Math.floor((t - T.whoop) * 3) % 2; p.armL = w ? -2.7 : -.6; p.armR = w ? -.6 : -2.7; p.bob = hop(t, T.whoop + w * .3, .3, .6); }
  if (inn(t, T.hbeam, T.hbeamEnd)) { p.armR = -1.57; p.lean = -.06; }
  if (inn(t, T.smash2 - .8, T.smash2 + .6)) { p.armR = t < T.smash2 ? -2.8 * ss(seg(t, T.smash2 - .8, T.smash2 - .2)) : -.9; p.lean = t < T.smash2 ? -.1 : .3; }
  if (inn(t, T.swing - .8, T.swingEnd + .3)) {
    const u = t < T.swing ? -ss(seg(t, T.swing - .8, T.swing)) : t < T.block ? lerp(-1, 1, ss(seg(t, T.swing, T.block))) : 1 - ss(seg(t, T.block + .3, T.swingEnd + .3));
    p.armR = u < 0 ? -.2 + u * 1.2 : -.2 - u * 1.25; p.lean = u > 0 ? .5 * u : -.12 * -u;
  }
  for (const h of HITS.filter(h => h.tgt === 'hulk' && h.kind !== 'block' && inn(t, h.t + .35, h.t + .8))) { p.lean = -.12; p.roll = Math.sin(t * 35) * .04; }
  p.breakU = ss(seg(t, T.breakup, T.breakup + 1.3)) * .55;
  p.eyeOn = t < T.breakup;
  return p;
}
function ironPose(t) {
  if (t < T.ironOut) return HIDE;
  const S = RING(6.8, 0), u = seg(t, T.ironOut, T.ironOut + .5);
  return { x: S.x, y: S.y + Math.sin(Math.min(u, 1) * PI) * 2.4, z: S.z, ry: -PI / 2 + .5, sit: u >= 1 ? 1 : 0, armL: [-.4, .6], armR: [-.4, .6], look: Math.sin(t * 6) * .5, tilt: Math.sin(t * 5) * .2 };
}
// the heat match, the dirt match
function extra(name, p, t) {
  const b = BY[name];
  if (b.team === 'nether' && inn(t, T.heat, T.burn + 1.4) && p.state === 'stand') { p.armL = p.armR = [-2.6 + Math.sin(t * 10 + b.k) * .2, .5]; }
  if (b.team === 'nature' && inn(t, T.heat, T.burn + 1.4) && p.state === 'stand') { p.x += (hash(Math.floor(t * 20) + b.k) - .5) * .3; p.armL = [-1.2, .5]; p.armR = [-1.2, .5]; p.lean = -.1; }
  if (b.team === 'noob' && p.state === 'stand') { T.dirt.forEach((d, i) => { if (i % 4 === b.k && inn(t, d - .4, d + .2)) { p.armR = [t < d ? -2.8 : -1.2, .1]; p.lean = t < d ? -.1 : .15; } }); if (t < T.dirt[0] - .4) p.look = Math.sin(t * 2 + b.k) * .5; }
  if (b.team === 'pro' && inn(t, T.push - .5, T.push + .6) && p.state === 'stand') { const u = ss(seg(t, T.push - .5, T.push)); p.x += u * -2.5 * Math.sign(p.x - SP.x || 1) * -1 * -1; p.armL = p.armR = [-1.6, .1]; p.lean = .25; }
  if (b.team === 'pro' && inn(t, T.dirt[0], T.push - .5) && p.state === 'stand') { p.armL = [-.4, .9]; p.armR = [-.4, .9]; p.tilt = .2; }
  if (b.team === 'imb' && name === 'batman' && p.state === 'stand' && t > T.swing - 1 && t < T.batOff) { p.armL = [-1.0, .9]; p.armR = [-1.0, .9]; }
  return p;
}

// ============ state ============
const lidOpen = (side, t) => {
  let o = 0;
  for (const m of MATCHES) { const team = side < 0 ? m.L : m.R, open = side < 0 ? m.open : m.openR, n = TEAMS[team].length;
    o = Math.max(o, ss(seg(t, open - .3, open + .1)) * (1 - ss(seg(t, open + .6 + n * .2, open + 1.2 + n * .2))));
    if (m.home < 900) o = Math.max(o, ss(seg(t, m.home - .3, m.home)) * (1 - ss(seg(t, m.home + 1.1 + n * .12, m.home + 1.6 + n * .12)))); }
  return o;
};
const handW = (f, i = 1) => f.arms[i].hand.getWorldPosition(V());
const chestW = f => f.body.getWorldPosition(V()).add(V(0, 4.0 * (f.spec?.scale || 1), 0));
let curT = 0;
function state(t0) {
  const t = q(t0), st = shotAt(t0); curT = t;
  setDusk(set, scene, .25);
  // boxes drop from the sky
  boxes.forEach((b, i) => { const s = i ? 1 : -1, td = T.boxes[i], u = seg(t, td - 1.1, td); b.root.visible = t >= td - 1.1; const v = N(s * BX, 0); b.root.position.set(v.x, v.y + (1 - u * u) * 60, v.z); b.hinge.rotation.x = -2.1 * lidOpen(s, t); });
  flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * 3 + i) * .25);
  // everyone
  Object.keys(BY).forEach((n, i) => {
    const b = BY[n]; if (n === 'hulk' || n === 'ricky') return;
    let p = memberPose(n, t); if (p.vis !== false) p = extra(n, p, t);
    b.f.pose({ ...p, blink: blink(t, i), scale: b.f.root.userData.big ?? 1 });
  });
  ricky.pose({ ...rickyPose(t), blink: blink(t, 2) });
  rCrown.visible = t < T.hat; rHat.visible = rSash.visible = t >= T.hat;
  hulk.pose(hulkPose(t)); iron.pose({ ...ironPose(t), blink: false });
  mayor.pose({ ...mayorPose(t), blink: blink(t, 7) });
  // armor glows hot, then falls off
  natArmor.forEach((a, i) => {
    a.mat.emissiveIntensity = 2.2 * ss(seg(t, T.heat + .4, T.burn)) * (t < T.burn + 1.6 ? 1 : 0);
    const fall = Math.max(0, t - T.burn - i * .1);
    a.parts.forEach(({ m, p }, j) => { m.position.copy(p); if (fall > 0) { m.position.y -= Math.min(fall * fall * 30, 7); m.position.x += fall * (j % 2 ? 1 : -1) * 1.5; m.rotation.z = fall * 3 * (j % 2 ? 1 : -1); } else m.rotation.z = 0; });
  });
  [mayor, ricky, steve, soldier, gon, goku, opm, spider, hulk, batman, ...bots, ...neth, ...pros, ...noobs, ...minions, ...miners].forEach(f => f.root.updateMatrixWorld(true));
  // the mayor's power orb
  const mh = handW(mayor, 1).add(V(0, 1.6, 0));
  if (t < T.beam) { orb.position.copy(mh); orb.visible = t >= T.mayorIn + 1.8; orb.scale.setScalar(1 + .08 * Math.sin(t0 * 6)); }
  else { const u = ss(seg(t, T.beam + .6, T.beamEnd)); orb.position.copy(mh.clone().lerp(chestW(ricky), u)); orb.scale.setScalar(1 - u * .7); orb.visible = t < T.beamEnd; }
  const gOn = ss(seg(t0, T.beam, T.beam + .3)) * (1 - ss(seg(t0, T.beamEnd - .3, T.beamEnd)));
  gBeam.update(mh, chestW(ricky), gOn, t0);
  goldL.intensity = 300 * gOn + (t > T.hat ? 120 * (1 - seg(t, T.hat, T.hat + 3)) : 0) + (orb.visible ? 60 : 0); goldL.position.copy(orb.visible ? orb.position : chestW(ricky));
  // fireballs and blaster bolts
  let fi = 0;
  for (const h of HITS) {
    if (!['fire', 'fireAt', 'shoot'].includes(h.kind)) continue;
    const u = seg(t0, h.t, h.t + .45); if (u <= 0 || u >= 1) continue;
    const f = fballs[fi++]; if (!f) break;
    const A = BY[h.who] ? handW(BY[h.who].f) : V(), tf = BY[h.tgt].f, B = h.tgt === 'hulk' ? hulk.root.position.clone().add(V(0, 10, 0)) : chestW(tf);
    f.visible = true; f.position.copy(arc(A, B, u, 1.2)); f.scale.setScalar(h.kind === 'shoot' ? .45 : 1.1 + .15 * Math.sin(t0 * 30)); f.rotation.set(t0 * 5, t0 * 4, 0);
  }
  // the heat match: a hot glow and fire rising around the Nature server
  for (; fi < fballs.length; fi++) fballs[fi].visible = false;
  // webs
  let wi = 0;
  for (const h of HITS) { if (h.kind !== 'zip' || !inn(t0, h.t, h.t + .9)) continue; const w = webs[wi++]; if (!w) break; const B = h.tgt === 'hulk' ? hulk.root.position.clone().add(V(0, 10, 0)) : chestW(BY[h.tgt].f); w.update(handW(spider), B, true); }
  for (; wi < webs.length; wi++) webs[wi].update(V(), V(), false);
  // Ricky's power zap
  const zh = HITS.find(h => h.kind === 'zap' && inn(t0, h.t, h.t + 1.2));
  if (zh) { const B = zh.tgt === 'hulk' ? hulk.root.position.clone().add(V(0, 10, 0)) : chestW(BY[zh.tgt].f); zap.update(handW(ricky), B, ss(seg(t0, zh.t, zh.t + .2)) * (1 - ss(seg(t0, zh.t + 1, zh.t + 1.2))), t0); } else zap.update(V(), V(1, 0, 0), 0);
  // the Hulkbuster's beam at the miners
  const hOn = ss(seg(t0, T.hbeam, T.hbeam + .2)) * (1 - ss(seg(t0, T.hbeamEnd - .2, T.hbeamEnd)));
  if (hOn > 0) { const a = hulk.arms[1].localToWorld(V(0, -8.6, 0)); hBeam.update(a, RING(7, 0).add(V(0, 3, 0)), hOn, t0); } else hBeam.update(V(), V(1, 0, 0), 0);
  // dirt blocks bounce off the pros
  dirts.forEach((d, i) => {
    const t1 = T.dirt[i], u = seg(t0, t1, t1 + .5); d.visible = u > 0 && t0 < t1 + 1.3; if (!d.visible) return;
    const A = handW(noobs[i % 4]), B = chestW(pros[i % 4]);
    if (u < 1) d.position.copy(arc(A, B, u, 2.5)); else { const v = seg(t0, t1 + .5, t1 + 1.3); d.position.copy(B).add(V(1.5 * v, 2 * Math.sin(v * PI) - v * 4, 0)); }
    d.rotation.set(t0 * 6, t0 * 4, 0);
  });
  // a warm light for fire and heat
  const heatOn = inn(t0, T.heat, T.burn + 1.4) ? 1 : 0;
  fxLight.intensity = heatOn * (280 + 60 * Math.sin(t0 * 20)) + (zh ? 200 : 0) + hOn * 220;
  fxLight.position.copy(heatOn ? RING(6, 0).add(V(0, 5, 4)) : RING(0, 0).add(V(0, 8, 6)));
  fxLight.color.set(heatOn ? '#ff6a1a' : zh || hOn ? '#8ad8ff' : '#ff7a1a');
  confetti.update(t0, T.won, inn(t0, T.won, T.end + 1), N(0, 0, 4));
  puffs.update(t);
  return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  T.boxes.forEach((b, i) => pf(b, N((i ? 1 : -1) * BX, 0, 1), 22, '#e8e8e8', 2.4));
  for (const m of MATCHES) { pf(m.open, N(-BX, 0, 7), 12, '#f2cd37', 1.2); pf(m.openR, N(BX, 0, 7), 12, '#f2cd37', 1.2); }
  for (const h of HITS) { if (h.kind === 'block') continue; const k = BY[h.tgt].k, side = h.tgt === 'hulk' ? 1 : null; const tm = BY[h.tgt].team; const sl = slotsOf(tm)[k];
    const isR = MATCHES.some(m => m.R === tm && inn(h.t, m.openR, m.home + 1)); const sx = sl[0] * (isR ? -1 : 1), sz = sl[1] * (isR ? -1 : 1);
    pf(h.t + .4, RING(sx, sz).add(V(0, h.tgt === 'hulk' ? 9 : 3.5, 0)), 10, h.kind === 'fire' || h.kind === 'fireAt' ? '#ffae2a' : h.kind === 'zap' ? '#7ff0ff' : '#f4f4f1', 1.1); }
  for (let k = 0; k < 10; k++) pf(T.heat + .3 + k * .4, RING(6 + (hash(k) - .5) * 6, (hash(k + 2) - .5) * 10).add(V(0, 1, 0)), 6, '#ff7a1a', 1);
  pf(T.hbeamEnd - .6, RING(7, 0).add(V(0, 3, 0)), 20, '#bfe8ff', 2);
  pf(T.smash2, RING(5, 0).add(V(0, 1, 0)), 20, '#e8e8e8', 2);
  pf(T.block, RING(-4.5, -4.2).add(V(0, 4, 0)), 14, '#bfe8ff', 1.3);
  pf(T.breakup, RING(6.8, 0).add(V(0, 8, 0)), 30, '#e8e8e8', 2.6);
  pf(T.ironOut, RING(6.8, 0).add(V(0, 2, 0)), 14, '#ffd23a', 1.2);
  pf(T.hat, RICKY_UP.clone().add(V(0, 7, 0)), 16, '#ffd23a', 1.2);
}

// ============ camera ============
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 46, focus = null, aper = 60, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const sk = (list, d = .35, a = .25) => list.some(h => inn(t, h, h + d)) ? a : 0;
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 8.2)); pos = Nc(0, 64, 124).lerp(Nc(0, 30, 74), w); look = Nc(0, 4, -10); fov = 44; focus = Nc(0, 4, 0); aper = 15; span = 80; break; }
    case 'arena': pos = L(Nc(-34, 20, 52), Nc(-26, 18, 48)); look = Nc(0, 6, -10); focus = Nc(0, 6, -10); aper = 20; span = 70; break;
    case 'mayor': pos = L(Nc(6, 16, -8), Nc(5, 15.8, -9.5)); look = Nc(-3.5, 17.5, -24.6); focus = Nc(-3.5, 17, -24.6); aper = 70; span = 35; break;
    case 'mayorUp': pos = L(Nc(4, 3.5, 2), Nc(3, 3.5, 1)); look = Nc(-3.5, 16, -24.6); focus = Nc(-3.5, 16, -24.6); aper = 30; span = 45; break;
    case 'boxes': pos = L(Nc(0, 24, 66), Nc(0, 22, 62)); look = Nc(0, 6, 0); fov = 48; focus = Nc(0, 4, 0); aper = 15; span = 70; shake = sk(T.boxes, .4, .4); break;
    case 'rickyTeam': pos = L(Nc(-2, 9, 26), Nc(-3, 9, 24)); look = Nc(-6, 4.5, 0); focus = Nc(-5, 4.5, 0); aper = 40; span = 45; break;
    case 'friends': pos = L(Nc(3, 14, 19), Nc(2, 14, 18)); look = Nc(-8, 4, 0); focus = Nc(-8.5, 4, 0); aper = 40; span = 45; break;
    case 'm1wide': case 'm2wide': case 'm3wide': case 'm4wide': case 's1wide': pos = L(Nc(0, 18, 50), Nc(0, 16, 45)); look = Nc(0, 5, 0); focus = Nc(0, 4, 0); aper = 20; span = 60; break;
    case 'central': pos = L(Nc(-1, 7.5, 15), Nc(-1.5, 7.5, 14)); look = Nc(5.5, 5.5, 0); focus = Nc(4.5, 5, 0); aper = 60; span = 40; break;
    case 'm1a': pos = L(Nc(-2, 7, 24), Nc(-3, 7, 23)); look = Nc(-1, 4, -2); focus = Nc(-1, 4, -2); aper = 30; span = 40; break;
    case 'm1b': pos = L(Nc(-16, 8, 15), Nc(-15, 8, 16)); look = Nc(4, 4, 0); focus = Nc(2, 4, 0); aper = 30; span = 45; break;
    case 'm1c': pos = L(Nc(15, 8, 17), Nc(14, 8, 18)); look = Nc(-1, 5, 0); focus = Nc(2, 4, 0); aper = 25; span = 50; break;
    case 'ringHigh': pos = L(Nc(-6, 34, 42), Nc(6, 34, 42)); look = Nc(0, 2, 0); focus = Nc(0, 2, 0); aper = 15; span = 60; break;
    case 'hbeam': pos = L(Nc(-4, 10, 32), Nc(-3, 10, 31)); look = Nc(1, 7, 0); focus = Nc(0, 7, 0); aper = 25; span = 55; shake = inn(t, T.hbeam, T.hbeamEnd) ? .12 : 0; break;
    case 'king': { const k = miners[0].root.visible ? miners[0].root.position.clone() : N(40, 0, 20); pos = Nc(14, 9, 22); look = Nc(6, 5, 0).lerp(k, clamp(seg(t, T.king, T.king + 1.2), 0, .7)); focus = look; aper = 20; span = 60; break; }
    case 'heat': pos = L(Nc(-2, 8, 22), Nc(-1, 8, 21)); look = Nc(5, 4.5, 0); focus = Nc(6, 4, 0); aper = 40; span = 45; shake = .04; break;
    case 'burn': pos = L(Nc(17, 8, 19), Nc(16, 8, 18)); look = Nc(6, 4, 0); focus = Nc(6, 4, 0); aper = 60; span = 40; break;
    case 'dirt': pos = L(Nc(2, 7, 22), Nc(1, 7, 21)); look = Nc(1, 4, 0); focus = Nc(1, 4, 0); aper = 30; span = 45; break;
    case 'push': pos = L(Nc(-14, 9, 20), Nc(-13, 9, 21)); look = Nc(5, 4, 0); focus = Nc(4, 4, 0); aper = 25; span = 55; break;
    case 's1a': pos = L(Nc(-12, 8, 18), Nc(-11, 8, 19)); look = Nc(4, 4, 0); focus = Nc(3, 4, 0); aper = 30; span = 50; break;
    case 's1b': pos = L(Nc(12, 9, 20), Nc(11, 9, 21)); look = Nc(-3, 4, 0); focus = Nc(-2, 4, 0); aper = 25; span = 50; break;
    case 's2': pos = L(Nc(-20, 14, 40), Nc(-14, 13, 42)); look = Nc(0, 6, 0); focus = Nc(0, 5, 0); aper = 20; span = 60; shake = sk([T.smash2], .5, .4); break;
    case 'finalWide': pos = L(Nc(0, 20, 54), Nc(0, 18, 49)); look = Nc(0, 7, 0); focus = Nc(0, 6, 0); aper = 20; span = 60; break;
    case 'smash': pos = L(Nc(-2, 8, 26), Nc(-3, 8, 25)); look = Nc(1, 7, -1); focus = Nc(-1, 6, -2); aper = 30; span = 50; shake = sk([T.block], .4, .4); break;
    case 'allF': pos = L(Nc(-17, 10, 22), Nc(-16, 10, 23)); look = Nc(3, 6, 0); focus = Nc(0, 5, 0); aper = 25; span = 55; shake = .08; break;
    case 'breakup': pos = L(Nc(16, 8, 20), Nc(15, 8, 21)); look = Nc(6, 6, 0); focus = Nc(6.8, 5, 0); aper = 30; span = 50; shake = sk([T.breakup], .6, .4); break;
    case 'cheer': pos = L(Nc(-3, 9, 23), Nc(-4, 9, 22)); look = Nc(-6, 5, 0); focus = Nc(-6, 4.5, 0); aper = 40; span = 45; break;
    case 'prize': pos = L(Nc(16, 22, 22), Nc(15, 23, 21)); look = Nc(-1, 11, -15); fov = 50; focus = Nc(0, 10, -13); aper = 15; span = 50; break;
    case 'newMayor': pos = L(Nc(4, 17, -10), Nc(3.5, 17, -11)); look = Nc(0, 16.5, -24.6); focus = Nc(1, 16.5, -24.6); aper = 70; span = 35; break;
    case 'owners': pos = L(Nc(9, 10, 19), Nc(8.5, 10, 18)); look = Nc(-4.5, 5, 0); focus = Nc(-4.5, 5, 0); aper = 40; span = 45; break;
    case 'finalWideEnd': case 'endcard': pos = L(Nc(0, 30, 64), Nc(0, 34, 70)); look = Nc(0, 7, -10); fov = 44; focus = Nc(0, 6, -6); aper = 15; span = 70; break;
    default: pos = Nc(0, 18, 50); look = Nc(0, 5, 0); focus = Nc(0, 4, 0); aper = 20; span = 60;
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
// the tournament bracket
const BR_NAMES = ['RICKY', 'CENTRAL', 'NEW NETHER', 'NATURE', 'IRON MAN & BATMAN', 'MINER', 'BLOCKY PROS', 'NOOB'];
const BR_TEAM = ['ricky', 'central', 'nether', 'nature', 'imb', 'miner', 'pro', 'noob'];
const BR_COL = { ricky: '#1d6fd6', central: '#3ac4e8', nether: '#a3261a', nature: '#3a8a3a', imb: '#b3121b', miner: '#8a5a33', pro: '#1b1b22', noob: '#d9a31a' };
const RESULTS = [[1, 0, 'ricky'], [1, 2, 'imb'], [1, 1, 'nether'], [1, 3, 'pro'], [2, 0, 'ricky'], [2, 1, 'imb'], [3, 0, 'ricky']];
function bracket(t) {
  const b = BRACKET.find(b => inn(t, b[0], b[1])); if (!b) return;
  const [t0, t1, known] = b, a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .3, t1));
  const cell = (c, s) => { const n = [8, 4, 2, 1][c], gap = 760 / n; return [-560 + c * 380, -380 + gap * (s + .5)]; };
  const at = (c, s) => c === 0 ? BR_TEAM[s] : (RESULTS.slice(0, known).find(r => r[0] === c && r[1] === s) || [])[2];
  g.save(); g.globalAlpha = a; g.translate(W / 2, H / 2 - 30 + (known === 7 ? 90 : 0)); if (known === 7) g.scale(.74, .74);
  g.fillStyle = 'rgba(14,16,24,.8)'; g.beginPath(); g.roundRect(-780, -440, 1560, 860, 40); g.fill();
  g.fillStyle = '#f2cd37'; g.font = '700 44px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText("THE MAYOR'S TOURNAMENT", 0, -400);
  for (let c = 0; c < 4; c++) for (let s = 0; s < [8, 4, 2, 1][c]; s++) {
    const [x, y] = cell(c, s), tm = at(c, s);
    if (c < 3) { const [nx, ny] = cell(c + 1, s >> 1), win = at(c + 1, s >> 1); g.strokeStyle = win && win === tm ? '#f2cd37' : 'rgba(255,255,255,.25)'; g.lineWidth = win && win === tm ? 8 : 4;
      g.beginPath(); g.moveTo(x + 150, y); g.lineTo(x + 190, y); g.lineTo(x + 190, ny); g.lineTo(nx - 150, ny); g.stroke(); }
    const lost = c < 3 && at(c + 1, s >> 1) && at(c + 1, s >> 1) !== tm;
    const isNew = c > 0 && RESULTS[known - 1] && RESULTS[known - 1][0] === c && RESULTS[known - 1][1] === s;
    const pop = isNew ? 1 + .35 * Math.sin(clamp(seg(t, t0 + .4, t0 + .9), 0, 1) * PI) : 1, show = !isNew || t > t0 + .4;
    g.save(); g.translate(x, y); g.scale(pop, pop); g.globalAlpha = a * (lost ? .35 : 1);
    g.fillStyle = tm && show ? BR_COL[tm] : 'rgba(255,255,255,.08)'; g.beginPath(); g.roundRect(-150, -32, 300, 64, 18); g.fill();
    if (c === 3 && tm && show) { g.lineWidth = 6; g.strokeStyle = '#f2cd37'; g.stroke(); }
    if (tm && show) { const nm = BR_NAMES[BR_TEAM.indexOf(tm)]; g.fillStyle = '#fff'; g.font = `700 ${nm.length > 12 ? 23 : 30}px Fredoka`; g.fillText(nm, 0, 2); }
    else { g.fillStyle = 'rgba(255,255,255,.35)'; g.font = '700 30px Fredoka'; g.fillText('?', 0, 2); }
    g.restore();
  }
  g.restore();
}
// three owners against one
function ownersCard(t) {
  const t0 = T.owners3, t1 = t0 + 2.6; if (!inn(t, t0, t1)) return;
  const a = seg(t, t0, t0 + .25) * (1 - seg(t, t1 - .3, t1));
  g.save(); g.globalAlpha = a; g.translate(W / 2, 250);
  const tile = (x, col, n, label) => { g.fillStyle = col; g.beginPath(); g.roundRect(x - 270, -120, 540, 240, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = '#fff'; g.stroke();
    for (let i = 0; i < n; i++) star(x + (i - (n - 1) / 2) * 110, -36, 42, '#f2cd37');
    g.fillStyle = '#fff'; g.font = '700 50px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, x, 66); };
  tile(-320, '#1d6fd6', 3, '3 OWNERS'); tile(320, '#3a8fb0', 1, '1 OWNER');
  g.fillStyle = '#f2cd37'; g.font = '700 70px Fredoka'; g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = '#1b1b22'; g.strokeText('VS', 0, 4); g.fillText('VS', 0, 4);
  g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 14', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const SERVER = { ricky: ['Ricky server', '#1d6fd6'], central: ['Central server', '#3a8fb0'], imb: ['Iron Man & Batman server', '#b3121b'], miner: ['Miner server', '#8a5a33'], nether: ['New Nether server', '#a3261a'], nature: ['Nature server', '#3a8a3a'], pro: ['Blocky Pros', '#26292c'], noob: ['Noob server', '#d9a31a'] };
const PEOPLE = [['steve', 'Steve', '#1d8ac9', T.owners[0]], ['soldier', 'Soldier', '#4f6b3a', T.owners[1]], ['ricky', 'Ricky', '#e4a31b', T.owners[2]], ['gon', 'Gon', '#2f9e44', T.friends[0]], ['goku', 'Goku', '#ff7a1a', T.friends[1]], ['opm', 'One Punch Man', '#c9a21a', T.friends[2]], ['spider', 'Spider-Man', '#c91a09', T.friends[3]]];
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  T.boxes.forEach(b => flash(b, .3, '255,255,255', .4)); flash(T.hbeam, .4, '180,230,255', .5); flash(T.breakup, .5); flash(T.beam, .5, '255,220,120', .6); flash(T.hat, .5, '255,220,120', .5);
  // server names over the boxes as they open
  for (const m of MATCHES) [[m.L, m.open, -1], [m.R, m.openR, 1]].forEach(([tm, o, s]) => nameTag(t, o, o + 3.0, SERVER[tm][0], N(s * BX, 0, 13), SERVER[tm][1]));
  PEOPLE.forEach(([n, label, col, t0]) => { const f = BY[n].f; nameTag(t, t0, t0 + (n === 'steve' || n === 'soldier' || n === 'ricky' ? 3.4 - (t0 - T.owners[0]) * .5 : 4.2 - (t0 - T.friends[0])), label, f.root.position.clone().add(V(0, n === 'ricky' ? 10.2 : 9.2, 0)), col); });
  nameTag(t, T.mayorIn + .2, T.mayorIn + 5.6, 'The Mayor', MAYOR_AT.clone().add(V(0, 12.5, 0)), '#6b3fa0');
  nameTag(t, T.king - 1.6, T.king + .2, 'Miner King', BY.miner0.f.root.position.clone().add(V(0, 10, 0)), '#8a5a33');
  nameTag(t, T.twoOwners, T.end, 'Owner', steve.root.position.clone().add(V(0, 9.4, 0)), '#1d8ac9');
  nameTag(t, T.twoOwners + .4, T.end, 'Owner', soldier.root.position.clone().add(V(0, 9.4, 0)), '#4f6b3a');
  nameTag(t, T.ironOut + .4, T.won, 'Iron Man', iron.root.position.clone().add(V(0, 7, 0)), '#b3121b');
  ownersCard(t); bracket(t);
  if (t < T.end) { const v = VO.find(v => t >= v.t - .05 && t < v.t + voDur(v) + .45); if (v) pill(v.text, H - 70); }
  if (t >= T.title[0] && t < T.title[1]) {
    const u = seg(q(t), T.title[0], T.title[0] + .25), s = u < 1 ? .6 + .5 * Math.sin(u * PI * .75) : 1, a = 1 - seg(t, T.title[1] - .3, T.title[1]);
    g.save(); g.globalAlpha = a; g.translate(W / 2, 240); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(18,20,26,.55)'; g.beginPath(); g.roundRect(-760, -175, 1520, 330, 40); g.fill();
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
    brickIcon(26, 26, .8, '#ffae2a');
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f2cd37'; g.font = '700 30px Fredoka'; g.fillText(ch[1], 90, 40);
    g.fillStyle = '#fff'; g.font = '600 44px Fredoka'; g.fillText(ch[2], 90, 88); g.restore();
  }
  T.boxes.forEach((b, k) => burst(t, b, 700 + k * 520, 300, 'THUD!', '#ffd23a', .8));
  const WORD = { block: 'BLOCK!', kick: 'KICK!', fire: 'FIRE!', punch: 'PUNCH!', zip: 'ZIP!', shoot: 'PEW!', zap: 'ZAP!' };
  const COLR = { block: '#7ff0ff', kick: '#7dff7a', fire: '#ffae2a', punch: '#ffd23a', zip: '#ff9a9a', shoot: '#c9f0a0', zap: '#7ff0ff' };
  HITS.forEach((h, i) => { if (!WORD[h.kind] || (h.t > T.all - .1 && h.t < T.all + 3 && i % 2)) return; burst(t, h.t + .35, 520 + (i % 3) * 440, 280 + (i % 2) * 70, WORD[h.kind], COLR[h.kind], .8); });
  burst(t, T.whoop, 1300, 300, 'WHOOP!', '#ffd23a', .6); burst(t, T.whoop + .66, 1400, 340, 'WHOOP!', '#ffd23a', .6);
  burst(t, T.heat + .8, 1350, 300, 'HOT!', '#ff8a4a', 1.2);
  stamp(t, T.burn, T.burn + 2.0, 'TOO HOT!', '#e4731b', 760, 300);
  T.dirt.forEach((d, k) => burst(t, d + .45, 900 + (k % 2) * 300, 300 + (k % 2) * 60, k === 3 ? 'OOPS!' : 'PLOP!', '#c9a07a', .6));
  burst(t, T.push, 1300, 320, 'PUSH!', '#ffd23a', .8);
  burst(t, T.smash2, 1300, 320, 'BOOM!', '#ffae2a', .9);
  burst(t, T.swing + .8, 1300, 300, 'SMASH!', '#ff8a8a', .8); burst(t, T.block, 650, 330, 'BLOCKED!', '#7ff0ff', 1.0);
  burst(t, T.breakup, 1350, 300, 'CRASH!', '#ffd23a', 1.2);
  stamp(t, MATCHES[0].out + .8, MATCHES[0].out + 2.4, 'RICKY SERVER MOVES ON!', '#1d6fd6', 1380, 300);
  stamp(t, T.s1.all + 2.4, T.s1.all + 4.2, 'TO THE FINAL!', '#1d6fd6', 1000, 300);
  stamp(t, T.won, T.won + 2.0, 'RICKY SERVER WINS!', '#2fbf4a', 1240, 140);
  stamp(t, T.hat, T.hat + 3.0, 'MAYOR RICKY!', '#d9a31a', 1000, 300);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 15!', 0, H / 2 + 166);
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
  A('magic', T.mayorIn); A('cheer', T.mayorIn + .2, { d: 1.6, v: .4 }); A('shimmer', T.mayorIn + 1.8);
  T.boxes.forEach(b => { A('whoosh', b - 1.0, { v: .5 }); A('boom', b, { v: .8 }); });
  for (const m of MATCHES) { [m.open, m.openR].forEach(o => { A('creak', o - .2, { d: .6, v: .5 }); A('pop', o + .4, { v: .5 }); A('cheer', o + .5, { d: 1.0, v: .25 }); }); if (m.home < 900) A('pop', m.home, { v: .4 }); A('whoosh', m.out, { v: .6 }); A('cheer', m.out + .8, { d: 1.6, v: .45 }); }
  [...T.owners, ...T.friends].forEach(n => A('pop', n, { v: .45 }));
  A('stamp', T.owners3, { v: .5 });
  const SND = { block: 'clang', kick: 'thwack', fire: 'boom', punch: 'thwack', zip: 'zip', shoot: 'zap', zap: 'zap', punchAt: 'whoosh', fireAt: 'boom' };
  HITS.forEach(h => { A('whoosh', h.t - .2, { v: .35 }); A(SND[h.kind], h.t + .35, { v: .55 }); });
  A('boing', T.whoop, { v: .5 }); A('boing', T.whoop + .66, { v: .5 }); A('beam', T.hbeam, { d: T.hbeamEnd - T.hbeam }); A('zap', T.hbeam, { d: T.hbeamEnd - T.hbeam, v: .6 }); A('crash', T.king, { v: .5 });
  A('power', T.heat, { d: T.burn - T.heat + 1 }); A('bubble', T.heat + .5, { d: 3, v: .5 }); A('clang', T.burn, { v: .5 }); A('stamp', T.burn);
  T.dirt.forEach(d => { A('whoosh', d, { v: .35 }); A('thud', d + .5, { v: .35 }); }); A('whoosh', T.push, { v: .6 });
  A('boom', T.smash2, { v: .8 }); A('crash', T.smash2 + .1, { v: .6 });
  A('whoosh', T.swing); A('clang', T.block, { v: 1 }); A('crash', T.breakup, { v: 1 }); A('boom', T.breakup + .1, { v: .7 }); A('pop', T.ironOut, { v: .6 }); A('wobble', T.ironOut + .4, { d: 1.2, v: .5 });
  A('stamp', T.won); A('cheer', T.won, { d: 4 }); A('firework', T.won + .4, { v: .5 }); A('firework', T.won + 1.6, { v: .4 });
  A('magic', T.beam); A('beam', T.beam, { d: T.beamEnd - T.beam, v: .5 }); A('power', T.rise, { d: T.risen - T.rise }); A('ding', T.hat, { v: .7 }); A('stamp', T.hat); A('cheer', T.hat + .2, { d: 2.4, v: .5 });
  A('pop', T.twoOwners, { v: .45 }); A('pop', T.twoOwners + .4, { v: .45 });
  BRACKET.forEach(b => { A('whoosh', b[0], { v: .3 }); A('ding', b[0] + .5, { v: .5 }); });
  A('stamp', MATCHES[0].out + .8); A('stamp', T.s1.all + 2.4);
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
