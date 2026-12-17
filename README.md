# The Secret Zombie Operation

A story told by Ricky (家宝), age 8, together with Gemini, made into a brick-toy animation and a printable comic.
Mr. Momo is Ricky's stuffed cow; everyone else comes from his brick minifigures and parts, in a blocky,
Minecraft-style world.

家宝（8 岁）和 Gemini 一起讲的故事，做成了积木玩具风格的动画和可以打印的漫画书。

| Folder | What is in it |
|---|---|
| `story/` | The story, six chapters, English with a Chinese translation |
| `film/` | Source of the 150-second animation (three.js, rendered frame by frame), narration lines, voice clips, score and sound-effect scripts |
| `comic/` | The comic book PDF (one panel per narration line, six panels a page), US Letter, ready to print |

## Building the film

The film runs on the toolkit of [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) (MIT), whose Brick Toy
style it adapts.

```sh
git clone https://github.com/lemomo-ai/lemo-opuscar && cd lemo-opuscar && npm install
cp -r /path/to/ricky-zombie-story/film films/ricky
node core/render/still.mjs films/ricky 54                 # one still
python films/ricky/music.py && node core/render/events.mjs films/ricky --q ev=1 && python films/ricky/mix.py
node core/render/video.mjs films/ricky --fps 24 --workers 4 --out films/ricky/out/video24.mp4
sh core/render/mux.sh films/ricky/out/video24.mp4 films/ricky/mix.wav secret-zombie-operation.mp4 24
```

Render on a machine with a GPU (about 7 minutes on an Apple-silicon Mac; software rendering takes hours).
`?lq=1` renders a quick low-quality preview, `?nohud=1` leaves out subtitles and cards (used for the comic).
To change the voice, edit `film/lines.json` and run lemo-opuscar's `core/tts/tts.py film/lines.json film/voices`.

## Credits

- Story: Ricky, age 8 (told with Mr. Momo)
- Brick geometry and plastic materials (`film/bricks.js`) and the render pipeline: lemo-opuscar by Lemomo, MIT License
- Wood texture and desk lamp: Poly Haven, CC0 · Voice: Kokoro TTS (Apache-2.0) · Font: Fredoka (SIL OFL 1.1)
- Spider-Man, Minecraft and LEGO are trademarks of their owners; this is a child's home story with generic, brick-built toys and is not affiliated with them.

## Season 2: Battle for the Bed Base / 第二季：床上基地保卫战

Spider-Man's zombie crew attacks the base Steve and Ricky built on the bed. A giant raptor joins in, a new villain in a spiky helmet goes after the pet cow, and the Owner of the game bans the crew forever. The film is 1:50 long, in English, in the same brick-toy style as season 1.

| Folder | What's inside |
|---|---|
| `season2/story.md` | The season 2 story in English and Chinese |
| `season2/film/` | Film source (`films/ricky2` in lemo-opuscar): the bed set, the raptor, the villain's helmet and staff, the pickaxe, the blocks and the ban sign (`figs2.js`), plus the narration voices, music and mix scripts |

To build it, copy `season2/film/` to `films/ricky2` in a lemo-opuscar checkout. Then run `python3 music.py`, `node core/render/events.mjs films/ricky2 --q ev=1`, `python3 mix.py`, `node core/render/video.mjs films/ricky2`, and `sh core/render/mux.sh`, the same steps as season 1. The finished mp4 (76 MB) isn't kept in the repo.
