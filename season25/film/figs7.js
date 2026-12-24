// Season 7 toys: Alex the astronaut, hackers, the Backrooms monster, the hacker boss, foam blasters,
// the space and void skies, floating brick islands, the vortex, the portal and glitch blocks.
import * as THREE from 'three';
import { COL, BRICK, PLATE, brick, plate, plastic } from './bricks.js';
import { makeFig, glow } from './figs.js';
import { hash } from '/core/lib.js';
const sh = g => { g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); return g; };
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

function glowEyes(f, col = '#ff2a1a', y = 1.08, w = .34, h = .26) {
  const m = glow(col, 2.8), eyes = [];
  for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.BoxGeometry(w, h, .06), m); e.position.set(sx * .45, y, 1.05); f.head.add(e); eyes.push(e); }
  return eyes;
}

export function makeAstronaut() {
  const f = makeFig({ skin: '#d9a77e', shirt: '#f4f4f1', shirt2: '#f4f4f1', sleeves: '#f4f4f1', arms: '#f4f4f1', hands: '#bfc3c8', pants: '#f4f4f1', shoes: '#6c6e68', belt: '#e4231b', chest: '#0a63d6', hair: '#6b4426', eyes: 'dots' });
  const helm = new THREE.Mesh(new THREE.SphereGeometry(1.75, 32, 20), new THREE.MeshPhysicalMaterial({ color: '#dff4ff', transparent: true, opacity: .22, roughness: .02, clearcoat: 1, depthWrite: false }));
  helm.position.y = 1.05; f.head.add(helm);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.3, .22, 10, 28), plastic('#bfc3c8')); ring.rotation.x = Math.PI / 2; ring.position.y = -.1; f.head.add(ring);
  const pack = brick(2, 1, '#bfc3c8', { h: BRICK * 2 }); pack.position.set(0, 2.9, -1.0); f.body.add(pack);
  for (const sx of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, .1), glow(sx < 0 ? '#3aff7a' : '#ff4f4f', 2)); l.position.set(sx * .5, 4.5, -1.52); f.body.add(l); }
  sh(f.root); helm.castShadow = false;
  return f;
}

export const HACKER = { skin: '#2a2d31', hands: '#2a2d31', shirt: '#1b1b22', shirt2: '#1b1b22', sleeves: '#1b1b22', pants: '#1b1b22', shoes: '#b3121b', hair: '#111114', eyes: 'none', belt: '#b3121b' };
export function makeHacker() {
  const f = makeFig(HACKER);
  glowEyes(f);
  const hood = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.5, 2.3), plastic('#111114')); hood.position.set(0, 1.05, -.25); hood.scale.z = .8; f.head.add(hood);
  const face = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.5, .1), plastic('#050507')); face.position.set(0, 1.0, 1.0); f.head.add(face);
  const zero = new THREE.Mesh(new THREE.BoxGeometry(.9, .2, .06), glow('#3aff7a', 1.4)); zero.position.set(0, 4.3, .53); f.body.add(zero);
  sh(f.root);
  return f;
}

export function makeMonster() {   // a tall, pale, thin thing with black eyes
  const pale = '#d8d2bc';
  const f = makeFig({ skin: pale, hands: '#bdb59c', shirt: pale, shirt2: '#c9c2a8', sleeves: pale, pants: '#c9c2a8', shoes: '#8f876f', eyes: 'none', scale: 1.75, longArm: true });
  for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.BoxGeometry(.5, .62, .06), plastic('#050507')); e.position.set(sx * .45, 1.2, 1.02); f.head.add(e); }
  const m = new THREE.Mesh(new THREE.BoxGeometry(1.2, .24, .06), plastic('#050507')); m.position.set(0, .45, 1.02); f.head.add(m);
  sh(f.root); return f;
}

export function makeBoss() {   // a big stone golem with purple glowing seams
  const f = makeFig({ skin: '#5a5f66', hands: '#5a5f66', shirt: '#4a4f55', shirt2: '#55595c', sleeves: '#4a4f55', arms: '#5a5f66', pants: '#3a3e43', shoes: '#26292c', belt: '#b35cff', chest: '#b35cff', eyes: 'none', scale: 2.3 });
  glowEyes(f, '#ff3a1a', 1.15, .5, .3);
  const mat = glow('#b35cff', 1.6);
  for (const [x, y] of [[-.6, 1.6], [.5, .4]]) { const c = new THREE.Mesh(new THREE.BoxGeometry(.7, .08, .06), mat); c.position.set(x, y, 1.03); c.rotation.z = .5; f.head.add(c); }
  sh(f.root); return f;
}
export function ghostOf(spec) {   // a see-through after-image of the boss for its speed trail
  const f = makeBoss(), m = new THREE.MeshBasicMaterial({ color: '#b35cff', transparent: true, opacity: .3, depthWrite: false, blending: THREE.AdditiveBlending });
  f.root.traverse(o => { if (o.isMesh) { o.material = m; o.castShadow = o.receiveShadow = false; } });
  return { f, m };
}

export function makeBlaster(c1 = '#ff7a2a', c2 = '#0a63d6') {   // a chunky foam blaster
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(.8, 1.0, 2.2), plastic(c1)); body.position.z = .6; g.add(body);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(.6, 1.0, .6), plastic('#3a3f45')); grip.position.set(0, -.7, .1); g.add(grip);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, 1.4, 14), plastic(c2)); bar.rotation.x = Math.PI / 2; bar.position.set(0, .15, 2.3); g.add(bar);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .3, 14), plastic(COL.yellow)); tip.rotation.x = Math.PI / 2; tip.position.set(0, .15, 3.0); g.add(tip);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .6, 14), plastic(c2)); drum.rotation.z = Math.PI / 2; drum.position.set(0, .3, .5); g.add(drum);
  g.userData.tip = tip;
  return sh(g);
}

function spaceTex(kind) {
  return canvasTex(2048, 1024, (x, W, H) => {
    const R = (i) => hash(i * 7.31 + (kind === 'void' ? 50 : 0));
    const gr = x.createLinearGradient(0, 0, 0, H);
    if (kind === 'void') { gr.addColorStop(0, '#0b0414'); gr.addColorStop(.5, '#1a0730'); gr.addColorStop(1, '#05020a'); }
    else { gr.addColorStop(0, '#04061a'); gr.addColorStop(.5, '#0c0b2e'); gr.addColorStop(1, '#05040f'); }
    x.fillStyle = gr; x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'lighter';
    const cols = kind === 'void' ? ['#7a1fd0', '#c0258f', '#2a1a8a'] : ['#ff3f9a', '#8a4fff', '#22c6e8', '#ff8a3a'];
    for (let i = 0; i < (kind === 'void' ? 22 : 40); i++) {
      const cx = R(i) * W, cy = H * (.25 + R(i + 100) * .5), r = 80 + R(i + 200) * 260, c = cols[i % cols.length];
      for (const dx of [0, W, -W]) { const g = x.createRadialGradient(cx + dx, cy, 0, cx + dx, cy, r); g.addColorStop(0, c + '44'); g.addColorStop(.5, c + '16'); g.addColorStop(1, c + '00'); x.fillStyle = g; x.beginPath(); x.arc(cx + dx, cy, r, 0, 7); x.fill(); }
    }
    x.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 1600; i++) { const s = R(i + 900) < .97 ? 1.2 : 3; x.fillStyle = `rgba(255,255,255,${.35 + R(i + 1300) * .65})`; x.fillRect(R(i + 400) * W, R(i + 600) * H, s, s); }
    if (kind === 'void') {   // faint digital grid
      x.strokeStyle = 'rgba(80,220,255,.10)'; x.lineWidth = 2;
      for (let i = 0; i <= W; i += 64) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); }
      for (let j = 0; j <= H; j += 64) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
    }
  });
}
export function makeSky(R = 160) {
  const mk = kind => { const m = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), new THREE.MeshBasicMaterial({ map: spaceTex(kind), color: '#9a96b4', side: THREE.BackSide, fog: false })); return m; };
  const space = mk('space'), voidM = mk('void'), g = new THREE.Group(); g.add(space, voidM);
  return { root: g, space, void: voidM };
}

export const spiralTex = canvasTex(512, 512, (x, W) => {
  x.translate(W / 2, W / 2);
  for (let k = 0; k < 6; k++) {
    x.strokeStyle = ['#b35cff', '#ff4fd8', '#5fe0ff'][k % 3]; x.lineWidth = 18 - k * 1.5; x.globalAlpha = .8;
    x.beginPath(); for (let a = 0; a < 12; a += .05) { const r = a * 18; x.lineTo(Math.cos(a + k * 1.05) * r, Math.sin(a + k * 1.05) * r); } x.stroke();
  }
  const g = x.createRadialGradient(0, 0, 0, 0, 0, 60); g.addColorStop(0, '#ffffff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.globalAlpha = 1; x.fillStyle = g; x.beginPath(); x.arc(0, 0, 60, 0, 7); x.fill();
});
export function makeVortex(r = 24) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 64), new THREE.MeshBasicMaterial({ map: spiralTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; return m;
}
export function makePortal(R = 4.4) {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R, .55, 14, 48), glow('#b35cff', 2.2)); g.add(ring);
  const disk = new THREE.Mesh(new THREE.CircleGeometry(R - .2, 48), new THREE.MeshBasicMaterial({ map: spiralTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); g.add(disk);
  for (const sx of [-1, 1]) { const p = brick(2, 2, '#26292c', { h: BRICK * 2 }); p.position.set(sx * (R + .6), -R - .4, 0); g.add(p); }
  const light = new THREE.PointLight('#c27aff', 300, 40, 1.6); light.position.z = 2; g.add(light);
  return { root: g, ring, disk, light };
}

export function makeIsland(w, d, top = '#3a3e43', under = '#55595c', edge = COL.yellow) {   // floating brick platform, top at y 0
  const g = new THREE.Group();
  const t = brick(w, d, top, { h: PLATE }); t.position.y = -PLATE; g.add(t);
  for (let k = 0; k < 4; k++) { const ww = w - 4 - k * 4, dd = d - 4 - k * 4; if (ww < 2 || dd < 2) break; const b = brick(ww, dd, k % 2 ? under : '#45494f', { h: BRICK * 1.5 }); b.position.y = -PLATE - (k + 1) * BRICK * 1.5; g.add(b); }
  if (edge) for (const sx of [-1, 1]) for (let z = -d / 2; z < d / 2; z += 2) { const s = plate(1, 2, (z / 2) % 2 ? edge : '#1b1b22', { tile: true }); s.position.set(sx * (w / 2 - .5), 0, z + 1); g.add(s); }
  return sh(g);
}

export function makeGlitch(scene, n = 60) {   // flickering broken blocks that creep closer
  const mats = ['#ff2aff', '#2affff', '#ff2a6a', '#3aff7a'].map(c => glow(c, 2.0)).concat([plastic('#111114'), plastic('#111114')]);
  const list = [...Array(n)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mats[i % mats.length]); m.visible = false; scene.add(m); return m; });
  return {
    update(t, on, c, rOut, rIn, u, y0 = 0, h = 14) {
      list.forEach((m, i) => {
        if (!on) { m.visible = false; return; }
        const fr = Math.floor(t * 12), a = hash(i * 3.7) * Math.PI * 2, r = rOut + (rIn - rOut) * u * (.6 + .4 * hash(i * 1.3));
        m.visible = hash(i + fr * .37) > .22;
        const j = hash(i * 9.1 + fr) - .5;
        m.position.set(c.x + Math.cos(a) * r + j * 1.2, y0 + hash(i * 5.9) * h + (hash(fr + i) - .5), c.z + Math.sin(a) * r * .8);
        const s = .6 + hash(i * 2.3 + Math.floor(fr / 3)) * 2.2; m.scale.set(s, s * (.4 + hash(i + fr) * .9), s);
        m.rotation.set(0, hash(i) * 3, 0);
      });
    }
  };
}
