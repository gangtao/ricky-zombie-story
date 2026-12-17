# Mix: synthesized foley (events.json) + narration (voices/) + score (music.wav, ducked under the voice) → mix.wav at about −14 LUFS
import sys, os, json, numpy as np, soundfile as sf, librosa
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import *
HERE = os.path.dirname(os.path.abspath(__file__))
E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']; N = int(DUR * SR)
sfxb, vob, mus = np.zeros((N, 2)), np.zeros((N, 2)), np.zeros((N, 2))
R = np.random.default_rng(5)

def tone(f0, f1, d, a=.01, tau=None, wave='sin'):
    tt = t_(d); f = np.linspace(f0, f1, len(tt)); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) if wave == 'sin' else ((ph / (2 * np.pi)) % 1 - .5) * 2
    e = np.minimum(1, tt / a) * (np.exp(-tt / tau) if tau else np.minimum(1, (d - tt) / .05))
    return x * e
def zap(d): tt = t_(d); x = tone(1800, 600, d, wave='saw') * (.6 + .4 * np.sin(2 * np.pi * 37 * tt)); return norm(bp(x, 500, 5000) + hp(noise(d), 4000) * .15) * .8

def boing(v=1): d = .5; tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(220 + 180 * np.sin(2 * np.pi * 9 * tt) * np.exp(-tt * 5)) / SR) * env_exp(d, .15)) * v
def bonk(v=1): d = .25; tt = t_(d); return norm(np.sin(2 * np.pi * 320 * tt * (1 - .8 * tt)) * env_exp(d, .05) + hp(noise(d), 800) * env_exp(d, .01) * .4) * v
def neigh(v=1): d = 1.0; tt = t_(d); f = 700 + 300 * np.sin(2 * np.pi * 7 * tt) * np.exp(-tt * 2) - 300 * tt; x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR); return norm(bp(x, 300, 3000) * np.sin(np.pi * tt / d) ** .6) * v
def moo(v=1): d = 1.2; tt = t_(d); f = 140 + 30 * np.sin(np.pi * tt / d); x = ((np.cumsum(f) / SR) % 1 - .5); return norm(lp(x, 900) * np.sin(np.pi * tt / d) ** .5) * v
def roll(d): return norm(lp(brown(d), 300) * (.7 + .3 * np.sin(2 * np.pi * 6 * t_(d)))) * .6
def glass(v=1): d = 1.2; tt = t_(d); return norm(sum(a * np.sin(2 * np.pi * f * tt) * env_exp(d, tau) for f, a, tau in [(2100, 1, .5), (3380, .6, .3), (5200, .4, .15)])) * v
def motor(d): tt = t_(d); f = 38 + 6 * np.sin(2 * np.pi * .7 * tt); x = ((np.cumsum(f) / SR) % 1 - .5); return norm(bp(x, 80, 900)) * np.minimum(1, tt / .3) * np.minimum(1, (d - tt) / .3) * .45
def shimmer(v=1): d = 2.0; out = np.zeros(int(d * SR)); [out.__setitem__(slice(int(k * .12 * SR), int(k * .12 * SR) + len(ding(.3))), out[int(k * .12 * SR):int(k * .12 * SR) + len(ding(.3))] + bp(ding(.3), 800, 9000)[:len(out) - int(k * .12 * SR)] * (1 - k / 14)) for k in range(14) if int(k * .12 * SR) + len(ding(.3)) <= len(out)]; return norm(out) * v
def buzz(v=1): d = .45; return norm(tone(110, 105, d, wave='saw')) * v * .6
def propeller(d): tt = t_(d); return norm(lp(noise(d), 700) * (.5 + .5 * np.sin(2 * np.pi * 24 * tt) ** 2)) * np.minimum(1, tt / 1.0) * np.minimum(1, (d - tt) / 1.0) * .5
def fall(v=1): d = 1.6; return norm(tone(1400, 250, d, tau=None)) * v * .7
def wind(d): return norm(bp(brown(d) + noise(d) * .05, 200, 1200)) * np.sin(np.pi * t_(d) / d) * .5
def vacuum(d): tt = t_(d); return norm(bp(noise(d), 900, 4000) * .6 + lp(((tt * 160) % 1 - .5), 600) * .4) * np.minimum(1, tt / .3) * np.minimum(1, (d - tt) / .3) * .5
def beast(v=1): d = 1.4; tt = t_(d); f = 70 + 25 * np.sin(np.pi * tt / d); x = ((np.cumsum(f) / SR) % 1 - .5) * (1 + .5 * np.sin(2 * np.pi * 31 * tt)); return norm(lp(x, 1200) + lp(noise(d), 500) * .3) * np.sin(np.pi * tt / d) ** .4 * v
def ship(d): tt = t_(d); return norm(bp(noise(d), 300, 2500) + .3 * np.sin(2 * np.pi * (220 + 40 * np.sin(2 * np.pi * 2 * tt)) * tt)) * np.minimum(1, tt / .2) * np.minimum(1, (d - tt) / .3) * .5
def splash(v=1): d = .7; return norm(hp(noise(d), 1500) * env_exp(d, .12) + glass(.4)[:int(d * SR)] * .5) * v
def clang(v=1): d = 1.0; tt = t_(d); return norm(sum(a * np.sin(2 * np.pi * f * tt) * env_exp(d, tau) for f, a, tau in [(320, 1, .3), (811, .6, .2), (1450, .4, .12), (2230, .3, .08)]) + hp(noise(d), 2000) * env_exp(d, .01)) * v
def cheer(d): tt = t_(d); return norm(sum(bp(noise(d), f * .9, f * 1.1) * (.5 + .5 * np.sin(2 * np.pi * (2 + k) * tt)) for k, f in enumerate([700, 1100, 1600, 2300]))) * np.sin(np.pi * tt / d) * .5
def crickets(d): tt = t_(d); return norm(np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 30 * tt) > .3) * (np.sin(2 * np.pi * .9 * tt) > 0)) * np.minimum(1, tt / 1.5) * np.minimum(1, (d - tt) / 1.5) * .25
def bubble(d): out = np.zeros(int(d * SR)); [out.__setitem__(slice(s, s + 2400), out[s:s + 2400] + tone(300 + R.random() * 500, 900 + R.random() * 600, .05, tau=.02)[:2400]) for s in (R.random(int(d * 8)) * (len(out) - 2400)).astype(int)]; return norm(out) * .5

G = dict(click=.5, clack=.4, crash=.6, whoosh=.3, thump=.5, step=.14, ding=.3, title=.3, chapter=.25, zap=.5, poof=.45, boing=.4, bonk=.6, neigh=.45, roll=.5, glass=.35,
         motor=.35, shimmer=.3, moo=.5, buzz=.3, propeller=.4, fall=.35, wind=.5, vacuum=.35, roar=.6, ship=.35, splash=.4, clang=.45, cheer=.4, lamp=.5, crickets=.25, bubble=.25)
for e in E['ev']:
    ty, t, v, d = e['type'], e['t'], e.get('v', 1.0), e.get('d', 1.0); pan = float(R.uniform(-.25, .25))
    x = {'click': lambda: click(e.get('pitch', 1.0) * R.uniform(.95, 1.05), v), 'clack': lambda: clack(R.uniform(.8, 1.3), v), 'crash': lambda: crash(v), 'whoosh': lambda: whoosh(.4, v),
         'thump': lambda: thump(v), 'step': lambda: step(v), 'ding': lambda: ding(v), 'title': lambda: pop(v), 'chapter': lambda: click(.8, v), 'zap': lambda: zap(d), 'poof': lambda: norm(lp(noise(.6), 1500) * env_exp(.6, .12)) * v,
         'boing': lambda: boing(v), 'bonk': lambda: bonk(v), 'neigh': lambda: neigh(v), 'roll': lambda: roll(d), 'glass': lambda: glass(v), 'motor': lambda: motor(d), 'shimmer': lambda: shimmer(v), 'moo': lambda: moo(v),
         'buzz': lambda: buzz(v), 'propeller': lambda: propeller(d), 'fall': lambda: fall(v), 'wind': lambda: wind(d), 'vacuum': lambda: vacuum(d), 'roar': lambda: beast(v), 'ship': lambda: ship(d), 'splash': lambda: splash(v),
         'clang': lambda: clang(v), 'cheer': lambda: cheer(d), 'lamp': lambda: click(.6, 1.0), 'crickets': lambda: crickets(d), 'bubble': lambda: bubble(d)}.get(ty)
    if x is None: continue
    add(sfxb, x(), t, G[ty], 0 if ty in ('title', 'chapter', 'wind', 'crickets', 'cheer') else pan)

# narration
VO = {v['id']: v for v in json.load(open(os.path.join(HERE, 'lines.json')))}
import re
src = open(os.path.join(HERE, 'story.js')).read()
times = {m.group(1): float(m.group(2)) for m in re.finditer(r"id: '(v\d+)', t: ([\d.]+)", src)}
vmask = np.zeros(N)
for vid, t in times.items():
    x, sr = sf.read(os.path.join(HERE, 'voices', vid + '.wav'))
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: x = librosa.resample(x, orig_sr=sr, target_sr=SR)
    x = compress(norm(x, .9), .3, 3)
    add(vob, x, t, .9, 0); s = int(t * SR); vmask[s:s + len(x)] = 1
m, sr = sf.read(os.path.join(HERE, 'music.wav'))
mus[:min(N, len(m))] = m[:N]
# duck music ~40% under narration (smoothed)
from scipy.ndimage import uniform_filter1d
duck = 1 - .45 * np.clip(uniform_filter1d(vmask, int(.4 * SR)) * 1.5, 0, 1)
mix = mus * .55 * duck[:, None] + sfxb * .8 + vob
# loudness → −14 LUFS
import pyloudnorm as pyln
L = pyln.Meter(SR).integrated_loudness(mix); mix *= 10 ** ((-14 - L) / 20)
mix = np.stack([limit(mix[:, 0], .95), limit(mix[:, 1], .95)], 1)
sf.write(os.path.join(HERE, 'mix.wav'), mix.astype(np.float32), SR)
print('mix.wav', DUR, 'LUFS was', round(L, 1))
