# Original score for "The Nether Invasion" (season 10): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 137
buf = np.zeros((int(DUR * SR), 2))
NOTE = lambda n: 60 + n
MAJ = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16]
MIN = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15]
TUNE = [(5, .5), (5, .5), (8, 1), (7, .5), (5, .5), (3, 1), (4, .5), (5, .5), (6, 1), (5, .5), (4, .5), (3, 1),
        (2, .5), (3, .5), (4, .5), (5, .5), (6, 1), (7, .5), (8, .5), (8, 2)]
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

# 0–20.4 the crowded town and the big idea
melody(0.2, 8.2, 112, NOTE(C), MAJ, 'music_box', vel=.5, gain=.55); chords(0.2, 8.2, 112, NOTE(C), MAJ, 'box', .7)
chords(8.2, 12.8, 132, NOTE(F), MAJ, 'bounce', .7); melody(8.4, 12.8, 132, NOTE(F), MAJ, 'banjo', vel=.45, gain=.32)
chords(12.8, 20.4, 112, NOTE(G), MAJ, 'strum', .55); melody(13.0, 20.2, 112, NOTE(G), MAJ, 'kalimba', vel=.45, gain=.34); chord_hit(15.6, NOTE(G), .4)
# 20.4–35 the dance, and the ban
chords(20.4, 23.0, 120, NOTE(C), MAJ, 'pizz', .7); chords(23.0, 25.0, 144, NOTE(C), MAJ, 'bounce', .9); melody(23.0, 25.0, 144, NOTE(C), MAJ, 'banjo', vel=.6, gain=.45)
drone(25.0, 30.9, 36, .22); chords(25.0, 30.9, 96, NOTE(A), MIN, 'pizz', .8); chord_hit(30.9, NOTE(A) - 12, .55, (0, 7, 12, 15))
chords(32.0, 35.0, 138, NOTE(C), MAJ, 'bounce', .7)
# 35–67.2 day one: picking a target
chords(35.0, 44.4, 108, NOTE(D), MAJ, 'strum', .5); melody(35.2, 44.2, 108, NOTE(D), MAJ, 'kalimba', vel=.4, gain=.3)
chord_hit(44.4, NOTE(D) - 12, .45, (0, 7, 12, 15)); chords(44.8, 53.6, 104, NOTE(G), MAJ, 'pizz', .7)
chord_hit(53.6, NOTE(E) - 12, .4, (0, 7, 12, 15)); chords(54.0, 59.2, 126, NOTE(A), MIN, 'pizz', .8); drone(54.0, 59.2, 33, .18)
chord_hit(59.2, NOTE(C), .65); chords(59.4, 67.2, 138, NOTE(C), MAJ, 'bounce', .85); melody(59.6, 67.0, 138, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
# 67.2–89.8 day two in the Nether
drone(67.2, 75.6, 33, .25); chords(67.2, 75.6, 112, NOTE(A), MIN, 'harp', .7); chord_hit(71.0, NOTE(A) - 12, .4, (0, 7, 12, 15))
chords(75.6, 79.2, 150, NOTE(E), MIN, 'pizz', .85); drone(75.6, 79.2, 41, .22)
chords(79.2, 89.8, 124, NOTE(D), MAJ, 'bounce', .75); melody(79.4, 89.6, 124, NOTE(D), MAJ, 'banjo', vel=.5, gain=.36)
# 89.8–98.4 the fireball launcher
chords(89.8, 94.2, 120, NOTE(G), MAJ, 'strum', .6); chord_hit(93.4, NOTE(G), .5)
drone(94.2, 96.8, 36, .25); chords(94.2, 96.8, 160, NOTE(E), MIN, 'pizz', .85); chord_hit(96.8, NOTE(E) - 12, .5, (0, 7, 12, 15)); chord_hit(97.6, NOTE(C), .7)
# 98.4–116.8 the invasion
chords(98.4, 109.4, 144, NOTE(C), MAJ, 'bounce', .85); melody(98.6, 109.2, 144, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42); chord_hit(108.6, NOTE(C), .55)
drone(109.4, 114.6, 33, .24); chords(109.4, 114.6, 132, NOTE(E), MIN, 'pizz', .85); chord_hit(114.6, NOTE(G), .65)
chords(115.0, 116.8, 144, NOTE(G), MAJ, 'bounce', .8)
# 116.8–124.6 Goku arrives
chords(116.8, 118.8, 90, NOTE(D), MAJ, 'harp', .8); drone(116.8, 118.8, 36, .2); chord_hit(118.8, NOTE(D), .7)
chords(119.2, 124.6, 132, NOTE(D), MAJ, 'strum', .65); melody(121.0, 124.4, 132, NOTE(D), MAJ, 'kalimba', vel=.55, gain=.42)
# 124.6–137 the gate opens: to be continued
drone(124.6, 131.0, 33, .26); chords(124.6, 131.0, 70, NOTE(A), MIN, 'harp', .75); chord_hit(128.4, NOTE(A) - 12, .55, (0, 7, 12, 15))
melody(131.0, 137, 100, NOTE(C), MAJ, 'music_box', vel=.5, gain=1.0); chords(131.0, 137, 100, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
