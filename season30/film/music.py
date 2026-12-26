# Original score for "The Country Sucker Hulkbuster" (season 30): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 234
buf = np.zeros((int(DUR * SR), 2))
NOTE = lambda n: 60 + n
MAJ = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16]
MIN = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15]
TUNE = [(1, .5), (2, .5), (3, .5), (5, .5), (8, 1), (6, .5), (5, .5), (3, 1), (2, 1),
        (3, .5), (5, .5), (6, .5), (8, .5), (9, 1), (8, .5), (6, .5), (5, 2)]
CHORDS = [(1, 4), (4, 4), (6, 4), (5, 4)]

def deg(d, scale, root):
    o, i = divmod(d - 1, 7); return root + scale[i] + 12 * o

def melody(t0, t1, bpm, root, scale, inst, vel=.6, octave=12, stacc=1.0, gain=1.0, pan=0):
    beat = 60 / bpm; t = t0
    while t < t1:
        for d, b in TUNE:
            if t >= t1: return
            add(buf, P.pluck(inst, deg(d, scale, root) + octave, max(.25, b * beat * 1.6) * stacc, vel=vel), t, gain, pan); t += b * beat

def chords(t0, t1, bpm, root, scale, style, gain=1.0):
    beat = 60 / bpm; t = t0
    while t < t1:
        for c, b in CHORDS:
            if t >= t1: return
            r = deg(c, scale, root); tri = [r, deg(c + 2, scale, root), deg(c + 4, scale, root)]
            if style == 'pizz':
                for k in range(0, b, 2): add(buf, P.pluck('upright_bass_pizz', r - 24 + (7 if k == 2 else 0), .35, vel=.7), t + k * beat, .9 * gain, -.1)
            elif style == 'bounce':
                for k in range(b):
                    add(buf, P.pluck('upright_bass_pizz', r - 24 + (7 if k % 2 else 0), .5, vel=.75), t + k * beat, .9 * gain, -.1)
                    add(buf, P.strum('banjo', [n - 12 for n in tri], .4, vel=.45), t + (k + .5) * beat, .45 * gain, .25)
            elif style == 'strum':
                for k in range(b * 2):
                    add(buf, P.strum('acoustic_guitar', [r - 12] + tri, .5, vel=.7 if k % 2 == 0 else .45, up=k % 2 == 1), t + k * beat / 2, .55 * gain, .2)
                add(buf, P.pluck('upright_bass_pizz', r - 24, 1.2, vel=.85), t, 1.0 * gain, -.1)
            elif style == 'harp':
                arp = tri + [tri[0] + 12, tri[1] + 12, tri[2]]
                for k in range(b * 2): add(buf, P.pluck('harp', arp[k % len(arp)], 2.0, vel=.45), t + k * beat / 2, .5 * gain, (k % 3 - 1) * .3)
            elif style == 'box':
                add(buf, P.pluck('harp', r - 12, 3.0, vel=.4), t, .5 * gain, -.1); add(buf, P.pluck('harp', tri[2] - 12, 2.5, vel=.3), t + 2 * beat, .4 * gain, .1)
            t += b * beat

def drone(t0, t1, f=55, gain=.25):
    d = t1 - t0; tt = np.arange(int(d * SR)) / SR
    x = lp(((tt * f) % 1 - .5) + ((tt * f * 1.007) % 1 - .5), 300) * np.minimum(1, tt / 1.5) * np.minimum(1, (d - tt) / 1.0)
    add(buf, norm(x) * gain, t0, 1, 0)

C, A, F, G, D, E = 0, -3, 5, 7, 2, 4
def chord_hit(t, root, gain=.5, extra=(0, 7, 12, 16)):
    for k, n in enumerate(extra): add(buf, P.pluck('acoustic_guitar', root - 12 + n, 3.2, vel=.75 if k == 0 else .6), t + k * .02, gain, 0)

L = {l.split("'")[1]: float(l.split('t:')[1].split('}')[0]) for l in open(os.path.join(HERE, 'story.js')) if l.strip().startswith("{ id: 'v")}
P_ = lambda i: L['v%02d' % i] - .7
def scene(a, b, bpm, root, scale, style, inst, vel=.55, gain=.42, cg=.85):
    chords(a + .2, b - .2, bpm, root, scale, style, cg); melody(a + .4, b - .4, bpm, root, scale, inst, vel=vel, gain=gain)

import json as _j, re as _r
T = _j.loads(_r.search(r'export const T = (\{.*?\n\});', open(os.path.join(HERE, 'story.js')).read(), _r.S).group(1))

# 1: a chill day, then round the world
scene(0, T['idea'] - .1, 116, NOTE(G), MAJ, 'strum', 'banjo', cg=.7); chord_hit(3.8, NOTE(G), .8); chord_hit(T['idea'], NOTE(G), 1.2); scene(T['idea'] + .4, T['fly1'], 140, NOTE(G), MAJ, 'bounce', 'banjo'); chord_hit(T['explore'], NOTE(G), 1.1)
chords(T['fly1'], P_(3), 150, NOTE(D), MAJ, 'strum', .8)
PEN = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]
chords(P_(3) + .1, T['fly2'], 104, NOTE(D), MAJ, 'harp', .9); melody(P_(3) + .2, T['fly2'] - .1, 112, NOTE(D), PEN, 'harp', vel=.6, octave=0, gain=.8); chord_hit(T['lie'], NOTE(D), 1.0, (0, 7, 14, 21))
chords(T['fly2'], P_(4), 150, NOTE(F), MAJ, 'strum', .8); chords(P_(4), P_(5), 120, NOTE(F), MAJ, 'strum', .8); melody(P_(4) + .2, P_(5) - .2, 120, NOTE(F), MAJ, 'kalimba', vel=.55, gain=.75); chord_hit(T['isle'], NOTE(F), 1.1)
scene(P_(5), T['wait'] - .1, 138, NOTE(G), MAJ, 'bounce', 'banjo'); chord_hit(T['wait'], NOTE(G), .9, (0, 6)); scene(T['already'], P_(6), 126, NOTE(G), MAJ, 'strum', 'banjo', cg=.7); chord_hit(T['already'], NOTE(G), 1.3)
# 2: the challenge
scene(P_(6), P_(7), 132, NOTE(D), MAJ, 'bounce', 'banjo'); chords(P_(6), P_(7), 132, NOTE(D), MAJ, 'strum', .5); chord_hit(T['champ'], NOTE(D), 1.3)
chords(P_(7), T['every'] - .1, 170, NOTE(D), MAJ, 'strum', .8); [chord_hit(x, NOTE(D) + MAJ[i], .8, (0, 12)) for i, x in enumerate(T['c'])]; chord_hit(T['every'], NOTE(D) + 12, 1.4); scene(T['every'] + .4, T['boom'] - .9, 140, NOTE(D), MAJ, 'bounce', 'banjo')
# 3: the Country Sucker
chord_hit(T['boom'], NOTE(E) - 12, 1.5, (0, 6, 12)); drone(T['boom'], P_(10), 29, .42); chords(T['boom'] + .5, P_(10), 108, NOTE(E), MIN, 'pizz', 1.1); chord_hit(T['name'], NOTE(E), 1.2, (0, 6, 12)); chord_hit(T['always'], NOTE(E), 1.1)
scene(P_(10), P_(11), 150, NOTE(E), MIN, 'bounce', 'banjo'); chord_hit(T['crack'], NOTE(E) + 3, 1.2); scene(P_(11), P_(12), 144, NOTE(E), MIN, 'pizz', 'banjo'); chord_hit(T['oh'], NOTE(E), 1.0); chord_hit(T['blast'], NOTE(E), 1.2)
chords(P_(12), T['hit'] - .1, 164, NOTE(E), MIN, 'pizz', 1.2); chord_hit(T['hit'], NOTE(E), 1.5); scene(T['hit'] + .4, P_(13), 150, NOTE(E), MAJ, 'bounce', 'banjo')
for i, s, e in ((13, 'suck1', 'end1'), (15, 'suck2', 'end2')):
    scene(P_(i), T[s] - .1, 146, NOTE(G) if i == 13 else NOTE(F), MAJ, 'strum', 'banjo', cg=.7); drone(T[s] - .2, P_(i + 1), 31, .4); chords(T[s], T[e], 120, NOTE(E), MIN, 'pizz', 1.1); chord_hit(T[e], NOTE(E) - 12, 1.1, (0, 6, 12))
chords(P_(14), T['dance'] - .1, 120, NOTE(A), MIN, 'pizz', 1.0); scene(T['dance'] - .2, T['stop'], 143, NOTE(A), MAJ, 'bounce', 'banjo', gain=.6, cg=1.05); chords(T['dance'], T['stop'], 143, NOTE(A), MAJ, 'strum', .7)
chords(T['stop'], T['helm'] - .1, 160, NOTE(A), MIN, 'strum', .8); [chord_hit(x, NOTE(A) + 2 * i, 1.0) for i, x in enumerate(T['bl'])]; chord_hit(T['helm'], NOTE(A) + 12, 1.5); scene(T['helm'] + .5, P_(15), 146, NOTE(A), MAJ, 'bounce', 'banjo')
scene(P_(16), T['dodged'], 154, NOTE(D), PEN, 'pizz', 'harp', gain=.8); [chord_hit(x, NOTE(D) + 2 * i, 1.0) for i, x in enumerate(T['miss'])]; scene(T['dodged'], P_(17), 138, NOTE(D), MAJ, 'strum', 'banjo', cg=.7); chord_hit(T['most'], NOTE(D), 1.4)
# 4: one hundred percent stable
scene(P_(17), T['put'][0] - .2, 150, NOTE(E), MIN, 'bounce', 'banjo'); chord_hit(T['chest'], NOTE(E), 1.4); [chord_hit(x, NOTE(E) + 3 * i, 1.1) for i, x in enumerate(T['put'])]; drone(P_(18) - .3, T['nope'], 33, .45); chord_hit(T['nope'], NOTE(E) - 12, 1.4, (0, 6, 12)); chords(T['nope'] + .4, P_(19), 104, NOTE(E), MIN, 'pizz', 1.0)
scene(P_(19), T['gone'], 92, NOTE(C), MIN, 'pizz', 'kalimba', gain=.6); chord_hit(T['gone'], NOTE(C) + 12, 1.1); chords(T['gone'] + .3, P_(20), 120, NOTE(C), MIN, 'pizz', 1.1); chords(P_(20), T['bonk'] - .3, 150, NOTE(C), MIN, 'pizz', 1.2); chord_hit(T['bonk'], NOTE(C), 1.6); scene(T['bonk'] + .5, P_(21), 146, NOTE(C), MAJ, 'bounce', 'banjo')
scene(P_(21), P_(22), 108, NOTE(F), MAJ, 'harp', 'music_box', gain=.85); chord_hit(T['usb'], NOTE(F), 1.1); chord_hit(T['frb'], NOTE(F) + 5, 1.1); chord_hit(T['kind'], NOTE(F) + 12, 1.1)
drone(P_(22), T['all'], 29, .4); chords(P_(22), T['all'] - .1, 104, NOTE(D), MIN, 'pizz', 1.1); chord_hit(T['all'], NOTE(D), 1.4); chords(T['all'] + .3, T['h'][3] - .4, 166, NOTE(D), MIN, 'strum', .8); melody(T['all'] + .4, T['h'][3] - .4, 166, NOTE(D), MIN, 'banjo', vel=.55, gain=.4); [chord_hit(x, NOTE(D) + [0, 3, 5, 12][i], 1.4) for i, x in enumerate(T['h'])]
chords(P_(24), T['fall'] - .1, 172, NOTE(D), MIN, 'strum', .8); drone(P_(24), T['fall'], 31, .35); chord_hit(T['fall'], NOTE(D), 1.6); chord_hit(T['fall'] + .3, NOTE(D) - 12, 1.5); scene(T['fall'] + .8, P_(25), 150, NOTE(D), MAJ, 'strum', 'banjo', cg=.7)
# 5: the biggest party ever
scene(P_(25), P_(27), 143, NOTE(A), MAJ, 'bounce', 'banjo', gain=.55, cg=.95); chords(P_(25), P_(27), 143, NOTE(A), MAJ, 'strum', .6); chord_hit(T['party'], NOTE(A), 1.3); chord_hit(T['three'], NOTE(A), 1.0); chord_hit(T['six'], NOTE(A) + 12, 1.6)
scene(P_(27), T['movie'], 104, NOTE(D), MAJ, 'harp', 'music_box', gain=.85); chords(T['movie'], T['news'], 96, NOTE(C), MAJ, 'pizz', 1.0); scene(T['news'], P_(28), 150, NOTE(C), MAJ, 'bounce', 'banjo')
scene(P_(28), P_(29), 126, NOTE(G), MAJ, 'strum', 'music_box', gain=.8, cg=.8); chord_hit(T['mayor'], NOTE(G), 1.3); chord_hit(T['ceo'], NOTE(G) + 5, 1.3)
scene(P_(29), T['end'], 140, NOTE(G), MAJ, 'bounce', 'banjo'); chord_hit(T['see'], NOTE(G), 1.2)
chords(T['end'], DUR, 96, NOTE(G), MAJ, 'box', .9); melody(T['end'], DUR, 96, NOTE(G), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
