import json, os, sys, numpy as np, soundfile as sf
from concurrent.futures import ThreadPoolExecutor
from kokoro_onnx import Kokoro
H = os.path.dirname(os.path.abspath(__file__)); C = H + '/../../core/tts/'
L = ['Another clay and sand story, by Ricky and Dad. Jurassic Park Island!',
 'Ricky and Dad had a good, long rest in Hawaii, with their whole team.',
 'There was the Hydra, their hero! And the gray infection. And the white infection. So with Ricky, and Dad, that makes five!',
 'And all five were ready for a new adventure. But where should they go?',
 'How about an island? An island like Jurassic Park!',
 'So they got on a big, big ship. And they sailed straight from Hawaii, across the deep blue sea.',
 'And there it was. Jurassic Park Island!',
 'They walked right in to explore. Look! A long, long neck!',
 'But then... stomp. Stomp. Stomp. What was that?',
 'Roar! It was a T-Rex! The king of the dinosaurs!',
 'It was a big fight! The Hydra breathed fire. And the gray infection grabbed the T-Rex by the tail!',
 'But the T-Rex was so strong. It spun around, and around, and everybody went flying!',
 'And then, the sea started to bubble.',
 'Splash! A super big dinosaur came out of the sea! It was even bigger than the T-Rex!',
 'Uh oh. A T-Rex on one side, and a sea dinosaur on the other. And the team was stuck in the middle!',
 'But then, they had a great idea. What if the two dinosaurs fight each other?',
 'Hey, T-Rex! Over here! Hey, sea dinosaur! Over here! And they both came running.',
 'Three, two, one... jump! And bonk! They bumped right into each other.',
 'Now the T-Rex was mad at the sea dinosaur. And the sea dinosaur was mad at the T-Rex!',
 'Chomp! Splash! Roar! It was the biggest dinosaur fight ever!',
 'They fought, and they fought, until they were both very, very tired.', "Now! It was the team's big chance. And all five of them attacked, at the same time!", 'Boom! The T-Rex, and the sea dinosaur, were both defeated!',
 'And now, Ricky is the owner of Jurassic Park!',
 'He runs the whole park. And he creates lots of new kinds of dinosaurs. A rainbow one! A flower one! And one with three heads!',
 'And lots, and lots, of tourists came to see them.',
 'And you know the rule. When you defeat them, they join your team!', "What a good ending. See you next time, at Ricky's Jurassic Park!"]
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
