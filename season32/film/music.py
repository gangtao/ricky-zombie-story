# Original score for "The Snaky Mech" (season 32): the season's little tune, re-dressed for each scene.
# Instruments are physically modelled (core/audio/pluck.py: banjo, guitar, pizzicato bass, harp, music box, kalimba).
import sys, os, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import SR, lp, hp, norm, add, thump
import pluck as P

HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 270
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

# 1: the upgrade workshop
PEN = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]
scene(0, P_(2), 124, NOTE(G), MAJ, 'strum', 'banjo', cg=.7); chord_hit(3.8, NOTE(G), .8)
scene(P_(2), T['pack'] - .1, 118, NOTE(C), MAJ, 'bounce', 'banjo'); chord_hit(T['pack'], NOTE(C), 1.1); scene(T['pack'] + .3, P_(4), 108, NOTE(C), PEN, 'harp', 'kalimba', gain=.7); chord_hit(T['inf'], NOTE(C) + 7, 1.1)
scene(P_(4), T['dyn'] - .1, 126, NOTE(D), MAJ, 'pizz', 'banjo'); chord_hit(T['ten'], NOTE(D) + 5, 1.2); chords(T['dyn'], T['boom'] - .15, 150, NOTE(D), MIN, 'pizz', 1.1); chord_hit(T['boom'], NOTE(D) - 12, 1.5, (0, 6, 12)); scene(T['surv'] - .3, P_(6), 134, NOTE(D), MAJ, 'bounce', 'banjo')
scene(P_(6), T['horse'] - .1, 122, NOTE(F), MAJ, 'bounce', 'banjo'); chord_hit(T['horse'], NOTE(F), 1.2); scene(T['biome'], P_(7), 160, NOTE(F), MAJ, 'strum', 'banjo', cg=.75); scene(P_(7), T['reveal'] - 3.0, 112, NOTE(A), MIN, 'pizz', 'banjo'); chord_hit(T['crea'], NOTE(A), 1.0)
# 2: the Snaky Mech
drone(T['reveal'] - 3.0, T['fast'], 31, .35); chord_hit(T['reveal'], NOTE(E) - 12, 1.6, (0, 7, 12, 16)); scene(T['reveal'] + .5, P_(9), 146, NOTE(E), MIN, 'strum', 'banjo', cg=.8); [chord_hit(T[k], NOTE(E) + n, 1.1) for k, n in (('fast', 0), ('long', 3), ('huge', 7))]
scene(P_(9), P_(10), 104, NOTE(C), MIN, 'pizz', 'kalimba', gain=.65); chord_hit(T['back'], NOTE(C), 1.0); chords(P_(10), T['same'] - .1, 158, NOTE(C), MIN, 'strum', .8); chord_hit(T['same'], NOTE(C) - 12, 1.5, (0, 6, 12)); drone(T['same'], P_(11), 29, .3); chords(T['same'] + .6, P_(11), 112, NOTE(C), MIN, 'pizz', 1.0)
chords(P_(11), P_(12), 148, NOTE(D), MIN, 'pizz', 1.1); chord_hit(T['punch'], NOTE(D) - 12, 1.6, (0, 6, 12)); drone(T['suck'], T['except1'], 33, .35); chords(P_(12), T['except1'] - .1, 166, NOTE(D), MIN, 'strum', .75); chord_hit(T['except1'], NOTE(D) + 12, 1.2); scene(T['except1'] + .4, P_(13), 134, NOTE(D), MAJ, 'bounce', 'banjo')
# 3: charge!
scene(P_(13), T['grow'][0] - .1, 140, NOTE(G), MAJ, 'bounce', 'banjo'); [chord_hit(x, NOTE(G) + 4 * i, 1.2) for i, x in enumerate(T['grow'])]; chords(T['charge'], T['out'] - .1, 172, NOTE(G), MIN, 'strum', .85); chord_hit(T['mass'], NOTE(G), 1.4)
scene(T['out'], P_(16), 154, NOTE(G), MAJ, 'strum', 'banjo', cg=.75); chord_hit(T['beam'], NOTE(G), 1.4); scene(P_(16), P_(17), 116, NOTE(A), MIN, 'pizz', 'banjo'); [chord_hit(T[k], NOTE(A) + n, 1.0) for k, n in (('wrap1', 0), ('some', 3), ('wrap2', 5), ('all', 12))]; scene(P_(17), P_(18), 144, NOTE(A), MAJ, 'bounce', 'banjo')
# 4: Error! Error!
chords(P_(18), T['slam'][0] - .1, 160, NOTE(E), MIN, 'pizz', 1.1); [chord_hit(x, NOTE(E) - 12 + [0, 3, 5, 7, 8, 10, 12, 14, 15, 19][i], 1.1) for i, x in enumerate(T['slam'])]
chords(P_(19), T['hit'] - .1, 152, NOTE(E), MIN, 'strum', .75); chord_hit(T['hit'], NOTE(E), 1.5); scene(T['hit'] + .4, T['ctl'] - .4, 132, NOTE(E), MIN, 'pizz', 'banjo')
[chord_hit(x, NOTE(E) + 12, 1.2, (0, 1, 6)) for x in T['err']]; drone(T['err'][0], T['press'], 29, .35); chords(T['err'][1] + .4, P_(21), 176, NOTE(E), MIN, 'pizz', 1.1); chords(P_(21), T['press'] - .1, 184, NOTE(E), MIN, 'pizz', 1.1); chord_hit(T['press'], NOTE(E), 1.2); chord_hit(T['stable'], NOTE(E) + 4, 1.6); scene(T['stable'] + .4, P_(22), 138, NOTE(E), MAJ, 'bounce', 'banjo')
chords(P_(22), T['rip'] - .1, 162, NOTE(D), MIN, 'pizz', 1.1); chord_hit(T['rip'], NOTE(D), 1.5); scene(T['rip'] + .4, P_(23), 140, NOTE(D), MAJ, 'strum', 'banjo', cg=.7); chords(P_(23), T['fire'] - .1, 130, NOTE(D), MIN, 'pizz', 1.0); chord_hit(T['fire'], NOTE(D), 1.3); chords(T['fire'] + .2, T['giant'] - .1, 174, NOTE(D), MIN, 'strum', .8)
chord_hit(T['giant'], NOTE(D) - 12, 1.6); chord_hit(T['fall'], NOTE(D) - 12, 1.5, (0, 6, 12)); scene(T['fall'] + .8, T['nope'] - .1, 150, NOTE(G), MAJ, 'strum', 'banjo', cg=.7)
# 5: hacked!
chord_hit(T['nope'], NOTE(D), 1.2, (0, 6)); drone(T['hack'], T['wreck'], 31, .4); chords(T['hack'], T['smack'] - .1, 156, NOTE(D), MIN, 'pizz', 1.1); chord_hit(T['smack'], NOTE(D), 1.4, (0, 6)); chord_hit(T['wreck'], NOTE(D) - 12, 1.6, (0, 6, 12)); drone(T['wreck'], P_(26), 29, .3); chords(T['wreck'] + .8, P_(26), 84, NOTE(D), MIN, 'pizz', 1.2)
chords(P_(26), T['ten10'][0] - .1, 160, NOTE(A), MIN, 'pizz', 1.1); [chord_hit(x, NOTE(A) + i, .8, (0, 7)) for i, x in enumerate(T['ten10'])]; scene(T['toast'], P_(27), 148, NOTE(A), MIN, 'bounce', 'banjo')
chords(P_(27), P_(28), 164, NOTE(A), MIN, 'strum', .8); chord_hit(T['snake'], NOTE(A), 1.4); chords(P_(28), P_(29), 172, NOTE(C), MIN, 'pizz', 1.1); chord_hit(T['ooc'], NOTE(C), 1.2, (0, 6)); chords(P_(29), T['down'] - .1, 180, NOTE(C), MIN, 'strum', .85); melody(P_(29) + .2, T['down'] - .1, 180, NOTE(C), MIN, 'banjo', vel=.55, gain=.4); chord_hit(T['down'], NOTE(C) - 12, 1.6); chord_hit(T['shook'], NOTE(C), 1.4); scene(T['shook'] + .5, P_(30), 120, NOTE(C), MAJ, 'pizz', 'banjo')
# 6: the biggest party yet
chords(P_(30), T['rebuild'] - .1, 90, NOTE(G), MIN, 'pizz', 1.0); chords(T['rebuild'], P_(31), 150, NOTE(G), PEN, 'harp', 1.1); chord_hit(T['rebuild'], NOTE(G), 1.4)
scene(P_(31), P_(32), 144, NOTE(G), MAJ, 'strum', 'banjo', cg=.75); chord_hit(T['party'], NOTE(G), 1.2); scene(P_(32), T['battle'] - .1, 168, NOTE(D), MAJ, 'bounce', 'banjo'); scene(T['battle'], P_(33), 160, NOTE(D), MAJ, 'strum', 'banjo', cg=.75); scene(P_(33), T['end'], 134, NOTE(G), MAJ, 'strum', 'banjo', cg=.7)
chords(T['end'], DUR, 96, NOTE(G), MAJ, 'box', .9); melody(T['end'], DUR, 96, NOTE(G), MAJ, 'music_box', vel=.45, gain=.85)

fade = np.ones(len(buf)); n = int(3 * SR); fade[-n:] = np.linspace(1, 0, n); buf *= fade[:, None]
buf = norm(buf, .9)
sf.write(os.path.join(HERE, 'music.wav'), buf.astype(np.float32), SR)
print('music.wav', len(buf) / SR)
