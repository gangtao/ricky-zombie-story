# Original score for "The Three Owners and the Hacker Patrol" (season 3): one little tune, re-dressed for each chapter's mood.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 121
buf = np.zeros((int(DUR * SR), 2))
NOTE = lambda n: 60 + n   # semitone offset from C4

# the tune: (scale degree in major, beats); degrees 1..8 (+ 9, 10 for above the octave)
MAJ = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16]
MIN = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15]
TUNE = [(5, 1), (3, .5), (5, .5), (8, 1), (6, 1), (5, 1), (3, .5), (1, .5), (2, 2),
        (4, 1), (6, .5), (8, .5), (6, 1), (5, 1), (4, .5), (3, .5), (2, .5), (7, .5), (8, 2)]
CHORDS = [(1, 4), (6, 4), (4, 4), (5, 4)]   # I vi IV V, beats each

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
            if style == 'pizz':     # tiptoe: bass on 1 and 3, short
                for k in range(0, b, 2): add(buf, P.pluck('upright_bass_pizz', r - 24 + (7 if k == 2 else 0), .35, vel=.7), t + k * beat, .9 * gain, -.1)
            elif style == 'bounce':  # oom-pah: bass on beats, banjo chord on offbeats
                for k in range(b):
                    add(buf, P.pluck('upright_bass_pizz', r - 24 + (7 if k % 2 else 0), .5, vel=.75), t + k * beat, .9 * gain, -.1)
                    add(buf, P.strum('banjo', [n - 12 for n in tri], .4, vel=.45), t + (k + .5) * beat, .45 * gain, .25)
            elif style == 'strum':   # heroic: driving guitar strums
                for k in range(b * 2):
                    add(buf, P.strum('acoustic_guitar', [r - 12] + tri, .5, vel=.7 if k % 2 == 0 else .45, up=k % 2 == 1), t + k * beat / 2, .55 * gain, .2)
                add(buf, P.pluck('upright_bass_pizz', r - 24, 1.2, vel=.85), t, 1.0 * gain, -.1)
            elif style == 'harp':    # dreamy arpeggio
                arp = tri + [tri[0] + 12, tri[1] + 12, tri[2]]
                for k in range(b * 2): add(buf, P.pluck('harp', arp[k % len(arp)], 2.0, vel=.45), t + k * beat / 2, .5 * gain, (k % 3 - 1) * .3)
            elif style == 'box':     # lullaby: soft low notes
                add(buf, P.pluck('harp', r - 12, 3.0, vel=.4), t, .5 * gain, -.1); add(buf, P.pluck('harp', tri[2] - 12, 2.5, vel=.3), t + 2 * beat, .4 * gain, .1)
            t += b * beat

def drone(t0, t1, f=55, gain=.25):   # low tension pad (filtered saw)
    d = t1 - t0; tt = np.arange(int(d * SR)) / SR
    x = lp(((tt * f) % 1 - .5) + ((tt * f * 1.007) % 1 - .5), 300) * np.minimum(1, tt / 1.5) * np.minimum(1, (d - tt) / 1.0)
    add(buf, norm(x) * gain, t0, 1, 0)

C, A, F, G, D, E = 0, -3, 5, 7, 2, 4
def chord_hit(t, root, gain=.5, extra=(0, 7, 12, 16)):
    for k, n in enumerate(extra): add(buf, P.pluck('acoustic_guitar', root - 12 + n, 3.2, vel=.75 if k == 0 else .6), t + k * .02, gain, 0)
# 0–8 intro: music box
melody(0.2, 8, 96, NOTE(C), MAJ, 'music_box', vel=.5, gain=.55); chords(0.2, 8, 96, NOTE(C), MAJ, 'box', .7)
# 8–19 the contest: bouncy game-show C
chords(8, 19, 120, NOTE(C), MAJ, 'bounce', .8); melody(8.6, 19, 120, NOTE(C), MAJ, 'kalimba', vel=.55, gain=.42)
# 19–24.8 be nice: harp
chords(19, 24.8, 96, NOTE(F), MAJ, 'harp', .8)
# 24.8–31.4 sword armory: heroic G strum
chords(24.8, 31.4, 126, NOTE(G), MAJ, 'strum', .7); melody(26.0, 31.4, 126, NOTE(G), MAJ, 'banjo', vel=.6, gain=.38)
# 31.4–37.8 Bob's pile falls / zero points: slow sad pizz in A minor
chords(31.6, 37.8, 72, NOTE(A), MIN, 'pizz', .8); melody(32.4, 37.8, 72, NOTE(A), MIN, 'kalimba', vel=.4, stacc=.5, gain=.35)
# 37.8–49.6 the final challenge: tiptoe D minor, then rising strum as the tower grows
chords(37.8, 45.6, 104, NOTE(D), MIN, 'pizz', .8); melody(42.2, 45.6, 104, NOTE(D), MIN, 'kalimba', vel=.5, stacc=.4, gain=.4)
chords(45.6, 49.6, 132, NOTE(G), MAJ, 'strum', .6)
# 49.6–57.9 most beautiful thing / new owner
chord_hit(49.6, NOTE(C), .55); chords(50.2, 57.9, 120, NOTE(C), MAJ, 'strum', .65); melody(50.4, 57.9, 120, NOTE(C), MAJ, 'banjo', vel=.6, gain=.4)
chord_hit(55.25, NOTE(G), .5)
# 57.9–66.4 three owners: majestic harp + music box tune
chords(57.9, 66.4, 88, NOTE(F), MAJ, 'harp', .8); melody(58.2, 63.0, 88, NOTE(F), MAJ, 'music_box', vel=.45, gain=.5)
drone(63.0, 66.6, 46, .12)
# 66.4–77.2 hacker patrol: mysterious E minor pizz + drone; alarm sting; ban hit
chords(66.4, 74.3, 108, NOTE(E), MIN, 'pizz', .8); drone(66.4, 74.4, 41, .16)
chord_hit(74.4, NOTE(E) - 12, .45, (0, 7, 12, 15)); chords(75.0, 77.2, 100, NOTE(C), MAJ, 'harp', .6)
# 77.2–89.8 questioning Spider-Man: tiptoe D minor
chords(77.2, 89.8, 96, NOTE(D), MIN, 'pizz', .8); melody(78.0, 89.8, 96, NOTE(D), MIN, 'kalimba', vel=.45, stacc=.4, gain=.38); drone(82.7, 89.8, 36, .12)
# 89.8–93.4 the close check: drone + silence
drone(89.8, 93.5, 33, .2)
# 93.6–98 false alarm: relieved harp
chord_hit(93.6, NOTE(C), .45); chords(94.0, 98.0, 100, NOTE(C), MAJ, 'harp', .8)
# 98–103.2 the last hacker
chords(98.0, 101.6, 112, NOTE(A), MIN, 'pizz', .8); drone(98.0, 101.6, 41, .15); chord_hit(101.6, NOTE(A) - 12, .45, (0, 7, 12, 15))
# 103.2–112.3 safe and celebration: heroic then bouncy party
chord_hit(103.6, NOTE(G), .5); chords(104.0, 107.6, 120, NOTE(G), MAJ, 'strum', .6)
chords(107.6, 112.6, 132, NOTE(C), MAJ, 'bounce', .85); melody(107.7, 112.6, 132, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
# goodbye
melody(112.6, 121, 84, NOTE(C), MAJ, 'music_box', vel=.5, gain=1.0); chords(112.6, 121, 84, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
