# Original score for "The Big Meltdown" (season 14): the season's little tune, re-dressed for each scene.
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

# 0–16.4 one giant server (recap)
chords(0.2, 8.0, 120, NOTE(C), MAJ, 'bounce', .7); melody(0.4, 8.0, 120, NOTE(C), MAJ, 'banjo', vel=.55, gain=.4)
chords(8.0, 16.4, 110, NOTE(F), MAJ, 'strum', .55); chord_hit(13.6, NOTE(F), .7)
# 16.4–31 home, roll call, a red streak
chords(16.4, 25.6, 126, NOTE(G), MAJ, 'bounce', .75); melody(16.6, 25.4, 126, NOTE(G), MAJ, 'kalimba', vel=.5, gain=.4)
drone(25.6, 31.0, 33, .2); chords(25.6, 31.0, 96, NOTE(A), MIN, 'pizz', .75); chord_hit(27.6, NOTE(A) - 12, .5, (0, 7, 12, 15))
# 31–44 the new bridge, crossing over
chords(31.0, 35.6, 100, NOTE(C), MAJ, 'harp', .7); chord_hit(35.4, NOTE(C), .6)
chords(35.6, 44.0, 144, NOTE(D), MAJ, 'bounce', .85); melody(35.8, 43.8, 144, NOTE(D), MAJ, 'banjo', vel=.6, gain=.42)
# 44–67.6 the vault and the weapons
drone(44.0, 50.8, 36, .18); chords(44.0, 50.8, 92, NOTE(E), MIN, 'pizz', .7)
chord_hit(52.6, NOTE(G), .8); chords(52.8, 62.0, 132, NOTE(G), MAJ, 'strum', .6); melody(53.0, 61.8, 132, NOTE(G), MAJ, 'music_box', vel=.5, gain=.45)
chords(62.0, 67.6, 120, NOTE(C), MAJ, 'bounce', .8); chord_hit(63.6, NOTE(C), .8)
# 67.6–98 the Hulkbuster is back
drone(67.6, 78.2, 29, .3); chords(67.6, 78.2, 88, NOTE(D), MIN, 'pizz', .85); chord_hit(71.4, NOTE(D) - 12, .8, (0, 7, 12, 15))
chords(78.2, 93.6, 150, NOTE(A), MIN, 'pizz', .85); melody(78.4, 93.4, 150, NOTE(A), MIN, 'banjo', vel=.6, gain=.4); chord_hit(79.8, NOTE(A) - 12, .6, (0, 7, 12, 15)); chord_hit(90.0, NOTE(C), .6)
drone(93.6, 98.0, 31, .3); chords(93.6, 98.0, 80, NOTE(E), MIN, 'harp', .7); chord_hit(94.6, NOTE(E) - 12, .6, (0, 7, 12, 15))
# 98–117.4 all together, the big meltdown
chords(98.0, 106.0, 138, NOTE(F), MAJ, 'bounce', .85); melody(98.2, 105.8, 138, NOTE(F), MAJ, 'banjo', vel=.6, gain=.42)
drone(106.0, 112.4, 36, .25); chords(106.0, 112.4, 160, NOTE(D), MIN, 'pizz', .9)
chord_hit(115.8, NOTE(D), .9); chords(116.0, 122.4, 120, NOTE(D), MAJ, 'strum', .6); chord_hit(118.0, NOTE(G), .5)
# 122.4–136 server saved
chords(122.4, 129.0, 132, NOTE(C), MAJ, 'bounce', .85); melody(122.6, 128.8, 132, NOTE(C), MAJ, 'kalimba', vel=.55, gain=.45)
melody(129.0, 136, 100, NOTE(F), MAJ, 'music_box', vel=.5, gain=1.0); chords(129.0, 136, 100, NOTE(F), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
