# Original score for "The Mayor's Tournament" (season 14): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 114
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
chords(0.2, 8.4, 120, NOTE(C), MAJ, 'bounce', .75); melody(0.4, 8.4, 120, NOTE(C), MAJ, 'banjo', vel=.55, gain=.4)
# 8.4–15.4 mayor power, bedtime
chords(8.4, 15.4, 92, NOTE(F), MAJ, 'harp', .6); melody(10.0, 15.2, 92, NOTE(F), MAJ, 'music_box', vel=.4, gain=.4)
# 15.4–34.4 the kidnap and the cages
drone(15.4, 25.6, 33, .25); chords(15.4, 25.6, 100, NOTE(A), MIN, 'pizz', .75); chord_hit(17.0, NOTE(A) - 12, .7, (0, 7, 12, 15))
chords(25.6, 34.4, 96, NOTE(D), MIN, 'pizz', .7); chord_hit(29.6, NOTE(D) - 12, .7, (0, 7, 12, 15))
# 34.4–57 through the walls, free everyone
chord_hit(36.4, NOTE(G), .7); chords(36.6, 47.0, 120, NOTE(G), MAJ, 'pizz', .75); melody(37.0, 46.8, 120, NOTE(G), MAJ, 'kalimba', vel=.5, gain=.4)
chord_hit(47.0, NOTE(C), .8); chords(47.2, 57.0, 132, NOTE(C), MAJ, 'bounce', .8); melody(47.4, 56.8, 132, NOTE(C), MAJ, 'banjo', vel=.55, gain=.4)
# 57–84.8 caught, hammer, robots, multi-ray
chords(57.0, 60.6, 110, NOTE(E), MIN, 'pizz', .6)
drone(60.8, 66.0, 31, .28); chords(61.2, 66.0, 100, NOTE(E), MIN, 'pizz', .8); chord_hit(62.6, NOTE(E) - 12, .8, (0, 7, 12, 15))
chords(66.0, 71.4, 140, NOTE(A), MIN, 'pizz', .85); melody(66.2, 71.2, 140, NOTE(A), MIN, 'banjo', vel=.6, gain=.42)
drone(71.4, 78.2, 29, .3); chords(71.4, 78.2, 150, NOTE(D), MIN, 'pizz', .9); melody(74.8, 78.0, 150, NOTE(D), MIN, 'banjo', vel=.6, gain=.4)
chord_hit(79.3, NOTE(F), .9); chords(79.4, 84.8, 132, NOTE(F), MAJ, 'bounce', .85); melody(82.8, 84.6, 132, NOTE(F), MAJ, 'banjo', vel=.6, gain=.42)
# 84.8–101 home
chords(84.8, 101.0, 108, NOTE(C), MAJ, 'strum', .6); melody(85.0, 100.8, 108, NOTE(C), MAJ, 'kalimba', vel=.45, gain=.4)
# 101–107.4 villains waiting
drone(101.0, 107.4, 33, .28); chords(101.0, 107.4, 90, NOTE(A), MIN, 'pizz', .7); chord_hit(105.0, NOTE(A) - 12, .7, (0, 7, 12, 15))
# 107.4–114 end card
melody(107.6, 114, 100, NOTE(C), MAJ, 'music_box', vel=.5, gain=1.0); chords(107.6, 114, 100, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
