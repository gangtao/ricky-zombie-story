# Original score for "Don't Splash!" (season 6): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 124
buf = np.zeros((int(DUR * SR), 2))
NOTE = lambda n: 60 + n
MAJ = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16]
MIN = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15]
TUNE = [(1, .5), (3, .5), (5, 1), (6, .5), (5, .5), (3, 1), (4, .5), (6, .5), (8, 1), (7, .5), (5, .5), (6, 1),
        (5, .5), (3, .5), (2, .5), (3, .5), (5, 1), (4, .5), (2, .5), (1, 2)]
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

# 0–8 intro
melody(0.2, 8, 104, NOTE(G), MAJ, 'music_box', vel=.5, gain=.55); chords(0.2, 8, 104, NOTE(G), MAJ, 'box', .7)
# 8–23.4 the race starts; the owners' carpet: bouncy then magical harp
chords(8, 14.5, 116, NOTE(C), MAJ, 'bounce', .75); melody(8.4, 14.5, 116, NOTE(C), MAJ, 'kalimba', vel=.5, gain=.36)
chords(14.5, 23.4, 128, NOTE(C), MAJ, 'bounce', .8); melody(17.6, 23.4, 96, NOTE(F), MAJ, 'harp', vel=.5, gain=.4)
# 23.4–26.8 not fair!
chord_hit(23.6, NOTE(A) - 12, .5, (0, 7, 12, 15)); chords(24.0, 26.8, 120, NOTE(A), MIN, 'pizz', .8)
# 26.8–37 Spider-Man's fling, then the hops and the falls
chord_hit(28.0, NOTE(G), .5); chords(28.2, 37.0, 132, NOTE(G), MAJ, 'strum', .6); melody(29.0, 37.0, 132, NOTE(G), MAJ, 'banjo', vel=.55, gain=.38)
# 37–47 Don't Splash: tension before the wave
chords(37, 41.6, 120, NOTE(D), MIN, 'pizz', .8); drone(41.6, 47.0, 36, .18); chord_hit(42.6, NOTE(D) - 12, .5, (0, 7, 12, 15)); chords(43.6, 47.0, 120, NOTE(D), MIN, 'pizz', .8)
# 47–57 teleport + crossing: driving
chords(47.2, 57.4, 138, NOTE(F), MAJ, 'strum', .6); melody(50.0, 57.4, 138, NOTE(F), MAJ, 'banjo', vel=.55, gain=.4)
# 57.4–63.4 the slip and the rescue
drone(57.5, 60.4, 33, .18); chords(57.5, 60.4, 100, NOTE(A), MIN, 'pizz', .8); chord_hit(60.5, NOTE(C), .55); chords(60.8, 63.4, 132, NOTE(C), MAJ, 'bounce', .8)
# 63.4–73.4 level two
chords(63.4, 73.4, 120, NOTE(G), MAJ, 'bounce', .75); melody(63.8, 73.4, 120, NOTE(G), MAJ, 'kalimba', vel=.5, gain=.36)
# 73.4–81.5 the hacker code and the very slow flight
chords(73.4, 75.0, 120, NOTE(E), MIN, 'pizz', .8); melody(75.0, 81.5, 52, NOTE(E), MIN, 'music_box', vel=.45, stacc=.6, gain=.42); chords(75.0, 81.5, 52, NOTE(E), MIN, 'box', .8)
# 81.5–91.7 Spider-Man zips, Mr. Moo Moo makes it
chords(81.5, 86.8, 144, NOTE(A), MAJ, 'strum', .6); melody(81.6, 86.8, 144, NOTE(A), MAJ, 'banjo', vel=.55, gain=.4)
chords(86.8, 91.7, 104, NOTE(F), MAJ, 'harp', .8); melody(87.2, 91.7, 104, NOTE(F), MAJ, 'music_box', vel=.5, gain=.42)
# 91.7–100 the crackdown: who is the hacker?
drone(91.7, 100.0, 36, .2); chords(91.7, 100.0, 96, NOTE(D), MIN, 'pizz', .85); chord_hit(97.4, NOTE(D) - 12, .5, (0, 7, 12, 15))
# 100–105 banned!
chord_hit(100.0, NOTE(A) - 12, .6, (0, 7, 12, 15)); chord_hit(101.3, NOTE(C), .55); chords(101.6, 105.0, 132, NOTE(C), MAJ, 'bounce', .8)
# 105–110.5 everyone crosses together
chords(105.0, 110.5, 138, NOTE(C), MAJ, 'strum', .65); melody(105.2, 110.5, 138, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42); chord_hit(108.4, NOTE(C), .5)
# 110.5–124 relax in the sun, goodbye
chords(110.5, 118, 92, NOTE(F), MAJ, 'harp', .85); melody(110.7, 118, 92, NOTE(F), MAJ, 'kalimba', vel=.5, gain=.4)
melody(118, 124, 84, NOTE(C), MAJ, 'music_box', vel=.5, gain=1.0); chords(118, 124, 84, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
