# CINCH: The Night Mender

Stitch moths, pull the thread tight and mend the quilt before dawn.

- **Play:** open `index.html` in a modern browser.
- **Test:** run `npm test` with Node.js 22. The test harness skips canvas painting while retaining game-state and dawn-transition checks.
- **Game:** `index.html` contains the self-contained game, including saves, ads adapter, audio, quilt, world, stitching, drawing, menus and input.
- **Release:** see `RELEASE.md`. The current GitHub tree still needs its Android project files restored to their Capacitor directory structure before an Android bundle can be verified.

Progress is stored locally on the player's device. No analytics or advertising SDK is enabled by default.
