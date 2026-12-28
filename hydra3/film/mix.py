# Mix: synthesized foley (events.json) + narration (voices/) + score (music.wav, ducked under the voice) → mix.wav at about −14 LUFS
import sys, os, json, numpy as np, soundfile as sf, librosa
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../core/audio'))
from sfx import *
HERE = os.path.dirname(os.path.abspath(__file__))
E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']; N = int(DUR * SR)
sfxb, vob, mus = np.zeros((N, 2)), np.zeros((N, 2)), np.zeros((N, 2))
R = np.random.default_rng(5)

def tone(f0, f1, d, a=.01, tau=None, wave='sin'):
    tt = t_(d); f = np.linspace(f0, f1, len(tt)); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) if wave == 'sin' else ((ph / (2 * np.pi)) % 1 - .5) * 2
    e = np.minimum(1, tt / a) * (np.exp(-tt / tau) if tau else np.minimum(1, (d - tt) / .05))
    return x * e
def zap(d): tt = t_(d); x = tone(1800, 600, d, wave='saw') * (.6 + .4 * np.sin(2 * np.pi * 37 * tt)); return norm(bp(x, 500, 5000) + hp(noise(d), 4000) * .15) * .8

def boing(v=1): d = .5; tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(220 + 180 * np.sin(2 * np.pi * 9 * tt) * np.exp(-tt * 5)) / SR) * env_exp(d, .15)) * v
def bonk(v=1): d = .25; tt = t_(d); return norm(np.sin(2 * np.pi * 320 * tt * (1 - .8 * tt)) * env_exp(d, .05) + hp(noise(d), 800) * env_exp(d, .01) * .4) * v
def neigh(v=1): d = 1.0; tt = t_(d); f = 700 + 300 * np.sin(2 * np.pi * 7 * tt) * np.exp(-tt * 2) - 300 * tt; x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR); return norm(bp(x, 300, 3000) * np.sin(np.pi * tt / d) ** .6) * v
def moo(v=1): d = 1.2; tt = t_(d); f = 140 + 30 * np.sin(np.pi * tt / d); x = ((np.cumsum(f) / SR) % 1 - .5); return norm(lp(x, 900) * np.sin(np.pi * tt / d) ** .5) * v
def roll(d): return norm(lp(brown(d), 300) * (.7 + .3 * np.sin(2 * np.pi * 6 * t_(d)))) * .6
def glass(v=1): d = 1.2; tt = t_(d); return norm(sum(a * np.sin(2 * np.pi * f * tt) * env_exp(d, tau) for f, a, tau in [(2100, 1, .5), (3380, .6, .3), (5200, .4, .15)])) * v
def motor(d): tt = t_(d); f = 38 + 6 * np.sin(2 * np.pi * .7 * tt); x = ((np.cumsum(f) / SR) % 1 - .5); return norm(bp(x, 80, 900)) * np.minimum(1, tt / .3) * np.minimum(1, (d - tt) / .3) * .45
def shimmer(v=1): d = 2.0; out = np.zeros(int(d * SR)); [out.__setitem__(slice(int(k * .12 * SR), int(k * .12 * SR) + len(ding(.3))), out[int(k * .12 * SR):int(k * .12 * SR) + len(ding(.3))] + bp(ding(.3), 800, 9000)[:len(out) - int(k * .12 * SR)] * (1 - k / 14)) for k in range(14) if int(k * .12 * SR) + len(ding(.3)) <= len(out)]; return norm(out) * v
def buzz(v=1): d = .45; return norm(tone(110, 105, d, wave='saw')) * v * .6
def propeller(d): tt = t_(d); return norm(lp(noise(d), 700) * (.5 + .5 * np.sin(2 * np.pi * 24 * tt) ** 2)) * np.minimum(1, tt / 1.0) * np.minimum(1, (d - tt) / 1.0) * .5
def fall(v=1): d = 1.6; return norm(tone(1400, 250, d, tau=None)) * v * .7
def wind(d): return norm(bp(brown(d) + noise(d) * .05, 200, 1200)) * np.sin(np.pi * t_(d) / d) * .5
def vacuum(d): tt = t_(d); return norm(bp(noise(d), 900, 4000) * .6 + lp(((tt * 160) % 1 - .5), 600) * .4) * np.minimum(1, tt / .3) * np.minimum(1, (d - tt) / .3) * .5
def beast(v=1): d = 1.4; tt = t_(d); f = 70 + 25 * np.sin(np.pi * tt / d); x = ((np.cumsum(f) / SR) % 1 - .5) * (1 + .5 * np.sin(2 * np.pi * 31 * tt)); return norm(lp(x, 1200) + lp(noise(d), 500) * .3) * np.sin(np.pi * tt / d) ** .4 * v
def ship(d): tt = t_(d); return norm(bp(noise(d), 300, 2500) + .3 * np.sin(2 * np.pi * (220 + 40 * np.sin(2 * np.pi * 2 * tt)) * tt)) * np.minimum(1, tt / .2) * np.minimum(1, (d - tt) / .3) * .5
def splash(v=1): d = .7; return norm(hp(noise(d), 1500) * env_exp(d, .12) + glass(.4)[:int(d * SR)] * .5) * v
def clang(v=1): d = 1.0; tt = t_(d); return norm(sum(a * np.sin(2 * np.pi * f * tt) * env_exp(d, tau) for f, a, tau in [(320, 1, .3), (811, .6, .2), (1450, .4, .12), (2230, .3, .08)]) + hp(noise(d), 2000) * env_exp(d, .01)) * v
def cheer(d): tt = t_(d); return norm(sum(bp(noise(d), f * .9, f * 1.1) * (.5 + .5 * np.sin(2 * np.pi * (2 + k) * tt)) for k, f in enumerate([700, 1100, 1600, 2300]))) * np.sin(np.pi * tt / d) * .5
def crickets(d): tt = t_(d); return norm(np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 30 * tt) > .3) * (np.sin(2 * np.pi * .9 * tt) > 0)) * np.minimum(1, tt / 1.5) * np.minimum(1, (d - tt) / 1.5) * .25
def bubble(d): out = np.zeros(int(d * SR)); [out.__setitem__(slice(s, s + 2400), out[s:s + 2400] + tone(300 + R.random() * 500, 900 + R.random() * 600, .05, tau=.02)[:2400]) for s in (R.random(int(d * 8)) * (len(out) - 2400)).astype(int)]; return norm(out) * .5

def groan(v=1): d = 1.3; tt = t_(d); f = 110 - 25 * tt + 8 * np.sin(2 * np.pi * 5 * tt); x = ((np.cumsum(f) / SR) % 1 - .5); return norm(bp(x, 150, 1400) * np.sin(np.pi * tt / d) ** .6) * v
def power(d): tt = t_(d); f = 60 + 60 * tt / d; x = ((np.cumsum(f) / SR) % 1 - .5); return norm(lp(x, 600) * (.6 + .4 * np.sin(2 * np.pi * 6 * tt))) * np.minimum(1, tt / .5) * np.minimum(1, (d - tt) / .3) * .5
def march(d, v=1): out = np.zeros(int(d * SR)); [add1(out, step(.7 + .3 * R.random()), k * .21 + R.random() * .05) for k in range(int(d / .21))]; return norm(out) * v
def add1(out, x, at): s = int(at * SR); n = min(len(x), len(out) - s); out[s:s + n] += x[:n] if n > 0 else 0
def shing(v=1): d = .9; tt = t_(d); return norm(sum(a * np.sin(2 * np.pi * f * tt) * env_exp(d, tau) for f, a, tau in [(3100, 1, .35), (4700, .6, .25), (6200, .4, .15)]) + hp(noise(d), 5000) * env_exp(d, .05) * .5) * v
def thwack(v=1): d = .3; return norm(lp(noise(d), 2500) * env_exp(d, .04) + np.sin(2 * np.pi * 180 * t_(d)) * env_exp(d, .06)) * v
def boom(v=1): d = 1.2; tt = t_(d); return norm(np.sin(2 * np.pi * 55 * tt * (1 - .3 * tt)) * env_exp(d, .3) + lp(noise(d), 400) * env_exp(d, .15)) * v
def howl(v=1):
    d = 2.1; tt = t_(d); f = 300 + 190 * np.minimum(1, tt / .5) - 130 * np.clip((tt - 1.3) / .8, 0, 1) + 7 * np.sin(2 * np.pi * 5.5 * tt)
    ph = 2 * np.pi * np.cumsum(f) / SR; x = np.sin(ph) + .35 * np.sin(2 * ph) + .15 * np.sin(3 * ph)
    return norm(x * np.minimum(1, tt / .15) * np.minimum(1, (d - tt) / .5)) * v
def stomp(d): out = np.zeros(int(d * SR)); [add1(out, thump(1, 50), k * .32) for k in range(int(d / .32))]; return norm(out) * .8
def snap(v=1): d = .2; return norm(hp(noise(d), 1500) * env_exp(d, .015) + np.sin(2 * np.pi * 900 * t_(d)) * env_exp(d, .02)) * v
def magic(v=1): d = 1.3; tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(300 + 900 * tt / d) / SR) * np.sin(np.pi * tt / d) + bp(noise(d), 2000, 7000) * .3 * env_exp(d, .5)) * v
def beamsnd(d): tt = t_(d); x = tone(420, 380, d, wave='saw') * (.6 + .4 * np.sin(2 * np.pi * 23 * tt)); return norm(bp(x, 300, 3000)) * np.minimum(1, tt / .2) * np.minimum(1, (d - tt) / .2) * .7
def wobble(d): tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(200 + 120 * np.sin(2 * np.pi * (2 + 4 * tt / d) * tt)) / SR)) * np.minimum(1, tt / .3) * np.minimum(1, (d - tt) / .2) * .4
def chomp(v=1): d = .35; tt = t_(d); return norm(lp(noise(d), 1200) * env_exp(d, .05) + np.sin(2 * np.pi * 120 * tt) * env_exp(d, .08)) * v
def dizzy(d): tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(1200 + 300 * np.sin(2 * np.pi * 3 * tt)) / SR) * (np.sin(2 * np.pi * 6 * tt) > 0)) * np.minimum(1, (d - tt) / .5) * .35
def stamp(v=1): d = 1.0; tt = t_(d); return norm(np.sin(2 * np.pi * 50 * tt) * env_exp(d, .25) + lp(noise(d), 800) * env_exp(d, .08)) * v
def alarm(d): tt = t_(d); return norm(np.sin(2 * np.pi * np.where((tt * 2.5) % 1 < .5, 880, 660) * tt) * ((tt * 5) % 1 < .8)) * np.minimum(1, (d - tt) / .3) * .5
def sad(v=1): d = 1.6; out = np.zeros(int(d * SR)); [add1(out, tone(f, f * .97, .5, tau=.25, wave='saw'), k * .4) for k, f in enumerate([392, 370, 349, 330])]; return norm(lp(out, 1800)) * v
def firework(v=1): d = 1.2; return norm(boom(.6)[:int(d * SR)] * .6 + hp(noise(d), 3000) * (R.random(int(d * SR)) > .97) * env_exp(d, .6)) * v
def bed(d): return norm(lp(brown(d), 120) * (.6 + .4 * np.abs(np.sin(2 * np.pi * 3 * t_(d))))) * np.minimum(1, (d - t_(d)) / .5) * .9

def creak(d): tt = t_(d); f = 90 + 40 * np.sin(2 * np.pi * 1.3 * tt); x = ((np.cumsum(f) / SR) % 1 - .5) * (1 + .6 * np.sin(2 * np.pi * 47 * tt)); return norm(bp(x, 200, 2500)) * np.minimum(1, tt / .1) * np.minimum(1, (d - tt) / .2) * .6
def horn(v=1): d = 1.4; tt = t_(d); x = sum(((tt * f) % 1 - .5) * a for f, a in [(147, 1), (220, .6), (294, .4)]); return norm(lp(x, 1400)) * np.minimum(1, tt / .15) * np.minimum(1, (d - tt) / .3) * v
def zipsnd(d): return norm(tone(900, 2600, d, wave='saw') * .5 + hp(noise(d), 3000) * .4) * np.minimum(1, (d - t_(d)) / .1) * .6
def splat(v=1): d = .4; return norm(lp(noise(d), 2200) * env_exp(d, .07)) * v
def sting(v=1): d = 1.6; out = np.zeros(int(d * SR)); [add1(out, tone(f, f, .9, tau=.4, wave='saw'), k * .18) for k, f in enumerate([330, 311, 466])]; return norm(lp(out, 2500)) * v
def strain(d): tt = t_(d); f = 160 + 120 * tt / d; x = ((np.cumsum(f) / SR) % 1 - .5) * (1 + .3 * np.sin(2 * np.pi * 9 * tt)); return norm(bp(x, 200, 1500)) * np.minimum(1, tt / .2) * np.minimum(1, (d - tt) / .2) * .5
def cracksnd(d): out = np.zeros(int(d * SR)); [add1(out, snap(.5 + .5 * R.random()), R.random() * (d - .2)) for _ in range(int(d * 14))]; return norm(out + lp(brown(d), 200) * .5) * .8
def suck(d): return norm(tone(1600, 120, d, wave='saw') * .5 + bp(noise(d), 500, 4000) * np.linspace(1, 0, int(d * SR)) * .5) * .7

def rattle(v=1): d = .6; out = np.zeros(int(d * SR)); [add1(out, hp(noise(.04), 2500) * env_exp(.04, .008) * (.5 + .5 * R.random()), R.random() * (d - .05)) for _ in range(9)]; return norm(out) * v
def creep(d): tt = t_(d); f = 49 + 3 * np.sin(2 * np.pi * .5 * tt); x = ((tt * f) % 1 - .5) + ((tt * f * 1.5 * 1.01) % 1 - .5) * .5; return norm(lp(x, 400) + bp(noise(d), 300, 900) * .2) * np.minimum(1, tt / .8) * np.minimum(1, (d - tt) / .6) * .6
def jet(d): tt = t_(d); return norm(hp(noise(d), 900) * (.4 + .6 * tt / d) + tone(300, 900, d, wave='saw') * .2) * np.minimum(1, tt / .1) * np.minimum(1, (d - tt) / .3) * .6
def clunk(v=1): d = .4; tt = t_(d); return norm(np.sin(2 * np.pi * 140 * tt) * env_exp(d, .05) + sum(a * np.sin(2 * np.pi * f * tt) * env_exp(d, .08) for f, a in [(620, .5), (1310, .3)]) + lp(noise(d), 3000) * env_exp(d, .01) * .4) * v
def wavesnd(v=1): d = 1.4; tt = t_(d); return norm(bp(noise(d), 200, 3000) * np.sin(np.pi * np.minimum(1, tt / 1.0)) ** 2 + lp(brown(d), 300) * .5 * np.sin(np.pi * tt / d)) * v
def freezesnd(v=1): d = 1.4; tt = t_(d); return norm(hp(noise(d), 4000) * env_exp(d, .4) * .5 + sum(np.sin(2 * np.pi * f * tt) * env_exp(d, .5) * a for f, a in [(1760, 1), (2637, .6), (3520, .4)]) + tone(1200, 200, d) * .3) * v
def unfreezesnd(v=1): d = 1.0; return norm(tone(200, 1400, d, wave='saw') * .4 + hp(noise(d), 2000) * np.linspace(0, 1, int(d * SR)) * .4) * np.minimum(1, (d - t_(d)) / .15) * v
def purr(d): tt = t_(d); x = lp(noise(d), 260) * (.35 + .65 * (np.sin(2 * np.pi * 24 * tt) > 0)) + .4 * np.sin(2 * np.pi * 52 * tt) * (.5 + .5 * np.sin(2 * np.pi * 24 * tt)) + .3 * bp(noise(d), 300, 900) * (np.sin(2 * np.pi * 24 * tt) > .2); return norm(x) * np.sin(np.pi * tt / d) ** .6
def crackle(d): out = lp(brown(d), 500) * .25; [add1(out, hp(noise(.03), 1200) * env_exp(.03, .006) * (.3 + .7 * R.random()) * 2.2, R.random() * (d - .05)) for _ in range(int(d * 9))]; return norm(out) * np.minimum(1, t_(d) / .4) * np.minimum(1, (d - t_(d)) / 1.0)
def meow(v=1): d = .8; tt = t_(d); f = 520 + 330 * np.sin(np.pi * np.minimum(1, tt / .55)) - 180 * np.clip((tt - .5) / .3, 0, 1); ph = 2 * np.pi * np.cumsum(f) / SR; y = np.sin(ph) + .5 * np.sin(2 * ph) + .3 * np.sin(3 * ph); return norm(bp(y, 400, 3200) * np.minimum(1, tt / .06) * np.minimum(1, (d - tt) / .25)) * v

def sandsnd(d): tt = t_(d); return norm(bp(noise(d), 2200, 9000) * (.55 + .45 * lp(noise(d), 14) / .02 * .1) + hp(noise(d), 3000) * (R.random(int(d * SR)) > .985) * 1.5)[:int(d * SR)] * np.minimum(1, tt / .15) * np.minimum(1, (d - tt) / .35)
def squelch(v=1): d = .34; tt = t_(d); f = R.uniform(170, 260) * (1 + 1.6 * tt / d); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / d) ** 2 * (.6 + .4 * np.sin(2 * np.pi * 31 * tt)) + lp(noise(d), 1400) * np.sin(np.pi * tt / d) ** 3 * .7) * v
def gulpsnd(v=1): d = .55; tt = t_(d); f = 420 * np.exp(-tt * 5) + 90 + 160 * np.exp(-((tt - .32) / .05) ** 2); return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * (env_exp(d, .12) + np.exp(-((tt - .32) / .06) ** 2) * .9)) * v
def flamesnd(d): tt = t_(d); return norm(lp(brown(d), 900) * .9 + bp(noise(d), 400, 2600) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 5.3 * tt + 2 * np.sin(9 * tt))))) * np.minimum(1, tt / .12) * np.minimum(1, (d - tt) / .4)
def shovelsnd(v=1): d = .5; tt = t_(d); return norm(bp(noise(d), 900, 6000) * np.sin(np.pi * np.minimum(1, tt / .4)) ** 1.5 + lp(noise(d), 500) * env_exp(d, .05)) * v
def rollsnd(d): tt = t_(d); return norm(lp(brown(d), 240) * (.6 + .4 * np.sin(2 * np.pi * 3.5 * tt))) * np.minimum(1, tt / .3)
def squeaksnd(v=1): d = .22; tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(1500 + 900 * np.sin(np.pi * tt / d)) / SR) * np.sin(np.pi * tt / d)) * v
def drumsnd(v=1): out = np.zeros(int(1.2 * SR)); [add1(out, thump(1, 62), k) for k in (0, .16, .32, .56)]; return norm(out) * v
def rexsnd(v=1, lo=1.0):
    d = 1.9; tt = t_(d); f = (95 + 70 * np.sin(np.pi * np.minimum(1, tt / .9)) - 40 * tt / d) * lo; ph = np.cumsum(f) / SR; x = ((ph % 1) - .5) + .7 * ((ph * .503 % 1) - .5) + .4 * ((ph * 1.98 % 1) - .5)
    x = x * (1 + .7 * np.sin(2 * np.pi * 27 * tt * (1 + .1 * np.sin(5 * tt)))) + lp(noise(d), 1800) * .55; return norm(np.tanh(1.6 * norm(bp(x, 60, 2600)))) * np.minimum(1, tt / .08) * np.minimum(1, (d - tt) / .7) * v
def seasnd(v=1):
    d = 2.2; tt = t_(d); f = 230 + 160 * np.sin(np.pi * np.minimum(1, tt / 1.2)) + 14 * np.sin(2 * np.pi * 8 * tt); y = np.sin(2 * np.pi * np.cumsum(f) / SR) * .35
    return norm(rexsnd(1, .62)[:int(1.9 * SR)] + (y + .2 * bp(noise(d), 400, 1500))[:int(1.9 * SR)]) * v
def birdsnd(v=1):
    out = np.zeros(int(1.1 * SR)); n = int(R.integers(2, 5)); f0 = R.uniform(1500, 2600); up = R.choice([-1, 1])
    for k in range(n): d = .12; tt = t_(d); add1(out, np.sin(2 * np.pi * np.cumsum(f0 + up * 700 * tt / d + 180 * np.sin(2 * np.pi * 30 * tt)) / SR) * np.sin(np.pi * tt / d), k * .19)
    return norm(out) * v
G = dict(rex=.62, sea=.62, bird=.13, sand=.2, squelch=.4, gulp=.7, flame=.45, shovel=.45, roll=.45, squeak=.4, drum=.5, vacuum=.2, beast=.6, cracks=.55, meow=.3, glass=.3, propeller=.6, motor=.3, purr=.55, crackle=.22, click=.5, clack=.4, crash=.6, whoosh=.3, thump=.5, step=.12, ding=.3, title=.3, chapter=.25, poof=.45, boing=.4, bonk=.6, moo=.5, roar=.6, clang=.45, cheer=.4, lamp=.5, shimmer=.3,
         groan=.35, power=.3, march=.35, shing=.35, thwack=.5, boom=.6, rumble=.7, stomp=.6, howl=.45, snap=.5, magic=.4, beam=.35, wobble=.25, thud=.6, chomp=.5, dizzy=.3, stamp=.8, pop=.4, alarm=.3, sad=.4, fall=.25, firework=.5, creak=.4, horn=.35, zip=.4, splat=.4, sting=.4, strain=.3, crack=.6, suck=.45, tick=.25, rattle=.35, creep=.45, jet=.4, clunk=.5, freeze=.6, unfreeze=.5, wave=.6, splash=.6, zap=.4, wind=.35, ship=.3, buzz=.3, bubble=.4, crickets=.3)
for e in E['ev']:
    ty, t, v, d = e['type'], e['t'], e.get('v', 1.0), e.get('d', 1.0); pan = float(R.uniform(-.25, .25))
    x = {'rex': lambda: rexsnd(v), 'sea': lambda: seasnd(v), 'bird': lambda: birdsnd(v), 'sand': lambda: sandsnd(d) * v, 'squelch': lambda: squelch(v), 'gulp': lambda: gulpsnd(v), 'flame': lambda: flamesnd(d) * min(v, 1), 'shovel': lambda: shovelsnd(v), 'roll': lambda: rollsnd(d) * v, 'squeak': lambda: squeaksnd(v), 'drum': lambda: drumsnd(v), 'vacuum': lambda: vacuum(d) * v, 'meow': lambda: meow(v), 'glass': lambda: glass(v), 'propeller': lambda: propeller(d) * v, 'motor': lambda: motor(d) * v, 'purr': lambda: purr(d) * v, 'beast': lambda: beast(v), 'cracks': lambda: cracksnd(d), 'crackle': lambda: crackle(d) * v, 'click': lambda: click(e.get('pitch', 1.0) * R.uniform(.95, 1.05), v), 'clack': lambda: clack(R.uniform(.8, 1.3), v), 'crash': lambda: crash(v), 'whoosh': lambda: whoosh(.4, v),
         'thump': lambda: thump(v), 'step': lambda: step(v), 'ding': lambda: ding(v), 'title': lambda: pop(v), 'chapter': lambda: click(.8, v), 'poof': lambda: norm(lp(noise(.6), 1500) * env_exp(.6, .12)) * v,
         'boing': lambda: boing(v), 'bonk': lambda: bonk(v), 'moo': lambda: moo(v), 'roar': lambda: beast(v), 'clang': lambda: clang(v), 'cheer': lambda: cheer(d) * v, 'lamp': lambda: click(.6, v), 'shimmer': lambda: shimmer(v),
         'groan': lambda: groan(v), 'power': lambda: power(d) * v, 'march': lambda: march(d, v), 'shing': lambda: shing(v), 'thwack': lambda: thwack(v), 'boom': lambda: boom(v), 'rumble': lambda: bed(d) * v,
         'stomp': lambda: stomp(d), 'howl': lambda: howl(v), 'snap': lambda: snap(v), 'magic': lambda: magic(v), 'beam': lambda: beamsnd(d), 'wobble': lambda: wobble(d), 'thud': lambda: thump(v, 60), 'chomp': lambda: chomp(v),
         'dizzy': lambda: dizzy(d), 'stamp': lambda: stamp(v), 'pop': lambda: pop(v), 'alarm': lambda: alarm(d), 'sad': lambda: sad(v), 'fall': lambda: fall(v), 'firework': lambda: firework(v), 'creak': lambda: creak(d), 'horn': lambda: horn(v), 'zip': lambda: zipsnd(d), 'splat': lambda: splat(v), 'sting': lambda: sting(v), 'strain': lambda: strain(d) * v, 'crack': lambda: cracksnd(d), 'suck': lambda: suck(d), 'tick': lambda: click(R.uniform(1.6, 2.2), v), 'rattle': lambda: rattle(v), 'creep': lambda: creep(d), 'jet': lambda: jet(d) * v, 'clunk': lambda: clunk(v), 'freeze': lambda: freezesnd(v), 'unfreeze': lambda: unfreezesnd(v), 'wave': lambda: wavesnd(v), 'splash': lambda: splash(v), 'zap': lambda: zap(d) * v, 'wind': lambda: wind(d) * v, 'ship': lambda: ship(d), 'buzz': lambda: buzz(v), 'bubble': lambda: bubble(d), 'crickets': lambda: crickets(d)}.get(ty)
    if x is None: continue
    add(sfxb, x(), t, G[ty], 0 if ty in ('title', 'chapter', 'cheer', 'rumble', 'stamp', 'march') else pan)

# narration
VO = {v['id']: v for v in json.load(open(os.path.join(HERE, 'lines.json')))}
import re
times = {f'v{i:02d}': t for i, t in enumerate(E['P']) if i}
vmask = np.zeros(N)
for vid, t in times.items():
    x, sr = sf.read(os.path.join(HERE, 'voices', vid + '.wav'))
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: x = librosa.resample(x, orig_sr=sr, target_sr=SR)
    #: x = norm(bp(x, 380, 3400) + hp(noise(len(x) / SR), 3000) * .015, .9)   # Dave on the radio
    x = compress(norm(x, .9), .3, 3)
    add(vob, x, t, .9, 0); s = int(t * SR); vmask[s:s + len(x)] = 1
m, sr = sf.read(os.path.join(HERE, 'music.wav'))
mus[:min(N, len(m))] = m[:N]
# duck music ~40% under narration (smoothed)
from scipy.ndimage import uniform_filter1d
duck = 1 - .45 * np.clip(uniform_filter1d(vmask, int(.4 * SR)) * 1.5, 0, 1)
bed0 = mus * .5 * duck[:, None] + sfxb * .8 * (1 - .4 * np.clip(uniform_filter1d(vmask, int(.25 * SR)) * 1.5, 0, 1))[:, None]
# keep every spoken line at least 9 dB above music and effects
rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9); rideg = np.ones(N)
for vid, t in times.items():
    n = len(sf.read(os.path.join(HERE, 'voices', vid + '.wav'))[0]) / 24000
    k = t
    while k < t + n - .3:
        a, b = int(k * SR), int(min(k + 1.0, t + n) * SR); d = rms(vob[int(t * SR):int((t + n) * SR)]) - rms(bed0[a:b]); rideg[a:b] = np.minimum(rideg[a:b], 10 ** (min(0, d - 9) / 20)); k += 1.0
rideg = uniform_filter1d(rideg, int(.3 * SR)); bed0 *= rideg[:, None]
mix = bed0 + vob
for vid, t in times.items():
    n = len(sf.read(os.path.join(HERE, 'voices', vid + '.wav'))[0]) / 24000; a, b = int(t * SR), int((t + n) * SR); print(vid, '%.1f' % (rms(vob[a:b]) - rms(bed0[a:b])), end=' | ')
# loudness → −14 LUFS
import pyloudnorm as pyln
L = pyln.Meter(SR).integrated_loudness(mix); mix *= 10 ** ((-14 - L) / 20)
mix = np.stack([limit(mix[:, 0], .95), limit(mix[:, 1], .95)], 1)
sf.write(os.path.join(HERE, 'mix.wav'), mix.astype(np.float32), SR)
print('mix.wav', DUR, 'LUFS was', round(L, 1))
