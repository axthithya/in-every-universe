# Phase 01 revised prologue

## Local screening

Use Node.js 22. From the project root, run `npm ci` and `npm run dev`, then open http://127.0.0.1:5173/. For a local production build, run `npm run build` and `npm run preview`, then open http://127.0.0.1:4173/. Both servers bind to loopback.

The center play button starts the 109-second film. Move the pointer, tap the stage, or tab into the controls to adjust playback. Space toggles playback while the stage has focus. Continue ends the preview and offers Replay.

## Cue sheet

| Time | Beat |
| --- | --- |
| 0–36 s | Five selected Instagram excerpts dated Oct 15, 2026. The star pair appears after Crimm's fourth message. |
| 36–44 s | The two stars approach a hand-painted pixel planet. |
| 44–64 s | Horse riding, dance, skateboarding, and the wheelchair sunrise, five seconds each. |
| 64–72.5 s | The stars return, cross, orbit, and converge at the planet. |
| 72.5–83.5 s | The split India and Nepal landscapes lead into two rooms and laptop loading. |
| 83.5–89.5 s | The Ability Arena gate lights up as the two signals arrive. |
| 89.5–102 s | The view pulls back through the planet to several orbiting star pairs. Crimm's excerpt returns before the fade to black. |
| 102–109 s | The title and credits appear over faint spiral motion. |

The revised brief supplied the first two exact display strings. The second is displayed as one message, as specified in the brief. The following three use the existing approved IDs. Only the five strings used by this opening are included in the film bundle.

## Reusable systems

- `src/timeline.ts` keeps the shared playback position. `src/prologue.ts` holds the current cue sheet and approved text. Each shot evaluates from the playback timestamp, including on seeks.
- `src/pixels.ts` provides integer camera sampling, scanline polygons, and sprite primitives at the existing 480 × 270 resolution. `src/art.ts` dispatches the cue sheet. `src/montage.ts` defines the consistent character rigs and their poses. Landscapes, interiors, and cosmic motion live in `src/places.ts` and `src/space.ts`.
- `src/main.tsx` displays text as React text nodes with accessible complete excerpts and manages picture, transport, and the preview ending. `src/style.css` sets responsive framing at portrait and landscape sizes and keeps the transport subdued.
- `src/score.ts` builds the stereo score and effects locally with Web Audio. One buffer source plays the score. Seek and resume start a new source at the master timeline offset. The original motif uses A3, E4, D4, and A4 (MIDI 57, 64, 62, 69), reprised as the galaxy view expands.

Reduced motion keeps the text complete on appearance, holds larger camera moves and limb cycles, and lowers the white flash. The selected quote and title remain available.

## Asset provenance and privacy

All pixel artwork, sprite animation, score and effects were authored locally for this project. Type uses installed system fonts. Project assets have no separate public license. React and Vite use MIT licenses. TypeScript and Playwright use Apache-2.0. FFmpeg with libx264 was used for the local review video only.

The ignored `qa/revision/` directory contains screenshots, the local review video, and QA scripts. The development server denies direct access to `content/`, `docs/`, and `qa/`. External deployment requires private server-side access control.

## Gold-star polish

The latest Phase 01 cut adds gold only to the symbolic stars and their light trails, custom captions across the montage and closing cosmic sequence, clearer seated character silhouettes, and the centered LOAD-to-portal transition. The two laptops approach at the same scale, then the timed plate becomes an aperture into the arena. Both the captions and the transition share the master timeline. Current review captures and the revised video are in `qa/gold/`.

## Pixel typography pass

The gold stars now enter from the right and meet the planet on the left before the center zoom. India and Nepal use original bitmap lettering drawn in the same Canvas camera transform as the landscapes. Other screen text uses locally bundled Pixelify Sans in regular and bold weights, distributed under the SIL Open Font License 1.1 in [public/licenses/pixelify-sans.txt](../public/licenses/pixelify-sans.txt). The last galaxy beat has no caption.
