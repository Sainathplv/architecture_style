# architecture_style

my way of Architecture

## Dream villas

The lead house is **Garden Terraces**: three planted levels, five bedrooms, a tree court and a separate play pavilion (badminton, cricket net, game room, theatre). As you scroll, a live 3D model dissolves into photographs made from it. Three earlier ideas (Peacock Courtyard, Moon Gate, Boulder House) are kept below it. Plain HTML, CSS and JavaScript, with no build step.

Run it locally with `python3 -m http.server` in this folder.

| File | What it holds |
| --- | --- |
| `engine.js` | Sky, time of day, materials, planting, water, lanterns, fireworks and building helpers |
| `models/*.js` | One house each: name, text, facts, camera path and geometry |
| `explore.js` | The interactive floor-by-floor view |
| `app.js` | Scroll, model switching, autoplay and film slots |
| `keyframes/` | 1920 × 1080 stills, named `model-pathposition` (`7_9` means 7.9), for Higgsfield |
| `photos/` | Photoreal stills made from the keyframes with GPT Image 2.6 |
| `films/` | Finished clips go here |
| `plans/terraces/` | Floor plans, Vastu notes and budget for Garden Terraces |
| `plans/peacock/` | Floor plans, 3D cutaway and budget calculator for Peacock Courtyard |

## Explore in 3D

`explore.js` opens from the button on the page, or directly at `#explore`. It lifts off the floors, lets you step into rooms and look around, and switches between day and evening. Each house turns it on with an `explore` block in its model file: cut heights, the rooms on each level and, where the automatic standing point isn't good, a hand-set view. Rooms and furniture come from the `*-plan.js` file, so the plan and the 3D view stay in step. "See the photo" uses `photos/terraces-room-LEVEL-ID.jpg`, made from the matching `keyframes/room-*.jpg`, unless the `explore` block names another photo.

## Add a house model

1. Copy `models/moonstone.js` and give it a new `id`, `name`, `font`, `accent` and `ground`.
2. Write `path`: each entry is `[[camera x,y,z],[look-at x,y,z],time]`. Units are feet, +x is east, +z is south, and time runs from 0 (sunrise) to 1 (night).
3. Write `chapters`: `at` is a position along `path`.
4. Write `build(k, M, tools)` using `k.box`, `k.panel`, `k.lathe`, `k.tree`, `k.mirror` and so on.
5. Optional: give a chapter `photo:'photos/x.jpg'`, made from the keyframe at the same path position. The 3D view dissolves into it while the camera rests there. `quiet:true` on a model gives a softer sky with no petals, lanterns or fireworks.
6. Add a `<script>` line in `index.html` and a square image at `stills/<id>.jpg`.

## Add Higgsfield films

The keyframes keep the generated film faithful to the design.

1. **Make the still photoreal.** GPT Image 2.6, 16:9, 2k or 4k, with the keyframe as an image reference.

   > Turn this 3D render into a photorealistic architectural photograph. Keep the building's geometry, proportions, openings, colours, camera angle and time of day exactly. Real lime plaster, glazed tile, brass, stone and planting. Natural light, 24mm lens, Architectural Digest quality. No people, no text.

2. **Animate it.** Seedance 2.6, mode `omni_reference`, 16:9, 1080p, 8 seconds, audio off. Use the photoreal still as `start_image`. To join two chapters in one move, use the next chapter's still as `end_image`.

   | Chapter | Prompt |
   | --- | --- |
   | Peacock, great entrance | Slow, level dolly forward along the water channel towards the nested arches. Petals drift past. Early sun rakes across the tile. |
   | Peacock, pool wall | Slow glide just above the pool at dusk. Reflections ripple. Lamps inside the arches warm up one by one. |
   | Peacock, night | Slow aerial pull-back. Paper sky lanterns rise from the garden and fireworks open behind the city. |
   | Moon Gate, the circle | Very slow push along stepping stones towards the glowing round opening. The black water is almost still. |
   | Moon Gate, moonrise | Locked-off shot. Lights fade down on the wall until only the circle glows. |
   | Boulder House, rock pool | Slow crane down to the waterfall between granite boulders. Golden light, light mist. |
   | Boulder House, stars | Slow orbit at night. Hundreds of small star openings glow in the clay domes. |

   End each prompt with: `The architecture stays rigid and unchanged. One continuous shot, no cuts.`

3. **Drop it in.** Save as an H.264 MP4, ideally under 8 MB, in `films/`, then add it to the chapter in the model file:

   ```js
   {at:1.6, title:'The great entrance', text:'…', film:'films/peacock-entrance.mp4'}
   ```

   That chapter then plays the film in place of the live 3D view. If the file fails to load, the 3D view stays.

Try one still and one clip first and check the credits used before making the full set.

## Limits

These are concepts, not construction drawings. Costs are planning assumptions, not quotes. Garden Terraces and Peacock Courtyard have room-by-room plans. The photographs are computer-generated.
