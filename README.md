# IN EVERY UNIVERSE — developer handoff

Extract this kit into the project root; overwrite the older instruction files. Do not copy the original chats into the agent workspace. `content/dialogue.json` contains selected, verified historical dialogue with IDs and dates. `content/wrapped-stats.json` contains prepared aggregates. `docs/SELECTED_DIALOGUE.md` is a human-readable reference; do not read the whole file for every phase. Read only the relevant chapter and quote IDs. No `references/` or `phases/` directory is needed. The owner supplies one implementation prompt at a time in Codex chat. First run the Phase 1 prompt supplied separately. No source-analysis phase remains.

All dates are exported displayed times, timezone unverified; Roblox times are group markers. December is partial. The opening is a selected montage of October 15 excerpts, not a complete transcript. Original photos/audio are not required. Do not make fictional art look like evidence. 83 days teamed up is a user-confirmed Roblox Wrapped figure; no gameplay hours inferred. Use only curated content explicitly called for in the current prompt.

## Phase 01 local preview

With Node.js 22, run `npm ci` and `npm run dev`, then open http://127.0.0.1:5173/. See [Phase 01 implementation](docs/PHASE_01_IMPLEMENTATION.md) for playback and score details and [PROGRESS.md](PROGRESS.md) for QA and review files.
