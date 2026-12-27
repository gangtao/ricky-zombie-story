# Original score for "The Time Machine" (season 34): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 290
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

# 1: everyone is here
PEN = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]
scene(0, 8.0, 118, NOTE(C), MAJ, 'strum', 'banjo', cg=.7); scene(8.2, P_(3) - .1, 130, NOTE(C), MAJ, 'bounce', 'banjo'); chords(P_(3), 23.7, 138, NOTE(C), MAJ, 'pizz', 1.1)
chords(23.9, 26.2, 92, NOTE(F), MAJ, 'pizz', 1.0); chord_hit(26.9, NOTE(F), 1.2); scene(27.3, 29.9, 126, NOTE(F), MAJ, 'bounce', 'banjo')
scene(30.1, 37.8, 104, NOTE(F), PEN, 'harp', 'kalimba'); chords(38, 46.8, 120, NOTE(F), MAJ, 'pizz', 1.1); drone(46.9, 50, 29, .35); [chord_hit(47.7 + i * .7, NOTE(D) + 2 * i, 1.1, (0, 7)) for i in range(3)]
# 2: the bed base
scene(50.2, 52.9, 150, NOTE(D), PEN, 'harp', 'kalimba', cg=1); scene(53, 59.8, 132, NOTE(D), MIN, 'bounce', 'banjo'); chord_hit(60, NOTE(D) - 12, 1.4, (0, 6, 12)); chords(60.6, 63.2, 96, NOTE(D), MIN, 'pizz', 1.2); scene(63.3, 69, 128, NOTE(D), MAJ, 'bounce', 'banjo')
drone(69.2, 77, 28, .3); chords(69.3, 77, 88, NOTE(E), MIN, 'pizz', 1.2); chord_hit(77.1, NOTE(E) - 12, 1.5, (0, 6, 12)); chords(77.7, 82.2, 108, NOTE(E), MIN, 'pizz', 1.1)
# 3: clay and sand
scene(82.4, 92.9, 110, NOTE(A), PEN, 'harp', 'kalimba'); chords(93, 100, 158, NOTE(A), MIN, 'strum', .75); scene(100.2, 102.2, 136, NOTE(A), MAJ, 'bounce', 'banjo'); chord_hit(102.4, NOTE(A) - 12, 1.4, (0, 6, 12)); chords(103, 108.3, 90, NOTE(A), MIN, 'pizz', 1.1)
drone(108.4, T['touch'], 33, .35); chords(108.5, T['touch'] - .2, 76, NOTE(A), MIN, 'pizz', 1.1); scene(114.5, 118.5, 124, NOTE(A), MAJ, 'pizz', 'banjo')
# 4: the gaming party
scene(118.7, 126.6, 146, NOTE(G), MAJ, 'bounce', 'banjo'); chords(126.8, 129, 128, NOTE(G), MAJ, 'pizz', 1.1); drone(129.1, 137.4, 31, .35); chords(129.2, 137.4, 84, NOTE(G), MIN, 'pizz', 1.2)
scene(137.7, 141.8, 120, NOTE(G), PEN, 'harp', 'kalimba'); chord_hit(142, NOTE(G) - 12, 1.5, (0, 7, 12)); scene(142.4, 148.5, 140, NOTE(G), MAJ, 'bounce', 'banjo'); chord_hit(148.6, NOTE(G) - 12, 1.6, (0, 7, 12, 16)); chords(149.2, 153.4, 116, NOTE(G), MAJ, 'pizz', 1.1)
# 5: the old mayor
scene(153.6, 161.7, 112, NOTE(F), MAJ, 'pizz', 'banjo'); chords(161.8, 164.7, 96, NOTE(F), MIN, 'pizz', 1.1); chord_hit(164.9, NOTE(F), 1.4, (0, 7, 12, 16)); scene(165.4, 174.8, 134, NOTE(F), MAJ, 'bounce', 'banjo')
# 6: the server smash, frozen
scene(175, 176.5, 150, NOTE(E), PEN, 'harp', 'kalimba'); chords(176.7, 181.5, 166, NOTE(E), MIN, 'strum', .8); chord_hit(181.7, NOTE(E) + 12, 1.4); chords(182.3, 193.2, 72, NOTE(E), MIN, 'box', 1.0); drone(182, 193.2, 41, .16)
chord_hit(193.4, NOTE(C), 1.4, (0, 7, 12, 16)); scene(193.8, 202.2, 144, NOTE(C), MAJ, 'strum', 'banjo', cg=.7)
# 7: the main character
chords(202.4, 208, 84, NOTE(C), MAJ, 'box', 1.0); melody(204.2, 208, 84, NOTE(C), MAJ, 'music_box', vel=.45, gain=.7); chord_hit(208.2, NOTE(D) - 12, 1.8, (0, 6, 12)); drone(208.3, 219.7, 29, .35); chords(208.8, 219.7, 100, NOTE(D), MIN, 'pizz', 1.2)
chord_hit(T['iron'] if 'iron' in T and not isinstance(T['iron'], list) else 220.1, NOTE(D) - 12, 1.8, (0, 6, 12)); chords(220.6, 223.7, 164, NOTE(D), MIN, 'strum', .75); scene(223.9, 236.2, 166, NOTE(D), MIN, 'strum', 'banjo', cg=.75); scene(236.4, 244.7, 162, NOTE(G), MIN, 'strum', 'banjo', cg=.75)
scene(244.9, 254.6, 118, NOTE(A), MAJ, 'bounce', 'banjo'); drone(254.8, 260.6, 33, .3); chords(254.8, 257.9, 92, NOTE(A), MAJ, 'harp', 1.2); chords(258, T['swing'] - .1, 172, NOTE(A), MIN, 'strum', .8); chord_hit(T['swing'], NOTE(A) - 12, 1.9, (0, 7, 12, 16))
scene(262.4, 270.6, 146, NOTE(G), MAJ, 'strum', 'banjo', cg=.75); chords(270.8, T['end'], 88, NOTE(G), MAJ, 'box', 1.0); melody(271, T['end'], 88, NOTE(G), MAJ, 'music_box', vel=.45, gain=.75)
chords(T['end'], DUR, 96, NOTE(G), MAJ, 'box', .9); melody(T['end'], DUR, 96, NOTE(G), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
