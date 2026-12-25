# Original score for "The Hulkbuster Comes Back" (season 28): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 204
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

# 1: the party, then the crash
scene(0, T['boom'] - .5, 138, NOTE(D), MAJ, 'bounce', 'banjo'); chords(P_(2), T['boom'] - .5, 138, NOTE(D), MAJ, 'strum', .5); chord_hit(3.8, NOTE(D), .8); chord_hit(T['vic'], NOTE(D), 1.1)
chord_hit(T['boom'], NOTE(E) - 12, 1.5, (0, 6, 12)); drone(T['boom'] + .3, P_(5), 29, .42); chords(P_(4), P_(5), 116, NOTE(E), MIN, 'pizz', 1.1); chord_hit(T['own'], NOTE(E), 1.1, (0, 6, 12))
chords(P_(5) + .1, T['worthy'] - .2, 126, NOTE(C), MAJ, 'harp', 1.0); chord_hit(T['grab'], NOTE(C), 1.0); chord_hit(T['worthy'], NOTE(C), 1.4)
scene(P_(6), T['beam'] - .1, 150, NOTE(C), MAJ, 'bounce', 'banjo'); chord_hit(T['beam'], NOTE(D), 1.3); scene(T['beam'] + .5, P_(8), 152, NOTE(D), MIN, 'bounce', 'banjo'); chords(P_(8), T['m'][0] - .1, 112, NOTE(D), MIN, 'pizz', 1.1); [chord_hit(x, NOTE(D) + 2 * i, 1.0) for i, x in enumerate(T['m'])]
# 2: the sky run
chords(P_(9), T['aura'] - .1, 108, NOTE(E), MIN, 'pizz', 1.0); chord_hit(T['aura'], NOTE(E), 1.4); scene(T['aura'] + .4, P_(11), 168, NOTE(E), MAJ, 'bounce', 'banjo'); chords(T['aura'] + .4, P_(11), 168, NOTE(E), MAJ, 'strum', .5)
chords(P_(11), T['kick'] - .1, 140, NOTE(E), MIN, 'pizz', 1.1); chord_hit(T['kick'], NOTE(E), 1.5); scene(T['kick'] + .5, P_(12), 144, NOTE(G), MAJ, 'bounce', 'banjo'); chords(P_(12), T['st'][0] - .1, 108, NOTE(G), MIN, 'pizz', 1.0)
# 3: still stable (the same three-note joke each time)
[[chord_hit(x + .18 * k, NOTE(G) + n, 1.0) for k, n in enumerate((0, 4, 7))] for x in T['st']]
scene(P_(13), T['sk'] - .1, 146, NOTE(G), MAJ, 'strum', 'banjo', cg=.7); chord_hit(T['spidey'], NOTE(G), 1.2); chord_hit(T['sk'], NOTE(G), 1.3); scene(P_(15), T['p'][0], 156, NOTE(A), MIN, 'bounce', 'banjo'); [chord_hit(x, NOTE(A) + 2 * i, 1.0) for i, x in enumerate(T['p'])]; chords(T['p'][4] + .4, T['st'][2] - .1, 156, NOTE(A), MIN, 'pizz', 1.0)
scene(P_(16), T['nope'], 150, NOTE(A), MIN, 'pizz', 'banjo'); scene(P_(17), P_(18), 152, NOTE(A), MIN, 'bounce', 'banjo'); scene(P_(18), P_(19), 176, (NOTE(A) + 2), MIN, 'bounce', 'banjo'); chords(P_(18), P_(19), 176, (NOTE(A) + 2), MIN, 'strum', .5)
drone(P_(19), T['blast'], 29, .45); chords(P_(19), T['blast'] - .1, 144, NOTE(C), MIN, 'pizz', 1.2); chord_hit(T['blast'], NOTE(C), 1.3); chord_hit(T['blast'] + .3, NOTE(C) - 12, 1.5); scene(T['ns'], P_(21), 150, NOTE(C), MAJ, 'bounce', 'banjo'); chord_hit(T['ns'], NOTE(C), 1.4)
# 4: party number two
scene(P_(21), P_(22), 143, NOTE(A), MAJ, 'bounce', 'banjo', gain=.6, cg=1.0); chords(P_(21), P_(22), 143, NOTE(A), MAJ, 'strum', .7); chord_hit(T['two'], NOTE(A), 1.2); chords(P_(22), T['admin'] - .1, 126, NOTE(D), MAJ, 'pizz', 1.1); chord_hit(T['admin'], NOTE(D), 1.5); scene(T['admin'] + .4, P_(23), 140, NOTE(D), MAJ, 'strum', 'banjo', cg=.7)
scene(P_(23), T['shape'], 116, NOTE(F), MAJ, 'harp', 'music_box', gain=.8); chords(T['shape'], T['champ'], 116, NOTE(F), MIN, 'pizz', 1.0); chords(T['champ'], T['morph'] - .1, 120, NOTE(F), MAJ, 'harp', 1.0); chord_hit(T['morph'], NOTE(F), 1.4)
# 5: the update
scene(P_(24) + .3, T['step'], 118, NOTE(E), MIN, 'pizz', 'kalimba', gain=.6); chord_hit(T['step'] + .85, NOTE(E), 1.2); chords(T['darts'], T['boulder'], 160, NOTE(E), MIN, 'pizz', 1.1); chords(T['boulder'], P_(25), 176, NOTE(E), MIN, 'strum', 1.0)
drone(T['knife'], T['nice'], 31, .4); chords(P_(25) + .1, T['nice'] - .1, 104, NOTE(G), MIN, 'pizz', 1.1); chord_hit(T['knife'] + .1, NOTE(G) - 12, 1.3, (0, 6, 12)); chord_hit(T['nice'], NOTE(G), 1.2); scene(T['nice'] + .3, P_(26), 112, NOTE(G), MAJ, 'harp', 'music_box', gain=.8)
scene(P_(26), T['journey'], 160, NOTE(G), MAJ, 'bounce', 'banjo'); scene(T['journey'], P_(27), 126, NOTE(G), MAJ, 'strum', 'banjo', cg=.8)
scene(P_(27), P_(28), 104, NOTE(D), MAJ, 'harp', 'music_box', gain=.8); chord_hit(T['steve'], NOTE(D), 1.1); scene(P_(28), T['end'], 140, NOTE(G), MAJ, 'bounce', 'banjo'); chord_hit(T['see'], NOTE(G), 1.2)
chords(T['end'], DUR, 96, NOTE(G), MAJ, 'box', .9); melody(T['end'], DUR, 96, NOTE(G), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
