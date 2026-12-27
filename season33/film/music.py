# Original score for "The Server Smash" (season 33): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 255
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

# 1: the big smash
PEN = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]
scene(0, 8.0, 128, NOTE(G), MAJ, 'strum', 'banjo', cg=.7); chord_hit(3.6, NOTE(G), .8)
scene(8.3, 20.2, 96, NOTE(C), PEN, 'harp', 'kalimba', gain=.85); scene(20.3, 27.4, 132, NOTE(C), MAJ, 'bounce', 'banjo')
drone(27.6, T['armor'], 29, .4); [chord_hit(x, NOTE(D) - 12 + 2 * i, 1.0 + .1 * i, (0, 6)) for i, x in enumerate(T['very'])]; chord_hit(T['armor'], NOTE(D) - 12, 1.7, (0, 6, 12)); chords(T['armor'] + .6, 37, 104, NOTE(D), MIN, 'pizz', 1.2)
drone(37.1, T['boom'], 31, .45); chords(37.3, T['boom'] - .3, 168, NOTE(D), MIN, 'strum', .8); chord_hit(T['boom'], NOTE(D) - 12, 1.9, (0, 6, 12)); drone(T['boom'] + .3, 46.2, 33, .3); chords(T['broke'], T['only'] - .1, 90, NOTE(A), MIN, 'pizz', 1.1)
chords(T['only'], T['work'] - .5, 92, NOTE(A), MIN, 'pizz', 1.0); chord_hit(T['work'], NOTE(C), 1.2); scene(T['work'] + .3, 57.3, 126, NOTE(C), MAJ, 'strum', 'banjo', cg=.7)
# 2: the water islands
scene(57.5, T['water'] - .1, 104, NOTE(F), PEN, 'harp', 'kalimba'); chord_hit(T['water'], NOTE(F), 1.2); scene(T['water'] + .3, T['sp'][0] - .1, 132, NOTE(F), MAJ, 'bounce', 'banjo')
[chord_hit(x, NOTE(F) + [0, 4, 7][i], 1.1) for i, x in enumerate(T['sp'])]; chords(71, T['conn'] - .1, 122, NOTE(F), MAJ, 'pizz', 1.0); chord_hit(T['conn'], NOTE(F) + 12, 1.2); scene(T['ride'], T['met'] - .1, 160, NOTE(F), MAJ, 'strum', 'banjo', cg=.75); scene(T['met'] + .1, 81.7, 138, NOTE(F), MAJ, 'bounce', 'banjo')
scene(81.9, T['scared'] - .1, 116, NOTE(A), PEN, 'pizz', 'kalimba'); chord_hit(T['scared'], NOTE(A), .9, (0, 6)); chords(T['scared'] + .4, 90.5, 88, NOTE(A), MIN, 'pizz', 1.1)
chords(90.7, T['watch'] - .1, 84, NOTE(A), MIN, 'pizz', 1.1); chord_hit(T['watch'], NOTE(A) - 12, 1.4, (0, 6, 12)); drone(T['watch'], 98.8, 33, .4); chords(T['watch'] + .7, 98.7, 80, NOTE(A), MIN, 'pizz', 1.2)
# 3: the heaviest armor
chords(99, T['ten'] - .1, 112, NOTE(D), MIN, 'pizz', 1.1); chord_hit(T['ten'], NOTE(D) - 12, 1.5, (0, 7, 12)); chords(T['ten'] + .6, 104.9, 124, NOTE(D), MAJ, 'pizz', 1.1)
scene(105, T['craft'] - .1, 144, NOTE(G), MAJ, 'bounce', 'banjo'); scene(T['craft'], T['wear'] - .1, 156, NOTE(G), MAJ, 'strum', 'banjo', cg=.75); chord_hit(T['wear'], NOTE(G) - 12, 1.7, (0, 7, 12))
drone(116.8, T['cl'][0], 31, .3); chords(116.8, T['cl'][0] - .1, 100, NOTE(G), MIN, 'pizz', 1.2); [chord_hit(x, NOTE(G) - 12 + [0, 4, 7][i], 1.4, (0, 7)) for i, x in enumerate(T['cl'])]; scene(T['cl'][2] + .5, 125.1, 148, NOTE(G), MAJ, 'strum', 'banjo', cg=.75)
# 4: the mine
chords(125.3, T['trap'] - .1, 86, NOTE(E), MIN, 'pizz', 1.2); drone(125.4, T['trap'], 28, .25); chord_hit(T['trap'], NOTE(E), 1.3, (0, 6)); chords(T['trap'] + .5, 132.3, 118, NOTE(E), MIN, 'pizz', 1.1)
scene(132.4, T['mined'] - .1, 140, NOTE(E), MAJ, 'bounce', 'banjo'); scene(T['mined'], 140.3, 143, NOTE(E), MAJ, 'strum', 'banjo', cg=.7)
chords(140.5, T['lit'] - .1, 120, NOTE(E), MAJ, 'pizz', 1.1); chord_hit(T['lit'], NOTE(E) + 12, 1.4); chord_hit(T['got'], NOTE(E), 1.2); scene(T['got'] + .3, 146.8, 144, NOTE(E), MAJ, 'bounce', 'banjo')
# 5: two big pieces
scene(147, T['nolet'] - .5, 118, NOTE(A), PEN, 'harp', 'kalimba'); drone(T['nolet'] - .4, 154.8, 33, .4); chord_hit(T['nolet'] + 1, NOTE(A) - 12, 1.7, (0, 6, 12)); chords(T['nolet'] + 1.5, 154.8, 96, NOTE(A), MIN, 'pizz', 1.2)
chords(155, T['clue'] - .1, 100, NOTE(A), MIN, 'pizz', 1.1); chord_hit(T['clue'], NOTE(A) + 12, 1.3); scene(T['clue'] + .4, 162.7, 122, NOTE(A), MAJ, 'pizz', 'banjo')
[chord_hit(T[k], NOTE(D) - 12 + n, 1.4, (0, 7)) for k, n in (('f1', 0), ('f2', 5))]; chords(T['f2'] + .6, 168, 132, NOTE(D), MAJ, 'pizz', 1.1)
scene(168.2, T['fuse'] - .8, 150, NOTE(D), MAJ, 'strum', 'banjo', cg=.7); drone(T['fuse'] - .7, T['tb'], 31, .35); chord_hit(T['fuse'], NOTE(D) - 12, 1.7, (0, 7, 12)); chord_hit(T['tm'], NOTE(D) + 2, .8, (0, 6)); [chord_hit(x, NOTE(D) + 1 - i, .7, (0, 6)) for i, x in enumerate(T['no'])]
chord_hit(T['tb'], NOTE(D) - 12, 1.8, (0, 7, 12, 16)); scene(T['tb'] + .5, 178.6, 156, NOTE(D), MAJ, 'strum', 'banjo', cg=.75); drone(178.8, T['join'], 31, .4); chords(178.8, T['join'] - .2, 164, NOTE(D), MIN, 'strum', .75); chord_hit(T['join'], NOTE(D) - 12, 1.9, (0, 7, 12, 16)); scene(T['back'], 186.7, 142, NOTE(D), MAJ, 'strum', 'banjo', cg=.75)
# 6: the biggest party
scene(187, T['party'] - .1, 134, NOTE(C), MAJ, 'bounce', 'banjo'); chord_hit(T['party'], NOTE(C), 1.2); scene(T['party'] + .2, T['gi'][0] - 1.4, 150, NOTE(C), MAJ, 'strum', 'banjo', cg=.75)
drone(T['gi'][0] - 1.3, 202.8, 29, .4); [chord_hit(x, NOTE(D) - 12 + 3 * i, 1.2 + .1 * i, (0, 6)) for i, x in enumerate(T['gi'])]; chord_hit(T['came'], NOTE(D) - 12, 1.8, (0, 6, 12)); chords(T['came'] + .5, 202.8, 148, NOTE(D), MIN, 'strum', .75)
chords(203, T['core'] - .1, 164, NOTE(E), MIN, 'strum', .8); chord_hit(T['core'], NOTE(E), 1.4); scene(T['core'] + .4, 212.6, 162, NOTE(E), MIN, 'strum', 'banjo', cg=.75); [chord_hit(T['used'] + x, NOTE(E) + n, 1.2, (0, 7)) for x, n in ((.95, 0), (2.35, 3), (3.75, 7), (5.3, 12))]
scene(212.8, 220.8, 166, NOTE(G), MIN, 'strum', 'banjo', cg=.75); [chord_hit(T['same'] + x, NOTE(G) + n, 1.2, (0, 7)) for x, n in ((1, 0), (2.6, 5), (4.5, 7))]
chords(220.9, T['helm'] - .1, 170, NOTE(A), MIN, 'strum', .8); chord_hit(T['helm'], NOTE(A), 1.8, (0, 7, 12, 16)); scene(T['helm'] + .5, T['fifty'] - .1, 140, NOTE(A), MAJ, 'bounce', 'banjo'); chords(T['fifty'], 228.7, 112, NOTE(A), MIN, 'pizz', 1.1)
chords(228.8, T['dn'][0] - .1, 172, NOTE(A), MIN, 'strum', .8); [chord_hit(x, NOTE(A) + [7, 3, 0][i], 1.3, (0, 7)) for i, x in enumerate(T['dn'])]; chord_hit(T['twenty'], NOTE(A) - 12, 1.7, (0, 7, 12)); scene(T['twenty'] + .6, 237.1, 128, NOTE(A), MAJ, 'pizz', 'banjo')
chords(237.3, 239.6, 108, NOTE(G), MIN, 'pizz', 1.0); scene(239.8, T['see'] - .1, 146, NOTE(G), MAJ, 'strum', 'banjo', cg=.75); scene(T['see'], T['end'], 138, NOTE(G), MAJ, 'bounce', 'banjo')
chords(T['end'], DUR, 96, NOTE(G), MAJ, 'box', .9); melody(T['end'], DUR, 96, NOTE(G), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
