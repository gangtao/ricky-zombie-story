# Original score for "Doom's Island" (season 29): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 207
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

# 1: the party, the signal, Doom's Island
scene(0, P_(3), 138, NOTE(D), MAJ, 'bounce', 'banjo'); chords(P_(2), P_(3), 138, NOTE(D), MAJ, 'strum', .5); chord_hit(3.8, NOTE(D), .8); chord_hit(T['cake'], NOTE(D), 1.1)
chords(T['signal'] + .3, T['missing'], 100, NOTE(E), MIN, 'pizz', 1.0); chord_hit(T['missing'], NOTE(E), 1.1, (0, 6, 12)); chords(T['missing'] + .5, P_(5), 92, NOTE(E), MIN, 'harp', 1.0); chord_hit(T['moo'] + .1, NOTE(E), 1.0)
drone(P_(5), P_(6), 29, .42); chords(P_(5) + .2, P_(6), 104, NOTE(C), MIN, 'pizz', 1.1); chord_hit(T['evil'], NOTE(C), 1.3, (0, 6, 12))
# 2: three servers, one glass submarine
scene(P_(6), P_(7), 134, NOTE(G), MAJ, 'strum', 'banjo', cg=.7); chord_hit(T['team'], NOTE(G), 1.3); chord_hit(T['work'], NOTE(G) + 2, 1.0); chord_hit(T['cool'], NOTE(G) + 4, 1.0)
scene(P_(7), T['glass'] - .1, 152, NOTE(G), MAJ, 'bounce', 'banjo'); chord_hit(T['glass'], NOTE(G), 1.4)
scene(P_(8), T['alien'] - .1, 96, NOTE(F), MAJ, 'harp', 'music_box', gain=.8); chord_hit(T['alien'], NOTE(F), 1.2, (0, 6, 12)); scene(T['alien'] + .4, P_(10), 156, NOTE(F), MIN, 'bounce', 'banjo')
# 3: the island, the king, the light area
chord_hit(T['land'], NOTE(A), 1.2); chords(P_(10) + .3, T['fin'], 132, NOTE(A), MIN, 'pizz', 1.1); scene(T['fin'], T['king'] - .8, 164, NOTE(A), MIN, 'bounce', 'banjo'); chord_hit(T['king'], NOTE(E) - 12, 1.5, (0, 6, 12)); drone(T['king'] + .2, P_(13), 29, .4)
chords(T['king'] + .6, P_(12), 112, NOTE(E), MIN, 'pizz', 1.1); scene(P_(12), P_(13), 148, NOTE(E), MIN, 'pizz', 'banjo'); [chord_hit(x, NOTE(E) + 3 * i, 1.0) for i, x in enumerate(T['beat'])]
scene(P_(13), P_(14), 108, NOTE(D), MAJ, 'harp', 'music_box', gain=.85); chord_hit(T['help'], NOTE(D), 1.3); scene(P_(14), T['below'], 104, NOTE(D), MIN, 'pizz', 'kalimba', gain=.6); chord_hit(T['below'], NOTE(D), 1.1, (0, 6, 12))
# 4: under the ocean
drone(P_(15), P_(16), 31, .35); chords(P_(15) + .1, P_(16), 100, NOTE(E), MIN, 'pizz', 1.0); chord_hit(T['deadly'], NOTE(E), 1.2, (0, 6, 12)); scene(P_(16), P_(17), 158, NOTE(G), MAJ, 'bounce', 'banjo'); chords(P_(16), P_(17), 158, NOTE(G), MAJ, 'strum', .5)
chords(P_(17), T['froze'] - .1, 120, NOTE(C), MIN, 'pizz', 1.1); chord_hit(T['froze'], NOTE(C) + 12, 1.4); scene(T['froze'] + .5, P_(18), 116, NOTE(C), MAJ, 'harp', 'music_box', gain=.85)
drone(P_(18), T['cage'], 33, .3); chords(P_(18) + .1, T['found'], 104, NOTE(C), MIN, 'pizz', 1.0); chord_hit(T['found'], NOTE(C), 1.4); scene(T['found'] + .4, P_(19), 120, NOTE(C), MAJ, 'harp', 'music_box', gain=.8)
# 5: stronger, stronger, stronger
chords(P_(19), P_(20), 138, NOTE(A), MIN, 'pizz', 1.2); chord_hit(T['strong'], NOTE(A), 1.3, (0, 6, 12)); scene(P_(20), P_(21), 150, NOTE(A), MIN, 'bounce', 'banjo'); chords(P_(21), T['s'][0] - .1, 160, NOTE(A), MIN, 'strum', .8); [chord_hit(x, NOTE(A) + 3 * i, 1.2) for i, x in enumerate(T['s'])]; scene(T['s'][2] + .5, P_(22), 156, NOTE(A), MAJ, 'bounce', 'banjo')
drone(P_(22), T['blast'], 29, .42); chords(P_(22), P_(23), 108, NOTE(D), MIN, 'pizz', 1.1); [chord_hit(x, NOTE(D) + 2 * i, 1.2, (0, 6, 12)) for i, x in enumerate(T['g'])]; scene(P_(23), P_(24), 132, NOTE(D), MIN, 'bounce', 'banjo'); chord_hit(T['king2'], NOTE(D) - 12, 1.4)
chords(P_(24), T['blast'] - .1, 168, NOTE(D), MIN, 'strum', .9); chord_hit(T['blast'], NOTE(D), 1.5); chord_hit(T['blast'] + .3, NOTE(D) - 12, 1.5); scene(T['blast'] + .8, T['hit'] - .3, 172, NOTE(D), MAJ, 'bounce', 'banjo'); chord_hit(T['hit'], NOTE(D), 1.6); scene(T['hit'] + .8, P_(26), 150, NOTE(D), MAJ, 'strum', 'banjo', cg=.7)
chords(P_(26), T['stop'] - .1, 100, NOTE(G), MIN, 'pizz', 1.0); chord_hit(T['stop'], NOTE(G), 1.4); scene(T['dawn'], P_(27), 112, NOTE(G), MAJ, 'harp', 'music_box', gain=.9); chord_hit(T['dawn'], NOTE(G), 1.2)
scene(P_(27), P_(28), 143, NOTE(A), MAJ, 'bounce', 'banjo', gain=.55, cg=.95); chords(P_(27), P_(28), 143, NOTE(A), MAJ, 'strum', .6); chord_hit(T['nobody'], NOTE(A), 1.3); scene(P_(28), T['end'], 140, NOTE(G), MAJ, 'bounce', 'banjo'); chord_hit(T['see'], NOTE(G), 1.2)
chords(T['end'], DUR, 96, NOTE(G), MAJ, 'box', .9); melody(T['end'], DUR, 96, NOTE(G), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
