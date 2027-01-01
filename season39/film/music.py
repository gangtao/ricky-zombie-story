# Original score for "Four New Friends" (season 39, film 40): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 298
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

# Four New Friends. Every scene is queued, then three processes play them and the parts are added up.
J = []; tk = lambda k: T[k][0] if isinstance(T[k], list) else T[k]; BAD = (0, 6, 12); BIG = (0, 7, 12, 16, 19); Q = NOTE
def sc(*a, **k): J.append((scene, a, k))
def ch(*a, **k): J.append((chords, a, k))
def dr(*a, **k): J.append((drone, a, k))
def hit(k, r, g=1.6, x=(0, 7, 12, 16)): J.append((chord_hit, (tk(k) if isinstance(k, str) else k, NOTE(r) - 12, g, x), {}))
sn = lambda a, b, r: ch(a, b, 112, Q(r), MIN, 'pizz', 1.2)
M = T['memo']
sc(.1, 3.4, 120, Q(G), MAJ, 'pizz', 'kalimba'); hit(3.7, G, 1.9, BIG); sc(4.3, P_(2) - .1, 138, Q(G), MAJ, 'strum', 'banjo', cg=.75)
# 1: lava versus sea
ch(P_(2), T['now'] - .2, 100, Q(D), MIN, 'pizz', 1.1); hit('now', D, 1.7); ch(T['now'] + .4, T['seewho'] - .1, 120, Q(D), MIN, 'strum', .7); hit('seewho', A, 1.8); ch(T['seewho'] + .6, P_(3) - .1, 144, Q(A), MIN, 'pizz', 1.2); dr(T['seewho'], P_(3), 37, .35)
sc(P_(3), T['against'] - .1, 132, Q(D), MIN, 'strum', 'kalimba', cg=.7); hit('against', A, 1.5, BAD); hit('lava', A, 1.9); sc(T['lava'] + .5, P_(4) - .1, 150, Q(A), MIN, 'strum', 'banjo', cg=.75); sn(P_(4), T['but4'] - .1, D); hit('but4', C, 1.9, BIG); sc(T['but4'] + .5, P_(5) - .1, 150, Q(C), MAJ, 'strum', 'banjo', cg=.75)
sc(P_(5), T['hyp'] - .1, 126, Q(G), MIN, 'pizz', 'kalimba'); hit('hyp', G, 1.5, BAD); ch(T['hyp'] + .5, P_(6) - .1, 76, Q(G), MIN, 'box', 1.2); dr(T['hyp'], P_(6), 49, .25); sn(P_(6), T['bonk'][0] - .2, G); [hit(x, r, 1.4, BAD) for x, r in zip(T['bonk'], (G, A, D))]; sc(T['bonk'][2] + .4, P_(7) - .1, 176, Q(G), MAJ, 'bounce', 'banjo')
# 2: the strongest sword
sn(P_(7), T['beams'] - .1, A); ch(T['beams'], T['sword'] - .1, 168, Q(A), MIN, 'strum', .85); hit('sword', C, 2, BIG); ch(T['sword'] + .6, P_(8) - .1, 132, Q(C), MIN, 'strum', .7); dr(T['sword'], P_(8), 33, .3); sc(P_(8), T['cut'] - .1, 138, Q(C), MIN, 'strum', 'banjo', cg=.75); [hit(T['cut'] + i * .36, r, 1.3) for i, r in enumerate((C, D, E, F, G, A))]; sc(T['cut'] + 2.3, P_(9) - .1, 152, Q(C), MAJ, 'bounce', 'banjo')
ch(P_(9), T['sci'] - .1, 168, Q(D), MIN, 'strum', .85); sc(T['sci'], T['grass'] - .1, 132, Q(G), MAJ, 'pizz', 'kalimba'); hit('grass', G, 1.7); sc(T['grass'] + .4, P_(10) - .1, 176, Q(G), MAJ, 'bounce', 'banjo'); ch(P_(10), T['pick'] - .1, 66, Q(A), MIN, 'box', 1.1); sc(T['pick'], P_(11) - .1, 172, Q(C), MAJ, 'bounce', 'banjo')
ch(P_(11), T['aura'] - .1, 160, Q(E), MIN, 'strum', .85); dr(P_(11), P_(12), 41, .35); hit('aura', E, 1.9); ch(T['aura'] + .5, P_(12) - .1, 168, Q(E), MIN, 'pizz', 1.3); hit('vic', C, 2, BIG); sc(T['vic'] + .5, T['notso'] - .1, 152, Q(C), MAJ, 'strum', 'banjo', cg=.75); ch(T['notso'], T['start'] - .1, 76, Q(C), MIN, 'pizz', 1.1); sc(T['start'], P_(13) - .1, 112, Q(C), MAJ, 'strum', 'music_box', cg=.7, gain=.6)
# 3: the rock people
hit(P_(13), E, 1.8); sc(P_(13) + .5, T['noone'] - .1, 104, Q(E), MIN, 'harp', 'kalimba'); ch(T['noone'], T['rock'] - .2, 84, Q(E), MIN, 'pizz', 1.1); dr(T['noone'], T['rock'] + 1, 31, .4); hit('rock', E, 2); sc(T['rock'] + .7, P_(14) - .1, 120, Q(E), MIN, 'strum', 'banjo', cg=.7)
ch(P_(14), T['both'] - .1, 138, Q(D), MIN, 'pizz', 1.2); hit('both', D, 1.8); ch(T['both'] + .5, T['trouble'] - .1, 164, Q(D), MIN, 'strum', .85); hit('trouble', A, 1.6, BAD); ch(T['trouble'] + .5, P_(15) - .1, 92, Q(A), MIN, 'harp', 1.1); hit('help', C, 1.8, BIG); sc(T['help'] + .5, T['king'] - .1, 168, Q(C), MAJ, 'strum', 'banjo', cg=.75); ch(T['king'], T['king'] + .9, 168, Q(A), MIN, 'strum', .9); hit(T['king'] + 1, C, 2.1, BIG); sc(T['king'] + 1.7, P_(16) - .1, 150, Q(C), MAJ, 'strum', 'banjo', cg=.75)
hit('friends', G, 1.9, BIG); sc(T['friends'] + .5, P_(17) - .1, 138, Q(G), MAJ, 'bounce', 'banjo')
# 4: who ate all the food?
sn(P_(17), T['who'] - .1, A); hit('who', A, 1.5, BAD); ch(T['who'] + .4, T['det'] - .2, 84, Q(A), MIN, 'pizz', 1); hit('det', A, 1.6); sn(T['det'] + .5, P_(18) - .1, A); sc(P_(18), T['okay'] - .1, 132, Q(G), MAJ, 'bounce', 'banjo'); sn(T['okay'], T['poop'] - .2, G); hit('poop', G, 1.6, BAD); sc(T['poop'] + .5, P_(19) - .1, 176, Q(G), MAJ, 'bounce', 'banjo'); sc(P_(19), T['tr1'] - .1, 126, Q(G), MAJ, 'pizz', 'kalimba')
for a, b, r in ((1, 20, C), (2, 21, D), (3, 22, F), (4, 23, G)): hit('tr%d' % a, r, 1.8, BIG); sc(T['tr%d' % a] + .4, P_(b) - .1, 150, Q(r), MAJ, 'strum', 'banjo', cg=.7)
sn(P_(20), T['tr2'] - .1, D); sn(P_(21), M[2] - .1, A); sc(M[2], M[3] - .05, 138, Q(F), MAJ, 'bounce', 'banjo'); sn(P_(22), M[4] - .1, A); sc(M[4], M[5] - .05, 138, Q(F), MAJ, 'bounce', 'banjo'); sc(M[5], T['tr4'] - .1, 120, Q(G), MAJ, 'pizz', 'kalimba')
sn(P_(23), T['steve'] - .1, A); hit('steve', A, 1.5, BAD); sc(M[6], M[7] - .1, 144, Q(E), MIN, 'strum', 'kalimba', cg=.75); sn(P_(24), T['champ'] - .1, C); hit('champ', C, 2.1, BIG); [hit(x, r, 1.5, BIG) for x, r in zip(T['rk'], (D, E, F, G))]; ch(T['champ'] + .5, T['rk'][0] - .1, 138, Q(C), MAJ, 'strum', .7); sc(T['rk'][3] + .6, P_(25) - .1, 152, Q(C), MAJ, 'strum', 'banjo', cg=.75)
# 5: it was Steve
sn(P_(25), T['itwas'] - .2, A); dr(P_(25), T['itwas'], 33, .35); hit('itwas', A, 2.1, BAD); ch(T['itwas'] + .8, P_(26) - .1, 100, Q(A), MIN, 'pizz', 1.1); ch(P_(26), M[8] - .1, 72, Q(A), MIN, 'box', 1.1); sc(M[8], T['gave'] - .1, 126, Q(G), MAJ, 'pizz', 'kalimba'); hit('gave', D, 1.6, BAD); ch(T['gave'] + .5, T['ninja'] - .2, 76, Q(D), MIN, 'pizz', 1); sc(T['ninja'], T['mag'] - .1, 144, Q(E), MIN, 'strum', 'kalimba', cg=.75); sc(T['mag'], P_(27) - .1, 184, Q(G), MAJ, 'bounce', 'banjo'); hit('solved', C, 2, BIG); sc(T['solved'] + .5, P_(28) - .1, 150, Q(C), MAJ, 'strum', 'banjo', cg=.75)
# 6: the last friend
sc(P_(28), T['onemore'] - .1, 112, Q(F), MAJ, 'strum', 'music_box', cg=.7, gain=.6); sn(T['onemore'], P_(29) - .1, F); sc(P_(29), T['safari'] - .2, 168, Q(G), MAJ, 'strum', 'banjo', cg=.8); hit('safari', D, 1.9, BIG); sc(T['safari'] + .5, P_(30) - .1, 126, Q(D), MAJ, 'bounce', 'kalimba'); sn(P_(30), T['panda'] + .7, E); hit(T['panda'] + .9, E, 1.9); sc(T['panda'] + 1.3, T['four'] - .1, 120, Q(E), MIN, 'pizz', 'kalimba'); hit(T['four'] + .45, C, 2.1, BIG); sc(T['four'] + .9, P_(31) - .1, 150, Q(C), MAJ, 'strum', 'banjo', cg=.75)
# 7: back to the server
sc(P_(31), T['old'] - .1, 104, Q(G), MAJ, 'harp', 'music_box', gain=.6); hit('old', G, 1.7, BIG); sc(T['old'] + .5, T['owners'] - .1, 138, Q(G), MAJ, 'bounce', 'banjo'); hit('owners', C, 1.8, BIG); sc(T['owners'] + .5, P_(32) - .1, 144, Q(C), MAJ, 'strum', 'banjo', cg=.7); sc(P_(32), T['vstrong'] - .1, 152, Q(D), MAJ, 'strum', 'kalimba', cg=.75); hit('vstrong', D, 1.9, BIG); ch(T['vstrong'] + .5, P_(33) - .1, 160, Q(D), MAJ, 'strum', .8); sc(P_(33), P_(34) - .1, 138, Q(G), MAJ, 'strum', 'banjo', cg=.75); hit('done', C, 2.1, BIG); sc(T['done'] + .5, T['end'], 138, Q(C), MAJ, 'bounce', 'banjo'); ch(T['end'] + .1, DUR, 92, Q(C), MAJ, 'box', .9); J.append((melody, (T['end'] + .1, DUR, 92, Q(C), MAJ, 'music_box'), dict(vel=.45, gain=.85)))
# a phrase that would be too short or upside down is left out
J = [(f, a, k) for f, a, k in J if f not in (scene, chords, drone) or a[1] - a[0] > .35]
def play(k):
    np.random.seed(40 + k)
    for f, a, kw in J[k::3]: f(*a, **kw)
    return buf
from multiprocessing import get_context
with get_context('fork').Pool(3) as p: buf = sum(p.map(play, range(3)))

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
