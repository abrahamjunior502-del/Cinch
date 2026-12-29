# Release guide

## Current status

The browser game and Node test files are present in the repository, but the Android project files are currently flattened at the repository root instead of being in their required Capacitor paths. As a result, an Android release build is **not verified** and should not be treated as ready for Play upload. No AdMob SDK or consent flow is connected, and no real-device test has been recorded.

## Verify the game

1. Use Node.js 22.
2. Run `npm test`.
3. Open `index.html` in a modern browser and test touch, pointer, audio, save recovery and all game modes.

## Android work still required

Restore the Capacitor 8 directory structure from the complete project source, including `android/app`, `android/gradle`, `android/capacitor-cordova-android-plugins`, `www`, and the `resources` assets. Then run `npm ci`, `npx cap sync android`, and `android/gradlew bundleRelease assembleDebug` with JDK 21. Confirm the actual build outputs before claiming release readiness.

Do not add signing secrets or create a production signing key until the Android project structure and unsigned build are verified. Back up any upload key securely and never commit it.

## Advertising and privacy

Ads are not connected. Before adding an ad SDK, provide the AdMob app and unit IDs, implement Google UMP consent, decide the target audience, and verify rewarded-ad callbacks only grant rewards after the SDK reward event. Keep test ad IDs out of production.

Until an SDK is added, progress stays on-device and the game does not intentionally collect player data. Update the privacy policy, in-game disclosure and Play Data safety answers if that changes.

## Store assets

- **Title:** CINCH
- **Short description:** Stitch moths, pull the thread tight, and mend the quilt before dawn.
- **Icon source:** `resources/play-icon-512.png` (512×512), once the resource folder is restored.
- **Feature graphic:** 1024×500, no transparency; name on the left, a knot tightening over a patched hole on the right.
- **Screenshots:** portrait captures showing aiming, a Final Cinch, the Moth Queen, the dawn reveal and the quilt gallery.

## Real-device checklist

Test drag accuracy and second-finger input; Android back navigation; calls and app switching mid-night; airplane mode; sound and vibration; force-close and reopen; and a 30-minute session on a lower-end Android phone while monitoring heat and frame rate. Test both rewarded-ad outcomes only after a real consent-aware ad integration exists.
