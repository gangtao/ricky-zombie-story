# Original score for "Iron Man's Revenge" (season 11): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 166
buf = np.zeros((int(DUR * SR), 2))
NOTE = lambda n: 60 + n
MAJ = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16]
MIN = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15]
TUNE = [(1, .5), (3, .5), (5, 1), (5, .5), (6, .5), (5, 1), (4, .5), (3, .5), (4, 1), (2, 1),
        (1, .5), (3, .5), (5, .5), (8, .5), (7, 1), (6, .5), (5, .5), (4, .5), (3, .5), (1, 2)]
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

# 0–17.1 home at the fortress; Iron Man returns
melody(0.2, 8.2, 112, NOTE(C), MAJ, 'music_box', vel=.5, gain=.55); chords(0.2, 8.2, 112, NOTE(C), MAJ, 'box', .7)
chords(8.2, 12.2, 120, NOTE(F), MAJ, 'strum', .55); melody(8.4, 12.0, 120, NOTE(F), MAJ, 'kalimba', vel=.45, gain=.34)
drone(12.2, 17.1, 33, .26); chords(12.2, 17.1, 110, NOTE(A), MIN, 'pizz', .85); chord_hit(14.2, NOTE(A) - 12, .55, (0, 7, 12, 15))
# 17.1–34.5 webs, Goku's blast, he gets up
chords(17.1, 25.5, 140, NOTE(C), MAJ, 'bounce', .8); melody(17.3, 25.3, 140, NOTE(C), MAJ, 'banjo', vel=.55, gain=.4); chord_hit(22.4, NOTE(G) - 12, .45)
drone(25.5, 28.0, 36, .22); chords(25.5, 28.0, 150, NOTE(E), MIN, 'pizz', .8); chord_hit(27.6, NOTE(C), .7)
chords(28.2, 31.2, 132, NOTE(C), MAJ, 'strum', .6)
drone(31.2, 34.5, 33, .26); chords(31.2, 34.5, 90, NOTE(A), MIN, 'harp', .7)
# 34.5–46.7 One Punch Man and the robot minion
chord_hit(35.2, NOTE(D), .6); chords(35.4, 39.6, 126, NOTE(D), MAJ, 'bounce', .7); melody(35.6, 39.4, 126, NOTE(D), MAJ, 'banjo', vel=.5, gain=.36)
chord_hit(39.6, NOTE(D), .7); chords(40.0, 46.7, 104, NOTE(G), MAJ, 'pizz', .7); chord_hit(42.4, NOTE(E) - 12, .45, (0, 7, 12, 15))
# 46.7–68.2 the Hulkbuster army, Snaky stunned, the kicks
drone(46.7, 56.0, 33, .3); chords(46.7, 56.0, 96, NOTE(A), MIN, 'pizz', .9); chord_hit(49.6, NOTE(A) - 12, .7, (0, 7, 12, 15))
chords(56.0, 60.6, 138, NOTE(E), MIN, 'pizz', .85); drone(56.0, 60.6, 41, .22); chord_hit(60.6, NOTE(E) - 12, .5, (0, 7, 12, 15))
chords(60.8, 62.6, 70, NOTE(E), MIN, 'harp', .6)
chords(62.6, 68.2, 144, NOTE(C), MAJ, 'bounce', .85); melody(62.8, 68.0, 144, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
# 68.2–82.6 bans, the zap, the shield, the last punch
chords(68.2, 76.1, 128, NOTE(G), MAJ, 'strum', .6); chord_hit(73.4, NOTE(G), .5)
chords(76.1, 82.6, 140, NOTE(D), MAJ, 'bounce', .8); melody(76.3, 82.4, 140, NOTE(D), MAJ, 'banjo', vel=.55, gain=.4); chord_hit(78.4, NOTE(D), .6)
# 82.6–105.1 the big attack, fire back, ban failed
drone(82.6, 88.7, 36, .24); chords(82.6, 88.7, 132, NOTE(A), MIN, 'pizz', .85); chord_hit(86.1, NOTE(C), .65)
chords(88.7, 94.5, 138, NOTE(E), MIN, 'pizz', .8); chord_hit(92.2, NOTE(G), .55)
drone(94.5, 101.0, 33, .28); chords(94.5, 101.0, 100, NOTE(A), MIN, 'harp', .7); chord_hit(97.4, NOTE(A) - 12, .7, (0, 7, 12, 15))
chords(101.0, 105.1, 90, NOTE(D), MIN, 'pizz', .6)
# 105.1–123.6 the super beam, melting, breakdown
chords(105.1, 110.6, 120, NOTE(G), MAJ, 'strum', .6); melody(106.0, 110.4, 120, NOTE(G), MAJ, 'kalimba', vel=.5, gain=.38)
chord_hit(110.6, NOTE(C), .75); chords(110.8, 119.4, 144, NOTE(C), MAJ, 'bounce', .85); melody(111.0, 119.2, 144, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
chord_hit(119.4, NOTE(C), .8); chords(119.8, 123.6, 132, NOTE(F), MAJ, 'bounce', .7)
# 123.6–151.6 the dark armor, Snaky's energy loop
drone(123.6, 136.0, 33, .3); chords(123.6, 136.0, 96, NOTE(A), MIN, 'pizz', .85); chord_hit(126.2, NOTE(A) - 12, .7, (0, 7, 12, 15)); chord_hit(133.4, NOTE(D) - 12, .5, (0, 7, 12, 15))
chords(136.0, 144.0, 84, NOTE(E), MIN, 'harp', .75); drone(136.0, 144.0, 41, .22)
chords(144.0, 147.8, 150, NOTE(E), MIN, 'pizz', .85); chord_hit(147.8, NOTE(C), .8)
chords(148.2, 151.6, 70, NOTE(C), MAJ, 'harp', .6)
# 151.6–166 hero of the day
chords(151.6, 160.4, 138, NOTE(C), MAJ, 'bounce', .85); melody(151.8, 160.2, 138, NOTE(C), MAJ, 'banjo', vel=.6, gain=.45); chord_hit(154.2, NOTE(C), .6)
melody(160.4, 166, 100, NOTE(C), MAJ, 'music_box', vel=.5, gain=1.0); chords(160.4, 166, 100, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
