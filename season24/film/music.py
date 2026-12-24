# Original score for "The King Phantom" (season 24): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 206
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

# title, exploring, the machine
scene(0, 8.0, 126, NOTE(D), MAJ, 'bounce', 'banjo'); chord_hit(3.8, NOTE(D), .8)
scene(8.0, 11.1, 116, NOTE(G), MAJ, 'bounce', 'kalimba'); scene(11.1, P_(3), 100, NOTE(G), MAJ, 'harp', 'music_box', gain=.7)
chords(P_(3) + .2, 19.7, 120, NOTE(D), MIN, 'pizz', 1.0); drone(P_(3), 20, 38, .2); chord_hit(19.75, NOTE(D), 1.0)
# the void
scene(20.7, P_(5), 138, NOTE(E), MIN, 'pizz', 'kalimba', gain=.45, cg=1.0); drone(20.6, P_(5), 41, .16); scene(P_(5), 35.1, 144, NOTE(E), MIN, 'bounce', 'banjo'); drone(35.1, 37.9, 33, .35); chord_hit(37.95, NOTE(C), 1.1); scene(38.1, P_(6), 138, NOTE(C), MAJ, 'bounce', 'banjo')
# the King Phantom
drone(P_(6), P_(7), 36, .28); chords(P_(6) + .2, 44.4, 92, NOTE(A), MIN, 'harp', .9); chord_hit(44.7, NOTE(A) - 12, 1.1, (0, 6, 12)); chords(45.2, P_(7), 120, NOTE(A), MIN, 'pizz', 1.0)
scene(P_(7), P_(8), 146, NOTE(D), MIN, 'bounce', 'banjo'); scene(P_(8), 59.5, 150, NOTE(A), MIN, 'pizz', 'banjo'); chords(P_(8) + .2, 59.5, 150, NOTE(A), MIN, 'strum', .35); chords(59.7, P_(9), 84, NOTE(A), MIN, 'pizz', .8)
drone(P_(9), P_(10), 30, .4); chord_hit(65.55, NOTE(D) - 12, 1.1, (0, 6, 12)); chords(P_(9) + .3, P_(10) - .2, 110, NOTE(D), MIN, 'pizz', 1.0); scene(P_(10), P_(11), 156, NOTE(D), MIN, 'pizz', 'kalimba', gain=.4, cg=1.0); drone(P_(10), P_(11), 34, .3)
chord_hit(74.0, NOTE(G), 1.1); scene(74.2, P_(12), 142, NOTE(G), MAJ, 'strum', 'banjo', cg=.7); chords(74.2, P_(12), 142, NOTE(G), MAJ, 'bounce', .6); scene(P_(12), P_(13), 126, NOTE(C), MAJ, 'bounce', 'banjo')
# the statue
chords(P_(13) + .2, 90.1, 104, NOTE(C), MAJ, 'harp', 1.0); chord_hit(90.2, NOTE(C), 1.2); chord_hit(90.9, NOTE(F), .9); scene(91.4, P_(14), 116, NOTE(C), MAJ, 'strum', 'banjo', cg=.65)
# the fusion battle
drone(P_(14), P_(15), 29, .42); chords(P_(14) + .2, 99.5, 126, NOTE(E), MIN, 'pizz', 1.0); chord_hit(99.7, NOTE(E) - 12, 1.2, (0, 6, 12)); chords(101.0, P_(15), 126, NOTE(E), MIN, 'pizz', 1.1)
scene(P_(15), P_(16), 140, NOTE(E), MIN, 'pizz', 'banjo'); chords(P_(15) + .2, P_(16) - .2, 140, NOTE(E), MIN, 'strum', .35); scene(P_(16), P_(17), 146, NOTE(A), MIN, 'pizz', 'kalimba', cg=1.0); chords(P_(16) + .2, P_(17) - .2, 146, NOTE(A), MIN, 'bounce', .45); scene(P_(17), P_(18), 150, NOTE(D), MIN, 'bounce', 'banjo')
chord_hit(125.5, NOTE(C), 1.1); scene(P_(18) + .1, 130.2, 132, NOTE(C), MAJ, 'strum', 'banjo', cg=.7); scene(130.3, P_(19), 132, NOTE(F), MAJ, 'bounce', 'banjo'); chords(P_(19) + .2, 138.6, 140, NOTE(G), MAJ, 'pizz', 1.1); chord_hit(139.1, NOTE(G), 1.2)
for k, x in enumerate([144.08, 144.87, 145.66, 146.16, 146.66, 147.73, 148.52]): chord_hit(x, NOTE(C) - 5 + [0, 2, 4, 5, 7, 9, 12][k], .7, (0, 7, 12))
chords(P_(20) + .2, P_(21) - .2, 128, NOTE(C), MAJ, 'pizz', .9); drone(P_(21), 156, 36, .4); chords(P_(21) + .1, 152.6, 150, NOTE(C), MIN, 'pizz', 1.1); chords(152.8, 155.8, 160, NOTE(C), MAJ, 'strum', .8); chord_hit(155.95, NOTE(C), 1.3); scene(156.9, P_(23), 136, NOTE(C), MAJ, 'bounce', 'banjo')
# the enormous party
scene(P_(23), P_(24), 144, NOTE(F), MAJ, 'bounce', 'banjo'); chords(P_(23) + .2, P_(24) - .2, 144, NOTE(F), MAJ, 'strum', .5); chords(P_(24) + .2, 168.8, 150, NOTE(F), MAJ, 'pizz', 1.0); chord_hit(169.0, NOTE(F), 1.2); scene(169.4, P_(25), 144, NOTE(F), MAJ, 'bounce', 'banjo')
scene(P_(25), P_(26), 108, NOTE(C), MAJ, 'box', 'music_box', gain=.85, cg=1.0); chords(P_(25) + .2, P_(26) - .2, 108, NOTE(C), MAJ, 'pizz', .5)
chords(P_(26) + .2, 187, 96, NOTE(G), MAJ, 'pizz', .6); chord_hit(187.1, NOTE(G), .9); chords(187.6, 190, 138, NOTE(G), MAJ, 'bounce', .8)
# sleep
scene(190.8, DUR - 5.6, 72, NOTE(D), MAJ, 'harp', 'music_box', vel=.45, gain=.8); chords(DUR - 5.4, DUR, 80, NOTE(D), MAJ, 'box', .9); melody(DUR - 5.4, DUR, 80, NOTE(D), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
