# Original score for "Dark Fusion" (season 20): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 132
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

# 0–8.4 title
chords(0.2, 8.4, 126, NOTE(D), MIN, 'pizz', .8); melody(0.4, 8.2, 126, NOTE(D), MIN, 'banjo', vel=.6, gain=.42); chord_hit(3.8, NOTE(D), .8, (0, 7, 12, 15))
# 8.4–40.2 the three mayors, the alarm, everybody comes
chords(8.4, 20.2, 88, NOTE(F), MAJ, 'harp', .75); melody(8.6, 20.0, 88, NOTE(F), MAJ, 'kalimba', vel=.5, gain=.42)
drone(20.4, 28.0, 30, .3); chords(20.4, 24.2, 150, NOTE(E), MIN, 'pizz', .95); [chord_hit(x, NOTE(D) - 12, .9, (0, 7, 12, 15)) for x in (24.4, 25.7)]
chords(28.0, 33.6, 112, NOTE(G), MAJ, 'pizz', .9); chord_hit(31.2, NOTE(G), .9)
chords(33.6, 40.2, 138, NOTE(G), MAJ, 'bounce', .88); melody(33.8, 40.0, 138, NOTE(G), MAJ, 'banjo', vel=.6, gain=.42)
# 40.2–57.6 Snaky vs. two Hulkbusters
chords(40.4, 50.6, 156, NOTE(E), MIN, 'pizz', .95); melody(41.6, 50.4, 156, NOTE(E), MIN, 'banjo', vel=.6, gain=.42)
drone(50.6, 57.6, 29, .32); chords(50.6, 55.8, 104, NOTE(D), MIN, 'pizz', 1.0); chords(50.6, 55.8, 104, NOTE(D), MIN, 'strum', .35); chord_hit(55.9, NOTE(D) - 12, 1.0, (0, 3, 7, 12))
# 57.6–89.6 beams, dark fusion, the crack in the sky
chords(57.8, 67.4, 152, NOTE(G), MIN, 'pizz', .95); chords(58.8, 67.4, 152, NOTE(G), MIN, 'strum', .5)
drone(68.0, 89.6, 28, .34); chords(68.2, 72.4, 116, NOTE(D), MIN, 'harp', .8); chord_hit(72.6, NOTE(D) - 12, 1.0, (0, 3, 6, 12)); chords(73.6, 78.0, 92, NOTE(D), MIN, 'pizz', 1.0)
chords(78.4, 86.4, 120, NOTE(E), MIN, 'harp', .9); chords(86.6, 89.6, 96, NOTE(G), MAJ, 'pizz', .8)
# 89.6–107 the final mayor hammer
chords(89.8, 95.0, 120, NOTE(C), MAJ, 'strum', .75); melody(90.0, 94.8, 120, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42); chord_hit(93.1, NOTE(C), 1.0)
chords(95.0, 99.6, 150, NOTE(D), MAJ, 'pizz', .95); drone(99.6, 104.2, 33, .28); chords(99.8, 101.4, 150, NOTE(E), MAJ, 'strum', .7); [chord_hit(101.55 + i * .68, NOTE(n), .8) for i, n in enumerate((G, A + 12, 11))]
chord_hit(104.3, NOTE(C) - 12, 1.1)
# 107–132 peace
chords(107.2, 112.2, 84, NOTE(F), MAJ, 'harp', .8); melody(107.6, 112.0, 84, NOTE(F), MAJ, 'music_box', vel=.45, gain=.6)
chords(112.2, 116.3, 120, NOTE(G), MAJ, 'bounce', .8); chord_hit(116.4, NOTE(C), .9)
chords(116.6, 125.2, 132, NOTE(C), MAJ, 'bounce', .88); melody(116.6, 125.0, 132, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
melody(125.2, 132, 100, NOTE(C), MAJ, 'music_box', vel=.5, gain=.9); chords(125.2, 132, 100, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
