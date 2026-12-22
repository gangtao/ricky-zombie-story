# Original score for "The Mayor's Tournament" (season 14): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 164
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
# 8.4–31 relaxing mayor, the challenge, the boxes
chords(8.4, 19.6, 96, NOTE(F), MAJ, 'harp', .6); melody(9.0, 19.4, 96, NOTE(F), MAJ, 'music_box', vel=.42, gain=.4)
chords(19.6, 31.0, 120, NOTE(G), MAJ, 'bounce', .75); melody(20.0, 30.8, 120, NOTE(G), MAJ, 'kalimba', vel=.5, gain=.4)
# 31–42 Iron Man and Batman, banned
drone(31.0, 38.4, 33, .25); chords(31.0, 38.4, 104, NOTE(D), MIN, 'pizz', .8); chord_hit(38.4, NOTE(C), .9)
chords(38.6, 42.2, 132, NOTE(C), MAJ, 'bounce', .8)
# 42–56.6 the sad Central server joins
chords(42.2, 50.6, 84, NOTE(A), MIN, 'harp', .6); melody(42.6, 50.4, 84, NOTE(A), MIN, 'music_box', vel=.4, gain=.4)
chord_hit(50.6, NOTE(F), .7); chords(50.8, 56.6, 126, NOTE(F), MAJ, 'bounce', .8)
# 56.6–72 match one
chords(56.6, 66.6, 140, NOTE(E), MIN, 'pizz', .85); melody(61.8, 66.4, 140, NOTE(E), MIN, 'banjo', vel=.55, gain=.4)
chord_hit(66.6, NOTE(G), .8); chords(66.8, 72.0, 126, NOTE(G), MAJ, 'bounce', .8)
# 72–95.4 villagers, hackers, the real dragons
chords(72.0, 78.4, 110, NOTE(D), MIN, 'pizz', .75)
drone(78.4, 84.0, 31, .28); chords(78.4, 84.0, 96, NOTE(-1) - 12, MIN, 'pizz', .8); chord_hit(84.0, NOTE(C), .9)
chords(84.2, 90.8, 144, NOTE(A), MIN, 'pizz', .9); melody(86.4, 90.6, 144, NOTE(A), MIN, 'banjo', vel=.6, gain=.42)
chord_hit(90.8, NOTE(C), .8); chords(91.0, 95.4, 126, NOTE(C), MAJ, 'bounce', .8)
# 95.4–106 robots and water
chords(95.4, 101.0, 132, NOTE(E), MIN, 'pizz', .85); chord_hit(101.0, NOTE(F), .7); chords(101.2, 106.0, 120, NOTE(F), MAJ, 'strum', .6)
# 106–121.2 fusion and creation
chords(106.0, 112.6, 120, NOTE(D), MIN, 'pizz', .8); drone(110.0, 115.0, 33, .25)
chord_hit(112.6, NOTE(D) - 12, .8, (0, 7, 12, 15)); chords(112.8, 116.4, 150, NOTE(G), MIN, 'pizz', .9)
chord_hit(116.4, NOTE(G), .8); chords(116.6, 121.2, 126, NOTE(G), MAJ, 'bounce', .8)
# 121.2–134 the big battle
drone(121.2, 131.0, 29, .3); chords(121.2, 126.0, 112, NOTE(D), MIN, 'pizz', .85)
chords(126.0, 131.0, 160, NOTE(E), MIN, 'pizz', .95); melody(126.2, 130.8, 160, NOTE(E), MIN, 'banjo', vel=.65, gain=.42)
# 131.4–139.2 Central wins, three mayors
chord_hit(131.4, NOTE(C), .9); chords(131.6, 139.2, 132, NOTE(C), MAJ, 'bounce', .85); melody(131.8, 139.0, 132, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
# 139.2–158 the Three Mayor Tower, to be continued
chords(139.2, 150.6, 104, NOTE(F), MAJ, 'strum', .6); melody(139.4, 150.4, 104, NOTE(F), MAJ, 'music_box', vel=.5, gain=.45)
drone(150.6, 158.0, 33, .25); chords(150.6, 158.0, 90, NOTE(A), MIN, 'harp', .6); chord_hit(155.4, NOTE(A) - 12, .7, (0, 7, 12, 15))
melody(158.0, 164, 100, NOTE(C), MAJ, 'music_box', vel=.5, gain=1.0); chords(158.0, 164, 100, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
