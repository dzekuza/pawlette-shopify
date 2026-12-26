---
tags: [workflow, images, blender, prompts, stable]
updated: 2026-12-26
---

# Product images, 3D models and prompts

How to make a new PawsCharm picture, video or 3D scene. Read this before generating
anything: it holds the exact product description, the real colours, where the files are,
and prompts to copy.

> [!warning] Where the files are
> `R` below means `collar-customiser/blender/reference-model/`. That folder is
> **gitignored**: it exists only in the main checkout on Rysard's Mac
> (`/Users/rysardgvozdovic/Desktop/projects/dog-shopify/`). In a worktree, use that full
> path. In a cloud session the files are not there, so stop and say so.

## Which way to make it

| You need | Use | Why |
|----------|-----|-----|
| A photo-like product or lifestyle picture | Growly image tool, with an existing picture as reference | Best looking, about $0.16 each, no load on the Mac |
| A new name, colour or angle | Blender draft first, then Growly to make it look real | Letters stay correct; AI alone misspells names |
| Video or scroll animation | `R/animation/` (three.js) | Real models, about a minute, little memory |
| Exact 3D shape for the site or AR | The GLB files | Real size, in metres |

Growly costs money. Say how many pictures you plan before making more than a few.

## The product, exactly

### Collar (antkaklis)

- One flat strap of **BioThane**: smooth, satin, slightly rubbery, 20 mm wide, 3.5 mm thick, rounded free end. No visible weave, no stitching. Never call the strap silicone.
- **Silver steel frame buckle with one prong** (39 x 26.5 mm), like a belt. Round 3.8 mm holes every 25 mm.
- **One small loop ring in the strap's own colour**, near the buckle.
- Charms sit in a row on the front, opposite the buckle. Closed, the collar stands as a ring about 13 cm across.
- Lengths: S 28–36 cm, M 36–44 cm, L 44–52 cm.

### Charms (pakabukai)

- Matte, soft-touch **silicone**, one solid colour, chunky and rounded like bubble letters. 29.6 mm high, 10 mm thick, so slightly taller than the strap.
- The strap runs **through a slot from the left side to the right side**. Charms sit flat on the strap. They never hang, and are never printed on it.
- They slide on from the strap's free end, with the buckle open. The strap stays **straight**; it does not bend around them.
- Letters A–Z and four shapes: **paw** (outline with four round toe holes and one rounded triangular pad hole), **heart** (open outline), **flower** (five petals, round hole), **star** (five points, open star-shaped middle).

### Leash (pavadėlis)

- One flat strap, **1500 x 20 mm** (3.5 mm thick, from the supplier's sheet `R/refs/leash-spec.png`), in the same five colours as the collar straps.
- A **silver swivel snap hook on each end** (pearl nickel). The strap ends fold back around the hook and are held by round rivets in the strap's colour. Close-up: `R/refs/leash-hook.png`. The hook has a **separate flat gate bar** along one side with a slanted split near the tip; it is pressed inwards to open. Also a small pin, a black spring in the inner corner, a disc and a square wire loop. There is no thumb knob.
- **Two D-rings coated in the strap's colour**: one near a hook, one about 35 cm from the other hook. Clipping a hook into a ring makes the hand loop. There is **no padded handle** in the model since 2026-12-26.
- 3D model: `R/pawcharms_leash.blend`, `R/glb/leash.glb`, script `R/leash.py`. Strap size is from the sheet; hook, ring and rivet sizes are estimated from its picture.
- **Confirmed by Rysard 2026-12-25:** BioThane, 1.5 m, 20 mm. On 2026-12-26 he asked to remove the padded handle everywhere: model, pictures and site texts. The supplier sheet (PVC, 1.75 m, 19 mm, no pad) only shows how hooks, rings and rivets look.
- **Leash in a photo:** let the generator draw the scene with the leash, have it remove the leash again, then render the real one into the empty picture with `R/leash_in_photo.py` and `R/leash_in_photo_blend.py`. The generator changes hooks and colour.

### Colours

Measured from the supplier's strap photos on 2026-12-25. Always put the hex in the prompt.

| Colour | Hex | Say in the prompt | File name |
|--------|-----|-------------------|-----------|
| Navy (tamsiai mėlyna) | `#1A3A55` | deep navy | `navy` |
| Blue (mėlyna) | `#8DDBE3` | light turquoise-blue | `blue` |
| Lilac (violetinė) | `#B6A7D7` | soft pastel lavender | `violet` |
| Pink (rožinė) | `#EFCDC6` | pale blush pink | `pink` |
| Yellow (geltona) | `#F4C93D` | warm yellow | `yellow` |

The charms are assumed to use the same five colours; Rysard has not confirmed this with a
daylight photo. There is no green, black, red or deep purple.

> [!danger] Do not copy the product from these
> Some older site pictures show a different collar: a plastic clip, a big steel ring and
> square letters. Examples: `public/hero-figma/bento-collar-charm.png`, `hero-sticker-collar.png`
> and `public/models/rocky-collar-float.glb`. The first prompt in `docs/photography.md`
> describes that old design too.

## Pictures you can reuse

In `R/renders/website/` (WebP, squares 2000 px, wide 2400 x 1200):

| File | Shows |
|------|-------|
| `collar-navy` | Navy, yellow HANK + paw. **Best reference for the collar** |
| `collar-blue` | Blue, pink HANA + heart |
| `collar-yellow` | Yellow, blue KAMA + paw |
| `collar-pink` | Pink, lilac and blue HANA + flower |
| `collar-violet` | Lilac, yellow KAMA + heart |
| `all-colours`, `all-colours-wide` | All five laid flat |
| `trio-wide` | Pink, navy and yellow standing |
| `detail-charms` | Close-up of charms. **Best reference for silicone** |
| `detail-buckle` | Close-up of the buckle. **Best reference for steel** |
| `slide-on` | Charms halfway onto the strap |
| `charms-mix`, `charms-all`, `charms-colours`, `charms-slot` | Charms on their own: a pile, all 30 shapes, the four shapes in all five colours, standing charms with the strap slot visible. Straight from Blender, exact stock colours. Live on both charm products |
| `dog-rex`, `dog-hana` | Full landing photos of Rex and Hana, 2000 px. Live on both charm products; they survive the gallery's tall and 2:1 crops |
| `charms-flatlay` | Styled flat lay: LUNA + paw on the navy strap and 13 loose charms on pink card and grid paper, with dog biscuits, daisies, a tennis ball and a knitted blanket. Blender layout (`renders/charms/charms-flatlay-blender.png`), paper and props added in Growly. Live, first picture on both charm products |
| `leash-navy`, `-blue`, `-violet`, `-pink`, `-yellow` | The leash in each colour, straight from Blender |
| `detail-hook` | Close-up of the leash hook, ring and rivets |
| `detail-handle` | Old: close-up of the dropped padded handle, do not use |
| `dog-leash-blue` | Golden retriever behind the exact blue leash, no pad. Made by `leash_in_photo.py` + `leash_in_photo_blend.py`; full size `R/renders/dogs/leash-blue.jpg` |

The plain leash without the pad is in `R/renders/leash-plain/` as full-size PNG; `leash-*.webp` and `detail-hook.webp` above are made from it.
| `../dogs/{hana,mia,otis,bela,rozi,rex,milo,luna,bruno,nala}.jpg` | Ten AI dog photos, full size, **with the exact Blender collar placed on top**. On the landing page as `public/gallery/<name>.jpg` (gallery and "Kas nutiks" sections, live). `../dogs/sources/` has each photo with the generator's collar (`-in`) and without a collar (`-bare`) |
| `test-on-dog`, `test-in-hands` | AI lifestyle tests, not approved by Rysard yet |
| `charm-mounting.mp4`, `charm-mounting-wide.mp4` | 7 s loop of the charms sliding on |

Also:

- `R/refs/charm-shapes-sheet.jpg`: Rysard's sheet of **every real charm shape**, A–Z and the four shapes. The reference for letter shapes. D and N are mirrored on it.
- `R/refs/IMG_2071`–`IMG_2080`: real phone photos with a ruler. True for shape and size, **not for colour** (warm light).
- `public/sequences/charm-mounting/`: 72 pictures for the scroll section (AVIF, 2880 px desktop, 1280 px phone), in git. Used by `CharmMountingSequence`.
- The five leash pictures and `detail-hook.webp` are on the Shopify leash product since 2026-12-25 (`pawscharm-leash-<colour>.webp`, one per colour variant). Replaced on 2026-12-26 by plain ones without the padded handle: `pawscharm-leash-plain-<colour>.webp` and `pawscharm-leash-plain-hook.webp`, with the dog photo in fourth place (a wide tile, so it is not cropped). The five collar pictures (`pawscharm-collar-<colour>.webp`, on every size of that colour) and `pawscharm-collar-all-colours.webp` (the collar's main photo) are on the collar product. The other pictures in `R` are not on Shopify. Uploading more needs Rysard's yes.
- **The collar product now has 10 pictures, the most the site reads** (`images(first: 10)` in `src/lib/shopify.ts`). An 11th would not show unless that number is raised.
- To swap a picture without losing its link to a colour, use `fileUpdate` with `originalSource` on the existing file.
- Landing cards: the collar and charm cards use the Shopify product's main photo (`parentImage` in `src/lib/db.ts` for the collar); the leash card uses the first available colour's picture.
- How the leash upload was done: `stagedUploadsCreate` (PUT), `fileCreate`, `fileUpdate` with `referencesToAdd`, then `productVariantAppendMedia`. The site shows each colour's variant picture first and reads at most 10 product pictures.

## Prompts to copy

Growly settings for every prompt: model `gemini-3-pro-image`, quality `medium`, **no
`project_id`** (the Pawcharms project's own rules changed the angle and added a ring).
Give `reference_images` as full file paths. Replace the words in `[brackets]`.

**Avoid list** (`negative_prompt`) for every prompt:

```
misspelled name, extra letters, missing letters, mirrored letters, letters printed flat on the strap, hanging pendant charms, plastic side-release clip, large D-ring, second ring, metal name tag, stitching, text, logo, watermark, CGI look, glossy plastic, oversaturated
```

### 1. Make a Blender draft look real (tested, most reliable)

References: 1 = the draft, 2 = `detail-charms.webp`. Aspect: same as the draft.

```
Edit image 1 into a real studio product photograph. Keep image 1 exactly as it is: same camera angle, same framing, same collar position and size, same letter shapes, every letter fully visible in the same place ([yellow letters H, A, N, K, then one open yellow paw]), same single small ring, same silver buckle, same [deep navy #1A3A55] strap and [warm yellow #F4C93D] charms. Change only the realism: matte soft-touch silicone letters with fine surface grain, satin BioThane strap with subtle soft reflections, brushed steel buckle with real reflections, natural soft contact shadow, clean very light grey-white studio background. Image 2 only shows how the materials look, not its colours or angle. Shot on a full-frame camera with a 100 mm macro lens at f/11, softbox from the upper left. Do not rotate the collar, do not add or remove anything.
```

### 2. Change only the colours (tested)

References: 1 = a finished picture, 2 = a collar picture in the wanted strap colour.

```
Edit image 1: change only the colours, nothing else. The whole strap and its small ring become [soft pastel lavender, hex #B6A7D7]. All the charms become [warm yellow, hex #F4C93D]. Keep image 1 exactly as it is otherwise: same camera angle, framing, letter shapes, positions, silver buckle, shadows, surface texture and background. Image 2 is only a colour reference for the strap.
```

### 3. Collar on a dog (tested)

**The generator never gets the collar exactly right**, whatever the prompt or reference: wrong strap width, letters glued to the front, invented loops at the side. Rysard rejected such photos ("charms sizes, mounting etc, not matching what we made in blender"). For any photo that shows the product, use the generator only for the dog, the people and the place, then put the Blender collar on top:

1. Generate the photo with a collar in the right place (prompt below). Save it as `renders/dogs/sources/<name>-in.jpg`.
2. Let the generator edit that photo: "Remove the dog's collar completely ... Change nothing else at all". Save it as `<name>-bare.jpg`.
3. Add the picture to `R/worn_setup.json`: `centre`, `half`, `sag` and `roll` place the ring on the neck, `letter` is the charm height in pixels, `yaw` turns the name.
4. `blender --background --factory-startup --python worn_collar.py -- worn_setup.json OUT <name>` renders the collar (strap 20 mm, charms 29.6 mm high and 10 mm thick, strap through the slot).
5. `python3 worn_blend.py worn_setup.json OUT renders/dogs/sources renders/dogs <name>` places it on the dog in the stock colours, with a shadow and a few hairs over the strap.
6. Add the crop to `export_dogs.cjs` and run `node export_dogs.cjs`. Give a changed picture a new file name, or browsers may keep showing the old one.

Lessons from the six gallery photos (2026-12-26):

- **Letters must be fat, with tiny holes.** Rysard rejected photos made from the website's `charms.glb`: its letters are too slim. Make the reference with `R/dog_refs.py`, which uses the real shapes. Its strap was 24 mm wide by mistake until 2026-12-26; the real strap is 20 mm.
- **The generator makes the collar too big.** Use a large dog, add `R/renders/dogs/references/size.jpg` as image 2, and write: "Image 2 shows how small this collar is on a large dog. Each letter is only 3 cm high, about one seventh of the length of the dog's head. The name covers only the middle half of the visible neck, with plain strap showing on both sides. Use image 2 only for the size of the collar."
- Short fur on the neck, or say that no fur covers the letters. Add `thin letters, oversized letters, huge collar, loose strap end, fuzzy letters` to the avoid list.
- Yellow comes out orange. `R/recolour_dog.py` shows how it was corrected inside a box around the collar.

References: 1 = the collar picture in the same colours and name, 2 = `detail-charms.webp`. Aspect 1:1 or 4:5.

```
Real lifestyle product photograph of a [friendly cream-coloured golden retriever] wearing the exact collar from images 1 and 2. The dog sits calmly [outdoors in a park], chest and head in frame, facing the camera and turned very slightly, natural catchlights in the eyes. The collar sits at the front of the neck, level and snug, resting on the fur with some hairs falling over the top edge of the strap. It has a [deep navy strap (#1A3A55)] and [warm yellow (#F4C93D)] chunky rounded silicone charms threaded on it, reading left to right for the viewer: [H, A, N, K, then one open paw outline with four round toe holes and one rounded triangular pad hole]. Same letter shapes, thickness and spacing as the references, the letters slightly taller than the strap, about 3 cm high, in believable scale to the dog's neck, following the curve of the neck. The buckle is at the back of the neck and not visible. Soft late-afternoon daylight, blurred background, collar in crisp focus. Shot on a full-frame camera with an 85 mm lens at f/4, natural colours, true fur detail, unretouched editorial look.
```

### 4. Collar in hands (tested)

References: 1 = the collar picture in the same colours and name, 2 = `detail-charms.webp`. Add `extra fingers, deformed hands, fingers covering letters, waxy skin` to the avoid list.

```
Real lifestyle product photograph: two adult hands gently holding up the exact dog collar from image 1, buckled closed in a loop, towards the camera. The fingers hold the loop at its left and right sides and do not cover any charm. The collar has a [light turquoise-blue strap (#8DDBE3)] and [pale blush pink (#EFCDC6)] chunky rounded silicone charms, reading left to right: [H, A, N, A, then one open heart outline]. Same letter shapes, thickness, order and spacing as image 1, same single small ring in the strap's colour and same silver buckle at the back of the loop. Believable scale: the closed loop is about 13 cm wide and each letter about 3 cm high. Natural skin texture, short clean unpolished nails, sleeves of a cream knitted jumper. Bright home interior by a window, soft daylight from the left, softly blurred warm neutral background. Collar and fingertips in crisp focus. Image 2 only shows how the silicone looks close up. Shot on a full-frame camera with a 50 mm lens at f/4, natural colours, unretouched editorial look.
```

### 5. Charms on their own

**Use Blender, not this prompt:** `charm_scenes.py` gives the exact shapes and colours. Tested 2026-12-26: prompt 1 on its pictures keeps every shape but adds nothing visible and shifts navy.

**For a styled set (tested 2026-12-26):** render `charms-flatlay`, then send it to Growly (`gemini-3-pro-image`, medium, 1:1) asking to keep every charm, position and colour, to turn the coloured sheets into real card and grid paper, and to add only a few small dog props in the gaps. All shapes stayed. Colours moved a little with the warm light, and the strap got a faint leather grain up close.

References: 1 = `detail-charms.webp`, 2 = `R/refs/IMG_2071 2.webp` (shapes only).

```
Real studio product photograph, seen from slightly above: [five] separate dog collar charms lying in a neat, evenly spaced row, not touching: [the letters L, U, N, A and one open heart outline]. Each charm is one solid piece of matte soft-touch silicone in [warm yellow (#F4C93D)], chunky and rounded like a bubble letter, 3 cm high and 1 cm thick, with a flat rectangular slot running through it from its left side to its right side. Same material and thickness as image 1. Image 2 only shows the shapes, not the colours or light. Clean very light grey-white studio background, soft contact shadows, softbox from the upper left, everything in crisp focus. No strap, no other objects. Shot on a full-frame camera with a 100 mm macro lens at f/11.
```

### 6. Leash (not tested yet)

The finished Blender pictures `leash-<colour>.webp` need no AI. To try a more photo-like version, use references 1 = `leash-navy.webp` (or another colour), 2 = `detail-buckle.webp`.

```
Edit image 1 into a real studio product photograph of the same dog leash. Keep image 1 exactly as it is: same camera angle, framing, layout of the strap, same two silver swivel hooks, same two small rings and same round rivets. The strap, rings and rivets are [deep navy (#1A3A55)]: smooth, satin, slightly rubbery, no weave. Change only the realism: fine surface grain, brushed nickel hooks with real reflections, natural soft contact shadow, clean very light grey-white studio background. Image 2 only shows how the strap and steel look. Do not add or remove anything.
```

### Check every picture before showing it

1. Read the name letter by letter. Count the charms.
2. One buckle, one small ring, nothing extra.
3. Charms are threaded on the strap, not printed on it or hanging.
4. Compare the colours with the hex table. AI often makes navy too light and lilac too purple. Do not deliver a wrong colour: `R/recolour.py` corrects studio pictures.
5. On a dog: the collar goes around the neck and is not floating.

## Short product descriptions

For prompts, alt texts and briefs. Site texts live in `src/messages/*.json`.

- **Collar:** A waterproof BioThane dog collar with a silver steel buckle and the dog's name in chunky silicone charms threaded onto the strap. Five colours, sizes S, M and L, handmade in Vilnius.
- **Charms:** Soft matte silicone letters and shapes (paw, heart, flower, star) that slide onto a PawsCharm collar in seconds, without tools. Five colours.
- **Leash:** A waterproof dog leash with a silver swivel hook on each end and two rings for making a hand loop, in the same five colours as the collars. (1.5 m long, 20 mm wide, BioThane, no padded handle.)

## Blender

Blender is at `/Applications/Blender.app`.

| File in `R` | Holds |
|-------------|-------|
| `pawcharms_collar.blend` | Collections `Collar_Closed`, `Collar_Flat`, `Charm_Library`, `Studio` |
| `pawcharms_website.blend` | One scene per product picture |
| `glb/collar_closed.glb`, `glb/collar_flat.glb`, `glb/charms.glb` | Models for the web, real size |
| `pawcharms_leash.blend`, `glb/leash.glb`, `leash.py` | The leash, its pictures and its script. Its strap colours are already the real ones |
| `charm_shapes.py` | The outline of each charm |
| `build_collar.py`, `make_all.py` | Rebuild the first .blend and the GLBs |
| `web_collar.py` | The collar on the website: writes `public/models/collar-buckle.glb` (viewer, colour buttons, AR), `public/models/collar-strap-flat.glb` and `src/lib/collar-opening.json` (the opening animation) |
| `charm_tiles.py` | The small charm pictures in the pickers: writes `public/charms/tiles/<colour>/<charm>.webp` (30 charms, 5 stock colours, 256 px, about 30 seconds). `src/lib/charmTiles.ts` picks the file. After changing a tile, give it a new name or folder, or browsers may keep showing the old one |
| `charm_scenes.py` | The charm pictures: `-- OUT_DIR SAMPLES SCALE_PERCENT [picture ...]`. Finals: `64 100`, one picture at a time. `SEED=4` before the command gives another pile. `BASE` holds material colours that come out as the stock colours under its lights |
| `dog_refs.py` | Collar references for dog photos, any name from the modelled letters: `-- OUT_DIR [picture ...]`, about 6 seconds each |
| `worn_collar.py`, `worn_blend.py`, `worn_setup.json`, `export_dogs.cjs` | Put the exact collar on a dog photo, see prompt 3 |
| `website_scenes.py` | Names, colours and cameras of the picture scenes |

- Modelled charms: **A, H, K, M, N, W, paw, flower, heart** in `charm_shapes.py`, and all other letters and the **star** in `sheet_letters.py` (drawn from Rysard's sheet; it can draw a preview next to the sheet). All 30 shapes exist since 2026-12-26.
- To change a name or colour, edit `NAMES` in `website_scenes.py`.
- `STRAPS` and `CHARMS` in that script, and the GLBs, still hold **old colours**. Use the table above instead.
- `build` and `make_all.py` overwrite the .blend files. Copy them first if Rysard changed them by hand.

> [!warning] Memory
> A full-quality render of all scenes used up the Mac's memory (24 GB). Render one scene at a time as a
> small draft and let Growly add the realism.

```bash
cd /Users/rysardgvozdovic/Desktop/projects/dog-shopify/collar-customiser/blender/reference-model
BL=/Applications/Blender.app/Contents/MacOS/Blender
$BL --background --factory-startup --python website_scenes.py -- build
# render OUT_DIR SAMPLES SCALE_PERCENT scene
$BL --background pawcharms_website.blend --python website_scenes.py -- render /tmp/draft 32 50 collar-navy
```

The leash works the same way with `leash.py` and `pawcharms_leash.blend` (`-- build`, `-- glb`, `-- render /tmp/draft 24 45 leash-navy`). A full 2000 px picture takes about 25 seconds and 6 GB of memory; render one after another.

The website's 3D collar takes a few seconds: `$BL --background --factory-startup --python web_collar.py`. It prints the radii, hinge and free arc that `src/lib/collar3d.ts` must repeat. The viewer turns the site's swatch colours into the real ones with `STOCK_COLOURS` in that file. Its letters come from the older `public/models/charms.glb`, which are **slimmer than the real charms**. So are the picker tiles from `charm_tiles.py`.

If Blender is open with its MCP add-on, look at the open file first and do not overwrite unsaved work.

## Video and scroll animation

`R/animation/mount.mjs` slides the charms onto a strap. The name, colours, timing and camera are at the top of the file. It can use the nine modelled charms.

```bash
cd /Users/rysardgvozdovic/Desktop/projects/dog-shopify/collar-customiser/blender/reference-model
# loop video frames, 217 pictures (square: w=1200&h=1200, wide: w=1600&h=800)
node animation/render.mjs /tmp/frames "w=1600&h=800&n=48&frames=all"
# scroll sequence: one-way move on the site's cream (#FAF7F2)
node animation/render.mjs /tmp/seq "w=2880&h=1620&n=64&seq=72&floor=0.99428,0.97582,0.93401&frames=all"
python3 animation/sequence.py /tmp/seq ../../../public/sequences/charm-mounting
```

- `floor` is the table colour that comes out as `#FAF7F2` once lit. If you change the lights, measure it again, or the pictures will show a visible edge on the page.
- `sequence.py` exports AVIF with `avifenc` (`brew install libavif`). Do not go back to WebP or Pillow's AVIF: WebP leaves grey blocks in the soft shadows even at quality 92, and both shift the cream. Allow a few minutes for all 72.
- The stills in the component are `unoptimized`, because Next.js would compress them again.
- The number of pictures must match `FRAME_COUNT` in `src/components/products/CharmMountingSequence.tsx`.
- The ffmpeg command for the MP4 is in `R/README.md`.
- Rysard's feedback: keep the strap **straight and level**, keep it **short**, and show its end.

### Introduction film

`collar-customiser/film/intro/` (gitignored) holds the 20 s introduction film in Lithuanian and English, wide and vertical (9:16), with a README on how to change the words, colours or names and export again. Its scene can bend the strap from flat to buckled, show all five colours and put water drops on the strap, so reuse it for new clips. The letter animation (`lettermotion.py`) works with any words and any font file. `Sized` in `scene/film.mjs` shows a buckled collar in any length and strap width.

## Related

[[components/common]] · [[hooks]] · [[ai-agent-guide]] · `docs/photography.md` (older campaign prompts) · `docs/brand.md`
