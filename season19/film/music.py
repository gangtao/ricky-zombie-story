# Original score for "The Galaxy Hulkbuster" (season 19): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 146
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
# 8.4–40.4 the quiet day, the Hulkbuster lands, Snaky charges
chords(8.4, 12.6, 104, NOTE(C), MAJ, 'bounce', .7); melody(8.6, 12.4, 104, NOTE(C), MAJ, 'kalimba', vel=.5, gain=.42)
drone(12.4, 20.4, 30, .32); chord_hit(15.7, NOTE(D) - 12, .9, (0, 7, 12, 15)); chords(16.0, 20.4, 92, NOTE(D), MIN, 'pizz', .9)
chords(20.4, 24.5, 150, NOTE(E), MIN, 'pizz', .95); melody(20.4, 24.4, 150, NOTE(E), MIN, 'banjo', vel=.6, gain=.42)
drone(24.5, 31.2, 29, .3); chords(24.5, 31.0, 132, NOTE(D), MIN, 'pizz', .9)
chords(33.6, 37.0, 138, NOTE(G), MAJ, 'bounce', .85); chords(37.0, 40.4, 88, NOTE(F), MAJ, 'strum', .75); melody(37.2, 40.2, 88, NOTE(F), MAJ, 'banjo', vel=.5, gain=.42)
# 40.4–60.4 the galaxy mutation, the hospital
drone(40.4, 56.0, 28, .34); chords(40.6, 43.4, 100, NOTE(A), MIN, 'harp', .7); chord_hit(43.4, NOTE(D), 1.0, (0, 3, 7, 12)); chords(43.6, 50.4, 116, NOTE(D), MIN, 'harp', .85); chords(43.6, 50.4, 116, NOTE(D), MIN, 'pizz', .7)
chords(50.4, 56.0, 156, NOTE(E), MIN, 'pizz', .95)
chords(56.0, 60.6, 76, NOTE(F), MAJ, 'box', .9); melody(56.2, 60.4, 76, NOTE(F), MAJ, 'music_box', vel=.45, gain=.6)
# 60.6–87 Chill Bro grows, the punch, Mr. Toast, Mr. Wolfy, the full crew
chords(60.8, 64.0, 120, NOTE(G), MAJ, 'strum', .7); [chord_hit(x, NOTE(r), .9) for x, r in ((64.0, C), (65.0, D), (66.0, G))]
drone(66.4, 72.7, 33, .22); chords(66.8, 72.6, 96, NOTE(G), MAJ, 'pizz', .95); chord_hit(72.7, NOTE(G) - 12, 1.0)
chords(73.4, 79.2, 140, NOTE(G), MAJ, 'bounce', .85); melody(73.6, 79.0, 140, NOTE(G), MAJ, 'banjo', vel=.6, gain=.42)
drone(79.2, 82.6, 37, .2); chords(79.2, 82.8, 72, NOTE(A), MIN, 'harp', .7)
chord_hit(83.2, NOTE(C), .9); chords(83.4, 87.0, 132, NOTE(C), MAJ, 'bounce', .88); melody(83.4, 86.8, 132, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
# 87–126 the big battle
drone(87.0, 122.6, 29, .26); chords(87.0, 93.4, 156, NOTE(D), MIN, 'pizz', .95); melody(87.2, 93.2, 156, NOTE(D), MIN, 'banjo', vel=.6, gain=.42)
chords(93.4, 98.2, 100, NOTE(D), MIN, 'harp', .8)
chords(98.2, 107.9, 150, NOTE(E), MIN, 'pizz', .95); chords(98.2, 107.9, 150, NOTE(E), MIN, 'strum', .4); chords(107.9, 111.8, 160, NOTE(G), MAJ, 'strum', .8)
chords(111.8, 117.2, 108, NOTE(A), MIN, 'harp', .8); [chord_hit(112.6 + k * .9, NOTE(r), .5 + k * .08) for k, r in enumerate((A, C, D, E, G))]
chords(117.2, 122.6, 168, NOTE(G), MAJ, 'pizz', 1.0); melody(117.2, 122.4, 168, NOTE(G), MAJ, 'banjo', vel=.65, gain=.45); chord_hit(122.7, NOTE(C), 1.0)
# 126–146 flying away, the cheer, the end
chords(126.0, 131.4, 104, NOTE(F), MAJ, 'harp', .75); melody(126.2, 131.2, 104, NOTE(F), MAJ, 'kalimba', vel=.5, gain=.42)
chord_hit(131.4, NOTE(C), .9); chords(131.6, 139.0, 132, NOTE(C), MAJ, 'bounce', .88); melody(131.6, 138.8, 132, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
melody(139.0, 146, 100, NOTE(C), MAJ, 'music_box', vel=.5, gain=.9); chords(139.0, 146, 100, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
