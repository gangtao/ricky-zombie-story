// The Server Challenge — season 16 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS, MATCHES, BRACKET, WIN } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeIron } from './figs5.js';
import { makeIsland, makeBlaster } from './figs7.js';
import { makeRing } from './figs9.js';
import { makeFireball } from './figs10.js';
import { makeHulk, makeMinion, makeBigBeam, makeConfettiAt } from './figs11.js';
import { makeBot, makeDigiSky, makePet } from './figs12.js';
import { makeMayor, makeSash, makeTopHat, makeBatman, makeBox, makeBalcony, makeFlag, makeOrb } from './figs14m.js';
import { makeHammer } from './figs15c.js';
import { HEROES, VILLAGER, DRAGON, HACKER, WATER, FUSION, addNose, addHorns, addCostume, makeSword, makeFork, makeWaterBall, makeFuseBall, makeGiantHammer, makeTower } from './figs16c.js';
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
for (const sx of [-1, 1]) for (let r = 0; r < 3; r++) { const b = brick(4, 30, ['#d8d2c4', '#bfb8a8', '#a8a290'][r], { h: BRICK * (r + 1) }); b.position.copy(N(sx * (38 + r * 4), 8)); scene.add(sh(b)); }
const lights = [[N(-10, 30, 40), '#ffe8d0', 520, 160], [N(20, 24, -10), '#ffd0a0', 300, 120], [N(0, 40, 10), '#ffffff', 300, 120], [N(0, 30, -30), '#ffd8a0', 220, 90], [N(-32, 6, 46), '#ffe8d0', 260, 90]];
lights.forEach(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 60, 1.2); scene.add(fxLight);
const goldL = new THREE.PointLight('#ffd23a', 0, 50, 1.2); scene.add(goldL);
// the Three Mayor Tower, built later in the far corner
const TW = N(-32, -20);
const tower = makeTower(); tower.root.position.copy(TW); scene.add(tower.root);
const DECK = TW.clone().add(V(0, tower.top, 0));

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const ricky = add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }));
const rHat = makeTopHat(); rHat.position.y = 2; ricky.head.add(rHat);
ricky.body.add(makeSash());
const rHam = makeHammer(); rHam.position.set(0, -.2, .3); rHam.rotation.x = PI / 2; rHam.scale.setScalar(.7); ricky.arms[1].hand.add(rHam);
const mayor = add(makeMayor());
const hulk = add(makeHulk()), batman = add(makeBatman());
const bots = [0, 1, 2, 3].map(() => add(makeBot())); bots[0].root.userData.big = 1.3;
const bHat = makeTopHat(); bHat.position.y = 2.6; bots[0].head.add(bHat);
const bSash = makeSash(); bots[0].body.add(bSash);
const wpn = (f, o, x = 0, y = -.3, z = .2, rx = PI / 2) => { o.position.set(x, y, z); o.rotation.set(rx, 0, 0); f.arms[1].hand.add(o); return o; };
bots.forEach(b => wpn(b, makeBlaster('#e8ecef', '#3ac4e8')));
const heroes = HEROES.map(s => add(makeFig(s)));
heroes.forEach((h, k) => wpn(h, makeSword(['#7ff0ff', '#ffd23a', '#ff9a4a', '#b35cff'][k]), 0, -.3, .2, PI / 2));
const vills = [0, 1, 2, 3].map(() => add(addNose(makeFig(VILLAGER))));
vills.forEach(v => wpn(v, makeFork(), 0, -1.4, 0, 0));
const hackers = [0, 1, 2, 3].map(() => add(makeFig(HACKER)));
const costumes = hackers.map(h => addCostume(h));
const dragons = [0, 1, 2, 3].map(() => { const f = add(makeFig(DRAGON)); addHorns(f); return f; });
const robots = [0, 1, 2, 3].map(() => add(makeMinion()));
const waters = [0, 1, 2, 3].map(() => add(makeFig(WATER)));
waters.forEach(w => wpn(w, makeBlaster('#3ac4e8', '#f4f4f1')));
const fusions = [0, 1, 2, 3].map(() => add(makeFig(FUSION)));
const petOf = (col, kind, S = 1.0) => { const p = makePet(col, kind, S); scene.add(p.root); p.body = p.root; p.arms = null; p.spec = { scale: .45 }; return p; };
const creas = [['#f2cd37', 0], ['#ff9ab0', 3], ['#f4f4f1', 2], ['#8a5a33', 1]].map(([c, k]) => petOf(c, k));
const bigPet = petOf('#a83fd0', 2, 2.2);
const bigPetSpots = []; // purple and orange spots on the fused creature
for (const [x, y, z, c] of [[.6, 1.1, .4, '#ff7a1a'], [-.6, .8, -.5, '#f2cd37'], [0, 1.4, -.9, '#ff9ab0']]) { const s = new THREE.Mesh(new THREE.BoxGeometry(.6, .3, .6), plastic(c)); s.position.set(x, y, z); bigPet.root.children[0].add(s); }
const gHam = makeGiantHammer(); scene.add(gHam);

const TEAMS = {
  imb: [['hulk', hulk], ['batman', batman]],
  central: bots.map((f, k) => ['bot' + k, f]),
  hero: heroes.map((f, k) => ['hero' + k, f]),
  villager: vills.map((f, k) => ['vil' + k, f]),
  hack: hackers.map((f, k) => ['hack' + k, f]),
  dragon: dragons.map((f, k) => ['drag' + k, f]),
  robot: robots.map((f, k) => ['rob' + k, f]),
  water: waters.map((f, k) => ['wat' + k, f]),
  fusion: fusions.map((f, k) => ['fus' + k, f]),
  creation: creas.map((f, k) => ['cre' + k, f]),
};
const SLOTS = { four: [[-4.5, 0], [-7.5, -4.6], [-7.5, 4.6], [-10, 0]], imb: [[-6.8, 0], [-3.6, -7]] };
const slotsOf = team => SLOTS[team] || SLOTS.four;
const BY = {}; Object.entries(TEAMS).forEach(([tm, list]) => list.forEach(([n, f], k) => BY[n] = { f, team: tm, k }));
// effects
const fballs = [...Array(12)].map(() => { const f = makeFireball(.8); scene.add(f); return f; });
const wballs = [...Array(8)].map(() => { const f = makeWaterBall(.8); scene.add(f); return f; });
const uballs = [...Array(8)].map(() => { const f = makeFuseBall(.8); scene.add(f); return f; });
const gBeam = makeBigBeam('#ffd23a', .8); scene.add(gBeam);
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene);

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const walk = (p, t, k, amp = .6, f = 12) => { const s = Math.sin(t * f + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
const arc = (A, B, u, h) => { const v = A.clone().lerp(B, u); v.y += Math.sin(u * PI) * h; return v; };
const RING = (x, z) => N(x, z, RT);
const boxTop = side => N(side * BX, 0, 6.2);
const MAYOR_AT = N(-4.5, -24.6, 12.4), RICKY_UP = N(0, -24.6, 12.4), THIRD = N(4.5, -24.6, 12.4);
const QUAD = { central: [-1, -1], water: [-1, 1], dragon: [1, -1], fusion: [1, 1] };
const FSL = [[4, 3], [7.5, 3], [4, 7], [7.5, 7]];
// the match a team is in at time t
function matchOf(team, t) {
  for (const m of MATCHES) {
    if (m.all) {
      const i = m.all.indexOf(team); if (i < 0) continue;
      const open = m.open + (i % 2) * 1.6;
      if (t >= open) return { m, side: QUAD[team][0], open, box: i < 2 ? -1 : 1 };
      continue;
    }
    let side = 0, open = 0, end = m.home + 1.6;
    if (m.L === team) { side = -1; open = m.open; if (team === 'imb') end = T.ban1 + .05; }
    else if (m.R === team) { side = 1; open = m.openR; }
    else if (m.R0 === team) { side = 1; open = m.openR0; end = T.ban2 + .05; }
    if (!side) continue;
    if (t >= open && t < end) return { m, side, open, box: side };
  }
  return null;
}
const winnerOf = m => m.all ? WIN.final : WIN[m.L + '|' + m.R];
const spotOf = (name, mm) => {
  const b = BY[name], k = b.k;
  if (mm.m.all) { const [qx, qz] = QUAD[b.team], sl = FSL[k]; const S = RING(qx * sl[0], qz * sl[1]); return { S, face: faceTo(S.x, S.z, SP.x, SP.z) }; }
  const sl = slotsOf(b.team)[k], side = mm.side, sx = sl[0] * -side, sz = sl[1] * (side < 0 ? 1 : -1);
  return { S: RING(sx, sz), face: side < 0 ? PI / 2 : -PI / 2 };
};
function outTime(name, m, k) { return m.out + k * .18; }
// central robots sit sad at the edge, then hop into the blue box
const SAD = k => N(-6 + k * 4, 27);
function base(name, t) {
  const b = BY[name];
  if (b.team === 'central' && t >= 40 && t < T.joinIn + 1.6) {
    const k = b.k, S = SAD(k), p = { x: S.x, y: S.y, z: S.z, ry: PI, state: 'sad' };
    const st = T.joinIn + k * .15, u = seg(t, st, st + 1.0);
    if (u >= 1) return null;
    if (u > 0) { const v = arc(S, boxTop(-1), ss(u), 9); Object.assign(p, { x: v.x, y: v.y, z: v.z, state: 'jump' }); p.legs = [.6, -.6]; p.armL = p.armR = [-2.6, .3]; }
    return p;
  }
  const mm = matchOf(b.team, t);
  if (!mm) return null;
  const { m, side, open } = mm, k = b.k, { S, face } = spotOf(name, mm);
  const tOut = open + .4 + k * .2, tIn = tOut + 1.1;
  const p = { x: S.x, y: S.y, z: S.z, ry: face, state: 'stand' };
  if (t < tOut) return null;
  if (t < tIn) { const v = arc(boxTop(mm.box), S, ss(seg(t, tOut, tIn)), 7); Object.assign(p, { x: v.x, y: v.y, z: v.z, state: 'jump' }); p.legs = [.6, -.6]; p.armL = p.armR = [-2.6, .3]; return p; }
  if (b.team === 'imb' || b.team === 'hack') return p;
  if (b.team === 'creation' && k < 2 && t >= T.fuse - 1.4) {
    const u = ss(seg(t, T.fuse - 1.4, T.fuse)); if (u >= 1) return null;
    const v = S.clone().lerp(RING(-1, 0), u); v.y += Math.sin(u * PI) * 3; Object.assign(p, { x: v.x, y: v.y, z: v.z, state: 'pulled' }); p.scale = 1 - u * .6; return p;
  }
  const lose = winnerOf(m) !== b.team;
  if (lose) {
    const to = outTime(name, m, k);
    if (t >= to) {
      const u = seg(t, to, to + 1.5); if (u >= 1) return null;
      const dir = m.all ? V(S.x - SP.x, 0, S.z - SP.z).normalize() : V(side, 0, 0);
      const away = S.clone().add(dir.multiplyScalar(70)).add(V(0, 30, (hash(k + 3) - .5) * 30));
      const v = S.clone().lerp(away, u * u * .9 + u * .1); v.y += Math.sin(Math.min(u, .5) * PI) * 12;
      Object.assign(p, { x: v.x, y: v.y, z: v.z, state: 'fly' }); p.lean = -u * 8; p.roll = u * 5; p.armL = p.armR = [-2.8, .8]; p.legs = [.8, -.8];
      return p;
    }
  } else if (t >= m.home) {
    const st = m.home + k * .12, u = seg(t, st, st + 1.0); if (u >= 1) return null;
    if (u > 0) { const v = arc(S, boxTop(mm.box), ss(u), 7); Object.assign(p, { x: v.x, y: v.y, z: v.z, state: 'jump' }); p.legs = [.6, -.6]; p.armL = p.armR = [-2.6, .3]; return p; }
  }
  return p;
}
// hitting moments: [time, attacker, target, kind]
const HITS = [];
const addHit = (t, who, tgt, kind) => HITS.push({ t, who, tgt, kind });
addHit(T.m1.shoot, 'bot0', 'hero0', 'shoot'); addHit(T.m1.kick, 'hero1', 'bot1', 'kick'); addHit(T.m1.shoot2, 'bot1', 'hero1', 'shoot');
addHit(T.m1.swordAt, 'hero0', 'bot0', 'punch'); addHit(T.m1.shoot3, 'bot2', 'hero2', 'shoot'); addHit(T.m1.shoot3 + .3, 'bot3', 'hero3', 'shoot'); addHit(T.m1.shoot3 + .6, 'bot0', 'hero0', 'shoot');
addHit(T.m2.fire, 'drag0', 'vil0', 'breath'); addHit(T.m2.fire2, 'drag1', 'vil1', 'breath'); addHit(T.m2.fork, 'vil2', 'drag0', 'punchAt'); addHit(T.m2.fire3, 'drag2', 'vil2', 'breath'); addHit(T.m2.fire3 + .3, 'drag3', 'vil3', 'breath');
T.m3.splash.forEach((s, k) => addHit(s, 'wat' + k, 'rob' + k, 'splash'));
[[108.4, 'fus0', 'cre0'], [108.9, 'fus1', 'cre1'], [109.4, 'fus2', 'cre2'], [109.9, 'fus3', 'cre3']].forEach(([t, a, b]) => addHit(t, a, b, 'fuse'));
// the big final: everyone at once
[[0, 'drag0', 'wat0', 'breath'], [.3, 'wat1', 'drag1', 'splash'], [.6, 'fus0', 'bot1', 'fuse'], [.9, 'bot0', 'fus1', 'shoot'], [1.2, 'drag2', 'fus2', 'breath'], [1.5, 'wat2', 'bot2', 'splash'],
 [1.8, 'fus3', 'drag3', 'fuse'], [2.1, 'bot3', 'wat3', 'shoot'], [2.6, 'bot0', 'drag0', 'shoot'], [2.8, 'bot1', 'wat1', 'shoot'], [3.0, 'bot2', 'fus0', 'shoot'], [3.2, 'bot3', 'drag2', 'shoot'], [3.6, 'bot0', 'fus3', 'shoot'], [3.8, 'bot1', 'wat2', 'shoot']]
  .forEach(([d, w, g, k]) => addHit(T.brawl + d, w, g, k));
const HITD = { punch: .9, kick: .7, breath: .8, splash: .8, fuse: .9, punchAt: .9, shoot: .6 };
const PROJ = ['breath', 'splash', 'fuse', 'shoot'];
const hitsBy = (n, t) => HITS.filter(h => h.who === n && inn(t, h.t - .5, h.t + HITD[h.kind]));
const hitsOn = (n, t) => HITS.filter(h => h.tgt === n && inn(t, h.t + .35, h.t + .9));
function memberPose(name, t) {
  const b = BY[name], p0 = base(name, t);
  if (!p0) return HIDE;
  const p = { ...p0 }, k = b.k;
  if (p.state === 'sad') { p.sit = 0; p.nod = -.45; p.armL = [-.2, .2]; p.armR = [-.2, .2]; p.lean = .1;
    if (t >= T.sadEnd) { p.nod = 0; p.armL = p.armR = [-2.7 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * .6; p.ry = 0; }
    return p; }
  if (p.state !== 'stand') return p;
  const mm = matchOf(b.team, t), m = mm.m, side = mm.side;
  p.armL = [-.6, .25]; p.armR = [-.6, .25]; p.y += Math.abs(Math.sin(t * 5 + k)) * .15;
  if (['central', 'water', 'hero'].includes(b.team)) p.armR = [-1.3, .05];
  if (b.team === 'villager') p.armR = [-.9, .05];
  for (const h of hitsBy(name, t)) {
    const u = seg(t, h.t - .5, h.t), tg = BY[h.tgt] && base(h.tgt, h.t);
    if (h.kind === 'punch') { const d = ss(u) * (tg ? Math.abs(tg.x - p0.x) - 3 : 3); p.x += -side * d; walk(p, t, k, .9, 18); if (t >= h.t) { p.armR = [-2.6, .05]; p.armL = [-.6, .3]; p.lean = .25; } }
    if (h.kind === 'kick') { p.x += -side * ss(u) * 2.4; if (t >= h.t - .15) { p.legs = [-1.5, .2]; p.lean = -.25; p.y += .6; } }
    if (h.kind === 'shoot' || h.kind === 'splash') { p.armR = [-1.6, .05]; p.lean = -.06; if (tg) p.ry = faceTo(p0.x, p0.z, tg.x, tg.z); }
    if (h.kind === 'breath') { p.armL = p.armR = [-.3, .6]; p.lean = .2; p.nod = .1; if (tg) p.ry = faceTo(p0.x, p0.z, tg.x, tg.z); }
    if (h.kind === 'fuse') { p.armL = p.armR = [-1.6, .1]; p.lean = -.05; if (tg) p.ry = faceTo(p0.x, p0.z, tg.x, tg.z); }
    if (h.kind === 'punchAt') { p.x += -side * ss(u) * 2.5; p.armR = [-1.6, .05]; p.lean = .2; }
  }
  for (const h of hitsOn(name, t)) { const u = seg(t, h.t + .35, h.t + .9); p.lean = -.35 * Math.sin(u * PI); p.x += side * Math.sin(u * PI) * 1.2; p.armL = p.armR = [-2.4, .6]; }
  // robots fizzle and shake after getting wet
  if (b.team === 'robot' && t >= T.m3.fizz) { p.x += (hash(Math.floor(t * 24) + k) - .5) * .5; p.armL = [-2.0 + hash(Math.floor(t * 12) + k) * .8, .6]; p.armR = [-1.0, .9]; p.tilt = Math.sin(t * 30 + k) * .2; }
  // the creatures shiver at the fused monster
  if (b.team === 'creation' && t >= T.fuse) p.x += (hash(Math.floor(t * 20) + k) - .5) * .3;
  // the hackers' disguise: they look around, then get caught
  if (b.team === 'hack' && t >= T.reveal) { p.armL = p.armR = [-2.6, .8]; p.lean = -.1; p.y += hop(t, T.reveal, .4, 1.2); }
  if (b.team === 'hack' && t < T.reveal) p.look = Math.sin(t * 3 + k) * .5;
  const won = winnerOf(m) === b.team && t >= m.out + .8 && t < m.home;
  if (won) { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * .7; }
  if (b.team === 'creation') p.scale = p0.scale ?? 1;
  return p;
}
function bot0Pose(t) {
  if (t < T.up) return memberPose('bot0', t);
  const S = base('bot0', T.up - .01) || RING(-4, -3), A = V(S.x, S.y, S.z), u = ss(seg(t, T.up, T.upEnd));
  const v = A.clone().lerp(THIRD, u); v.y += Math.sin(u * PI) * 8;
  const p = { x: v.x, y: v.y, z: v.z, ry: lerp(S.ry ?? 0, 0, u), armL: [-.3, .1], armR: [-.3, .1] };
  if (t < T.upEnd) { p.armL = p.armR = [-2.8, .5]; p.legs = [.4, -.4]; return p; }
  if (t >= T.hat) { p.armL = p.armR = [-2.7 + Math.sin(t * 8) * .25, .3]; p.y += hop(t, T.hat, .5, 1); }
  return meetPose(p, 2, t);
}
// on top of the tower: three mayors around the table
const SEAT = i => { const an = [-PI * .8, -PI * .5, -PI * .2][i]; return DECK.clone().add(V(Math.cos(an) * 4.6, 0, Math.sin(an) * 4.6)); };
function meetPose(p, i, t) {
  if (t < T.meet) return p;
  const S = SEAT(i);
  Object.assign(p, { x: S.x, y: S.y, z: S.z, ry: faceTo(S.x, S.z, DECK.x, DECK.z), armL: [-.3, .1], armR: [-.3, .1], look: 0, lean: 0, legs: [0, 0] });
  if (t >= T.plan) { const w = Math.floor((t - T.plan + i * .7) / 1.6) % 3; if (w === i % 3) { p.armR = [-1.4, .2]; p.lean = .2; } else p.nod = Math.sin(t * 3 + i) * .1; }
  return p;
}
function rickyPose(t) {
  const p = { x: RICKY_UP.x, y: RICKY_UP.y, z: RICKY_UP.z, ry: 0, armL: [-.2, .1], armR: [-.4, .1] };
  if (t < T.wave) { p.armL = [-2.9, .9]; p.armR = [-2.9, .9]; p.lean = -.12; p.look = Math.sin(t * .8) * .3; }   // relaxing, hands behind the head
  if (inn(t, T.wave, T.wave + 2.6)) { p.armL = [-2.7 + Math.sin(t * 10) * .35, .4]; }
  for (const [r, bn] of [[T.raise1, T.ban1], [T.raise2, T.ban2]]) {
    if (inn(t, r - .6, bn)) { p.armR = [-3.0 * ss(seg(t, r - .6, r)), .1]; p.lean = -.06; }
    if (inn(t, bn, bn + 1.0)) { p.armR = [-1.2, .1]; p.lean = .15; }
  }
  if (inn(t, T.joinIn - 2.0, T.joinIn + .6)) { p.armL = [-1.9 + Math.sin(t * 7) * .4, .3]; p.ry = .25; }
  if (t >= T.won && t < T.up) { p.armL = p.armR = [-2.7 + Math.sin(t * 9) * .25, .4]; p.y += Math.abs(Math.sin(t * 6)) * .5; }
  if (inn(t, T.hat - 1.0, T.hat)) { p.armR = [-2.4, -.2]; p.ry = .5; }
  if (inn(t, T.hat, T.meet)) { p.armL = [-2.6 + Math.sin(t * 7) * .2, .3]; p.ry = .2; }
  return meetPose(p, 1, t);
}
function mayorPose(t) {
  const p = { x: MAYOR_AT.x, y: MAYOR_AT.y, z: MAYOR_AT.z, ry: 0, armL: [-.2, .1], armR: [-.3, .15] };
  if (inn(t, T.banner, T.banner + 3.2)) { p.ry = .5; p.armR = [-1.5, .4]; }
  if (inn(t, T.ban1 + .3, T.ban1 + 2.4) || inn(t, T.ban2 + .3, T.ban2 + 2.0) || inn(t, T.won, T.won + 2.5)) { p.armL = p.armR = [-1.6 + Math.sin(t * 16) * .3, .5]; }
  if (inn(t, T.hat, T.meet)) { p.armL = [-2.6 + Math.sin(t * 7) * .2, .3]; p.ry = .3; }
  if (Math.floor(t * 2) % 7 === 0) p.nod = .1;
  return meetPose(p, 0, t);
}
function hulkPose(t) {
  const b = base('hulk', t); if (!b) return HIDE;
  const p = { x: b.x, y: b.y, z: b.z, ry: b.ry, armL: -.2, armR: -.2 };
  if (b.state === 'jump') { p.armL = p.armR = -.8; return p; }
  if (inn(t, 33.2, T.raise1)) { const w = Math.floor((t - 33.2) * 3) % 2; p.armL = w ? -2.7 : -.6; p.armR = w ? -.6 : -2.7; p.bob = hop(t, 33.2 + w * .3, .3, .6); }
  if (t >= T.raise1) { p.ry = PI; p.lean = -.1; }   // turns to look up at the falling hammer
  p.eyeOn = true; return p;
}
function batPose(t) {
  const p = memberPose('batman', t); if (p.vis === false || p.state !== 'stand') return p;
  if (inn(t, 33.2, T.raise1)) { p.armL = [-1.0, .9]; p.armR = [-1.0, .9]; }
  if (t >= T.raise1) { p.look = .5; p.nod = -.4; p.armL = p.armR = [-2.4, .7]; }
  return p;
}

// ============ state ============
const LIDS = [];   // [side, open time, members]
for (const m of MATCHES) {
  if (m.all) { m.all.forEach((tm, i) => LIDS.push([i < 2 ? -1 : 1, m.open + (i % 2) * 1.6, 4])); continue; }
  LIDS.push([-1, m.open, TEAMS[m.L].length]);
  if (m.R) LIDS.push([1, m.openR, TEAMS[m.R].length]);
  if (m.R0) LIDS.push([1, m.openR0, 4]);
  if (m.home < 900) { LIDS.push([-1, m.home - .6, 4]); LIDS.push([1, m.home - .6, 4]); }
}
LIDS.push([-1, T.joinIn, 4]);
const lidOpen = (side, t) => { let o = 0; for (const [s, t0, n] of LIDS) if (s === side) o = Math.max(o, ss(seg(t, t0 - .3, t0 + .1)) * (1 - ss(seg(t, t0 + .8 + n * .2, t0 + 1.4 + n * .2)))); return o; };
const handW = (f, i = 1) => f.arms ? f.arms[i].hand.getWorldPosition(V()) : f.root.position.clone().add(V(0, 1.5, 0));
const chestW = f => f.body.getWorldPosition(V()).add(V(0, 4.0 * (f.spec?.scale || 1), 0));
const BAN1 = RING(-5.5, -2), BAN2 = RING(7, 0);
function hammerAt(t) {
  for (const [bn, P] of [[T.ban1, BAN1], [T.ban2, BAN2]]) {
    if (!inn(t, bn - 1.0, bn + 1.6)) continue;
    const dn = ss(seg(t, bn - 1.0, bn)), upu = ss(seg(t, bn + .5, bn + 1.6));
    const y = 48 * (1 - dn) + 3.2 + 48 * upu;
    gHam.visible = true; gHam.position.copy(P).add(V(0, y, 0)); gHam.rotation.set(0, PI / 2, (1 - dn) * .4); return;
  }
  gHam.visible = false;
}
let curT = 0;
function state(t0) {
  const t = q(t0), st = shotAt(t0); curT = t;
  setDusk(set, scene, .25 + .25 * ss(seg(t, T.build[0], T.end)));
  boxes.forEach((b, i) => { const s = i ? 1 : -1, td = T.boxes[i], u = seg(t, td - 1.1, td); b.root.visible = t >= td - 1.1; const v = N(s * BX, 0); b.root.position.set(v.x, v.y + (1 - u * u) * 60, v.z); b.hinge.rotation.x = -2.1 * lidOpen(s, t); });
  flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * 3 + i) * .25);
  Object.keys(BY).forEach((n, i) => {
    const b = BY[n]; if (n === 'hulk' || n === 'bot0' || n === 'batman') return;
    const p = memberPose(n, t);
    b.f.pose({ ...p, blink: blink(t, i), scale: (p.scale ?? 1) * (b.f.root.userData.big ?? 1) });
  });
  bots[0].pose({ ...bot0Pose(t), blink: blink(t, 3), scale: 1.3 });
  batman.pose({ ...batPose(t), blink: blink(t, 5) });
  hulk.pose(hulkPose(t));
  ricky.pose({ ...rickyPose(t), blink: blink(t, 2) });
  mayor.pose({ ...mayorPose(t), blink: blink(t, 7) });
  costumes.forEach(c => c.set(t < T.reveal));
  bHat.visible = bSash.visible = t >= T.hat;
  // the fused creature
  if (inn(t, T.fuse, MATCHES[4].home + 1.0)) {
    const A = RING(-1, 0), B = RING(5, 0), u = ss(seg(t, T.fuseRun, T.fuseRun + .8));
    let v = A.clone().lerp(B, u); v.y += hop(t, T.fuseRun, .4, 1.5) + hop(t, T.fuseRun + .4, .4, 1.5);
    const hu = seg(t, MATCHES[4].home, MATCHES[4].home + 1.0); if (hu > 0) v = arc(B, boxTop(-1), ss(hu), 8);
    bigPet.pose({ x: v.x, y: v.y, z: v.z, ry: hu > 0 ? -PI / 2 : PI / 2, scale: Math.min(1, seg(t, T.fuse, T.fuse + .3) * 1.2), wag: t, run: t < T.fuseRun + .8 && t > T.fuseRun ? t : 0, hop: t < T.fuseRun ? Math.abs(Math.sin(t * 6)) * .3 : 0 });
  } else bigPet.pose({ x: 0, y: -500, z: -900, vis: false });
  // the Three Mayor Tower grows floor by floor
  const b0 = T.build[0];
  tower.floors.forEach((f, i) => { const u = ss(seg(t, b0 + i * 1.1, b0 + i * 1.1 + 1.0)); f.visible = u > 0; f.scale.set(1, Math.max(u, .001), 1); });
  { const u = ss(seg(t, b0 + 3.3, b0 + 3.9)); tower.deck.visible = u > 0; tower.deck.scale.setScalar(Math.max(u, .001)); }
  hammerAt(t0);
  [mayor, ricky, hulk, batman, ...bots, ...heroes, ...vills, ...hackers, ...dragons, ...robots, ...waters, ...fusions].forEach(f => f.root.updateMatrixWorld(true));
  // projectiles
  const pools = { breath: [fballs, 0], shoot: [fballs, 0], splash: [wballs, 0], fuse: [uballs, 0] };
  let fi = 0, wi = 0, ui = 0;
  for (const h of HITS) {
    if (!PROJ.includes(h.kind)) continue;
    const u = seg(t0, h.t, h.t + .45); if (u <= 0 || u >= 1) continue;
    const af = BY[h.who].f, tf = BY[h.tgt].f;
    const A = h.kind === 'breath' ? af.head.getWorldPosition(V()).add(V(0, 1, 0)) : handW(af), B = chestW(tf);
    let f;
    if (h.kind === 'splash') f = wballs[wi++]; else if (h.kind === 'fuse') f = uballs[ui++]; else f = fballs[fi++];
    if (!f) continue;
    f.visible = true; f.position.copy(arc(A, B, u, 1.2)); f.scale.setScalar(h.kind === 'shoot' ? .45 : 1.0 + .15 * Math.sin(t0 * 30)); f.rotation.set(t0 * 5, t0 * 4, 0);
  }
  for (; fi < fballs.length; fi++) fballs[fi].visible = false;
  for (; wi < wballs.length; wi++) wballs[wi].visible = false;
  for (; ui < uballs.length; ui++) uballs[ui].visible = false;
  // Ricky's gold beam gives the Central robot mayor power
  const gOn = ss(seg(t0, T.hat - 1.0, T.hat - .8)) * (1 - ss(seg(t0, T.hat - .1, T.hat + .1)));
  if (gOn > 0) gBeam.update(rHam.head.getWorldPosition(V()), chestW(bots[0]), gOn, t0); else gBeam.update(V(), V(1, 0, 0), 0);
  goldL.intensity = 300 * gOn + (t > T.hat ? 140 * (1 - seg(t, T.hat, T.hat + 2.5)) : 0) + (gHam.visible ? 160 : 0);
  goldL.position.copy(gHam.visible ? gHam.position : RICKY_UP.clone().add(V(0, 6, 4)));
  const fireOn = HITS.some(h => h.kind === 'breath' && inn(t0, h.t, h.t + .5)), wetOn = HITS.some(h => (h.kind === 'splash' || h.kind === 'fuse') && inn(t0, h.t, h.t + .5));
  fxLight.intensity = fireOn ? 240 : wetOn ? 160 : 0;
  fxLight.position.copy(RING(0, 0).add(V(0, 8, 6))); fxLight.color.set(fireOn ? '#ff7a1a' : '#8ad8ff');
  confetti.update(t0, T.won, inn(t0, T.won, T.up + 1), RING(-6, -5).add(V(0, 4, 0)));
  puffs.update(t);
  return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  T.boxes.forEach((b, i) => pf(b, N((i ? 1 : -1) * BX, 0, 1), 22, '#e8e8e8', 2.4));
  for (const [s, o] of LIDS) pf(o + .1, N(s * BX, 0, 7), 10, '#f2cd37', 1.1);
  for (const h of HITS) { const tf = BY[h.tgt]; const st = base(h.tgt, h.t + .4); if (!st) continue;
    pf(h.t + .4, V(st.x, st.y + 3.5, st.z), 10, h.kind === 'breath' ? '#ffae2a' : h.kind === 'splash' ? '#9ad8ff' : h.kind === 'fuse' ? '#c98aff' : '#f4f4f1', 1.1); }
  pf(T.ban1, BAN1.clone().add(V(0, 1, 0)), 34, '#ffd23a', 2.6); pf(T.ban1 + .1, BAN1.clone().add(V(0, 3, 0)), 20, '#c98aff', 2);
  pf(T.ban2, BAN2.clone().add(V(0, 1, 0)), 34, '#ffd23a', 2.6); pf(T.ban2 + .1, BAN2.clone().add(V(0, 3, 0)), 20, '#c98aff', 2);
  for (let k = 0; k < 4; k++) pf(T.reveal + k * .08, RING(4.5 + k, (k - 1.5) * 2).add(V(0, 5, 0)), 10, '#e8e8e8', 1.2);
  for (let k = 0; k < 8; k++) pf(T.m3.fizz + k * .35, RING(-6 - (k % 3) * 2, ((k % 4) - 1.5) * 3).add(V(0, 6, 0)), 6, '#bfe8ff', .8);
  pf(T.fuse, RING(-1, 0).add(V(0, 2, 0)), 30, '#c98aff', 2.2);
  pf(T.fuseRun + .8, RING(6, 0).add(V(0, 1, 0)), 20, '#e8e8e8', 2);
  pf(T.hat, THIRD.clone().add(V(0, 9, 0)), 16, '#ffd23a', 1.2);
  [MAYOR_AT, RICKY_UP, THIRD].forEach((P, i) => { pf(T.meet, P.clone().add(V(0, 4, 0)), 14, '#ffd23a', 1.2); pf(T.meet + .05, SEAT(i).add(V(0, 4, 0)), 14, '#ffd23a', 1.2); });
  for (let k = 0; k < 4; k++) pf(T.build[0] + k * 1.1 + .9, TW.clone().add(V(0, k * 9 + .5, 7)), 12, '#e8e8e8', 1.6);
}

// ============ camera ============
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 46, focus = null, aper = 60, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const sk = (list, d = .35, a = .25) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const TX = TW.x - SP.x, TZ = TW.z - SP.z;
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 8.2)); pos = Nc(0, 64, 124).lerp(Nc(0, 30, 74), w); look = Nc(0, 4, -10); fov = 44; focus = Nc(0, 4, 0); aper = 15; span = 80; break; }
    case 'balcony': pos = L(Nc(3, 16.5, -9), Nc(2.4, 16.3, -10)); look = Nc(-1.5, 16.5, -24.6); focus = Nc(-1, 16.5, -24.6); aper = 60; span = 35; break;
    case 'banner': pos = L(Nc(-3, 8, -2), Nc(3, 8.5, -3)); look = Nc(0, 12.5, -24.6); focus = Nc(0, 12, -22); aper = 30; span = 40; break;
    case 'arena': pos = L(Nc(-34, 20, 52), Nc(-26, 18, 48)); look = Nc(0, 6, -10); focus = Nc(0, 6, -10); aper = 20; span = 70; break;
    case 'boxes': pos = L(Nc(0, 24, 66), Nc(0, 22, 62)); look = Nc(0, 6, 0); fov = 48; focus = Nc(0, 4, 0); aper = 15; span = 70; shake = sk(T.boxes, .4, .4); break;
    case 'imb': pos = L(Nc(0, 13, 40), Nc(-1, 13, 38)); look = Nc(-6, 7, -1); focus = Nc(-6, 5, -1); aper = 30; span = 45; break;
    case 'hammerUp': pos = L(Nc(2, 15.5, -14), Nc(1.6, 15.8, -15)); look = Nc(0, 17.5, -24.6); focus = Nc(0, 17, -24.6); aper = 50; span = 35; break;
    case 'banImb': pos = L(Nc(-1, 15, 36), Nc(-2, 14, 34)); look = Nc(-5, 9, -2); focus = Nc(-5, 6, -2); aper = 15; span = 60; shake = sk([T.ban1], .5, .5); break;
    case 'sad': pos = L(Nc(1, 8, 7), Nc(0, 8, 8)); look = Nc(0, 3.2, 27); focus = Nc(0, 3, 27); aper = 40; span = 40; break;
    case 'join': pos = L(Nc(2, 16, 52), Nc(0, 15, 50)); look = Nc(-12, 3, 14); focus = Nc(-12, 3, 18); aper = 15; span = 60; break;
    case 'ringHigh': pos = L(Nc(-6, 34, 42), Nc(6, 34, 42)); look = Nc(0, 2, 0); focus = Nc(0, 2, 0); aper = 15; span = 60; break;
    case 'm1wide': case 'm2wide': case 'm3wide': case 'm4wide': pos = L(Nc(0, 18, 50), Nc(0, 16, 45)); look = Nc(0, 5, 0); focus = Nc(0, 4, 0); aper = 20; span = 60; break;
    case 'm1a': pos = L(Nc(-2, 7, 24), Nc(-3, 7, 23)); look = Nc(-1, 4, -2); focus = Nc(-1, 4, -2); aper = 30; span = 40; break;
    case 'm1b': pos = L(Nc(-1, 10, 31), Nc(0, 10, 30)); look = Nc(2, 4, 0); focus = Nc(2, 4, 0); aper = 30; span = 45; break;
    case 'm1c': pos = L(Nc(6, 9, 23), Nc(5, 9, 22)); look = Nc(-5, 5, 0); focus = Nc(2, 4, 0); aper = 25; span = 50; break;
    case 'hack': pos = L(Nc(3, 7.5, 20), Nc(2.5, 7.5, 19)); look = Nc(7, 4.5, 0); focus = Nc(7, 4.5, 0); aper = 40; span = 45; break;
    case 'banHack': pos = L(Nc(1, 15, 36), Nc(2, 14, 34)); look = Nc(6, 9, -1); focus = Nc(6, 6, -1); aper = 15; span = 60; shake = sk([T.ban2], .5, .5); break;
    case 'm2fire': pos = L(Nc(0, 8, 25), Nc(-1, 8, 24)); look = Nc(0, 4, 0); focus = Nc(0, 4, 0); aper = 25; span = 45; break;
    case 'splash': pos = L(Nc(-2, 8, 25), Nc(-1, 8, 24)); look = Nc(0, 4, 0); focus = Nc(-3, 4, 0); aper = 25; span = 45; break;
    case 'fizz': pos = L(Nc(-6, 7, 18), Nc(-7, 7, 17)); look = Nc(-7, 4, 0); focus = Nc(-7, 4, 0); aper = 35; span = 40; break;
    case 'fuse': pos = L(Nc(2, 7, 21), Nc(1, 7, 20)); look = Nc(0, 3, 0); focus = Nc(0, 3, 0); aper = 30; span = 40; break;
    case 'fuseRun': pos = L(Nc(7, 8, 23), Nc(6, 8, 22)); look = Nc(2, 3, 0); focus = Nc(3, 3, 0); aper = 25; span = 45; shake = sk([T.fuseRun + .8], .5, .3); break;
    case 'finalWide': pos = L(Nc(0, 20, 54), Nc(0, 18, 49)); look = Nc(0, 6, 0); focus = Nc(0, 5, 0); aper = 20; span = 60; break;
    case 'brawlA': pos = L(Nc(-8, 11, 28), Nc(-7, 11, 27)); look = Nc(2, 4, 0); focus = Nc(0, 4, 0); aper = 25; span = 55; shake = .05; break;
    case 'brawlB': pos = L(Nc(27, 12, -6), Nc(26, 12, -5)); look = Nc(-2, 4, 0); focus = Nc(0, 4, 0); aper = 25; span = 55; shake = .05; break;
    case 'cheer': pos = L(Nc(-3, 8, 12), Nc(-4, 8, 11)); look = Nc(-6, 4.5, -5); focus = Nc(-6, 4.5, -5); aper = 40; span = 45; break;
    case 'threeMayors': pos = L(Nc(4, 17.5, 0), Nc(3.5, 17.5, -2)); look = Nc(1, 17, -24.6); fov = 50; focus = Nc(1, 16, -24.6); aper = 40; span = 40; break;
    case 'build': pos = L(Nc(6, 30, 34), Nc(4, 32, 30)); look = Nc(TX, 16, TZ); focus = Nc(TX, 14, TZ); aper = 15; span = 60; break;
    case 'plan': pos = L(Nc(TX + 5, tower.top + 13, TZ + 21), Nc(TX + 4, tower.top + 12.5, TZ + 20)); look = Nc(TX, tower.top + 5.5, TZ - 2); fov = 40; focus = Nc(TX, tower.top + 3, TZ + 2); aper = 40; span = 30; break;
    case 'towerEnd': case 'endcard': pos = L(Nc(14, 30, 56), Nc(12, 34, 62)); look = Nc(-14, 14, -14); fov = 44; focus = Nc(-14, 14, -14); aper = 15; span = 70; break;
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
// the challenge bracket: eight servers, four winners, one champion
const BR_TEAM = ['central', 'hero', 'villager', 'dragon', 'robot', 'water', 'fusion', 'creation'];
const BR_NAMES = { central: 'CENTRAL', hero: 'SUPERHERO', villager: 'VILLAGER', dragon: 'DRAGON', robot: 'ROBOT', water: 'WATER', fusion: 'FUSION', creation: 'CREATION' };
const BR_COL = { central: '#3a8fb0', hero: '#2f9e44', villager: '#7a5230', dragon: '#c91a09', robot: '#55595c', water: '#1d6fd6', fusion: '#a83fd0', creation: '#d9a31a' };
const RESULTS = [[1, 0, 'central'], [1, 1, 'dragon'], [1, 2, 'water'], [1, 3, 'fusion'], [2, 0, 'central']];
function bracket(t) {
  const b = BRACKET.find(b => inn(t, b[0], b[1])); if (!b) return;
  const [t0, t1, known] = b, a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .3, t1));
  const NC = [8, 4, 1];
  const cell = (c, s) => { const n = NC[c], gap = 760 / n; return [-480 + c * 480, -380 + gap * (s + .5)]; };
  const at = (c, s) => c === 0 ? BR_TEAM[s] : (RESULTS.slice(0, known).find(r => r[0] === c && r[1] === s) || [])[2];
  const up = (c, s) => c === 0 ? s >> 1 : 0;
  const fin = known === 5;
  g.save(); g.globalAlpha = a; g.translate(W / 2, H / 2 - 30 + (fin ? 150 : 0)); if (fin) g.scale(.7, .7);
  g.fillStyle = 'rgba(14,16,24,.8)'; g.beginPath(); g.roundRect(-720, -440, 1440, 860, 40); g.fill();
  g.fillStyle = '#f2cd37'; g.font = '700 44px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText("MAYOR RICKY'S CHALLENGE", 0, -400);
  for (let c = 0; c < 3; c++) for (let s = 0; s < NC[c]; s++) {
    const [x, y] = cell(c, s), tm = at(c, s);
    if (c < 2) { const [nx, ny] = cell(c + 1, up(c, s)), win = at(c + 1, up(c, s)); const on = win && win === tm; g.strokeStyle = on ? '#f2cd37' : 'rgba(255,255,255,.25)'; g.lineWidth = on ? 8 : 4;
      g.beginPath(); g.moveTo(x + 150, y); g.lineTo(x + 240, y); g.lineTo(x + 240, ny); g.lineTo(nx - 150, ny); g.stroke(); }
    const lost = c < 2 && at(c + 1, up(c, s)) && at(c + 1, up(c, s)) !== tm;
    const isNew = c > 0 && RESULTS[known - 1] && RESULTS[known - 1][0] === c && RESULTS[known - 1][1] === s;
    const pop = isNew ? 1 + .35 * Math.sin(clamp(seg(t, t0 + .4, t0 + .9), 0, 1) * PI) : 1, show = !isNew || t > t0 + .4;
    g.save(); g.translate(x, y); g.scale(pop, pop); g.globalAlpha = a * (lost ? .35 : 1);
    g.fillStyle = tm && show ? BR_COL[tm] : 'rgba(255,255,255,.08)'; g.beginPath(); g.roundRect(-150, -32, 300, 64, 18); g.fill();
    if (c === 2 && tm && show) { g.lineWidth = 6; g.strokeStyle = '#f2cd37'; g.stroke(); }
    if (tm && show) { g.fillStyle = '#fff'; g.font = '700 30px Fredoka'; g.fillText(BR_NAMES[tm], 0, 2); }
    else { g.fillStyle = 'rgba(255,255,255,.35)'; g.font = '700 30px Fredoka'; g.fillText('?', 0, 2); }
    g.restore();
  }
  g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 16', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const SERVER = { imb: ['Iron Man & Batman server', '#b3121b'], central: ['Central server', '#3a8fb0'], hero: ['Superhero server', '#2f9e44'], villager: ['Villager server', '#7a5230'],
  hack: ['Dragon server?', '#c91a09'], dragon: ['Dragon server', '#c91a09'], robot: ['Robot server', '#55595c'], water: ['Water server', '#1d6fd6'], fusion: ['Fusion server', '#a83fd0'], creation: ['Creation server', '#d9a31a'] };
const BOX_TAGS = [];
for (const m of MATCHES) {
  if (m.all) { m.all.forEach((tm, i) => BOX_TAGS.push([tm, m.open + (i % 2) * 1.6, i < 2 ? -1 : 1])); continue; }
  BOX_TAGS.push([m.L, m.open, -1]); if (m.R0) BOX_TAGS.push([m.R0, m.openR0, 1]); if (m.R) BOX_TAGS.push([m.R, m.openR, 1]);
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  T.boxes.forEach(b => flash(b, .3, '255,255,255', .4)); flash(T.ban1, .4, '255,220,120', .45); flash(T.ban2, .4, '255,220,120', .45); flash(T.fuse, .4, '200,140,255', .4); flash(T.hat, .5, '255,220,120', .4);
  BOX_TAGS.forEach(([tm, o, s]) => nameTag(t, o, o + 2.8, SERVER[tm][0], N(s * BX, 0, 13), SERVER[tm][1]));
  nameTag(t, T.relax + .4, T.relax + 4.6, 'Mayor Ricky', RICKY_UP.clone().add(V(0, 12, 0)), '#1d6fd6');
  nameTag(t, T.relax + 1.2, T.relax + 4.6, 'The Mayor', MAYOR_AT.clone().add(V(0, 12.5, 0)), '#6b3fa0');
  nameTag(t, T.banner + .2, T.banner + 3.6, 'Mayor Ricky server', N(0, -21, 9.8), '#1d6fd6');
  nameTag(t, 43.0, 47.6, 'Central server', SAD(1.5).add(V(0, 9.4, 0)), '#3a8fb0');
  nameTag(t, T.reveal + .3, T.reveal + 3.2, 'Hacker server!', RING(7, 0).add(V(0, 10, 0)), '#1b1b22');
  nameTag(t, T.fuse + .3, T.fuse + 3.0, 'Fused creature', RING(-1, 0).add(V(0, 7.5, 0)), '#a83fd0');
  nameTag(t, T.hat + .3, T.meet, 'Mayor', THIRD.clone().add(V(0, 12.6, 0)), '#3a8fb0');
  nameTag(t, T.build[1] - .4, T.meet + .6, 'Three Mayor Tower', TW.clone().add(V(0, tower.top + 14, 0)), '#6b3fa0');
  bracket(t);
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
  const WORD = { kick: 'KICK!', breath: 'FIRE!', punch: 'SWOOSH!', shoot: 'PEW!', splash: 'SPLASH!', fuse: 'FUSION!', punchAt: 'POKE!' };
  const COLR = { kick: '#7dff7a', breath: '#ffae2a', punch: '#ffd23a', shoot: '#c9f0a0', splash: '#9ad8ff', fuse: '#d9a0ff', punchAt: '#ffd23a' };
  HITS.forEach((h, i) => { if (!WORD[h.kind] || (h.t > T.brawl - .1 && i % 2)) return; burst(t, h.t + .35, 520 + (i % 3) * 440, 280 + (i % 2) * 70, WORD[h.kind], COLR[h.kind], .8); });
  burst(t, 33.2, 1300, 300, 'WHOOP!', '#ffd23a', .6);
  burst(t, T.ban1, 1350, 300, 'BONK!', '#ffd23a', 1.0); burst(t, T.ban2, 650, 300, 'BONK!', '#ffd23a', 1.0);
  stamp(t, T.ban1 + .3, T.ban1 + 2.6, 'BANNED!', '#a83fd0', 760, 300); stamp(t, T.ban2 + .3, T.ban2 + 2.2, 'BANNED!', '#a83fd0', 760, 300);
  burst(t, T.reveal, 1300, 300, 'HACKERS!', '#7dff7a', 1.2);
  burst(t, T.m3.fizz + .2, 650, 300, 'FZZT!', '#9ad8ff', 1.0);
  burst(t, T.fuse, 1300, 300, 'FUSE!', '#d9a0ff', 1.0); burst(t, T.fuseRun + .8, 1300, 320, 'BOOM!', '#ffae2a', .9);
  stamp(t, T.won, T.won + 2.2, 'CENTRAL SERVER WINS!', '#3a8fb0', 1300, 140);
  stamp(t, T.hat + .2, T.hat + 2.6, 'THREE MAYORS!', '#d9a31a', 1060, 140);
  stamp(t, T.cont, T.end, 'TO BE CONTINUED...', '#6b3fa0', 1200, 250);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 17!', 0, H / 2 + 166);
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
  A('pop', T.relax + .4, { v: .4 }); A('ding', T.banner, { v: .5 }); A('cheer', T.wave, { d: 1.6, v: .4 });
  T.boxes.forEach(b => { A('whoosh', b - 1.0, { v: .5 }); A('boom', b, { v: .8 }); });
  for (const [s, o] of LIDS) { A('creak', o - .2, { d: .6, v: .45 }); A('pop', o + .4, { v: .45 }); }
  for (const m of MATCHES) { if (m.out < 900) { A('whoosh', m.out, { v: .6 }); A('cheer', m.out + .8, { d: 1.6, v: .45 }); } }
  A('boing', 33.2, { v: .5 });
  [[T.raise1, T.ban1], [T.raise2, T.ban2]].forEach(([r, b]) => { A('shimmer', r - .6); A('whoosh', b - .9, { v: .7 }); A('bonk', b, { v: 1 }); A('boom', b + .05, { v: .6 }); A('stamp', b + .3); A('magic', b + .2, { v: .5 }); });
  A('wobble', 43.0, { d: 1.5, v: .35 }); A('cheer', T.sadEnd, { d: 1.6, v: .4 });
  A('pop', T.reveal, { v: .7 }); A('crash', T.reveal + .05, { v: .4 });
  const SND = { kick: 'thwack', breath: 'boom', punch: 'whoosh', shoot: 'zap', splash: 'bubble', fuse: 'magic', punchAt: 'thwack' };
  HITS.forEach(h => { A('whoosh', h.t - .2, { v: .3 }); A(SND[h.kind], h.t + .35, { v: .5 }); });
  A('zap', T.m3.fizz, { d: 2, v: .4 }); A('crack', T.m3.fizz + .6, { v: .4 });
  A('magic', T.fuse - 1.4); A('power', T.fuse - 1.0, { d: 1.0, v: .5 }); A('pop', T.fuse, { v: .8 }); A('boing', T.fuseRun, { v: .5 }); A('crash', T.fuseRun + .8, { v: .7 });
  A('stamp', T.won); A('cheer', T.won, { d: 3.5 }); A('firework', T.won + .4, { v: .5 }); A('firework', T.won + 1.6, { v: .4 });
  A('whoosh', T.up, { v: .6 }); A('magic', T.hat - 1.0); A('beam', T.hat - 1.0, { d: 1.0, v: .5 }); A('ding', T.hat, { v: .7 }); A('stamp', T.hat + .2); A('cheer', T.hat + .2, { d: 2.2, v: .5 });
  for (let k = 0; k < 4; k++) A('thud', T.build[0] + k * 1.1 + .9, { v: .6 });
  A('magic', T.meet, { v: .6 }); A('shimmer', T.plan, { v: .4 });
  A('stamp', T.cont);
  BRACKET.forEach(b => { A('whoosh', b[0], { v: .3 }); A('ding', b[0] + .5, { v: .5 }); });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
