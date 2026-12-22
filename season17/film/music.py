# Original score for "The Mayor's Tournament" (season 14): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 184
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
# 8.4–21 the invasion, the run to the tower
drone(8.4, 14.4, 33, .28); chords(8.4, 14.4, 104, NOTE(D), MIN, 'pizz', .8); chord_hit(10.6, NOTE(D) - 12, .7, (0, 7, 12, 15))
chords(14.4, 21.4, 132, NOTE(A), MIN, 'pizz', .85); melody(14.6, 21.2, 132, NOTE(A), MIN, 'banjo', vel=.55, gain=.4)
# 21.4–40.6 the plan, every server and every game team up
chords(21.4, 26.2, 100, NOTE(F), MAJ, 'harp', .6)
chord_hit(26.4, NOTE(C), .8); chords(26.6, 33.0, 126, NOTE(C), MAJ, 'bounce', .8); melody(26.8, 32.8, 126, NOTE(C), MAJ, 'kalimba', vel=.5, gain=.4)
drone(33.0, 37.2, 31, .25); chords(33.0, 37.2, 110, NOTE(E), MIN, 'pizz', .8)
chords(37.2, 40.6, 126, NOTE(G), MAJ, 'bounce', .8)
# 40.6–73.6 whole chaos
drone(40.6, 57.2, 29, .3); chords(40.6, 57.2, 150, NOTE(D), MIN, 'pizz', .9); melody(41.8, 57.0, 150, NOTE(D), MIN, 'banjo', vel=.6, gain=.4)
chords(57.2, 61.2, 60, NOTE(D), MIN, 'harp', .6)
chord_hit(61.8, NOTE(C), .9); chords(62.0, 67.4, 160, NOTE(E), MIN, 'pizz', .95)
chord_hit(67.6, NOTE(G), .8); chords(67.8, 73.6, 132, NOTE(G), MAJ, 'bounce', .8)
# 73.6–80 the kindest mayor
chords(73.6, 80.0, 120, NOTE(C), MAJ, 'strum', .7); melody(73.8, 79.8, 120, NOTE(C), MAJ, 'music_box', vel=.5, gain=.45)
# 80–129.6 the big party
chords(80.0, 87.4, 128, NOTE(F), MAJ, 'bounce', .8); melody(80.2, 87.2, 128, NOTE(F), MAJ, 'kalimba', vel=.5, gain=.42)
drone(87.4, 93.8, 33, .25); chords(87.4, 93.8, 96, NOTE(A), MIN, 'pizz', .75); chord_hit(89.2, NOTE(A) - 12, .7, (0, 7, 12, 15))
chords(93.8, 99.6, 120, NOTE(C), MAJ, 'bounce', .75)
chords(99.6, 107.2, 112, NOTE(E), MIN, 'pizz', .75); chord_hit(104.0, NOTE(E) - 12, .7, (0, 7, 12, 15))
chords(107.2, 113.4, 140, NOTE(G), MAJ, 'bounce', .85); melody(107.4, 113.2, 140, NOTE(G), MAJ, 'banjo', vel=.55, gain=.4)
chords(113.4, 122.4, 132, NOTE(D), MAJ, 'bounce', .8); melody(113.6, 122.2, 132, NOTE(D), MAJ, 'kalimba', vel=.55, gain=.42)
chords(122.4, 129.6, 120, NOTE(F), MAJ, 'strum', .6)
# 129.6–164 the heroes come back
chords(129.6, 134.6, 96, NOTE(A), MIN, 'harp', .6)
drone(134.6, 155.4, 29, .3); chords(134.6, 147.0, 150, NOTE(D), MIN, 'pizz', .9); melody(139.6, 146.8, 150, NOTE(D), MIN, 'banjo', vel=.6, gain=.4)
chords(147.0, 155.4, 160, NOTE(E), MIN, 'pizz', .95)
chord_hit(155.6, NOTE(C), .8); chords(155.8, 164.0, 126, NOTE(C), MAJ, 'bounce', .8); melody(156.0, 163.8, 126, NOTE(C), MAJ, 'banjo', vel=.55, gain=.4)
# 164–184 going home, the bigger server, the end
chords(164.0, 170.2, 100, NOTE(F), MAJ, 'harp', .6); melody(164.2, 170.0, 100, NOTE(F), MAJ, 'music_box', vel=.45, gain=.42)
chords(170.2, 178.4, 110, NOTE(C), MAJ, 'strum', .65); melody(170.4, 178.2, 110, NOTE(C), MAJ, 'kalimba', vel=.5, gain=.42)
melody(178.4, 184, 100, NOTE(C), MAJ, 'music_box', vel=.5, gain=1.0); chords(178.4, 184, 100, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
