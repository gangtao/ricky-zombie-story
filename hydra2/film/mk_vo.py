import json, os, sys, numpy as np, soundfile as sf
from concurrent.futures import ThreadPoolExecutor
from kokoro_onnx import Kokoro
H = os.path.dirname(os.path.abspath(__file__)); C = H + '/../../core/tts/'
L = ['Another clay and sand story, by Ricky and Dad. The Return, of the Gray Infection!', "Ricky and Dad were having a nice day with the Hydra. But they didn't notice... the gray infection was back!",
"Uh oh! But wait. This time, it's on our side!",
"That's the rule. When you defeat an infection, it joins your team, and it helps you.",
"And it ate some stuff. So now, it's much, much bigger than yesterday!",
"But the gray one was just level one. Here comes a new infection. A white one! It's smaller... but it's stronger.", 'Yum, yum, yum! It took a giant bite out of the gray infection. And it turned a whitish gray.', "Then, one little white piece went deep, deep, into the gray infection's stomach. And now, no one knows where it is.", 'There was sticky infection glue everywhere! So the gray infection sucked it all up, right back into its body.',
'But then, the whitish gray infection pulled Ricky and Dad down, under the ground!',
'Luckily, Ricky had his armor, and his giant potion. Glug, glug, glug! And he grew into a giant!',
'He grabbed the infection, and he stretched it out. Look how long! Stretch... stretch... stretch!',
'Then they climbed up one of the poles, and popped right back up to the surface.', "But the infection came up, too. And it cut, and cut, and cut the Hydra's heads, until there was only one head left!",
"But wait. It's a Hydra! All four heads grew right back. And they breathed fire!", 'The infection broke into a bunch of pieces. But then, the pieces fused back into one!',
'So first, they shrank it. Then they put it in a pot, and covered it with sand.', "But it stretched, and it stretched, until it had enough infection to reach out. And now, it's out!", 'So the Hydra got a thick, bright sword. And everyone attacked! The gray infection, and Ricky, and Dad!',
'Boom! The white infection was defeated.', "And you know the rule. Now, it's on our side, too!", 'The Hydra wanted a holiday. So he led the whole team to Hawaii! Hawaii is a big island.',
'They went swimming in the sea.',
'And they enjoyed a barbecue, while the Hydra danced for them!',
'And after the barbecue, Ricky and Dad had a very, very good sleep.',
'Good night, Ricky. Good night, Dad. Good night, Hydra.']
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
