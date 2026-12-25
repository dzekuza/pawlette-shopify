---
tags: [workflow, images, blender, prompts, stable]
updated: 2026-12-25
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

- The same BioThane strap and the same five colours. 1.5 m long, padded hand loop, two silver carabiners, small rings in the strap's colour.
- There is **no 3D model** and no measured photo. Best reference: `public/hero-figma/bento-leash-blue.png`.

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
| `test-on-dog`, `test-in-hands` | AI lifestyle tests, not approved by Rysard yet |
| `charm-mounting.mp4`, `charm-mounting-wide.mp4` | 7 s loop of the charms sliding on |

Also:

- `R/refs/IMG_2071`–`IMG_2080`: real phone photos with a ruler. True for shape and size, **not for colour** (warm light).
- `public/sequences/charm-mounting/`: 72 pictures for the scroll section, in git. Used by `CharmMountingSequence`.
- None of the pictures in `R` are on Shopify yet. Uploading needs Rysard's yes.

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

References: 1 = the collar picture in the same colours and name, 2 = `detail-charms.webp`. Aspect 1:1 or 4:5.

```
Real lifestyle product photograph of a [friendly cream-coloured golden retriever] wearing the exact collar from images 1 and 2. The dog sits calmly [outdoors in a park], chest and head in frame, facing the camera and turned very slightly, natural catchlights in the eyes. The collar sits at the front of the neck, level and snug, resting on the fur with some hairs falling over the top edge of the strap. It has a [deep navy strap (#1A3A55)] and [warm yellow (#F4C93D)] chunky rounded silicone charms threaded on it, reading left to right for the viewer: [H, A, N, K, then one open paw outline with four round toe holes and one rounded triangular pad hole]. Same letter shapes, thickness and spacing as the references, the letters slightly taller than the strap, about 3 cm high, in believable scale to the dog's neck, following the curve of the neck. The buckle is at the back of the neck and not visible. Soft late-afternoon daylight, blurred background, collar in crisp focus. Shot on a full-frame camera with an 85 mm lens at f/4, natural colours, true fur detail, unretouched editorial look.
```

### 4. Collar in hands (tested)

References: 1 = the collar picture in the same colours and name, 2 = `detail-charms.webp`. Add `extra fingers, deformed hands, fingers covering letters, waxy skin` to the avoid list.

```
Real lifestyle product photograph: two adult hands gently holding up the exact dog collar from image 1, buckled closed in a loop, towards the camera. The fingers hold the loop at its left and right sides and do not cover any charm. The collar has a [light turquoise-blue strap (#8DDBE3)] and [pale blush pink (#EFCDC6)] chunky rounded silicone charms, reading left to right: [H, A, N, A, then one open heart outline]. Same letter shapes, thickness, order and spacing as image 1, same single small ring in the strap's colour and same silver buckle at the back of the loop. Believable scale: the closed loop is about 13 cm wide and each letter about 3 cm high. Natural skin texture, short clean unpolished nails, sleeves of a cream knitted jumper. Bright home interior by a window, soft daylight from the left, softly blurred warm neutral background. Collar and fingertips in crisp focus. Image 2 only shows how the silicone looks close up. Shot on a full-frame camera with a 50 mm lens at f/4, natural colours, unretouched editorial look.
```

### 5. Charms on their own (not tested yet)

References: 1 = `detail-charms.webp`, 2 = `R/refs/IMG_2071 2.webp` (shapes only).

```
Real studio product photograph, seen from slightly above: [five] separate dog collar charms lying in a neat, evenly spaced row, not touching: [the letters L, U, N, A and one open heart outline]. Each charm is one solid piece of matte soft-touch silicone in [warm yellow (#F4C93D)], chunky and rounded like a bubble letter, 3 cm high and 1 cm thick, with a flat rectangular slot running through it from its left side to its right side. Same material and thickness as image 1. Image 2 only shows the shapes, not the colours or light. Clean very light grey-white studio background, soft contact shadows, softbox from the upper left, everything in crisp focus. No strap, no other objects. Shot on a full-frame camera with a 100 mm macro lens at f/11.
```

### 6. Leash (not tested yet)

References: 1 = `public/hero-figma/bento-leash-blue.png`, 2 = `detail-buckle.webp`.

```
Edit image 1 into a real studio product photograph of the same dog leash. Keep its shape, loop and layout exactly as in image 1. The strap and its small rings are [deep navy (#1A3A55)] BioThane: smooth, satin, slightly rubbery, no weave. It has one padded hand loop and two polished silver carabiners. Image 2 only shows how the strap and steel look. Clean very light grey-white studio background, soft contact shadow, softbox from the upper left, everything in crisp focus. Do not add or remove anything.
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
- **Leash:** A 1.5 m waterproof BioThane leash with a padded handle and two silver carabiners, in the same five colours as the collars.

## Blender

Blender is at `/Applications/Blender.app`.

| File in `R` | Holds |
|-------------|-------|
| `pawcharms_collar.blend` | Collections `Collar_Closed`, `Collar_Flat`, `Charm_Library`, `Studio` |
| `pawcharms_website.blend` | One scene per product picture |
| `glb/collar_closed.glb`, `glb/collar_flat.glb`, `glb/charms.glb` | Models for the web, real size |
| `charm_shapes.py` | The outline of each charm |
| `build_collar.py`, `make_all.py` | Rebuild the first .blend and the GLBs |
| `web_collar.py` | The collar on the website: writes `public/models/collar-buckle.glb` (viewer, colour buttons, AR), `public/models/collar-strap-flat.glb` and `src/lib/collar-opening.json` (the opening animation) |
| `website_scenes.py` | Names, colours and cameras of the picture scenes |

- Modelled charms: **A, H, K, M, N, W, paw, flower, heart**. Other letters and the star do not exist here. To add one, write its outline in `charm_shapes.py`, following the ones there.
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

The website's 3D collar takes a few seconds: `$BL --background --factory-startup --python web_collar.py`. It prints the radii, hinge and free arc that `src/lib/collar3d.ts` must repeat. The viewer turns the site's swatch colours into the real ones with `STOCK_COLOURS` in that file. Its letters come from the older `public/models/charms.glb`.

If Blender is open with its MCP add-on, look at the open file first and do not overwrite unsaved work.

## Video and scroll animation

`R/animation/mount.mjs` slides the charms onto a strap. The name, colours, timing and camera are at the top of the file. It can use the nine modelled charms.

```bash
cd /Users/rysardgvozdovic/Desktop/projects/dog-shopify/collar-customiser/blender/reference-model
# loop video frames, 217 pictures (square: w=1200&h=1200, wide: w=1600&h=800)
node animation/render.mjs /tmp/frames "w=1600&h=800&n=48&frames=all"
# scroll sequence: one-way move on the site's cream (#FAF7F2)
node animation/render.mjs /tmp/seq "w=1920&h=1080&n=64&seq=72&floor=0.99428,0.97582,0.93401&frames=all"
python3 animation/sequence.py /tmp/seq ../../../public/sequences/charm-mounting
```

- `floor` is the table colour that comes out as `#FAF7F2` once lit. If you change the lights, measure it again, or the pictures will show a visible edge on the page.
- The number of pictures must match `FRAME_COUNT` in `src/components/products/CharmMountingSequence.tsx`.
- The ffmpeg command for the MP4 is in `R/README.md`.
- Rysard's feedback: keep the strap **straight and level**, keep it **short**, and show its end.

### Introduction film

`collar-customiser/film/intro/` (gitignored) holds the 20 s introduction film in Lithuanian and English, wide and vertical (9:16), with a README on how to change the words, colours or names and export again. Its scene can bend the strap from flat to buckled, show all five colours and put water drops on the strap, so reuse it for new clips. The letter animation (`lettermotion.py`) works with any words and any font file.

## Related

[[components/common]] · [[hooks]] · [[ai-agent-guide]] · `docs/photography.md` (older campaign prompts) · `docs/brand.md`
