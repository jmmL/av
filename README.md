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
| Choose between several ways | Tap the one you want | 1 to 4 |
| Map (tap a room number to go there) | Tap the small map | M |
| Room notes | Tap the room name at the bottom | I |
| Go to a place, level or room | Go to | F or / |
| Journal | Journal | J |
| God view (GM) | God view | G |

Go to lists the famous places and the levels, searches rooms, and takes you back to where you were. Settings has volume sliders for the music and the creature sounds, and the look speed. Sound starts after the first tap or click. On an iPhone, turn silent mode off to hear it.

Player mode shows only what you have found. GM mode adds a god view, the whole map, secret doors and full room titles. Add a room number to the address to start there, for example `#3-90`.

## Contents

- `index.html`, `app.js`, `style.css`: the built page.
- `data/`: one compressed file per level, with shapes, furniture and creatures. Creature labels and room summaries are our own words.
- `audio/`: the music and creature sounds, all synthesised for this project by `source/sound.py`. The chatter is nonsense syllables, not recordings or words.
- `tex/`: generated textures, as KTX2 for the graphics chip with JPEG fallbacks.
- `basis/`: the Basis Universal transcoder that unpacks KTX2, copied from three.js (Apache 2.0).
- `source/`: the page's JavaScript. Run `npm install` and `npm run build` in that folder to rebuild `app.js`.

Built with [three.js](https://threejs.org) and [meshoptimizer](https://github.com/zeux/meshoptimizer) (both MIT licence).

Settings has a Graphics choice. Automatic follows the frame rate of the device.

The valley uses CC0 scans and sky from Poly Haven (Rico Cilliers, Dario Barresi, Rob Tuytel, Jarod Guest, Sergej Majboroda) and a CC0 recording of falling water (freesound.org/s/383732).
