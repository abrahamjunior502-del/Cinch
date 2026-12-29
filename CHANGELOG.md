# Changelog
## 1.0.0 (release candidate, not yet on a store)
### Fixed
- A second finger could move or release the thread.
- Tutorial moths showed a false bite warning.
- A damaged save was silently overwritten; a backup is now kept and restored.
- Development mock ads were on by default.
- Quick taps skipped the dawn reveal; loom shuttle hitbox did not match its shape.
- Frost patches did not move on screen resize; queued music after audio interruption.
### Added
- Android project, icons, splash, back button, vibration permission, cloud build workflow.
- Bundled font (no network needed), daily goal shown before play, mode hints, award unlock text.
- Cheaper glows, particle cap, automatic resolution drop on slow devices.
## Earlier
- Deluxe passes: seven places, five modes, new moths, gallery, awards.
- Original vertical slice.

## Phase 2 — progression and stability
- Added The Loom’s Legacy progression screen with a 21-night restoration meter and short location memories.
- Migrated existing journey progress into the new restoration counter without resetting player saves.
- Added a test-only canvas-render bypass so the full gameplay regression suite runs faster without changing production rendering.
- Aligned repository test commands and documentation with the current GitHub root layout.
