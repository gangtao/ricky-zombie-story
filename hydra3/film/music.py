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
drone(0, X(2), 38, .2); back(.4, 3.8, 112, D, MIN, 'war', .5, (1, 1)); hit(at0 := P[1] + 3.52, D, .9, (0, 7, 12, 15)); hit(P[1] + 4.5, D + 5, .8, (0, 7, 12)); brass(at0, X(2) - .1, 112, D, MAJ, g=.17); back(at0, X(2) - .1, 112, D, MAJ, 'war', .7, (1, 4, 5, 1))
# 1 five on the team
back(X(2), X(3), 104, F, MAJ, 'hula', .85, (1, 4, 5, 1)); tune(X(2) + .2, X(3), 104, F, MAJ, 'kalimba', HULA, .5, .6, 0); back(X(3), T['where'], 122, F, MAJ, 'hula', 1.0, (1, 4, 5, 1)); tune(X(3) + .1, T['where'], 122, F, MAJ, 'kalimba', HULA, .5, .7, 0)
back(T['where'], T['idea'], 90, F, MAJ, 'creep', .7, (5, 5)); hit(T['idea'], F + 7, .6); back(T['idea'] + .2, T['ship'], 128, F, MAJ, 'bounce', .95); tune(T['idea'] + .2, T['ship'], 128, F, MAJ, 'banjo', g=.4)
# 2 the big ship
SHANTY = [(1, .5), (1, .5), (1, .5), (3, .5), (5, 1), (5, .5), (6, .5), (5, .5), (4, .5), (3, .5), (2, .5), (1, 1), (5, 1), (8, .5), (8, .5), (7, .5), (6, .5), (5, 1), (3, 1), (4, .5), (3, .5), (2, .5), (5, .5), (1, 2)]
back(T['ship'], T['see'], 126, G, MAJ, 'bounce', 1.0, (1, 4, 1, 5)); tune(T['ship'] + .1, T['see'], 126, G, MAJ, 'banjo', SHANTY, .46); drone(T['see'], T['isle'], 43, .16); hit(T['name'], G, 1.0); brass(T['name'] + .1, T['isle'], 104, G, MAJ, [(5, 1), (8, 2), (7, .5), (8, .5), (9, 2), (8, 2)], .2); back(T['name'], T['isle'], 104, G, MAJ, 'war', .45, (1, 4))
back(T['isle'], X(9), 100, C_, MAJ, 'soft', .9, (1, 4, 6, 5)); tune(T['isle'] + .2, X(9), 100, C_, MAJ, 'kalimba', HULA, .45, .6, 0)
# 3 the t-rex
drone(X(9), T['roar'], 34, .3); [hit(x, Em - 12 + i, .5 + .15 * i, (0, 6, 12)) for i, x in enumerate(T['stomps'])]; back(T['what'], T['enter'], 100, Em, MIN, 'creep', .9, (1, 2)); hit(T['roar'], Em - 12, 1.2, (0, 6, 12)); brass(T['king'], X(11), 92, Em - 12, MIN, [(1, 1), (5, 1), (8, 2)], .24); fight(X(11), T['spin'], 144, Em, .85, .17)
back(T['spin'], T['fl'][4], 172, Em, MIN, 'war', .8, (1, 2)); [hit(x, Em + 2 * i, .5, (0, 6)) for i, x in enumerate(T['fl'])]; back(T['fl'][4] + .6, X(13), 84, Em, MIN, 'creep', .8)
# 4 something in the sea
drone(X(13), T['splash'], 31, .34); [hit(T['bub'] + 1.2 * i, D - 12 + i, .3 + .12 * i, (0, 6)) for i in range(3)]; hit(T['splash'], D - 12, 1.3, (0, 6, 12)); brass(T['splash'] + .5, X(15), 80, D - 12, MIN, [(1, 1), (2, 1), (1, 1), (5, 1.5), (4, .5), (3, 2)], .24); drone(T['splash'], X(16), 38, .24); back(X(15), X(16), 96, D, MIN, 'creep', 1.0)
back(X(16), T['idea2'], 92, D, MIN, 'creep', .7); hit(T['idea2'], D + 5, .9, (0, 4, 7, 12)); back(T['idea2'] + .2, X(17), 124, D, MAJ, 'bounce', .9); tune(T['idea2'] + .2, X(17), 124, D, MAJ, 'banjo', g=.42); back(X(17), T['charge'], 128, D, MAJ, 'bounce', .9, (1, 5)); back(T['charge'], T['cnt'][0], 152, D, MIN, 'war', .8, (1, 1, 2, 2)); [hit(x, D + 2 * i, .6) for i, x in enumerate(T['cnt'])]; hit(T['bonk'], D - 12, 1.4, (0, 6, 12)); tune(T['bonk'] + .5, X(19), 90, D, MAJ, 'music_box', [(5, .5), (6, .5), (5, .5), (4, .5), (3, .5), (2, .5), (1, 1)], .5, .5, 0)
# 5 dino against dino
drone(X(19), X(20), 33, .28); back(X(19), T['madZ'] + 1.4, 92, A - 12, MIN, 'war', .6, (1, 1)); hit(T['madZ'] + 1.5, A - 12, 1.0, (0, 6, 12)); fight(X(20), X(21), 156, A - 12, .95, .21); back(X(21), T['tired'], 118, A - 12, MIN, 'war', .6); tune(T['tired'], X(22), 72, A - 12, MIN, 'kalimba', [(5, 1), (3, 1), (2, 1), (1, 1)], .45, .5, 12); back(T['tired'], X(22), 72, A - 12, MIN, 'creep', .7)
hit(T['now'], A - 12, 1.2, (0, 4, 7, 12)); fight(T['now'] + .3, T['boom'] - .1, 152, A - 12, .95, .22, MAJ); [hit(T[k], A - 12 + 2 * i, .6) for i, k in enumerate(('hR', 'hD', 'hW', 'hG'))]; hit(T['boom'], A - 12, 1.5, (0, 6, 12)); tune(T['ko'], T['vic'] - .2, 96, C_, MAJ, 'music_box', [(5, .5), (4, .5), (3, .5), (2, .5), (1, 1)], .5, .5, 0); hit(T['vic'], C_, 1.0); brass(T['vic'], T['park'], 126, C_, MAJ, g=.2)
# 6 ricky's park
hit(T['owner'], F, 1.0); back(T['park'], T['runs'], 126, F, MAJ, 'war', .5, (1, 4, 5, 1)); brass(T['park'] + .1, T['runs'], 126, F, MAJ, g=.19); back(T['runs'], T['hat'][0] - .3, 126, F, MAJ, 'bounce', .95); tune(T['runs'], T['hat'][0] - .3, 126, F, MAJ, 'banjo', g=.4); [hit(x, F + 2 * i, .9) for i, x in enumerate(T['hat'])]; back(T['hat'][0] + .3, T['tour'], 126, F, MAJ, 'bounce', .8, (1, 4))
back(T['tour'], T['rule'], 130, F, MAJ, 'hula', 1.0, (1, 4, 5, 1)); tune(T['tour'] + .1, T['rule'], 130, F, MAJ, 'kalimba', HULA, .5, .7, 0); back(T['rule'], T['bye'], 112, F, MAJ, 'soft', 1.0, (1, 6, 4, 5)); tune(T['rule'] + .1, T['bye'], 112, F, MAJ, 'music_box', HULA, .5, .5, 0); hit(T['join'], F + 5, .8)
back(T['bye'], DUR - 2.4, 126, F, MAJ, 'hula', 1.0, (1, 4, 5, 1)); tune(T['bye'] + .1, DUR - 2.6, 126, F, MAJ, 'banjo', SHANTY, .42); brass(T['wide'], DUR - 2.6, 126, F, MAJ, SHANTY, .12); hit(DUR - 2.3, F, 1.0)
f = np.ones(len(buf)); n = int(1.5 * SR); f[-n:] = np.linspace(1, 0, n); buf *= f[:, None]
sf.write(H + '/music.wav', (buf * .9 / np.percentile(np.abs(buf), 99.95) * .6).clip(-.98, .98).astype(np.float32), SR); print('music', len(buf) / SR)
