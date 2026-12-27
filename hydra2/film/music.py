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
        elif st == 'hula':
            add(buf, note('upright_bass_pizz', n - 24 + (7 if q % 2 else 0), .6, .7), t, .6 * g, -.1)
            for h, vv in ((0, .5), (.5, .35), (.75, .5)): add(buf, PL.strum('nylon_guitar', [x + 12 for x in tri] + [n + 24], .3, vel=vv), t + bt * h, .42 * g, .22)
            add(buf, tick(.4), t + bt * .5, .07 * g, .3); add(buf, note('kalimba', tri[q % 3] + 12, .5, .4), t + bt * .25, .2 * g, -.3)
        elif st == 'soft':
            arp = [n - 12, tri[2] - 12, tri[0], tri[1]]; add(buf, note('harp', arp[q], 2.2, .5), t, .55 * g, -.15 + q * .1); add(buf, note('harp', arp[q] + 12, 1.6, .4), t + bt / 2, .3 * g, .2)
        t += bt; k += 1
def drone(a, b, m, g=.2): d = b - a; t = t_(d); add(buf, norm(saw(m, d, 260) + .6 * saw(m + 7, d, 200)) * np.minimum(1, t / 1) * np.minimum(1, (d - t) / .6) * g, a, 1, 0)
def hit(t, r, g=.6, ns=(0, 7, 12, 16)): [add(buf, note('acoustic_guitar', r - 12 + n, 3, .8), t + i * .02, g, 0) for i, n in enumerate(ns)]; add(buf, drum(1, 52, 1.0), t, g * .8, 0)
G, D, A, Em, C_, F = 67, 62, 69, 64, 60, 65; X = lambda i: P[i] - .45
HULA = [(5, 1), (6, .5), (8, .5), (6, 1), (5, 1), (3, 1), (5, .5), (3, .5), (2, 2), (4, 1), (5, .5), (6, .5), (5, 1), (4, 1), (3, .5), (2, .5), (3, .5), (5, .5), (1, 2)]
LULL = [(5, 1), (3, 2), (5, 1), (3, 2), (4, 1), (3, 1), (2, 1), (1, 3), (6, 1), (5, 2), (4, 1), (3, 2), (2, 1), (3, 1), (2, 1), (1, 3)]
ARP = [(1, .5), (3, .5), (5, .5), (8, .5), (10, .5), (8, .5), (5, .5), (3, .5)]
def fight(a, b, bpm=138, r=Em, g=.8, br=.17, sc=MIN): back(a, b, bpm, r, sc, 'war', g); brass(a, b, bpm, r, sc, g=br)
# title
drone(0, X(2), 38, .22); back(.4, 3.8, 112, D, MIN, 'war', .6, (1, 1)); hit(3.9, D, .8, (0, 7, 12, 15)); hit(5.1, D + 3, .7, (0, 7, 12)); hit(6.5, D + 5, .8, (0, 7, 12)); brass(3.9, X(2) - .1, 112, D, MIN, g=.16); back(3.9, X(2) - .1, 112, D, MIN, 'war', .7)
# 1 it's back
back(X(2), T['back1'] - .1, 118, G, MAJ, 'bounce', .9); tune(X(2), T['back1'] - .1, 118, G, MAJ, 'banjo', g=.42); hit(T['back1'] + .1, G - 12, .9, (0, 6, 12)); drone(T['back1'], T['turn'], 31, .3); hit(T['turn'], G, 1.0); back(T['turn'] + .4, X(6), 122, G, MAJ, 'bounce', .95); tune(T['turn'] + .4, T['big'][0] - .1, 122, G, MAJ, 'banjo', g=.42); hit(T['five'], G + 12, .5); [hit(x + .1, G - 12 + 5 * i, .7 + .1 * i) for i, x in enumerate(T['big'])]; tune(T['big'][2] + .5, X(6), 122, G, MAJ, 'harp', ARP, .5)
# 2 level two
back(X(6), T['drop'] - .9, 104, C_, MAJ, 'bounce', .7); hit(T['drop'], C_ - 12, 1.0, (0, 6, 12)); drone(T['drop'], X(8), 36, .2); back(T['drop'] + .3, X(7), 100, C_, MIN, 'creep', 1.0); hit(T['l2'], C_ + 3, .6, (0, 7, 12)); back(X(7), T['bite'] - .1, 126, C_, MIN, 'war', .6); hit(T['bite'], C_ - 12, 1.0, (0, 6, 12)); back(T['bite'] + .5, X(8), 100, C_, MIN, 'creep', 1.0); hit(T['turnG'] + .4, C_ + 1, .5, (0, 6))
back(X(8), X(9), 92, C_, MIN, 'creep', 1.0); tune(X(8), T['where'], 92, C_, MIN, 'kalimba', MARCH, .3, .5, 0); tune(T['where'], X(9), 92, C_, MIN, 'music_box', [(5, 1), (4, 1), (3, 1), (2, 1)], .45, .5, 0); back(X(9), T['suck'], 108, C_, MIN, 'creep', .9); tune(T['suck'], T['sucked'], 170, C_, MAJ, 'harp', ARP, .5); back(T['suck'], X(10), 122, C_, MAJ, 'bounce', .9); hit(T['sucked'], C_ + 12, .7)
# 3 giant ricky
back(X(10), T['under'], 132, D, MIN, 'war', .75); hit(T['grab'], D, .7, (0, 6)); drone(T['under'], T['potion'], 38, .24); back(T['under'] + .3, T['armor'], 92, D, MIN, 'creep', .9); hit(T['armor'], D, .8); tune(T['potion'], T['gl'][0] - .1, 150, D, MAJ, 'harp', ARP, .5); [hit(x, D + 2 * i, .5, (0, 4, 7)) for i, x in enumerate(T['gl'])]; hit(T['giant'], D - 12, 1.2); fight(T['giant'] + .5, T['let'], 126, D, .7, .15, MAJ); [hit(x, D + 2 * i, .55, (0, 7, 12)) for i, x in enumerate(T['st'])]; tune(T['let'] + .3, T['up'], 176, D, MAJ, 'harp', ARP, .6); back(T['let'] + .3, T['up'], 132, D, MAJ, 'bounce', .8); hit(T['popUp'], G, 1.0); back(T['popUp'] + .4, T['wup'] - .5, 122, G, MAJ, 'bounce', .9); tune(T['popUp'] + .4, T['wup'] - .5, 122, G, MAJ, 'banjo', g=.42)
# 4 only one head left
hit(T['wup'], Em - 12, 1.1, (0, 6, 12)); fight(T['wup'] + .3, T['one'], 140, Em, .85, .18); [hit(x, Em - i, .5, (0, 6)) for i, x in enumerate(T['cut'])]; tune(T['one'], T['re'][0] - .2, 80, Em, MIN, 'music_box', [(5, 1), (3, 1), (1, 1), (2, 1)], .5, .5, 0); drone(T['one'], T['re'][0], 40, .16); [hit(x, Em + 3 + 2 * i, .7, (0, 4, 7)) for i, x in enumerate(T['re'])]; back(T['re'][3] + .2, T['fire'], 144, G, MAJ, 'war', .7, (4, 5)); fight(T['fire'], T['brk'], 144, G, .9, .2, MAJ); hit(T['brk'], G - 12, 1.1)
back(T['brk'] + .6, T['fuse'], 138, C_, MAJ, 'bounce', .8); tune(T['brk'] + .6, T['fuse'], 138, C_, MAJ, 'kalimba', g=.4, oc=0); back(T['fuse'], T['fused'], 138, C_, MIN, 'war', .6, (4, 5)); hit(T['fused'], C_ - 12, .9, (0, 6, 12)); back(T['fused'] + .4, X(17), 100, C_, MIN, 'creep', .9)
back(X(17), X(18), 118, F, MAJ, 'bounce', .95); tune(X(17), T['sanded'], 118, F, MAJ, 'banjo', g=.42); hit(T['sanded'], F, .7); back(X(18), T['out'] - .1, 104, F, MIN, 'creep', 1.0); [hit(x, F - 12 + 2 * i, .5 + .12 * i, (0, 6, 12)) for i, x in enumerate(T['sx'])]; hit(T['out'], F - 12, 1.1, (0, 6, 12)); drone(T['out'], T['sword'], 29, .25)
back(T['sword'] - .3, T['bright'], 132, A - 12, MIN, 'war', .6, (1, 1)); hit(T['bright'], A - 12, 1.1); fight(T['att'], T['boom'] - .15, 148, A - 12, .9, .2); [hit(T[k], A - 12 + 3 * i, .6) for i, k in enumerate(('hg', 'hr', 'hd'))]; hit(T['boom'], A - 12, 1.2); tune(T['boom'] + 1.0, T['join'] - .1, 96, C_, MAJ, 'music_box', [(5, 1), (3, 1), (4, 1), (2, 1)], .5, .5, 0); hit(T['join'], C_, 1.0); back(T['join'] + .3, X(22), 126, C_, MAJ, 'bounce', .95); tune(T['join'] + .3, X(22), 126, C_, MAJ, 'banjo', g=.45)
# 5 holiday in hawaii
bp_ = 60 / (3.14159265 / 7)
back(X(22), T['bbq'], 116, F, MAJ, 'hula', 1.0, (1, 4, 5, 1)); tune(X(22) + .2, T['bbq'], 116, F, MAJ, 'kalimba', HULA, .55, .7, 0); hit(T['land2'], F + 12, .7); back(T['bbq'], T['dance'], bp_ * .75, C_, MAJ, 'hula', .8, (1, 4)); hit(T['dance'], C_, .9); back(T['dance'], T['night'], bp_, C_, MAJ, 'hula', 1.15, (1, 4, 5, 1)); tune(T['dance'], T['night'], bp_, C_, MAJ, 'banjo', HULA, .42); [add(buf, drum(.7, 80 if k % 2 else 110, .3), T['dance'] + k * 60 / bp_ / 2, .22, .1) for k in range(int((T['night'] - T['dance']) * bp_ / 30))]
back(T['night'] + .2, DUR - 2.4, 76, F, MAJ, 'soft', 1.1, (1, 4, 5, 1)); tune(T['night'] + .6, DUR - 3, 104, F, MAJ, 'music_box', LULL, .55, .5, 0, 2.0); hit(DUR - 2.3, F, .5)
f = np.ones(len(buf)); n = int(1.5 * SR); f[-n:] = np.linspace(1, 0, n); buf *= f[:, None]
sf.write(H + '/music.wav', (buf * .9 / np.percentile(np.abs(buf), 99.95) * .6).clip(-.98, .98).astype(np.float32), SR); print('music', len(buf) / SR)
