# Original score for "The Great Vent Escape" (season 13): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 127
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

# 0–14 a quiet night at home
melody(0.2, 14.0, 96, NOTE(F), MAJ, 'music_box', vel=.45, gain=.5); chords(0.2, 14.0, 96, NOTE(F), MAJ, 'box', .7)
# 14–22 the minions sneak in, the cage, kidnapped
drone(14.0, 22.0, 33, .24); chords(14.0, 17.3, 104, NOTE(A), MIN, 'pizz', .8); chord_hit(17.9, NOTE(A) - 12, .6, (0, 7, 12, 15))
chords(19.0, 22.0, 150, NOTE(E), MIN, 'pizz', .85)
# 22–46 locked up, teamwork, the key
chords(22.4, 30.0, 88, NOTE(D), MIN, 'harp', .6); drone(22.4, 30.0, 36, .16)
chords(30.0, 35.0, 120, NOTE(F), MAJ, 'strum', .55); chord_hit(33.4, NOTE(F), .7)
chords(35.0, 40.5, 132, NOTE(A), MIN, 'pizz', .85); melody(35.2, 40.4, 132, NOTE(A), MIN, 'kalimba', vel=.5, gain=.35)
chord_hit(40.5, NOTE(C), .6); chords(40.8, 46.0, 126, NOTE(C), MAJ, 'bounce', .7)
# 46–66 boost up, the vent, the guards
chords(46.0, 51.6, 138, NOTE(G), MAJ, 'bounce', .7); melody(46.2, 51.4, 138, NOTE(G), MAJ, 'banjo', vel=.5, gain=.36)
drone(51.6, 66.0, 31, .22); chords(51.6, 62.0, 100, NOTE(E), MIN, 'pizz', .8)
chords(62.0, 66.0, 70, NOTE(E), MIN, 'harp', .6); chord_hit(63.0, NOTE(E) - 12, .45, (0, 7, 12, 15))
# 66–88 the plan, fireballs, blocked, the melt ray
chords(66.0, 70.2, 112, NOTE(D), MIN, 'pizz', .75); melody(66.2, 70.0, 112, NOTE(D), MIN, 'kalimba', vel=.45, gain=.35)
chords(70.2, 79.4, 144, NOTE(C), MAJ, 'bounce', .85); melody(70.4, 79.2, 144, NOTE(C), MAJ, 'banjo', vel=.6, gain=.4)
drone(79.4, 88.0, 36, .22); chords(79.4, 85.8, 96, NOTE(A), MIN, 'pizz', .75); chord_hit(81.4, NOTE(A) - 12, .55, (0, 7, 12, 15)); chord_hit(85.8, NOTE(D), .6)
# 88–97.6 melting
chords(88.0, 97.6, 132, NOTE(D), MAJ, 'strum', .6); melody(88.4, 97.4, 132, NOTE(D), MAJ, 'banjo', vel=.55, gain=.38); chord_hit(95.8, NOTE(G), .7)
# 97.6–108.6 the way out, the portal
chords(97.6, 104.4, 160, NOTE(G), MAJ, 'bounce', .9); melody(97.8, 104.2, 160, NOTE(G), MAJ, 'banjo', vel=.6, gain=.42)
chords(104.4, 108.6, 100, NOTE(E), MIN, 'harp', .7); chord_hit(105.8, NOTE(C), .6)
# 108.6–114 the empty cage
chords(108.6, 114.0, 92, NOTE(A), MIN, 'pizz', .7); chord_hit(112.6, NOTE(A) - 12, .4, (0, 7, 12, 15))
# 114–127 home, mission complete
chord_hit(114.0, NOTE(C), .6); chords(114.2, 121.4, 132, NOTE(C), MAJ, 'bounce', .85); melody(114.4, 121.2, 132, NOTE(C), MAJ, 'kalimba', vel=.55, gain=.42); chord_hit(116.6, NOTE(C), .8)
melody(121.4, 127, 100, NOTE(F), MAJ, 'music_box', vel=.5, gain=1.0); chords(121.4, 127, 100, NOTE(F), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
