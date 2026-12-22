# Original score for "The Mayor's Tournament" (season 14): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 158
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

# 0–30 title, the mayor, the boxes
chords(0.2, 8.4, 120, NOTE(C), MAJ, 'bounce', .75); melody(0.4, 8.4, 120, NOTE(C), MAJ, 'banjo', vel=.55, gain=.4)
chords(8.4, 12.6, 96, NOTE(F), MAJ, 'harp', .6); chord_hit(12.6, NOTE(F), .7)
chords(12.8, 23.0, 112, NOTE(F), MAJ, 'strum', .55); melody(13.0, 22.8, 112, NOTE(F), MAJ, 'music_box', vel=.45, gain=.4)
drone(23.0, 29.6, 36, .2); chords(23.0, 29.6, 100, NOTE(A), MIN, 'pizz', .7); chord_hit(24.6, NOTE(A) - 12, .6, (0, 7, 12, 15))
# 29.6–41.6 the Ricky server
chord_hit(30.4, NOTE(G), .8); chords(30.6, 41.6, 132, NOTE(G), MAJ, 'bounce', .85); melody(30.8, 41.4, 132, NOTE(G), MAJ, 'kalimba', vel=.5, gain=.42)
# 41.6–64 match one
drone(41.6, 52.6, 33, .22); chords(41.6, 52.6, 104, NOTE(D), MIN, 'pizz', .8)
chords(52.6, 59.2, 150, NOTE(A), MIN, 'pizz', .9); melody(52.8, 59.2, 150, NOTE(A), MIN, 'banjo', vel=.6, gain=.42)
chord_hit(59.6, NOTE(C), .8); chords(59.8, 64.0, 126, NOTE(C), MAJ, 'bounce', .8)
# 64–100.8 the other round one matches
chords(64.0, 77.2, 140, NOTE(E), MIN, 'pizz', .85); melody(68.8, 76.6, 140, NOTE(E), MIN, 'banjo', vel=.55, gain=.38)
drone(77.2, 88.8, 31, .25); chords(77.2, 88.8, 120, NOTE(D), MIN, 'pizz', .85); chord_hit(85.0, NOTE(D) - 12, .7, (0, 7, 12, 15))
chords(88.8, 100.8, 132, NOTE(F), MAJ, 'bounce', .8); melody(93.0, 100.4, 132, NOTE(F), MAJ, 'kalimba', vel=.5, gain=.4)
# 100.8–121 the next round
chords(100.8, 112.4, 150, NOTE(A), MIN, 'pizz', .9); melody(105.4, 112.2, 150, NOTE(A), MIN, 'banjo', vel=.6, gain=.42)
chord_hit(112.6, NOTE(G), .8); chords(112.8, 121.0, 132, NOTE(G), MAJ, 'bounce', .8)
# 121–137.4 the final
drone(121.0, 131.4, 29, .3); chords(121.0, 131.4, 112, NOTE(D), MIN, 'pizz', .9); chord_hit(129.3, NOTE(D) - 12, .8, (0, 7, 12, 15))
chords(131.4, 136.8, 160, NOTE(E), MIN, 'pizz', .95); melody(131.6, 136.6, 160, NOTE(E), MIN, 'banjo', vel=.65, gain=.42)
# 137.4–158 the winner, the new mayor
chord_hit(137.4, NOTE(C), .9); chords(137.6, 143.2, 132, NOTE(C), MAJ, 'bounce', .85); melody(137.8, 143.0, 132, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
chords(143.2, 150.4, 112, NOTE(F), MAJ, 'strum', .6); melody(143.4, 150.2, 112, NOTE(F), MAJ, 'music_box', vel=.5, gain=.45); chord_hit(143.6, NOTE(F), .7)
melody(150.6, 158, 100, NOTE(C), MAJ, 'music_box', vel=.5, gain=1.0); chords(150.6, 158, 100, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
