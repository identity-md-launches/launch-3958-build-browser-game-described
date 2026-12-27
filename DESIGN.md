# Rug Rodeo: design

What is implemented, where it lives, and what was checked. The publisher uses only `src/game`; this file and `dist/` are for reviewers.

## Overview

A 30 second joke: a cowboy in a bathrobe rides a living room rug like a bull while Nana, whose rug it is, tries to pull it back. Every few seconds Nana calls for more help, until a bull and a Great Grandma nearly nine metres tall are on the rope. It should read at a glance and be loud, warm and silly. People are simple solids. The room is rich, so the two of them look ridiculous in it.

- **One rule:** lean against the way you are tipping, and toward Nana when she heaves. Leaning also steers the rug and reaches for the moons, so every grab costs balance.
- **One joke, five sizes** (`ACTS` in `rules.ts`): Nana alone, then Grandpa (3.7 s), bingo night (9 s), a rented bull (15.9 s) and Great Grandma through the ceiling (21.8 s). Nothing new to learn: the same pull gets more people, more points, more voices and a harder shake. Speed doubles over the round, moons grow by three quarters, candles start to fall in pairs, and the crowd throws the rider one more hat per act.
- **Hop** clears fallen candles, dodges a heave ("Rug dodged!") and reaches gold moons.
- **Hierarchy:** the rider low in the middle, Nana and her line ahead facing the camera, moons above, captions across the top, the kit's read-outs in the corners.
- **The name in the world:** woven across the back of the rug, always in view, and in light bulbs on signs down the hall. The signs swing flat as they come close so they never hide the ride.

| File in `src/game` | Holds |
| --- | --- |
| `index.ts` | The definition (title, copy, theme), the round, the camera, how a round ends |
| `rules.ts` | All tuning: acts, times, forces, points, pull and candle schedules, ranks |
| `ride.ts` | The ride with no graphics: balance, pulls, moons, candles |
| `hall.ts`, `rug.ts`, `people.ts`, `crew.ts`, `moons.ts`, `puffs.ts` | What is drawn. `crew.ts` is everyone Nana calls |
| `textures.ts`, `sound.ts`, `overlay.ts` | Painted surfaces, sound, drawing over the view |

## Colors

| Role | Value | Source |
| --- | --- | --- |
| Accent: tagline dot, balance bar, lean arrow, gold moons, captions for newcomers and wins | `#ffd35c` | `theme.accent`, `GOLD` in `overlay.ts` |
| Ink over the scene: read-outs, neutral shouts, the first caption | `#fff4d6` | `theme.ink`, `CREAM` |
| Surface, and the outline of every drawn word | `#2a0f1c` | `theme.surface`, `INK` |
| Danger: "!", "Yoink!", a strong lean arrow, reddening edge, the giant's caption, captions for a fall | `#ff5a45` | `RED` |
| A hop paid off, or is needed now | `#6cf08a` | `GREEN` |
| Signs | board `#5a0f1e`, frame `#e0a744`, bulbs `#fff0b8` | `sign` in `textures.ts` |
| Rug | `#b3202e` `#1f3563` `#f3dfb4` `#e2a13b` | `textures.ts` |
| Wax | green `0x1f8f3c`, red `0xc2202a` | `hall.ts` |

Red and green are never the only signal: each comes with a word, an arrow or a mark. The kit's light panels and black primary button come from `src/platform/shell.css`, which is protected.

## Typography

- Kit screens: Rubik, embedded by the kit, at the kit's sizes.
- In play: Rubik 800 with `ui-sans-serif, system-ui` behind it (`FACE` in `overlay.ts`), filled and outlined.
- One unit sets every overlay size: `height / 24` held to 24 to 34 px in a wide view, 24 px on an upright phone, 19 px on its side. A lean word is 0.95 units, points 1 to 1.6, warnings 1.1 to 2, the countdown 2.1. Words shrink if they would not fit.
- **Captions** are Rubik 900 in capitals, 2.7 units wide view, 2.1 upright, 2 on its side. They split into two lines, then shrink, to fit the free area.
- Shouts are one or two words in sentence case. Captions are at most four words.
- The name on the rug and signs is stitched from the 5 by 7 letters in `STITCHES` (`textures.ts`), so it does not depend on a font.

## Layout

`Overlay.draw` reads `kit.hud.layout()` every frame, clips to `free`, and pushes words and arrows back inside a 14 px margin.

| View | Camera in play |
| --- | --- |
| Wide, and a phone on its side | 51 degrees, 5 m up, 7.3 m back |
| Upright (aspect under 0.8) | 60 degrees, 6.3 m up, 9.8 m back, following the rug more closely |

In both, the view widens by up to 11 degrees with speed, and the camera rises 0.3 m and looks up with each act to see over the longer line. Under reduced motion the width is fixed.

Shouts about the rider sit on the bare floor behind the rug, so they cover nobody's face. An older shout moves up for a newer one. The giant's caption stands either side of her where there is width.

The title shot is from the side, so both faces and the stretched rug show beside the panel (above it on a phone). The closing shot places the rider beside the panel, or in the strip under it on a phone.

## Elevation & Depth

One shadow-casting key light, a low hemisphere fill, four point lights that travel with the nearest candles, and one lamp (`light` in `index.ts`) that jumps to each grab, pull, hop, save and bump and dies away. Fog closes the hall. Bloom is used at medium and high quality and skipped at low. The overlay has no shadows, only the outline.

## Shapes

Lathes, capsules and tubes for people and wax; a single bent sheet for the rug; an extruded crescent for the moons. Arms and legs are tubes drawn between two points each frame, so they can stretch.

## Components

- **Caption** (`Overlay.caption`): what just happened, slammed across the top for about two seconds. The newest replaces the last. Used for each act, "TO THE MOON!" at a full streak, "YEE HAW!", and one for each way to fall, "RUGGED!" first among them.
- **Shout** (`Overlay.shout`): a word that pops at a place in the world and fades in about a second.
- **Cue** (`cueNow` in `index.ts`): the lean arrow. It has a word for the first 7 seconds, then stands alone.
- **Crew member** (`LOOKS` in `crew.ts`): add a row to add a person. It says which act they arrive in, how far ahead they run, their size, colours and hair.
- **Ranks** (`RANKS` in `rules.ts`): Carpet Burn 0, Human Doormat 350, Lint Wrangler 900, Shag Cowboy 1700, Persian Outlaw 2800, Sultan of Static 4000, Rug Whisperer 5500.
- **Kit HUD:** a notice each time the rank goes up, objective, one Balance meter, two counters (Score, Hold on) and one control hint worded for the device in use.
- **Reduced motion:** no camera shake or roll, no red edge, no flash, no pulsing words or arrows; captions appear in place, and the event lamp is a quarter as bright.

## Do's and Don'ts

- Tune in `rules.ts`. Keep `ride.ts` free of graphics so it can be simulated.
- Draw over the view only through `Overlay`.
- Give every new surface a relief texture and a lit material. Only flames are unlit.
- Make the joke bigger by adding to an act, not by adding a rule.
- Do not add a second meter: balance is the only thing to watch.

## Install, preview and rebuild

`npm ci` installs. `npm run dev` runs it live. `npm run build` runs the publisher's source check and writes `dist/`. `npx vite preview` serves that build.

## Validation

Stage 2, run on the final source unless noted. The browser was headless Chromium with software rendering, on a clock stepped by the test so that play ran at 60 steps a second.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | Passed, no findings |
| `npx tsc --noEmit` | Passed, no errors |
| Two automated rounds back to back, 960x540 | Both lasted the full 30 s through all five acts, scored 2890 and 3040, and ended as Persian Outlaw. Play again started at score 0, act 0. No errors; one warning from the kit's own shadow setting |
| Simulated idle rider, 600 rides | Every ride lost, the longest at 7.9 s |
| Simulated players, 600 rides each | Median score, median time, wins: beginner 500, 10.1 s, 0%; casual 1460, 17.7 s, 4%; good 4375, 28.1 s, 49%; expert 4905, 30 s, 51% |
| Keyboard, 1280x720 | Enter starts at once, A and D lean, Space hops, Esc pauses and time stops, Resume resumes |
| Touch, 390x844, reduced motion | The stick leans, Hop hops, Play is on the first screen, no sideways scroll |
| Idle player in the browser | Falls at 3.9 s, "RUGGED!", then "Carpet Burn" with its score |
| Screenshots looked at | The last act at 960x540 with shadows and glow; at low quality, 960x540, 390x844 and 844x390: title, all five acts, a fall, a win and the end screen, not every one in every view |
| Pinned `taste.mjs` probe at 320, 390 and 1440 | 14 of 16 passed |

The keyboard, touch, idle and probe checks ran on builds shortly before the last. What changed after them: signs that fold away sooner, old shouts cleared on a fall, and sound levels. The probe timed out on the export itself, because software rendering is too slow for its screenshots. It ran on a copy of the export whose 3D view was held after its first frames; the page it measures was the same.

The two failed probe checks are in files a build may not change, so they stay:

- `share`: `index.html` has no description, favicon, `og:title` or `og:image`, and its static title is "Game" (the kit sets "Rug Rodeo" at run time).
- `chrome`: the kit's panel has both a border and a shadow (`src/platform/shell.css`).

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: Enter starts a round, focus lands on Play, targets 44 px or more, reduced motion in source and in the touch run. Not reviewed: screen reader |
| Layout | Checked at the three views above. Captions and shouts stay in the free area |
| Writing | Checked: captions, shouts, notices, ranks and reasons |
| Typography | Checked by the probe on the kit's screens, by eye in play |
| Colors | Checked by the probe on kit panels. Contrast of words over the moving scene was not measured; they are outlined for it |
| UI | Checked: caption, shout and lamp behaviour, in source and by eye |

Findings fixed in this stage, by impact:

- High: signs passing close filled the top of a phone and hid Great Grandma. They now swing flat (`update`, `hall.ts`).
- High: her caption covered her face in a wide view. It stands either side of her (`drawCaption`, `overlay.ts`).
- Medium: shouts piled up over the crew. Moved to the floor behind the rug and kept apart (`tail`, `index.ts`; `draw`, `overlay.ts`).
- Medium: the line hid behind the rider. Staggered, and the camera rises with each act (`crew.ts`, `placeCamera` in `index.ts`).
- Medium: a landing soon after another cost too much balance once candles came faster. The window is shorter (`hopStep`, `ride.ts`).
- Low: "Held on!" could linger over a fall. Shouts are cleared (`hush`, `overlay.ts`).

### Limitations

- Frame rate on a real graphics card was not measured. The last act draws about 160 calls and 140,000 triangles at low quality, 270 and 200,000 at medium with shadows and glow.
- No physical phone, controller or screen reader was used, and nobody listened to the sound. The controller was not rechecked in this stage; its code is the kit's and did not change.
- Difficulty was tuned on simulated players, not people.
