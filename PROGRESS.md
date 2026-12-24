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

## Phase 03 — Two Professional Yappers

Wrapped is 4:53 and plays automatically after the sunflower hold. The film is now 8:04. It includes the animated platform and typing comparisons, message towers, bookshelf, BRO and emoji arcade rounds, nicknames, OMG, media and cassette, monthly skyline, calendar and constellation, peak day, midnight clock, ordinary-day vignettes, gaming achievement, and physical trophy cabinet. The bookshelf returns for The Little Things preview title.

- [Phase 03 implementation, cue sheet, and changed files](docs/PHASE_03_IMPLEMENTATION.md)
- [Scene contact sheet](qa/phase03/contact-sheet.png) and [individual frames](qa/phase03)
- [Complete Wrapped MP4 with stereo score](qa/phase03/phase-03-wrapped.mp4)
- The Phase 03 prompt supplies the only working numbers for this cut. Prior text and word totals differ and are documented in the implementation notes. No raw chat data was used.
- `npm run build` passed. QA compared six data tables and twelve award titles against the brief. Chromium checks covered 45 storyboard moments in 1440 × 900, 390 × 844 and 844 × 390 viewports, grayscale after the sunflower transition, score scheduling and seek offsets, replay, reduced motion, mute, volume, fullscreen, notes and legibility. The runs saw zero browser console errors and external requests. The development server denies access to the source bank.
- The sampled bubble field, emoji battle and monthly city drew at 60 FPS on desktop and 28.4–29 FPS in the narrow layout. Desktop p95 frame interval was 16.7 ms, narrow p95 was 50 ms. Three full scene-seek sweeps grew post-GC JavaScript heap by about 0.11 MB desktop and 0.81 MB narrow. [Raw measurements](qa/phase03/performance.json). These are Chromium viewport tests and a short heap check, with physical phones and other browsers still unverified.
- Vite production sizes were 262.94 kB initial JS (86.90 kB gzip), 10.40 kB CSS (3.10 kB gzip), 28.26 kB lazy Wrapped JS (11.71 kB gzip), and 2.93 MB for the separately loaded Wrapped score. The existing film score is 2.68 MB. Illustrations are drawn in Canvas and the review video is local QA only.
- The calendar cells visualize the supplied aggregate. The source brief does not include all active dates, so the calendar art is illustrative.

Stopped at the Phase 04 title and local replay gate. 

The final Phase 03 review video was captured across the full 293-second cut and decoded end to end. It is 1280 × 720 at 24 fps with original stereo audio.

## Local preview polish

Moved INDIA to the right of its crescent. Applied the existing gold accent to the two selected lines and added a pixel halo and glints as the glass breaks away. The flower stays centered at laptop scale during the device morph, then crossfades into the phone chat. The phone uses left-aligned Siman bubbles and right-aligned Crimm bubbles, with a matching accessible transcript.

The field now holds for 0.45 seconds after the last message, then dissolves into Wrapped over 1.05 seconds. Regenerated the local stereo film score for the 186.555-second Wrapped entry cue. The existing Wrapped review video predates this pass.

`npm run build` passed. Chromium verified both gold lines, the eight phone bubbles and their sender alignment, the accessible transcript, and the Wrapped handoff at 1440 × 900, 390 × 844, and 844 × 390. Reviewed the desktop phone frame. The local preview remains on port 5173.

Extended “u felt alive” to 10.8 seconds. The sunflower bends, sheds petals in sequence, and loses its color across the end of the quote and the reply. Reduced motion keeps the wilt and color change without the falling trajectories. The short post-dialogue hold still leads into Wrapped, now at 188.555 seconds. Regenerated the stereo score and passed `npm run build`. Chromium frame sampling confirmed visible falling petals, the reduced-motion variant, and the loss of gold before the handoff.

Revised the sunflower handoff so selected petals dissolve into white pixel flecks from their original positions. The same flecks rise and spread into the Wrapped title frame, then fade. Reduced motion uses stationary flecks with timed fades. The dialogue and score cues retain their timing. `npm run build` passed. Chromium checked particle continuity across the cut, upward movement, the title frame, and reduced motion.

Wrapped typography now uses Segoe UI with system sans-serif fallbacks, tabular statistics, and dark backing for tables and rankings. Dense overlays sit higher on landscape screens to clear playback controls. The production build passed. Chromium verified 42 Wrapped samples across desktop, portrait, and short landscape viewports.

## Phase 03 edit — The Cussing Championship

The actual-text table now dissolves into Five Novels. Removed the non-text count card and the message towers from this cut at the owner's request. The previous BRO Championship is replaced by a 38-second fictional arcade sequence. Its four rounds use word attacks, the rat and donkey invasion, the fork and shield sequence, and the final boss barrage. The winner and participation trophies lead to Siman's dated line from the supplied brief and an animated handoff into the existing Emoji Battle. Health bars represent fictional game state only.

Synthesized original arcade cues and retimed the 294-second Wrapped score. `npm run build` passed. Chromium decoded the complete score and checked 78 sampled moments across desktop, portrait, and short landscape, including round outcomes, the winner, the closing quote, and the Emoji Battle transition. Reviewed a desktop contact sheet spanning the full edit and checked the reduced-motion control. The earlier Wrapped review MP4 predates this edit.

## Championship revision
Crimm plays the rat and Siman the angel. The 54-second sequence has foreground round and knockout banners, a three-lane boss volley, the Crimmcrom server exit, a staged coronation, and a direct Emoji Battle handoff. Round one opens with DUMMY and USELESS and includes BRAINLESS. Retimed and rendered the local score. Production build passed. Chromium decoded 310 seconds of Wrapped audio and checked 66 samples across desktop and two phone orientations. Reviewed the desktop contact sheet across all four rounds and the ending. Physical mobile performance remains unverified.

## Final round and trophy handoff
Kept the arena visible during BRO... and removed the rats under the trophy. Siman's victory title lands in three beats. The cup cracks into pixels, reforms in Siman's hand, and passes to Crimm. The closing Instagram line types on the right with the earlier dialogue styling and fades before Emoji Battle. Extended the championship to 58 seconds and retimed the score. Production build passed. Chromium decoded 314 seconds of Wrapped audio and checked 33 moments across desktop, portrait, and landscape. Reviewed the trophy and dialogue frames and corrected a floating arm during the exit.

## Emoji Battle revision
The final Instagram message types in gold. The trophy scene fades completely before the split-screen emoji matchup. Each friend gets an animated lineup with their most-used emoji centered. The crying face receives an OFFICIALLY BANNED stamp in place of the combined total. Updated the score with lineup and stamp cues and adjusted nickname table clearance at short desktop heights. Build passed. Chromium decoded 314 seconds of audio and checked 33 frames across 960 × 600, 390 × 844 and 844 × 390. Verified the gold text, a dark canvas before entry, and control clearance. Reviewed the scene contact sheet.

## Phase 03 — The Nickname Collection
Replaced the nickname table and Oldie count with a 55-second constellation, ten rotating groups of approved names, a branching tree of 30 rat variants, and the Best bro ending. Used the supplied September 25 message and selected “An entire species discovered by Siman.” The closing point leads into OMG. Added original local music and effects and shifted later cues by 37 seconds.

Production build passed. Chromium decoded the 351-second Wrapped score, sampled 26 positions at each of 960 × 600, 390 × 844 and 844 × 390, and checked playback, seeking, pause, resume, reduced-motion control and replay. Reviewed desktop and phone-layout frames, adjusted the last rat pair's reading window, and changed the discovery tree from spokes to branching paths. Physical phone performance was not measured. Stopped at the nickname revision.

## Nickname narrative revision
Revised original narration into Crimm's perspective and kept historical dialogue verbatim. The 72-second chapter retains its nickname groups and all 30 rat variants. The return highlights the joke, habit and affection branches and ends with the three supplied September 22 messages. The Best Bro node brightens as Siman's message types and splits into two stars for the handoff into OMG. Omitted the optional later message to let the main exchange settle. Regenerated the local score with the motif at the Best Bro reveal. Production build passed and Chromium checked 45 sampled moments across desktop, portrait and landscape, including dialogue and playback-control clearance. Stopped at this revision.

## Preview cutoff
The active preview ends on the fully typed September 22 Best Bro exchange at 388.555 seconds. Later Wrapped scenes are outside the playback duration. Regenerated the score for the 200-second Wrapped cut. Production build passed. Chromium verified that playback stops at the cutoff with the title and all three messages visible.

## Reversible cinema pass through BEST BRO

Polished the current 388.555-second cut. Added foreground transitions between moving worlds, character poses, lighting, portal depth, a staggered mirror fracture, stable phone bubble widths, a bookshelf reveal, an arcade screen opening, fighter reactions and constellation pulses. Preserved the dialogue, all rat variants, music and cut times. Cached chat layout, limited redundant canvas clears and capped rendering at 60 fps or 30 fps below 620 px.

Production build passed. Local Playwright Chromium sampled 36 moments per viewport at 960 x 540, 390 x 844 and 844 x 390, exercised reduced motion, and verified playback stopped on all three final messages. Reviewed the contact sheets. Nineteen seek checks reproduced both canvas layers exactly. In a 475-frame renderer-only sample, median draw submission took 0.6 ms and p95 took 9.1 ms. This excludes browser compositing, audio and React. No physical phone test.

Local undo from project root uses node .git/cinema-before-20261221/undo.cjs with optional --check. Tested restoration and later-edit refusal in a temporary copy. The snapshot is local to this checkout. Rebuild dist after undo if using production output. Stopped at the existing preview cutoff.

## Wall clocks and simplified Wrapped scenes

Replaced wall pictures with digital clocks showing 10:56 in India and 11:11 in Nepal. Replaced the on-screen tables and percentages with two chat streams, a combined count, then the text count. The last bubble turns into a set of five illustrated books and an animated spread. Moved the novel estimate to About the counts. Paired Crimm and Siman directly with their emoji and count in the matchup. Kept music, timing and the BEST BRO cutoff.

Production build passed. Chromium checked 48 sampled positions and six reduced-motion positions across 960 x 540, 390 x 844 and 844 x 390. Verified the devices render after a direct seek, sampled scenes contain no tables and playback stops on all three messages at 388.555 seconds. Reviewed contact sheets. Physical devices were not tested. Undo this pass first with node .git/wrapped-before-20261221/undo.cjs. The earlier cinema restore point remains separate.

## Emoji labels and nickname typography

Moved the emoji lineup counts to the Wrapped HTML overlay and aligned each with its emoji name. Centered the two gold titles under the featured emojis and removed the sender prefixes. Distinguished the two middle-finger variants with a smaller skin-tone label. Applied the existing Wrapped sans-serif to the full nickname sequence, including the constellation labels and the final exchange.

Production build passed. Local Chromium verified both five-emoji lineups, gold title clearance, nickname typography and the three-message ending at 1440 x 810, 390 x 844, 320 x 568 and 740 x 320. Reviewed the portrait layout. This pass has its own local restore point at .git/emoji-before-20261222/undo.cjs.

## Updated Wrapped count and nickname opening

Used the supplied 98,740+ combined total in both reveals. Marked the active platform, word and emoji counts as archive minimums with a plus sign. No revised breakdown was supplied. Removed the text-only count card and animated the chat streams gathering into the book while the combined count fades. Styled the nickname opening with the same weight and scale as the Wrapped headings.

Build passed. Chromium verified the intro total, platform and word counts, the transition into Five Novels, the emoji counts, the nickname opening and all three ending messages at desktop, portrait and landscape sizes. Reviewed the 320 px opening. Undo this pass with node .git/counts-before-20261222/undo.cjs.

## First BEST BRO moments

Updated the final reveal with the supplied September 4 Roblox and September 11 Instagram exchanges. Roblox types on the left before Instagram types on the right. The central star brightens at the end of both sequences, then both panels hold with the requested caption. The preview ends on that hold at 388.555 seconds.

Build passed. Chromium verified the order, exact message text, highlights, reduced motion, control clearance and playback cutoff at 1440 x 810, 390 x 844, 320 x 568 and 740 x 320. Reviewed desktop and compact portrait screenshots.

## Nickname typography and BEST BRO conversations
Reduced narration to a shared 14–25 px semibold style. Reworked the milestone panels with pixel markers, fine connecting lines, softer highlights and aligned closing messages on wide screens. Chromium verified single-line opening sentences, both conversations, highlights, playback cutoff, reduced motion and control clearance at 1440 × 810, 390 × 844, 320 × 568 and 740 × 320. Adjusted compact portrait spacing after testing. Production build passed.

## Sunflower to Wrapped playback fix

Reproduced the reported black canvas at 3:13 in a production preview by blocking the separate Wrapped JavaScript request. Playback kept advancing even though the renderer had no Wrapped drawing function. The initial application bundle now includes the Wrapped renderer and text overlay, removing the mid-playback download. The initial JavaScript grew from 89.79 to 108.25 kB gzip.

Production build and local Playwright Chromium checks passed. Blocked the old chunk URL again and sampled playback across the reported timestamp. The canvas kept drawing, with no request for the old chunk or uncaught browser errors. Paused seeks verified the field, Wrapped intro, platforms and final nickname frame with both motion settings. A fresh portrait session also reached the first Wrapped title using the skip controls. Physical devices were not tested.

## Five novels and championship opening

Clarified the five-novel comparison as a word count. Timed opposing title slides, converging chevrons and a VS impact to the existing arcade opening before round one. Reduced motion uses fixed positions and fades. The approved 371,424+ minimum remains pending an updated word total from the owner.

Production build passed. Chromium checked the book caption, word count, both intro titles and first round at 960 x 540, 320 x 568 and 740 x 320 with both motion settings represented. All sampled titles cleared the controls. Reviewed the desktop championship frame.

## Living landscape and current-cut polish

Created local tag backup/before-living-pass-20261223 before editing. Verified both tag and clean HEAD resolved to 5d8e5b429eb873deebae4acc4914bb0c3fbfd8c2. To view the prior source in a separate checkout, run git worktree add --detach ../universe-before-polish backup/before-living-pass-20261223.

Added an original pre-play pixel landscape with a lake, skyline, shooting star and two silhouettes using the project renderer. Added birds at sunrise, reflected laptop light, star trails around the title, wind across the field, a message splitting into streams during Wrapped, and constellation branches lit by each BEST BRO exchange. Updated player controls and paused the playback clock while scrubbing. Preserved the approved timing, audio, dialogue, counts and preview cutoff.

Production build passed. Playwright Chromium sampled 36 times each at 960 x 540, 320 x 568, 740 x 320 and 390 x 844 with both motion settings represented. Adjusted compact layouts after finding chapter dialogue behind the controls. The repeat check found no control overlap for the measured headings, captions, messages and metrics. Reviewed the play screen, title, Wrapped, championship, final frame and small-screen dialogue. Drag held at 192.9 seconds and resumed on release. Playback stopped at 388.555 seconds. Physical devices and a full real-time screening were not tested.

## Moonlit play screen and shared characters

Saved the prior source and progress log in .git/before-moonlit-screening.zip. Reworked the pre-play landscape with a cratered moon, snowy peaks, shoreline lights and moving reflections. Centered a closer crop on portrait screens. Used the shared character renderer for the opening, montage, sunrise and championship. Assigned Siman the bun and scarf and Crimm the striped jacket and swept hair. Wings and rat ears identify the arcade costumes. The standalone rat collection keeps its animal designs.

Production build passed. Playwright Chromium sampled 14 playback positions per viewport at 960 x 540, 740 x 320, 390 x 844 and 320 x 568 with both motion settings represented. Verified nonblank frames and reviewed the play screen, sunrise, arcade and trophy handoff. Fixed and rechecked the off-center portrait button. Physical devices were not tested.

## Dance, clocks, arena and display names

Reduced the dancer scale from 2.3 to 1.74 and replaced abrupt flips with alternating planted steps and continuous arm sweeps. Moved Nepal and 11:11 to the left, India and 10:56 to the right. Added arcades, flags, columns, perspective stonework and a segmented portal to Ability Arena. Applied Co and Crimm across site labels, captions, speaker names and artwork.

Production build passed. Checked 19 positions each at 960 x 540, 390 x 844 and 740 x 320 in Chromium, including reduced motion. Reviewed dance, room and arena frames and verified accessible clock text. Scanned the site source for former standalone names. Aligned the window skyline with the swapped town order after review.

## Separate Earth landings and revised room clocks

The two stars ease onto separate points during the Earth zoom. Set the left Nepal clock to 10:56 and the right India clock to 11:11 as directed. Production build passed. Chromium sampled gold pixels at 71.45, 71.7 and 72 seconds and checked room labels at 79 seconds in both motion modes.

### Prologue pose corrections
Shortened both seated leg poses and adjusted footrests, frames and casters. Each rider now draws only the near leg. npm run build passed. Rendered sunrise and riding in Chromium at local seconds 0, 1 and 2 with motion on and off. Inspected the moving 2-second frames for shoe placement and rider silhouettes. No blockers.

### Film background track and opening cues
Replaced both runtime scores with the local wrapped bgm.m4a. The decoded track runs 97.85 seconds and loops by film position. Matched selected opening message starts and typing completions to measured audio accents, keeping the timing in src/prologue.ts for review. Production build passed. Chromium production preview verified the opening message and audio offsets on play, pause/resume, skip opening and replay. Initial decode took about 0.30 seconds in that run, before the first measured music onset.

### BGM lead-in adjustment
Added a one-second BGM delay. The film clock and text begin immediately, while the track starts at film second one and remains aligned after seeking. npm run build passed.

### I36806 pacing adjustment
Slowed the I36806 typing reveal from 4.0 seconds to 4.75 seconds and extended the pause after it by 0.3 seconds. The following message begins at 24.5 seconds. Production build passed.

### I36806 hold and flicker
Extended the completed I36806 message hold by 0.65 seconds, then added a restrained flicker over its final hold before the existing fade out. The next message begins after this hold. npm run build passed.

### I36811 typing curve
Changed the �nah trust me�� line to reveal slowly at first and then pick up speed, while retaining its current full typing duration. npm run build passed.

### BGM ending and single play
Removed BGM looping and scheduled a three-second fade at the end of its single play. If the full film duration ends first, the fade starts at the film endpoint. Production build passed.

### Opening family message flicker
Applied the same gentle end flicker to the completed family message, continuing into its existing fade out. Production build passed.

### Space frame music cue
Added public/bg m for 2.m4a as a separate cue for the expansion starfield, aligned to cut.expansion through cut.blackout. It fades over the frame's final 0.7 seconds and is resynchronized on playback seeks and replay. Production build passed.

### Starfield cue timing correction
The second track is approximately 8.2 seconds long. Aligned its end to the blackout at 101 seconds, with a fade over the same final 0.65 seconds as the picture. Isolated the opening track fade from the shared volume so it cannot silence the second track. Production build passed.

### Second track starts at 1:41
Moved bgm for 2.m4a to the blackout at 101 seconds as requested. The cue plays once and fades over its final 0.65 seconds.

### Second track fade-in
Added a 0.8-second fade-in to bgm for 2.m4a at its 1:41 start. The existing fade-out remains at track end. Production build passed.
