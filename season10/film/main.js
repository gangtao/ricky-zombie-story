// The Nether Invasion — season 10 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeBan, makeStars, makeAura } from './figs2.js';
import { makeCrown, makeConfetti } from './figs3.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeIsland } from './figs7.js';
import { OWNER_RED, makeTable } from './figs8.js';
import { makeSnake, makeMoo } from './figs9.js';
import { makeGon, makeGoku, MGUARD, FGUARD, makeFireball, makeBuddy, makeLauncher, makeSpawn, makeFireTower, makeFarm, makeMansion, makeNetherFort, makeNetherSky, makeLava } from './figs10.js';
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

// ============ worlds ============
const W_HOME = t => t < T.nether, W_NETH = t => t >= T.nether;
const TABLE_ON = t => t < T.dance || inn(t, T.day1, T.nether);
const table = makeTable(); table.root.position.set(0, TOP, 15); scene.add(table.root);

// —— the Nether server: a big floating island inside a red sky, far in front of the bed ——
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const nsky = makeNetherSky(170); nsky.position.copy(SP); scene.add(nsky);
const nethW = new THREE.Group(); scene.add(nethW);
const nw = (m, p, ry = 0) => { m.position.copy(p); m.rotation.y = ry; nethW.add(m); sh(m); return m; };
nw(makeIsland(88, 68, '#5a1a14', '#3a0f0d', '#ff5a1a'), N(0, 0));
const netherLights = [new THREE.PointLight('#ff6a2a', 0, 160, 1.1), new THREE.PointLight('#ffb070', 0, 120, 1.2)];
netherLights[0].position.copy(N(-10, 30, 40)); netherLights[1].position.copy(N(20, 24, -10)); netherLights.forEach(l => scene.add(l));
const PADC = [-14, 12], pad = nw(makeSpawn(11), N(PADC[0], PADC[1]));
const LAV = [makeLava(9, 11), makeLava(11, 8)]; nethW.add(LAV[0]); LAV[0].position.copy(N(36, 7, .05)); nethW.add(LAV[1]); LAV[1].position.copy(N(-31, -26, .05));
const TW = [28, -4], tower = makeFireTower(12); nw(tower.root, N(TW[0], TW[1]));
const towerParts = tower.parts.map(m => ({ m, p: m.position.clone(), r: m.rotation.clone(), d: V(hash(m.id) - .5, hash(m.id * 1.7) * .8 + .4, hash(m.id * 2.3) - .5) }));
const FARM = [-28, -14]; nw(makeFarm(), N(FARM[0], FARM[1]));
const farmCubes = [[-3, -2], [2.5, 1.5], [-1, 2.5], [3, -2.5]].map(([x, z], i) => { const b = makeBuddy(.75); nethW.add(b); b.userData.home = N(FARM[0] + x, FARM[1] + z, PLATE); return b; });
const farmBalls = [...Array(5)].map((_, i) => { const f = makeFireball(.8); scene.add(f); return f; });
const FB_HOME = i => N(FARM[0] - 4 + i * 2, FARM[1] + (i % 2 ? -1.5 : 1.5), 5 + (i % 2) * 1.2);
const MAN = [22, 13]; nw(makeMansion(), N(MAN[0], MAN[1]));
const FORT = [0, -24], fort = makeNetherFort(); nw(fort.root, N(FORT[0], FORT[1])); fort.root.rotation.y = PI;
const gateLight = new THREE.PointLight('#ffd27a', 0, 50, 1.2); gateLight.position.copy(N(0, -18, 4)); scene.add(gateLight);
const LCH = [3, 17], launcher = makeLauncher(); launcher.root.position.copy(N(LCH[0], LCH[1])); scene.add(launcher.root);
const lParts = launcher.parts.map((m, i) => ({ m, p: m.position.clone(), k: i }));
const AIM = Math.atan2(TW[0] - LCH[0], TW[1] - LCH[1]);
// fireballs: three from the tower, one from the launcher, six held by the team
const towerBalls = T.fb.map(() => { const f = makeFireball(1.1); scene.add(f); return f; });
const FB_LAND = [[-6, 4], [-22, 2], [-9, 22]];
const shot = makeFireball(1.3); scene.add(shot);
const held = [...Array(6)].map(() => { const f = makeFireball(.75); scene.add(f); return f; });

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const OWNER2 = { skin: '#c68c5c', shirt: '#1f7a4a', shirt2: '#1f7a4a', pants: '#2a3a2a', crown: true, cape: '#1d4fa0', eyes: 'dots', belt: COL.yellow, beard: '#5a3a22' };
const toast = add(makeDragon()), snaky = add(makeSnake()), moo = add(makeMoo(.24));
const ricky = add(makeFig({ ...CAST.ricky, cape: '#f2cd37' }));
const rCrown = makeCrown(); rCrown.position.y = 2 + PLATE; ricky.head.add(rCrown);
const owner1 = add(makeFig(OWNER_RED)), owner2 = add(makeFig(OWNER2));
const steve = add(makeFig(CAST.steve)), spider = add(makeFig(CAST.spider)), iron = add(makeIron());
const gon = add(makeGon()), goku = add(makeGoku());
const buddy = makeBuddy(.8); scene.add(buddy);
const mguards = [0, 1, 2, 3].map(() => add(makeFig(MGUARD))), fguards = [0, 1, 2, 3].map(() => add(makeFig(FGUARD)));
// the crowd: lots of players packed inside the town walls
const SHIRTS = ['#e4231b', '#0a63d6', '#f2cd37', '#2fbf4a', '#ff7a1a', '#a83fd0', '#1f8f8a', '#f4f4f1', '#ff4f8b', '#6b4426', '#55595c', '#36aebf'];
const SKINS = ['#eac09b', '#c68c5c', '#8a5a3a', '#f0c8a0'];
const NCROWD = 24;
const crowd = [...Array(NCROWD)].map((_, i) => {
  const s = { skin: SKINS[i % 4], shirt: SHIRTS[i % 12], shirt2: SHIRTS[(i * 5 + 3) % 12], pants: ['#2a2d31', '#2f3f8f', '#5a3a22', '#3a3e43'][i % 4], eyes: 'dots', shoes: '#1b1b22' };
  if (i % 3 === 0) s.hair = ['#1d1a19', '#6b4426', '#f2cd37'][i % 3 === 0 ? (i / 3) % 3 : 0];
  else if (i % 3 === 1) s.beanie = SHIRTS[(i * 7) % 12];
  return add(makeFig(s));
});
const CROWD_AT = i => { const c = i % 6, r = Math.floor(i / 6); return [-11 + c * 4.4 + (r % 2) * 1.6 + (hash(i * 3.3) - .5) * 1.2, -7.2 + r * 3.6 + (hash(i * 5.1) - .5) * .8]; };
const ban = makeBan(); ban.visible = false; scene.add(ban);
const dz = makeStars(); dz.scale.setScalar(.6); scene.add(dz);
const aura = makeAura(); aura.material.color.set('#ffb52a'); scene.add(aura);
const gaura = makeAura(); gaura.material.color.set('#ffe14a'); scene.add(gaura);
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfetti(scene);
const partyL = ['#ff4f8b', '#5fd0ff', '#ffd23a'].map((c, i) => { const l = new THREE.PointLight(c, 0, 40, 1.4); l.position.set(-8 + i * 8, TOP + 11, 14); scene.add(l); return l; });

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const both = (p, t, k, h = .7) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * h; return p; };
const jumpPose = p => { p.armL = p.armR = [-2.5, .4]; p.legs = [.5, -.4]; return p; };
function arc(a, b, u, h = 3) { const e = ss(u); return { x: lerp(a[0], b[0], e), y: lerp(a[1], b[1], e) + Math.sin(u * PI) * h, z: lerp(a[2], b[2], e) }; }
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const popIn = (p, t, t0) => { const u = seg(t, t0, t0 + .4); if (u <= 0) return HIDE; if (u < 1) p.scale = Math.max(.001, eo(u)) * (p.scale ?? 1); return p; };
const walk = (p, t, k, amp = .6) => { const s = Math.sin(t * 12 + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
// a dance: four moves that change every beat-bar
function dance(p, t, k) {
  const m = Math.floor((t - T.danceGo) / 1.1 + k * 0) % 4, s = Math.sin(t * 8 + k * .7);
  if (m === 0) { p.armL = [-2.6 + s * .4, .4]; p.armR = [-2.6 - s * .4, .4]; p.y += Math.abs(Math.sin(t * 8)) * .7; }
  else if (m === 1) { p.armL = [-1.4, .9 + s * .3]; p.armR = [-1.4, .9 - s * .3]; p.roll = s * .15; p.legs = [s * .4, -s * .4]; }
  else if (m === 2) { p.ry = (p.ry || 0) + seg(t % 1.1, 0, 1.1) * PI * 2; p.armL = p.armR = [-2.9, .2]; }
  else { p.armR = [-2.9, .3]; p.armL = [-.3, .3]; p.lean = s * .12; p.y += Math.abs(Math.sin(t * 8 + 1)) * .5; }
  return p;
}
// Nether-relative pose
const NP = (x, z, ry = 0, y = 0) => { const v = N(x, z, y); return { x: v.x, y: v.y, z: v.z, ry }; };

// ——— the named brick figures ———
const TEAM = ['ricky', 'owner1', 'owner2', 'steve', 'spider', 'gon'];
const TABLE_AT = { ricky: [0, 9.8, 0], owner1: [-6.8, 15, PI / 2], owner2: [6.8, 15, -PI / 2], steve: [-4.6, 10.4, .5], spider: [4.6, 10.4, -.5], gon: [9.2, 11.4, -.8] };
const DANCE_AT = { ricky: -7.5, owner1: -4.5, owner2: -1.5, steve: 1.5, spider: 4.5, iron: 7.5 };
const PAD_AT = { ricky: [-14, 9], owner1: [-18.5, 11], owner2: [-9.5, 11], steve: [-16.5, 15], spider: [-11.5, 15], gon: [-21, 7.5] };
const FARM_AT = { ricky: [-26, -3.5], owner1: [-22, -3], owner2: [-18, -4], steve: [-30, -3], spider: [-14, -5], gon: [-34, -4.5] };
const LCH_AT = { ricky: [8, 12.5], owner1: [9, 16.5], owner2: [8.5, 20.5], steve: [11.5, 14.5], spider: [11.5, 19], gon: [6.5, 24] };
const PAD3_AT = { ricky: [-14, 6], owner1: [-17.5, 5], owner2: [-10.5, 5], steve: [-20.5, 6.5], spider: [-7.5, 6.5], gon: [-19, 15] };
const MAN_AT = { ricky: [4, 22], owner1: [7, 25], owner2: [1, 25.5], steve: [9.5, 21.5], spider: [-2, 21.5] };
const FORT_AT = { ricky: [-3, -2], owner1: [-6.5, -1], owner2: [3, -2], steve: [-10, 0], spider: [6.5, -1], gon: [0, -4.5] };
const GUARD_X = [15, 19, 23, 27], GUARD_Z = 24;
const FG_X = [-4.5, -1.5, 1.5, 4.5], FG_Z = -12.5;

function figPose(name, t) {
  const i = ['ricky', 'owner1', 'owner2', 'steve', 'spider', 'iron', 'gon'].indexOf(name);
  if (W_HOME(t)) {
    if (name === 'gon') {
      if (t < T.gon) return HIDE;
      const [x, z, ry] = TABLE_AT.gon; const p = popIn({ x, y: TOP, z, ry }, t, T.gon);
      if (p === HIDE) return p; if (t > T.gon + .6) both(p, t, 3, .6);
      return p;
    }
    if (name === 'iron' && t >= T.banGo + 2.6) return HIDE;
    // before the dance: owners at the table, the rest packed in the crowd
    if (t < T.dance) {
      if (['ricky', 'owner1', 'owner2'].includes(name)) {
        const [x, z, ry] = TABLE_AT[name]; const p = { x, y: TOP, z, ry, armL: [-.3, .2], armR: [-.3, .2] };
        if (t >= T.idea) { p.ry = faceTo(x, z, 0, 15) * .0 + ry; if (name === 'ricky' && inn(t, T.idea + .4, T.idea + 2.2)) { p.armR = [-2.9, .2]; p.y += hop(t, T.idea + .5, .4, .7); } if (inn(t, T.merge + 1.2, T.dance)) both(p, t, i, .5); }
        else { p.ry = name === 'ricky' ? PI : ry; p.look = Math.sin(t * .8 + i) * .3; }
        return p;
      }
      const at = { steve: [-3, 5.4], spider: [1.6, 5.2], iron: [6, 5.6] }[name];
      const p = { x: at[0] + Math.sin(t * 3 + i) * .3, y: TOP, z: at[1], ry: Math.sin(t * 2 + i) * .4 };
      if (inn(t, T.packed, T.idea)) { p.armL = p.armR = [-1.2, .9]; p.y += hop(t, T.packed + (i % 3) * .5, .4, .5); }
      return p;
    }
    // the dance
    if (t < T.day1) {
      const x = DANCE_AT[name]; if (x == null) return HIDE;
      let p = { x, y: TOP, z: 14.5, ry: 0 };
      if (t >= T.danceGo) dance(p, t, i); else { p.armL = p.armR = [-.4, .3]; p.y += hop(t, T.dance + 1 + i * .15, .4, .5); }
      if (name === 'iron') {
        if (t >= T.ban - .3) { p = { x, y: TOP, z: 14.5, ry: 0, armL: [-.4, .6], armR: [-.4, .6] }; p.look = Math.sin(t * 6) * .4; }
        if (t >= T.banGo) { const u = seg(t, T.banGo, T.banGo + 2.4); p.y = TOP + u * u * 70; p.x = x + u * 18; p.z = 14.5 - u * 30; p.ry = -.6; p.lean = -.5; p.armL = p.armR = [-.2, .3]; p.legs = [.3, .3]; }
        return p;
      }
      if (['ricky', 'owner1', 'owner2'].includes(name) && t >= T.suspect) {
        p = { x, y: TOP, z: 14.5, ry: faceTo(x, 14.5, 7.5, 16), armL: [-.4, .2], armR: [-.4, .2], nod: .1 };
        if (inn(t, T.badGuy, T.ban)) { p.armR = [-1.5, -.1]; p.lean = .08; }
        if (t >= T.ban - .4) { p.armR = [-1.6, 0]; p.armL = [-1.6, 0]; }
        if (t >= T.banGo + .5) { p.ry = 0; p.armR = [-2.8 + Math.sin(t * 9) * .2, .3]; p.armL = [-.3, .3]; p.look = .4; }
      }
      if (['steve', 'spider'].includes(name) && t >= T.ban) { p = { x, y: TOP, z: 14.5, ry: faceTo(x, 14.5, 9, 14), armL: [-.6, .6], armR: [-.6, .6] }; if (t > T.banGo + .5) { p.ry = .5; p.look = .3; p.armR = [-2.4, .3]; } }
      return p;
    }
    // day one: planning around the table
    const at = TABLE_AT[name]; if (!at) return HIDE;
    const [x, z, ry] = at; const p = { x, y: TOP, z, ry, armL: [-.4, .2], armR: [-.4, .2] };
    if (name === 'steve' && inn(t, T.steve, T.card1 + 4)) { p.armR = [-2.8, .2]; p.y += hop(t, T.steve + .1, .4, .7); p.ry = .2; p.look = Math.sin(t * 3) * .2; }
    if (name === 'owner2' && inn(t, T.miners, T.miners + 4)) { p.armL = [-2.8, -.1]; p.y += hop(t, T.miners + .1, .4, .7); }
    if (inn(t, T.tooStrong, T.tooStrong + 1.6) || inn(t, T.tooSmall, T.tooSmall + 1.4)) { p.armL = p.armR = [-.7, .7]; p.nod = .25; p.look = Math.sin(t * 7) * .5; }
    if (inn(t, T.perfect, T.gon)) both(p, t, i, .7);
    if (t >= T.gon + .5 && name !== 'gon') { p.ry = faceTo(x, z, TABLE_AT.gon[0], TABLE_AT.gon[1]); if (t > T.gon + 1.4) both(p, t, i, .4); }
    return p;
  }
  // ——— the Nether ———
  if (name === 'iron') return HIDE;
  if (name === 'gon' || TEAM.includes(name)) {
    if (t < T.farm) { // day two on the giant spawn pad
      const [x, z] = PAD_AT[name]; const p = NP(x, z, faceTo(x, z, TW[0], TW[1]) * .5, pad.userData.top);
      const arrive = T.nether + .6 + TEAM.indexOf(name) * .2; const pp = popIn(p, t, arrive); if (pp === HIDE) return pp;
      if (inn(t, T.bigPad, T.bigPad + 2)) both(p, t, i, .5);
      if (t >= T.tower) { p.ry = faceTo(x, z, TW[0], TW[1]); if (inn(t, T.fb[0] + .5, T.farm)) { p.look = Math.sin(t * 2 + i) * .2; p.armL = [-.2, .3]; p.armR = [-.2, .3]; } }
      return p;
    }
    if (t < T.inv) { // at the farm, grabbing fireballs
      const [x, z] = FARM_AT[name]; const p = NP(x, z, faceTo(x, z, FARM[0], FARM[1]));
      if (inn(t, T.farm + 1.5, T.farm + 4)) { p.armR = [-2.2, -.2]; }
      const k = TEAM.indexOf(name), tg = T.grab + .5 + k * .35;
      if (t >= tg) { p.armL = p.armR = [-1.4, .35]; if (t >= tg + .5) { p.armL = p.armR = [-2.9, .25]; p.y += hop(t, tg + .5, .4, .6); p.ry = 0; } }
      return p;
    }
    if (t < T.join) { // building and firing the launcher
      const [x, z] = LCH_AT[name]; const p = NP(x, z, faceTo(x, z, LCH[0], LCH[1]));
      if (t >= T.aim) p.ry = faceTo(x, z, TW[0], TW[1]);
      if (inn(t, T.build, T.built)) { const s = Math.sin(t * 10 + i); p.armR = [-1.6 + s * .8, .2]; }
      if (t >= T.built && t < T.aim) both(p, t, i, .5);
      if (inn(t, T.aim + .8, T.fire)) { p.armL = p.armR = [-.6, .2]; p.lean = .1; }
      if (t >= T.towerBoom) both(p, t, i, .8);
      return p;
    }
    if (t < T.mansion) { // day three: everyone on the pad
      const [x, z] = PAD3_AT[name]; const p = NP(x, z, 0, pad.userData.top);
      if (name === 'gon') { const pp = popIn(p, t, T.joins[0]); if (pp === HIDE) return pp; if (t > T.joins[0] + .4) both(p, t, 3, .8); return p; }
      p.armL = p.armR = [-.4, .3]; if (t >= T.joins[3] + .6) both(p, t, i, .6);
      return p;
    }
    if (t < T.fort) { // the mansion
      if (name === 'gon') { const gi = 3, gx = GUARD_X[gi], p = NP(gx, GUARD_Z + 4.2, PI); const h = T.hits[gi]; if (inn(t, h - .3, h + .4)) { p.z -= Math.sin(seg(t, h - .3, h + .4) * PI) * 1.6; p.legs = [-1.4, .2]; p.lean = -.2; } else walk(p, t * .2, 1, .15); if (t > h + .6) both(p, t, 2, .6); return p; }
      const [x, z] = MAN_AT[name]; const p = NP(x, z, faceTo(x, z, 20, 22));
      both(p, t, i, .5); return p;
    }
    if (t < T.gate) { // the fortress gate, and Goku
      const [x, z] = FORT_AT[name]; const p = NP(x, z, PI);
      if (name === 'gon') {
        if (t >= T.gonRun) { const u = seg(t, T.gonRun, T.kick - .1); p.z = N(0, lerp(z, -9.8, ss(u))).z; if (u < 1) walk(p, t, 0, .9); }
        if (inn(t, T.kick - .1, T.kick + .5)) { p.legs = [-1.6, .3]; p.lean = -.25; p.armL = [-1.2, .6]; p.armR = [.6, .3]; }
        if (t >= T.kick + .9) { p.ry = 0; both(p, t, 1, .6); }
        if (t >= T.goku) p.ry = faceTo(x, -9.8, 11, -7);
        return p;
      }
      p.armL = p.armR = [-.3, .3];
      if (inn(t, T.kick + .4, T.goku)) both(p, t, i, .6);
      if (t >= T.goku + .5) { p.ry = faceTo(x, z, 11, -7); p.look = .2; }
      if (t >= T.gokuLand + .3) both(p, t, i, .5);
      return p;
    }
    // the gate opens
    const [x, z] = FORT_AT[name]; const p = NP(x, name === 'gon' ? -9.8 : z, PI);
    if (t >= T.gateOpen + .5) { p.armL = p.armR = [-.6, .6]; p.lean = -.05; }
    return p;
  }
  return HIDE;
}
// —— the crowd ——
function crowdPose(i, t) {
  if (W_HOME(t)) {
    const [x, z] = CROWD_AT(i);
    const p = { x: x + Math.sin(t * 2.3 + i) * .35, y: TOP, z: z + Math.cos(t * 1.9 + i * 2) * .25, ry: (hash(i * 9.1) - .5) * 2.4 };
    if (inn(t, T.packed, T.idea)) { p.y += hop(t, T.packed + hash(i) * 1.8, .4, .7); p.armL = [-1.3, .8]; p.armR = [-1.3, .8]; p.ry += Math.sin(t * 5 + i) * .5; }
    if (inn(t, T.danceGo, T.day1)) { p.ry = 0; dance(p, t + i * .1, i); }
    return p;
  }
  // day three: half the crowd jumps onto the pad
  if (i >= 12 || !inn(t, T.join, T.mansion)) return HIDE;
  const c = i % 6, r = Math.floor(i / 6), x = -21 + c * 3.4 + r * 1.5, z = 11 + r * 4;
  const p = popIn(NP(x, z, (hash(i) - .5) * .8, pad.userData.top), t, T.crowdIn + i * .1); if (p === HIDE) return p;
  if (t > T.crowdIn + i * .1 + .4) both(p, t, i, .5);
  return p;
}
// —— the guards ——
function mguardPose(k, t) {
  if (!inn(t, T.mansion, T.fort)) return HIDE;
  const p = NP(GUARD_X[k], GUARD_Z, 0); const h = T.hits[k];
  p.armL = p.armR = [-.4, .2]; p.legs = [0, 0]; p.y += Math.abs(Math.sin(t * 4 + k)) * .1;
  if (t >= h) { const u = seg(t, h, h + 1.1); if (u >= 1) return HIDE; p.z -= u * 9; p.y += Math.sin(u * PI * .7) * 9; p.x += (k - 1.5) * u * 3; p.lean = -u * 6; p.roll = u * 3; jumpPose(p); }
  return p;
}
function fguardPose(k, t) {
  if (!inn(t, T.fort, T.gate + 2)) return HIDE;
  const p = NP(FG_X[k], FG_Z, 0); p.armL = p.armR = [-.3, .2];
  if (inn(t, T.fort + 1, T.kick)) { p.armL = p.armR = [-1.55, .55]; }
  if (t >= T.kick) { const u = seg(t, T.kick + k * .06, T.kick + 1.4 + k * .06); if (u >= 1) return HIDE; p.z -= u * 26; p.y += Math.sin(u * PI * .8) * 14; p.x += (k - 1.5) * u * 5; p.lean = -u * 7; p.roll = (k - 1.5) * u * 2; jumpPose(p); }
  return p;
}
// —— Goku and his Nether buddy ——
function gokuPose(t) {
  if (t < T.goku) return HIDE;
  const p = NP(11, -7, .3);
  if (t < T.gokuLand) { const u = seg(t, T.goku, T.gokuLand); p.y += (1 - ss(u)) * 34; p.x += (1 - ss(u)) * 8; p.armL = [-.3, .5]; p.armR = [-.3, .5]; p.legs = [.4, -.2]; }
  if (inn(t, T.gokuLand, T.gokuPose)) { p.armL = [-1.2, .6]; p.armR = [-1.2, .6]; p.legs = [.3, -.3]; p.bob = -.3 * (1 - seg(t, T.gokuLand, T.gokuLand + .5)); }
  if (t >= T.gokuPose) { p.ry = .6; p.armR = [-2.9, .1]; p.armL = [-1.1, .9]; p.legs = [.35, -.35]; p.y += hop(t, T.gokuPose + .1, .4, .8); }
  if (t >= T.gate) { p.ry = PI + .3; p.armL = p.armR = [-.5, .5]; p.y = N(0, 0).y; }
  return p;
}
function buddyPos(t) {
  if (t < T.goku + .8) return null;
  const u = seg(t, T.goku + .8, T.gokuLand + .4);
  const x = lerp(22, 14.2, u), z = -5.5;
  const y = Math.abs(Math.sin((t - T.goku) * 7)) * (u < 1 ? 1.6 : .5);
  return { p: N(x, z, y), sq: 1 - .15 * Math.cos((t - T.goku) * 14) };
}
// —— Mr. Toast, Snaky and Mr. Moo Moo (day three only) ——
const FR = { toast: 1, snaky: 2, moo: 3 };
const PAD3_FR = { toast: [-14, 15.5], snaky: [-8.5, 14.5], moo: [-19.5, 12] };
const MAN_FR = { toast: [GUARD_X[1], GUARD_Z + 4.6], snaky: [GUARD_X[2], GUARD_Z + 4.6], moo: [GUARD_X[0], GUARD_Z + 4.4] };
const MAN_HIT = { moo: 0, toast: 1, snaky: 2 };
const FORT_FR = { toast: [-9.5, 3], snaky: [9.5, 2.5], moo: [-1, 2.8] };
function friendBase(who, t) {
  if (!W_NETH(t) || t < T.join) return HIDE;
  const k = FR[who];
  if (t < T.mansion) {
    const [x, z] = PAD3_FR[who]; const p = popIn(NP(x, z, 0, pad.userData.top), t, T.joins[k]); if (p === HIDE) return p;
    p.cheer = t > T.joins[k] + .5; return p;
  }
  if (t < T.fort) {
    const [x, z] = MAN_FR[who]; const p = NP(x, z, PI); const h = T.hits[MAN_HIT[who]];
    p.attack = inn(t, h - .35, h + .3) ? Math.sin(seg(t, h - .35, h + .3) * PI) : 0; p.z -= p.attack * 1.4; p.cheer = t > h + .5; return p;
  }
  const [x, z] = FORT_FR[who]; const p = NP(x, z, PI);
  p.cheer = inn(t, T.kick + .4, T.goku) || inn(t, T.gokuLand + .3, T.gate);
  if (t >= T.goku + .5 && t < T.gate) p.ry = faceTo(x, z, 11, -7);
  return p;
}
function toastPose(t) {
  const p = friendBase('toast', t); if (p === HIDE) return p;
  if (p.attack) { p.armR = [-1.7, 0]; p.armL = [-1.2, .2]; }
  if (p.cheer) { p.armL = [-2.7 + Math.sin(t * 9) * .3, .4]; p.armR = [-1.9, .15]; p.y += Math.abs(Math.sin(t * 6.5)) * .9; p.flap = .5 + .5 * Math.sin(t * 12); }
  return p;
}
function snakyPose(t) {
  const p = friendBase('snaky', t); if (p === HIDE) return p;
  Object.assign(p, { rise: .7, wiggle: .6, phase: t * 1.6, tongue: Math.floor(t * 4) % 5 === 0, coil: .5 });
  if (p.attack) { p.lunge = p.attack * 2.8; p.rise = 1; p.coil = .3; }
  if (p.cheer) { p.rise = .9 + Math.abs(Math.sin(t * 6)) * .35; p.wiggle = 1.3; p.phase = t * 7; p.tongue = true; }
  return p;
}
function mooPose(t) {
  const p = friendBase('moo', t); if (p === HIDE) return p;
  if (p.attack) { p.lean = .35 * p.attack; }
  if (p.cheer) { p.y += Math.abs(Math.sin(t * 6.5 + 2)) * 1.0; p.roll = Math.sin(t * 6) * .12; }
  return p;
}

// ============ state ============
function state(t0) {
  const t = q(t0), st = shotAt(t0);
  const home = W_HOME(t0), neth = W_NETH(t0);
  set.town.visible = home; nethW.visible = neth; nsky.visible = neth; launcher.root.visible = neth && t0 >= T.build && t0 < T.mansion;
  table.root.visible = TABLE_ON(t0);
  netherLights[0].intensity = neth ? 650 : 0; netherLights[1].intensity = neth ? 380 : 0;
  setDusk(set, scene, neth ? .8 : 0);
  partyL.forEach((l, i) => l.intensity = inn(t0, T.danceGo, T.ban) ? (Math.floor(t0 * 3 + i) % 3 === 0 ? 260 : 70) : 0);
  // figures
  const F = { ricky, owner1, owner2, steve, spider, iron, gon };
  Object.entries(F).forEach(([k, f], i) => { const p = figPose(k, t); f.pose({ ...p, blink: p.blink ?? blink(t, i + 3) }); });
  crowd.forEach((f, i) => { const p = crowdPose(i, t); f.pose({ ...p, blink: blink(t, i + 20) }); });
  mguards.forEach((f, k) => f.pose(mguardPose(k, t))); fguards.forEach((f, k) => f.pose(fguardPose(k, t)));
  const gp = gokuPose(t); goku.pose({ ...gp, blink: blink(t, 40) });
  const bp = buddyPos(t); buddy.visible = !!bp && neth; if (bp) { buddy.position.copy(bp.p); buddy.scale.set(.8, .8 * bp.sq, .8); buddy.rotation.y = t >= T.gate ? PI : -.6; }
  const tp = toastPose(t); toast.pose({ ...tp, blink: tp.blink ?? blink(t, 0) });
  const sp = snakyPose(t); snaky.pose({ ...sp, blink: sp.blink ?? blink(t, 1) });
  moo.pose(mooPose(t));
  // ban ring over Iron Man
  ban.visible = home && inn(t0, T.ban, T.banGo + .8);
  if (ban.visible) { ban.position.copy(iron.root.position).add(V(0, 10.5, 0)); const u = seg(t0, T.ban, T.ban + .3); ban.scale.setScalar(eo(u) * 1.1 + .001); ban.rotation.y = 0; }
  // Nether: lava flow, farm cubes and fireballs
  LAV.forEach((l, i) => { l.userData.tex.offset.set(t0 * .02 * (i ? -1 : 1), t0 * .015); });
  farmCubes.forEach((b, i) => { b.position.copy(b.userData.home); b.position.y += Math.abs(Math.sin(t0 * 3 + i * 1.7)) * 1.4; b.rotation.y = t0 * .5 + i; });
  tower.fire.scale.setScalar(1 + .15 * Math.sin(t0 * 9)); tower.light.intensity = neth && t0 < T.towerBoom ? 140 : 0;
  // tower fireballs fly at the pad
  towerBalls.forEach((f, k) => {
    const t1 = T.fb[k], u = seg(t0, t1, t1 + .9); f.visible = neth && u > 0 && u < 1;
    if (!f.visible) return; const a = N(TW[0], TW[1], tower.root.userData.top), b = N(FB_LAND[k][0], FB_LAND[k][1], .8);
    f.position.copy(a.lerp(b, u)); f.position.y += Math.sin(u * PI) * 6; f.rotation.set(t0 * 5, t0 * 4, 0);
  });
  // farm fireballs: bob in the farm, then fly into the team's hands
  farmBalls.forEach((f, i) => {
    f.visible = neth && t0 < T.grab + .5 + i * .35; const h = FB_HOME(i);
    f.position.copy(h); f.position.y += Math.sin(t0 * 2 + i) * .4; f.rotation.set(t0 * 2 + i, t0 * 3, 0);
  });
  held.forEach((f, k) => {
    const name = TEAM[k], fig = F[name], tg = T.grab + .5 + k * .35;
    f.visible = false; if (!neth || t0 < tg || t0 >= T.build + .6 + k * .3) return;
    fig.root.updateMatrixWorld(true);
    const hand = fig.arms[0].hand.getWorldPosition(V()).add(fig.arms[1].hand.getWorldPosition(V())).multiplyScalar(.5).add(V(0, 1.0, 0));
    const u = seg(t0, tg, tg + .5), from = FB_HOME(k % 5);
    f.visible = true;
    if (t0 >= T.inv) { const v = seg(t0, T.build + k * .3, T.build + .6 + k * .3); const tip = N(LCH[0], LCH[1], 4); const s = LCH_AT[name]; f.position.copy(N(s[0], s[1], 7.5)).lerp(tip, ss(v)); f.position.y += Math.sin(v * PI) * 4; }
    else f.position.copy(u < 1 ? from.lerp(hand, ss(u)).add(V(0, Math.sin(u * PI) * 3, 0)) : hand);
    f.rotation.set(t0 * 3, t0 * 2 + k, 0);
  });
  // the launcher: bricks drop in, the turret turns, it fires
  lParts.forEach(({ m, p, k }) => { const u = seg(t0, T.build + k * .18, T.build + .5 + k * .18); m.position.copy(p); m.position.y += (1 - ss(u)) * 14; m.visible = u > 0; });
  launcher.turret.rotation.y = lerp(0, AIM, ss(seg(t0, T.aim + .2, T.aim + 1.4)));
  launcher.tilt.rotation.x = lerp(0, -.35, ss(seg(t0, T.aim + 1, T.aim + 1.8))) + (inn(t0, T.fire, T.fire + .3) ? .12 : 0);
  shot.visible = neth && inn(t0, T.fire, T.towerBoom);
  if (shot.visible) { launcher.root.updateMatrixWorld(true); const a = launcher.tip.getWorldPosition(V()), b = N(TW[0], TW[1], 9); const u = seg(t0, T.fire, T.towerBoom); shot.position.copy(a.lerp(b, u)); shot.position.y += Math.sin(u * PI) * 5; shot.rotation.set(t0 * 6, t0 * 5, 0); }
  // the tower explodes
  towerParts.forEach(({ m, p, r, d }) => { m.position.copy(p); m.rotation.copy(r); if (t0 >= T.towerBoom) { const u = t0 - T.towerBoom; m.position.add(d.clone().multiplyScalar(u * 18)); m.position.y -= u * u * 9; m.rotation.x += u * 4 * d.x; m.rotation.z += u * 4 * d.z; m.visible = u < 2.5; } else m.visible = true; });
  tower.fire.visible = t0 < T.towerBoom;
  // pad rings pulse
  pad.userData.ring.emissiveIntensity = 1.6 + .8 * Math.sin(t0 * 4) + (inn(t0, T.bigPad, T.bigPad + 2) || inn(t0, T.join, T.mansion) ? 1.2 : 0);
  // the gate opens
  const go = ss(seg(t0, T.gateOpen, T.gateOpen + 2.2));
  fort.doors.forEach((d, i) => d.rotation.y = (i ? -1 : 1) * go * 1.6);
  gateLight.intensity = neth ? go * 250 : 0;
  // auras
  aura.visible = false; gaura.visible = false;
  if (neth && inn(t0, T.goku, T.gate)) { gaura.visible = true; gaura.position.copy(goku.root.position).add(V(0, -.5, 0)); gaura.scale.set(1.5, 1.1, 1.5); gaura.material.opacity = (t0 >= T.gokuPose ? .16 : .1) + .05 * Math.sin(t0 * 10); }
  dz.visible = false;
  confetti.update(t0, T.perfect, home && inn(t0, T.perfect, T.nether));
  puffs.update(t);
  return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  pf(T.ban, V(7.5, TOP + 10, 14.5), 14, '#ff6a6a', 1.2); pf(T.banGo, V(7.5, TOP + 1, 14.5), 22, '#e8e8e8', 1.6);
  pf(T.gon, V(TABLE_AT.gon[0], TOP + 3, TABLE_AT.gon[1]), 22, '#7dff7a', 1.6);
  TEAM.forEach((n, k) => pf(T.nether + .6 + k * .2, N(PAD_AT[n][0], PAD_AT[n][1], 2), 10, '#c06bff', 1));
  T.fb.forEach((t1, k) => pf(t1 + .9, N(FB_LAND[k][0], FB_LAND[k][1], 1), 18, '#ff8a2a', 1.4));
  pf(T.towerBoom, N(TW[0], TW[1], 10), 30, '#ff8a2a', 3); pf(T.towerBoom + .2, N(TW[0], TW[1], 4), 24, '#3a0f0d', 2.4);
  pf(T.built, N(LCH[0], LCH[1], 3), 18, '#ffd23a', 1.4); pf(T.fire, N(LCH[0] + 3, LCH[1] - 2, 4), 14, '#ff8a2a', 1);
  [T.joins[0], T.joins[1], T.joins[2], T.joins[3]].forEach((jt, k) => { const at = k === 0 ? PAD3_AT.gon : PAD3_FR[['', 'moo', 'toast', 'snaky'][k]]; pf(jt, N(at[0], at[1], 3), 18, '#c06bff', 1.4); });
  for (let i = 0; i < 12; i++) pf(T.crowdIn + i * .1, N(-21 + (i % 6) * 3.4 + Math.floor(i / 6) * 1.5, 11 + Math.floor(i / 6) * 4, 2), 6, '#c06bff', .7);
  T.hits.forEach((h, k) => pf(h, N(GUARD_X[k], GUARD_Z, 4), 14, '#ffd23a', 1.1));
  pf(T.kick, N(0, FG_Z, 3), 26, '#ffd23a', 2);
  pf(T.gokuLand, N(11, -7, 1), 30, '#ffe14a', 2.2);
  pf(T.gateOpen + .4, N(0, -16, 3), 20, '#ffd27a', 2);
}

// ============ camera ============
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 40, focus = null, aper = 300, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  switch (name) {
    case 'open': { const w = eio(seg(t, .5, 7.8)); pos = V(0, 46, 82).lerp(V(0, 27, 52), w); look = V(0, 3, 0); fov = 42; focus = V(0, 3, 4); aper = 60; span = 55; break; }
    case 'crowd': pos = L(V(6, 21, 28), V(5, 19.5, 25)); look = V(0, 3, -2); fov = 46; focus = V(0, 3, -1); aper = 100; span = 40; shake = inn(t, T.packed, T.idea) ? .12 : 0; break;
    case 'idea': pos = L(V(-6, 17, 45), V(-5, 16, 42)); look = V(5, 4, 12); fov = 44; focus = V(0, 4, 13); aper = 140; span = 40; break;
    case 'dance': pos = L(V(0, 12, 38), V(0, 11, 35)); look = V(0, 4.5, 12); fov = 44; focus = V(0, 4, 14.5); aper = 120; span = 40; break;
    case 'suspect': pos = L(V(-9, 12, 39), V(-8, 11.5, 37)); look = V(3, 4.5, 14); fov = 44; focus = V(4, 4, 14.5); aper = 160; span = 35; break;
    case 'ban': { const w = ss(seg(t, T.banGo, T.banGo + 2)); pos = V(3, 10, 33).lerp(V(4, 13, 38), w); look = V(7, 6, 14).lerp(V(10, 20, 2), w); fov = 46; focus = V(7.5, 5, 14.5); aper = 120; span = 45; shake = inn(t, T.banGo, T.banGo + .5) ? .2 : 0; break; }
    case 'day1': pos = L(V(0, 20, 42), V(0, 18, 39)); look = V(0, 3, 12); fov = 44; focus = V(0, 3, 14); aper = 100; span = 40; break;
    case 'steve': pos = L(V(-3, 13, 36), V(-2.5, 12.5, 34)); look = V(7, 4.5, 12); fov = 44; focus = V(-1, 4, 12); aper = 140; span = 40; break;
    case 'miners': pos = L(V(-2, 13, 36), V(-1.5, 12.5, 34)); look = V(8, 4.5, 12); fov = 44; focus = V(2, 4, 13); aper = 140; span = 40; break;
    case 'pick': pos = L(V(-3, 14, 37), V(-2, 13, 34)); look = V(7, 4.5, 12); fov = 44; focus = V(0, 4, 12); aper = 140; span = 40; shake = inn(t, T.perfect, T.perfect + .3) ? .15 : 0; break;
    case 'gon': pos = L(V(16, 11, 31), V(15, 10, 29)); look = V(6, 4.5, 12); fov = 44; focus = V(9, 4, 11.5); aper = 140; span = 40; break;
    case 'netherOpen': { const w = eio(seg(t, t0, t0 + 6)); pos = Nc(14, 58, 96).lerp(Nc(-6, 26, 52), w); look = Nc(-6, 0, 4).lerp(Nc(-12, 2, 10), w); fov = 46; focus = Nc(-14, 3, 12); aper = 50; span = 80; break; }
    case 'tower': pos = L(Nc(-26, 15, 42), Nc(-24, 15, 40)); look = Nc(8, 7, 2); fov = 50; focus = Nc(-14, 4, 12); aper = 60; span = 70; shake = T.fb.some(f => inn(t, f + .85, f + 1.2)) ? .18 : 0; break;
    case 'farm': pos = L(Nc(-8, 21, 6), Nc(-9, 20, 5)); look = Nc(-27, 1, -13); fov = 46; focus = Nc(-26, 3, -10); aper = 80; span = 50; break;
    case 'grab': pos = L(Nc(-22, 9, 14), Nc(-23, 9.5, 13)); look = Nc(-23, 5, -5); fov = 48; focus = Nc(-23, 4, -4); aper = 120; span = 45; break;
    case 'build': pos = L(Nc(-9, 14, 40), Nc(-8, 13, 37)); look = Nc(5, 3, 17); fov = 46; focus = Nc(1, 3, 17); aper = 120; span = 45; break;
    case 'aim': pos = L(Nc(-16, 11, 34), Nc(-15, 11.5, 33)); look = Nc(14, 6, 4); fov = 50; focus = Nc(3, 4, 17); aper = 60; span = 70; shake = inn(t, T.fire, T.fire + .3) ? .2 : inn(t, T.towerBoom, T.towerBoom + .5) ? .35 : 0; break;
    case 'join': pos = L(Nc(-14, 17, 46), Nc(-14, 15, 42)); look = Nc(-14, 3, 11); fov = 48; focus = Nc(-14, 3, 11); aper = 80; span = 50; break;
    case 'mansion': pos = L(Nc(6, 22, 52), Nc(8, 21, 49)); look = Nc(19, 4, 22); fov = 46; focus = Nc(19, 4, 24); aper = 100; span = 50; shake = T.hits.some(h => inn(t, h, h + .25)) ? .15 : 0; break;
    case 'fortGate': pos = L(Nc(0, 23, 26), Nc(0, 22, 23)); look = Nc(0, 3, -10); fov = 46; focus = Nc(0, 4, -8); aper = 80; span = 50; break;
    case 'gonKick': pos = L(Nc(15, 9, -3), Nc(14.5, 9, -3.5)); look = Nc(0, 4, -11); fov = 46; focus = Nc(0, 4, -10); aper = 140; span = 40; shake = inn(t, T.kick, T.kick + .35) ? .3 : 0; break;
    case 'gokuArrive': pos = L(Nc(-2, 20, 27), Nc(-1, 19, 25)); look = Nc(9, 9, -6).lerp(Nc(10, 5, -6), ss(seg(t, T.goku, T.gokuLand))); fov = 48; focus = Nc(11, 5, -7); aper = 80; span = 45; shake = inn(t, T.gokuLand, T.gokuLand + .4) ? .3 : 0; break;
    case 'goku': pos = L(Nc(20.5, 8, 7), Nc(19.5, 7.5, 5.5)); look = Nc(11.5, 4.8, -7); fov = 44; focus = Nc(11.5, 4.5, -7); aper = 180; span = 35; break;
    default: { const e = name === 'endcard' ? 1 : eio(seg(t, T.gate, T.cont)); pos = Nc(0, 15, 32).lerp(Nc(0, 13.5, 24), e); look = Nc(0, 4, -14); fov = 46; focus = Nc(0, 4, -4); aper = 90; span = 50; }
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
// a little server icon: a globe of bricks
function serverIcon(x, y, r, col) {
  g.save(); g.translate(x, y); g.fillStyle = col; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = r * .08; g.beginPath(); g.ellipse(0, 0, r * .45, r, 0, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(-r, 0); g.lineTo(r, 0); g.stroke(); g.beginPath(); g.ellipse(0, 0, r, r * .4, 0, 0, 7); g.stroke();
  g.lineWidth = r * .1; g.strokeStyle = '#fff'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.restore();
}
// a server stat card on the right of the screen
function serverCard(t, t0, t1, title, col, rows, verdict, vt, vcol) {
  if (!inn(t, t0, t1)) return;
  const u = seg(q(t), t0, t0 + .35), a = 1 - seg(t, t1 - .35, t1), dx = (1 - eo(u)) * 700;
  const x = 1060 + dx, y = 150, w = 780, h = 600;
  g.save(); g.globalAlpha = a;
  g.fillStyle = 'rgba(18,20,26,.86)'; g.beginPath(); g.roundRect(x, y, w, h, 36); g.fill(); g.lineWidth = 8; g.strokeStyle = col; g.stroke();
  serverIcon(x + 100, y + 100, 56, col);
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = '700 58px Fredoka'; g.fillText(title, x + 186, y + 84);
  g.fillStyle = '#f2cd37'; g.font = '600 32px Fredoka'; g.fillText('SERVER', x + 188, y + 136);
  rows.forEach(([label, n], r) => {
    const ry = y + 230 + r * 92, s = seg(t, t0 + .4 + r * .35, t0 + .7 + r * .35);
    g.fillStyle = '#fff'; g.font = '600 42px Fredoka'; g.globalAlpha = a * clamp(s * 2, 0, 1); g.fillText(label, x + 50, ry);
    for (let k = 0; k < 5; k++) { const on = k < n && s * 5 > k; g.fillStyle = on ? col : 'rgba(255,255,255,.14)'; g.beginPath(); g.roundRect(x + 330 + k * 82, ry - 28, 68, 56, 10); g.fill(); if (on) { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 340 + k * 82, ry - 22, 22, 8); } }
    g.globalAlpha = a;
  });
  if (t >= vt) {
    const v = seg(q(t), vt, vt + .2), s = v < 1 ? 2 - v : 1;
    g.save(); g.translate(x + w / 2, y + h - 22); g.rotate(-.08); g.scale(s, s);
    g.font = '700 64px Fredoka'; const tw = g.measureText(verdict).width + 70;
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-tw / 2, -50, tw, 100, 24); g.fill(); g.lineWidth = 9; g.strokeStyle = vcol; g.stroke();
    g.fillStyle = vcol; g.textAlign = 'center'; g.fillText(verdict, 0, 4); g.restore();
  }
  g.restore();
}
// our server + a new server = a bigger world
function mergeCard(t) {
  const t0 = T.idea + .4, t1 = T.dance - .2; if (!inn(t, t0, t1)) return;
  const a = seg(t, t0, t0 + .3) * (1 - seg(t, t1 - .35, t1));
  const cx = 1440, cy = 380, m = ss(seg(t, T.merge, T.merge + 1.2));
  g.save(); g.globalAlpha = a;
  g.fillStyle = 'rgba(18,20,26,.8)'; g.beginPath(); g.roundRect(cx - 420, cy - 250, 840, 520, 36); g.fill();
  const lx = lerp(cx - 200, cx - 50, m), rx = lerp(cx + 200, cx + 50, m), rr = 90;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (m < 1) { serverIcon(lx, cy - 20, rr, '#2f9fe0'); serverIcon(rx, cy - 20, rr * seg(t, t0 + .6, t0 + 1), '#e4731b'); g.fillStyle = '#fff'; g.font = '700 80px Fredoka'; g.globalAlpha = a * (1 - m); g.fillText('+', cx, cy - 20); g.globalAlpha = a; }
  if (m > .75) { serverIcon(cx, cy - 20, rr * (1.2 + .4 * seg(m, .75, 1)), '#2fbf4a'); }
  g.font = '600 36px Fredoka'; g.fillStyle = '#fff';
  if (m < .5) { g.fillText('OUR SERVER', cx - 190, cy + 150); g.fillText('NEW SERVER', cx + 190, cy + 150); }
  else { g.fillStyle = '#7dff7a'; g.font = '700 58px Fredoka'; g.fillText('BIGGER WORLD!', cx, cy + 190); }
  g.restore();
}
// a small 2D question tag over Iron Man
function badTag(t) {
  if (!inn(t, T.badGuy, T.ban + .2)) return;
  const [x, y] = proj(iron.root.position.clone().add(V(0, 10.2, 0))), u = seg(q(t), T.badGuy, T.badGuy + .25), a = 1 - seg(t, T.ban, T.ban + .2);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(eo(u), eo(u)); g.font = '700 50px Fredoka'; const w = g.measureText('BAD GUY?').width + 60;
  g.fillStyle = '#e4231b'; g.beginPath(); g.roundRect(-w / 2, -42, w, 84, 42); g.fill(); g.lineWidth = 5; g.strokeStyle = '#fff'; g.stroke();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BAD GUY?', 0, 3); g.restore();
}
function dayBadge(t) {
  const d = inn(t, T.day1, T.nether) ? 1 : inn(t, T.nether, T.inv) ? 2 : t >= T.inv && t < T.end ? 3 : 0; if (!d) return;
  const t0 = [0, T.day1, T.nether, T.inv][d]; if (t < t0 + 3.3) return;
  const a = seg(t, t0 + 3.3, t0 + 3.7);
  g.save(); g.globalAlpha = a * .95; const x = 60, y = 50;
  g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x, y, 150, 150, 22); g.fill();
  g.fillStyle = '#e4231b'; g.beginPath(); g.roundRect(x, y, 150, 46, [22, 22, 0, 0]); g.fill();
  g.fillStyle = '#fff'; g.font = '700 32px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DAY', x + 75, y + 25);
  g.fillStyle = '#1b1b22'; g.font = '700 86px Fredoka'; g.fillText(String(d), x + 75, y + 102); g.restore();
}
function titleBlock(cy, sc) {
  g.font = '700 44px Fredoka'; g.fillStyle = '#ff5a3c'; g.fillText('SEASON 10', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(255,255,255,${(1 - u) * .9})`; g.fillRect(0, 0, W, H); } };
  [T.dance, T.day1, T.nether, T.inv, T.towerBoom, T.gokuLand].forEach(f => flash(f, .7));
  // big orange glow when the tower blows up
  { const u = seg(t, T.towerBoom, T.towerBoom + 1); if (u > 0 && u < 1) { g.fillStyle = `rgba(255,140,40,${(1 - u) * .35})`; g.fillRect(0, 0, W, H); } }
  mergeCard(t);
  badTag(t);
  serverCard(t, T.card1, T.miners - .2, 'CENTRAL', '#b48cff', [['WEAPONS', 5], ['POWER', 5], ['SIZE', 4]], 'TOO STRONG', T.tooStrong, '#e4231b');
  serverCard(t, T.card2, T.card3 - .4, "MINERS'", '#36aebf', [['ORE', 5], ['POWER', 2], ['SIZE', 1]], 'TOO SMALL', T.tooSmall, '#e4731b');
  serverCard(t, T.card3, T.gon - .2, 'NETHER', '#ff5a1a', [['FIREBALLS', 5], ['POWER', 3], ['SIZE', 5]], 'PERFECT TARGET!', T.perfect, '#2fbf4a');
  nameTag(t, T.gon + .4, T.nether - .4, 'Gon', gon.root.position.clone().add(V(0, 11, 0)), '#2f9e44');
  nameTag(t, T.joins[0] + .3, T.joins[1], 'Gon', gon.root.position.clone().add(V(0, 11, 0)), '#2f9e44');
  nameTag(t, T.joins[1] + .3, T.joins[1] + 2.6, 'Mr. Moo Moo', moo.root.position.clone().add(V(0, 8.8, 0)), '#c8332b');
  nameTag(t, T.joins[2] + .3, T.joins[2] + 2.4, 'Mr. Toast', toast.root.position.clone().add(V(0, 10.6, 0)), '#6b7076');
  nameTag(t, T.joins[3] + .3, T.mansion - .2, 'Snaky', snaky.head.getWorldPosition(V()).add(V(0, 3.2, 0)), '#3a8a2a');
  nameTag(t, T.gokuPose + .1, T.gate - .2, 'Goku', goku.root.position.clone().add(V(0, 11.5, 0)), '#ff7a1a');
  nameTag(t, T.gokuPose + .7, T.gate - .2, 'Nether buddy', buddy.position.clone().add(V(0, 4.2, 0)), '#8a2a12');
  dayBadge(t);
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
  burst(t, T.packed, 1300, 330, 'TOO CROWDED!', '#ffd23a', 1.6);
  burst(t, T.danceGo, 1350, 330, 'DANCE!', '#ff8ad8', 1.2);
  stamp(t, T.ban + .1, T.banGo + 2.4, 'BANNED!', '#e4231b', 760, 300);
  burst(t, T.banGo + .2, 1350, 450, 'BYE BYE!', '#9ff6ff', 1.2);
  burst(t, T.gon, 600, 330, 'NEW TEAMMATE!', '#7dff7a', 1.6);
  stamp(t, T.bigPad, T.bigPad + 2.4, 'GIANT SPAWN POINT', '#a83fd0', 1240, 260);
  T.fb.forEach((f, k) => burst(t, f + .9, [760, 520, 980][k], [420, 380, 460][k], ['FWOOSH!', 'BOOM!', 'FWOOSH!'][k], '#ffae2a', .8));
  burst(t, T.farm + 1.6, 1350, 330, 'FIREBALL FARM!', '#ffae2a', 1.6);
  stamp(t, T.built, T.aim + .2, 'FIREBALL LAUNCHER!', '#e4731b', 1300, 260);
  burst(t, T.fire, 760, 420, 'FIRE!', '#ffd23a', .9);
  burst(t, T.towerBoom, 1300, 330, 'KA-BOOM!', '#ffae2a', 1.4);
  T.hits.forEach((h, k) => burst(t, h + .05, 1050 + k * 110, 330 + (k % 2) * 60, ['BONK!', 'POW!', 'BAM!', 'KICK!'][k], '#ffd23a', .6));
  stamp(t, T.hits[3] + .6, T.fort - .2, 'MANSION CLEARED!', '#2fbf4a', 1220, 260);
  burst(t, T.kick, 1000, 330, 'WHOOSH!', '#9ff6ff', 1.2);
  burst(t, T.gokuLand, 1250, 360, 'WHOA!', '#ffd23a', 1.0);
  stamp(t, T.cont, T.end, 'TO BE CONTINUED...', '#e4731b', 1400, 300);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('To be continued in season 11!', 0, H / 2 + 166);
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
  A('cheer', T.crowd, { d: 4, v: .5 }); for (let k = 0; k < 6; k++) A('bonk', T.packed + k * .35, { v: .3 });
  A('ding', T.idea + .5); A('pop', T.idea + 1.2, { v: .5 }); A('pop', T.idea + 1.6, { v: .5 }); A('magic', T.merge); A('shimmer', T.merge + 1);
  A('magic', T.dance); A('cheer', T.danceGo, { d: 3, v: .6 });
  A('pop', T.badGuy, { v: .6 }); A('sad', T.badGuy + .3, { v: .4 });
  A('power', T.ban - .2, { d: .8 }); A('stamp', T.ban + .1); A('whoosh', T.banGo); A('boing', T.banGo, { v: .7 }); A('fall', T.banGo + .4);
  A('magic', T.day1);
  A('whoosh', T.card1); [0, 1, 2].forEach(r => A('tick', T.card1 + .55 + r * .35, { v: .5 })); A('stamp', T.tooStrong); A('sad', T.tooStrong + .2, { v: .5 });
  A('whoosh', T.card2); [0, 1, 2].forEach(r => A('tick', T.card2 + .55 + r * .35, { v: .5 })); A('stamp', T.tooSmall); A('sad', T.tooSmall + .2, { v: .4 });
  A('whoosh', T.card3); [0, 1, 2].forEach(r => A('tick', T.card3 + .55 + r * .35, { v: .5 })); A('stamp', T.perfect); A('cheer', T.perfect, { d: 3 }); A('firework', T.perfect + .3, { v: .4 });
  A('poof', T.gon); A('ding', T.gon + .3); A('cheer', T.gon + 1.2, { d: 2, v: .5 });
  A('magic', T.nether); TEAM.forEach((n, k) => A('pop', T.nether + .6 + k * .2, { v: .4 })); A('power', T.bigPad, { d: 1 }); A('stamp', T.bigPad);
  T.fb.forEach(f => { A('whoosh', f); A('boom', f + .9, { v: .55 }); });
  A('shimmer', T.farm + 1.5); for (let k = 0; k < 6; k++) A('boing', T.farm + .5 + k * .6, { v: .2 });
  TEAM.forEach((n, k) => { A('whoosh', T.grab + .5 + k * .35, { v: .5 }); A('ding', T.grab + 1 + k * .35, { v: .4 }); });
  A('magic', T.inv); for (let k = 0; k < 12; k++) A('tick', T.build + .5 + k * .18, { v: .6 }); A('stamp', T.built); A('cheer', T.built, { d: 1.2, v: .5 });
  A('creak', T.aim + .2, { d: 1.2 }); A('power', T.aim + 1.2, { d: 1.4 }); A('boom', T.fire, { v: .7 }); A('whoosh', T.fire + .1); A('boom', T.towerBoom, { v: 1 }); A('crash', T.towerBoom + .1); A('cheer', T.towerBoom + .3, { d: 2.4 });
  A('magic', T.join); for (let i = 0; i < 12; i += 2) A('pop', T.crowdIn + i * .1, { v: .3 }); T.joins.forEach((j, k) => A('poof', j)); A('moo', T.joins[1] + .4, { v: .5 });
  A('cheer', T.mansion, { d: 2, v: .5 }); T.hits.forEach(h => { A('thwack', h); A('whoosh', h + .1, { v: .5 }); }); A('stamp', T.hits[3] + .6); A('cheer', T.hits[3] + .6, { d: 2 });
  A('clang', T.fort + 1); A('whoosh', T.gonRun, { v: .5 }); A('thwack', T.kick); A('boom', T.kick, { v: .6 }); for (let k = 0; k < 4; k++) A('fall', T.kick + .3 + k * .1, { v: .5 }); A('cheer', T.kick + .5, { d: 2 });
  A('power', T.goku, { d: 2 }); A('whoosh', T.goku + .5); A('boom', T.gokuLand, { v: .8 }); for (let k = 0; k < 8; k++) A('boing', T.goku + .8 + k * .45, { v: .18 }); A('cheer', T.gokuLand + .4, { d: 2 }); A('shimmer', T.gokuPose); A('ding', T.gokuPose + .1);
  A('creak', T.gateOpen, { d: 2.2 }); A('magic', T.gateOpen + .5); A('stamp', T.cont, { v: .7 });
  return ev.sort((a, b) => a.t - b.t);
}

window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
