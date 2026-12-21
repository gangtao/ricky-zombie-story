// Season 14 toys: the weapon vault (a stone bunker with a round door and racks of weapons), the glowing bridge
// between the two joined servers, Ricky's mega melt ray, a new shield, super gloves, and a Hulkbuster that can melt completely.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic } from './bricks.js';
import { glow } from './figs.js';
import { makeHulk } from './figs11.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);

// the vault: front wall at z=0 (facing +z) with a round door, a lit room behind it, weapons on a rack at the back
export const VDOOR = { r: 6, y: 7, hinge: -6.4 };
export function makeVault() {
  const g = new THREE.Group();
  const STONE = '#6b7075', DARK = '#3a3e43', GOLD = '#d9a31a';
  const W = 36, D = 16, Hh = 17;
  // front wall with a square opening (12 wide, 13 tall)
  const fl = brick(12, 2, STONE, { h: Hh }); fl.position.set(-12, 0, -1); g.add(fl);
  const fr = brick(12, 2, STONE, { h: Hh }); fr.position.set(12, 0, -1); g.add(fr);
  const ft = brick(12, 2, STONE, { h: Hh - 13.6 }); ft.position.set(0, 13.6, -1); g.add(ft);
  // the room: floor, back, sides, roof
  const back = brick(W, 2, STONE, { h: Hh }); back.position.set(0, 0, -D); g.add(back);
  for (const sx of [-1, 1]) { const s = brick(2, D, STONE, { h: Hh }); s.position.set(sx * (W / 2 - 1), 0, -D / 2 - 1); g.add(s); }
  const roof = brick(W + 2, D + 4, DARK, { h: 1.2 }); roof.position.set(0, Hh, -D / 2 - 1); g.add(roof);
  const floor = brick(W - 4, D - 2, '#8a8f94', { h: .2 }); floor.position.set(0, 0, -D / 2 - 1); g.add(floor);
  // gold trim and a big sign plate over the door
  for (const y of [.6, Hh - .6]) { const t = box(W, .5, .4, plastic(GOLD)); t.position.set(0, y, .1); g.add(t); }
  const sign = box(14, 2.4, .4, plastic('#1b1b22')); sign.position.set(0, 15.2, .2); g.add(sign);
  for (let k = 0; k < 5; k++) { const s = box(1.2, 1.2, .3, glow('#ffd23a', 1.6)); s.position.set(-4.8 + k * 2.4, 15.2, .45); s.rotation.z = Math.PI / 4; g.add(s); }
  // the round door, hinged on its left edge
  const door = new THREE.Group(); door.position.set(VDOOR.hinge, VDOOR.y, .5); g.add(door);
  const disk = new THREE.Mesh(new THREE.CylinderGeometry(VDOOR.r, VDOOR.r, 1.2, 40), new THREE.MeshPhysicalMaterial({ color: '#a0a5a9', metalness: .55, roughness: .35, clearcoat: .5 }));
  disk.rotation.x = Math.PI / 2; disk.position.set(-VDOOR.hinge, 0, 0); door.add(disk);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(VDOOR.r, .35, 10, 40), plastic(GOLD)); rim.position.set(-VDOOR.hinge, 0, .55); door.add(rim);
  const wheel = new THREE.Group(); wheel.position.set(-VDOOR.hinge, 0, .8); door.add(wheel);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(.8, .8, .6, 20), plastic(GOLD)); hub.rotation.x = Math.PI / 2; wheel.add(hub);
  for (let k = 0; k < 3; k++) { const s = box(5.6, .45, .45, plastic(GOLD)); s.rotation.z = k * Math.PI / 3; wheel.add(s); }
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, b = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .3, 10), plastic(DARK)); b.rotation.x = Math.PI / 2; b.position.set(-VDOOR.hinge + Math.cos(a) * 4.6, Math.sin(a) * 4.6, .6); door.add(b); }
  // warm light inside
  const lamp = new THREE.PointLight('#ffd08a', 0, 40, 1.3); lamp.position.set(0, 10, -8); g.add(lamp);
  // the rack on the back wall: two blasters, a shield, a pair of gloves, the mega ray, plus spare weapons
  const rack = box(30, .5, 1.6, plastic('#6b4a2a')); rack.position.set(0, 6, -14.2); g.add(rack);
  const rack2 = box(30, .5, 1.6, plastic('#6b4a2a')); rack2.position.set(0, 10.5, -14.2); g.add(rack2);
  const spares = [];
  for (let k = 0; k < 6; k++) { const s = makeSpare(k); s.position.set(-12.5 + k * 5, 11.2, -14.2); g.add(s); spares.push(s); }
  return { root: sh(g), door, wheel, lamp, spares };
}
function makeSpare(k) {   // a decoration weapon for the top shelf
  const g = new THREE.Group(); const c = ['#5fb8ff', '#7dff7a', '#ff8ad8', '#ffd23a', '#ff7a2a', '#b35cff'][k];
  if (k % 3 === 0) { const s = box(.5, 4, .5, plastic('#a0a5a9')); s.position.y = 2; g.add(s); const h = box(1.6, .4, .6, plastic('#1b1b22')); h.position.y = .6; g.add(h); const e = box(.6, 3, .52, glow(c, 1.6)); e.position.y = 2.4; g.add(e); }
  else if (k % 3 === 1) { const b = box(1.0, 1.0, 2.6, plastic(c)); b.position.y = 1.0; g.add(b); const t = new THREE.Mesh(new THREE.SphereGeometry(.45, 12, 10), glow(c, 2)); t.position.set(0, 1.0, 1.5); g.add(t); }
  else { const o = new THREE.Mesh(new THREE.SphereGeometry(1.1, 18, 14), glow(c, 1.4)); o.position.y = 1.2; g.add(o); }
  return g;
}
// the bridge between the servers: n tiles from x=0 along +x, each pops in on its own
export function makeBridge(len = 46, w = 7, n = 16) {
  const g = new THREE.Group(), tiles = [];
  const L = len / n;
  for (let k = 0; k < n; k++) {
    const t = new THREE.Group(); t.position.set(L * (k + .5), 0, 0); g.add(t);
    const p = brick(L - .1, w, k % 2 ? '#3a3e43' : '#45494f', { h: PLATE }); p.position.y = -PLATE; t.add(p);
    for (const sz of [-1, 1]) { const r = box(L, .5, .5, glow('#62e0ff', 2.2)); r.position.set(0, .9, sz * (w / 2 - .3)); t.add(r); const post = box(.4, 1.1, .4, plastic('#a0a5a9')); post.position.set(-L / 2 + .3, .45, sz * (w / 2 - .3)); t.add(post); }
    tiles.push(t);
  }
  return { root: sh(g), tiles };
}
// Ricky's mega melt ray: bigger, with three glowing rings and a dish; barrel along -y of the hand like the old one
export function makeMegaRay() {
  const g = new THREE.Group();
  const b = box(1.3, 1.4, 1.8, plastic('#e4731b')); b.position.set(0, -.3, .2); g.add(b);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, 1.6, 14), glow('#ffb52a', 1.2)); tank.rotation.x = Math.PI / 2; tank.position.set(0, .3, -.6); g.add(tank);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.48, .6, 3.0, 16), plastic('#55595c')); bar.position.set(0, -2.1, .3); g.add(bar);
  for (const y of [-1.2, -2.0, -2.8]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.62, .12, 6, 18), glow('#ffb52a', 1.8)); r.rotation.x = Math.PI / 2; r.position.set(0, y, .3); g.add(r); }
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(1.1, .5, .5, 20), plastic(COL.yellow)); dish.position.set(0, -3.8, .3); g.add(dish);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(.5, 14, 10), glow('#ffd23a', 3)); tip.position.set(0, -4.1, .3); g.add(tip);
  g.tip = tip; return sh(g);
}
// Steve's new shield: bigger, blue with a silver rim and a glowing brick emblem
export function makeShield2() {
  const g = new THREE.Group();
  const d = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, .35, 32), new THREE.MeshPhysicalMaterial({ color: '#1d4fa0', roughness: .35, clearcoat: .6 })); d.rotation.x = Math.PI / 2; g.add(d);
  const r = new THREE.Mesh(new THREE.TorusGeometry(2.0, .2, 8, 32), new THREE.MeshPhysicalMaterial({ color: '#dfe4e8', metalness: .6, roughness: .3 })); g.add(r);
  const e = box(1.4, .8, .3, glow('#62e0ff', 2)); e.position.z = .2; g.add(e);
  for (const sx of [-1, 1]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .3, 10), glow('#62e0ff', 2)); s.rotation.x = Math.PI / 2; s.position.set(sx * .35, .5, .25); g.add(s); }
  return sh(g);
}
// super gloves: big red boxing gloves with a glowing band
export function makeGlove() {
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.SphereGeometry(.95, 18, 14), new THREE.MeshPhysicalMaterial({ color: '#e4231b', roughness: .3, clearcoat: .7 })); m.scale.set(1, 1.15, 1); m.position.y = -.3; g.add(m);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, .45, 16), glow('#ffd23a', 1.8)); band.position.y = .55; g.add(band);
  return sh(g);
}
// the Hulkbuster again, with every part able to glow and melt into a puddle
export function makeMeltHulk() {
  const h = makeHulk();
  const mats = [];
  h.root.traverse(o => { if (o.isMesh && o.material.metalness !== undefined && !(o.material.emissiveIntensity > 1)) { o.material = o.material.clone(); o.material.emissive = new THREE.Color('#000000'); o.material.userData.base = o.material.color.clone(); mats.push(o.material); } });
  const pud = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.15, .5, 40), new THREE.MeshStandardMaterial({ color: '#8a1a0d', emissive: '#ff6a10', emissiveIntensity: 1.8, roughness: .25 }));
  pud.visible = false; pud.castShadow = false; pud.receiveShadow = true;
  const blobs = [...Array(7)].map((_, i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), pud.material); b.scale.set(1, .35, 1); b.position.set(Math.cos(i * 2.4) * .7, .1, Math.sin(i * 2.4) * .7); pud.add(b); return b; });
  const RED = new THREE.Color('#ff2a10'), ORA = new THREE.Color('#ff7a10'), YEL = new THREE.Color('#ffd84a');
  const basePose = h.pose;
  // p.heat 0..1 (red -> orange -> yellow glow), p.melt2 0..1 (sags into a puddle), p.cool 0..1 (the puddle cools down)
  h.pose = p => {
    basePose(p);
    const heat = p.heat ?? 0, m2 = p.melt2 ?? 0, cool = p.cool ?? 0;
    const c = heat < .5 ? RED.clone().lerp(ORA, heat * 2) : ORA.clone().lerp(YEL, (heat - .5) * 2);
    mats.forEach(m => { m.emissive.copy(c); m.emissiveIntensity = heat > 0 ? .15 + heat * .75 : 0; m.color.copy(m.userData.base).lerp(c, heat * .4); });
    const s = Math.pow(m2, 1.2);
    h.body.scale.set(1 + s * .55, Math.max(.03, 1 - s * .97), 1 + s * .45);
    h.body.visible = m2 < .985;
    pud.visible = m2 > .15;
    const r = .5 + 6.5 * Math.min(1, m2 * 1.15);
    pud.position.set(h.root.position.x, h.root.position.y + .25, h.root.position.z); pud.scale.set(r, 1, r * .85);
    pud.material.emissiveIntensity = 1.0 * (1 - cool) + .05; pud.material.color.set('#6a1208').lerp(new THREE.Color('#4a4448'), cool);
    pud.material.emissive.set(cool > .5 ? '#ff4a08' : '#ff7a10');
    blobs.forEach((b, i) => { b.scale.set(1, .35 + .15 * Math.sin(p.t * 3 + i) * (1 - cool), 1); });
  };
  h.puddle = pud;
  return h;
}
