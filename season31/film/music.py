# Original score for "Ricky vs. Dad, and Iron Man's Lab" (season 31): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 245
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

# 1: Dad joins the server
PEN = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]
scene(0, T['join'] - .1, 124, NOTE(G), MAJ, 'strum', 'banjo', cg=.7); chord_hit(3.8, NOTE(G), .8); chord_hit(T['join'] + .55, NOTE(C), 1.4); scene(T['join'] + .9, P_(3), 118, NOTE(C), MAJ, 'bounce', 'banjo'); [chord_hit(T[k], NOTE(C) + n, 1.0) for k, n in (('cool', 0), ('good', 5), ('mayor', 7))]
scene(P_(3), P_(4), 112, NOTE(A), MIN, 'pizz', 'banjo'); chord_hit(T['chall'], NOTE(A), 1.2); chords(P_(4), P_(5), 152, NOTE(A), MIN, 'strum', .8); [chord_hit(x, NOTE(A) + 3 * i, 1.0) for i, x in enumerate(T['vs'])]; chord_hit(T['tech'], NOTE(A) + 12, 1.1)
# 2: the homing beam
scene(P_(5), T['fire'] - .1, 150, NOTE(D), MAJ, 'bounce', 'banjo'); chord_hit(T['fire'], NOTE(D), 1.3); chords(T['fire'] + .2, T['block'] - .1, 160, NOTE(D), MIN, 'pizz', 1.1); chord_hit(T['block'], NOTE(D) + 12, 1.4); scene(T['block'] + .4, P_(7), 138, NOTE(D), MAJ, 'bounce', 'banjo')
chord_hit(T['wait'], NOTE(D), .9, (0, 6)); chords(T['homing'], T['hit'] - .1, 168, NOTE(E), MIN, 'pizz', 1.2); chord_hit(T['hit'], NOTE(E), 1.5, (0, 6, 12)); scene(T['armor'], T['shot'] - .1, 120, NOTE(E), MIN, 'pizz', 'banjo'); [chord_hit(x, NOTE(E) + 3 * i, 1.0) for i, x in enumerate(T['bars'])]; scene(T['shot'] + 1, P_(9), 150, NOTE(E), MIN, 'bounce', 'banjo')
scene(P_(9), T['back'], 100, NOTE(F), MAJ, 'harp', 'music_box', gain=.85); scene(T['back'], T['now'], 132, NOTE(F), MIN, 'pizz', 'kalimba', gain=.7); chord_hit(T['now'], NOTE(F) + 12, 1.2); scene(T['now'] + .2, P_(10), 146, NOTE(F), MAJ, 'strum', 'banjo', cg=.7)
scene(P_(10), T['banhit'] - .2, 116, NOTE(C), MIN, 'pizz', 'banjo'); chord_hit(T['banhit'], NOTE(C), 1.3, (0, 6)); scene(T['mayor2'], P_(11), 126, NOTE(C), MAJ, 'bounce', 'banjo')
# 3: the portal
chords(P_(11), T['clash'], 150, NOTE(D), MIN, 'pizz', 1.2); chords(T['clash'], T['boom'] - .1, 176, NOTE(D), MIN, 'strum', .8); chord_hit(T['boom'], NOTE(D) - 12, 1.6, (0, 6, 12)); drone(T['boom'], T['open'], 31, .4); chord_hit(T['open'], NOTE(E), 1.4, (0, 6, 12))
drone(T['open'], T['tun'], 29, .36); chords(T['open'] + .3, P_(13), 144, NOTE(E), MIN, 'pizz', 1.1); scene(P_(13), P_(14), 138, NOTE(E), MIN, 'bounce', 'banjo'); chord_hit(T['heavy'], NOTE(E), 1.1)
for i, k in ((14, 'ev'), (15, 've')):
    chords(P_(i), T[k][0] - .2, 120, NOTE(E), MIN, 'pizz', 1.0); [chord_hit(x, NOTE(E) - 12 - j, 1.3, (0, 7, 12)) for j, x in enumerate(T[k])]; chords(T[k][4] + .5, P_(i + 1), 88, NOTE(E) - 5, MIN, 'pizz', 1.3)
chords(P_(16), T['tun'], 168, NOTE(E), MIN, 'strum', .8); chords(T['tun'], T['lab'], 180, NOTE(A), PEN, 'harp', 1.0); melody(T['tun'], T['lab'], 180, NOTE(A), PEN, 'kalimba', vel=.6, gain=.8)
# 4: Iron Man's lab
chord_hit(T['lab'] + .5, NOTE(C) - 12, 1.4, (0, 7, 12, 15)); scene(T['lab'] + .9, P_(18), 96, NOTE(C), MIN, 'pizz', 'kalimba', gain=.65); drone(T['tubes'], T['ltech'], 33, .25); chords(P_(18), T['av'] - .1, 88, NOTE(C), MIN, 'pizz', 1.0); chord_hit(T['av'], NOTE(C), 1.4); chord_hit(T['dc'], NOTE(C) + 5, 1.4); scene(T['av'] + .3, P_(19), 126, NOTE(C), MIN, 'bounce', 'banjo')
chords(P_(19), T['ban2'], 150, NOTE(D), MIN, 'pizz', 1.1); chord_hit(T['ban2'] + .1, NOTE(D), 1.2, (0, 6)); chords(T['nouse2'], T['fuse'], 104, NOTE(D), MIN, 'pizz', 1.0); drone(T['fuse'], P_(20), 29, .4); chords(T['fuse'], T['gi'][0] - .1, 170, NOTE(D), MIN, 'strum', .7); [chord_hit(x, NOTE(D) + 3 * i, 1.2) for i, x in enumerate(T['gi'])]; chord_hit(T['big'], NOTE(D) - 12, 1.6, (0, 6, 12)); chords(T['big'] + .6, P_(20), 100, NOTE(D), MIN, 'pizz', 1.2)
chords(P_(20), P_(21), 156, NOTE(E), MIN, 'pizz', 1.1); [chord_hit(x, NOTE(E) + 12, .9, (0, 1)) for x in T['at']]; scene(P_(21), P_(22), 152, NOTE(E), MIN, 'bounce', 'banjo'); chord_hit(T['stuck'] + .4, NOTE(E) + 3, 1.2)
scene(P_(22), T['labhit'] - .2, 126, NOTE(A), MIN, 'strum', 'banjo', cg=.7); chord_hit(T['labhit'], NOTE(A), 1.6); scene(T['labhit'] + .6, P_(23), 148, NOTE(A), MAJ, 'bounce', 'banjo')
# 5: brighter than the sun
chords(P_(23), P_(24), 164, NOTE(D), MIN, 'strum', .8); drone(P_(23), P_(24), 31, .3); [chord_hit(x, NOTE(D) + 3 * i, 1.0) for i, x in enumerate(T['fb'])]; chords(P_(24), T['explode'] - .1, 172, NOTE(E), MIN, 'strum', .85); melody(P_(24) + .2, T['explode'] - .1, 172, NOTE(E), MIN, 'banjo', vel=.55, gain=.4); chord_hit(T['explode'], NOTE(E) - 12, 1.6, (0, 7, 12, 16)); chords(T['sun'], P_(25), 84, NOTE(E), MAJ, 'harp', 1.1)
chords(P_(25), T['steve'], 120, NOTE(G), MIN, 'pizz', 1.0); scene(T['steve'], T['corehit'] - .1, 154, NOTE(G), MIN, 'bounce', 'banjo'); chord_hit(T['corehit'], NOTE(G), 1.5); scene(T['corehit'] + .5, P_(26), 146, NOTE(G), MAJ, 'bounce', 'banjo'); scene(P_(26), T['turnR'], 150, NOTE(G), MIN, 'pizz', 'banjo'); chord_hit(T['dblast'], NOTE(G), 1.2); scene(T['turnR'], T['melt'], 120, NOTE(G), MAJ, 'strum', 'banjo', cg=.7); chord_hit(T['ray'], NOTE(G), 1.2); chords(T['melt'], P_(27), 160, NOTE(G), MIN, 'pizz', 1.2)
chords(P_(27), T['last'], 172, NOTE(A), MIN, 'strum', .8); melody(P_(27) + .2, T['last'], 172, NOTE(A), MIN, 'banjo', vel=.55, gain=.4); [chord_hit(x, NOTE(A) + [0, 3, 5, 7, 8, 12][i], 1.3) for i, x in enumerate(T['wp'])]; chords(T['last'], T['fall'] - .1, 180, NOTE(A), MIN, 'strum', .8); drone(T['last'] - .5, T['fall'], 31, .35); chord_hit(T['fall'], NOTE(A), 1.6); chord_hit(T['fall'] + .3, NOTE(A) - 12, 1.5); scene(T['fall'] + .8, P_(29), 150, NOTE(A), MAJ, 'strum', 'banjo', cg=.7)
scene(P_(29), T['own'], 130, NOTE(D), MAJ, 'bounce', 'banjo'); chord_hit(T['claim'], NOTE(D), 1.3); scene(T['own'], P_(30), 108, NOTE(D), MAJ, 'harp', 'music_box', gain=.85); chords(P_(30), T['home'], 140, NOTE(D), PEN, 'harp', 1.0); chord_hit(T['home'], NOTE(G), 1.3); scene(T['home'] + .2, T['end'], 134, NOTE(G), MAJ, 'strum', 'banjo', cg=.7)
chords(T['end'], DUR, 96, NOTE(G), MAJ, 'box', .9); melody(T['end'], DUR, 96, NOTE(G), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
