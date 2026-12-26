// The sandbox world: raked sand, clay hills, a clay sky with cotton-ball clouds, and the props
import * as THREE from 'three';
import { cone, ball, box, col, bake, clay, noise3, toGeo, skin } from './clay.js';
import { hash, clamp, mulberry, ss } from '/core/lib.js';
export const M = {
  sand: clay({ print: .25, grain: .55, spark: .2, rough: .95, scale: .08, gscale: .24, sheen: .15, useWorld: true }),
  hero: clay({ print: .55, grain: .34, spark: .13, rough: .85, scale: .15, gscale: .27, mix2: '#ffe9e2', mf: .4 }),
  goo: clay({ print: .7, grain: .05, spark: .05, rough: .42, scale: .15, gscale: .4, mix2: '#565863', mf: .5, sheen: .5 }),
  clay: clay({ print: 1.1, grain: .06, spark: .05, rough: .62, scale: .17 }),
  small: clay({ print: .6, grain: .05, spark: .04, rough: .6, scale: .3 }),
  sky: clay({ print: 1.5, grain: 0, spark: 0, rough: 1, scale: .017, useWorld: true, emissive: .55, sheen: 0 }),
  fire: clay({ print: .6, grain: 0, spark: 0, rough: .8, scale: .2, emissive: .42, sheen: 0 }),
};
export const groundY = (x, z) => { const d = Math.hypot(x * .85, z), k = ss((d - 21) / 26), back = z < -10 ? ss((-z - 10) / 22) : 0; return (noise3(x * .06 + 9, 0, z * .06) - .35) * 9 * k * (z > 12 ? .25 : 1) + back * 1.5 + (noise3(x * .22, 3, z * .22) - .5) * .5 * (1 - k * .5) - .12 + .07 * Math.sin((z + 1.6 * Math.sin(x * .16) + noise3(x * .1, 7, z * .1) * 5) * 2.1) * (1 - k * .6); };
function ground() {
  const g = new THREE.PlaneGeometry(260, 190, 420, 310); g.rotateX(-Math.PI / 2); const p = g.attributes.position, c = new Float32Array(p.count * 3), A = col('#e6b777'), B = col('#cf8f58'), C = col('#f3d6a0');
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 20; p.setZ(i, z); p.setY(i, groundY(x, z)); const n = noise3(x * .07, 5, z * .07), m = noise3(x * .2 + 40, 5, z * .2); for (let k = 0; k < 3; k++) c[i * 3 + k] = A[k] + (B[k] - A[k]) * clamp(n * 1.6 - .5) + (C[k] - A[k]) * clamp(m - .5); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, M.sand); m.receiveShadow = true; return m;
}
export const tree = (h, c, s) => { const ps = [cone([0, -.5, 0], [.1, h * .5, 0], .42, .3, col('#8a5a34'), { k: .1 })]; for (let i = 0; i < 6; i++) ps.push(ball([(hash(i + s) - .5) * h * .5, h * (.6 + hash(i * 3 + s) * .35), (hash(i * 5 + s) - .5) * h * .4], h * (.17 + hash(i + s * 2) * .08), col(c), { k: .25 })); return bake(ps, M.clay, { cell: .14, lump: .08 }); };
export const cactus = s => bake([cone([0, -.5, 0], [0, 3.6, 0], .62, .55, col('#4f9a58'), { k: .1 }), cone([0, 1.5, 0], [1.2, 1.7, 0], .34, .34, col('#4f9a58')), cone([1.2, 1.7, 0], [1.25, 2.9, 0], .34, .3, col('#4f9a58')), cone([0, 2.1, 0], [-1.05, 2.2, 0], .3, .3, col('#4f9a58')), cone([-1.05, 2.2, 0], [-1.1, 3.2, 0], .3, .26, col('#4f9a58')), ball([0, 4.2, 0], .3, col('#ff7ab0'), { k: .05 })], M.clay, { cell: .11, lump: .05, seed: s });
export function flower(c = '#ff5a8a', mid = '#ffd23a') { const ps = [cone([0, -.3, 0], [.08, 1.5, 0], .1, .09, col('#4f9a4a'), { k: .05 }), cone([.05, .6, 0], [.6, .95, .1], .13, .05, col('#4f9a4a'), { k: .08 })]; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; ps.push(cone([.08 + Math.cos(a) * .22, 1.7 + Math.sin(a) * .22, 0], [.08 + Math.cos(a) * .5, 1.7 + Math.sin(a) * .5, .05], .18, .2, col(c), { k: .04 })); } ps.push(ball([.08, 1.7, .14], .24, col(mid), { k: .02 })); return bake(ps, M.small, { cell: .06, lump: .02 }); }
export const rock = (s, c = '#a58a78') => bake([0, 1, 2, 3].map(i => ball([(hash(i + s) - .5) * 1.2, .3 + hash(i * 2 + s) * .4, (hash(i * 3 + s) - .5) * 1], .5 + hash(i * 5 + s) * .35, col(c), { k: .2 })), M.clay, { cell: .1, lump: .1, seed: s });
export function sword() { const B = col('#bfe6ff'), G = col('#ffc62e'); return bake([cone([0, -.9, 0], [0, .5, 0], .24, .22, col('#8a4a2a'), { k: .04 }), ball([0, -1.15, 0], .34, G, { k: .04 }), cone([-1.05, .72, 0], [1.05, .72, 0], .25, .25, G, { k: .05 }), box([0, 3.0, 0], [.48, 2.3, .15], .12, B, { k: .05 }), cone([0, 5.1, 0], [0, 6.05, 0], .42, .05, B, { k: .25 }), cone([0, 1.1, .1], [0, 4.9, .1], .09, .07, col('#eefaff'), { k: .02 })], M.small, { cell: .075, lump: .03 }); }
export function shovel() { const R = col('#e63a2e'), Y = col('#ffc62e'); return bake([cone([-.55, -1.2, 0], [.55, -1.2, 0], .2, .2, R, { k: .05 }), cone([-.5, -1.2, 0], [0, -.35, 0], .16, .16, R, { k: .05 }), cone([.5, -1.2, 0], [0, -.35, 0], .16, .16, R, { k: .05 }), cone([0, -.4, 0], [0, 2.8, 0], .2, .2, R, { k: .05 }), box([0, 3.9, 0], [.95, 1.2, .16], .15, Y, { k: .1 }), cone([0, 4.7, 0], [0, 5.4, 0], .75, .15, Y, { k: .2 }), cone([-.95, 3.0, .2], [-.95, 4.6, .2], .16, .14, Y, { k: .1 }), cone([.95, 3.0, .2], [.95, 4.6, .2], .16, .14, Y, { k: .1 }), cone([-.8, 2.8, .1], [.8, 2.8, .1], .2, .2, Y, { k: .1 })], M.small, { cell: .075, lump: .03 }); }
export function buildSet(scene) {
  const S = {}; scene.add(ground());
  const sky = new THREE.SphereGeometry(150, 96, 48), n = sky.attributes.position, c = new Float32Array(n.count * 3), a = col('#ffe9c8'), b = col('#7ec8ee'), d = col('#3b93d6');
  for (let i = 0; i < n.count; i++) { const y = n.getY(i) / 150, w = noise3(n.getX(i) * .03, n.getY(i) * .06, n.getZ(i) * .03) - .5, u = clamp(y * 2.6 + w * .5), v = clamp(y * 1.6 - .35 + w * .5); for (let k = 0; k < 3; k++) { const e = a[k] + (b[k] - a[k]) * u; c[i * 3 + k] = e + (d[k] - e) * v; } } sky.setAttribute('color', new THREE.BufferAttribute(c, 3));
  M.sky.side = THREE.BackSide; S.sky = new THREE.Mesh(sky, M.sky); S.sky.position.set(0, -6, -10); scene.add(S.sky);
  // hills, one colour per layer
  const hill = (x, z, r, h, cl, s) => { const ps = [cone([0, -r * .5, 0], [0, h - r * .4, 0], r, r * .42, col(cl), { k: 3 })]; for (let i = 0; i < 5; i++) ps.push(ball([(hash(i + s) - .5) * r * 2.2, h * hash(i * 2 + s) * .3 - 2, (hash(i * 3 + s) - .5) * r * .6], r * (.35 + hash(i * 7 + s) * .3), col(cl), { k: 4 })); const m = bake(ps, M.clay, { cell: .7, lump: .6, lf: .16, seed: s }); m.position.set(x, 0, z); m.castShadow = false; scene.add(m); };
  hill(-52, -62, 17, 21, '#e08a5a', 1); hill(-20, -74, 19, 25, '#c96f4e', 2); hill(16, -70, 17, 20, '#e6a062', 3); hill(50, -62, 18, 26, '#c96f4e', 4); hill(82, -48, 17, 18, '#e08a5a', 5); hill(-84, -44, 18, 19, '#c96f4e', 6);
  hill(-36, -44, 9, 8, '#8fb56a', 7); hill(34, -44, 10, 9, '#7ba65e', 8); hill(2, -50, 11, 8, '#a9c274', 9);
  S.clouds = [[-46, 42, -84, 1.3], [8, 52, -92, 1.7], [54, 44, -80, 1.2], [-88, 48, -60, 1.4], [92, 52, -50, 1.3]].map(([x, y, z, s], i) => { const ps = []; for (let k = 0; k < 7; k++) ps.push(ball([(k - 3) * 2.1, Math.sin(k * 1.1) * 1.1 + hash(k + i * 9), (hash(k * 3 + i) - .5) * 2], 2 + hash(k * 5 + i) * 1.5, col('#fffaf2'), { k: .9 })); const m = bake(ps, M.clay, { cell: .4, lump: .3, lf: .3, seed: i }); m.scale.setScalar(s); m.position.set(x, y, z); m.castShadow = m.receiveShadow = false; m.userData.x = x; scene.add(m); return m; });
  { const ps = [box([0, 0, 0], [4.6, 4.6, 1], 1, col('#ffd23a')), ball([0, 0, 0], 4.8, col('#ffd23a'), { k: 1 })]; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; ps.push(cone([Math.cos(a) * 5.6, Math.sin(a) * 5.6, 0], [Math.cos(a) * 8.4, Math.sin(a) * 8.4, 0], 1.05, .3, col('#ffac2a'), { k: .1 })); } S.sun = bake(ps, M.clay, { cell: .35, lump: .2 }); S.sun.position.set(-30, 47, -96); S.sun.castShadow = S.sun.receiveShadow = false; scene.add(S.sun); }
  const put = (m, x, z, s = 1, ry = 0) => { m.position.set(x, groundY(x, z), z); m.scale.setScalar(s); m.rotation.y = ry; scene.add(m); return m; };
  put(tree(6, '#5aa552', 1), -25, -20, 1.3); put(tree(5, '#7fb84a', 4), -30, -14, 1.1, 2); put(tree(6, '#5aa552', 8), 27, -22, 1.35, 1); put(tree(5, '#8cc152', 12), 33, -16, 1); put(tree(5.5, '#6cb04a', 15), 8, -30, 1.2);
  put(cactus(1), -20, -12, 1.15, .3); put(cactus(2), 21, -13, 1.25, -.5); put(cactus(3), -36, -6, 1.2, .8); put(cactus(4), 37, -4, 1.3, 2.7);
  [[-13, -15, 1.4], [15, -17, 1.8], [-27, 2, 1.5], [28, 3, 1.7], [-6, -22, 1.6], [20, 11, .8], [-21, 10, .8]].forEach(([x, z, s], i) => put(rock(i * 11 + 2, ['#b0826a', '#9d8878', '#c08f6c'][i % 3]), x, z, s, i));
  [[-17, -8, '#ff5a8a'], [-15.5, -10, '#ffffff'], [18, -9, '#ff8a2a'], [24, -8, '#ff5a8a'], [-24, -5, '#a06ae0'], [-11, -13, '#ffd23a'], [12, -14, '#ff5a8a']].forEach(([x, z, c], i) => put(flower(c, i === 5 ? '#ff8a2a' : '#ffd23a'), x, z, 1.2, i * .3));
  // the look-out mound for Gang and Ricky
  { const m = bake([cone([0, -1, 0], [0, .7, 0], 4.2, 2.6, col('#dba364'), { k: .5 }), cone([-2, -.6, 1], [2.4, -.5, .8], 2, 1.8, col('#cf9558'), { k: .8 })], M.sand, { cell: .25, lump: .18 }); m.position.set(0, 0, -13); scene.add(m); S.mound = m; }
  // where the accident happens: a stump, a clay jar, a rolling ball
  S.stump = put(bake([cone([0, -.5, 0], [0, 1.7, 0], 1.35, 1.15, col('#9a6238'), { k: .1 }), cone([0, 1.75, 0], [0, 1.95, 0], 1.0, .95, col('#e2b87e'), { k: .02 }), cone([.9, 0, .6], [1.7, -.2, 1.0], .5, .3, col('#9a6238')), cone([-.9, 0, .5], [-1.7, -.2, .8], .5, .3, col('#9a6238'))], M.clay, { cell: .1 }), 12.2, -1.5);
  S.jar = bake([cone([0, .75, 0], [0, 1.25, 0], .85, .8, col('#3aa6a0'), { k: .15 }), cone([0, 1.9, 0], [0, 2.1, 0], .52, .6, col('#3aa6a0'), { k: .2 }), cone([0, 2.15, 0], [0, 2.4, 0], .42, .42, GRAYJ, { k: .02 }), cone([-.5, 1.0, .72], [.5, 1.0, .72], .13, .13, col('#ffd23a'), { k: .03 })], M.small, { cell: .07 }); scene.add(S.jar);
  S.ball = bake([ball([0, 0, 0], .95, col('#ff4a3a')), cone([-.95, 0, 0], [.95, 0, 0], .12, .12, col('#ffd23a'), { k: .02 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * 6.283, b = (i + 1) / 8 * 6.283; return cone([0, Math.cos(a) * .9, Math.sin(a) * .9], [0, Math.cos(b) * .9, Math.sin(b) * .9], .13, .13, col('#ffffff'), { k: .02, pri: 3 }); })], M.small, { cell: .07 }); scene.add(S.ball);
  S.sword = sword(); S.shovel = shovel(); scene.add(S.sword, S.shovel);
  S.prey = [flower('#ff5a8a'), rock(77, '#c08f6c')]; S.prey.forEach(m => scene.add(m)); S.newFl = [...Array(12)].map((_, i) => { const m = flower(['#ff5a8a', '#ffffff', '#ff8a2a', '#a06ae0', '#ffd23a', '#4aa8f0'][i % 6], i % 6 === 4 ? '#ff8a2a' : '#ffd23a'); scene.add(m); return m; });
  return S;
}
const GRAYJ = col('#8d8f99');
