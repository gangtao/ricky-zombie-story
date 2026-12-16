// Set: Ricky's desk (walnut, studio light, desk lamp), a blocky brick town on a green baseplate, Mr. Momo sitting beside it
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { COL, PLATE, BRICK, mesh, brick, plate, brickGeo, roundGeo, plastic } from './bricks.js';
import { makeMomo, makeSword, glow } from './figs.js';
import { mulberry } from '/core/lib.js';

const PH = '/core/assets/polyhaven/';
export const M = 125;
export const TOP = .3;                   // baseplate top
export const BP = { w: 56, d: 40 };      // baseplate: x -28..28, z -20..20
export const EDGE = 52;                  // desk front edge (z): beyond it, the void
export const MOMO = { x: -50, z: -6, ry: .75 };
export const SPOT = {
  houseA: [-16, -12], houseB: [0, -14], houseC: [15, -12],
  pen: [-14, 2], lab: [17, 6], cow: [3, 8], wall: [0, -7.5], plaza: [0, 2],
};

export async function buildSet(scene, renderer) {
  let env;
  try { env = await new RGBELoader().loadAsync(PH + 'photo_studio_loft_hall_2k.hdr'); env.mapping = THREE.EquirectangularReflectionMapping; }
  catch (e) { env = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture; }
  scene.environment = env; scene.environmentIntensity = .45;
  scene.background = new THREE.Color('#3b3936');

  // back wall, far away and soft (gives the blurred background some tone)
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(1400, 600), new THREE.MeshStandardMaterial({ color: '#9a9184', roughness: 1 }));
  wall.position.set(0, 200, -260); scene.add(wall);
  const tl = new THREE.TextureLoader(), tex = (f, srgb) => { const t = tl.load(PH + f); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3.5, 3.5); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const deskMat = new THREE.MeshStandardMaterial({ map: tex('walnut_diff.jpg', true), normalMap: tex('walnut_nor.jpg'), roughnessMap: tex('walnut_rough.jpg'), roughness: 1 });
  const desk = new THREE.Mesh(new THREE.BoxGeometry(600, 6, 300), deskMat);
  desk.position.set(0, -3, EDGE - 150); desk.receiveShadow = true; scene.add(desk);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshStandardMaterial({ color: '#0b0a0a', roughness: 1 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -94; scene.add(floor);

  // lights
  const key = new THREE.DirectionalLight('#fff4e8', 3.0); key.position.set(-60, 110, 50); key.target.position.set(0, 0, 0);
  key.castShadow = true; key.shadow.mapSize.set(4096, 4096); key.shadow.bias = -.0004; key.shadow.normalBias = .03; key.shadow.radius = 4;
  Object.assign(key.shadow.camera, { left: -95, right: 95, top: 95, bottom: -95, near: 10, far: 400 }); scene.add(key, key.target);
  const fill = new THREE.DirectionalLight('#cfe0ff', .45); fill.position.set(60, 40, -50); scene.add(fill);
  RectAreaLightUniformsLib.init();
  const box = (col, I, w, h, p, at) => { const l = new THREE.RectAreaLight(col, I, w, h); l.position.set(...p); l.lookAt(...at); scene.add(l); return l; };
  const softKey = box('#fff6ee', 6, 80, 50, [-55, 65, 65], [0, 4, 0]);
  const softRim = box('#e4eeff', 8, 70, 30, [45, 45, -75], [0, 6, 0]);
  const moonLight = new THREE.DirectionalLight('#7f9fff', 0); moonLight.position.set(50, 90, -40); scene.add(moonLight);

  // desk lamp (real prop, back right) — switched off at the end
  const gl = new GLTFLoader();
  let lamp = null;
  try { lamp = (await gl.loadAsync(`${PH}desk_lamp_arm_01/desk_lamp_arm_01.gltf`)).scene; lamp.scale.setScalar(M); lamp.position.set(105, 0, -40); lamp.rotation.y = -1.37; scene.add(lamp); lamp.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); } catch (e) { }
  const bulb = new THREE.PointLight('#ffe2b8', 600, 140, 2); bulb.position.set(56, 46, -30); scene.add(bulb);

  // books stacked at the back left (blurred landscape) + a pencil
  const R = mulberry(11);
  const books = new THREE.Group(); books.position.set(-14, 0, -48); scene.add(books);
  let by = 0;
  [[40, 4.2, 28, '#7b2d26'], [36, 3.4, 26, '#274b6d'], [38, 5, 27, '#3d5c3a']].forEach(([w, h, d, c]) => {
    const b = new THREE.Group(); b.position.y = by; b.rotation.y = (R() - .5) * .2;
    const cover = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: c, roughness: .75 })); cover.position.y = h / 2; b.add(cover);
    const pages = new THREE.Mesh(new THREE.BoxGeometry(w - .6, h - .7, d - .3), new THREE.MeshStandardMaterial({ color: '#efe6d2', roughness: .9 })); pages.position.set(.4, h / 2, 0); b.add(pages);
    b.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); books.add(b); by += h;
  });
  const pencil = new THREE.Group();
  const pb = new THREE.Mesh(new THREE.CylinderGeometry(.95, .95, 22, 6), new THREE.MeshStandardMaterial({ color: '#f3b61f', roughness: .45 }));
  const pw = new THREE.Mesh(new THREE.ConeGeometry(.95, 2.6, 6), new THREE.MeshStandardMaterial({ color: '#e9c89a', roughness: .8 })); pw.position.y = 12.3;
  const pl = new THREE.Mesh(new THREE.ConeGeometry(.3, .8, 12), new THREE.MeshStandardMaterial({ color: '#2b2b2b', roughness: .4 })); pl.position.y = 14;
  pencil.add(pb, pw, pl); pencil.rotation.set(Math.PI / 2, 0, 1.25); pencil.position.set(40, .95, 34); pencil.traverse(m => { if (m.isMesh) m.castShadow = true; }); scene.add(pencil);

  // Mr. Momo + his legendary sword leaning beside him
  const momo = makeMomo(); momo.root.position.set(MOMO.x, 0, MOMO.z); momo.root.rotation.y = MOMO.ry; scene.add(momo.root);
  const bigSword = makeSword(true); bigSword.scale.setScalar(4.2); bigSword.position.set(MOMO.x + 13, 3, MOMO.z + 8); bigSword.rotation.set(.0, .8, -.28); scene.add(bigSword);

  // —— the brick town ——
  const bp = new THREE.Mesh(brickGeo(BP.w, BP.d, .3), new THREE.MeshPhysicalMaterial({ color: '#4f9e3a', roughness: .55, clearcoat: .12, clearcoatRoughness: .5 }));
  bp.receiveShadow = bp.castShadow = true; scene.add(bp);
  const town = new THREE.Group(); scene.add(town);
  const put = (m, x, y, z, ry = 0) => { m.position.set(x, y, z); m.rotation.y = ry; town.add(m); return m; };
  // path of tan tiles
  for (let z = -7; z < 20; z += 2) put(plate(2, 2, COL.tan, { tile: true }), (z % 4 ? 0 : .3), TOP, z);
  for (let x = -12; x < 14; x += 2) if (Math.abs(x) > 1) put(plate(2, 2, COL.tan, { tile: true }), x, TOP, -5);
  // grass/dirt blocks: a block = 2×2 brick of dirt + a green plate on top (the block world)
  const block = (x, z, n = 1, top = '#5fae3e', side = '#8a5a33') => { for (let k = 0; k < n; k++) put(brick(2, 2, k === n - 1 ? side : '#7a7a74'), x, TOP + k * (BRICK + PLATE), z); put(plate(2, 2, top), x, TOP + n * (BRICK + PLATE) - PLATE, z); };
  for (const [x, z, n] of [[-27, -19, 2], [-25, -19, 1], [-27, -17, 1], [27, -19, 3], [25, -19, 2], [27, -17, 2], [25, -17, 1], [27, 19, 1], [-27, 19, 1], [-27, 17, 2], [27, 3, 1], [-27, 1, 1]]) block(x, z, n);
  // houses: plank walls, dark roof, glowing windows (lit at night), door
  const windows = [];
  function house(cx, cz, w, d, wallC, roofC, floors = 5) {
    const H = floors * BRICK;
    for (let k = 0; k < floors; k++) {
      const off = k % 2 ? 1 : 0;
      for (const sz of [-1, 1]) for (let x = -w / 2 + off; x < w / 2; x += 2) { const ww = Math.min(2, w / 2 - x); if (ww <= 0) continue; if (sz === 1 && k < 3 && Math.abs(x + ww / 2) < 1.1) continue; put(brick(ww, 1, wallC), cx + x + ww / 2, TOP + k * BRICK, cz + sz * (d / 2 - .5)); }
      for (const sx of [-1, 1]) for (let z = -d / 2 + 1 + off; z < d / 2 - 1; z += 2) { const dd = Math.min(2, d / 2 - 1 - z); if (dd <= 0) continue; put(brick(1, dd, wallC), cx + sx * (w / 2 - .5), TOP + k * BRICK, cz + z + dd / 2); }
    }
    put(plate(2, 1, '#5c3b22'), cx, TOP + 3 * BRICK, cz + d / 2 - .5);   // lintel over the door
    const door = put(brick(2, 1, '#6b4426', { h: 3 * BRICK - .05, tile: true }), cx, TOP, cz + d / 2 - .45); door.scale.z = .5;
    for (const sx of [-1, 1]) { const wm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.3, .2), glow('#ffcf6a', 0)); wm.position.set(cx + sx * (w / 4 + .3), TOP + 2.6 * BRICK, cz + d / 2 - .05); town.add(wm); windows.push(wm); }
    for (let k = 0; k <= Math.ceil(w / 2); k++) {   // stepped roof
      const ww = w + 2 - 2 * k; if (ww < 2) break;
      put(brick(ww, d + 2, roofC, { h: BRICK }), cx, TOP + H + k * BRICK, cz);
    }
    put(brick(1, 1, '#7a7a74', { h: BRICK * 2 }), cx + w / 2 - 2, TOP + H + BRICK * 2, cz - 1);   // chimney
  }
  house(...SPOT.houseA, 10, 8, '#c89b62', '#5a3a28', 5);
  house(...SPOT.houseB, 8, 6, '#e4cd9e', '#7b2d26', 4);
  house(...SPOT.houseC, 8, 7, '#a0a5a9', '#274b6d', 5);
  // trees: trunk + leafy cube
  for (const [x, z, h] of [[-24, -9, 4], [25, -2, 5], [-10, -19, 3], [24, 17, 3]]) {
    for (let k = 0; k < h; k++) put(brick(1, 1, '#6b4426'), x, TOP + k * BRICK, z);
    for (let k = 0; k < 3; k++) put(brick(4, 4, k === 2 ? '#4fa83a' : '#2f7d32'), x, TOP + (h + k) * BRICK - .3, z);
    put(plate(2, 2, '#4fa83a'), x, TOP + (h + 3) * BRICK - .3, z);
  }
  // flowers + torches
  for (const [x, z, c] of [[-6, 14, COL.red], [6, 15, COL.yellow], [-3, 18, COL.white], [11, 15, COL.red], [-25, 8, COL.yellow], [24, 14, COL.white]]) { put(mesh(roundGeo(.5, PLATE), c), x, TOP, z); put(brick(1, 1, '#2f7d32', { h: PLATE, tile: true }), x + .9, TOP, z); }
  const torches = [];
  for (const [x, z] of [[-5, -3], [5, -3], [-26, 14]]) { put(brick(1, 1, '#6b4426', { h: BRICK * 2 }), x, TOP, z); const f = new THREE.Mesh(new THREE.BoxGeometry(.7, .7, .7), glow('#ffb347', 1.2)); f.position.set(x, TOP + BRICK * 2 + .35, z); town.add(f); torches.push(f); }
  // the stone wall (zombies crash into it)
  const [wx, wz] = SPOT.wall;
  for (let k = 0; k < 4; k++) for (let x = -5 + (k % 2); x < 5; x += 2) { const ww = Math.min(2, 5 - x); put(brick(ww, 1, (x + k) % 3 ? '#a0a5a9' : '#6c6e68'), wx + x + ww / 2, TOP + k * BRICK, wz); }

  const sky = { key, fill, softKey, softRim, bulb, moonLight, windows, torches };
  return { key, bulb, momo, bigSword, lamp, sky, town };
}

// day → night (0..1): the lamp goes out, moonlight, windows glow
export function setNight(set, scene, n) {
  const s = set.sky;
  s.key.intensity = 3.0 * (1 - n) + .05; s.fill.intensity = .45 * (1 - n);
  s.softKey.intensity = 6 * (1 - n); s.softRim.intensity = 8 * (1 - n) + 1.5 * n; s.bulb.intensity = 600 * (1 - n);
  s.moonLight.intensity = .9 * n; scene.environmentIntensity = .45 * (1 - n) + .06 * n;
  s.windows.forEach(w => w.material.emissiveIntensity = 2.2 * n);
  s.torches.forEach(w => w.material.emissiveIntensity = 1.2 + 1.5 * n);
}
