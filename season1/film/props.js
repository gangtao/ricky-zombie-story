// Props built from bricks (pots, formula, cages, the one-wheeled motorcycle, the flying submarine, a spaceship, vacuums)
// plus brick effects (zap beams, puffs) and one real object: an orange.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, mesh, roundGeo, brickGeo, plastic } from './bricks.js';
import { glow } from './figs.js';
import { hash } from '/core/lib.js';

const sh = o => { o.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return o; };
const trans = (color, op = .55) => new THREE.MeshPhysicalMaterial({ color, roughness: .05, transparent: true, opacity: op, clearcoat: 1, depthWrite: false });
export const TR = { lime: trans('#9dff4a', .7), clear: trans('#e8f6ff', .28), purple: trans('#b35cff', .75), orange: trans('#ffae2a', .8) };

export function makePot() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.5, 2.4, 32), plastic('#2c2f33')); body.position.y = 1.4; g.add(body);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.9, .25, 10, 32), plastic('#3c4045')); rim.rotation.x = Math.PI / 2; rim.position.y = 2.6; g.add(rim);
  for (let i = 0; i < 3; i++) { const l = brick(1, 1, '#2c2f33', { h: PLATE * 2, tile: true }); const a = i / 3 * Math.PI * 2; l.position.set(Math.cos(a) * 1.1, 0, Math.sin(a) * 1.1); g.add(l); }
  const brew = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, .1, 32), glow('#8dff3a', 1.1)); brew.position.y = 2.45; g.add(brew);
  const bubbles = [0, 1, 2, 3].map(i => { const b = new THREE.Mesh(new THREE.SphereGeometry(.28, 12, 8), glow('#b8ff6a', 1.3)); g.add(b); return b; });
  sh(g);
  return { root: g, update(t, on = 1) { bubbles.forEach((b, i) => { const u = (t * .9 + i * .27) % 1; b.position.set(Math.cos(i * 2.1) * .8, 2.5 + u * 1.2 * on, Math.sin(i * 2.1) * .8); b.scale.setScalar((1 - u) * on + .001); }); } };
}
export function makeBottle(c = TR.lime) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(roundGeo(.5, BRICK), c); g.add(b);
  const n = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .4, 12), c); n.position.y = BRICK + .2; g.add(n);
  const k = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .22, 12), plastic('#7a4b25')); k.position.y = BRICK + .5; g.add(k);
  return g;
}
// zapper the villain holds: small grey gun with a lime tip
export function makeZapper() {
  const g = new THREE.Group();
  const b = brick(1, 2, COL.dgray, { h: PLATE * 2, tile: true }); b.position.set(0, -.4, 0); g.add(b);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .5, 16), glow('#8dff3a', 1.2)); tip.rotation.x = Math.PI / 2; tip.position.set(0, 0, 1.2); g.add(tip);
  return sh(g);
}

// beam of glowing round plates travelling from A to B
export function makeBeam(scene, n = 14, color = '#8dff3a') {
  const mat = glow(color, 2.2);
  const parts = [...Array(n)].map(() => { const m = new THREE.Mesh(roundGeo(.5, PLATE), mat); m.visible = false; scene.add(m); return m; });
  return {
    update(t, t0, dur, A, B) {
      const on = t >= t0 && t < t0 + dur;
      parts.forEach((m, i) => {
        if (!on) { m.visible = false; return; }
        const u = ((t - t0) * 3 + i / n) % 1, k = (t - t0) / dur;
        m.visible = u < Math.min(1, k * 3); m.position.lerpVectors(A, B, u); m.position.y += Math.sin(u * Math.PI) * 1.2 + Math.sin(i * 7 + t * 40) * .12;
        m.rotation.set(i, i * 2, 0); m.scale.setScalar(.6 + .5 * hash(i + Math.floor(t * 12)));
      });
    }
  };
}

// a puff of round bricks bursting out (stop-motion smoke)
export function makePuffs(scene, cols = [COL.white]) {
  const pool = [...Array(60)].map((_, i) => { const m = mesh(roundGeo(hash(i * 3.1) < .5 ? 1 : .5, BRICK * .66), cols[i % cols.length]); m.visible = false; scene.add(m); return m; });
  const list = [];
  return {
    add(t0, pos, n = 14, col, size = 1) { list.push({ t0, pos: pos.clone(), n, col, size }); },
    update(t) {
      let k = 0; pool.forEach(m => m.visible = false);
      for (const p of list) {
        const u = (t - p.t0) / .9; if (u < 0 || u > 1) { k += p.n; continue; }
        for (let i = 0; i < p.n && k < pool.length; i++, k++) {
          const m = pool[k], a = i / p.n * Math.PI * 2 + hash(i + p.t0) * .6, r = (1.5 + hash(i * 1.7 + p.t0) * 3) * Math.sqrt(u) * p.size;
          m.visible = true; m.position.set(p.pos.x + Math.cos(a) * r, p.pos.y + (hash(i * 5.3) * 3 + 1) * u * p.size, p.pos.z + Math.sin(a) * r);
          m.scale.setScalar((1 - u * u) * p.size * (.6 + hash(i) * .6) + .001);
          if (p.col) m.material = plastic(p.col);
        }
      }
    }
  };
}

// the real orange: a fruit on the desk, huge next to the bricks
export function makeOrange() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#808080'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(0,0,0,${.12 + Math.random() * .2})`; x.beginPath(); x.arc(Math.random() * 256, Math.random() * 256, .8 + Math.random() * 1.4, 0, 7); x.fill(); }
  const bump = new THREE.CanvasTexture(c); bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(3, 2);
  const g = new THREE.Group();
  const fruit = new THREE.Mesh(new THREE.SphereGeometry(3.6, 64, 48), new THREE.MeshPhysicalMaterial({ color: '#f07c12', roughness: .55, bumpMap: bump, bumpScale: .9, clearcoat: .35, clearcoatRoughness: .4, sheen: .3 }));
  fruit.scale.y = .94; g.add(fruit);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(.25, .3, .4, 10), new THREE.MeshStandardMaterial({ color: '#5d6b2a', roughness: .8 })); stem.position.y = 3.4; g.add(stem);
  const leaf = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8), new THREE.MeshStandardMaterial({ color: '#3f7d2a', roughness: .6 })); leaf.scale.set(1.3, .12, .55); leaf.position.set(.9, 3.5, 0); leaf.rotation.z = .3; g.add(leaf);
  return sh(g);
}

// cage that drops over something: transparent glass (owner's power) or iron bars
export function makeCage(w, d, h, kind = 'glass') {
  const g = new THREE.Group(), parts = [];
  if (kind === 'glass') {
    for (const [px, pz, pw, pd] of [[0, d / 2, w, .3], [0, -d / 2, w, .3], [w / 2, 0, .3, d], [-w / 2, 0, .3, d]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(pw, h, pd), TR.clear); m.position.set(px, h / 2, pz); g.add(m); parts.push(m); }
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + .3, .3, d + .3), TR.clear); roof.position.y = h; g.add(roof); parts.push(roof);
    for (const [px, pz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const p = brick(1, 1, COL.yellow, { h, tile: true }); p.position.set(px * w / 2, 0, pz * d / 2); g.add(p); }
  } else {
    for (let i = 0; i <= w; i += 1.5) for (const sz of [-1, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, h, 10), plastic('#2c2f33')); b.position.set(-w / 2 + i, h / 2, sz * d / 2); b.castShadow = true; g.add(b); }
    for (let i = 0; i <= d; i += 1.5) for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, h, 10), plastic('#2c2f33')); b.position.set(sx * w / 2, h / 2, -d / 2 + i); b.castShadow = true; g.add(b); }
    const roof = brick(w + 1, d + 1, '#3c4045', { h: PLATE }); roof.position.y = h; g.add(roof);
    const lock = brick(1, 1, COL.yellow, { tile: true }); lock.position.set(0, h * .45, d / 2 + .4); g.add(lock);
  }
  return sh(g);
}

// the one-wheeled motorcycle
export function makeUnicycle() {
  const g = new THREE.Group(), wheel = new THREE.Group(); g.add(wheel); wheel.position.y = 2.4;
  const tire = new THREE.Mesh(new THREE.TorusGeometry(1.9, .55, 16, 40), plastic('#1d1d1f')); tire.rotation.y = Math.PI / 2; wheel.add(tire);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, .5, 24), plastic(COL.lgray)); hub.rotation.z = Math.PI / 2; wheel.add(hub);
  for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(.3, .25, 2.6), plastic(COL.red)); s.rotation.x = i * Math.PI / 4; wheel.add(s); }
  for (const sx of [-1, 1]) { const f = brick(1, 1, COL.red, { h: 3, tile: true }); f.position.set(sx * .75, 2.4, 0); f.scale.x = .4; g.add(f); }
  const seat = brick(2, 3, '#1b2a34', { h: PLATE * 2 }); seat.position.set(0, 5.3, -.5); g.add(seat);
  const tank = brick(2, 2, COL.red); tank.position.set(0, 5.3 + PLATE * 2, 1.0); g.add(tank);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, 4, 10), plastic(COL.lgray)); bar.rotation.z = Math.PI / 2; bar.position.set(0, 7.3, 1.8); g.add(bar);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .3, 16), glow('#fff2b0', 1.5)); lamp.rotation.x = Math.PI / 2; lamp.position.set(0, 6.6, 2.1); g.add(lamp);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, 2.4, 10), plastic(COL.lgray)); pipe.rotation.x = 1.2; pipe.position.set(.9, 4.8, -1.9); g.add(pipe);
  sh(g);
  return { root: g, wheel, SEAT: 5.3 + PLATE * 2 };
}

// flying submarine
export function makeSub() {
  const g = new THREE.Group(), prop = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.CapsuleGeometry(2.4, 7, 8, 32), plastic(COL.yellow)); hull.rotation.x = Math.PI / 2; g.add(hull);
  const tower = brick(2, 3, COL.yellow, { h: BRICK * 1.5 }); tower.position.set(0, 2, .5); g.add(tower);
  const peri = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, 2, 10), plastic(COL.lgray)); peri.position.set(0, 4.6, 1.2); g.add(peri);
  for (let i = -1; i <= 1; i++) for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .2, 20), glow('#7cd9ff', .6)); p.rotation.z = Math.PI / 2; p.position.set(sx * 2.38, .3, i * 2.2); g.add(p); }
  for (const sx of [-1, 1]) { const w = brick(4, 2, COL.red, { h: PLATE }); w.position.set(sx * 4, -.2, .5); g.add(w); }
  const fin = brick(1, 3, COL.red, { h: BRICK * 2 }); fin.position.set(0, .4, -5.4); g.add(fin);
  const fin2 = brick(5, 2, COL.red, { h: PLATE }); fin2.position.set(0, 0, -5.6); g.add(fin2);
  prop.position.z = -6.4; g.add(prop);
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.4, 2.4, .15), plastic(COL.lgray)); b.rotation.z = i * Math.PI * 2 / 3; b.position.set(0, 0, 0); prop.add(b); }
  const top = new THREE.Group(); top.position.set(0, 3.4, -.8); g.add(top);
  for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(6, .12, .5), plastic(COL.dgray)); b.rotation.y = i * Math.PI / 2; top.add(b); }
  sh(g);
  return { root: g, prop, top };
}

// Ricky's spaceship
export function makeShip() {
  const g = new THREE.Group();
  const body = brick(3, 7, COL.white, { h: BRICK * 1.5 }); body.position.y = 0; g.add(body);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(1.5, 3, 4), plastic(COL.white)); nose.rotation.set(Math.PI / 2, Math.PI / 4, 0); nose.position.set(0, 1, 5); nose.scale.set(1, 1, .6); g.add(nose);
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(1.25, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), trans('#5fd0ff', .45)); canopy.position.set(0, BRICK * 1.5, 1.4); canopy.scale.z = 1.6; g.add(canopy);
  for (const sx of [-1, 1]) {
    const w = brick(4, 4, COL.blue, { h: PLATE }); w.position.set(sx * 3.4, .5, -1.2); g.add(w);
    const tipc = brick(1, 2, COL.red, { h: BRICK }); tipc.position.set(sx * 5, .5, -1.6); g.add(tipc);
  }
  const fin = brick(1, 2, COL.blue, { h: BRICK * 2 }); fin.position.set(0, BRICK * 1.5, -2.6); g.add(fin);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(.9, 2.6, 16), glow('#ffb02a', 2.5)); flame.rotation.x = -Math.PI / 2; flame.position.set(0, .9, -4.8); g.add(flame);
  sh(g); flame.castShadow = false;
  return { root: g, flame, SEAT: [0, BRICK * 1.5 - 2.4, 1.4] };
}

// handheld vacuum: red body, grey hose, nozzle
export function makeVacuum() {
  const g = new THREE.Group();
  const body = brick(2, 2, COL.red, { h: BRICK * 1.5 }); body.position.set(0, 0, -1); g.add(body);
  const dust = new THREE.Mesh(new THREE.CylinderGeometry(.8, .8, 1.6, 20), TR.clear); dust.position.set(0, 1.1, -1); g.add(dust);
  const hose = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 4.6, 12), plastic(COL.dgray)); hose.rotation.x = Math.PI / 2; hose.position.set(0, .7, 2.1); g.add(hose);
  const nz = brick(2, 1, COL.black, { h: PLATE * 2, tile: true }); nz.position.set(0, .3, 4.6); g.add(nz);
  return sh(g);
}

export function makePowerCube() {
  const g = new THREE.Group();
  const c = new THREE.Mesh(brickGeo(2, 2, 2), glow('#c06bff', 1.4)); c.position.y = -1; g.add(c);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 16), trans('#d9a3ff', .18)); g.add(halo);
  return { root: g, halo };
}

// "no more cows" sign: a cow-patterned tile with a big red X
export function makeSign() {
  const g = new THREE.Group();
  const post = brick(1, 1, '#6b4426', { h: BRICK * 3 }); g.add(post);
  const board = brick(6, 1, COL.white, { h: BRICK * 4, tile: true }); board.position.y = BRICK * 3; g.add(board);
  for (const [x, y, w, h] of [[-1.6, 5.4, 1.4, 1.1], [1.2, 7.2, 1.2, .9], [.4, 4.6, 1, .8], [-1, 7.4, .8, .7]]) { const s = new THREE.Mesh(new THREE.BoxGeometry(w, h, .1), plastic(COL.black)); s.position.set(x, y, .55); g.add(s); }
  const xs = [.785, -.785].map(r => { const b = new THREE.Mesh(new THREE.BoxGeometry(6, .7, .2), plastic(COL.red)); b.rotation.z = r; b.position.set(0, 6.2, .7); g.add(b); return b; });
  sh(g);
  return { root: g, xs };
}

// scattered mess (bricks left behind when everyone vanished) — positions are stable
export function makeMess(scene, n, area, seed = 3) {
  const PAL = [COL.red, COL.blue, COL.yellow, COL.white, COL.orange, COL.lgray, COL.azure, COL.black, COL.tan, COL.lime];
  return [...Array(n)].map((_, i) => {
    const d = [[1, 2], [2, 2], [1, 1], [1, 3], [2, 4]][Math.floor(hash(i * 3 + seed) * 5)];
    const m = brick(d[0], d[1], PAL[Math.floor(hash(i * 7 + seed) * PAL.length)], { h: hash(i * 11 + seed) < .3 ? PLATE : BRICK });
    const x = area[0] + hash(i * 13.1 + seed) * (area[1] - area[0]), z = area[2] + hash(i * 17.7 + seed) * (area[3] - area[2]);
    m.userData.home = new THREE.Vector3(x, .3, z); m.userData.ry = hash(i * 5.5) * Math.PI; m.position.copy(m.userData.home); m.rotation.y = m.userData.ry; m.visible = false; scene.add(m); return m;
  });
}
