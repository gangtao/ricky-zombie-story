# Original score for "The Volcano and the Heat King" (season 38): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 287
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

# season 38
PEN = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]
sc = scene; BAD = (0, 6, 12); ch = chords; Q = NOTE; tk = lambda k: T[k][0] if isinstance(T[k], list) else T[k]
hit = lambda k, r, g=1.6, x=(0, 7, 12, 16): chord_hit(tk(k), NOTE(r) - 12, g, x); sn = lambda a, b, r: ch(a, b, 112, Q(r), MIN, 'pizz', 1.2)
ch(0, 3.4, 150, Q(A), MIN, 'pizz', 1.2); drone(.9, 8, 33, .3); chord_hit(3.8, Q(A) - 12, 1.8); ch(4.4, P_(2) - .1, 96, Q(A), MIN, 'pizz', 1.1)
# 1: the famous volcano
sc(P_(2), T['john'] - .1, 116, Q(G), MAJ, 'strum', 'kalimba', cg=.7); sc(T['john'], T['volcano'] - .2, 128, Q(G), MAJ, 'bounce', 'banjo'); hit('volcano', D, 1.8); ch(T['volcano'] + .8, T['cool'] - .1, 104, Q(D), MIN, 'strum', .7); ch(T['cool'], T['inside'] - .1, 72, Q(D), MIN, 'box', 1.1)
sc(T['inside'], T['gran'] - .1, 132, Q(A), MIN, 'pizz', 'kalimba'); sc(T['gran'], T['monster'] - .2, 144, Q(C), MAJ, 'bounce', 'music_box', gain=.55); hit('monster', C, 1.5, BAD); ch(T['monster'] + .5, T['king'] - .3, 100, Q(A), MIN, 'pizz', 1.1); hit('king', A, 2); sc(T['king'] + .7, T['never'] - .1, 156, Q(A), MIN, 'bounce', 'banjo'); hit('never', A, 1.6, BAD)
# 2: the hidden cave
drone(T['never'] + .8, T['how'], 33, .35); ch(T['help'], T['legend'] - .1, 140, Q(E), MIN, 'pizz', 1.2); sc(T['legend'], T['found'] - .2, 150, Q(E), MIN, 'strum', 'kalimba', cg=.7); hit('found', E, 1.8); sc(T['found'] + .6, P_(10) - .1, 168, Q(E), MAJ, 'bounce', 'banjo')
# 3: water and lava. A sad old story, then the strong guardians
ch(P_(10), T['laugh'][0] - .3, 100, Q(A), MIN, 'pizz', 1.2); sc(T['laugh'][0] - .2, T['weak'] - .1, 160, Q(D), MIN, 'bounce', 'banjo', cg=.7); ch(T['weak'], T['strong'] - .4, 66, Q(D), MIN, 'box', 1.1); drone(T['strong'], T['comb'], 29, .35); ch(T['strong'], T['st'][0] - .2, 126, Q(D), MIN, 'strum', .7)
[chord_hit(x, Q(D) - 12 + i, 1.7, BAD) for i, x in enumerate(T['st'])]; ch(T['comb'], T['stone'] - .2, 144, Q(D), MIN, 'pizz', 1.2); hit('stone', D, 1.7, BAD)
# 4: ten minutes!
sc(T['stone'] + .7, T['wall'] - .4, 150, Q(F), MAJ, 'bounce', 'banjo'); hit('wall', F, 2, (0, 7, 12, 16, 19)); sc(T['wall'] + .7, T['prob'] - .1, 126, Q(F), MAJ, 'strum', 'music_box', cg=.7, gain=.55); sn(T['prob'], T['ten'] - .1, D); hit('ten', D, 1.5, BAD); ch(T['ten'] + .4, T['went'] - .1, 160, Q(D), MIN, 'pizz', 1.2); sc(T['went'], T['bunch'] - .1, 172, Q(D), MIN, 'strum', 'banjo', cg=.75)
# 5: the Water King
drone(T['bunch'], T['anime'], 31, .4); ch(T['bunch'], T['wking'] - .2, 138, Q(E), MIN, 'pizz', 1.2); hit('wking', E, 2, BAD); ch(T['wking'] + .8, T['anime'] - .1, 96, Q(E), MIN, 'strum', .75); sc(T['anime'], T['nope'] - .1, 172, Q(E), MIN, 'bounce', 'banjo'); hit('nope', E, 1.6, BAD); ch(T['nope'] + .6, T['grab'] - .1, 92, Q(E), MIN, 'pizz', 1.1); hit('grab', A, 1.9); ch(T['grab'] + .6, T['where'] - .1, 120, Q(A), MIN, 'strum', .7)
sc(T['scin'], T['pull'] - .5, 88, Q(D), MIN, 'harp', 'music_box', gain=.6); hit('pull', D, 1.9, (0, 7, 12, 16, 19)); sc(T['pull'] + .7, T['plant'] - .3, 100, Q(D), MAJ, 'harp', 'kalimba'); hit('plant', D, 1.8); ch(T['plant'] + .8, P_(22) - .1, 100, Q(D), MAJ, 'strum', .7); ch(P_(22), T['win'] - .3, 176, Q(A), MIN, 'strum', .75); hit('win', C, 2.1, (0, 7, 12, 16, 19)); sc(T['win'] + .8, P_(23) - .1, 144, Q(C), MAJ, 'strum', 'banjo', cg=.75)
# 6: the Lava people
sc(P_(23), T['fr'] - .1, 112, Q(F), MAJ, 'pizz', 'music_box', gain=.6); hit('fr', F, 1.7); sc(T['fr'] + .5, T['wild2'] - .1, 138, Q(F), MAJ, 'strum', 'banjo', cg=.7); sc(T['wild2'], T['room'] - .1, 152, Q(G), MAJ, 'bounce', 'banjo'); sn(T['room'], T['comb2'] - .1, G); hit('one', G, 1.6); sc(T['one'] + .5, T['city'] - .1, 166, Q(G), MAJ, 'strum', 'banjo', cg=.75)
hit('city', C, 1.7, (0, 7, 12, 16, 19)); sc(T['city'] + .6, T['pool'] - .1, 136, Q(C), MAJ, 'strum', 'kalimba', cg=.7); sc(T['pool'], P_(29) - .2, 104, Q(C), MAJ, 'bounce', 'music_box', gain=.6)
# 7: the missing food
hit('myst', A, 1.7, BAD); drone(T['myst'], T['who'], 33, .35); ch(T['myst'] + .5, T['gone'] - .1, 84, Q(A), MIN, 'pizz', 1.1); ch(T['gone'], T['who'] - .1, 66, Q(A), MIN, 'box', 1.1); sn(T['who'], T['being'] - .1, A); sc(T['being'], T['q'] - .1, 176, Q(G), MAJ, 'bounce', 'banjo'); sn(T['q'], T['no'] - .1, A); hit('no', A, 1.5, BAD); sn(T['no'] + .5, T['jour'] - .2, A)
sc(T['jour'], T['end'], 116, Q(C), MAJ, 'strum', 'banjo', cg=.65); ch(T['end'] + .1, DUR, 92, Q(C), MAJ, 'box', .9); melody(T['end'] + .1, DUR, 92, Q(C), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
