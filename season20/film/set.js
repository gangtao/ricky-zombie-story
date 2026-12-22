// Set: Ricky's bed (patchwork quilt, pillow, wooden headboard), a brick base on a green baseplate on top of the quilt, Mr. Momo by the pillow
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { COL, PLATE, BRICK, mesh, brick, plate, brickGeo, roundGeo, plastic } from './bricks.js';
import { makeMomo, makeSword, glow } from './figs.js';
import { mulberry } from '/core/lib.js';

const PH = '/core/assets/polyhaven/';
export const TOP = .3;                   // baseplate top
export const BP = { w: 56, d: 40 };      // baseplate: x -28..28, z -20..20
export const EDGE = 62;                  // where the quilt drapes over the front of the bed
export const MOMO = { x: -44, z: -40, ry: .55 };
export const WALL = { front: 8, back: -14, side: 15, gate: 3 };
export const ground = (x, z) => (Math.abs(x) <= 28 && Math.abs(z) <= 20 ? TOP : quiltY(x, z));
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function quiltY(x, z) {
  const r = Math.max(Math.abs(x) / 1.25, Math.abs(z + 4));       // flat zone round the base
  const m = sstep(42, 75, r);
  const wr = Math.sin(x * .07 + Math.sin(z * .05) * 2) * Math.cos(z * .06 - x * .02) * 1.6 + Math.sin(x * .15 + z * .11) * .5;
  let y = (wr + 1.2) * m;
  if (z > EDGE) y -= Math.pow(z - EDGE, 2) * .045;                 // drape over the front edge
  if (Math.abs(x) > 175) y -= Math.pow(Math.abs(x) - 175, 2) * .045;
  if (z < -70) y += sstep(-70, -78, z) * 0;                        // under the pillow
  return y;
}

function quiltTex() {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d');
  const pal = ['#e6d5b8', '#e9d9bd', '#e3d1b3', '#e8d7ba', '#e5d4b6', '#eadbc0'];   // soft beige duvet
  const R = mulberry(4), S = 128;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    x.fillStyle = pal[(i * 3 + j * 5 + (i * j) % 3) % pal.length]; x.fillRect(i * S, j * S, S, S);
    if ((i + j) % 3 === 0) { x.fillStyle = 'rgba(255,255,255,.18)'; for (let k = 0; k < 0; k++) { x.beginPath(); x.arc(i * S + 20 + R() * 88, j * S + 20 + R() * 88, 5 + R() * 5, 0, 7); x.fill(); } }
    if ((i + j) % 3 === 1) { x.strokeStyle = 'rgba(120,95,60,.10)'; x.lineWidth = 4; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(i * S, j * S + k * 32); x.lineTo(i * S + S, j * S + k * 32); x.stroke(); } }
  }
  x.strokeStyle = 'rgba(160,130,90,.35)'; x.lineWidth = 3; x.setLineDash([10, 8]);   // stitches
  for (let k = 0; k <= 8; k++) { x.beginPath(); x.moveTo(k * S + 4, 0); x.lineTo(k * S + 4, 1024); x.stroke(); x.beginPath(); x.moveTo(0, k * S + 4); x.lineTo(1024, k * S + 4); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
function weaveTex() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#808080'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 4) { x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(i, 0, 2, 256); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(0, i, 256, 2); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(60, 60); return t;
}
const fabric = (o) => new THREE.MeshPhysicalMaterial({ roughness: .92, sheen: 1, sheenRoughness: .6, sheenColor: new THREE.Color('#ffffff'), envMapIntensity: .55, ...o });

export async function buildSet(scene, renderer) {
  let env;
  try { env = await new RGBELoader().loadAsync(PH + 'photo_studio_loft_hall_2k.hdr'); env.mapping = THREE.EquirectangularReflectionMapping; }
  catch (e) { env = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture; }
  scene.environment = env; scene.environmentIntensity = .45;
  scene.background = new THREE.Color('#3b3936');

  const wall = new THREE.Mesh(new THREE.PlaneGeometry(1600, 700), new THREE.MeshStandardMaterial({ color: '#8fa2b3', roughness: 1 }));
  wall.position.set(0, 200, -300); scene.add(wall);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshStandardMaterial({ color: '#3a2a20', roughness: .9 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -110; scene.add(floor);

  // quilt
  const qg = new THREE.PlaneGeometry(440, 300, 220, 150); qg.rotateX(-Math.PI / 2); qg.translate(0, 0, -25);
  const pa = qg.attributes.position; for (let i = 0; i < pa.count; i++) pa.setY(i, quiltY(pa.getX(i), pa.getZ(i)) - .05);
  qg.computeVertexNormals();
  const qt = quiltTex(); qt.repeat.set(440 / 200, 300 / 200);
  const wv = weaveTex();
  const quilt = new THREE.Mesh(qg, fabric({ map: qt, bumpMap: wv, bumpScale: .4 })); quilt.receiveShadow = true; scene.add(quilt);
  const mattress = new THREE.Mesh(new THREE.BoxGeometry(360, 40, 250), new THREE.MeshStandardMaterial({ color: '#e8e2d6', roughness: 1 })); mattress.position.set(0, -24, -55); scene.add(mattress);
  // pillow + headboard
  const pg = new THREE.SphereGeometry(1, 64, 32); const pp = pg.attributes.position;
  for (let i = 0; i < pp.count; i++) { const X = pp.getX(i), Y = pp.getY(i), Z = pp.getZ(i); const sq = Math.pow(Math.abs(X), .35) * Math.sign(X), sz = Math.pow(Math.abs(Z), .45) * Math.sign(Z); pp.setXYZ(i, sq, Y * (1 - .35 * X * X), sz); }
  pg.computeVertexNormals();
  const pillow = new THREE.Mesh(pg, fabric({ color: '#f4f1ea', bumpMap: wv, bumpScale: .3 })); pillow.scale.set(70, 11, 30); pillow.position.set(-5, 8, -100); pillow.rotation.y = .04; pillow.castShadow = pillow.receiveShadow = true; scene.add(pillow);
  const tl = new THREE.TextureLoader(), tex = (f, srgb) => { const t = tl.load(PH + f); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const wood = new THREE.MeshStandardMaterial({ map: tex('walnut_diff.jpg', true), normalMap: tex('walnut_nor.jpg'), roughnessMap: tex('walnut_rough.jpg'), roughness: 1 });
  const head = new THREE.Mesh(new THREE.BoxGeometry(380, 110, 8), wood); head.position.set(0, 25, -140); head.castShadow = head.receiveShadow = true; scene.add(head);

  // lights (window light from the left, warm bedside lamp on the right)
  const key = new THREE.DirectionalLight('#fff4e8', 3.0); key.position.set(-60, 110, 50); key.target.position.set(0, 0, 0);
  key.castShadow = true; key.shadow.mapSize.set(4096, 4096); key.shadow.bias = -.0004; key.shadow.normalBias = .03; key.shadow.radius = 4;
  Object.assign(key.shadow.camera, { left: -95, right: 95, top: 95, bottom: -95, near: 10, far: 400 }); scene.add(key, key.target);
  const fill = new THREE.DirectionalLight('#cfe0ff', .45); fill.position.set(60, 40, -50); scene.add(fill);
  RectAreaLightUniformsLib.init();
  const boxL = (col, I, w, h, p, at) => { const l = new THREE.RectAreaLight(col, I, w, h); l.position.set(...p); l.lookAt(...at); scene.add(l); return l; };
  const softKey = boxL('#fff6ee', 6, 80, 50, [-55, 65, 65], [0, 4, 0]);
  const softRim = boxL('#e4eeff', 8, 70, 30, [45, 45, -75], [0, 6, 0]);
  const bulb = new THREE.PointLight('#ffd7a0', 500, 160, 2); bulb.position.set(80, 50, -60); scene.add(bulb);

  // Mr. Momo by the pillow, with his legendary sword
  const momo = makeMomo(); momo.root.position.set(MOMO.x, quiltY(MOMO.x, MOMO.z), MOMO.z); momo.root.rotation.y = MOMO.ry; scene.add(momo.root);
  const bigSword = makeSword(true); bigSword.scale.setScalar(4.2); bigSword.position.set(MOMO.x + 14, 3, MOMO.z + 8); bigSword.rotation.set(0, .8, -.28); scene.add(bigSword);

  // —— the base ——
  const bp = new THREE.Mesh(brickGeo(BP.w, BP.d, .3), new THREE.MeshPhysicalMaterial({ color: '#4f9e3a', roughness: .55, clearcoat: .12, clearcoatRoughness: .5 }));
  bp.receiveShadow = bp.castShadow = true; scene.add(bp);
  const town = new THREE.Group(); scene.add(town);
  const put = (m, x, y, z, ry = 0) => { m.position.set(x, y, z); m.rotation.y = ry; town.add(m); return m; };
  const stone = (k, i) => ((k * 7 + i * 3) % 5 ? '#a0a5a9' : '#6c6e68');
  const { front: F, back: B, side: S, gate: G } = WALL;
  // walls: 2 bricks high + merlons
  for (let k = 0; k < 2; k++) {
    for (let x = -S + (k % 2); x < S; x += 2) { const ww = Math.min(2, S - x); if (ww <= 0) continue; const cx = x + ww / 2; if (Math.abs(cx) < G + .5) continue; put(brick(ww, 1, stone(k, x)), cx, TOP + k * BRICK, F); }
    for (let x = -S + (k % 2); x < S; x += 2) { const ww = Math.min(2, S - x); if (ww <= 0) continue; put(brick(ww, 1, stone(k, x + 1)), x + ww / 2, TOP + k * BRICK, B); }
    for (const sx of [-1, 1]) for (let z = B + 1 + (k % 2); z < F; z += 2) { const dd = Math.min(2, F - z); if (dd <= 0) continue; put(brick(1, dd, stone(k, z)), sx * S, TOP + k * BRICK, z + dd / 2 - .5); }
  }
  for (let x = -S; x <= S; x += 2) { if (Math.abs(x) >= G + 1) put(brick(1, 1, '#a0a5a9'), x, TOP + 2 * BRICK, F); put(brick(1, 1, '#a0a5a9'), x, TOP + 2 * BRICK, B); }
  for (const sx of [-1, 1]) for (let z = B + 2; z < F; z += 2) put(brick(1, 1, '#a0a5a9'), sx * S, TOP + 2 * BRICK, z);
  // gate towers with torches + corner towers
  const torches = [];
  for (const [x, z, h] of [[-G - 1.5, F, 5], [G + 1.5, F, 5], [-S, F, 4], [S, F, 4], [-S, B, 4], [S, B, 4]]) {
    for (let k = 0; k < h; k++) put(brick(3, 3, k % 2 ? '#a0a5a9' : '#8f9497'), x, TOP + k * BRICK, z);
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) put(brick(1, 1, '#a0a5a9'), x + dx, TOP + h * BRICK, z + dz);
    if (Math.abs(x) < 6) { const f = new THREE.Mesh(new THREE.BoxGeometry(.7, .7, .7), glow('#ffb347', 1.3)); f.position.set(x, TOP + h * BRICK + 1.2, z + 1); town.add(f); torches.push(f); put(brick(1, 1, '#6b4426', { h: BRICK }), x, TOP + h * BRICK, z + 1); }
  }
  // Steve and Ricky's house (back right) with a flag
  const hx = 8, hz = -8.5, w = 10, d = 7, wallC = '#c89b62', roofC = '#7b2d26';
  for (let k = 0; k < 4; k++) {
    const off = k % 2 ? 1 : 0;
    for (const sz of [-1, 1]) for (let x = -w / 2 + off; x < w / 2; x += 2) { const ww = Math.min(2, w / 2 - x); if (ww <= 0) continue; if (sz === 1 && k < 3 && Math.abs(x + ww / 2) < 1.1) continue; put(brick(ww, 1, wallC), hx + x + ww / 2, TOP + k * BRICK, hz + sz * (d / 2 - .5)); }
    for (const sx of [-1, 1]) for (let z = -d / 2 + 1 + off; z < d / 2 - 1; z += 2) { const dd = Math.min(2, d / 2 - 1 - z); if (dd <= 0) continue; put(brick(1, dd, wallC), hx + sx * (w / 2 - .5), TOP + k * BRICK, hz + z + dd / 2); }
  }
  const door = put(brick(2, 1, '#6b4426', { h: 3 * BRICK - .05, tile: true }), hx, TOP, hz + d / 2 - .45); door.scale.z = .5;
  for (let k = 0; k <= 5; k++) { const ww = w + 2 - 2 * k; if (ww < 2) break; put(brick(ww, d + 2, roofC), hx, TOP + 4 * BRICK + k * BRICK, hz); }
  const pole = put(new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, 8, 8), plastic(COL.lgray)), hx, TOP + 10 * BRICK + 4, hz); pole.castShadow = true;
  const flag = put(new THREE.Mesh(new THREE.BoxGeometry(3, 2, .12), plastic(COL.blue)), hx + 1.6, TOP + 10 * BRICK + 7, hz);
  // crafting table + chest inside, pasture corner (hay) at back left
  put(brick(2, 2, '#9c6b3c'), -2, TOP, -4); put(plate(2, 2, '#6b4426', { tile: true }), -2, TOP + BRICK, -4);
  put(brick(2, 1, '#8a5a33'), 2.5, TOP, -10); put(plate(2, 1, '#5c3b22', { tile: true }), 2.5, TOP + BRICK, -10);
  for (const [x, z] of [[-13, -12.5], [-11, -12.5], [-13, -10.5]]) put(brick(2, 2, '#e4c35a'), x, TOP, z);
  // a few blocks and trees outside the walls
  const block = (x, z, n = 1) => { for (let k = 0; k < n; k++) put(brick(2, 2, '#8a5a33'), x, TOP + k * BRICK, z); put(plate(2, 2, '#5fae3e'), x, TOP + n * BRICK, z); };
  for (const [x, z, n] of [[-26, -18, 2], [-24, -18, 1], [26, -18, 2], [24, -17, 1], [-26, 18, 1], [26, -6, 1], [-26, -4, 1]]) block(x, z, n);
  for (const [x, z, h] of [[-23, -9, 4], [23, -11, 4]]) {
    for (let k = 0; k < h; k++) put(brick(1, 1, '#6b4426'), x, TOP + k * BRICK, z);
    for (let k = 0; k < 3; k++) put(brick(4, 4, k === 2 ? '#4fa83a' : '#2f7d32'), x, TOP + (h + k) * BRICK - .3, z);
  }
  for (const [x, z, c] of [[-8, 16, COL.red], [9, 17, COL.yellow], [-18, 12, COL.white], [21, 4, COL.red]]) { put(mesh(roundGeo(.5, PLATE), c), x, TOP, z); put(brick(1, 1, '#2f7d32', { h: PLATE, tile: true }), x + .9, TOP, z); }

  const sky = { key, fill, softKey, softRim, bulb, torches };
  return { key, bulb, momo, bigSword, sky, town, flag };
}

// late-afternoon warmth for the ending (0..1)
export function setDusk(set, scene, n) {
  const s = set.sky;
  s.key.color.set('#fff4e8').lerp(new THREE.Color('#ffc58a'), n); s.key.intensity = 3.0 - n * .8;
  s.softKey.intensity = 6 - n * 2; s.bulb.intensity = 500 + n * 600;
  s.torches.forEach(w => w.material.emissiveIntensity = 1.3 + n * 1.5);
}
