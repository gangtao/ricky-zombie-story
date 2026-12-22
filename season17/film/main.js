// Iron Man's Invasion and the Big Party — season 17 of a brick toy film of a story by Ricky (8)
import * as THREE from 'three';
import { makePost } from '/core/three/post.js';
import { clamp, seg, eio, eo, ss, lerp, hash } from '/core/lib.js';
import { COL, BRICK, PLATE, brick, plate, plastic, mesh, roundGeo } from './bricks.js';
import { DUR, T, VO, shotAt, q, CHAPTERS, TITLE, SUBTITLE, CREDITS } from './story.js';
import { buildSet, setDusk, TOP } from './set.js';
import { makeFig, CAST, glow } from './figs.js';
import { makeDragon } from './figs4.js';
import { makeIron } from './figs5.js';
import { makeIsland, makeBlaster, makePortal } from './figs7.js';
import { makeTable, makeTaskConsole, makeReactor, makeWindow } from './figs8.js';
import { makeMoo, makeBed } from './figs9.js';
import { makeFireball } from './figs10.js';
import { makeMinion, makeBigBeam, makeConfettiAt, makeCocoon } from './figs11.js';
import { makeBot, makeDigiSky, makeBall } from './figs12.js';
import { makeNightSky } from './figs13.js';
import { makeMayor, makeSash, makeTopHat, makeBatman, makeBalcony, makeFlag, makeWeb } from './figs14m.js';
import { makeHammer } from './figs15c.js';
import { HEROES, DRAGON, FUSION, addHorns, makeWaterBall, makeFuseBall, makeGiantHammer, makeTower, makeSword } from './figs16c.js';
import { makeJoker, makeVenom, makeDarkHero, addHelmet, PLAYERS, makeHotTub, makeTrap, DUMMY, makeHouse, makeSmallTower, makeDome, makeLights } from './figs17c.js';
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

// ============ places ============
const SP = V(0, 140, 520), NY = SP.y - 10;
const N = (x, z, y = 0) => V(SP.x + x, NY + y, SP.z + z);
const Nc = (x, y, z) => V(SP.x + x, NY + y, SP.z + z);
const dsky = makeDigiSky(320); dsky.position.copy(N(0, 0)); scene.add(dsky);
const isl = makeIsland(96, 76, '#4f8a3a', '#3a3e43', COL.yellow); isl.position.copy(N(0, -6)); scene.add(sh(isl));
const balc = makeBalcony(); balc.root.position.copy(N(0, -26)); scene.add(balc.root);
const flags = [];
[[-40, -30, '#e4231b'], [-20, -36, '#f2cd37'], [20, -36, '#1d6fd6'], [40, -30, '#2fbf4a'], [-44, 20, '#1d6fd6'], [44, 20, '#e4231b'], [-44, -6, '#f2cd37'], [44, -6, '#2fbf4a']]
  .forEach(([x, z, c]) => { const f = makeFlag(c); f.position.copy(N(x, z)); f.rotation.y = x < 0 ? .3 : -.3; scene.add(f); flags.push(f); });
[[N(-10, 30, 40), '#ffe8d0', 520, 160], [N(20, 24, -10), '#ffd0a0', 300, 120], [N(0, 40, 10), '#ffffff', 300, 120], [N(0, 30, -30), '#ffd8a0', 220, 90], [N(-32, 6, 46), '#ffe8d0', 260, 90]]
  .forEach(([p, c, i, d]) => { const l = new THREE.PointLight(c, i, d, 1.1); l.position.copy(p); scene.add(l); });
const fxLight = new THREE.PointLight('#ff7a1a', 0, 60, 1.2); scene.add(fxLight);
const goldL = new THREE.PointLight('#ffd23a', 0, 50, 1.2); scene.add(goldL);
const TW = N(-32, -20);
const tower = makeTower(); tower.root.position.copy(TW); scene.add(tower.root);
const DECK = TW.clone().add(V(0, tower.top, 0));
const SEAT = i => { const an = [-PI * .8, -PI * .5, -PI * .2][i]; return DECK.clone().add(V(Math.cos(an) * 4.6, 0, Math.sin(an) * 4.6)); };
const portal = makePortal(5); portal.root.position.copy(N(0, 31, 5.6)); portal.root.rotation.y = PI; scene.add(portal.root);
const PORT = [0, 30];
// party things (from the party on)
const tub = makeHotTub(); tub.root.position.copy(N(14, 2)); scene.add(tub.root);
const trap = makeTrap(); trap.root.position.copy(N(-18, 6)); scene.add(trap.root);
const strings = [0, 1, 2].map(() => { const l = makeLights(16); scene.add(l); return l; });
strings[0].set(N(-26, -4, 9), N(26, -4, 9)); strings[1].set(N(-26, -4, 9), N(-26, 22, 9)); strings[2].set(N(26, -4, 9), N(26, 22, 9));
const poles = [[-26, -4], [26, -4], [-26, 22], [26, 22]].map(([x, z]) => { const p = brick(1, 1, '#d8d2c4', { h: 9 }); p.position.copy(N(x, z)); scene.add(sh(p)); return p; });
// the bigger server at the end
const NEW = [];
[[-40, 14, 'h', '#f4f4f1', '#c91a09'], [-40, 28, 'h', '#ffe9a0', '#1d6fd6'], [40, 14, 'h', '#d8ecff', '#2f9e44'], [40, 28, 'h', '#ffd8e8', '#6b3fa0'], [-24, 32, 't', '#d8d2c4', '#1d6fd6'], [24, 32, 't', '#d8d2c4', '#e4231b'], [40, -20, 't', '#d8d2c4', '#2fbf4a'], [-14, -32, 'h', '#f4f4f1', '#e4731b'], [14, -32, 'h', '#e8f4d8', '#c91a09']]
  .forEach(([x, z, k, a, b], i) => { const o = k === 'h' ? makeHouse(a, b) : makeSmallTower(a, b, 18); o.position.copy(N(x, z)); o.rotation.y = x < -30 ? PI / 2 : x > 30 ? -PI / 2 : z < -20 ? 0 : PI; scene.add(o); NEW.push(o); });
// the slow-down dome
const dome = makeDome(16); dome.position.copy(N(0, -8)); scene.add(dome);

// the Roblox world: a round platform in a bright sky
const KP = V(0, 140, -520), KY = KP.y - 10;
const K = (x, z, y = 0) => V(KP.x + x, KY + y, KP.z + z);
const ksky = makeDigiSky(200); ksky.position.copy(K(0, 0)); scene.add(ksky);
const kisl = makeIsland(44, 44, '#3ac4e8', '#55595c', '#f4f4f1'); kisl.position.copy(K(0, 0)); scene.add(sh(kisl));
const kport = makePortal(4); kport.root.position.copy(K(0, 18, 4.6)); kport.root.rotation.y = PI; scene.add(kport.root);
const kball = makeBall(1.2); kball.material = new THREE.MeshPhysicalMaterial({ color: '#ff4f4f', roughness: .3, clearcoat: .8 }); scene.add(kball);

// the space game: a ship room
const SH = V(700, 140, 0), SHY = SH.y - 10;
const S = (x, z, y = 0) => V(SH.x + x, SHY + y, SH.z + z);
const ssky = makeNightSky(150); ssky.position.copy(S(0, 0)); scene.add(ssky);
const sfl = makeIsland(44, 34, '#8f9497', '#55595c', '#f2cd37'); sfl.position.copy(S(0, 0)); scene.add(sh(sfl));
const swall = brick(44, 2, '#bfc3c8', { h: 16 }); swall.position.copy(S(0, -16)); scene.add(sh(swall));
const swin = makeWindow(30, 10); swin.position.copy(S(0, -14.9, 8)); scene.add(swin);
const stable = makeTable(); stable.root.position.copy(S(0, 0)); scene.add(stable.root);
[[-15, -12, '#3aff7a'], [15, -12, '#ffd23a'], [-19, 4, '#3ac4e8']].forEach(([x, z, c]) => { const k = makeTaskConsole(c); k.root.position.copy(S(x, z)); k.root.rotation.y = x < -18 ? PI / 2 : 0; scene.add(k.root); });
const reac = makeReactor(); reac.root.position.copy(S(17, 4)); scene.add(reac.root);
const shipL = new THREE.PointLight('#ffffff', 420, 90, 1.1); shipL.position.copy(S(0, 8, 22)); scene.add(shipL);
const spot = new THREE.PointLight('#ff5a5a', 0, 30, 1.2); scene.add(spot);

// Bed Wars: two little islands with beds and a bridge
const BWp = V(-700, 140, 0), BY0 = BWp.y - 10;
const Bq = (x, z, y = 0) => V(BWp.x + x, BY0 + y, BWp.z + z);
const bsky = makeNightSky(150); bsky.position.copy(Bq(0, 0)); scene.add(bsky);
const bI1 = makeIsland(16, 16, '#4f8a3a', '#55595c', '#1d6fd6'); bI1.position.copy(Bq(-16, 0)); scene.add(sh(bI1));
const bI2 = makeIsland(16, 16, '#4f8a3a', '#55595c', '#e4231b'); bI2.position.copy(Bq(16, 0)); scene.add(sh(bI2));
for (let x = -7; x <= 7; x += 2) { const p = plate(2, 4, x % 4 ? '#f4f4f1' : '#e8cf8a'); p.position.copy(Bq(x, 0, -PLATE)); scene.add(sh(p)); }
const bedB = makeBed('#1d6fd6'); bedB.position.copy(Bq(-19, 0)); bedB.rotation.y = PI / 2; scene.add(bedB);
const bedR = makeBed('#e4231b'); bedR.position.copy(Bq(19, 0)); bedR.rotation.y = -PI / 2; scene.add(bedR);
const bwL = new THREE.PointLight('#ffffff', 380, 90, 1.1); bwL.position.copy(Bq(0, 20, 20)); scene.add(bwL);

// ============ cast ============
const add = o => { scene.add(o.root || o); return o; };
const hatOn = (f, y = 2) => { const h = makeTopHat(); h.position.y = y; f.head.add(h); f.body.add(makeSash()); return h; };
const ricky = add(makeFig({ ...CAST.ricky, cape: '#f2cd37' })); hatOn(ricky);
const rHam = makeHammer(); rHam.position.set(0, -.2, .3); rHam.rotation.x = PI / 2; rHam.scale.setScalar(.7); ricky.arms[1].hand.add(rHam);
const mayor = add(makeMayor());
const bot0 = add(makeBot()); hatOn(bot0, 2.6);
const steve = add(makeFig(CAST.steve)), soldier = add(makeFig({ skin: '#e8c39a', shirt: '#4f6b3a', shirt2: '#5d7a45', sleeves: '#4f6b3a', pants: '#3d5230', beanie: '#3d5230', eyes: 'dots', belt: '#2a2d31', shoes: '#1b1b22', chest: '#2a2d31' }));
const spider = add(makeFig(CAST.spider));
const toast = add(makeDragon()), moo = add(makeMoo(.24));
const botA = [0, 1].map(() => { const b = add(makeBot()); const bl = makeBlaster('#e8ecef', '#3ac4e8'); bl.position.set(0, -.3, .2); bl.rotation.x = PI / 2; b.arms[1].hand.add(bl); return b; });
const fusA = [0, 1].map(() => add(makeFig(FUSION)));
const dragA = [0, 1].map(() => { const f = add(makeFig(DRAGON)); addHorns(f); return f; });
const players = PLAYERS.map(s => add(makeFig(s)));
const joker = add(makeJoker()), venom = add(makeVenom());
const heroes = HEROES.map(s => add(makeFig(s)));
const dark = HEROES.map(s => add(makeDarkHero(s)));
const iron = add(makeIron()), batman = add(makeBatman());
const minions = [...Array(8)].map(() => add(makeMinion()));
const dummy = add(makeFig(DUMMY));
const cocoons = [0, 1].map(() => { const c = makeCocoon(); scene.add(c); return c; });
// away copies: the space game crew, the Bed Wars team, the Roblox crowd
const crewSpec = [['ricky', CAST.ricky], ['steve', CAST.steve], ['joker', null], ['venom', null], ['spider', CAST.spider], ['p1', PLAYERS[1]]];
const crew = crewSpec.map(([n, s]) => { const f = n === 'joker' ? makeJoker() : n === 'venom' ? makeVenom() : makeFig(s); addHelmet(f); return add(f); });
const bwTeam = [makeFig(CAST.ricky), makeFig(CAST.spider), makeJoker()].map(add);
const bwRed = [makeFig(PLAYERS[1]), makeFig(PLAYERS[3])].map(add);
const bwSword = makeSword('#7ff0ff'); bwSword.position.set(0, -.3, .2); bwSword.rotation.x = PI / 2; bwTeam[0].arms[1].hand.add(bwSword);
const kuCrowd = [makeFig(CAST.ricky), makeFig(CAST.steve), makeJoker(), makeVenom(), makeFig(CAST.spider), ...PLAYERS.map(s => makeFig(s))].map(add);
const kuIron = add(makeIron()), kuMin = add(makeMinion());
// effects
const fballs = [...Array(8)].map(() => { const f = makeFireball(.8); scene.add(f); return f; });
const uballs = [...Array(4)].map(() => { const f = makeFuseBall(.8); scene.add(f); return f; });
const webs = [0, 1, 2].map(() => { const w = makeWeb(); scene.add(w); return w; });
const gBeams = [0, 1].map(() => { const b = makeBigBeam('#ffd23a', .7); scene.add(b); return b; });
const zap = makeBigBeam('#7ff0ff', .6); scene.add(zap);
const toastFire = makeBigBeam('#ff7a1a', 1.0); scene.add(toastFire);
const gHam = makeGiantHammer(); scene.add(gHam);
const puffs = P.makePuffs(scene, [COL.white, '#e8e8e8']);
const confetti = makeConfettiAt(scene);

// ============ helpers ============
const hop = (t, t0, d = .4, h = 1) => Math.sin(clamp(seg(t, t0, t0 + d), 0, 1) * PI) * h;
const blink = (t, k) => Math.floor(t * 12 + k * 13) % 41 === 0;
const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
const walkA = (p, t, k, amp = .6, f = 12) => { const s = Math.sin(t * f + k); p.legs = [s * amp, -s * amp]; p.armL = [-s * amp * .7, .1]; p.armR = [s * amp * .7, .1]; return p; };
const arc = (A, B, u, h) => { const v = A.clone().lerp(B, u); v.y += Math.sin(u * PI) * h; return v; };
const cheerA = (p, t, k) => { p.armL = p.armR = [-2.8 + Math.sin(t * 9 + k) * .2, .4]; p.y += Math.abs(Math.sin(t * 6.5 + k)) * .6; return p; };
const danceA = (p, t, k) => { const s = Math.sin(t * 7 + k * 1.7); p.armL = [-1.6 - s * .9, .5]; p.armR = [-1.6 + s * .9, .5]; p.y += Math.abs(Math.sin(t * 7 + k)) * .4; p.roll = s * .08; return p; };
// home spots
const ACT = {}; // name -> { f, k, type }
const reg = (name, f, k, type = 'fig') => ACT[name] = { f, k, type };
reg('ricky', ricky, 0); reg('mayor', mayor, 1); reg('bot0', bot0, 2); reg('steve', steve, 3); reg('soldier', soldier, 4); reg('spider', spider, 5);
reg('toast', toast, 6, 'toast'); reg('moo', moo, 7, 'moo'); botA.forEach((f, i) => reg('botA' + i, f, 8 + i)); fusA.forEach((f, i) => reg('fusA' + i, f, 10 + i)); dragA.forEach((f, i) => reg('dragA' + i, f, 12 + i));
players.forEach((f, i) => reg('pl' + i, f, 14 + i)); reg('joker', joker, 20); reg('venom', venom, 21);
heroes.forEach((f, i) => reg('hero' + i, f, 22 + i)); dark.forEach((f, i) => reg('dark' + i, f, 26 + i));
reg('iron', iron, 30); reg('batman', batman, 31); minions.forEach((f, i) => reg('min' + i, f, 32 + i)); reg('dummy', dummy, 40);
const BAT = { spider: [-10, 4], botA0: [-4, 4], fusA0: [4, 4], dragA0: [10, 4], toast: [-16, 10], botA1: [-7, 10], ricky: [0, 10], fusA1: [7, 10], dragA1: [16, 10],
  moo: [-12, 16], mayor: [-4, 16], bot0: [4, 16], steve: [12, 16], soldier: [18, 16] };
players.forEach((f, i) => BAT['pl' + i] = [-15 + i * 6, 22]);
const MIN = minions.map((f, i) => [-14 + i * 4, i % 2 ? -10 : -6]);
const ARRIVE = ['spider', 'botA0', 'botA1', 'fusA0', 'fusA1', 'dragA0', 'dragA1', 'toast', 'moo', 'steve', 'soldier'];
const TUB = { steve: [10.5, 0], toast: [14, -1], moo: [17.5, 0], botA0: [11, 4], pl0: [14.5, 4], pl1: [17.5, 4] };
const DANCE = { ricky: [14, 10], spider: [-4, 8], botA1: [-8, 12], fusA0: [6, 8], fusA1: [-2, 14], dragA0: [4, 14], dragA1: [-2, 19], soldier: [-6, 18],
  pl2: [6, 20], pl3: [0, 20], pl4: [-10, 22], pl5: [10, 22], mayor: [-20, 14], bot0: [-17, 18] };
const HERO_AT = [[-14, -6], [-10, -8], [-6, -6], [-2, -8]];
const DARK_AT = [[-9, -9], [-3, -10], [3, -10], [9, -9]];
const TRAPW = { ricky: [-12, 13], joker: [-16, 15], venom: [-21, 14], steve: [-25, 11] };
const CH4 = { ricky: [8, 6], joker: [-8, 2], venom: [0, -1], dragA0: [10, 2], fusA0: [-11, 4], spider: [0, 2] };
const tubY = () => tub.H - 2.4;
// a simple walk between two home spots
const walkTo = (p, A, B, t, t0, t1, k) => { const u = clamp(seg(t, t0, t1), 0, 1); p.x = lerp(A[0], B[0], u); p.z = lerp(A[1], B[1], u); if (u > 0 && u < 1) { p.ry = faceTo(A[0], A[1], B[0], B[1]); walkA(p, t, k, .7, 14); } return u; };
// where a home actor is (island coords) and what it is doing
function homePose(name, t) {
  const a = ACT[name], k = a.k, p = { x: 0, z: 0, y: 0, ry: 0, armL: [-.2, .1], armR: [-.2, .1], vis: true };
  const H = () => ({ vis: false });
  const isParty = t >= T.party && t < T.leave[1] + 2;
  // ---- the leaving at the end: everyone walks into the portal (not Ricky and the mayors)
  const leaveOrder = ['spider', 'botA0', 'botA1', 'fusA0', 'fusA1', 'dragA0', 'dragA1', 'toast', 'moo', 'steve', 'soldier', 'pl0', 'pl1', 'pl2', 'pl3', 'pl4', 'pl5', 'joker', 'venom'];
  // ---------------- invasion ----------------
  if (name === 'iron' || name === 'batman') {
    const sx = name === 'iron' ? -5 : 5;
    if (t < T.flyIn || t >= T.flyAway + 2.4) {
      if (name === 'iron' && inn(t, T.ironGag, T.ironTrap + .9)) {
        const A = [34, -26, 34], B = [-18, 6, PLATE * 2], u = ss(seg(t, T.ironGag, T.ironTrap));
        Object.assign(p, { x: lerp(A[0], B[0], u), z: lerp(A[1], B[1], u), y: lerp(A[2], B[2], u) + Math.sin(u * PI) * 6, ry: faceTo(A[0], A[1], B[0], B[1]), armL: [-.2, .4], armR: [-2.9, .2], lean: u < 1 ? .4 : 0 });
        if (t >= T.ironTrap) { const d = seg(t, T.ironTrap + .15, T.ironTrap + .8); p.y -= d * d * 12; p.armL = p.armR = [-2.9, .6]; p.ry = 0; }
        return p;
      }
      return H();
    }
    const u = ss(seg(t, T.flyIn, T.flyIn + 2.2)), fa = ss(seg(t, T.flyAway, T.flyAway + 2.2));
    Object.assign(p, { x: sx + (1 - u) * sx * 8, z: -16 - (1 - u) * 30 - fa * 40, y: 8 + (1 - u) * 20 + fa * 30, ry: fa > 0 ? PI : 0, armL: [-.4, .5], armR: [-.4, .5], lean: fa * -.4 });
    if (inn(t, T.chaos[0], T.flyAway)) { p.armR = [-1.6, .1]; }
    if (inn(t, T.down[0], T.flyAway)) { p.armL = p.armR = [-2.4, .7]; p.look = Math.sin(t * 6) * .4; }
    p.y += Math.sin(t * 2.5 + k) * .4; return p;
  }
  if (name.startsWith('min')) {
    const i = +name.slice(3), [mx, mz] = MIN[i], td = T.drop[0] + i * .32;
    if (t < td - .9) return H();
    const gone = i < 6 ? T.bonks[Math.floor(i / 2)] : T.down[0] + (i - 6) * 1.2;
    if (t >= gone) return H();
    const u = seg(t, td - .9, td);
    Object.assign(p, { x: mx, z: mz, y: (1 - u * u) * 40, ry: 0, armL: [-1.2, .2], armR: [-1.2, .2] });
    if (u >= 1) { const slow = inn(t, T.bomb + .4, T.slowEnd) ? .15 : 1; const w = Math.sin(t * 8 * slow + i); p.legs = [w * .4, -w * .4]; p.x += Math.sin(t * 1.3 * slow + i) * .6; p.lean = slow < 1 ? .15 : 0; }
    if (t >= T.drop[1] + 1 && t < T.flyAway) { const h = HIT.filter(h => h.tgt === name && inn(t, h.t + .35, h.t + .9)); if (h.length) { const v = seg(t, h[0].t + .35, h[0].t + .9); p.lean = -.4 * Math.sin(v * PI); p.z -= Math.sin(v * PI) * 1.4; p.armL = p.armR = [-2.4, .6]; } }
    return p;
  }
  if (name === 'dummy') { if (t < T.party) return H(); Object.assign(p, { x: -18, z: 6, y: PLATE * 2, ry: 0, armL: [-1.5, .9], armR: [-1.5, .9] }); if (t >= T.trap) { const d = seg(t, T.trap + .1, T.trap + .6); if (d >= 1) return H(); p.y -= d * d * 10; } return p; }
  // ---------------- heroes, before and after ----------------
  if (name.startsWith('hero')) { const i = +name.slice(4); if (!inn(t, T.party, T.flip)) return H(); const [x, z] = HERO_AT[i]; Object.assign(p, { x, z, ry: 0 }); return danceA(p, t, k); }
  if (name.startsWith('dark')) {
    const i = +name.slice(4);
    if (inn(t, T.flip, T.flip + 4.6)) { const [x, z] = HERO_AT[i]; Object.assign(p, { x, z, ry: 0, armL: [-.8, .7], armR: [-.8, .7] }); if (t >= T.flip + 1.4) { const u = walkTo(p, [x, z], [x, -44], t, T.flip + 1.4 + i * .1, T.flip + 4.4, k); if (u >= 1) return H(); } return p; }
    if (inn(t, T.attack, T.runAway + 2.6)) {
      const B = DARK_AT[i], A = [B[0] * 1.4, -40];
      Object.assign(p, { x: B[0], z: B[1], ry: 0, armL: [-1.5, .3], armR: [-1.5, .3] });
      walkTo(p, A, B, t, T.attack + i * .15, T.attack + 2.6, k);
      if (t >= T.runAway) { const u = walkTo(p, B, [B[0], -44], t, T.runAway + i * .12, T.runAway + 2.4, k); p.ry = PI; if (u >= 1) return H(); }
      for (const h of HIT.filter(h => h.tgt === name && inn(t, h.t + .3, h.t + .9))) { const v = seg(t, h.t + .3, h.t + .9); p.lean = -.4 * Math.sin(v * PI); p.z -= Math.sin(v * PI) * 1.6; p.armL = p.armR = [-2.4, .6]; }
      if (inn(t, T.zap + .3, T.runAway)) { p.lean = -.3; p.armL = p.armR = [-2.6, .8]; p.z -= ss(seg(t, T.zap + .3, T.zap + .9)) * 3; }
      return p;
    }
    return H();
  }
  // ---------------- the mayors and Ricky before the party ----------------
  if (t < T.party) {
    if (name === 'mayor' || name === 'bot0' || name === 'ricky') {
      const si = { mayor: 0, ricky: 1, bot0: 2 }[name];
      if (name === 'ricky' && t < T.door) { Object.assign(p, { x: 6, z: 16, ry: PI, look: 0, nod: -.3 }); if (t < T.run[0]) { p.nod = -.35; p.armL = [-.6, .4]; } else walkTo(p, [6, 16], [-32, -13], t, T.run[0], T.run[1], k); return p; }
      if (t < T.portal - .4) { if (name === 'ricky' && t < T.deck) return H(); const S2 = SEAT(si); return { x: S2.x - SP.x, z: S2.z - SP.z, y: S2.y - NY, ry: faceTo(S2.x, S2.z, DECK.x, DECK.z), armL: [-.3, .1], armR: t > 21.4 && Math.floor((t + si) / 1.4) % 3 === si ? [-1.4, .2] : [-.3, .1], abs: true }; }
      const C = [[-5, 18], [0, 18], [5, 18]][si];
      Object.assign(p, { x: C[0], z: C[1], ry: 0 });
      if (inn(t, T.portal, T.arrive[1])) { p.armR = [-2.6 + Math.sin(t * 6 + si) * .3, .3]; }
      if (t >= 33.6) { walkTo(p, C, BAT[name], t, 33.6, 35.6, k); if (t >= 35.6) p.ry = PI; }
      if (t >= 40.6) { const [x, z] = BAT[name]; Object.assign(p, { x, z, ry: PI }); }
      return battleAct(name, p, t, k);
    }
    // arrivals through the portal
    const ai = ARRIVE.indexOf(name), pi = name.startsWith('pl') ? +name.slice(2) : -1;
    const ta = ai >= 0 ? T.arrive[0] + ai * .45 : pi >= 0 ? T.kuJoin - .4 + pi * .35 : 99;
    if (t < ta) return H();
    if (name === 'joker' || name === 'venom') return H();
    const B = BAT[name]; Object.assign(p, { x: B[0], z: B[1], ry: PI });
    walkTo(p, PORT, B, t, ta, ta + 2.4, k); if (t >= ta + 2.4) p.ry = PI;
    return battleAct(name, p, t, k);
  }
  // ---------------- the party ----------------
  const li = leaveOrder.indexOf(name);
  let base = null;
  if (TUB[name] && t < 122.4) { const [x, z] = TUB[name]; Object.assign(p, { x, z, y: tubY(), ry: x > 15 ? -PI / 2 : x < 12 ? PI / 2 : 0, sit: 1, armL: [-.5, .9], armR: [-.5, .9] }); if (name === 'toast' || name === 'moo') p.y = tub.H - 2.0; p.look = Math.sin(t * 1.5 + k) * .3; if (inn(t, T.tub, T.tub + 3)) p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .3]; base = 1; }
  else if (DANCE[name] || TUB[name]) { const [x, z] = DANCE[name] || [8 + k % 5 * 2, 18]; Object.assign(p, { x, z, ry: 0 }); danceA(p, t, k); base = 1; }
  if (name === 'ricky' && inn(t, T.tub, T.tub + 4)) { p.armL = p.armR = [-.4, .2]; p.armR = [-2.6 + Math.sin(t * 9) * .3, .3]; p.roll = 0; p.ry = PI; p.y = 0; }
  if (name === 'joker' || name === 'venom') {
    if (t < T.jv) return H();
    const B = name === 'joker' ? [-6, -2] : [-1, -2], A = [B[0], -32];
    Object.assign(p, { x: B[0], z: B[1], ry: 0 }); const u = walkTo(p, A, B, t, T.jv + (name === 'venom' ? .3 : 0), T.jv + 3.0, k);
    if (u >= 1) { p.ry = 0; p.armR = [-2.6 + Math.sin(t * 8 + k) * .3, .3]; if (t > T.jv + 5.5) danceA(p, t, k); }
    base = 1;
  }
  if (!base) return H();
  // the trap test
  if (inn(t, 122.4, T.party + 49.6) && TRAPW[name]) { const [x, z] = TRAPW[name]; Object.assign(p, { x, z, y: 0, sit: 0, roll: 0, ry: faceTo(x, z, -18, 6), armL: [-.3, .2], armR: [-.3, .2] }); if (name === 'ricky' && inn(t, T.trap - 1.2, T.trap)) p.armR = [-1.5, .1]; if (t >= T.trap + .5) cheerA(p, t, k); }
  // chapter 4: the heroes attack
  if (t >= T.spider - 1) {
    if (CH4[name]) { const [x, z] = CH4[name]; Object.assign(p, { x, z, y: 0, sit: 0, roll: 0, ry: t >= T.attack ? PI : 0, armL: [-.4, .2], armR: [-.4, .2], legs: [0, 0] }); }
    else { Object.assign(p, { x: -20 + (k % 10) * 4.4, z: 22 + (k % 2) * 3, y: 0, sit: 0 }); if (t >= T.attack) { p.ry = PI; p.armL = p.armR = [-1.2, .4]; p.roll = 0; } }
    if (name === 'spider') spiderAct(p, t);
    if (inn(t, T.attack, T.runAway + 2) && CH4[name]) p.armL = p.armR = [-.9, .3];
    for (const h of HIT.filter(h => h.who === name && inn(t, h.t - .5, h.t + .8))) attackA(p, h, t);
    if (name === 'mayor' || name === 'bot0') { if (t < T.mayors) return H(); const [x, z] = name === 'mayor' ? [0, 7] : [10, 7]; Object.assign(p, { x, z, y: 0, sit: 0, roll: 0, ry: PI, armL: [-1.6, .2], armR: [-1.6, .2] }); }
    if (name === 'ricky' && inn(t, T.zap - .6, T.zap + 1.4)) { p.armR = [-1.7, .05]; p.lean = .1; }
    if (t >= T.runAway + 1.4 && t < T.leave[0]) { cheerA(p, t, k); if (t >= T.ironTrap + .3) { p.ry = faceTo(p.x, p.z, -18, 6); p.armL = [-.8, .9]; p.armR = [-.8, .9]; p.lean = .15 + Math.abs(Math.sin(t * 10 + k)) * .1; } }
  }
  // leaving through the portal, then the bigger server
  if (t >= T.leave[0]) {
    p.sit = 0; p.roll = 0;
    if (li >= 0) { const tl = T.leave[0] + li * .2, from = [p.x, p.z]; if (TUB[name]) { from[0] = TUB[name][0]; from[1] = TUB[name][1] + 6; } p.y = 0; const u = walkTo(p, from, PORT, t, tl, tl + 2.2, k); if (u >= 1) return H(); if (u <= 0) { p.ry = faceTo(p.x, p.z, PORT[0], PORT[1]); p.armL = p.armR = [-.3, .1]; p.legs = [0, 0]; } }
    else { const C = { ricky: [0, 14], mayor: [-5, 16], bot0: [5, 16] }[name] || [0, 0]; Object.assign(p, { x: C[0], z: C[1], y: 0, ry: 0, armL: [-.3, .1], armR: [-.3, .1], legs: [0, 0], lean: 0 });
      if (t < T.grow[0]) p.armR = [-2.5 + Math.sin(t * 8) * .3, .3]; else if (name === 'ricky') { p.armL = p.armR = [-2.7, .5]; p.y += hop(t, T.grow[1] - .6, .5, 1); } }
  }
  return p;
}
// battle moves
const HIT = [];
const addHit = (t, who, tgt, kind) => HIT.push({ t, who, tgt, kind });
addHit(T.kick, 'spider', 'min1', 'kick'); addHit(T.blast, 'botA0', 'min2', 'shoot'); addHit(T.blast + .4, 'botA1', 'min3', 'shoot');
addHit(T.fuse, 'fusA0', 'min4', 'fuse'); addHit(T.fuse + .4, 'fusA1', 'min5', 'fuse'); addHit(T.dragon, 'dragA0', 'min6', 'breath'); addHit(T.dragon + .4, 'dragA1', 'min7', 'breath');
[[0, 'botA0', 'min0'], [.4, 'fusA0', 'min3'], [.8, 'dragA1', 'min5'], [1.2, 'botA1', 'min6']].forEach(([d, w, g]) => addHit(T.chaos[0] + d, w, g, w.startsWith('bot') ? 'shoot' : w.startsWith('fus') ? 'fuse' : 'breath'));
// chapter 4
addHit(T.swipe, 'spider', 'dark0', 'swipe'); addHit(T.kick2, 'spider', 'dark1', 'kick');
addHit(T.powers + .2, 'venom', 'dark0', 'punch'); addHit(T.powers + .8, 'dragA0', 'dark1', 'breath'); addHit(T.powers + 1.4, 'fusA0', 'dark3', 'fuse'); addHit(T.powers + 1.9, 'joker', 'dark2', 'punch');
const PROJ = ['shoot', 'fuse', 'breath'];
function attackA(p, h, t) {
  const tg = homePose(h.tgt, h.t); if (!tg || tg.vis === false) return;
  const u = seg(t, h.t - .5, h.t);
  if (PROJ.includes(h.kind)) { p.ry = faceTo(p.x, p.z, tg.x, tg.z); if (h.kind === 'breath') { p.armL = p.armR = [-.3, .6]; p.lean = .2; } else if (h.kind === 'fuse') p.armL = p.armR = [-1.6, .1]; else p.armR = [-1.6, .05]; }
  else { const d = ss(u) * (1 - seg(t, h.t + .3, h.t + .8)); p.x = lerp(p.x, tg.x, d * .8); p.z = lerp(p.z, tg.z + 2.4, d * .8); p.ry = faceTo(p.x, p.z, tg.x, tg.z);
    if (h.kind === 'kick' && t >= h.t - .15) { p.legs = [-1.5, .2]; p.lean = -.25; p.y += .6; }
    if ((h.kind === 'punch' || h.kind === 'swipe') && t >= h.t - .1) { p.armR = [-1.7, .05]; p.lean = .25; } }
}
function battleAct(name, p, t, k) {
  if (t < T.kick - 1) { if (t > 36 && p.ry === PI) p.armL = p.armR = [-.6, .3]; return p; }
  p.armL = p.armR = [-.6, .25]; p.y += Math.abs(Math.sin(t * 5 + k)) * .15;
  if (name.startsWith('botA')) p.armR = [-1.3, .05];
  for (const h of HIT.filter(h => h.who === name && inn(t, h.t - .5, h.t + .8))) attackA(p, h, t);
  if (name === 'ricky' && inn(t, T.double - .4, T.bonks[2] + .8)) { p.armL = p.armR = [-3.0, .25]; }
  if (inn(t, T.flyAway + .6, T.party)) { p.ry = faceTo(p.x, p.z, 0, 10); if (name === 'ricky') { p.ry = 0; } cheerA(p, t, k); }
  if (name === 'ricky' && t >= T.kind - 1.6) { p.ry = 0; p.armL = [-.4, .3]; p.armR = [-2.6 + Math.sin(t * 8) * .3, .3]; }
  return p;
}
function spiderAct(p, t) {
  if (inn(t, T.webs[0] - .3, T.webs[1] + .6)) { p.armL = [-1.9, .2]; p.armR = [-1.9, -.2]; p.ry = PI; }
}

// ============ away scenes ============
const CREW_AN = [PI * .5, PI * .17, -PI * .17, -PI * .5, PI * .83, -PI * .83];
function crewPose(i, t) {
  if (!inn(t, T.ship[0] - .2, T.ship[1])) return HIDE;
  const an = CREW_AN[i], P0 = S(Math.sin(an) * 8, Math.cos(an) * 8), p = { x: P0.x, y: P0.y, z: P0.z, ry: faceTo(P0.x, P0.z, SH.x, SH.z), armL: [-.3, .1], armR: [-.3, .1] };
  if (i === 0 && inn(t, T.meet - .4, T.meet + .8)) { p.armR = [-1.6, .2]; p.lean = .2; }
  if (inn(t, T.crewWin, T.imp) && i !== 1) cheerA(p, t, i);
  if (t >= T.imp) { const st = S(Math.sin(CREW_AN[1]) * 8, Math.cos(CREW_AN[1]) * 8); if (i === 1) { p.armL = [-1.2, 1.2]; p.armR = [-1.2, 1.2]; p.tilt = .2; if (t > T.imp + 1.6) { p.armL = p.armR = [-2.4, .6]; p.y += Math.abs(Math.sin(t * 9)) * .4; } } else { p.ry = faceTo(p.x, p.z, st.x, st.z); p.armR = [-1.6, .05]; } }
  return p;
}
function bwPose(i, t, red) {
  if (!inn(t, T.bw[0] - .2, T.bw[1])) return HIDE;
  if (red) { const P0 = Bq(16 + i * 3, i ? 4 : -4); const p = { x: P0.x, y: P0.y, z: P0.z, ry: -PI / 2, armL: [-.4, .2], armR: [-.4, .2] }; if (t >= T.bedHit) { p.armL = p.armR = [-2.4, .8]; p.lean = -.1; } if (t >= T.bedHit + 1.4) cheerA(p, t, i); return p; }
  const A = Bq(-16, (i - 1) * 3), B = Bq(14 - i * 2.4, (i - 1) * 3);
  const u = clamp(seg(t, T.bw[0] + .4 + i * .2, T.bedHit - .6), 0, 1), v = A.clone().lerp(B, u);
  const p = { x: v.x, y: v.y, z: v.z, ry: PI / 2, armL: [-.3, .1], armR: [-.3, .1] };
  if (u > 0 && u < 1) walkA(p, t, i, .7, 14);
  if (i === 0 && inn(t, T.bedHit - .5, T.bedHit + .4)) { p.armR = t < T.bedHit ? [-3.0, .1] : [-1.0, .1]; p.lean = t < T.bedHit ? -.1 : .3; }
  if (t >= T.bedHit + .8) cheerA(p, t, i);
  return p;
}
const KU_N = kuCrowd.length;
const kuSpot = i => { const an = i / KU_N * PI * 2; return K(Math.sin(an) * 9, Math.cos(an) * 9 - 2); };
const KU_ORDER = [...Array(14)].map((_, j) => (j * 4) % KU_N);
const KU_HITS = KU_ORDER.map((_, j) => T.lv[0] - .4 + j * .5);
function kuPose(i, t) {
  const P0 = kuSpot(i), p = { x: P0.x, y: P0.y, z: P0.z, ry: faceTo(P0.x, P0.z, KP.x, KP.z - 2), armL: [-.3, .1], armR: [-.3, .1] };
  if (inn(t, T.ku[0] - .2, T.ku[1] + .1)) {
    p.nod = -.5; p.look = Math.sin(t * 2 + i) * .3; p.armL = [-1.2, .5];
    const tr = 35.4 + i * .1; if (t >= tr) { const u = clamp(seg(t, tr, tr + 1.4), 0, 1); const B = K(0, 18); const v = P0.clone().lerp(B, u); Object.assign(p, { x: v.x, z: v.z, ry: faceTo(P0.x, P0.z, B.x, B.z), nod: 0 }); walkA(p, t, i, .8, 16); if (u >= 1) return HIDE; }
    return p;
  }
  if (inn(t, T.keep[0] - .2, T.keep[1])) {
    KU_HITS.forEach((h, j) => { if (KU_ORDER[j] === i && inn(t, h - .3, h + .25)) { p.armL = p.armR = [-2.9, .3]; p.y += hop(t, h - .3, .5, 1.2); } });
    if (t >= T.lv[1] + .2) cheerA(p, t, i);
    return p;
  }
  return HIDE;
}
function kuBall(t) {
  if (!inn(t, T.keep[0], T.keep[1])) { kball.visible = false; return; }
  kball.visible = true;
  let j = KU_HITS.findIndex((h, jj) => t < (KU_HITS[jj + 1] ?? 999)); if (j < 0) j = 0;
  if (t < KU_HITS[0]) { const A = kuSpot(KU_ORDER[0]).add(V(0, 7, 0)); kball.position.copy(A).add(V(0, 8 * (1 - seg(t, T.keep[0], KU_HITS[0])), 0)); return; }
  const A = kuSpot(KU_ORDER[j]).add(V(0, 7, 0)), B = kuSpot(KU_ORDER[Math.min(j + 1, KU_ORDER.length - 1)]).add(V(0, 7, 0));
  const u = seg(t, KU_HITS[j], KU_HITS[j + 1] ?? KU_HITS[j] + .5);
  if (j >= KU_ORDER.length - 1) { kball.position.copy(A).add(V(0, 4 + Math.sin(t * 3) * .5, 0)); return; }
  kball.position.copy(arc(A, B, u, 6)); kball.rotation.set(t * 4, t * 3, 0);
}
const level = t => clamp(Math.floor((t - T.lv[0]) / ((T.lv[1] - T.lv[0]) / 10)) + 1, 1, 10);

// ============ state ============
const bombBall = makeWaterBall(.9); scene.add(bombBall);
const BONK_AT = [0, 1, 2].map(j => N((MIN[j * 2][0] + MIN[j * 2 + 1][0]) / 2, -8));
function hammerAt(t) {
  for (const [bn, P] of T.bonks.map((b, j) => [b, BONK_AT[j]]).concat([[T.ironTrap + 99, N(0, 0)]])) {
    if (!inn(t, bn - .55, bn + .5)) continue;
    const dn = ss(seg(t, bn - .55, bn)), up = ss(seg(t, bn + .15, bn + .5));
    gHam.visible = true; gHam.position.copy(P).add(V(0, 40 * (1 - dn) + 3.2 + 40 * up, 0)); gHam.rotation.set(0, PI / 2, (1 - dn) * .4); return;
  }
  gHam.visible = false;
}
const HIDDEN = { x: 0, y: -500, z: -900, vis: false };
const W3 = p => p.vis === false ? HIDDEN : { ...p, ...(() => { const v = N(p.x, p.z, p.y || 0); return { x: v.x, y: v.y, z: v.z }; })() };
let curT = 0;
function state(t0) {
  const t = q(t0), st = shotAt(t0); curT = t;
  setDusk(set, scene, t >= T.party && t < T.leave[1] ? .5 : .25);
  flags.forEach((f, i) => f.userData.flag.rotation.y = Math.sin(t0 * 3 + i) * .25);
  Object.entries(ACT).forEach(([n, a]) => { const p = W3(homePose(n, t)); a.f.pose({ ...p, blink: blink(t, a.k) }); });
  crew.forEach((f, i) => f.pose({ ...crewPose(i, t), blink: blink(t, i) }));
  bwTeam.forEach((f, i) => f.pose({ ...bwPose(i, t, false), blink: blink(t, i) }));
  bwRed.forEach((f, i) => f.pose({ ...bwPose(i, t, true), blink: blink(t, i + 3) }));
  kuCrowd.forEach((f, i) => f.pose({ ...kuPose(i, t), blink: blink(t, i) }));
  { const u = seg(t, T.kuIron, T.ku[1]); const on = inn(t, T.ku[0], T.ku[1] + .1); const v = K(-26 + u * 52, -6, 14 + Math.sin(t * 2) * .5);
    kuIron.pose(on ? { x: v.x, y: v.y, z: v.z, ry: PI / 2, armL: [-.3, .5], armR: [-2.9, .2], lean: .3 } : HIDDEN);
    const m = K(9, -9); kuMin.pose(on ? { x: m.x, y: m.y, z: m.z, ry: faceTo(9, -9, 0, 0), armL: [-1.2, .2], armR: [-1.2, .2] } : HIDDEN); }
  kuBall(t);
  bedR.visible = t < T.bedHit + .1 || t > T.bw[1] + 1;
  // party things
  const party = t >= T.party && t < T.leave[1] + 3;
  [tub.root, trap.root, ...strings, ...poles].forEach(o => o.visible = party);
  tub.water.position.y = tub.H - .5 + Math.sin(t0 * 3) * .05;
  strings.forEach((s, i) => s.children.forEach((b, j) => { if (b.geometry?.type === 'SphereGeometry') b.scale.setScalar(.8 + .4 * ((Math.floor(t0 * 4) + j + i) % 3 === 0)); }));
  trap.open(Math.max(ss(seg(t, T.trap - .05, T.trap + .2)) * (1 - ss(seg(t, T.trap + 1.6, T.trap + 2.2))), ss(seg(t, T.ironTrap, T.ironTrap + .2)) * (1 - ss(seg(t, T.ironTrap + 1.8, T.ironTrap + 2.4)))));
  NEW.forEach((o, i) => { const u = ss(seg(t, T.grow[0] + i * .45, T.grow[0] + i * .45 + .9)); o.visible = u > 0; o.scale.set(1, Math.max(u, .001), 1); });
  // the portal opens for the arrivals and the leaving
  const pOn = Math.max(ss(seg(t, T.portal - .6, T.portal)) * (1 - ss(seg(t, 40.0, 40.6))), ss(seg(t, T.leave[0] - .6, T.leave[0])) * (1 - ss(seg(t, T.leave[1] + 2, T.leave[1] + 2.6))));
  portal.root.visible = pOn > 0; portal.root.scale.setScalar(Math.max(pOn, .001)); portal.disk.rotation.z = -t0 * 2; kport.disk.rotation.z = -t0 * 2;
  // the slow-down dome and Mr. Moo Moo's bomb
  const dOn = inn(t, T.bomb, T.slowEnd + .5); dome.visible = dOn; dome.scale.setScalar(Math.max(.001, ss(seg(t, T.bomb, T.bomb + .6)) * (1 - ss(seg(t, T.slowEnd, T.slowEnd + .5)))));
  { const u = seg(t0, T.bomb - .8, T.bomb); bombBall.visible = u > 0 && u < 1; if (bombBall.visible) bombBall.position.copy(arc(N(-12, 16, 3), N(0, -8, 1), u, 10)); }
  hammerAt(t0);
  Object.values(ACT).forEach(a => a.f.root.updateMatrixWorld(true));
  const handW = (f, i = 1) => f.arms ? f.arms[i].hand.getWorldPosition(V()) : f.root.position.clone().add(V(0, 3, 0));
  const chestW = f => f.body ? f.body.getWorldPosition(V()).add(V(0, 4.0 * (f.spec?.scale || 1), 0)) : f.root.position.clone().add(V(0, 3, 0));
  // projectiles
  let fi = 0, ui = 0;
  for (const h of HIT) {
    if (!PROJ.includes(h.kind)) continue;
    const u = seg(t0, h.t, h.t + .45); if (u <= 0 || u >= 1) continue;
    const af = ACT[h.who].f, tf = ACT[h.tgt].f;
    const A = h.kind === 'breath' ? af.head.getWorldPosition(V()).add(V(0, 1, 0)) : handW(af), B = chestW(tf);
    const f = h.kind === 'fuse' ? uballs[ui++] : fballs[fi++]; if (!f) continue;
    f.visible = true; f.position.copy(arc(A, B, u, 1.2)); f.scale.setScalar(h.kind === 'shoot' ? .45 : 1.0 + .15 * Math.sin(t0 * 30)); f.rotation.set(t0 * 5, t0 * 4, 0);
  }
  for (; fi < fballs.length; fi++) fballs[fi].visible = false;
  for (; ui < uballs.length; ui++) uballs[ui].visible = false;
  // Mr. Toast's fire
  const tOn = ss(seg(t0, T.toast, T.toast + .2)) * (1 - ss(seg(t0, T.toast + 1.6, T.toast + 1.9)));
  if (tOn > 0) toastFire.update(toast.head.getWorldPosition(V()).add(V(0, 1, -1.5)), N(-6, -8, 3), tOn, t0); else toastFire.update(V(), V(1, 0, 0), 0);
  // double mayor power: two gold beams up to the sky
  const gOn = ss(seg(t0, T.double, T.double + .3)) * (1 - ss(seg(t0, T.bonks[2] + .5, T.bonks[2] + .8)));
  gBeams.forEach((b, i) => { if (gOn > 0) b.update(handW(ricky, i), handW(ricky, i).add(V((i ? 1 : -1) * 4, 60, -10)), gOn, t0); else b.update(V(), V(1, 0, 0), 0); });
  // Ricky's mayor zap at the heroes
  const zOn = ss(seg(t0, T.zap, T.zap + .2)) * (1 - ss(seg(t0, T.zap + 1.0, T.zap + 1.2)));
  if (zOn > 0) zap.update(rHam.head.getWorldPosition(V()), N(0, -10, 4), zOn, t0); else zap.update(V(), V(1, 0, 0), 0);
  // webs and cocoons
  webs.forEach((w, i) => { const tg = ['dark2', 'dark3', 'dark1'][i]; const on = i < 2 ? inn(t0, T.webs[0] + i * .4, T.webs[0] + i * .4 + .7) : inn(t0, T.swipe - .2, T.swipe + .3); w.update(handW(spider, i % 2), chestW(ACT[tg].f), on); });
  cocoons.forEach((c, i) => { const f = ACT['dark' + (i + 2)].f; const on = inn(t, T.webs[0] + i * .4 + .6, T.runAway + 2.4) && f.root.visible; c.visible = on; if (on) c.position.copy(f.root.position).add(V(0, 4.2, 0)); });
  // lights
  goldL.intensity = 300 * gOn + (gHam.visible ? 200 : 0); goldL.position.copy(gHam.visible ? gHam.position : N(0, 10, 8));
  const fireOn = HIT.some(h => h.kind === 'breath' && inn(t0, h.t, h.t + .5)) || tOn > 0;
  fxLight.intensity = fireOn ? 260 : zOn > 0 ? 200 : 0; fxLight.color.set(fireOn ? '#ff7a1a' : '#8ad8ff'); fxLight.position.copy(N(0, -2, 8));
  spot.intensity = t >= T.imp && t < T.ship[1] ? 140 : 0; spot.position.copy(S(Math.sin(CREW_AN[1]) * 8, Math.cos(CREW_AN[1]) * 8, 12));
  confetti.update(t0, T.kind, inn(t0, T.kind, T.party), N(0, 10, 6));
  puffs.update(t);
  return st;
}
{
  const pf = (t, v, n = 14, c, s = 1) => puffs.add(t, v, n, c, s);
  minions.forEach((m, i) => pf(T.drop[0] + i * .32, N(MIN[i][0], MIN[i][1], .5), 10, '#e8e8e8', 1.3));
  T.bonks.forEach((b, j) => { pf(b, BONK_AT[j].clone().add(V(0, 1, 0)), 30, '#ffd23a', 2.4); pf(b + .05, BONK_AT[j].clone().add(V(0, 3, 0)), 16, '#c98aff', 1.6); });
  [6, 7].forEach((i, k) => pf(T.down[0] + k * 1.2, N(MIN[i][0], MIN[i][1], 3), 18, '#e8e8e8', 1.6));
  for (const h of HIT) { const p = homePose(h.tgt, h.t + .4); if (!p || p.vis === false) continue; pf(h.t + .4, N(p.x, p.z, 3.5), 10, h.kind === 'breath' ? '#ffae2a' : h.kind === 'fuse' ? '#c98aff' : '#f4f4f1', 1.1); }
  pf(T.deck, SEAT(1).add(V(0, 4, 0)), 14, '#ffd23a', 1.2); pf(T.door, N(-32, -13, 3), 12, '#ffd23a', 1.1);
  [[-5, 18], [0, 18], [5, 18]].forEach(([x, z]) => pf(T.portal - .4, N(x, z, 4), 12, '#ffd23a', 1.1));
  for (let k = 0; k < 4; k++) pf(T.flip + k * .1, N(HERO_AT[k][0], HERO_AT[k][1], 4), 18, '#6b2a8a', 1.6);
  pf(T.trap + .2, N(-18, 6, 1), 18, '#e8e8e8', 1.6); pf(T.ironTrap + .4, N(-18, 6, 1), 22, '#e8e8e8', 2);
  pf(T.bedHit, Bq(19, 0, 2), 26, '#e4231b', 2); pf(T.bomb, N(0, -8, 1), 26, '#7ff0ff', 2.2);
  pf(T.mayors, N(0, 7, 4), 14, '#ffd23a', 1.2); pf(T.mayors, N(10, 7, 4), 14, '#ffd23a', 1.2);
  NEW.forEach((o, i) => pf(T.grow[0] + i * .45 + .8, o.position.clone().add(V(0, 1, 0)), 12, '#e8e8e8', 1.6));
}

// ============ camera ============
function cam(t, st) {
  const [t0, t1, name] = st, u = seg(t, t0, t1);
  let pos, look, fov = 46, focus = null, aper = 40, span = 50, shake = 0;
  const L = (a, b) => a.clone().lerp(b, u);
  const sk = (list, d = .35, a = .25) => list.some(h => inn(t, h, h + d)) ? a : 0;
  const TX = TW.x - SP.x, TZ = TW.z - SP.z, TY = tower.top;
  switch (name) {
    case 'open': { const w = eio(seg(t, .3, 8.2)); pos = Nc(0, 64, 124).lerp(Nc(0, 30, 74), w); look = Nc(0, 4, -10); fov = 44; focus = Nc(0, 4, 0); aper = 15; span = 80; break; }
    case 'invade': pos = L(Nc(-16, 10, 36), Nc(-15, 11, 34)); look = Nc(2, 11, -10); focus = Nc(0, 8, -12); aper = 12; span = 60; shake = sk(minions.map((m, i) => T.drop[0] + i * .32), .25, .2); break;
    case 'run': pos = L(Nc(-6, 14, 34), Nc(-12, 16, 30)); look = Nc(-16, 6, 0); focus = Nc(-14, 4, 2); aper = 12; span = 60; break;
    case 'deck': pos = L(Nc(TX + 5, TY + 13, TZ + 21), Nc(TX + 4, TY + 12.5, TZ + 20)); look = Nc(TX, TY + 5.5, TZ - 2); fov = 40; focus = Nc(TX, TY + 4, TZ - 2); aper = 40; span = 30; break;
    case 'call': pos = L(Nc(0, 17, -6), Nc(0, 18, -4)); look = Nc(0, 4, 24); focus = Nc(0, 4, 20); aper = 15; span = 50; break;
    case 'ku': pos = Kc(L(V(4, 12, -30), V(2, 12, -28))); look = Kc(V(0, 8, 2)); focus = Kc(V(0, 4, 0)); aper = 15; span = 40; break;
    case 'join': pos = L(Nc(20, 22, 4), Nc(19, 22, 5)); look = Nc(0, 3, 24); focus = Nc(0, 4, 24); aper = 20; span = 45; break;
    case 'face': pos = L(Nc(0, 22, 48), Nc(0, 20, 44)); look = Nc(0, 4, -2); focus = Nc(0, 4, 0); aper = 12; span = 60; break;
    case 'b1': pos = L(Nc(-6, 14, 32), Nc(-5, 14, 31)); look = Nc(-5, 4, -4); focus = Nc(-6, 4, -2); aper = 20; span = 50; break;
    case 'b2': pos = L(Nc(22, 10, 14), Nc(21, 10, 13)); look = Nc(4, 4, -2); focus = Nc(8, 4, -2); aper = 20; span = 50; break;
    case 'toast': pos = L(Nc(-26, 8, 6), Nc(-25, 8, 7)); look = Nc(-10, 4, 0); focus = Nc(-14, 4, 6); aper = 20; span = 45; break;
    case 'bomb': pos = L(Nc(0, 24, 40), Nc(0, 26, 42)); look = Nc(0, 3, -4); focus = Nc(0, 3, -6); aper = 10; span = 55; break;
    case 'double': pos = L(Nc(30, 14, 8), Nc(29, 14.5, 8)); look = Nc(0, 12, 8); focus = Nc(0, 6, 10); aper = 30; span = 40; break;
    case 'bonks': pos = L(Nc(0, 32, 42), Nc(0, 31, 40)); look = Nc(0, 8, -8); focus = Nc(0, 4, -8); aper = 12; span = 55; shake = sk(T.bonks, .4, .5); break;
    case 'down': pos = L(Nc(28, 12, -2), Nc(27, 13, -1)); look = Nc(0, 10, -12); focus = Nc(0, 6, -12); aper = 12; span = 55; break;
    case 'kind': pos = L(Nc(0, 18, 44), Nc(0, 17, 42)); look = Nc(0, 5, 12); focus = Nc(0, 5, 10); aper = 25; span = 45; break;
    case 'tub': pos = L(Nc(28, 13, 18), Nc(27, 12, 17)); look = Nc(13, 3, 3); focus = Nc(14, 3, 2); aper = 25; span = 45; break;
    case 'flip': pos = L(Nc(-6, 9, 14), Nc(-7, 9, 13)); look = Nc(-8, 5, -7); focus = Nc(-8, 4, -7); aper = 25; span = 45; break;
    case 'jv': pos = L(Nc(5, 9, 6), Nc(4, 9, 5)); look = Nc(-4, 5, -10); focus = Nc(-3, 4, -2); aper = 25; span = 45; break;
    case 'ship': pos = Sc(L(V(0, 16, 22), V(0, 15, 20))); look = Sc(V(0, 4, 0)); focus = Sc(V(0, 4, 0)); aper = 25; span = 35; break;
    case 'imp': { const st2 = S(Math.sin(CREW_AN[1]) * 8, Math.cos(CREW_AN[1]) * 8); pos = S(-1, -3, 13); look = st2.clone().add(V(0, 5, 0)); focus = look; aper = 40; span = 30; break; }
    case 'bw': pos = Bc(L(V(-4, 14, 30), V(4, 13, 28))); look = Bc(V(4, 3, 0)); focus = Bc(V(6, 3, 0)); aper = 15; span = 40; break;
    case 'keep': pos = Kc(L(V(0, 22, 30), V(4, 21, 28))); look = Kc(V(0, 6, -2)); focus = Kc(V(0, 5, -2)); aper = 12; span = 40; break;
    case 'trap': pos = L(Nc(-32, 14, -10), Nc(-31, 14, -9)); look = Nc(-17, 3, 8); focus = Nc(-18, 3, 8); aper = 25; span = 45; break;
    case 'spider': pos = L(Nc(0, 6, 15), Nc(0, 6, 13)); look = Nc(0, 5, 2); focus = Nc(0, 5, 2); aper = 40; span = 40; break;
    case 'attack': pos = L(Nc(-30, 14, 4), Nc(-29, 14, 3)); look = Nc(0, 4, -5); focus = Nc(0, 4, -9); aper = 15; span = 50; break;
    case 'swipe': pos = L(Nc(-24, 10, -2), Nc(-23, 10, -1)); look = Nc(-3, 4, -6); focus = Nc(-4, 4, -7); aper = 20; span = 45; break;
    case 'powers': pos = L(Nc(24, 14, -14), Nc(23, 14, -13)); look = Nc(0, 4, -4); focus = Nc(0, 4, -6); aper = 20; span = 45; break;
    case 'zap': pos = L(Nc(-26, 12, 10), Nc(-25, 12, 9)); look = Nc(2, 5, -4); focus = Nc(2, 5, 0); aper = 20; span = 45; shake = sk([T.zap], .5, .3); break;
    case 'runAway': pos = L(Nc(0, 22, 30), Nc(0, 23, 32)); look = Nc(0, 4, -14); focus = Nc(0, 4, -14); aper = 12; span = 50; break;
    case 'ironGag': pos = L(Nc(-2, 20, 32), Nc(-4, 20, 30)); look = Nc(-14, 6, 4); focus = Nc(-18, 4, 6); aper = 15; span = 50; shake = sk([T.ironTrap], .4, .3); break;
    case 'leave': pos = L(Nc(0, 12, -6), Nc(0, 13, -8)); look = Nc(0, 4, 24); focus = Nc(0, 4, 22); aper = 12; span = 55; break;
    case 'grow': case 'endcard': { const w = eio(seg(t, T.grow[0] - .6, T.end)); pos = Nc(0, 14, 40).lerp(Nc(0, 52, 96), w); look = Nc(0, 6, 4); fov = 48; focus = Nc(0, 5, 10); aper = 10; span = 80; break; }
    default: pos = Nc(0, 18, 50); look = Nc(0, 5, 0); focus = Nc(0, 4, 0); aper = 20; span = 60;
  }
  if (shake > 0) { const fr = Math.floor(t * 24); pos.add(V(hash(fr) - .5, hash(fr + 99) - .5, 0).multiplyScalar(shake * .9)); }
  camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  const k = set.key, fc = focus || look;
  k.target.position.copy(fc); k.position.copy(fc).add(V(-60, 110, 50)); k.target.updateMatrixWorld();
  Object.assign(k.shadow.camera, { left: -span, right: span, top: span, bottom: -span }); k.shadow.camera.updateProjectionMatrix();
  post.dof.focus = camera.position.distanceTo(fc); post.dof.aper = aper; post.dof.maxCoc = 16;
}
const Kc = v => V(KP.x + v.x, KY + v.y, KP.z + v.z), Sc = v => V(SH.x + v.x, SHY + v.y, SH.z + v.z), Bc = v => V(BWp.x + v.x, BY0 + v.y, BWp.z + v.z);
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
  g.font = '700 44px Fredoka'; g.fillStyle = '#ffae2a'; g.fillText('SEASON 17', 0, cy - 118 * sc);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(96 * sc)}px Fredoka`; g.fillText(TITLE, 0, cy - 30 * sc);
  g.fillStyle = '#fff'; g.font = `600 ${Math.round(52 * sc)}px Fredoka`; g.fillText(SUBTITLE, 0, cy + 44 * sc);
}
const headOf = (n, dy = 9.4) => ACT[n].f.root.position.clone().add(V(0, dy, 0));
function hud(t) {
  g.clearRect(0, 0, W, H);
  const flash = (t0, d, c = '255,255,255', k = .9) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) { g.fillStyle = `rgba(${c},${(1 - u) * k})`; g.fillRect(0, 0, W, H); } };
  T.bonks.forEach(b => flash(b, .35, '255,220,120', .45)); flash(T.double, .4, '255,220,120', .4); flash(T.flip, .5, '120,40,160', .45); flash(T.zap, .4, '180,240,255', .4); flash(T.bomb, .4, '160,240,255', .4);
  // name tags
  nameTag(t, T.flyIn + 1.6, T.flyIn + 5, 'Iron Man', headOf('iron', 8.6), '#b3121b'); nameTag(t, T.flyIn + 2.0, T.flyIn + 5, 'Batman', headOf('batman', 8.6), '#2a2d31');
  nameTag(t, 22.0, 25.8, 'Three mayors', SEAT(1).add(V(0, 11.5, 0)), '#6b3fa0');
  [['spider', 'Spider-Man', '#c91a09'], ['botA0', 'Central server', '#3a8fb0'], ['fusA0', 'Fusion server', '#a83fd0'], ['dragA0', 'Dragon server', '#c91a09'], ['toast', 'Mr. Toast', '#55595f'], ['moo', 'Mr. Moo Moo', '#8a5a33']]
    .forEach(([n, l, c], i) => { const ta = T.arrive[0] + ARRIVE.indexOf(n) * .45 + 1.0; nameTag(t, ta, ta + 2.2, l, headOf(n, n === 'moo' ? 7 : 9.4), c); });
  if (inn(t, T.ku[0] + .3, T.ku[1])) nameTag(t, T.ku[0] + .3, T.ku[1], 'Roblox', K(0, -2, 13), '#e4231b');
  nameTag(t, T.kuIron + .6, T.ku[1], 'Iron Man', kuIron.root.position.clone().add(V(0, 8.6, 0)), '#b3121b');
  nameTag(t, T.kuJoin + .6, 40.4, 'Roblox players', N(0, 22, 9.6), '#e4231b');
  nameTag(t, T.toast - .2, T.toast + 2, 'Mr. Toast', headOf('toast', 9), '#55595f');
  nameTag(t, 56.8, T.bomb + 1.4, 'Mr. Moo Moo', headOf('moo', 7), '#8a5a33');
  nameTag(t, T.jv + 1.6, T.jv + 4.6, 'Joker', headOf('joker'), '#6b3fa0'); nameTag(t, T.jv + 1.9, T.jv + 4.6, 'Venom', headOf('venom', 11), '#141418');
  nameTag(t, T.spider + .2, T.spider + 3.6, 'Spider-Man', headOf('spider'), '#c91a09');
  nameTag(t, T.trap - 2.4, T.trap, 'Trap test', N(-18, 6, 10), '#3a3e43');
  if (inn(t, T.keep[0], T.keep[1])) {
    const lv = t < T.lv[0] ? 1 : level(t);
    g.save(); g.fillStyle = 'rgba(18,20,26,.7)'; g.beginPath(); g.roundRect(W - 400, 60, 330, 120, 30); g.fill();
    g.fillStyle = '#f2cd37'; g.font = '700 34px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KEEP IT UP', W - 235, 92);
    g.fillStyle = '#fff'; g.font = '700 50px Fredoka'; g.fillText('LEVEL ' + lv, W - 235, 145); g.restore();
  }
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
  const WORD = { kick: 'KICK!', breath: 'FIRE!', punch: 'POW!', swipe: 'SWIPE!', shoot: 'PEW!', fuse: 'FUSION!' };
  const COLR = { kick: '#7dff7a', breath: '#ffae2a', punch: '#ffd23a', swipe: '#ff9a9a', shoot: '#c9f0a0', fuse: '#d9a0ff' };
  HIT.forEach((h, i) => { if (inn(h.t, T.chaos[0], T.chaos[1] + .1) && i % 2) return; burst(t, h.t + .35, 520 + (i % 3) * 440, 280 + (i % 2) * 70, WORD[h.kind], COLR[h.kind], .8); });
  minions.forEach((m, i) => { if (i % 3 === 0) burst(t, T.drop[0] + i * .32, 600 + i * 120, 300, 'THUD!', '#ffd23a', .6); });
  burst(t, T.toast + .2, 1300, 300, 'ROAR!', '#ffae2a', 1.2);
  stamp(t, T.bomb + .4, T.slowEnd - .6, 'S L O W . . .', '#1d8ac9', 900, 300);
  stamp(t, T.double, T.double + 1.2, 'DOUBLE MAYOR POWER!', '#d9a31a', 1360, 250);
  T.bonks.forEach((b, i) => burst(t, b, 600 + i * 360, 300, 'BONK!', '#ffd23a', .8));
  stamp(t, T.kind, T.kind + 2.6, 'THE KINDEST MAYOR!', '#2fbf4a', 1260, 250);
  stamp(t, T.crewWin, T.imp - .1, 'CREWMATES WIN!', '#1d6fd6', 1100, 220);
  stamp(t, T.imp + .2, T.ship[1], 'THE IMPOSTER: STEVE!', '#e4231b', 1360, 220);
  burst(t, T.bedHit, 1300, 300, 'CRACK!', '#ffd23a', .8); stamp(t, T.bedHit + .5, T.bw[1], 'BED BROKEN!', '#e4231b', 900, 250);
  stamp(t, T.lv[1] + .2, T.keep[1], 'ALL LEVELS!', '#2fbf4a', 900, 300);
  stamp(t, T.trap + .4, T.trap + 2.6, 'THE TRAP WORKS!', '#3a8fb0', 1100, 250);
  burst(t, T.ironTrap + .3, 700, 300, 'WHOOPS!', '#ffd23a', 1.0);
  stamp(t, T.ironTrap + 1.0, T.leave[0] - .2, 'IRON MAN LOSES AGAIN!', '#b3121b', 1360, 250);
  burst(t, T.zap, 1300, 300, 'ZAP!', '#7ff0ff', .9);
  if (t >= T.end) {
    const a = ss(seg(t, T.end, T.end + .6));
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, `rgba(8,10,16,${.6 * a})`); gr.addColorStop(1, `rgba(8,10,16,${.85 * a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(W / 2, 0);
    titleBlock(H / 2 - 60, .95);
    brickIcon(-29, H / 2 + 34, 1);
    g.font = '600 40px Fredoka'; g.fillStyle = '#f2cd37'; g.fillText('A STORY BY RICKY, AGE 8', 0, H / 2 + 112);
    g.font = '600 34px Fredoka'; g.fillStyle = '#fff'; g.fillText('See you in season 18!', 0, H / 2 + 166);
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
function events() {
  const ev = [], A = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  A('title', T.title[0]); CHAPTERS.forEach(c => A('chapter', c[0]));
  A('whoosh', T.flyIn, { v: .6 }); minions.forEach((m, i) => { A('thud', T.drop[0] + i * .32, { v: .5 }); });
  A('pop', T.door, { v: .5 }); A('magic', T.deck, { v: .5 });
  A('magic', T.portal - .6); A('power', T.portal - .4, { d: 1.2, v: .4 }); ARRIVE.forEach((n, i) => A('pop', T.arrive[0] + i * .45, { v: .35 }));
  A('whoosh', T.kuIron, { v: .6 }); A('creep', T.ku[0], { d: 2.5, v: .35 }); players.forEach((p, i) => A('pop', T.kuJoin - .4 + i * .35, { v: .35 }));
  const SND = { kick: 'thwack', breath: 'boom', punch: 'thwack', swipe: 'whoosh', shoot: 'zap', fuse: 'magic' };
  HIT.forEach(h => { A('whoosh', h.t - .2, { v: .3 }); A(SND[h.kind], h.t + .35, { v: .5 }); });
  A('beam', T.toast, { d: 1.8, v: .6 }); A('boom', T.toast + .4, { v: .5 });
  A('whoosh', T.bomb - .8, { v: .4 }); A('bubble', T.bomb, { d: 1.5, v: .6 }); A('wobble', T.bomb + .5, { d: 3, v: .4 });
  A('power', T.double, { d: 1.2 }); A('beam', T.double, { d: 3.4, v: .5 }); T.bonks.forEach(b => { A('whoosh', b - .5, { v: .6 }); A('bonk', b, { v: 1 }); A('boom', b + .05, { v: .5 }); });
  [0, 1].forEach(k => A('pop', T.down[0] + k * 1.2, { v: .6 })); A('whoosh', T.flyAway, { v: .7 });
  A('stamp', T.kind); A('cheer', T.flyAway + .6, { d: 3.5, v: .5 }); A('firework', T.kind + .2, { v: .5 });
  A('bubble', T.tub, { d: 4, v: .5 }); A('cheer', T.party + .4, { d: 2, v: .3 });
  A('magic', T.flip); A('creep', T.flip + .2, { d: 2.5, v: .5 }); A('ding', T.jv + 1.6, { v: .4 });
  A('alarm' in {} ? 'alarm' : 'ding', T.meet, { v: .7 }); A('stamp', T.crewWin); A('cheer', T.crewWin, { d: 1.4, v: .4 }); A('stamp', T.imp + .2); A('boing', T.imp + 1.6, { v: .5 });
  A('crack', T.bedHit, { v: .8 }); A('stamp', T.bedHit + .5); A('cheer', T.bedHit + .8, { d: 1.6, v: .4 });
  KU_HITS.forEach(h => A('boing', h, { v: .35 })); A('stamp', T.lv[1] + .2); A('cheer', T.lv[1] + .2, { d: 1.6, v: .45 });
  A('creak', T.trap - .1, { d: .5, v: .5 }); A('whoosh', T.trap + .1, { v: .5 }); A('stamp', T.trap + .4); A('cheer', T.trap + .5, { d: 1.5, v: .4 });
  A('creep', T.attack, { d: 3, v: .4 }); A('zip', T.webs[0], { v: .6 }); A('zip', T.webs[0] + .4, { v: .6 });
  A('pop', T.mayors, { v: .5 }); A('zap', T.zap, { d: 1, v: .7 }); A('boom', T.zap + .3, { v: .5 });
  A('whoosh', T.runAway, { v: .5 }); A('whoosh', T.ironGag, { v: .7 }); A('creak', T.ironTrap, { d: .4, v: .5 }); A('whoosh', T.ironTrap + .2, { v: .6 }); A('stamp', T.ironTrap + 1.0); A('cheer', T.ironTrap + 1.0, { d: 2, v: .4 });
  A('magic', T.leave[0] - .6, { v: .5 });
  NEW.forEach((o, i) => A('thud', T.grow[0] + i * .45 + .8, { v: .45 }));
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = QS.has('ev') ? events() : null; window.DBG = { camera, post, scene };
window.events = events;
render(parseFloat(QS.get('t') ?? '10'));
window.READY = true;
