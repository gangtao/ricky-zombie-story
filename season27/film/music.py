# Original score for "The Hulkbuster Showdown" (season 27): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 248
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
# 1: the clash begins
scene(0, P_(2), 126, NOTE(D), MAJ, 'bounce', 'banjo'); drone(P_(1), T['zoom'], 31, .3); chord_hit(3.8, NOTE(D), .8)
chords(P_(2) + .2, T['zoom'] - .2, 132, NOTE(E), MIN, 'pizz', 1.0); chord_hit(T['zoom'], NOTE(E), 1.2)
scene(T['zoom'] + .3, T['pow'] - .3, 164, NOTE(E), MIN, 'bounce', 'banjo'); chords(T['zoom'] + .3, T['pow'] - .3, 164, NOTE(E), MIN, 'strum', .5); chord_hit(T['pow'], NOTE(E), 1.4)
scene(T['pow'] + .5, T['rip'] - .3, 144, NOTE(G), MAJ, 'bounce', 'banjo'); chord_hit(T['rip'], NOTE(G), 1.2)
chords(T['rip'] + .4, T['split'] - .3, 132, NOTE(G), MIN, 'pizz', 1.0); chord_hit(T['split'], NOTE(G), 1.4); scene(T['split'] + .5, P_(7), 148, NOTE(G), MAJ, 'strum', 'banjo', cg=.6)
# 2: the three cores
drone(P_(7), T['grab'], 34, .4); chords(P_(7) + .2, T['zap'] - .2, 104, NOTE(A), MIN, 'pizz', 1.0); chord_hit(T['zap'], NOTE(A) - 12, 1.2, (0, 6, 12)); scene(T['zap'] + .5, T['grab'], 112, NOTE(A), MIN, 'pizz', 'kalimba', gain=.5)
chords(T['grab'], T['full'] - .2, 126, NOTE(C), MAJ, 'harp', 1.0); chord_hit(T['full'], NOTE(C), 1.4); scene(T['full'] + .5, T['forge'], 132, NOTE(C), MAJ, 'strum', 'banjo', cg=.6)
scene(T['forge'], T['crack'] - .3, 140, NOTE(C), MIN, 'pizz', 'banjo'); chord_hit(T['forged'], NOTE(C), 1.0); chord_hit(T['crack'], NOTE(C) - 12, 1.4); scene(T['crack'] + .6, T['fold'] + .5, 120, NOTE(C), MAJ, 'harp', 'kalimba')
scene(T['fold'] + .6, T['hitb'] - .1, 156, NOTE(D), MIN, 'pizz', 'banjo'); chords(T['curve'], T['hitb'] - .1, 156, NOTE(D), MIN, 'strum', .5); chord_hit(T['hitb'], NOTE(D), 1.4)
scene(T['hitb'] + .5, T['throw'], 138, NOTE(D), MAJ, 'bounce', 'banjo'); chords(T['throw'], T['smash'] - .1, 160, NOTE(D), MIN, 'strum', .9); chord_hit(T['smash'], NOTE(D), 1.3); scene(T['smash'] + .4, P_(14), 144, NOTE(D), MAJ, 'bounce', 'banjo')
drone(P_(14), P_(15), 31, .42); chords(P_(14) + .2, P_(15), 126, NOTE(E), MIN, 'pizz', 1.1); [chord_hit(T[k], NOTE(E) - 12 + 3 * i, 1.2, (0, 6, 12)) for i, k in enumerate(['c1', 'c2'])]
chords(P_(15) + .1, T['mid'] - .2, 104, NOTE(F), MAJ, 'harp', .9); chord_hit(T['mid'], NOTE(F), 1.4); scene(T['mid'] + .5, P_(16), 112, NOTE(F), MAJ, 'harp', 'music_box', gain=.8)
scene(P_(16), T['fly'], 152, NOTE(F), MIN, 'pizz', 'banjo'); chords(P_(16) + .1, T['fly'] - .1, 152, NOTE(F), MIN, 'strum', .4)
chords(T['fly'], T['dance'] - .2, 120, NOTE(A), MIN, 'pizz', 1.1); chord_hit(T['dance'], NOTE(A), 1.3)
# the disco
scene(T['dance'] + .1, T['stop'] - .05, 143, NOTE(A), MAJ, 'bounce', 'banjo', gain=.6, cg=1.0); chords(T['dance'] + .1, T['stop'] - .05, 143, NOTE(A), MAJ, 'strum', .7); chord_hit(T['stop'], NOTE(A) - 12, 1.3)
# 3: the final blow
drone(P_(19), T['b'][0], 29, .4); chords(P_(19) + .2, T['b'][0], 132, NOTE(E), MIN, 'pizz', 1.1); chord_hit(T['aura'], NOTE(E), 1.1)
scene(T['b'][0], T['homing'], 166, NOTE(E), MIN, 'bounce', 'banjo'); chords(T['b'][0], T['homing'], 166, NOTE(E), MIN, 'strum', .5); chords(T['homing'], T['boom'] - .1, 150, NOTE(E), MIN, 'pizz', 1.2); chord_hit(T['boom'], NOTE(E) - 12, 1.5)
scene(T['boom'] + .7, T['destroy'] - .2, 144, NOTE(G), MIN, 'pizz', 'banjo'); chord_hit(T['destroy'], NOTE(G), 1.5); scene(T['destroy'] + .7, T['gadget'] - .3, 148, NOTE(G), MAJ, 'bounce', 'banjo')
chords(T['gadget'] - .2, T['strip'] - .2, 116, NOTE(G), MIN, 'pizz', 1.1); chord_hit(T['strip'], NOTE(G), 1.4); scene(T['strip'] + .7, T['key'] - .2, 104, NOTE(C), MAJ, 'pizz', 'kalimba', gain=.65)
chord_hit(T['key'], NOTE(C), 1.0); chord_hit(T['champ'], NOTE(C), 1.4); scene(T['champ'] + .4, T['kick'] - .1, 138, NOTE(C), MAJ, 'strum', 'banjo', cg=.7); chord_hit(T['kick'], NOTE(C), 1.2); chord_hit(T['gone'], NOTE(C) - 12, 1.2); scene(T['gone'] + .5, P_(26), 144, NOTE(C), MAJ, 'bounce', 'banjo')
# 4: the spa
scene(P_(26), P_(27), 132, NOTE(F), MAJ, 'bounce', 'banjo'); scene(P_(27), P_(28), 100, NOTE(F), MAJ, 'harp', 'kalimba', gain=.6); scene(P_(28), T['movie'] - .3, 92, NOTE(F), MAJ, 'harp', 'music_box', gain=.8)
# 5: the broadcast
scene(T['movie'] - .2, T['news'] - .3, 126, NOTE(D), MAJ, 'strum', 'music_box', gain=.8, cg=.7); chord_hit(T['news'], NOTE(D), 1.1); chords(T['news'] + .3, T['defeat'] - .2, 138, NOTE(D), MAJ, 'pizz', 1.1); chord_hit(T['defeat'], NOTE(D), 1.4)
scene(T['defeat'] + .4, T['end'], 144, NOTE(G), MAJ, 'bounce', 'banjo'); chord_hit(T['cheer'], NOTE(G), 1.2)
chords(T['end'], DUR, 96, NOTE(G), MAJ, 'box', .9); melody(T['end'], DUR, 96, NOTE(G), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
