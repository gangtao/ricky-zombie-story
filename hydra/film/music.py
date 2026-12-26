# Original score: a bouncy little sandbox tune that turns into a drum-driven battle march, then comes home again
import sys, os, json, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../core/audio'))
from sfx import SR, lp, hp, bp, norm, add, noise, env_exp, t_
import pluck as PL
H = os.path.dirname(os.path.abspath(__file__)); E = json.load(open(H + '/events.json')); DUR, T, P = E['dur'], E['T'], E['P']
buf = np.zeros((int(DUR * SR), 2)); C = {}
def note(i, m, d, v): k = (i, m, round(d, 2), round(v, 1)); C[k] = C.get(k) if k in C else PL.pluck(i, m, d, vel=v); return C[k]
MAJ, MIN = [0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10]
deg = lambda d, sc, r: r + sc[(d - 1) % 7] + 12 * ((d - 1) // 7)
TUNE = [(5, .5), (5, .5), (6, .5), (5, .5), (3, 1), (1, 1), (2, .5), (3, .5), (4, .5), (2, .5), (3, 2), (5, .5), (5, .5), (6, .5), (8, .5), (9, 1), (6, 1), (8, .5), (7, .5), (6, .5), (7, .5), (8, 2)]
MARCH = [(1, .75), (1, .25), (3, .5), (5, .5), (8, 1), (7, .5), (5, .5), (6, .75), (5, .25), (3, .5), (4, .5), (5, 2), (1, .75), (1, .25), (3, .5), (5, .5), (8, 1), (9, .5), (10, .5), (9, .5), (8, .5), (7, .5), (5, .5), (8, 2)]
def drum(v=1, f=62, d=.7): t = t_(d); return norm(np.sin(2 * np.pi * (f * t + 22 * (1 - np.exp(-t * 22)) / 22 * 2)) * env_exp(d, .17) + lp(noise(d), 900) * env_exp(d, .02) * .5) * v
def tick(v=1): return norm(hp(noise(.07), 5000) * env_exp(.07, .016)) * v
def saw(m, d, cut): t = t_(d); f = 440 * 2 ** ((m - 69) / 12); x = sum(((t * f * k + p) % 1) - .5 for k, p in [(1, 0), (1.004, .3), (.996, .7)]); return lp(x, cut) * np.minimum(1, t / .06) * np.minimum(1, (d - t) / .12)
def tune(a, b, bpm, r, sc, ins, seq=TUNE, g=.5, v=.6, oc=12, dur=1.5):
    t, bt = a, 60 / bpm
    while t < b:
        for d, l in seq:
            if t >= b - .05: return
            add(buf, note(ins, deg(d, sc, r) + oc, max(.3, l * bt * dur), v), t, g, .12); t += l * bt
def brass(a, b, bpm, r, sc, seq=MARCH, g=.2, oc=0):
    t, bt = a, 60 / bpm
    while t < b:
        for d, l in seq:
            if t >= b - .1: return
            add(buf, norm(saw(deg(d, sc, r) + oc, l * bt * .95, 1500) + .7 * saw(deg(d, sc, r) + oc - 12, l * bt * .95, 900)), t, g, -.12); t += l * bt
def back(a, b, bpm, r, sc, st, g=1.0, prog=(1, 6, 4, 5)):
    t, bt, k = a, 60 / bpm, 0
    while t < b - .05:
        c = prog[k // 4 % len(prog)]; q = k % 4; n = deg(c, sc, r); tri = [n, deg(c + 2, sc, r), deg(c + 4, sc, r)]
        if st == 'bounce':
            add(buf, note('upright_bass_pizz', n - 24 + (7 if q % 2 else 0), .5, .8), t, .8 * g, -.1); add(buf, PL.strum('nylon_guitar', tri, .35, vel=.5), t + bt / 2, .5 * g, .25); add(buf, tick(.5), t + bt / 2, .08 * g, .2)
        elif st == 'creep':
            if q in (0, 3): add(buf, note('upright_bass_pizz', n - 24, .8, .8), t, .9 * g, 0)
            if q == 2: add(buf, note('kalimba', tri[1] + 12, 1.2, .5), t + bt / 2, .4 * g, .3)
        elif st == 'war':
            add(buf, drum(1, 58 if q == 0 else 70), t, (.6 if q == 0 else .38) * g, 0); add(buf, drum(.7, 88, .4), t + bt * .5, .26 * g, .2); 
            if q == 3: [add(buf, drum(.7, 105, .3), t + bt * x, .3 * g, -.2) for x in (.25, .75)]
            for h in (0, .5): add(buf, note('upright_bass_pizz', n - 24, .3, .9), t + bt * h, .75 * g, -.1)
            if q in (0, 2): add(buf, PL.strum('acoustic_guitar', [n - 12, n - 5, n], .6, vel=.8), t, .5 * g, .2)
            if q == 0: add(buf, norm(sum(saw(x, 4 * bt, 700) for x in (n - 12, tri[1], tri[2]))) * .16 * g, t, 1, 0)
        elif st == 'soft':
            arp = [n - 12, tri[2] - 12, tri[0], tri[1]]; add(buf, note('harp', arp[q], 2.2, .5), t, .55 * g, -.15 + q * .1); add(buf, note('harp', arp[q] + 12, 1.6, .4), t + bt / 2, .3 * g, .2)
        t += bt; k += 1
def drone(a, b, m, g=.2): d = b - a; t = t_(d); add(buf, norm(saw(m, d, 260) + .6 * saw(m + 7, d, 200)) * np.minimum(1, t / 1) * np.minimum(1, (d - t) / .6) * g, a, 1, 0)
def hit(t, r, g=.6, ns=(0, 7, 12, 16)): [add(buf, note('acoustic_guitar', r - 12 + n, 3, .8), t + i * .02, g, 0) for i, n in enumerate(ns)]; add(buf, drum(1, 52, 1.0), t, g * .8, 0)
G, D, A, Em, C_, F = 67, 62, 69, 64, 60, 65; X = lambda i: P[i] - .45
# title
drone(0, X(2), 38, .22); back(.4, 3.5, 112, D, MIN, 'war', .6, (1, 1)); hit(3.6, D, .8, (0, 7, 12, 15)); hit(4.5, D + 3, .7, (0, 7, 12)); hit(6.1, D + 5, .8, (0, 7, 12)); brass(3.6, 8.6, 112, D, MIN, g=.16); back(3.6, 8.6, 112, D, MIN, 'war', .7); hit(8.8, D, .7, (0, 7, 12))
# 1 our hero
back(X(2), X(5), 118, G, MAJ, 'bounce', .9); tune(X(2), T['bigT'] - .1, 118, G, MAJ, 'banjo', g=.42); hit(T['ballT'], G, .5); hit(T['castT'], G + 5, .5); hit(T['bigT'], G - 12, .9); tune(X(4), X(5), 118, G, MAJ, 'banjo', g=.42)
# 2 the gray infection
back(X(5), T['bonk'], 104, C_, MAJ, 'bounce', .7); drone(T['splat'], X(9), 36, .2); back(T['splat'] + .3, X(8), 96, C_, MIN, 'creep', 1.0); hit(T['splat'], C_, .5, (0, 6)); [hit(x, C_ + i, .5, (0, 6, 12)) for i, x in enumerate(T['big'])]; tune(X(6), X(8), 96, C_, MIN, 'kalimba', MARCH, .3, .5, 0); back(X(8), X(9), 132, D, MIN, 'war', .75); hit(T['block'], D, .7, (0, 6))
# 3 the secret defense
back(X(9), T['jump'] - .1, 100, D, MIN, 'creep', .9); hit(T['jump'], D + 12, .8); drone(X(10), T['push'], 38, .18); tune(X(10), T['push'], 150, D, MAJ, 'harp', [(1, .5), (3, .5), (5, .5), (8, .5)], .55); back(T['push'], X(11), 126, D, MAJ, 'war', .75); tune(T['push'], X(11), 126, D, MAJ, 'banjo', MARCH, .4)
# 4 the final battle
def fight(a, b, bpm=138, r=Em, g=.8, br=.17, sc=MIN): back(a, b, bpm, r, sc, 'war', g); brass(a, b, bpm, r, sc, g=br)
fight(X(11), X(12)); back(X(12), T['launch'], 138, Em, MIN, 'war', .8); tune(T['launch'], T['down'], 160, Em, MIN, 'harp', [(1, .5), (3, .5), (5, .5), (8, .5), (10, .5), (8, .5), (5, .5), (3, .5)], .6); hit(T['dig'], Em, 1.0, (0, 7, 12)); back(T['dig'] + .4, X(13), 138, Em, MIN, 'war', .7)
back(X(13), X(14), 92, Em, MIN, 'creep', 1.0); back(X(14), T['pull'], 120, Em, MIN, 'war', .6); hit(T['pull'] + .4, Em + 3, .9); back(T['pull'] + .7, X(15), 118, G, MAJ, 'bounce', .9); tune(T['pull'] + .7, X(15), 118, G, MAJ, 'banjo', g=.42)
drone(X(15), T['dino'], 33, .25); back(X(15), T['dino'] - .1, 116, A - 12, MIN, 'war', .6, (1, 1)); [hit(T[k], A - 12 + 3 * i, .8 + .1 * i, (0, 7, 12)) for i, k in enumerate(('g1', 'g2', 'dino'))]; drone(T['dino'], X(16), 33, .28)
fight(X(16), X(18), 144, A - 12, .9, .2); fight(X(18), X(19), 144, A - 11, .85, .17); hit(T['ch'][0], A - 12, .7, (0, 6)); hit(T['ch'][1], A - 11, .7, (0, 6)); back(X(19), T['re'][0], 92, A - 12, MIN, 'creep', .8); [hit(x, A - 12 + 4 * i, .8) for i, x in enumerate(T['re'])]; back(T['grew'], X(20), 144, A, MAJ, 'bounce', 1.0); tune(T['grew'], X(20), 144, A, MAJ, 'banjo', g=.45, oc=0)
# 5 the last gray dot
fight(X(20), T['boom'] - .15, 152, Em, .95, .2); hit(T['boom'], Em - 12, 1.2, (0, 7, 12)); drone(T['boom'], T['kn'], 28, .25); tune(T['boom'] + 1.2, T['kn'], 100, C_, MAJ, 'harp', [(5, .5), (8, .5), (10, .5), (12, .5)], .5); back(T['kn'], T['pose'], 132, C_, MAJ, 'war', .7, (4, 5)); hit(T['pose'], C_, 1.1); fight(T['pose'] + .1, T['run'], 132, C_, .85, .2, MAJ); back(T['run'], T['dot'], 160, C_, MAJ, 'bounce', .9); tune(T['run'], T['dot'], 160, C_, MAJ, 'banjo', g=.42)
[hit(x, C_ + 7 - 2 * i, .4, (0, 12)) for i, x in enumerate(T['sm'])]; tune(T['dot'], X(24), 90, C_, MAJ, 'music_box', [(8, 1), (7, 1), (8, 1), (0, 1)], .5, .5); back(X(24), T['plop'] - .2, 110, C_, MAJ, 'war', .5, (4, 5)); hit(T['plop'], C_, .8); hit(T['win'], C_ + 12, 1.0); fight(T['win'], X(25), 132, C_, .75, .18, MAJ)
back(X(25), T['grow2'] - .2, 118, G, MAJ, 'bounce', .95); tune(X(25), T['grow2'] - .2, 118, G, MAJ, 'banjo', g=.45); back(T['grow2'], X(26), 100, G, MAJ, 'soft', 1.0); tune(T['grow2'], X(26), 100, G, MAJ, 'music_box', g=.5, v=.5, oc=0); back(X(26), DUR - 1.5, 118, G, MAJ, 'bounce', .8); tune(X(26), DUR - 1.5, 118, G, MAJ, 'music_box', g=.5, oc=0); hit(DUR - 1.4, G, .7)
f = np.ones(len(buf)); n = int(1.5 * SR); f[-n:] = np.linspace(1, 0, n); buf *= f[:, None]
sf.write(H + '/music.wav', (buf * .9 / np.percentile(np.abs(buf), 99.95) * .6).clip(-.98, .98).astype(np.float32), SR); print('music', len(buf) / SR)
