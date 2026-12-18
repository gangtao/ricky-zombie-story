# Original score for "The Dream World" (season 5): the season's little tune, re-dressed for each scene's mood.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 107
buf = np.zeros((int(DUR * SR), 2))
NOTE = lambda n: 60 + n

MAJ = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16]
MIN = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15]
TUNE = [(5, 1), (3, .5), (5, .5), (8, 1), (6, 1), (5, 1), (3, .5), (1, .5), (2, 2),
        (4, 1), (6, .5), (8, .5), (6, 1), (5, 1), (4, .5), (3, .5), (2, .5), (7, .5), (8, 2)]
CHORDS = [(1, 4), (6, 4), (4, 4), (5, 4)]

def deg(d, scale, root):
    o, i = divmod(d - 1, 7); return root + scale[i] + 12 * o

def melody(t0, t1, bpm, root, scale, inst, vel=.6, octave=12, stacc=1.0, gain=1.0, pan=0):
    beat = 60 / bpm; t = t0
    while t < t1:
        for d, b in TUNE:
            if t >= t1: return
            x = P.pluck(inst, deg(d, scale, root) + octave, max(.25, b * beat * 1.6) * stacc, vel=vel)
            add(buf, x, t, gain, pan); t += b * beat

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

# 0–8 intro: music box lullaby (Spider-Man asleep)
melody(0.2, 8, 92, NOTE(F), MAJ, 'music_box', vel=.5, gain=.55); chords(0.2, 8, 92, NOTE(F), MAJ, 'box', .7)
# 8–22.9 the cozy bedroom: warm harp, kalimba tune
chords(8, 19.4, 100, NOTE(C), MAJ, 'harp', .75); melody(8.4, 19.4, 100, NOTE(C), MAJ, 'kalimba', vel=.5, gain=.38)
chords(19.4, 22.9, 88, NOTE(F), MAJ, 'box', .8); melody(19.5, 22.9, 88, NOTE(F), MAJ, 'music_box', vel=.45, gain=.4)
# 22.9–32 Iron Man's devices, the skeleton army: spooky pizz + drone
chords(22.9, 27.0, 112, NOTE(E), MIN, 'pizz', .85); drone(22.9, 32, 41, .16)
chord_hit(27.0, NOTE(E) - 12, .5, (0, 7, 12, 15)); chords(27.4, 32.0, 120, NOTE(E), MIN, 'pizz', .9); melody(27.6, 32.0, 120, NOTE(E), MIN, 'kalimba', vel=.45, stacc=.4, gain=.34)
# 32–37.2 the Three Owners return: bouncy heroic
chords(32.0, 37.2, 120, NOTE(G), MAJ, 'bounce', .8); melody(32.2, 37.2, 120, NOTE(G), MAJ, 'banjo', vel=.55, gain=.38)
# 37.2–47 problem, shadow, the mech: tension
chord_hit(37.6, NOTE(D) - 12, .45, (0, 7, 12, 15)); chords(38.0, 47.0, 96, NOTE(D), MIN, 'pizz', .8); drone(40.4, 47.0, 33, .22)
chord_hit(44.3, NOTE(A) - 12, .5, (0, 7, 12, 15))
# 47–55.4 fusion and the dark transform
chords(47.0, 51.1, 126, NOTE(A), MIN, 'strum', .55); drone(47, 55.4, 36, .2)
chord_hit(51.2, NOTE(D) - 12, .65, (0, 7, 12, 15)); chords(51.6, 55.4, 132, NOTE(D), MIN, 'strum', .6)
# 55.4–61.1 freeze: almost silent, a low drone and stray music-box notes
drone(55.8, 61.1, 30, .2); melody(57.6, 61.1, 60, NOTE(D), MIN, 'music_box', vel=.35, stacc=.5, gain=.3)
# 61.1–66 the Dream World: shimmering harp + music box
chords(61.1, 66.0, 96, NOTE(F), MAJ, 'harp', .85); melody(61.3, 66.0, 96, NOTE(F), MAJ, 'music_box', vel=.5, gain=.45)
# 66–74.9 haunting the dream, bouncing off
chords(66.0, 72.5, 90, NOTE(F), MIN, 'harp', .7); drone(66.0, 72.6, 33, .2)
chord_hit(72.6, NOTE(F), .45); chords(73.0, 74.9, 96, NOTE(F), MAJ, 'harp', .6)
# 74.9–82 the one-legged upgrade
drone(74.9, 82.0, 36, .24); chords(74.9, 77.6, 100, NOTE(A), MIN, 'pizz', .8)
chord_hit(77.6, NOTE(A) - 12, .65, (0, 7, 12, 15)); chords(78.0, 82.0, 120, NOTE(A), MIN, 'strum', .55)
# 82–98.6 GO! the charge and the showdown
chord_hit(82.4, NOTE(C), .6); chords(82.8, 98.6, 138, NOTE(C), MAJ, 'strum', .65); melody(85.0, 98.6, 138, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
# 98.6 cliffhanger
chord_hit(98.6, NOTE(E) - 12, .6, (0, 7, 12, 15)); drone(98.6, 101.5, 36, .18)
melody(101.5, 107, 84, NOTE(C), MAJ, 'music_box', vel=.5, gain=1.0); chords(101.5, 107, 84, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
