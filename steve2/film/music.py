# Original score for "Steve on Steve Stories, season two: The Missing Pets" (film 41): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 293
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

# The Missing Pets. Every scene is queued, then three processes play them and the parts are added up.
J = []; tk = lambda k: T[k][0] if isinstance(T[k], list) else T[k]; BAD = (0, 6, 12); BIG = (0, 7, 12, 16, 19); Q = NOTE
def sc(*a, **k): J.append((scene, a, k))
def ch(*a, **k): J.append((chords, a, k))
def dr(*a, **k): J.append((drone, a, k))
def hit(k, r, g=1.6, x=(0, 7, 12, 16)): J.append((chord_hit, (tk(k) if isinstance(k, str) else k, NOTE(r) - 12, g, x), {}))
sn = lambda a, b, r: ch(a, b, 112, Q(r), MIN, 'pizz', 1.2)
sc(.1, 3, 120, Q(E), MIN, 'pizz', 'kalimba'); hit(3.3, E, 1.9, BIG); sc(3.9, P_(2) - .1, 132, Q(G), MAJ, 'strum', 'banjo', cg=.75)
# 1: where are the pets?
sc(P_(2), P_(3) - .1, 138, Q(G), MAJ, 'bounce', 'banjo'); sc(P_(3), T['where'] - .1, 120, Q(G), MAJ, 'pizz', 'kalimba'); ch(T['where'], P_(4) - .1, 84, Q(A), MIN, 'pizz', 1.1); sn(P_(4), T['stolen'] - .1, A); hit('stolen', A, 2, BAD); ch(T['stolen'] + .6, P_(5) - .1, 92, Q(A), MIN, 'pizz', 1.2)
# 2: the trail and the base
sc(P_(5), T['crazy'] - .1, 126, Q(D), MAJ, 'bounce', 'banjo'); sc(T['crazy'], P_(6) - .1, 150, Q(G), MAJ, 'bounce', 'kalimba'); sn(P_(6), T['there'] - .1, D); hit('whoa', D, 2.1, BAD); ch(T['whoa'] + .6, P_(7) - .1, 76, Q(D), MIN, 'strum', .8); dr(T['whoa'], P_(8), 37, .35); ch(P_(7), T['way'] - .1, 104, Q(D), MIN, 'pizz', 1.2); sn(T['way'], P_(8) - .1, D)
hit(T['frz'] + .3, E, 1.8); ch(T['frz'] + .8, T['ohno'] - .2, 88, Q(E), MIN, 'box', 1.1); dr(T['frz'], T['spot'], 40, .25); hit('ohno', E, 1.4, BAD); sn(T['ohno'] + .4, T['spot'] - .1, E); hit('spot', A, 2, BAD); ch(T['spot'] + .5, P_(10) - .1, 168, Q(A), MIN, 'strum', .85)
# 3: a thousand, then a million
hit('fight', D, 1.9); sc(T['fight'] + .4, P_(11) - .1, 144, Q(D), MIN, 'strum', 'banjo', cg=.75); ch(P_(11), T['hm'][0] - .1, 132, Q(C), MIN, 'strum', .75); [hit(x, r, 1.6, BIG) for x, r in zip(T['hm'], (C, D, E, F))]; sn(T['hm'][3] + .5, T['smash'] - .1, G); hit('smash', C, 2.3, BIG); sc(T['smash'] + .8, T['ban'][0] - .2, 168, Q(C), MAJ, 'strum', 'banjo', cg=.8); [hit(x, r, 1.5) for x, r in zip(T['ban'], (D, E, G))]; sc(T['ban'][2] + .5, P_(13) - .1, 176, Q(G), MAJ, 'bounce', 'banjo')
hit('mill', A, 1.8, BAD); ch(T['mill'] + .5, P_(14) - .1, 152, Q(A), MIN, 'strum', .9); dr(T['mill'], P_(14), 33, .45); sc(P_(14), T['clone'] - .1, 120, Q(E), MIN, 'pizz', 'kalimba'); ch(T['clone'], T['kar'] - .1, 160, Q(E), MIN, 'pizz', 1.3); hit('kar', E, 1.7); sc(T['kar'] + .4, P_(15) - .1, 172, Q(E), MIN, 'strum', 'banjo', cg=.8); hit('gone', C, 2, BIG); sc(T['gone'] + .5, P_(16) - .1, 152, Q(C), MAJ, 'strum', 'banjo', cg=.75)
# 4: a billion
hit('bill', A, 2.1, BAD); ch(T['bill'] + .5, P_(17) - .1, 144, Q(A), MIN, 'strum', .95); dr(T['bill'], P_(17), 31, .5); hit('allg', D, 1.9, BIG); sc(T['allg'] + .4, P_(18) - .1, 168, Q(D), MIN, 'strum', 'banjo', cg=.8); sc(P_(18), T['dad'] - .2, 174, Q(E), MIN, 'strum', 'kalimba', cg=.85); hit('dad', F, 1.6, BIG); sc(T['dad'] + .5, P_(19) - .1, 174, Q(F), MAJ, 'strum', 'banjo', cg=.8); sc(P_(19), P_(20) - .1, 132, Q(G), MAJ, 'pizz', 'kalimba')
ch(P_(20), T['comb'] - .1, 138, Q(D), MIN, 'strum', .85); dr(P_(20), P_(21), 37, .4); hit(T['comb'] + 1.1, D, 2.3, BIG); sc(T['comb'] + 1.7, P_(21) - .1, 160, Q(D), MAJ, 'strum', 'banjo', cg=.8); sc(P_(21), P_(22) - .1, 176, Q(E), MIN, 'strum', 'kalimba', cg=.85); ch(P_(22), T['tog'] - .1, 138, Q(G), MIN, 'strum', .8); sn(T['tog'], T['blow1'] - .1, G); hit('blow1', C, 2.4, BIG); sc(T['blow1'] + .8, P_(23) - .1, 152, Q(C), MAJ, 'strum', 'banjo', cg=.75)
# 5: lava parkour
sc(P_(23), T['ohno2'] - .1, 112, Q(A), MIN, 'pizz', 'kalimba'); hit('wait2', A, 1.5, BAD); ch(T['wait2'] + .5, P_(24) - .1, 120, Q(A), MIN, 'pizz', 1.2); sc(P_(24), P_(25) - .1, 180, Q(G), MAJ, 'bounce', 'banjo'); sc(P_(25), P_(26) - .2, 144, Q(C), MAJ, 'strum', 'music_box', cg=.7, gain=.6)
# 6: the kidnapper
hit(T['kid'] + .3, A, 2.3, BAD); ch(T['kid'] + .9, P_(27) - .1, 72, Q(A), MIN, 'strum', .9); dr(T['kid'] + .3, P_(28), 31, .5); ch(P_(27), T['over'] - .2, 144, Q(A), MIN, 'pizz', 1.2); [hit(T['over'] + d, r, 1.2, BAD) for d, r in ((.05, A), (.65, G), (1.35, F))]; ch(T['over'] + 2, P_(28) - .1, 76, Q(A), MIN, 'box', 1.1)
sn(P_(28), T['dist'] - .1, D); sc(T['dist'], P_(29) - .1, 144, Q(D), MIN, 'bounce', 'kalimba'); sc(P_(29), T['stop'] - .1, 156, Q(D), MIN, 'strum', 'banjo', cg=.75); ch(T['stop'], T['pow'] - .1, 92, Q(D), MIN, 'pizz', 1.1); hit('pow', D, 1.8); sc(T['pow'] + .5, P_(30) - .1, 150, Q(D), MAJ, 'strum', 'banjo', cg=.75)
ch(P_(30), T['exc'] - .1, 100, Q(E), MIN, 'pizz', 1.2); dr(P_(30), T['exc'], 40, .35); hit('exc', C, 2.3, BIG); sc(T['exc'] + .6, T['very'] - .1, 96, Q(C), MAJ, 'harp', 'music_box', gain=.7); ch(T['very'], P_(31) - .1, 138, Q(C), MAJ, 'strum', .85); sn(P_(31), T['brk'] + .6, E); hit(T['brk'] + .75, E, 2.1, BIG); hit('iron', A, 1.9, BAD); ch(T['iron'] + .6, P_(32) - .1, 84, Q(A), MIN, 'pizz', 1.1)
# 7: every single move
sn(P_(32), T['suit'] - .1, A); hit('suit', D, 1.8); ch(T['suit'] + .4, T['mv'][0] - .1, 160, Q(D), MIN, 'strum', .85); [hit(x, r, 1.4) for x, r in zip(T['mv'], (D, E, F, G, A))]; sc(T['mv'][0] + .3, P_(33) - .1, 176, Q(D), MIN, 'strum', 'banjo', cg=.85); ch(P_(33), T['rare'] - .1, 84, Q(E), MIN, 'pizz', 1.1); hit('rare', C, 2, BIG); dr(T['rare'], T['blow2'], 36, .5); sn(T['rare'] + .8, T['blow2'] - .1, C); hit('blow2', C, 2.5, BIG); sc(T['blow2'] + 1, P_(34) - .1, 152, Q(C), MAJ, 'strum', 'banjo', cg=.8)
sc(P_(34), T['home'] - .2, 126, Q(G), MAJ, 'bounce', 'kalimba'); hit('home', G, 1.9, BIG); sc(T['home'] + .5, P_(35) - .1, 138, Q(G), MAJ, 'strum', 'banjo', cg=.75); sc(P_(35), T['end'], 138, Q(C), MAJ, 'bounce', 'banjo'); ch(T['end'] + .1, DUR, 92, Q(C), MAJ, 'box', .9); J.append((melody, (T['end'] + .1, DUR, 92, Q(C), MAJ, 'music_box'), dict(vel=.45, gain=.85)))
# a phrase that would be too short or upside down is left out
J = [(f, a, k) for f, a, k in J if f not in (scene, chords, drone) or a[1] - a[0] > .35]
def play(k):
    np.random.seed(41 + k)
    for f, a, kw in J[k::3]: f(*a, **kw)
    return buf
from multiprocessing import get_context
with get_context('fork').Pool(3) as p: buf = sum(p.map(play, range(3)))

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
