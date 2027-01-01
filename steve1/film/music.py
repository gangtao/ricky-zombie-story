# Original score for "Steve on Steve Stories, season one" (film 39): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 277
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

# Steve on Steve Stories, season one. Every scene is queued, then three processes play them and the parts are added up.
J = []; tk = lambda k: T[k][0] if isinstance(T[k], list) else T[k]; BAD = (0, 6, 12); BIG = (0, 7, 12, 16, 19); Q = NOTE
def sc(*a, **k): J.append((scene, a, k))
def ch(*a, **k): J.append((chords, a, k))
def dr(*a, **k): J.append((drone, a, k))
def hit(k, r, g=1.6, x=(0, 7, 12, 16)): J.append((chord_hit, (tk(k) if isinstance(k, str) else k, NOTE(r) - 12, g, x), {}))
sn = lambda a, b, r: ch(a, b, 112, Q(r), MIN, 'pizz', 1.2)
sc(.1, 3.4, 120, Q(G), MAJ, 'pizz', 'kalimba'); hit(3.7, G, 1.9, BIG); sc(4.3, P_(2) - .1, 138, Q(G), MAJ, 'strum', 'banjo', cg=.75)
# 1: the missing food, continued
hit('butfirst', A, 1.5, BAD); dr(T['butfirst'], T['jack'], 33, .3); ch(T['last'], T['q'] - .1, 92, Q(A), MIN, 'pizz', 1.1); sn(T['q'], T['no'] - .1, A); hit('no', A, 1.4, BAD); sc(T['never'], P_(4) - .1, 132, Q(C), MAJ, 'bounce', 'banjo'); sn(P_(4), T['truth'] - .2, A); hit('truth', C, 1.9, BIG); sc(T['truth'] + .6, P_(5) - .1, 144, Q(C), MAJ, 'strum', 'banjo', cg=.7)
sn(P_(5), T['beingj'] - .2, A); sc(T['beingj'], P_(6) - .1, 176, Q(G), MAJ, 'bounce', 'banjo'); hit('wait', A, 1.5, BAD); sn(T['wait'] + .6, T['being'] - .2, A); sc(T['being'], P_(7) - .1, 176, Q(G), MAJ, 'bounce', 'banjo'); hit('nono', D, 1.6, BAD); ch(T['nono'] + .7, T['mwait'] - .1, 120, Q(D), MIN, 'pizz', 1.2); ch(T['mwait'], P_(8) - .1, 84, Q(D), MIN, 'box', 1)
# 2: Steve's lucky day
ch(P_(8), T['lucky'] - .2, 66, Q(A), MIN, 'box', 1.1); hit('lucky', C, 1.9, BIG); sc(T['lucky'] + .5, T['poster'] - .2, 152, Q(C), MAJ, 'bounce', 'banjo'); hit('poster', C, 1.9, BIG); sc(T['poster'] + .5, P_(10) - .1, 126, Q(G), MAJ, 'strum', 'kalimba', cg=.7)
ch(P_(10), T['spawn'] - .1, 150, Q(G), MIN, 'pizz', 1.1); hit(T['spawn'] + .6, G, 1.6); ch(T['spawn'] + 1.2, P_(11) - .1, 72, Q(G), MAJ, 'box', 1); sc(P_(11), T['mine'] - .1, 144, Q(D), MAJ, 'strum', 'banjo', cg=.7); sc(T['mine'], P_(12) - .1, 160, Q(D), MAJ, 'bounce', 'kalimba')
# 3: one piece of dirt
hit('vill', F, 1.9, BIG); sc(T['vill'] + .5, P_(13) - .1, 120, Q(F), MAJ, 'strum', 'music_box', cg=.7, gain=.6); sc(P_(13), T['dia64'] - .2, 116, Q(F), MAJ, 'pizz', 'kalimba'); hit('dia64', F, 1.9, BIG); sc(T['dia64'] + .5, P_(14) - .1, 150, Q(F), MAJ, 'bounce', 'banjo'); sc(P_(14), T['many'] - .2, 168, Q(F), MAJ, 'pizz', 'banjo'); hit('many', C, 1.9, BIG); sc(T['many'] + .5, P_(15) - .1, 144, Q(C), MAJ, 'bounce', 'music_box', gain=.6)
[hit(k, r, 1.7) for k, r in (('armor', C), ('dsword', D), ('dpick', E), ('daxe', F))]; ch(P_(15), T['off'] - .1, 126, Q(C), MIN, 'strum', .7); sc(T['off'], P_(16) - .1, 172, Q(G), MAJ, 'strum', 'banjo', cg=.75)
# 4 and 5: around the world, a new tune colour at every stop
sc(P_(16), P_(17) - .1, 104, Q(C), MAJ, 'bounce', 'music_box', gain=.6); sn(P_(17), T['pearls'] - .1, A); hit('pearls', A, 1.6); ch(T['pearls'] + .5, T['tele'] - .1, 120, Q(A), MIN, 'harp', 1.1); hit('tele', C, 1.8, BIG); sc(T['tele'] + .5, T['paris'] - .1, 138, Q(C), MAJ, 'pizz', 'kalimba')
hit('paris', F, 1.9, BIG); sc(T['paris'] + .5, T['dubai'] - .1, 96, Q(F), MAJ, 'harp', 'music_box', gain=.6); hit('dubai', D, 1.9, BIG); sc(T['dubai'] + .5, P_(20) - .1, 120, Q(D), MIN, 'strum', 'kalimba', cg=.7); sc(P_(20), P_(21) - .1, 144, Q(G), MAJ, 'bounce', 'banjo'); sc(P_(21), P_(22) - .1, 84, Q(G), MAJ, 'harp', 'kalimba'); sc(P_(22), P_(23) - .1, 172, Q(G), MAJ, 'strum', 'banjo', cg=.75); sc(P_(23), T['ny'] - .1, 92, Q(F), MAJ, 'pizz', 'music_box', gain=.6)
hit('ny', C, 1.9, BIG); sc(T['ny'] + .5, T['lon'] - .1, 132, Q(C), MAJ, 'bounce', 'banjo'); hit('lon', G, 1.9, BIG); sc(T['lon'] + .5, P_(26) - .1, 112, Q(G), MAJ, 'strum', 'music_box', cg=.7, gain=.6)
# 6: ten new friends
sc(P_(26), T['ten'] - .2, 176, Q(E), MIN, 'strum', 'banjo', cg=.75); hit('ten', G, 1.7); sc(T['ten'] + .4, T['good'] - .1, 144, Q(G), MAJ, 'bounce', 'banjo'); hit('good', G, 1.9, BIG); sc(T['good'] + .5, P_(27) - .1, 156, Q(G), MAJ, 'strum', 'banjo', cg=.75)
hit(P_(27), E, 1.8); sc(P_(27) + .5, T['butf'] - .1, 116, Q(E), MIN, 'strum', 'kalimba', cg=.7); sc(T['butf'], T['under'] - .1, 160, Q(D), MAJ, 'pizz', 'banjo'); sc(T['under'], T['sea'] - .1, 84, Q(D), MAJ, 'harp', 'music_box', gain=.6); hit('sea', D, 1.7, BIG); sc(T['sea'] + .5, P_(29) - .1, 108, Q(D), MAJ, 'harp', 'kalimba')
# 7: lava versus sea
hit('waitm', A, 1.6, BAD); ch(T['waitm'] + .4, T['seaf'] - .1, 132, Q(A), MIN, 'strum', .7); sc(T['seaf'], T['opp'] - .1, 112, Q(D), MAJ, 'harp', 'kalimba'); hit('opp', A, 1.6, BAD); hit('lava', A, 2); hit('vsea', D, 2); ch(T['vsea'] + .7, P_(30) - .1, 160, Q(D), MIN, 'strum', .8); dr(T['vsea'], P_(30), 37, .35)
sc(P_(30), T['know'] - .1, 144, Q(D), MAJ, 'bounce', 'banjo'); sn(T['know'], T['nfr'] - .1, D); sc(T['nfr'], T['team'] - .1, 132, Q(A), MIN, 'strum', 'kalimba', cg=.7); hit('team', C, 1.9, BIG); sc(T['team'] + .5, P_(31) - .1, 150, Q(C), MAJ, 'strum', 'banjo', cg=.75)
sn(P_(31), T['s2'] - .1, A); hit('s2', G, 1.6); ch(T['s2'] + .5, P_(32) - .1, 108, Q(G), MAJ, 'pizz', 1); sc(P_(32), T['about'] - .1, 126, Q(C), MAJ, 'strum', 'banjo', cg=.65); hit('about', C, 1.9, BIG); sc(T['about'] + .5, T['end'], 138, Q(C), MAJ, 'bounce', 'banjo'); ch(T['end'] + .1, DUR, 92, Q(C), MAJ, 'box', .9); J.append((melody, (T['end'] + .1, DUR, 92, Q(C), MAJ, 'music_box'), dict(vel=.45, gain=.85)))
def play(k):
    np.random.seed(39 + k)
    for f, a, kw in J[k::3]: f(*a, **kw)
    return buf
from multiprocessing import get_context
with get_context('fork').Pool(3) as p: buf = sum(p.map(play, range(3)))

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
