# Rug Rodeo: design

What is implemented, where it lives, and what was checked. The publisher uses only `src/game`; this file and `dist/` are for reviewers.

## Overview

A 30 second joke: a cowboy in a bathrobe rides a living room rug like a bull while Nana, whose rug it is, tries to pull it back. Every few seconds Nana calls for more help, until a bull and a Great Grandma nearly nine metres tall are on the rope. It should read at a glance and be loud, warm and silly. People are simple solids. The room is rich, so the two of them look ridiculous in it.

- **One rule:** lean against the way you are tipping, and toward Nana when she heaves. Leaning also steers the rug and reaches for the moons, so every grab costs balance.
- **One joke, five sizes** (`ACTS` in `rules.ts`): Nana alone, then Grandpa (3.7 s), bingo night (9 s), a rented bull (15.9 s) and Great Grandma through the ceiling (21.8 s). Nothing new to learn: the same pull gets more people, more points, more voices and a harder shake. Speed doubles over the round, moons grow by three quarters, candles start to fall in pairs, and the crowd throws the rider one more hat per act.
- **Everything answers three ways:** each event has a motion, a sound and a word. The table under Components lists them.
- **A face means move:** only the candles that are going to fall have faces. They doze, then wake, scream and topple.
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
| Danger: "Heave...", "Yoink!", a strong lean arrow, reddening edge, the giant's caption, captions for a fall | `#ff5a45` | `RED` |
| A hop paid off, or is needed now | `#6cf08a` | `GREEN` |
| Signs | board `#5a0f1e`, frame `#e0a744`, bulbs `#fff0b8` | `sign` in `textures.ts` |
| Rug | `#b3202e` `#1f3563` `#f3dfb4` `#e2a13b` | `textures.ts` |
| Wax | green `0x1f8f3c`, red `0xc2202a` | `hall.ts` |

Red and green are never the only signal: each comes with a word, an arrow or a mark. The kit's light panels and black primary button come from `src/platform/shell.css`, which is protected.

## Typography

- Kit screens: Rubik, embedded by the kit, at the kit's sizes.
- In play: Rubik 800 with `ui-sans-serif, system-ui` behind it (`FACE` in `overlay.ts`), filled and outlined.
- One unit sets every overlay size: `height / 24` held to 24 to 34 px in a wide view, 24 px on an upright phone, 19 px on its side. A lean word is 0.95 units, points 1 to 1.6, small mutters 0.85 to 1.15, the wind-up 0.9 to 1.4, the countdown 2.1. Words shrink if they would not fit.
- **Captions** are Rubik 900 in capitals, 2.7 units wide view, 2.1 upright, 2 on its side. They split into two lines, then shrink, to fit the free area.
- Shouts are one or two words in sentence case. Captions are at most four words.
- The name on the rug and signs, and the crowd's placards (GO NANA, HER RUG, YOINK, OOF 10), are stitched from the 5 by 7 letters in `STITCHES` (`textures.ts`), so they do not depend on a font.

## Layout

`Overlay.draw` reads `kit.hud.layout()` every frame, clips to `free`, and pushes words and arrows back inside a 14 px margin.

Nothing drawn may touch anything else drawn. Each item reserves its box in `taken`, in this order: caption, countdown, lean arrow, "Hop!", the wind-up, then shouts from newest to oldest. `squeeze` moves a word up or down to the nearest room, remembers the move so the word does not jump about, and leaves the word out if there is no room. Small mutters (`chatter`) are skipped once three shouts are up.

| View | Camera in play |
| --- | --- |
| Wide, and a phone on its side | 51 degrees, 5 m up, 7.3 m back |
| Upright (aspect under 0.8) | 60 degrees, 6.3 m up, 9.8 m back, following the rug more closely |

In both, the view widens by up to 11 degrees with speed, and the camera rises 0.3 m and looks up with each act to see over the longer line. Under reduced motion the width is fixed.

Shouts about the rider sit on the bare floor behind the rug, so they cover nobody's face. An older shout moves up for a newer one. The giant's caption stands either side of her where there is width.

The title shot is from the side, so both faces and the stretched rug show beside the panel, or above it on an upright phone. A phone on its side gives more of its width to the panel, so there the shot is wider and the two of them stand further right. The closing shot places the rider beside the panel, or in the strip under it on a phone.

## Elevation & Depth

One shadow-casting key light, a low hemisphere fill, four point lights that travel with the nearest candles, and one lamp (`light` in `index.ts`) that jumps to each grab, pull, hop, save and bump and dies away. Fog closes the hall. Bloom is used at medium and high quality and skipped at low. The overlay has no shadows, only the outline. Dust fades out within 5 m of the camera.

The first frame at each quality draws everybody who has not arrived yet underneath the picture, so no newcomer makes the game stutter while its materials are prepared (`render` in `index.ts`).

## Shapes

Lathes, capsules and tubes for people and wax; a single bent sheet for the rug; an extruded crescent for the moons. Arms and legs are tubes drawn between two points each frame, so they can stretch.

Motion is a cartoon's: the rider is on a squash and stretch spring kicked by hops, landings and bucks; Nana's head swells and steams as she winds up; standing candles bounce, green against red; fallen ones wobble like rubber; the crowd jumps higher the louder it is.

## Components

- **Caption** (`Overlay.caption`): what just happened, across the top for about two seconds. It leaps in with a twist, never larger than the view, and is squashed flat to leave. The newest replaces the last. Used for each act, "TO THE MOON!" at a full streak, "YEE HAW!", and one for each way to fall, "RUGGED!" first among them.
- **Shout** (`Overlay.shout`): a word that pops at a place in the world and fades in about a second.
- **Streaks** (`Overlay.streak`): comic speed lines round the edge as a heave lands, about a third of a second.
- **Cue** (`cueNow` in `index.ts`): the lean arrow. It has a word for the first 7 seconds, then stands alone.
- **Crew member** (`LOOKS` in `crew.ts`): add a row to add a person. It says which act they arrive in, how far ahead they run, their size, colours and hair.
- **Ranks** (`RANKS` in `rules.ts`): Carpet Burn 0, Human Doormat 350, Lint Wrangler 900, Shag Cowboy 1700, Persian Outlaw 2800, Sultan of Static 4000, Rug Whisperer 5500.
- **Kit HUD:** a notice each time the rank goes up, objective, one Balance meter, two counters (Score, Hold on) and one control hint worded for the device in use.
- **Reduced motion:** no camera shake or roll, no red edge, no flash, no speed lines, no pulsing words or arrows; captions appear in place, and the event lamp is a quarter as bright.

| Event | Word | Sound | Motion and effect |
| --- | --- | --- | --- |
| Someone joins | Act caption | Fanfare, a key higher each time; a moo for the bull | They run in, or come through the ceiling; a new hat drops on the rider |
| Wind-up | Heave... | Groan, one more voice per act | Nana's head swells and steams |
| Heave | Yoink! | Yell, boom | Rug surges, speed lines, lamp, dust |
| Heave dodged | Rug dodged! | Slide up, whoop | Same, in green |
| Still on after it | Held on! | Two notes | Gold sparks |
| Moon, moon missed after a streak | Points and streak; Streak lost | Chord, higher per streak; falling note | Hand stretches, paper scraps; string snaps up |
| Candle tips, lands | TIMBER!, THUD! | Voice and creak; boom and rubber boing | It screams, then wobbles flat; sparks |
| Candle hit, cleared | Ow! Wax!; points and "hop" | Bump and yelp; two notes | Wax flies; green sparks |
| Hop, land, buck | Boing!, Flump, Buck! | Slide, thump, thud | Stretch, squash, dust. "Buck!" shows for one in three |
| Nearly off, back up | WHOA!, Saved it! | Yelp; rising notes | Red edge; green sparks |
| Rank up | Now: (rank) | Fanfare | Crowd throws paper |
| Last five seconds | 5 to 1 | Tick | The number beats |
| Fall, win | RUGGED!, WAXED!, TOO MUCH LEAN!, BUCKED OFF!, Whump!; YEE HAW! | Slide whistle, skid, sad notes; fanfare, whoop | He flies, slides and smokes; confetti, everyone falls over |

## Sound

All of it is made in `sound.ts` from oscillators and noise. A hoedown plays from the title on and never stops: quieter on the title, then louder, faster and a key higher with each act. Rug rush and crowd noise lie under it, following speed, balance and the cheer. Everything passes a limiter and a soft curve into `kit.audio.out`.

## Do's and Don'ts

- Tune in `rules.ts`. Keep `ride.ts` free of graphics so it can be simulated.
- Draw over the view only through `Overlay`, and reserve room for anything new in `taken`.
- Give every new surface a relief texture and a lit material. Only flames are unlit.
- Make the joke bigger by adding to an act, not by adding a rule.
- Do not add a second meter: balance is the only thing to watch.

## Install, preview and rebuild

`npm ci` installs. `npm run dev` runs it live. `npm run build` runs the publisher's source check and writes `dist/`. `npx vite preview` serves that build.

## Validation

Stage 3. The browser was headless Chromium with software rendering, on a clock stepped by the test, on a shared and heavily loaded machine. Unless a row says otherwise, checks ran on the final export.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | Passed, 13 files, no findings |
| `npx tsc --noEmit` | Passed, no errors |
| Words drawn over the scene, read on every frame of whole 30 s rounds: two at 1280x720, one each at 390x844 and 844x390 | Nothing off the view, nothing touching another word, the arrow or a kit piece. Earlier rounds on earlier builds of this stage did find overlaps, fixed below |
| Keyboard | Enter starts, D and Left steer, Space hops, Esc pauses, Enter resumes, letting go falls, Enter rides again from zero |
| Mouse | A drag right and a drag left move the rug 1.08 m each way. Sent as movement events: under pointer lock headless Chromium reports the same movement whichever way the pointer goes |
| Controller (a simulated standard pad) | Stick steers, A hops, Start pauses |
| Touch, 390x844, reduced motion | Play is on the first screen, tap starts, stick steers, Hop is 76x56 px and hops, the round ends, Play again starts from zero |
| Sound of a whole winning round, rendered offline at the kit's default volume (before two last edits that touch no sound) | Never silent. Average level 0.06 to 0.23 each second, peak 0.73, no clipping. All 18 sounds that round played raised the level. Before this stage: 0.01 to 0.07 |
| Simulated players, 500 rides each | Median time, wins: idle 4.7 s (longest 9.6 s), 0%; beginner 4.7 s, 0%; casual 23.6 s, 32%; good and expert 30 s, 100%. These stand-ins differ from stage 2's, so compare them with each other only |
| Drawing work at high quality, 1280x720 | 178 calls and 171,000 triangles in the first act, 288 and 233,000 in the last |
| Script time per frame at high quality, draw calls left out | Quickest tenth of frames 11 to 13 ms from the third act on, with the machine overloaded about seven times. A 30 frame budget is 33 ms |
| Network | Three requests, all the game's own files. No page errors; one warning, from the kit's own shadow setting |
| Screenshots looked at | Title in all three views; acts 1 to 5 and a win at 1280x720; a wind-up, a dodge and two falls on an upright phone; a fall on its side; end screens. Drawn at reduced resolution, mostly at low quality, and some a build or two before the last. The kit's panels in them were redrawn by the test, not captured |
| Pinned `taste.mjs` probe at 320, 390 and 1440 | 14 of 16 passed, on a copy of the export with its 3D drawing switched off: software rendering is too slow for the probe's own screenshots. The page it measures is the same |

The two failed probe checks are in files a build may not change, so they stay:

- `share`: `index.html` has no description, favicon, `og:title` or `og:image`, and its static title is "Game" (the kit sets "Rug Rodeo" at run time). The assignment asks for these and also forbids editing anything outside `src/game`; the second rule was followed.
- `chrome`: the kit's panel has both a border and a shadow (`src/platform/shell.css`).

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: focus lands on Play, every control has a key, targets 44 px or more, reduced motion, no meaning by colour alone. Not reviewed: screen reader, browser zoom |
| Layout | Checked: overlay on every frame in three views, title and end screens, no sideways scroll at 320, 390 and 1440 |
| Writing | Checked: captions, shouts, notices, briefing, ranks and reasons |
| Typography | Checked: by the probe on the kit's screens. Overlay words settle at 16 px or more on the smallest view |
| Colors | Checked: kit panels by the probe. Overlay inks against their own outline measure cream 16.2:1, gold 12.4:1, green 12.2:1, red 5.7:1. Not measured against the moving scene, which is what the outline is for |
| UI | Checked: arrival and exit of captions, shouts, arrow and speed lines |

Findings fixed in this stage, by impact:

- High: with a word on every event, words landed on top of each other. Each now reserves its room (`squeeze` and `taken`, `overlay.ts`).
- High: captions began at nearly twice their size, so they were cut off for their first frames. They grow in instead (`drawCaption`, `overlay.ts`).
- High: on a phone on its side the title panel covered the rider; on an upright phone Nana was cropped (`placeCamera`, `index.ts`).
- Medium: the mix was far too quiet (`sound.ts`).
- Medium: one early half-second lean threw the rider in 1.7 s. The first four seconds now forgive more: 2.8 s (`balanceStep`, `ride.ts`).
- Medium: newcomers' materials were prepared as they arrived, mid-round. They are drawn once in advance (`render`, `index.ts`).
- Medium: the crowd had no faces and looked unfinished. They have eyes, open mouths and raised arms, and some have placards (`hall.ts`).
- Low: dust filled the bottom of a phone as it passed the camera. It fades (`puffs.ts`).

### Limitations

- Frame rate on a real graphics card was not measured, so 30 frames a second at 1280x720 rests on the drawing counts and script times above and on the kit lowering the resolution when a machine is slow.
- No physical phone, controller or screen reader was used, and nobody listened to the sound.
- Difficulty was tuned on simulated players, not people.
