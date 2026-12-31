# Original score for "The Christmas Hulkbuster" (season 36): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 284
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

# season 37
PEN = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]
sc = scene; hit = lambda k, r, g=1.6, x=(0, 7, 12, 16): chord_hit(T[k], NOTE(r) - 12, g, x); BAD = (0, 6, 12); ch = chords; Q = NOTE
ch(0, 3.4, 150, Q(A), MIN, 'pizz', 1.2); drone(.9, 8, 33, .3); chord_hit(3.6, Q(A) - 12, 1.8, BAD); ch(4.2, 8.1, 96, Q(A), MIN, 'pizz', 1.1)
# 1: John in the wild
sc(P_(2), T['john'] - .1, 112, Q(G), MAJ, 'strum', 'kalimba', cg=.7); sc(T['john'], P_(4) - .1, 128, Q(G), MAJ, 'bounce', 'banjo'); ch(P_(4), T['cre'] - .1, 120, Q(D), MAJ, 'pizz', 1.1); hit('cre', D); drone(T['cre'], P_(5), 37, .3); ch(P_(5), T['want'] - .1, 72, Q(D), MIN, 'box', 1); ch(T['want'], P_(6) - .1, 144, Q(D), MAJ, 'strum', .75)
# 2: the battle
ch(P_(6), T['battle'] + 1.2, 110, Q(A), MIN, 'pizz', 1.2); hit('battle', A, 1.7); ch(T['battle'] + 1.3, P_(7) - .1, 150, Q(A), MIN, 'strum', .7); ch(P_(7), T['still'] - .1, 104, Q(A), MIN, 'pizz', 1.1); hit('still', A, 1.5); sc(T['still'] + .4, P_(8) - .1, 132, Q(A), MAJ, 'strum', 'music_box', cg=.7)
sc(P_(8), T['gs'] - .2, 160, Q(E), MIN, 'bounce', 'banjo'); hit('gs', E, 2); ch(T['gs'] + .8, P_(9) - .1, 120, Q(E), MAJ, 'bounce', .8); ch(P_(9), T['smoke'] - .2, 132, Q(E), MIN, 'pizz', 1.2); hit('smoke', E, 1.5, BAD); drone(T['smoke'], T['grab'], 31, .35); ch(T['grab'], T['dmg'] - .4, 150, Q(F), MIN, 'strum', .7); hit('dmg', F, 2, BAD); ch(T['dmg'] + .8, P_(11) - .1, 90, Q(F), MIN, 'pizz', 1.1); sc(P_(11), T['stop'] - .1, 170, Q(F), MIN, 'strum', 'banjo', cg=.75); hit('stop', F, 1.8)
# 3: the ruined city
drone(P_(12), P_(13), 29, .35); ch(P_(12), P_(13) - .1, 66, Q(A), MIN, 'box', 1.1); sc(P_(13), P_(14) - .1, 104, Q(A), MIN, 'pizz', 'kalimba'); sc(P_(14), T['done'] - .1, 168, Q(C), MAJ, 'bounce', 'banjo'); hit('done', C, 2, (0, 7, 12, 16, 19)); sc(T['done'] + .6, P_(16) - .1, 140, Q(C), MAJ, 'strum', 'music_box', cg=.75, gain=.55)
# 4: one of you guys
sc(P_(16), T['oneof'] - .1, 108, Q(D), MIN, 'pizz', 'kalimba'); hit('oneof', D, 1.6, BAD); ch(T['oneof'] + .5, P_(17) - .1, 90, Q(D), MIN, 'pizz', 1.1); sc(P_(17), T['weird'] - .1, 116, Q(D), MIN, 'pizz', 'kalimba'); sc(T['weird'], P_(18) - .1, 150, Q(D), MIN, 'bounce', 'banjo')
# 5: the lie detector. Sneaky music for a question, a bright chord for the truth
sn = lambda a, b, r: ch(a, b, 112, Q(r), MIN, 'pizz', 1.2); sn(P_(18), P_(19) - .1, A); sc(P_(19), P_(20) - .1, 132, Q(C), MAJ, 'bounce', 'music_box', gain=.5); ch(P_(20), P_(21) - .1, 84, Q(A), MIN, 'pizz', 1.1); sn(P_(21), T['tr1'] - .1, A); hit('tr1', C, 1.5); sc(T['tr1'] + .5, P_(22) - .1, 126, Q(C), MAJ, 'strum', 'music_box', cg=.7)
sn(P_(22), T['memoJ'] - .1, A); sc(T['memoJ'], T['q2'] - .1, 176, Q(G), MAJ, 'bounce', 'banjo'); sn(T['q2'], T['tr2'] - .1, A); hit('tr2', D, 1.5); ch(T['tr2'] + .5, P_(23) - .1, 126, Q(D), MAJ, 'strum', .7); ch(P_(23), P_(24) - .1, 76, Q(D), MIN, 'box', 1.1); sn(P_(24), T['tr3'] - .1, A); hit('tr3', E, 1.5); sc(T['memoS'], P_(25) - .1, 128, Q(E), MAJ, 'strum', 'music_box', cg=.7)
sn(P_(25), T['memoB'] - .1, A); sc(T['memoB'], P_(26) - .1, 138, Q(F), MAJ, 'bounce', 'banjo'); sn(P_(26), T['tr4'] - .1, A); hit('tr4', F, 1.5); ch(T['tr4'] + .5, P_(27) - .1, 126, Q(F), MAJ, 'strum', .7)
# 6: Kangaroo Guy
sc(P_(27), P_(28) - .1, 150, Q(G), MIN, 'bounce', 'banjo'); sn(P_(28), T['baby'] - .1, G); sc(T['baby'], P_(29) - .1, 88, Q(G), MAJ, 'box', 'music_box', gain=.7); drone(P_(29), T['lie'][0], 31, .4); ch(P_(29), T['no5'] - .1, 140, Q(A), MIN, 'pizz', 1.2); [chord_hit(x, Q(A) - 12 + i, 1.7, BAD) for i, x in enumerate(T['lie'])]
sc(T['rp'], T['bnc'][6] + .1, 166, Q(A), MIN, 'bounce', 'banjo'); chord_hit(T['bnc'][6] + .3, Q(A) - 12, 1.6, BAD); sc(P_(31), T['bonk'] - .3, 132, Q(C), MAJ, 'strum', 'banjo', cg=.7); hit('bonk', C, 2); ch(T['bonk'] + .8, P_(32) - .1, 120, Q(C), MAJ, 'bounce', .8)
# 7: the first new friend
sc(P_(32), P_(33) - .1, 144, Q(D), MAJ, 'strum', 'music_box', cg=.75, gain=.6); sc(P_(33), T['wild2'] - .1, 120, Q(D), MAJ, 'pizz', 'kalimba'); sc(T['wild2'], T['end'], 116, Q(C), MAJ, 'strum', 'banjo', cg=.65); ch(T['end'] + .1, DUR, 92, Q(C), MAJ, 'box', .9); melody(T['end'] + .1, DUR, 92, Q(C), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
