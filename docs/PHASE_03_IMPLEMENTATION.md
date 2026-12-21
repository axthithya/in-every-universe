# Phase 03 — Two Professional Yappers

Run `npm ci` and `npm run dev` with Node.js 22. Open http://127.0.0.1:5173/ and press Play opening. Move the pointer or tap to reveal the transport. Choose Skip opening, then Skip to Wrapped, or seek to **3:11**. The Wrapped cut runs **4:53** and the full film runs **8:04**.

## Cut

| Wrapped offset | Sequence |
| --- | --- |
| 0:00 | Sunflower petals become bubbles, the title appears, and the count lands at 88,740. |
| 0:17 | Laptop and phone exchange streams. All entries, text messages and other entries get separate reveals. |
| 0:39 | The two message towers show Roblox, Instagram and combined results. |
| 0:56 | Letters become pages and five symbolic books. |
| 1:11 | BRO and BEST BRO rounds on the arcade board. |
| 1:27 | Custom pixel emojis face off, followed by both ranked lists. |
| 1:50 | The nickname printer lands on OLDIE. |
| 2:08 | The OMG word grows and pulls back. |
| 2:18 | Typing stats appear beside the paper scrolls. |
| 2:35 | Abstract media objects converge into the cassette. |
| 2:55 | The monthly city grows on a shared height scale. |
| 3:14 | Calendar lights become a constellation. |
| 3:27 | October 10 peak, daily ranking and the Roblox peak. |
| 3:43 | Archive-time midnight clock. |
| 3:54 | Six ordinary-day vignettes, ending at 11:11. |
| 4:15 | The arcade powers up for the 83-day gaming reveal. |
| 4:30 | Twelve awards fill the trophy cabinet, then the camera pulls back. |
| 4:45 | The bookshelf returns and opens to **The Little Things.** |

## Data and provenance

The Phase 03 brief is the sole source of the displayed figures. The dataset in `src/wrapped-data.ts` includes only approved aggregate counts. The older developer bank gives 85,159 classified text entries and 366,528 words. Phase 03 uses 85,133 and 371,424 respectively. Older person-level text/word totals also differ, including Siman’s 40,386/166,955 and Crimm’s 44,773/199,573. This cut uses 40,370/168,976 and 44,763/202,448. The figures were transcribed from the prompt, with no reanalysis of exports.

The calendar cells are a symbolic rendering of the supplied count, since the brief did not enumerate every active date. The notes control explains archive coverage, classification, timezone uncertainty, and chat versus gameplay. The preview stops at the book and its symbolic illustrations.

## Implementation

- `wrapped-data.ts`, `wrapped-timeline.ts`, and `wrapped-view.tsx` hold the approved figures, deterministic cue sheet, semantic statistics and archive notes.
- `wrapped-art.ts`, `wrapped-objects.ts`, and `wrapped-icons.tsx` draw the monochrome scenes, use a bounded set of seeded particles, cache the skyline and word textures, and animate the objects with the existing pixel renderer.
- `art.ts`, `main.tsx`, `timeline.ts`, `style.css`, and `chapter-two-art.ts` connect the two chapters at the sunflower hold, lazy-load the Wrapped scene module, pace the narrow-screen paint rate, and provide replay and skipping.
- `score.ts` schedules the separate local score against the existing film clock. `scripts/render-wrapped-score.mjs` generates the original score with a reprise of the four-note motif and local synthesis. The existing score remains local and unchanged. `composition.ts` retains the Phase 01–02 render boundary.
- `src/assets/wrapped-score.mp3` is the only new runtime media file. Screenshots, tests, and the review recording are kept in the ignored local QA directory. No recording is served by the application.

## Review

The [contact sheet](../qa/phase03/contact-sheet.png) covers each scene and its statistical reveals. The [complete review recording](../qa/phase03/phase-03-wrapped.mp4) contains only Phase 03, timed to its original local score. The [performance measurements](../qa/phase03/performance.json) report canvas draws and JavaScript heap samples from Chromium. The movie was tested in desktop and mobile-sized Chromium viewports. Safari, Firefox and physical phones were outside the test run.
