# Original score for "The Portal Adventure" (season 12): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 136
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

# 0–18.6 home, and the big idea
melody(0.2, 8.2, 112, NOTE(C), MAJ, 'music_box', vel=.5, gain=.55); chords(0.2, 8.2, 112, NOTE(C), MAJ, 'box', .7)
chords(8.2, 12.6, 116, NOTE(F), MAJ, 'strum', .5); chord_hit(12.6, NOTE(C), .5)
chords(12.8, 18.6, 126, NOTE(C), MAJ, 'bounce', .7); melody(13.0, 18.4, 126, NOTE(C), MAJ, 'kalimba', vel=.5, gain=.38)
# 18.6–33.8 gearing up, the portal, the countdown
chords(18.6, 27.4, 132, NOTE(G), MAJ, 'bounce', .75); melody(18.8, 27.2, 132, NOTE(G), MAJ, 'banjo', vel=.5, gain=.38)
drone(27.4, 31.4, 36, .2); chords(27.4, 31.4, 100, NOTE(A), MIN, 'harp', .7); chord_hit(30.2, NOTE(A) - 12, .5, (0, 7, 12, 15))
chords(31.4, 33.1, 150, NOTE(E), MIN, 'pizz', .8); chord_hit(33.1, NOTE(C), .8)
# 33.8–46.8 the tunnel, a new world
chords(33.8, 39.6, 160, NOTE(E), MIN, 'harp', .8); drone(33.8, 39.6, 41, .2)
chord_hit(39.8, NOTE(D), .6); chords(40.4, 46.8, 120, NOTE(D), MAJ, 'strum', .6); melody(41.0, 46.6, 120, NOTE(D), MAJ, 'music_box', vel=.5, gain=.5)
# 46.8–69 the guards, and the list of games
drone(46.8, 52.8, 33, .24); chords(46.8, 52.8, 112, NOTE(A), MIN, 'pizz', .85)
chords(52.8, 61.6, 144, NOTE(C), MAJ, 'bounce', .85); melody(53.0, 61.4, 144, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
chords(61.6, 67.2, 108, NOTE(F), MAJ, 'pizz', .6); chord_hit(67.2, NOTE(F), .6); chords(67.4, 69.0, 132, NOTE(F), MAJ, 'bounce', .6)
# 69–93.4 Speed Run for Pets: pets, grinding, level up
chords(69.0, 77.2, 126, NOTE(G), MAJ, 'bounce', .7); melody(69.4, 77.0, 126, NOTE(G), MAJ, 'kalimba', vel=.5, gain=.4)
chords(77.2, 83.2, 138, NOTE(D), MAJ, 'bounce', .8); chord_hit(80.0, NOTE(D), .6); melody(77.4, 83.0, 138, NOTE(D), MAJ, 'banjo', vel=.55, gain=.4)
chords(83.2, 90.4, 150, NOTE(E), MAJ, 'bounce', .85); melody(83.4, 90.2, 150, NOTE(E), MAJ, 'banjo', vel=.6, gain=.42)
chord_hit(90.4, NOTE(A), .75); chords(90.8, 93.4, 120, NOTE(A), MAJ, 'strum', .6)
# 93.4–111.4 the big race
drone(93.4, 97.8, 36, .22); chords(93.4, 97.8, 110, NOTE(A), MIN, 'pizz', .8)
chord_hit(97.9, NOTE(E) - 12, .4, (0, 7, 12, 15)); chord_hit(98.7, NOTE(E) - 12, .5, (0, 7, 12, 15)); chord_hit(99.4, NOTE(C), .85)
chords(99.6, 104.0, 168, NOTE(C), MAJ, 'bounce', .9); melody(99.8, 103.8, 168, NOTE(C), MAJ, 'banjo', vel=.65, gain=.45)
chord_hit(103.4, NOTE(C), .8); chords(104.0, 111.4, 138, NOTE(F), MAJ, 'bounce', .8); melody(104.2, 111.2, 138, NOTE(F), MAJ, 'kalimba', vel=.55, gain=.42)
# 111.4–136 back home, chilling, waiting for Iron Man
chords(111.4, 123.6, 96, NOTE(C), MAJ, 'harp', .6); melody(112.0, 123.4, 96, NOTE(C), MAJ, 'music_box', vel=.45, gain=.5)
chords(123.6, 129.6, 80, NOTE(A), MIN, 'harp', .6); chord_hit(126.0, NOTE(A) - 12, .35, (0, 7, 12, 15))
melody(129.6, 136, 100, NOTE(C), MAJ, 'music_box', vel=.5, gain=1.0); chords(129.6, 136, 100, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
