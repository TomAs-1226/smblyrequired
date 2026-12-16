// The Catalyst boards' 3D models for the PCB pages, from KiCad's GLB export.
//
//   node tools/board-models.mjs <kicad.glb> <name>     # writes public/models/boards/<name>.glb
//
// KiCad exports in metres, already y up (the board's top face towards +y, KiCad's y along +z), one node
// per part. This scales it ten times so a 9 cm board frames and lights like the robots do in the same
// studio (src/components/robot/viewer.js), centres it on the origin, joins it into one mesh per material,
// quantizes it and packs it with meshopt.
//
// The export itself (kicad-cli pcb export glb --include-silkscreen --include-soldermask --include-pads) and
// the stand-in models for parts KiCad's library does not ship are described in docs/BOARDS.md.
import { mkdirSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { NodeIO } from '@gltf-transform/core'
import { EXTMeshoptCompression, KHRMeshQuantization, KHRMaterialsEmissiveStrength } from '@gltf-transform/extensions'
import { dedup, flatten, getBounds, join as joinMeshes, prune, quantize, weld } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer'

const [src, name] = process.argv.slice(2)
if (!src || !name) {
  console.error('usage: node tools/board-models.mjs <kicad.glb> <name>')
  process.exit(1)
}
const out = join(resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'models', 'boards'), `${name}.glb`)
mkdirSync(dirname(out), { recursive: true })

await MeshoptDecoder.ready
await MeshoptEncoder.ready
const io = new NodeIO()
  .registerExtensions([EXTMeshoptCompression, KHRMeshQuantization, KHRMaterialsEmissiveStrength])
  .registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder })

const doc = await io.read(src)
const root = doc.getRoot()
const scene = root.listScenes()[0]

/* One mesh per material for the whole board. Joining only within each part (join's keepNamed, with
   KiCad's per-part node names) and then quantizing threw some flat parts tens of metres wide; with the
   names cleared, every part with the same material becomes one mesh and quantizes correctly. */
for (const n of root.listNodes()) n.setName('')
for (const m of root.listMeshes()) m.setName('')

/* Ten times larger, centred on x and z, with the board's underside on y = 0. */
const SCALE = 10
const b = getBounds(scene)
const holder = doc.createNode('board').setScale([SCALE, SCALE, SCALE])
for (const child of scene.listChildren()) {
  scene.removeChild(child)
  holder.addChild(child)
}
scene.addChild(holder)
holder.setTranslation([-(b.min[0] + b.max[0]) / 2 * SCALE, -b.min[1] * SCALE, -(b.min[2] + b.max[2]) / 2 * SCALE])

await doc.transform(dedup(), flatten(), weld(), joinMeshes(), quantize(), prune())
doc.createExtension(EXTMeshoptCompression).setRequired(true)
  .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
await io.write(out, doc)

/* From the bounds before quantizing: getBounds reads quantized positions without their dequantizing scale. */
const size = b.max.map((v, i) => (v - b.min[i]) * 1000)
console.log(`${name}: ${(statSync(src).size / 1e6).toFixed(2)} MB -> ${(statSync(out).size / 1e6).toFixed(2)} MB, ` +
  `${size.map((v) => v.toFixed(1)).join(' x ')} mm (x, height, z)`)
