# Rug Rodeo: design

What is implemented, where it lives, and what was checked. The publisher uses only `src/game`; this file and `dist/` are for reviewers.

## Overview

A 30 second joke: a cowboy in a bathrobe rides a living room rug like a bull while Nana, whose rug it is, tries to pull it back. It should read at a glance and be loud, warm and silly. People are simple solids. The room is rich, so the two of them look ridiculous in it.

- **One rule:** lean against the way you are tipping, and toward Nana when she heaves. Leaning also steers the rug and reaches for the moons, so every grab costs balance.
- **Hop** clears fallen candles, dodges a heave ("Rug dodged!") and reaches gold moons.
- **Hierarchy:** the rider low in the middle, Nana just ahead facing the camera, moons above, the kit's read-outs in the corners.

| File in `src/game` | Holds |
| --- | --- |
| `index.ts` | The definition (title, copy, theme), the round, the camera, how a round ends |
| `rules.ts` | All tuning: times, forces, points, pull schedule, ranks |
| `ride.ts` | The ride with no graphics: balance, pulls, moons, candles |
| `hall.ts`, `rug.ts`, `people.ts`, `moons.ts`, `puffs.ts` | What is drawn |
| `textures.ts`, `sound.ts`, `overlay.ts` | Painted surfaces, sound, drawing over the view |

## Colors

| Role | Value | Source |
| --- | --- | --- |
| Accent: tagline dot, balance bar, lean arrow, gold moons | `#ffd35c` | `theme.accent`, `GOLD` in `overlay.ts` |
| Ink over the scene: read-outs, neutral shouts | `#fff4d6` | `theme.ink`, `CREAM` |
| Surface, and the outline of every drawn word | `#2a0f1c` | `theme.surface`, `INK` |
| Danger: "!", "Yoink!", a strong lean arrow, reddening edge | `#ff5a45` | `RED` |
| A hop paid off, or is needed now | `#6cf08a` | `GREEN` |
| Rug | `#b3202e` `#1f3563` `#f3dfb4` `#e2a13b` | `textures.ts` |
| Wax | green `0x1f8f3c`, red `0xc2202a` | `hall.ts` |

Red and green are never the only signal: each comes with a word, an arrow or a mark. The kit's light panels and black primary button come from `src/platform/shell.css`, which is protected.

## Typography

- Kit screens: Rubik, embedded by the kit, at the kit's sizes.
- In play: Rubik 800 with `ui-sans-serif, system-ui` behind it (`FACE` in `overlay.ts`), filled and outlined.
- One unit sets every overlay size: `height / 24` held to 24 to 34 px in a wide view, 24 px on an upright phone, 19 px on its side. A lean word is 0.95 units, points 1 to 1.6, warnings 1.1 to 2, the countdown 2.1.
- Words are one or two long, in sentence case.

## Layout

`Overlay.draw` reads `kit.hud.layout()` every frame, clips to `free`, and pushes words and arrows back inside a 14 px margin.

| View | Camera in play |
| --- | --- |
| Wide, and a phone on its side | 50 degrees, 5 m up, 7.3 m back |
| Upright (aspect under 0.8) | 60 degrees, 6.3 m up, 9.8 m back, following the rug more closely |

The title shot is from the side, so both faces and the stretched rug show beside the panel (above it on a phone). The closing shot places the rider beside the panel, or in the strip under it on a phone.

## Elevation & Depth

One shadow-casting key light, a low hemisphere fill and four point lights that travel with the nearest candles. Fog closes the hall. Bloom is used at medium and high quality and skipped at low. The overlay has no shadows, only the outline.

## Shapes

Lathes, capsules and tubes for people and wax; a single bent sheet for the rug; an extruded crescent for the moons. Arms and legs are tubes drawn between two points each frame, so they can stretch.

## Components

- **Shout** (`Overlay.shout`): a word that pops at a place in the world and fades in about a second.
- **Cue** (`cueNow` in `index.ts`): the lean arrow. It has a word for the first 7 seconds, then stands alone.
- **Kit HUD:** objective, one Balance meter, two counters (Score, Hold on) and one control hint worded for the device in use.
- **Reduced motion:** no camera shake or roll, no red edge, no pulsing words or arrows.

## Do's and Don'ts

- Tune in `rules.ts`. Keep `ride.ts` free of graphics so it can be simulated.
- Draw over the view only through `Overlay`.
- Give every new surface a relief texture and a lit material. Only flames are unlit.
- Do not add a second meter: balance is the only thing to watch.

## Validation

Run on the final source unless noted.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | Passed, no findings |
| `npx tsc --noEmit` | Passed, no errors |
| Simulated idle rider, 20,000 rides | Every ride lost; the longest lasted 7.8 s |
| Simulated players, 600 rides each | Median score and wins: beginner 480, 0%; casual 1070, 15%; good 1950, 78%; expert 3640, 87% |
| Browser, automated player | A full 30 s round won at 640x360 and at 390x844, then Play again starts at score 0 |
| Browser, idle player | Falls, gets "Carpet Burn", Play again works |
| Browser, inputs | Keyboard, mouse drag, touch stick, touch drag, Hop button and an emulated controller all lean or hop; pause, resume and quit work |
| Browser, console | No errors. One warning from the kit's own shadow setting |
| Pinned `taste.mjs` probe at 320, 390 and 1440 | 14 of 16 passed |

The probe, the touch checks and the idle player ran on the final build. The two full wins and the keyboard, mouse and controller checks ran on builds just before it, which differ only in the idle rule, the phone closing camera and small overlay details.

The two failed probe checks are in files a build may not change, so they stay:

- `share`: `index.html` has no description, favicon, `og:title` or `og:image`, and its static title is "Game" (the kit sets "Rug Rodeo" at run time).
- `chrome`: the kit's panel has both a border and a shadow (`src/platform/shell.css`).

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: Enter starts a round, visible focus on Play, 44 px targets, reduced motion in source. No screen reader was used |
| Layout | Checked at 1280x720, 960x540, 640x360, 844x390 and 390x844 |
| Writing | Checked: title, briefing, hints, reasons and ranks |
| Typography | Checked: Rubik throughout, sizes above |
| Colors | Checked by the probe on kit panels. Contrast of words over the moving scene was not measured; they are outlined for it |
| UI | Checked: pop and fade of shouts, held still under reduced motion |

Findings fixed, by impact:

- High: Nana was hidden behind the rider in play. Camera raised (`placeCamera`, `index.ts`).
- High: a rider who did nothing could last 14.4 s. A limp rider now topples sooner (`balanceStep`, `ride.ts`).
- Medium: candlelight washed out the scene. Lights, exposure and bloom lowered (`hall.ts`, `index.ts`).
- Medium: missed moons filled the view. They are whisked up their strings (`moons.ts`).
- Medium: the end panel covered the rider on a phone. Closing camera reframed (`index.ts`).
- Low: the next rank wrapped to three lines in a short view. The rank is now the label (`finish`, `index.ts`).

### Limitations

- Browser checks used headless Chromium with software rendering, and drawing was switched off between screenshots to keep real time. Frame rate on a real graphics card was not measured.
- No physical phone, controller or screen reader was used, and nobody listened to the sound; only its level was read.
- Difficulty was tuned on simulated players, not people.
