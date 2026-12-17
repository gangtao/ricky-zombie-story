# Original score for "The Server Showdown" (season 4): one little tune, re-dressed for each chapter's mood.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 108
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
# 8–21.4 the final clash, Ricky's team: heroic D minor drone then G strum
drone(8, 12.4, 36, .16); chords(8, 12.4, 100, NOTE(D), MIN, 'pizz', .8)
chords(12.4, 17.8, 120, NOTE(G), MAJ, 'strum', .6); melody(12.6, 17.8, 120, NOTE(G), MAJ, 'banjo', vel=.55, gain=.36)
chords(17.8, 21.3, 96, NOTE(F), MAJ, 'harp', .7)
# 21.4–26.4 the first sword
drone(21.3, 22.5, 41, .14); chord_hit(22.55, NOTE(G), .55); chords(23.0, 26.4, 132, NOTE(G), MAJ, 'strum', .65)
# 26.4–36.8 gates open, four owners march: menacing E minor pizz; confident bounce
drone(26.4, 33.5, 41, .18); chords(26.4, 33.4, 100, NOTE(E), MIN, 'pizz', .9)
chords(33.5, 36.8, 120, NOTE(C), MAJ, 'bounce', .7); melody(33.6, 36.8, 120, NOTE(C), MAJ, 'kalimba', vel=.5, gain=.38)
# 36.8–44.4 more owners: stings, then showdown A minor strum
for k, tt in enumerate((37.9, 38.9, 39.9)): chord_hit(tt, NOTE(E) - 12 + k * 2, .4, (0, 7, 12, 15))
chords(40.6, 44.4, 126, NOTE(A), MIN, 'strum', .6); drone(40.4, 44.4, 36, .14)
# 44.4–59 battle: driving strum + banjo tune, faster
chords(44.4, 59.0, 138, NOTE(A), MIN, 'strum', .65); melody(44.8, 53.6, 138, NOTE(A), MIN, 'banjo', vel=.6, gain=.38)
melody(53.6, 59.0, 138, NOTE(C), MAJ, 'banjo', vel=.6, gain=.38)
# 59–63 zero casualties: big C
chord_hit(59.4, NOTE(C), .55); chords(59.6, 63.2, 120, NOTE(C), MAJ, 'bounce', .8); melody(59.7, 63.2, 120, NOTE(C), MAJ, 'kalimba', vel=.55, gain=.4)
# 63.2–69 retreat: comic tiptoe pizz
chords(63.2, 68.6, 132, NOTE(D), MIN, 'pizz', .8); melody(63.4, 68.4, 132, NOTE(D), MIN, 'kalimba', vel=.45, stacc=.4, gain=.36)
# 68.8–80 spotted / lift: mystery drone then rising strums
drone(68.8, 73.2, 33, .18); chords(69.0, 73.0, 92, NOTE(E), MIN, 'pizz', .7)
chords(73.2, 76.2, 112, NOTE(A), MIN, 'pizz', .8)
chords(76.2, 80.0, 120, NOTE(D), MIN, 'strum', .55); drone(76.2, 81.3, 36, .2)
# 81.3 slam and the soul shovel
chord_hit(81.3, NOTE(D) - 12, .6, (0, 7, 12, 15)); drone(83.0, 86.4, 41, .2)
chord_hit(84.6, NOTE(G), .55); chords(85.0, 90.6, 100, NOTE(G), MAJ, 'harp', .8)
melody(86.4, 90.6, 100, NOTE(G), MAJ, 'music_box', vel=.5, gain=.45)
# sealed, victory, party
chord_hit(91.6, NOTE(C), .5); chords(92.0, 94.0, 120, NOTE(C), MAJ, 'strum', .6)
chords(94.0, 99.6, 132, NOTE(C), MAJ, 'bounce', .85); melody(94.1, 99.6, 132, NOTE(C), MAJ, 'banjo', vel=.6, gain=.42)
# goodbye
melody(99.6, 108, 84, NOTE(C), MAJ, 'music_box', vel=.5, gain=1.0); chords(99.6, 108, 84, NOTE(C), MAJ, 'box', 1.0)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
