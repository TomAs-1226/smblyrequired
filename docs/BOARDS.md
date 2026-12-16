# The Catalyst boards on the site

How the renders and 3D models on `#/pcbs` are made, and how to remake them when a board changes. The
words on those pages are in `src/data/boards.js`, which says where each fact came from.

| What | Where |
|---|---|
| Renders (stills) | `public/photos/catalyst/<board>-<view>.webp` |
| 3D models | `public/models/boards/<board>.glb`, shown by `src/components/robot/viewer.js` |
| Pages | `src/pages/PcbsPage.jsx`, `src/components/hardware/` |

Each board's design lives in its own repository (Arc's is public; Ion's and Quark's are not yet). Nothing
here changes a design file: every step below works on a copy.

## 1. Fill in the missing 3D models

KiCad's library has no 3D model for some of the parts on these boards: on Arc the USB-C and USB-A
sockets, the Ethernet jack, the two buttons and the input fuse; on Quark the USB-C socket, the floor
LEDs, the fuse and all three sensors (PMW3901, VEML3328, VL53L0X). Rendered as they are, those parts are
bare pads, and a board without its USB port looks unfinished.

So a copy of each board gets a stand-in for each of those parts, from models KiCad does ship:

- **Same shape, different part number:** a package model of the same size, scaled to the part's
  datasheet outline (the PMW3901 is drawn as a 6 × 6 mm QFN raised to its lens height, for example).
- **Connectors:** the model of a library connector of the same kind, lined up with the footprint by its
  courtyard and the centre of its pads, so the opening faces out over the board edge.

The fitting is the same routine Ion's design uses for its own models (`fit_models` in that design's
`tools/models_ion.py`), run with KiCad's own Python. Headers that are not fitted on the real board (Quark's
SWD and AUX pads) get no model. The page under the renders says that some parts are stand-ins.

Nothing is downloaded for this: only the models installed with KiCad 10 are used.

## 2. Render the stills

From the folder of the board copy, so its `${KIPRJMOD}` models resolve:

```bash
kicad-cli pcb render -o arc-angle.png -w 2000 -h 1500 --background transparent --quality high --floor \
  --perspective --rotate -50,0,-25 --zoom 0.8 catalyst-hub.kicad_pcb
kicad-cli pcb render -o arc-top.png   -w 2000 -h 1500 --background transparent --quality high --floor \
  --zoom 0.85 catalyst-hub.kicad_pcb
```

Quark's second view is `--side bottom` rather than the top, because its parts face the floor and its
artwork faces up. Trim the transparent edges, scale to 1200 px wide, save as WebP, and put the new
width and height into the board's `shots` in `src/data/boards.js` (the pages reserve the space from them).

## 3. Export and pack the 3D model

```bash
kicad-cli pcb export glb --include-silkscreen --include-soldermask --include-pads \
  -o arc-kicad.glb catalyst-hub.kicad_pcb
node tools/board-models.mjs arc-kicad.glb arc
```

`tools/board-models.mjs` scales the board ten times (so it frames and lights like the robots in the same
viewer), centres it, joins it into one mesh per material, quantizes it and packs it with meshopt. The
three boards come out at about 1 to 4 MB. Put the new size into the board's `model.mb`.

The join is per material across the whole board on purpose. Joining only within each part and then
quantizing threw some flat parts tens of metres wide, which showed up in the viewer as one large beige
shape over the board. If a model ever looks like that, check this step first.

## Check

`npm run dev`, then open `#/pcbs/arc`, `#/pcbs/ion` and `#/pcbs/quark` on a desktop and a phone-sized
window: the model loads, turns when dragged, and every connector is there.
