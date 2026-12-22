# Original score for "The Pet Party" (season 18): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 183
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
chords(0.2, 8.4, 120, NOTE(C), MAJ, 'bounce', .75); melody(0.4, 8.4, 120, NOTE(C), MAJ, 'kalimba', vel=.55, gain=.45)
# 8.4–28.8 the invitation, the friends arrive, the challenge
chords(8.4, 14.6, 108, NOTE(F), MAJ, 'strum', .65); melody(8.6, 14.4, 108, NOTE(F), MAJ, 'music_box', vel=.45, gain=.42)
chords(14.6, 21.0, 126, NOTE(C), MAJ, 'bounce', .8); melody(14.8, 20.8, 126, NOTE(C), MAJ, 'banjo', vel=.55, gain=.4)
chords(21.0, 28.8, 112, NOTE(G), MAJ, 'pizz', .75); [chord_hit(t, NOTE(G), .55) for t in (23.2, 24.2, 25.2)]; chord_hit(26.8, NOTE(C), .8)
# 28.8–57 kindest, coolest, strongest, the winner
chords(28.8, 39.4, 116, NOTE(F), MAJ, 'bounce', .7); melody(29.0, 39.2, 116, NOTE(F), MAJ, 'kalimba', vel=.5, gain=.42)
chords(39.4, 46.2, 100, NOTE(D), MAJ, 'harp', .75); melody(39.6, 46.0, 100, NOTE(D), MAJ, 'music_box', vel=.5, gain=.45)
chords(46.2, 52.0, 140, NOTE(E), MIN, 'pizz', .85); chord_hit(49.0, NOTE(G), .8)
chord_hit(52.6, NOTE(C), .9); chords(52.8, 57.0, 132, NOTE(C), MAJ, 'bounce', .85); melody(52.8, 56.8, 132, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
# 57–84.4 the bad pet
drone(57.0, 69.0, 29, .32); chord_hit(59.0, NOTE(D) - 12, .9, (0, 7, 12, 15)); chords(59.4, 69.0, 84, NOTE(D), MIN, 'pizz', .85)
chords(69.0, 72.6, 120, NOTE(A), MIN, 'pizz', .75); chords(72.6, 79.4, 152, NOTE(D), MIN, 'pizz', .95); melody(72.6, 79.2, 152, NOTE(D), MIN, 'banjo', vel=.6, gain=.4); drone(74.0, 80.4, 31, .25)
chords(80.6, 84.6, 72, NOTE(A), MIN, 'harp', .7)
# 84.6–101 Mr. Toast
chords(84.6, 88.0, 84, NOTE(F), MAJ, 'harp', .6); chord_hit(88.0, NOTE(G), .9); chords(88.2, 92.0, 144, NOTE(G), MAJ, 'bounce', .85)
drone(92.0, 97.2, 33, .25); chords(92.0, 97.2, 160, NOTE(E), MIN, 'pizz', .95)
chord_hit(97.4, NOTE(C), .95); chords(97.6, 101.0, 132, NOTE(C), MAJ, 'bounce', .85); melody(97.6, 100.8, 132, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
# 101–124.4 pet games
chords(101.0, 108.6, 138, NOTE(G), MAJ, 'bounce', .8); melody(101.2, 108.4, 138, NOTE(G), MAJ, 'banjo', vel=.55, gain=.4)
chords(108.6, 114.6, 92, NOTE(A), MIN, 'harp', .7); melody(110.8, 114.4, 92, NOTE(A), MIN, 'kalimba', vel=.5, gain=.45)
chords(114.6, 118.0, 126, NOTE(D), MAJ, 'pizz', .8); chord_hit(119.5, NOTE(D), .9); chords(119.6, 124.4, 144, NOTE(D), MAJ, 'bounce', .85); melody(119.8, 124.2, 144, NOTE(D), MAJ, 'kalimba', vel=.55, gain=.42)
# 124.4–156.8 everybody attacks, the super combo
drone(124.4, 139.0, 29, .3); chords(124.4, 133.2, 132, NOTE(D), MIN, 'pizz', .9); chords(133.2, 139.0, 168, NOTE(E), MIN, 'pizz', .95); melody(133.4, 138.8, 168, NOTE(E), MIN, 'banjo', vel=.6, gain=.4)
chords(139.0, 144.4, 112, NOTE(G), MAJ, 'strum', .75); chord_hit(142.0, NOTE(G), .9)
chords(144.4, 152.4, 160, NOTE(D), MIN, 'pizz', .95); chord_hit(149.3, NOTE(D), .8); chord_hit(150.5, NOTE(G), .8)
chord_hit(152.6, NOTE(C), .9); chords(152.8, 164.0, 128, NOTE(C), MAJ, 'bounce', .82); melody(153.0, 163.6, 128, NOTE(C), MAJ, 'banjo', vel=.55, gain=.42)
# 164–183 bedtime
chords(164.0, 183, 66, NOTE(F), MAJ, 'box', 1.0); melody(164.4, 183, 66, NOTE(F), MAJ, 'music_box', vel=.42, gain=.8)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
