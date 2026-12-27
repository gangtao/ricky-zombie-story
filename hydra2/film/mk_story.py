# line starts from the voice lengths plus the time each picture needs after it
import json, os
H = os.path.dirname(os.path.abspath(__file__)); D = json.load(open(H + '/voices/dur.json'))
gap = dict(zip(sorted(D), [2.6, 1.4, 1.6, 1.0, 1.8, 2.0, 2.0, 1.8, 1.8, 2.2, 2.2, 1.8, 2.2, 1.8, 3.0, 1.5, 2.0, 1.8, 3.4, 1.6, 2.4, 2.6, 4.2, 5.0, 2.4]))
t = .8; P = {}
for k in sorted(D): P[k] = round(t, 3); t += D[k] + gap.get(k, 0)
end = round(t + 1.0, 2); dur = round(end + 6)
open(H + '/story.js', 'w').write(f"""// Timeline of "The Return of the Gray Infection" (written by mk_story.py from the voice lengths)
export const DUR = {dur}, END = {end};
export const FPS = 12;
export const L = {json.dumps(P)};
export const D = {json.dumps(D)};
export const TITLE = ['The Return', 'of the Gray Infection'], SUB = 'LEVEL TWO!';
export const CREDITS = ['Story by Ricky and Dad', 'Film engine: three.js and lemo-opuscar (MIT) · voice: Kokoro TTS'];
""")
print(dur, end, P)
