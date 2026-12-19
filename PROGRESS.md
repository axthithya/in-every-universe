# Progress

## Phase 01 — Revised cinematic prologue

The revised local opening runs 109 seconds and ends at the title and preview controls. It replaces the earlier cut in the existing React/Vite project.

- Five exact opening excerpts with one discreet Instagram date line and a selected-messages label. Each message gets its own timed screen space and the second appears once as a single Crimm message.
- Two star approaches, four animated alternate universes with consistent larger sprites, split India and Nepal scenery, laptop loading, the Ability Arena gate, a multi-galaxy pullback, and the revised title.
- Original local Web Audio was rescored for the revised cue sheet. The play, pause, replay, seek, mute, volume, fullscreen, reduced-motion, skip and Continue controls are retained in a quieter transport.
- See [Phase 01 implementation notes](docs/PHASE_01_IMPLEMENTATION.md) for the cue sheet, source files, audio motif, and asset provenance.

## Verification

- `npm run build` passed. The production bundle includes the revised excerpts, and the previous Roblox lines and source bank are absent. The development server denied direct access to the dialogue bank.
- `node qa/revision/verify.mjs` passed in Chromium at 1440 × 900 and 390 × 844. It checked the exact displayed wording, order, speakers, date/platform, selected quote reprise, storyboard cues, audio signal and resync offset, pause, mute, reduced motion, skip, Continue, and replay. It captured 34 screenshots and reported zero console errors or external requests.
- `node qa/revision/motion.mjs` passed at 844 × 390 using touch emulation. It verified changing animation frames, deterministic return to the same frame after seeking, grayscale scenery, reduced-motion quote visibility, the preview ending, and three local requests for the production app.
- `node qa/revision/controls.mjs` passed keyboard pause, pointer drag seeking, fullscreen entry and exit, keyboard seeking, and volume checks.
- The desktop and portrait captures were reviewed. The review led to a lower riding pose, stronger paired-star trails, a clearer crossing, and improved separation of stars in the galaxy field.

- Recorded the production opening in Chromium from first play through the title. The 109-second 1280 x 720 MP4 decoded without errors, includes stereo AAC, and was spot-checked for the opening black frame and final title. The exported score peaks at -11.8 dBFS.

## Review files

- [Revised opening with stereo score](qa/revision/phase-01-revised.mp4)
- [Contact sheet](qa/revision/contact-sheet.png)
- [Desktop frames](qa/revision/desktop) and [portrait frames](qa/revision/mobile)

Browser QA used Chromium on desktop and emulated touch viewports. Physical mobile devices, Safari, and Firefox remain unverified. Phase 02 is awaiting explicit authorization.

## Phase 01 — Gold-star polish

- The symbolic pair and their sparks/trails now use gold. The pair enters from the left as the planet fades up on the right, approaches the planet, and follows the move toward center. The opening conversation keeps its original wording and attribution.
- Added eight original lower-third captions timed to the montage, cosmic crossing, return to this universe, and final galaxy line. The sunrise shot now distinguishes the short-haired girl with a small bun and scarf and gives both seated sprites separate silhouettes and poses.
- The two laptop panels zoom together. A shared LOAD plate grows over the seam and its opening reveals the Ability Arena directly. The plate is a timed cinematic cue, supported by local audio.
- Updated the existing renderer, cue sheet, character sprites, room transition, text overlay, and score. The 109-second runtime is retained.
- Production build passed. [Gold-cut screenshots](qa/gold/contact-sheet.png) cover desktop and portrait. The layout check passed for all eight captions above the paused transport at 1280 × 720, 390 × 844, and 844 × 390 in Chromium.
- `node qa/gold/verify.mjs` passed with 44 browser captures, no console errors or external requests, and direct dialogue-bank access denied. It checked the selected conversation, gold entrance pixels, new captions, LOAD plate and its opening, and playback controls.
- [Gold-cut preview with stereo score](qa/gold/phase-01-gold-cut.mp4) was captured from Chromium and decoded end to end.

## Phase 01 — Pixel typography pass

- Gold stars now approach from the right and the planet starts on the left. INDIA and NEPAL are drawn high in the sky inside their landscape camera transforms.
- Bundled Pixelify Sans locally with its SIL OFL 1.1 license. Updated the loading label and the requested caption verbatim. Removed the closing galaxy caption while preserving Crimm's original opening message.
- Production build passed. `node qa/type-cut.mjs` verified star and planet placement, title movement with the camera, the loaded font, and the new caption/label at 1440 × 900, 390 × 844, and 844 × 390. [Updated screenshots](qa/type-cut) show the typography pass. The prior gold-cut video predates these changes.

- Final typography touches use the original system sans-serif for the last caption only. “What if” turns gold within the chat excerpt, and “OR what if” follows the planet camera from gold to white and exits past the frame edge. The production build and three Chromium viewport checks passed, with 18 updated frames in `qa/type-cut/`.

## Phase 02 — It Started Feeling Real

Implemented on the same clock as Phase 01. Phase 02 runs 2:31 and the combined film runs 4:20. The title fades into a calendar rewind to August 6. The four selected conversations are staged as a short shared moment on a bench, an hourglass between two night desks, a clear figure in a fragmented scene, and a flower blooming among dark stems. The September 18 conversation carries an Earlier marker because it follows November in the screenplay. The closing message field sets up the year-scale view.

- [Phase 02 implementation and file list](docs/PHASE_02_IMPLEMENTATION.md)
- [Review contact sheet](qa/phase02/contact-sheet.png) and [26 desktop and mobile frames](qa/phase02)
- `npm run build` passed. `node --experimental-strip-types qa/phase02.mjs` passed on 1440 × 900, 390 × 844, and 844 × 390 Chromium viewports. It checked 37 exact excerpts against the approved prompt, scene and date cues, all four highlights, legibility above transport, grayscale pixels, continuous title handoff, audio signal at the seek offset, and end replay. Zero browser errors or external requests.
- Audio synthesis for the longer film took about 19 seconds in the first browser check. The original composition is now rendered once into a local MP3. Runtime decodes it through Web Audio and resumes from the shared playback position. The generator and source composition are retained.
- Screenshots were reviewed. Physical mobile devices, Safari, and Firefox were outside this QA run.

Phase 02 is ready for owner review at the transition to Phase 03.

## Phase 02 — Two symbolic screens

The replacement cut retains the calendar and August 6 laptop setup. Phase 02 now runs 82 seconds, for a combined film duration of 3:11. The only symbolic environments are the monochrome reflection chamber and the wilted sunflower field. The two earlier showcases, their dialogue groups, character scenes, and the coda were removed from this cut.

The November 22 and September 18 excerpts use side-aligned type-in reveals with dates, platforms, and sender names. The first highlighted line cues the mirrored panels dissolving around a single grayscale flower. The display contracts into the laptop, morphs into a phone, then fills the frame as the Instagram lines accelerate upward. The second highlight blends color only into the upright sunflower. The surrounding sky, sunlight and field stay grayscale. [Cue sheet and changed files](docs/PHASE_02_IMPLEMENTATION.md)

- Production build and Chromium QA passed on 1440 × 900, 390 × 844, and 844 × 390. `node --experimental-strip-types qa/phase02-symbolic.mjs` checked all 20 approved excerpts, readability, motion in the phone, grayscale through the prereveal frames, localized flower color afterward, and decoded audio duration and seek offset.
- [Contact sheet](qa/phase02-symbolic/contact-sheet.png) and [26 individual review frames](qa/phase02-symbolic). The local score was regenerated for the shorter cut.

Stopped at the replacement cut's final sunflower hold and preview gate.

## Phase 02 — Reading and phone camera pass

Both conversations keep the three newest excerpts in a fixed pane. Each new line enters at the bottom while the oldest fades out at the top. Reading intervals scale with the amount of text, and the film now ends at 3:37. The score was re-rendered against the revised cue times.

The phone preserves its portrait proportions throughout the push-in. Its lettering uses a higher-resolution canvas while the scenery keeps its existing pixel raster. The camera moves through the phone bezel into the sunflower field.

Production build and the three Chromium viewport checks passed. All 20 messages were checked for order and fit, including during stack turnover. The [updated review frames](qa/phase02-reading) include both conversations and the portrait phone push.

## Typography and dialogue pacing polish

The lower Arena caption uses Pixelify Sans again. INDIA sits in front of the left crescent, and NEPAL has clear space before the right crescent. The calendar advances every 0.35 seconds, with audio ticks on the same cue. Non-highlight dialogue uses character-based reading windows, while the two highlight holds are retained. The revised combined runtime is 3:11, and the local score was regenerated.

Production build passed. Chromium checked all 20 messages, the shorter punctuation beat, the restored pixel font, the quick December-to-August rewind, all three reading layouts, and the updated score offset. [Review frames](qa/phase02-reading).
