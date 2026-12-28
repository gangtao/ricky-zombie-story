// Clay: every character is a list of soft shapes (round cones, boxes) melted together into one skin,
// re-meshed for each pose. That is what lets sand flow from one form into another.
import * as THREE from 'three';
import { mulberry, hash } from '/core/lib.js';

export const col = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };   // linear
const C0 = col('#ffffff');

// ---------- shapes ----------
// a → b with radii ra → rb. o: c colour, k melt distance, mb marbling 0..1, sub cut away, box half sizes, yaw
export const cone = (a, b, ra, rb, c, o = {}) => ({ a, b, ra, rb, c: c || C0, k: .35, mb: 0, r: null, ...o });
export const ball = (a, r, c, o = {}) => cone(a, a, r, r, c, o);
export const box = (a, h, round, c, o = {}) => ({ a, b: a, ra: round, rb: round, box: h, yaw: 0, c: c || C0, k: .15, mb: 0, r: null, ...o });
// move / turn / scale a list of shapes
export function place(ps, { x = 0, y = 0, z = 0, ry = 0, rz = 0, rx = 0, s = 1, sy = 1 } = {}) {
  const c = Math.cos(ry), n = Math.sin(ry), cz = Math.cos(rz), nz = Math.sin(rz), cx = Math.cos(rx), nx = Math.sin(rx), w = 1 / Math.sqrt(sy);
  const f = p => { let X = p[0] * s * w, Y = p[1] * s * sy, Z = p[2] * s * w, t; t = Y * cx - Z * nx; Z = Y * nx + Z * cx; Y = t; t = X * cz - Y * nz; Y = X * nz + Y * cz; X = t; return [X * c + Z * n + x, Y + y, -X * n + Z * c + z]; };
  const out = ps.map(p => ({ ...p, a: f(p.a), b: f(p.b), ra: p.ra * s, rb: p.rb * s, k: p.k * s, r: p.r || p.a, box: p.box && p.box.map(v => v * s), yaw: (p.yaw || 0) + ry }));
  out.f = f; return out;
}
// gather a list of shapes towards a point (u 0 → 1), as if squeezed into one lump
export function gather(ps, c, u, shrink = .75) { return ps.map(p => ({ ...p, a: p.a.map((v, i) => v + (c[i] - v) * u), b: p.b.map((v, i) => v + (c[i] - v) * u), ra: p.ra * (1 - shrink * u), rb: p.rb * (1 - shrink * u), box: p.box && p.box.map(v => v * (1 - shrink * u)), r: p.r || p.a, k: p.k + u * .5 })); }

const H3 = (x, y, z) => { let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647 ^ 0x5bd1e995)) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
export function noise3(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = x - i, g = y - j, h = z - k, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = h * h * (3 - 2 * h);
  const L = (a, b, t) => a + (b - a) * t;
  return L(L(L(H3(i, j, k), H3(i + 1, j, k), u), L(H3(i, j + 1, k), H3(i + 1, j + 1, k), u), v), L(L(H3(i, j, k + 1), H3(i + 1, j, k + 1), u), L(H3(i, j + 1, k + 1), H3(i + 1, j + 1, k + 1), u), v), w);
}

function dist(p, x, y, z) {
  const a = p.a;
  if (p.box) {
    const c = Math.cos(p.yaw), s = Math.sin(p.yaw), X = x - a[0], Z = z - a[2];
    const qx = Math.abs(X * c - Z * s) - p.box[0] + p.ra, qy = Math.abs(y - a[1]) - p.box[1] + p.ra, qz = Math.abs(X * s + Z * c) - p.box[2] + p.ra;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - p.ra;
  }
  const b = p.b, ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], l = ax * ax + ay * ay + az * az;
  let t = l > 1e-9 ? (px * ax + py * ay + pz * az) / l : 0; t = t < 0 ? 0 : t > 1 ? 1 : t;
  const dx = px - ax * t, dy = py - ay * t, dz = pz - az * t;
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - (p.ra + (p.rb - p.ra) * t);
}

let F = new Float32Array(3e6), I = new Int32Array(3e6);
// shapes → arrays { pos, col, fx, idx }
export function skin(ps, { cell = .14, lump = .06, lf = .8, seed = 0, max = 2.6e6 } = {}) {
  ps = ps.filter(p => p.ra > .012 || p.rb > .012);
  if (!ps.some(p => !p.sub)) return null;
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  const ext = (p, i) => p.box ? (i === 1 ? p.box[1] : Math.hypot(p.box[0], p.box[2])) : 0;
  for (const p of ps) if (!p.sub) for (let i = 0; i < 3; i++) { const e = ext(p, i); lo[i] = Math.min(lo[i], p.a[i] - p.ra - e, p.b[i] - p.rb - e); hi[i] = Math.max(hi[i], p.a[i] + p.ra + e, p.b[i] + p.rb + e); }
  if (globalThis.CHECK) { const K = globalThis.CHECK; for (const p of ps) if (![...p.a, ...p.b, p.ra, p.rb].every(Number.isFinite)) throw new Error('not a number in the clay'); const n = [0, 1, 2].reduce((s, i) => s * ((hi[i] - lo[i]) / cell + 9), 1); if (n > max) K.big[K.f] = Math.round(n / max * 100) / 100; cell *= K.coarse; }
  for (;;) { const n = [0, 1, 2].reduce((s, i) => s * ((hi[i] - lo[i]) / cell + 9), 1); if (n < max) break; cell *= 1.08; }
  const o = lo.map(v => Math.floor(v / cell - 4) * cell), nx = Math.ceil((hi[0] - o[0]) / cell + 4), ny = Math.ceil((hi[1] - o[1]) / cell + 4), nz = Math.ceil((hi[2] - o[2]) / cell + 4), N = nx * ny * nz;
  if (F.length < N) { F = new Float32Array(N); I = new Int32Array(N); }
  F.fill(1e3, 0, N);
  const each = (p, fn) => {
    const m = p.k + cell * 2.5, r = [];
    for (let i = 0; i < 3; i++) { const e = ext(p, i), n = [nx, ny, nz][i]; r.push(Math.max(0, Math.floor((Math.min(p.a[i] - p.ra, p.b[i] - p.rb) - e - m - o[i]) / cell)), Math.min(n - 1, Math.ceil((Math.max(p.a[i] + p.ra, p.b[i] + p.rb) + e + m - o[i]) / cell))); }
    for (let k = r[4]; k <= r[5]; k++) for (let j = r[2]; j <= r[3]; j++) { let q = r[0] + nx * (j + ny * k); for (let i = r[0]; i <= r[1]; i++, q++) fn(q, dist(p, o[0] + i * cell, o[1] + j * cell, o[2] + k * cell)); }
  };
  for (const p of ps) if (!p.sub) { const k = Math.max(p.k, 1e-3); each(p, (q, d) => { const e = F[q], h = Math.max(k - Math.abs(e - d), 0) / k; F[q] = Math.min(e, d) - h * h * k * .25; }); }
  for (const p of ps) if (p.sub) { const k = Math.max(p.k, 1e-3); each(p, (q, d) => { const e = F[q], h = Math.max(k - Math.abs(e + d), 0) / k; F[q] = Math.max(e, -d) + h * h * k * .25; }); }
  // surface nets
  const pos = [], idx = [], X = 1, Y = nx, Z = nx * ny; I.fill(-1, 0, N);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) { let q = nx * (j + ny * k); for (let i = 0; i < nx - 1; i++, q++) {
    const v0 = F[q], v1 = F[q + X], v2 = F[q + Y], v3 = F[q + X + Y], v4 = F[q + Z], v5 = F[q + X + Z], v6 = F[q + Y + Z], v7 = F[q + X + Y + Z];
    const s = (v0 < 0) + (v1 < 0) + (v2 < 0) + (v3 < 0) + (v4 < 0) + (v5 < 0) + (v6 < 0) + (v7 < 0); if (s === 0 || s === 8) continue;
    let x = 0, y = 0, z = 0, n = 0;
    const e = (a, b, x0, y0, z0, ax) => { if ((a < 0) === (b < 0)) return; const t = a / (a - b); x += x0 + (ax === 0 ? t : 0); y += y0 + (ax === 1 ? t : 0); z += z0 + (ax === 2 ? t : 0); n++; };
    e(v0, v1, 0, 0, 0, 0); e(v2, v3, 0, 1, 0, 0); e(v4, v5, 0, 0, 1, 0); e(v6, v7, 0, 1, 1, 0); e(v0, v2, 0, 0, 0, 1); e(v1, v3, 1, 0, 0, 1); e(v4, v6, 0, 0, 1, 1); e(v5, v7, 1, 0, 1, 1); e(v0, v4, 0, 0, 0, 2); e(v1, v5, 1, 0, 0, 2); e(v2, v6, 0, 1, 0, 2); e(v3, v7, 1, 1, 0, 2);
    I[q] = pos.length / 3; pos.push(o[0] + (i + x / n) * cell, o[1] + (j + y / n) * cell, o[2] + (k + z / n) * cell);
  } }
  const quad = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (f) idx.push(a, b, c, a, c, d); else idx.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) { let q = 1 + nx * (j + ny * k); for (let i = 1; i < nx - 1; i++, q++) { const s = F[q] < 0;
    if (s !== F[q + X] < 0) quad(I[q - Y - Z], I[q - Z], I[q], I[q - Y], s);
    if (s !== F[q + Y] < 0) quad(I[q - X - Z], I[q - X], I[q], I[q - Z], s);
    if (s !== F[q + Z] < 0) quad(I[q - X - Y], I[q - Y], I[q], I[q - X], s);
  } }
  // colour, texture coordinates and thumb-pressed lumps
  const nv = pos.length / 3, cl = new Float32Array(nv * 3), fx = new Float32Array(nv * 4), sW = new Float32Array(nv);
  for (const p of ps) { const R = p.r || p.a, m = .35 + cell, l0 = Math.min(p.a[0] - p.ra, p.b[0] - p.rb) - ext(p, 0) - m, l1 = Math.max(p.a[0] + p.ra, p.b[0] + p.rb) + ext(p, 0) + m, b0 = Math.min(p.a[1] - p.ra, p.b[1] - p.rb) - ext(p, 1) - m, b1 = Math.max(p.a[1] + p.ra, p.b[1] + p.rb) + ext(p, 1) + m, c0 = Math.min(p.a[2] - p.ra, p.b[2] - p.rb) - ext(p, 2) - m, c1 = Math.max(p.a[2] + p.ra, p.b[2] + p.rb) + ext(p, 2) + m, pr = p.pri || 1;
    for (let v = 0, t = 0; v < nv; v++, t += 3) { const x = pos[t]; if (x < l0 || x > l1) continue; const y = pos[t + 1]; if (y < b0 || y > b1) continue; const z = pos[t + 2]; if (z < c0 || z > c1) continue;
      let d = dist(p, x, y, z); d = p.sub ? Math.max(Math.abs(d) - cell * 1.3, 0) : Math.max(d, 0); const e = d + .035, w = pr / (e * e * e * e); sW[v] += w;
      cl[t] += w * p.c[0]; cl[t + 1] += w * p.c[1]; cl[t + 2] += w * p.c[2]; const u = v * 4; fx[u] += w * (x - p.a[0] + R[0]); fx[u + 1] += w * (y - p.a[1] + R[1]); fx[u + 2] += w * (z - p.a[2] + R[2]); fx[u + 3] += w * p.mb; } }
  const P = new Float32Array(pos);
  for (let v = 0, t = 0, u = 0; v < nv; v++, t += 3, u += 4) { const w = sW[v] || 1; cl[t] /= w; cl[t + 1] /= w; cl[t + 2] /= w; if (!sW[v]) cl[t] = cl[t + 1] = cl[t + 2] = .5; for (let i = 0; i < 4; i++) fx[u + i] /= w;
    if (lump) { const a = fx[u] * lf + seed * 3.7, b = fx[u + 1] * lf, c = fx[u + 2] * lf; P[t] += (noise3(a, b, c) - .5) * 2 * lump; P[t + 1] += (noise3(a + 31, b, c) - .5) * 2 * lump; P[t + 2] += (noise3(a, b + 47, c) - .5) * 2 * lump; } }
  return { pos: P, col: cl, fx, idx: new Uint32Array(idx) };
}

const EMPTY = new THREE.BufferGeometry(); EMPTY.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
export function toGeo(s) {
  if (!s) return EMPTY; const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(s.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(s.col, 3)); g.setAttribute('fx', new THREE.BufferAttribute(s.fx, 4));
  g.setIndex(new THREE.BufferAttribute(s.idx, 1)); g.computeVertexNormals(); return g;
}
// a skin that is rebuilt whenever its pose changes
export class Blob extends THREE.Mesh {
  constructor(mat, o = {}) { super(EMPTY, mat); this.o = o; this.castShadow = this.receiveShadow = true; this.frustumCulled = false; }
  set(ps, o = {}) { if (this.geometry !== EMPTY) this.geometry.dispose(); const s = ps && ps.length ? skin(ps, { ...this.o, ...o }) : null; this.visible = !!s; this.geometry = toGeo(s); }
}
export const bake = (ps, mat, o = {}) => { const m = new THREE.Mesh(toGeo(skin(ps, { cell: .12, ...o })), mat); m.castShadow = m.receiveShadow = true; return m; };

// ---------- the clay itself ----------
// one tileable height picture: R thumb prints and smears, G sand grains, B grain colour
function heights() {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), im = x.createImageData(S, S), R = mulberry(9);
  const A = new Float32Array(S * S).fill(.5), G = new Float32Array(S * S).fill(.35), B = new Float32Array(S * S).fill(.5), w = v => (v % S + S) % S;
  for (let n = 0; n < 46; n++) { const cx = R() * S, cy = R() * S, r = 26 + R() * 34, el = .65 + R() * .35, a = R() * 7, d = .5 + R() * .5, f = .75 + R() * .35, ox = (R() - .5) * 20, oy = (R() - .5) * 20;
    for (let j = -r; j < r; j++) for (let i = -r; i < r; i++) { const X = (i * Math.cos(a) + j * Math.sin(a)) / el, Y = -i * Math.sin(a) + j * Math.cos(a), q = Math.hypot(X, Y) / r; if (q > 1) continue; const e = Math.pow(1 - q * q, 1.2), rr = Math.hypot(X - ox, (Y - oy) * .8) + 3 * Math.sin(X * .09 + n) + 2 * Math.sin(Y * .13);
      const p = w(Math.floor(cx + i)) + S * w(Math.floor(cy + j)); A[p] += e * d * (.085 * Math.sin(rr * f) - .12); } }
  for (let n = 0; n < 60; n++) { let X = R() * S, Y = R() * S, a = R() * 7; const l = 30 + R() * 120, d = (R() - .5) * .3; for (let s = 0; s < l; s++) { X += Math.cos(a); Y += Math.sin(a); a += (R() - .5) * .1; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const p = w(Math.floor(X + i)) + S * w(Math.floor(Y + j)); A[p] += d * .035 * Math.max(0, 1 - Math.hypot(i, j) / 3.5); } } }
  for (let n = 0; n < 15000; n++) { const cx = R() * S, cy = R() * S, r = 1.6 + R() * 2.3, h = .3 + R() * .7, t = R(); for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const q = Math.hypot(i, j) / r; if (q > 1) continue; const p = w(Math.floor(cx + i)) + S * w(Math.floor(cy + j)), v = h * Math.sqrt(1 - q * q); if (v > G[p] * .8) { G[p] = v; B[p] = t; } } }
  for (let i = 0; i < S * S; i++) { im.data[i * 4] = Math.max(0, Math.min(255, A[i] * 255)); im.data[i * 4 + 1] = G[i] * 255; im.data[i * 4 + 2] = B[i] * 255; im.data[i * 4 + 3] = 255; }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.NoColorSpace; return t;
}
const HT = heights();
// print: thumb prints, grain: sand, spark: how much single grains differ in colour, mix2: marbling colour
export function clay({ print = 1, grain = .15, spark = .1, rough = .72, scale = .16, gscale = .3, mix2 = '#ffffff', mf = .42, sheen = .25, emissive = 0, useWorld = false, opacity = 1 } = {}) {
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: rough, sheen, sheenRoughness: .6, sheenColor: new THREE.Color('#ffffff'), envMapIntensity: .7, transparent: opacity < 1, opacity });
  const U = m.userData.u = { uH: { value: HT }, uP: { value: print }, uG: { value: grain }, uK: { value: spark }, uS: { value: scale }, uGS: { value: gscale }, uM2: { value: new THREE.Color(mix2) }, uMF: { value: mf }, uE: { value: emissive }, uGlow: { value: 0 }, uGlowC: { value: new THREE.Color('#ff7ac0') } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 fx; varying vec4 vFx; varying vec3 vNo;').replace('#include <begin_vertex>', `#include <begin_vertex>\n vFx = ${useWorld ? 'vec4(position, 0.)' : 'fx'}; vNo = normal;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vFx; varying vec3 vNo; uniform sampler2D uH; uniform float uP, uG, uK, uS, uGS, uMF, uE, uGlow; uniform vec3 uM2, uGlowC;
      float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      float n31(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
      vec3 tri(vec3 p, vec3 w){ return texture2D(uH, p.zy).rgb*w.x + texture2D(uH, p.xz).rgb*w.y + texture2D(uH, p.xy).rgb*w.z; }
      float gB, gH;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 tw = pow(abs(normalize(vNo)), vec3(5.)); tw /= tw.x + tw.y + tw.z;
      vec3 t1 = tri(vFx.xyz * uS, tw), t2 = tri(vFx.xyz * uGS + .37, tw);
      if (vFx.w > .001) { vec3 q = vFx.xyz * uMF; q += 1.6 * vec3(n31(q * .9), n31(q * .9 + 17.), n31(q * .9 + 41.)); float s = .5 + .5 * sin(q.y * 6.5 + q.x * 3. + 3. * n31(q * 1.3)); diffuseColor.rgb = mix(diffuseColor.rgb, uM2, smoothstep(.42, .62, s) * clamp(vFx.w, 0., 1.)); }
      diffuseColor.rgb *= 1. + (t2.b - .5) * 2. * uK + (t1.r - .5) * .35 * uP;
      diffuseColor.rgb *= mix(1., .72 + .5 * t2.g, clamp(uG * 1.4, 0., 1.));
      gH = t1.r * uP * .32 + t2.g * uG * .10;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 sx = dFdx(vViewPosition), sy = dFdy(vViewPosition); vec3 vN = normal; vec3 R1 = cross(sy, vN), R2 = cross(vN, sx); float dt = dot(sx, R1); vec3 gr = sign(dt) * (dFdx(gH) * R1 + dFdy(gH) * R2); vec3 g1 = gr / max(abs(dt), 1e-7); float gl = length(g1); g1 *= min(1., 1.1 / max(gl, 1e-4)); normal = normalize(vN + g1 * 1.); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * uE + uGlowC * uGlow * (.35 + .65 * pow(1. - abs(dot(normalize(vNo), vec3(0., 1., 0.))), 2.));`);
  };
  m.customProgramCacheKey = () => 'clay' + useWorld;
  return m;
}
