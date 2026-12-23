# Original score for "The Great Server Tour" (season 21): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 128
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

# 0–15.6 title, the portal
chords(0.2, 8.4, 126, NOTE(D), MAJ, 'bounce', .8); melody(0.4, 8.2, 126, NOTE(D), MAJ, 'banjo', vel=.6, gain=.42); chord_hit(3.8, NOTE(D), .8)
chords(8.6, 15.0, 104, NOTE(G), MAJ, 'harp', .8); melody(8.8, 14.8, 104, NOTE(G), MAJ, 'kalimba', vel=.5, gain=.42)
# 15.6–31.2 the miners: busy and crowded
chords(15.9, 30.8, 148, NOTE(A), MIN, 'bounce', .85); melody(16.2, 22.6, 148, NOTE(A), MIN, 'banjo', vel=.6, gain=.42); chord_hit(23.0, NOTE(A), .9, (0, 3, 7, 12)); melody(26.6, 30.6, 148, NOTE(A), MIN, 'banjo', vel=.6, gain=.42)
# 31.2–44 the pets, a nice pet for Chill Bro
chords(31.5, 37.0, 116, NOTE(F), MAJ, 'pizz', .85); melody(31.7, 36.8, 116, NOTE(F), MAJ, 'kalimba', vel=.55, gain=.5)
chords(37.2, 43.7, 76, NOTE(F), MAJ, 'harp', .8); melody(37.6, 43.5, 76, NOTE(F), MAJ, 'music_box', vel=.45, gain=.6)
# 44–72 the cool server, the villain, bonk
chords(44.3, 58.0, 132, NOTE(E), MIN, 'pizz', .95); chords(44.3, 58.0, 132, NOTE(E), MIN, 'strum', .45); melody(46.0, 57.8, 132, NOTE(E), MIN, 'kalimba', vel=.6, gain=.5)
drone(58.2, 64.8, 30, .3); chords(58.6, 64.6, 104, NOTE(D), MIN, 'pizz', .95); chord_hit(65.05, NOTE(C) - 12, 1.0)
chords(66.0, 71.7, 138, NOTE(C), MAJ, 'strum', .75); melody(66.2, 71.6, 138, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
# 72–96.6 the cold night, the fire, the prizes
chords(72.4, 78.8, 72, NOTE(D), MIN, 'box', .9); melody(73.0, 78.6, 72, NOTE(D), MIN, 'music_box', vel=.4, gain=.5)
chord_hit(79.3, NOTE(F), .9); chords(79.5, 84.6, 96, NOTE(F), MAJ, 'strum', .6); melody(80.0, 84.5, 96, NOTE(F), MAJ, 'kalimba', vel=.5, gain=.5)
chords(84.8, 90.0, 126, NOTE(G), MAJ, 'pizz', .9); chord_hit(88.3, NOTE(G), .9); chords(90.1, 96.3, 88, NOTE(C), MAJ, 'harp', .85); melody(90.3, 96.2, 88, NOTE(C), MAJ, 'music_box', vel=.5, gain=.7); chord_hit(93.8, NOTE(C), .9)
# 96.6–109.8 the normal server: a very normal little tune
chords(97.0, 109.4, 100, NOTE(C), MAJ, 'pizz', .8); melody(97.2, 109.2, 100, NOTE(C), MAJ, 'kalimba', vel=.45, gain=.38)
# 109.8–128 home
chords(110.0, 120.8, 132, NOTE(D), MAJ, 'bounce', .88); melody(110.2, 120.7, 132, NOTE(D), MAJ, 'banjo', vel=.6, gain=.42)
melody(121.0, 128, 100, NOTE(D), MAJ, 'music_box', vel=.5, gain=.9); chords(121.0, 128, 100, NOTE(D), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
