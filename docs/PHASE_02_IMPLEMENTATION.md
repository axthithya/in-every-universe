# Phase 02 — Reflections and sunflower

Run `npm ci` and `npm run dev` with Node.js 22, then open http://127.0.0.1:5173/. Press Play opening, then use the revealed seek bar to reach 1:53.5 for the laptop. Skip opening starts at the Phase 01 title fade and includes the calendar rewind into August 6.

| Film position | Beat |
| --- | --- |
| 1:53.5 | The laptop appears and its screen grows into the reflection chamber. |
| 2:00.5 | November 22, 2026 · Instagram. The selected conversation is typed beside the chamber. |
| 2:09.7 | The highlighted line starts and the mirrored panels begin dissolving. One monochrome flower remains. |
| 2:24.1 | The chamber contracts into the laptop. Its keyboard fades as the display reshapes into a vertical phone. |
| 2:28.3 | Instagram lines accelerate upward with trailing pixel echoes as the phone display fills the frame. |
| 2:34.3 | The phone display gives way to a still, grayscale field. |
| 2:35.3 | The earlier September 18, 2026 · Roblox conversation begins. |
| 2:56.2 | “u felt alive” starts. The upright sunflower alone gains color, followed by grayscale light and wind across the field. |
| 3:11 | The final hold ends at the local preview gate. |

The side dialogue falls below the picture on portrait screens to keep the artwork and long excerpts legible. Both excerpts use the approved screenplay text. The calendar and playback handoff are retained from the existing film.

## Source files

- `src/chapter-two.ts` holds the two approved exchanges and their timing. `src/chapter-two-view.tsx` and `src/style.css` provide the side-aligned, seekable text reveal.
- `src/chapter-two-art.ts` draws the two environments and one continuous display transition. The renderer interpolates the display rectangle and clips its contents to the moving screen. The scroll uses a higher-resolution text canvas and fading glyph echoes. After the device becomes a phone, the camera applies uniform zoom and crops the bezel out of view. The dialogue pane holds the three newest excerpts in fixed slots, with older content scrolling out as messages arrive.
- `src/pixels.ts` accepts explicit colors for the sunflower drawing only. The plant is first drawn in grayscale, then the colored leaves, stem, disk and petals are blended directly onto their existing geometry. Sky, light, wind and neighboring plants use the grayscale palette.
- `src/composition.ts` sets the score and notification cues against the same dialogue events. `src/assets/film-score.mp3` is the local render of that source.
