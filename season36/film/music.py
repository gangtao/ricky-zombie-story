# Original score for "The Christmas Hulkbuster" (season 36): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 301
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

L = {l.split("'")[1]: float(l.split('t:')[1].split('}')[0]) for l in open(os.path.join(HERE, 'story.js')) if l.strip().startswith("{ id: 'v")}
P_ = lambda i: L['v%02d' % i] - .7
def scene(a, b, bpm, root, scale, style, inst, vel=.55, gain=.42, cg=.85):
    chords(a + .2, b - .2, bpm, root, scale, style, cg); melody(a + .4, b - .4, bpm, root, scale, inst, vel=vel, gain=gain)

import json as _j, re as _r
T = _j.loads(_r.search(r'export const T = (\{.*?\n\});', open(os.path.join(HERE, 'story.js')).read(), _r.S).group(1))

# 1: the day after Christmas
PEN = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]
sc = scene; hit = lambda k, r, g=1.6, x=(0, 7, 12, 16): chord_hit(T[k], NOTE(r) - 12, g, x); BAD = (0, 6, 12)
sc(0, 8.2, 124, NOTE(C), MAJ, 'strum', 'music_box', cg=.7, gain=.55); sc(8.4, P_(3) - .1, 132, NOTE(C), MAJ, 'bounce', 'music_box', gain=.55); chords(P_(3), P_(4) - .1, 76, NOTE(F), MAJ, 'box', 1.1); melody(P_(3) + .3, P_(4) - .3, 76, NOTE(F), MAJ, 'kalimba', vel=.45, gain=.6)
drone(P_(4), T['anti'], 33, .35); chords(P_(4), T['anti'] - .1, 100, NOTE(F), MIN, 'pizz', 1.1); hit('anti', F); sc(T['anti'] + .5, P_(5) - .1, 138, NOTE(F), MIN, 'bounce', 'banjo'); sc(P_(5), T['same'] - .1, 112, NOTE(F), PEN, 'pizz', 'kalimba'); hit('same', F, 1.2); sc(T['same'] + .4, P_(6) - .1, 126, NOTE(F), MAJ, 'bounce', 'banjo')
# 2: the good side grows
sc(P_(6), P_(7) - .1, 118, NOTE(D), MAJ, 'pizz', 'music_box'); sc(P_(7), T['king'] - .1, 136, NOTE(D), MIN, 'bounce', 'banjo'); hit('king', D); chords(T['king'] + .5, P_(8) - .1, 120, NOTE(D), MIN, 'strum', .7); sc(P_(8), P_(9) - .1, 120, NOTE(D), MAJ, 'harp', 'kalimba')
# 3: the double Hulkbuster
sc(P_(9), P_(10) - .1, 144, NOTE(G), MAJ, 'strum', 'banjo', cg=.7); chords(P_(10), T['dbl'] - .1, 156, NOTE(G), MIN, 'strum', .7); hit('dbl', G, 1.9); drone(T['dbl'], P_(11), 31, .4); sc(P_(11), T['atk'] - .1, 148, NOTE(G), MAJ, 'bounce', 'banjo'); hit('atk', G, 1.8); chords(T['atk'] + .4, P_(12) - .1, 170, NOTE(G), MIN, 'strum', .75)
chords(P_(12), P_(13) - .1, 104, NOTE(A), MAJ, 'harp', 1.1); melody(P_(12) + .3, P_(13) - .3, 104, NOTE(A), MAJ, 'kalimba', vel=.5, gain=.5); chords(P_(13), T['stab'] - .1, 160, NOTE(A), MIN, 'strum', .75); hit('stab', A, 2); drone(T['stab'] + .5, T['core'], 28, .35); chords(T['stab'] + .9, T['core'] - .1, 92, NOTE(A), MIN, 'pizz', 1.1); hit('core', A); chords(T['core'] + .4, T['bed'] - .1, 152, NOTE(A), MIN, 'strum', .75)
sc(T['bed'] - .05, T['fall'] - .8, 96, NOTE(F), PEN, 'harp', 'kalimba'); drone(T['fall'] - .7, T['almost'], 27, .4); chords(T['fall'] - .7, T['almost'] - .1, 180, NOTE(F), MIN, 'pizz', 1.1); hit('almost', F, 1.4, BAD)
# 4: every pet joins in
sc(136.2, T['webs'] - .4, 148, NOTE(C), MAJ, 'strum', 'banjo', cg=.75); sc(T['webs'] - .3, T['out'] - .1, 126, NOTE(C), PEN, 'pizz', 'kalimba'); hit('out', C, 1.9, BAD); chords(T['out'] + .7, T['bonk'][0] - .8, 110, NOTE(C), MIN, 'pizz', 1.1); sc(T['bonk'][0] - .7, 168.9, 152, NOTE(C), MAJ, 'bounce', 'banjo')
# 5: Ricky's turn
drone(168.9, T['blast'] - 2.5, 33, .3); chords(169, T['mc'] - .1, 84, NOTE(E), MIN, 'pizz', 1.2); chords(T['mc'], T['blast'] - 3, 112, NOTE(E), MIN, 'pizz', 1.1); chords(T['blast'] - 2.9, T['blast'] - .1, 156, NOTE(E), MAJ, 'harp', 1.1); hit('blast', E, 2); chords(T['blast'] + .7, T['venom'] - .1, 132, NOTE(E), MAJ, 'strum', .75)
hit('venom', E, 1.5); chords(T['venom'] + .5, T['vthrow'] - .1, 136, NOTE(E), MIN, 'strum', .75); sc(T['vthrow'], T['err'][0] - .1, 158, NOTE(F), MAJ, 'bounce', 'banjo'); [chord_hit(x, NOTE(F) - 12, 1.2, BAD) for x in T['err']]
chords(T['err'][2] + .5, T['hit'] - .1, 140, NOTE(G), MIN, 'pizz', 1.2); hit('hit', G, 2); sc(T['hit'] + .8, 221.5, 134, NOTE(G), MAJ, 'bounce', 'banjo')
# 6: the unmatched champion
chords(221.6, T['champ'] - .1, 120, NOTE(A), MAJ, 'harp', 1.1); hit('champ', A, 2, (0, 7, 12, 16, 19)); sc(T['champ'] + .5, T['absorb'] - .1, 146, NOTE(A), MAJ, 'strum', 'banjo', cg=.75); drone(T['absorb'], T['circ'], 33, .3); chords(T['absorb'], T['circ'] - .1, 126, NOTE(A), MAJ, 'harp', 1.1)
chords(T['circ'], T['best'] - .1, 164, NOTE(A), MAJ, 'strum', .75); hit('best', A, 1.4); sc(T['best'] + .4, T['blow'] - 1, 172, NOTE(A), MAJ, 'strum', 'banjo', cg=.75); hit('blow', A, 2.1); hit('snap', D, 1.4, BAD); drone(T['snap'], T['boom'], 37, .4); chords(T['snap'] + .4, T['boom'] - .1, 184, NOTE(D), MIN, 'pizz', 1.1); chord_hit(T['boom'], NOTE(D) - 12, 2.2, (0, 7, 12, 16, 19))
sc(T['did'] - 1.4, 270.4, 144, NOTE(D), MAJ, 'strum', 'music_box', cg=.75, gain=.6)
# 7: into the wild
sc(270.5, T['leave'] - 1, 100, NOTE(C), PEN, 'harp', 'kalimba'); sc(T['leave'] - .9, 294, 116, NOTE(C), MAJ, 'strum', 'banjo', cg=.65); chords(294.1, DUR, 92, NOTE(C), MAJ, 'box', .9); melody(294.1, DUR, 92, NOTE(C), MAJ, 'music_box', vel=.45, gain=.85)

# a little quieter under three lines, so the words stay clear
for a, b in ((60.9, 67.1), (255.5, 260.9), (265, 268.2)):
    tt = np.arange(len(buf)) / SR; buf *= (1 - .35 * np.clip(np.minimum((tt - a) / .3 + 1, (b - tt) / .3 + 1), 0, 1))[:, None]

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
