# Original score for "The Secret Zombie Operation": one little tune, re-dressed for each chapter's mood.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 150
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

C, A, F, G, D = 0, -3, 5, 7, 2
# 0–10 intro: music box tune, gentle
melody(0.2, 10, 96, NOTE(C), MAJ, 'music_box', vel=.5, gain=.55); chords(0.2, 10, 96, NOTE(C), MAJ, 'box', .7)
# 10–25 sneaking: A minor tiptoe pizzicato + kalimba
chords(10, 25, 104, NOTE(A), MIN, 'pizz'); melody(12.3, 25, 104, NOTE(A), MIN, 'kalimba', vel=.5, stacc=.4, gain=.5)
# 25–45 horse & orange: bouncy C major
chords(25, 45, 118, NOTE(C), MAJ, 'bounce', .8); melody(27.0, 45, 118, NOTE(C), MAJ, 'kalimba', vel=.55, gain=.45)
# 45–61 motorcycle: faster bounce in F, cut dead at the bonk
chords(45, 60.9, 132, NOTE(F), MAJ, 'bounce', .85); melody(45, 60.9, 132, NOTE(F), MAJ, 'banjo', vel=.5, gain=.35)
# 62.2–75 zombie cow: mischievous minor pizz
chords(62.2, 75, 108, NOTE(D), MIN, 'pizz'); melody(64.4, 75, 108, NOTE(D), MIN, 'kalimba', vel=.5, stacc=.4, gain=.45)
# 75–85 submarine: dreamy harp
chords(75, 85, 84, NOTE(G), MAJ, 'harp', .8); melody(76.8, 85, 84, NOTE(G), MAJ, 'music_box', vel=.45, gain=.35)
# 88–90.6 power: tension drone (cut at the flash), silence in the ghost town
drone(88, 90.6, 55, .2)
# 98–105 vacuum: bouncy major again
chords(98, 105, 124, NOTE(C), MAJ, 'bounce', .8); melody(98.6, 105, 124, NOTE(C), MAJ, 'kalimba', vel=.55, gain=.45)
# 105–111 ravagers: low drone + heartbeat
drone(105, 111.2, 41, .16)
for k in range(8): add(buf, thump(.9, 55), 105.6 + k * .7, .3, 0)
# 111–131.4 heroic: strummed guitar + banjo melody up high, in G
chords(111, 131.4, 120, NOTE(G), MAJ, 'strum', .7); melody(113, 131.4, 120, NOTE(G), MAJ, 'banjo', vel=.6, gain=.4)
# 131.4 victory chord
for n, v in [(NOTE(G) - 12, .9), (NOTE(G) - 5, .7), (NOTE(G), .7), (NOTE(G) + 4, .7), (NOTE(G) + 7, .7)]: add(buf, P.pluck('acoustic_guitar', n, 3.5, vel=v), 131.45, .6, 0)
# 136–150 lullaby: music box, slow
melody(137.0, 150, 76, NOTE(C), MAJ, 'music_box', vel=.5, gain=1.1); chords(137.0, 150, 76, NOTE(C), MAJ, 'box', 1.1)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
