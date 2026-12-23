# Arden Vul walkthrough

Walk through the ruined city and the dungeon below it in first person, in a phone or desktop browser. This is an unofficial, transformative fan work for people playing *The Halls of Arden Vul*. You need the book to run the game: this repository holds only room numbers and names from it.

## Play

Open the GitHub Pages address of this repository. To run it on your own computer, start `python3 -m http.server 8000` in this folder and open `http://localhost:8000`.

| | Phone | Computer |
|---|---|---|
| Walk | Drag on the left side, further to run | W A S D or arrows, Shift to run |
| Look | Drag on the right side (up looks up; can be inverted in Settings) | Click the view, then move the mouse (Esc frees it) |
| Stairs, ledges, doors | Tap the orange button | E |
| Jump | Tap Jump | Space |
| Throw a lit torch | Tap Torch | T |
| Climb a ladder, well or stair | Hold Hold to climb, or Skip to the end | W, or the up arrow (S to go back) |
| Choose between several ways | Tap the one you want | 1 to 4 |
| Map (tap a room number to go there) | Tap the small map | M |
| Room notes | Tap the room name at the bottom | I |
| Go to a place, level or room | Go to | F or / |
| Journal | Journal | J |
| God view (GM) | God view | G |

The strip across the top is a compass. It marks famous places and ways up and down that you have found, plus stairs close by; in GM mode it marks all of them and the secret doors. Only the nearest few are marked at once. A thrown torch lights what is round where it lands. Each thing it hits gives it an even chance of going out, and it sets nothing alight.

Go to lists the famous places and the levels, searches rooms, and takes you back to where you were. Settings has volume sliders for the music and the creature sounds, and the look speed. Time passes slowly on the surface; Time up top holds it at day or night. Sound starts after the first tap or click. On an iPhone, turn silent mode off to hear it.

Player mode shows only what you have found. GM mode adds a god view, the whole map, secret doors and full room titles. Add a room number to the address to start there, for example `#3-90`.

## Contents

- `index.html`, `app.js`, `style.css`: the built page.
- `data/`: one compressed file per level, with shapes, furniture and creatures. Creature labels and room summaries are our own words.
- `audio/`: creature sounds and three music pieces synthesised for this project by `source/sound.py` (the chatter is nonsense syllables, not recordings or words), plus the recorded area sounds, door noises, echo, waterfall and Scott Buckley's music listed under Credits.
- `tex/`: textures (some generated, some from CC0 scans), as KTX2 for the graphics chip with JPEG fallbacks.
- `models/`: CC0 scanned furniture, urns, a bust and a rat, made smaller for phones; and textured people and creatures (`p-*`) built in Blender from CC0 MakeHuman, Poly Haven and Mint assets (`source/people2.py`, `source/creatures.py`, `source/heads.py`, `source/mint.py`).
- `basis/`: the Basis Universal transcoder that unpacks KTX2, copied from three.js (Apache 2.0).
- `source/`: the page's JavaScript. Run `npm install` and `npm run build` in that folder to rebuild `app.js`.

Built with [three.js](https://threejs.org) and [meshoptimizer](https://github.com/zeux/meshoptimizer) (both MIT licence).

Settings has a Graphics choice. Automatic follows the frame rate of the device.

## Credits

**Music** by Scott Buckley, CC BY 4.0 (creativecommons.org/licenses/by/4.0), www.scottbuckley.com.au. Re-encoded to 80 kbps with loudness evened.

- 'Age of Wonder' by Scott Buckley - released under CC-BY 4.0 (the arrival)
- 'Memories of Stone' by Scott Buckley - released under CC-BY 4.0 (the ruined city)
- 'Light in Dark Places' by Scott Buckley - released under CC-BY 4.0 (great halls)
- 'Incantation' by Scott Buckley - released under CC-BY 4.0 (temples of Set)
- 'Katabasis I' by Scott Buckley - released under CC-BY 4.0 (deep levels)

Everything below is CC0.

**MakeHuman** (makehumancommunity.org): base body and shape targets (MPFB data), skins, hair, eyes and clothes from its CC0 asset packs, used for the people.

**Mint** (mint.gg/free-3d-models, listed there as CC0): the dog, goat, sheep, rat and pig models used for the beastmen's heads, and the troll (cave-troll), mummy (bandaged-mummy) and wolf spider.

**Poly Haven** (polyhaven.com)
- Fabrics and leather for the people: rough_linen, wool_boucle, brown_leather.
- Surfaces: medieval_blocks_03, rock_tile_floor, large_floor_tiles_02, floor_tiles_08 (Rob Tuytel); cobblestone_05 (Rob Tuytel); rock_face_03 (Dario Barresi, Rico Cilliers); rocky_trail, dark_wooden_planks (Amal Kumar); leafy_grass (Charlotte Baglioni).
- Models: treasure_chest, marble_bust_01 (Rico Cilliers); wine_barrel_01, ceramic_vase_01, ceramic_vase_03 (James Ray Cock); WoodenTable_01 (Ethan Place); WoodenChair_01 (Jake Mobley); GothicCabinet_01 (Kirill Sannikov); street_rat (Sean Buckley).
- Valley rock, grass and sky: Rico Cilliers, Dario Barresi, Rob Tuytel, Jarod Guest, Sergej Majboroda.

**freesound.org**: falls /s/383732 (deleted_user_7146007); cave drips /s/135150 (mlsprovideos); hall air /s/530161 (Flamiffer); rumble /s/184313 (swiftoid); secret door /s/243699 (ertfelda); stone door /s/578491 (PostProdDog); cave echo /s/455295 (Fission9).
