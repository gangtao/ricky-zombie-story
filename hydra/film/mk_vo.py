import json, os, sys, numpy as np, soundfile as sf
from concurrent.futures import ThreadPoolExecutor
from kokoro_onnx import Kokoro
H = os.path.dirname(os.path.abspath(__file__)); C = H + '/../../core/tts/'
L = ["A clay and sand story, by Gang and Ricky. The Hydra, and the Gray Infection! The Final Battle!",
"This is our hero. It's a hydra! And it's made of pink and white sand, and soil.",
"It can turn into anything it wants. A ball! A castle! Even something really, really big. You'll see!",
"It has a sword. And it has a shovel. Both are very useful.",
"But outside, there was an accident. Splat! And something gray began to grow.",
"It was the infection. And it was immortal! You could squash it flat... and it popped right back up.",
"It swallowed a flower. It swallowed a rock. And every piece made it bigger, and stronger!",
"The hydra tried fire. But the infection hid behind its own thick skin, and blocked it!",
"Then Gang and Ricky saw something. When the gray touched the pink and white sand... it jumped back!",
"The hydra mech had a hidden defense system! The sand itself was pushing the infection away.",
"So the final battle began. Slice! Slice! Slice! They cut the infection into pieces.",
"They launched the sword and the shovel, way up into the air. And down they came, and dug right in!",
"Gulp! Oh no. The infection ate the sword!",
"So the hydra reached inside, and pulled it right back out. Thank you very much!",
"Then the hydra began to change. Bigger... and bigger... into a giant dinosaur!",
"Stomp! Chomp! Bonk! They fought head to head.",
"Then all of its heads came out. And they breathed fire, all at once!",
"Chop! The infection cut off a head. Chop! And another one!",
"But wait. It's a hydra! Pop! Pop! The heads grew right back.",
"So they kept on cutting, deeper, and deeper, until... Boom! A piece exploded!",
"There was sand everywhere! And the hydra changed again, into a mighty sand knight.",
"It grabbed the sword, and the shovel, and pulled them both out. And the infection began to run away!",
"Smaller... and smaller... and smaller. Until it was just one tiny, gray dot.",
"And then, one big scoop of pink and white sand. Plop! The infection was defeated!",
"Gang, Ricky, and the hydra had won. And where the gray used to be, flowers began to grow.",
"See you next time!"]
lines = [dict(id=f"v{i+1:02d}", text=t, voice='bm_george', speed=.95) for i, t in enumerate(L)]
json.dump(lines, open(H + '/lines.json', 'w'), indent=1)
k = Kokoro(C + 'kokoro-v1.0.onnx', C + 'voices-v1.0.bin')
def one(l):
    x, sr = k.create(l['text'], voice=l['voice'], speed=l['speed'], lang='en-gb')
    i = np.where(np.abs(x) > .008)[0]; x = x[max(0, i[0] - 600):i[-1] + 2400]
    sf.write(H + f"/voices/{l['id']}.wav", x, sr); return l['id'], round(len(x) / sr, 3)
dur = dict(map(one, [l for l in lines if len(sys.argv) < 2 or l['id'] in sys.argv[1:]]))
if len(sys.argv) > 1: dur = {**json.load(open(H + '/voices/dur.json')), **dur}
json.dump(dur, open(H + '/voices/dur.json', 'w'), indent=1); print(dur, sum(dur.values()))
