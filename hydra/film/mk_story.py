# line starts from the voice lengths plus the time each picture needs after it
import json, os
H = os.path.dirname(os.path.abspath(__file__)); D = json.load(open(H + '/voices/dur.json'))
gap = dict(v01=2.6, v02=.9, v03=1.4, v04=1.3, v05=1.7, v06=1.3, v07=1.2, v08=1.9, v09=1.2, v10=1.6, v11=1.3, v12=1.4, v13=1.3, v14=1.2, v15=2.4, v16=3.0, v17=2.2, v18=1.2, v19=1.8, v20=2.2, v21=1.6, v22=1.7, v23=1.3, v24=2.2, v25=1.4)
t = .8; P = {}
for k in sorted(D): P[k] = round(t, 3); t += D[k] + gap.get(k, 0)
end = round(t + 1.0, 2); dur = round(end + 6)
open(H + '/story.js', 'w').write(f"""// Timeline of "The Hydra and the Gray Infection" (written by mk_story.py from the voice lengths)
export const DUR = {dur}, END = {end};
export const FPS = 12;
export const L = {json.dumps(P)};
export const D = {json.dumps(D)};
export const TITLE = ['The Hydra', '& the Gray Infection'], SUB = 'THE FINAL BATTLE';
export const CREDITS = ['Story by Gang and Ricky', 'Film engine: three.js and lemo-opuscar (MIT) · voice: Kokoro TTS'];
""")
print(dur, end, P)
