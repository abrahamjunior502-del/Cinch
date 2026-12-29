# Release guide

## Status
Not yet built as an AAB, not run on a phone, no ad SDK connected.

## Get a build
1. Push this folder to a new GitHub repository (branch `main`). The **Android bundle** workflow runs tests builds `app-release.aab` for Play, and `app-debug.apk` (artifact `cinch-test-apk`) that you can install directly on an Android phone. Uninstall the debug app before installing a Play build; its progress does not carry over.
2. For a signed bundle, add secrets `KEYSTORE_B64`, `STORE_PASS`, `KEY_PASS`, `KEY_ALIAS` (create the key with `keytool -genkeypair -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000`, then `base64 -w0 upload.jks`). Back the key up; never commit it.
3. Locally instead: Android Studio and JDK 21, `npm ci && npx cap sync android && npx cap open android`.

**Before the first upload:** the app ID `com.cinchgame.mender` is permanent once published. Change it in `capacitor.config.json`, `android/app/build.gradle`, `strings.xml` and the `MainActivity` package if you want your own. Raise `versionCode` for every upload.

## Ads (missing: AdMob account, app and unit IDs, plugin, consent)
Provide `window.CinchAds` with `showRewarded()` (resolves `true` only from the SDK reward event) and `showInterstitial()`. Show Google UMP consent before requesting ads, decide the target audience, and add the AdMob app ID to the manifest. Without `CinchAds` no ad or ad button appears.

## Privacy checklist
- [ ] Host a privacy policy (today: progress stays on the device, nothing is collected)
- [ ] After adding ads: list the provider, data such as advertising ID, consent and contact
- [ ] Update the in-game "collects no data" line, Data safety form and ads declaration

## Listing
**Title:** CINCH
**Short:** Stitch moths, pull the thread tight, and mend the quilt before dawn.
**Full:** Moths are eating the quilt that keeps out the cold. Draw one thread through them, let go, and they cinch into a knot that patches the holes.
**Features:** weighted knots you can aim; 21 nights in seven places; Endless, Daily Stitch, Zen Quilt, Queen Hunt; quilt gallery, moth collection, awards, thread colours; plays offline.
**Release notes:** First release. Mend your first night.

## Art
- Icon: `resources/play-icon-512.png` (512×512).
- Feature graphic: 1024×500, no transparency; name on the left, a knot tightening over a patched hole on the right.
- Screenshots (portrait, 1080×1920): aiming ring; Final Cinch; Moth Queen; dawn reveal; gallery.

## Test on real phones before release
Drag accuracy and second finger; back button; call or app switch mid-night; airplane mode; sound and vibration; force-close then reopen; 30 minutes on a 4 GB phone watching heat and frame rate; both ad outcomes once connected.
