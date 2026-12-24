# Original score for "The Supreme CDO" (season 25): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 244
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

# title, super speed, the race
scene(0, P_(2), 126, NOTE(D), MAJ, 'bounce', 'banjo'); chord_hit(3.8, NOTE(D), .8)
scene(P_(2), P_(3), 156, NOTE(G), MAJ, 'bounce', 'banjo'); chords(P_(2) + .2, P_(3) - .2, 156, NOTE(G), MAJ, 'strum', .35)
chords(P_(3) + .2, 20.2, 120, NOTE(D), MAJ, 'pizz', 1.1); chord_hit(20.45, NOTE(D), 1.2); chords(20.9, P_(4), 152, NOTE(D), MAJ, 'bounce', .9)
# chilling, then the portal
scene(P_(4), 28.6, 84, NOTE(C), MAJ, 'harp', 'music_box', gain=.75); drone(28.6, P_(5), 33, .4); chord_hit(29.1, NOTE(C) - 12, 1.1, (0, 6, 12)); chords(29.6, P_(5), 132, NOTE(C), MIN, 'pizz', 1.0)
drone(P_(5), 35.5, 36, .4); chord_hit(35.6, NOTE(E) - 12, 1.3, (0, 6, 12)); scene(36.4, P_(6), 128, NOTE(E), MIN, 'pizz', 'kalimba', gain=.45, cg=1.0)
drone(P_(6), P_(7), 30, .4); chords(P_(6) + .2, P_(7) - .2, 120, NOTE(A), MIN, 'pizz', 1.0); chord_hit(43.7, NOTE(A) - 12, 1.1, (0, 6, 12))
scene(P_(7), P_(8), 112, NOTE(A), MIN, 'pizz', 'kalimba', gain=.4, cg=1.0); drone(P_(7), P_(8), 33, .25); chord_hit(48.1, NOTE(A) - 12, 1.0)
# the team, the relay, the reboot
scene(P_(8), P_(9), 138, NOTE(D), MAJ, 'bounce', 'banjo'); chords(P_(8) + .2, P_(9) - .2, 138, NOTE(D), MAJ, 'strum', .5)
scene(P_(9), P_(10), 164, NOTE(E), MIN, 'pizz', 'banjo'); chords(P_(9) + .2, P_(10) - .2, 164, NOTE(E), MIN, 'bounce', .6)
chord_hit(69.55, NOTE(G), 1.1); scene(69.8, 72.4, 144, NOTE(G), MAJ, 'bounce', 'banjo'); chords(72.5, 73.8, 160, NOTE(G), MAJ, 'pizz', 1.0); chord_hit(73.9, NOTE(G), 1.1)
# the CDO and the ranks
scene(P_(11), 78.6, 100, NOTE(A), MIN, 'harp', 'kalimba', gain=.6); chord_hit(78.85, NOTE(C), 1.1); scene(79.1, P_(12), 104, NOTE(C), MAJ, 'harp', 'music_box', gain=.7)
chords(P_(12) + .2, 88.4, 112, NOTE(C), MAJ, 'pizz', .9)
for k, x in enumerate([88.59, 90.0, 90.92, 91.84]): chord_hit(x, NOTE(C) - 5 + [0, 2, 4, 5][k], .8, (0, 7, 12))
chord_hit(93.97, NOTE(C), 1.3); chords(94.3, P_(13), 116, NOTE(C), MAJ, 'strum', .6)
scene(P_(13), P_(14), 120, NOTE(F), MAJ, 'bounce', 'kalimba'); chord_hit(101.3, NOTE(F), .9)
# the four legends
scene(P_(14), 111.4, 148, NOTE(G), MAJ, 'bounce', 'banjo'); chords(P_(14) + .2, 111.4, 148, NOTE(G), MAJ, 'strum', .5); chords(111.5, 113.7, 160, NOTE(G), MAJ, 'pizz', 1.0); chord_hit(113.9, NOTE(G), 1.2); chords(114.2, P_(15), 150, NOTE(G), MAJ, 'strum', .7)
scene(P_(15), 120.1, 140, NOTE(E), MIN, 'pizz', 'banjo'); scene(120.2, 122.9, 160, NOTE(G), MAJ, 'bounce', 'banjo'); chord_hit(123.14, NOTE(G), 1.2)
scene(P_(16), 127.3, 118, NOTE(D), MAJ, 'bounce', 'banjo'); chords(P_(16) + .2, 128.6, 118, NOTE(D), MAJ, 'pizz', .7); drone(127.3, 130.1, 38, .3); chord_hit(130.25, NOTE(D), 1.2); scene(130.6, P_(17), 126, NOTE(D), MAJ, 'strum', 'banjo', cg=.7)
scene(P_(17), 138.2, 122, NOTE(A), MIN, 'bounce', 'kalimba'); chords(138.3, 140.6, 160, NOTE(A), MIN, 'pizz', 1.1); chord_hit(140.8, NOTE(A), 1.3); chords(141.2, P_(18), 138, NOTE(A), MAJ, 'strum', .8)
# Ricky becomes a CDO; the weapon
scene(P_(18), 147.5, 116, NOTE(F), MAJ, 'strum', 'banjo', cg=.6); chord_hit(147.74, NOTE(C), 1.2); chord_hit(148.5, NOTE(F), .9); scene(148.9, P_(19), 112, NOTE(F), MAJ, 'harp', 'music_box', gain=.8)
drone(P_(19), 157.4, 34, .38); chords(P_(19) + .2, 157.2, 138, NOTE(D), MIN, 'pizz', 1.1); chord_hit(157.55, NOTE(D), 1.3); scene(158.2, P_(20), 134, NOTE(D), MAJ, 'bounce', 'banjo')
# the tower, the Hulk, the fusion
scene(P_(20), P_(21), 104, NOTE(G), MAJ, 'harp', 'music_box', gain=.75, cg=.95)
chords(P_(21) + .1, 173.1, 140, NOTE(G), MAJ, 'bounce', .8); chord_hit(173.5, NOTE(E) - 12, 1.3, (0, 6, 12)); drone(173.4, P_(22), 29, .42); chords(174.0, P_(22) - .2, 126, NOTE(E), MIN, 'pizz', 1.0)
scene(P_(22), 181.5, 140, NOTE(E), MIN, 'pizz', 'banjo'); chord_hit(181.65, NOTE(E) - 12, 1.0, (0, 6, 12)); drone(182, P_(23), 28, .45); chord_hit(184.3, NOTE(E) - 12, 1.3, (0, 6, 12)); chords(185.2, P_(23), 126, NOTE(E), MIN, 'pizz', 1.1)
scene(P_(23), 195.5, 150, NOTE(A), MIN, 'pizz', 'banjo'); chords(P_(23) + .2, 195.5, 150, NOTE(A), MIN, 'strum', .35)
# aura, crack, triple hammer
chord_hit(196.05, NOTE(C), 1.2); scene(196.4, P_(24), 126, NOTE(C), MAJ, 'strum', 'banjo', cg=.6); chords(P_(24) + .2, 201.7, 108, NOTE(C), MAJ, 'harp', .9); chord_hit(202.05, NOTE(C), 1.3); chords(202.6, P_(25), 144, NOTE(C), MAJ, 'bounce', .8)
chords(P_(25) + .2, 207.8, 138, NOTE(C), MIN, 'pizz', 1.1); drone(P_(25), 214.1, 36, .35)
for k, x in enumerate([207.97, 209.12, 210.27]): chord_hit(x, NOTE(C) + [0, 3, 7][k], 1.1, (0, 7, 12))
chords(211.5, 214.0, 168, NOTE(C), MIN, 'pizz', 1.2); chord_hit(214.25, NOTE(C), 1.4); chord_hit(216.2, NOTE(C) - 12, 1.3); scene(217.4, P_(27), 138, NOTE(C), MAJ, 'bounce', 'banjo')
# the victory party
scene(P_(27), P_(28), 144, NOTE(F), MAJ, 'bounce', 'banjo'); chords(P_(27) + .2, P_(28) - .2, 144, NOTE(F), MAJ, 'strum', .6)
chord_hit(231.1, NOTE(F), 1.3); scene(231.5, 236.8, 126, NOTE(F), MAJ, 'strum', 'music_box', gain=.8, cg=.7); chord_hit(237.0, NOTE(F), 1.0)
chords(237.4, DUR, 96, NOTE(F), MAJ, 'box', .9); melody(237.4, DUR, 96, NOTE(F), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
