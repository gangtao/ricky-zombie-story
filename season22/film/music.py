# Original score for "The Double Ban Hammer" (season 22): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 120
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

# 0–26.4 title, the tiny server, the birthday
chords(0.2, 8.4, 126, NOTE(D), MAJ, 'bounce', .8); melody(0.4, 8.2, 126, NOTE(D), MAJ, 'banjo', vel=.6, gain=.42); chord_hit(3.8, NOTE(D), .8)
chords(8.6, 26.2, 100, NOTE(G), MAJ, 'pizz', .85); melody(8.8, 26.0, 100, NOTE(G), MAJ, 'kalimba', vel=.5, gain=.45); chord_hit(23.4, NOTE(G), .8)
# 26.4–48.4 defend the server
drone(26.6, 31.6, 30, .3); chords(26.6, 31.6, 144, NOTE(E), MIN, 'pizz', .95); chords(31.9, 35.7, 108, NOTE(A), MAJ, 'strum', .6); chord_hit(33.5, NOTE(A), .8)
chords(35.9, 48.2, 156, NOTE(E), MIN, 'pizz', .95); chords(35.9, 48.2, 156, NOTE(E), MIN, 'strum', .4); melody(36.2, 46.4, 156, NOTE(E), MIN, 'banjo', vel=.6, gain=.42)
# 48.4–74.6 the final threat, two hammers
drone(48.6, 58.6, 29, .32); chord_hit(49.6, NOTE(D) - 12, 1.0, (0, 3, 6, 12)); chords(50.2, 58.4, 112, NOTE(D), MIN, 'pizz', 1.0)
chords(58.8, 66.8, 120, NOTE(C), MAJ, 'strum', .7); melody(59.0, 66.6, 120, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42); chord_hit(68.25, NOTE(C) - 12, 1.1); chords(70.9, 74.5, 138, NOTE(C), MAJ, 'bounce', .85)
# 74.6–98.6 the party
chords(74.8, 87.6, 140, NOTE(F), MAJ, 'bounce', .9); melody(75.0, 87.4, 140, NOTE(F), MAJ, 'banjo', vel=.6, gain=.42); chords(74.8, 80.8, 140, NOTE(F), MAJ, 'strum', .4)
chord_hit(88.3, NOTE(G), .9); chords(88.6, 92.8, 104, NOTE(G), MAJ, 'harp', .85); melody(88.8, 92.6, 104, NOTE(G), MAJ, 'music_box', vel=.5, gain=.75); chords(93.2, 96.4, 150, NOTE(E), MIN, 'pizz', .9); chord_hit(96.8, NOTE(C), 1.1); chords(97.0, 98.5, 150, NOTE(C), MAJ, 'bounce', .9)
# 98.6–120 the movie, good night
chords(99.0, 113.4, 80, NOTE(C), MAJ, 'harp', .75); melody(102.6, 113.2, 80, NOTE(C), MAJ, 'music_box', vel=.42, gain=.55)
melody(113.5, 120, 100, NOTE(C), MAJ, 'music_box', vel=.5, gain=.9); chords(113.5, 120, 100, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
