# Original score for "The Unmatched Champion" (season 26): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 207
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
# 1: the crowded server, the plan, the Nether
scene(0, P_(2), 126, NOTE(D), MAJ, 'bounce', 'banjo'); chord_hit(3.8, NOTE(D), .8)
scene(P_(2), P_(3), 138, NOTE(G), MAJ, 'bounce', 'banjo'); chord_hit(T['full'], NOTE(G), .9)
scene(P_(3), P_(4), 108, NOTE(A), MIN, 'pizz', 'kalimba', gain=.6)
chords(P_(4) + .2, T['perfect'] - .3, 116, NOTE(A), MIN, 'pizz', 1.0); chord_hit(T['perfect'], NOTE(C), 1.2)
drone(P_(5), P_(7), 33, .32); scene(P_(5), T['charge'] - .2, 132, NOTE(A), MIN, 'pizz', 'banjo'); scene(T['charge'], P_(6), 160, NOTE(A), MIN, 'bounce', 'banjo'); chords(T['charge'], P_(6), 160, NOTE(A), MIN, 'strum', .5)
scene(P_(6), T['fb'][0], 144, NOTE(A), MIN, 'pizz', 'banjo'); [chord_hit(x + .38, NOTE(A) - 12 + 3 * k, 1.1, (0, 7, 12)) for k, x in enumerate(T['fb'])]
chords(P_(7) + .2, T['merge'] + .6, 120, NOTE(C), MAJ, 'harp', .9); chord_hit(T['merge'] + .85, NOTE(C), 1.3); scene(T['merge'] + 1.2, P_(8), 138, NOTE(C), MAJ, 'strum', 'banjo', cg=.6)
# 2: the speed run
scene(P_(8), P_(9), 132, NOTE(G), MAJ, 'bounce', 'kalimba'); chord_hit(T['portal'], NOTE(G), .9)
scene(P_(9), T['grind'], 150, NOTE(G), MAJ, 'bounce', 'banjo'); scene(T['grind'], T['lvl'] - .1, 168, NOTE(E), MIN, 'pizz', 'banjo'); chords(T['grind'], T['lvl'] - .1, 168, NOTE(E), MIN, 'strum', .5); chord_hit(T['lvl'], NOTE(G), 1.3)
chords(P_(10) + .2, T['blink'] - .2, 120, NOTE(D), MAJ, 'pizz', 1.1); chord_hit(T['blink'], NOTE(D), 1.2); scene(T['blink'] + .4, P_(11), 152, NOTE(D), MAJ, 'strum', 'banjo', cg=.7)
# 3: Iron Man's revenge
drone(P_(11), P_(12), 29, .4); chord_hit(T['iron'] - .3, NOTE(E) - 12, 1.1, (0, 6, 12)); chords(T['iron'] + .3, T['hulk'], 124, NOTE(E), MIN, 'pizz', 1.1); chord_hit(T['hulk'] + .45, NOTE(E) - 12, 1.4, (0, 6, 12)); chords(T['hulk'] + 1, P_(12), 124, NOTE(E), MIN, 'pizz', 1.0)
scene(P_(12), P_(13), 154, NOTE(E), MIN, 'pizz', 'banjo'); chords(P_(12) + .2, P_(13) - .2, 154, NOTE(E), MIN, 'strum', .4)
scene(P_(13), T['all'] - .1, 160, NOTE(G), MIN, 'bounce', 'banjo'); chord_hit(T['all'], NOTE(G), 1.4); chords(T['all'] + .4, P_(14), 168, NOTE(G), MAJ, 'strum', .8)
scene(P_(14), T['melt'], 160, NOTE(G), MIN, 'pizz', 'banjo'); chord_hit(T['melt'], NOTE(G), 1.3); chords(T['melt'] + .4, T['flee'] - .3, 116, NOTE(G), MIN, 'pizz', 1.0); chord_hit(T['flee'], NOTE(G), 1.1); scene(T['flee'] + .4, P_(15), 148, NOTE(G), MAJ, 'bounce', 'banjo')
# 4: the Anti-CDO and infinite aura
scene(P_(15), T['higher'], 104, NOTE(F), MAJ, 'harp', 'music_box', gain=.7); chords(T['higher'], T['anti'] - .1, 132, NOTE(F), MAJ, 'pizz', 1.0); chord_hit(T['anti'], NOTE(F), 1.4); scene(T['anti'] + .4, P_(16), 126, NOTE(F), MAJ, 'strum', 'banjo', cg=.6)
scene(P_(16), P_(17), 80, NOTE(C), MAJ, 'harp', 'music_box', gain=.85); chords(P_(17) + .1, T['aura'] - .2, 112, NOTE(C), MAJ, 'harp', .9); chord_hit(T['aura'], NOTE(C), 1.4)
scene(T['aura'] + .3, T['drain'] - .1, 126, NOTE(C), MAJ, 'strum', 'banjo', cg=.6); drone(T['drain'], T['pop'], 34, .35); chords(T['drain'], T['pop'] - .1, 144, NOTE(C), MIN, 'pizz', 1.1); chord_hit(T['pop'], NOTE(C), 1.3); scene(T['pop'] + .4, P_(18), 140, NOTE(C), MAJ, 'bounce', 'banjo')
# 5: the titans and the sword
drone(P_(18), P_(20), 31, .42); chords(P_(18) + .2, T['wake'] - .4, 118, NOTE(A), MIN, 'pizz', 1.0); chord_hit(T['wake'] - .35, NOTE(A) - 12, 1.3, (0, 6, 12)); chords(T['wake'] + .2, P_(19), 126, NOTE(A), MIN, 'pizz', 1.1)
scene(P_(19), T['clash'], 138, NOTE(A), MIN, 'pizz', 'kalimba', gain=.5); scene(T['clash'], P_(20), 164, NOTE(A), MIN, 'bounce', 'banjo'); chords(T['clash'], P_(20) - .2, 164, NOTE(A), MIN, 'strum', .5)
scene(P_(20), T['sword'] - .2, 96, NOTE(D), MAJ, 'harp', 'music_box', gain=.75); drone(P_(20), T['sword'], 38, .2); chord_hit(T['sword'], NOTE(D), 1.4); scene(T['sword'] + .4, P_(21), 132, NOTE(D), MAJ, 'strum', 'banjo', cg=.6)
scene(P_(21), P_(22), 164, NOTE(D), MIN, 'bounce', 'banjo'); [chord_hit(x, NOTE(D) + [0, 3, 7][k], 1.1, (0, 7, 12)) for k, x in enumerate(T['slash'])]
drone(P_(22), T['swing'], 34, .4); chords(P_(22) + .1, T['swing'] - .2, 144, NOTE(D), MIN, 'pizz', 1.1); chord_hit(T['swing'] + .05, NOTE(D), 1.3); chord_hit(T['swing'] + .55, NOTE(D) - 12, 1.4); scene(T['swing'] + 1.4, P_(23), 144, NOTE(D), MAJ, 'bounce', 'banjo')
# 6: the champion
scene(P_(23), P_(24), 92, NOTE(G), MAJ, 'harp', 'music_box', gain=.85); chords(P_(24) + .1, T['crown'] - .2, 116, NOTE(G), MAJ, 'pizz', 1.0); chord_hit(T['crown'], NOTE(G), 1.4); scene(T['crown'] + .4, P_(25), 138, NOTE(G), MAJ, 'strum', 'banjo', cg=.7)
chords(P_(25) + .1, T['grow'] - .1, 132, NOTE(G), MAJ, 'pizz', 1.0); chord_hit(T['grow'], NOTE(G) + 2, 1.1); chord_hit(T['grow'] + 1.4, NOTE(G), 1.4); scene(T['grow'] + 1.8, P_(26), 144, NOTE(G), MAJ, 'bounce', 'banjo')
scene(P_(26), T['forever'], 126, NOTE(G), MAJ, 'strum', 'music_box', gain=.8, cg=.7); chord_hit(T['forever'], NOTE(G), 1.3); scene(T['forever'] + .3, T['end'], 138, NOTE(G), MAJ, 'bounce', 'banjo')
chords(T['end'], DUR, 96, NOTE(G), MAJ, 'box', .9); melody(T['end'], DUR, 96, NOTE(G), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
