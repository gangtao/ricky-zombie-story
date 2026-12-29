# Original score for "The Abandoned Mansion" (season 35): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 302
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

# 1: the weirdest chill day
PEN = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]
scene(0, 8.0, 116, NOTE(C), MAJ, 'strum', 'banjo', cg=.7); chords(8.2, T['weird'] - .2, 78, NOTE(F), MAJ, 'box', 1.0); melody(8.4, T['weird'] - .3, 78, NOTE(F), MAJ, 'kalimba', vel=.45, gain=.6); chord_hit(T['weird'], NOTE(F) - 12, 1.4, (0, 6, 12)); chords(T['weird'] + .7, P_(3) - .1, 96, NOTE(F), MIN, 'pizz', 1.1)
scene(P_(3), T['noone'] - .1, 108, NOTE(F), PEN, 'harp', 'kalimba'); drone(T['noone'], P_(4), 33, .3); chords(T['noone'] + .1, P_(4) - .1, 74, NOTE(F), MIN, 'pizz', 1.0)
# 2: the mansion from the future
scene(P_(4), P_(5) - .1, 122, NOTE(D), PEN, 'harp', 'kalimba', cg=1); scene(P_(5), P_(6) - .1, 140, NOTE(D), MAJ, 'bounce', 'banjo'); chords(P_(6), P_(7) - .1, 96, NOTE(D), PEN, 'harp', 1.1); melody(P_(6) + .3, P_(7), 96, NOTE(D), PEN, 'music_box', vel=.45, gain=.6)
drone(P_(7), T['secret'] + .6, 31, .35); chord_hit(T['secret'] + .8, NOTE(D), 1.6, (0, 4, 7, 12, 16)); scene(T['full'], P_(9) - .1, 132, NOTE(D), MAJ, 'bounce', 'banjo'); chord_hit(T['pop'], NOTE(D), 1.2, (0, 6, 12)); chords(T['pop'] + .5, T['act'], 118, NOTE(D), MIN, 'pizz', 1.1); drone(T['act'], T['portal'], 29, .4); chords(T['act'], T['portal'] - .1, 164, NOTE(D), MIN, 'strum', .75)
chord_hit(T['portal'], NOTE(D) - 12, 1.7, (0, 7, 12, 16)); chords(T['portal'] + .6, T['strong'] - .1, 112, NOTE(D), MAJ, 'harp', 1.0); chord_hit(T['strong'], NOTE(D), 1.6, (0, 7, 12, 16)); scene(T['strong'] + .5, P_(12) - .1, 142, NOTE(D), MAJ, 'strum', 'banjo', cg=.7)
# 3: the story of every server
scene(P_(12), T['bad'] - .1, 92, NOTE(A), MIN, 'harp', 'kalimba'); drone(T['bad'], P_(14), 28, .4); chord_hit(T['bad'], NOTE(A) - 12, 1.5, (0, 6, 12)); chords(T['gone'] + .3, P_(14) - .1, 66, NOTE(A), MIN, 'box', 1.0)
scene(P_(14), P_(15) - .1, 112, NOTE(A), MAJ, 'pizz', 'kalimba'); chords(P_(15), T['weapon'] - .1, 136, NOTE(A), MIN, 'strum', .7); chord_hit(T['weapon'], NOTE(A) - 12, 1.8, (0, 7, 12, 16)); chords(T['weapon'] + .7, P_(16) - .1, 104, NOTE(A), MAJ, 'harp', 1.1); scene(P_(16), P_(17) - .1, 146, NOTE(A), MAJ, 'strum', 'banjo', cg=.75)
# 4: find your season
scene(P_(17), P_(18) - .1, 112, NOTE(G), MAJ, 'pizz', 'banjo'); chords(P_(18), T['no'] - .1, 76, NOTE(G), MAJ, 'box', 1.1); chord_hit(T['no'], NOTE(G) - 12, 1.3, (0, 6, 12)); scene(T['no'] + .5, P_(19) - .1, 116, NOTE(G), MAJ, 'pizz', 'banjo'); scene(P_(19), T['zombie'] - .1, 164, NOTE(G), MAJ, 'bounce', 'banjo'); chord_hit(T['zombie'], NOTE(G), 1.5, (0, 7, 12, 16)); scene(T['zombie'] + .5, P_(20) - .1, 138, NOTE(G), MAJ, 'strum', 'banjo', cg=.7)
scene(P_(20), T['plunge'] - .2, 104, NOTE(C), PEN, 'harp', 'kalimba'); chords(T['plunge'], P_(21) - .1, 80, NOTE(C), MIN, 'box', 1.1); drone(P_(21), T['pull'], 33, .35); chord_hit(T['pull'] + .15, NOTE(C), 1.8, (0, 7, 12, 16)); chords(T['used'], T['room'] - .1, 126, NOTE(C), MAJ, 'harp', 1.0)
scene(T['room'], P_(22) - .1, 126, NOTE(C), MAJ, 'harp', 'kalimba'); scene(P_(22), P_(23) - .1, 140, NOTE(C), MAJ, 'strum', 'banjo', cg=.75); chord_hit(T['power'], NOTE(C) - 12, 2, (0, 7, 12, 16, 19)); scene(T['power'] + .7, P_(24) - .1, 144, NOTE(C), MAJ, 'strum', 'banjo', cg=.75)
# 5: handle the power
chords(P_(24), P_(25) - .1, 92, NOTE(E), MIN, 'pizz', 1.2); chords(P_(25), T['jout'], 124, NOTE(E), MIN, 'pizz', 1.1); chords(T['jout'], T['jdmg'] - .05, 184, NOTE(E), MIN, 'strum', .85); chord_hit(T['jdmg'], NOTE(E) - 12, 1.9, (0, 6, 12)); chords(T['jdmg'] + .8, P_(26) - .1, 84, NOTE(E), MIN, 'pizz', 1.1)
for i, r in ((26, E), (27, F), (28, G)): chords(P_(i), P_(i + 1) - .7, 132 + (i - 26) * 8, NOTE(r), MIN, 'strum', .7); chord_hit(P_(i + 1) - .5, NOTE(r) - 12, 1.4, (0, 6, 12)); drone(P_(i) + 1.2, P_(i + 1) - .5, 29 + (i - 26) * 2, .25)
chords(P_(29), P_(30) - .1, 108, NOTE(A), MIN, 'pizz', 1.2); drone(P_(29), P_(30), 33, .35); chords(P_(30), T['stronger'] - .1, 70, NOTE(A), MAJ, 'box', 1.1); melody(P_(30) + .4, T['stronger'] - .2, 70, NOTE(A), MAJ, 'music_box', vel=.45, gain=.6)
scene(T['stronger'], T['his2'] - .1, 156, NOTE(A), MIN, 'strum', 'banjo', cg=.75); chord_hit(T['his2'], NOTE(A) - 12, 2, (0, 7, 12, 16, 19)); scene(T['his2'] + .6, P_(32) - .1, 146, NOTE(A), MAJ, 'strum', 'banjo', cg=.75); chords(P_(32), T['send'] - .1, 172, NOTE(D), MIN, 'strum', .8); chord_hit(T['wall'], NOTE(D) - 12, 1.9, (0, 6, 12)); scene(T['wall'] + .8, P_(33) - .1, 128, NOTE(D), MAJ, 'bounce', 'banjo')
# 6: the strongest main character
scene(P_(33), T['than'] - .1, 90, NOTE(C), PEN, 'harp', 'kalimba'); chord_hit(T['than'], NOTE(C) - 12, 1.8, (0, 7, 12, 16)); chords(T['than'] + .6, P_(34) - .1, 120, NOTE(C), MAJ, 'harp', 1.1); scene(P_(34), P_(35) - .1, 150, NOTE(C), MAJ, 'strum', 'banjo', cg=.75)
drone(P_(35), T['blast'], 33, .4); chords(P_(35), T['blast'] - .1, 100, NOTE(A), MIN, 'pizz', 1.2); chord_hit(T['blast'], NOTE(A) - 12, 2.1, (0, 7, 12, 16, 19)); scene(T['blast'] + 1, P_(36) - .1, 152, NOTE(C), MAJ, 'strum', 'banjo', cg=.75)
scene(P_(36), T['end'], 112, NOTE(C), MAJ, 'strum', 'banjo', cg=.65); chords(T['end'], DUR, 92, NOTE(C), MAJ, 'box', .9); melody(T['end'], DUR, 92, NOTE(C), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
