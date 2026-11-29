# NZ Road Code Learning Simulator — PWA

A bilingual English + Punjabi learning app for New Zealand road rules. It includes 12 lessons, visual sign examples, an intersection illustration, a 10-question practice, a 25-question practice bank session, and a 35-question mock test with a 32/35 target.

## Files

- `index.html` — app structure
- `styles.css` — responsive mobile-first styling
- `app.js` — lessons, question bank, quizzes and local progress
- `manifest.webmanifest` — installable PWA metadata
- `service-worker.js` — offline app-shell cache
- `icon-192.svg`, `icon-512.svg`, `icon-192.png`, `icon-512.png` — app icons (all in the repository root; no `icons` folder needed)

## Run locally

Opening `index.html` directly may show the website, but installation and offline caching require a secure web origin. Use HTTPS hosting.

## Free publishing with GitHub Pages

1. Sign in or create an account at https://github.com/
2. Create a new public repository, for example `nz-road-code-pwa`.
3. Extract the ZIP, then upload all app files and the four icon files directly into the repository root. Do not create an `icons` folder. Do not upload only the ZIP file.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for GitHub Pages to publish. Your address will look like:
   `https://YOUR-USERNAME.github.io/nz-road-code-pwa/`
8. Open that HTTPS address in Chrome on Android. Use the app once while online so the service worker can cache its files.

## Install on Android Chrome

1. Open the published HTTPS website in Chrome.
2. Tap Chrome's three-dot menu.
3. Choose **Install app** or **Add to Home screen** (the wording depends on the Chrome version).
4. Confirm installation.
5. Launch **NZ Road Code** from your home screen.

## Offline use

After the first successful online visit, the service worker caches the app shell. Open the installed app once while online and allow it to finish loading. Then test by switching to Airplane mode. Saved lesson completion and test history are stored in the browser's local storage on that device.

Important:
- Progress is local to that browser/device. It does not automatically sync between phones.
- Clearing browser/site data can delete saved progress.
- The first installation and first cache download require internet.
- If you publish an update, the service worker cache version may need to be incremented in `service-worker.js` (`nz-road-code-v8`).

## Important legal and learning note

This is an independent educational practice aid. It is not an official NZTA app, does not reproduce the official exam, and cannot guarantee a pass. Some rules depend on signs, road layout, vehicle type and individual circumstances. Always use the current official NZTA Road Code and guidance:

- https://www.nzta.govt.nz/roadcode
- https://www.nzta.govt.nz/driver-licences/sit-a-driving-test/theory-test-for-learner-licence
- https://www.nzta.govt.nz/driving-skills/learn-to-drive/roadcode/general-road-code/overview/updates-to-the-general-road-code
- https://www.nzta.govt.nz/travelling-on-our-roads/visitors-and-new-residents/

The 35-question / 32-correct target is the current NZTA car learner theory-test format at the time this app was prepared. Check NZTA for changes before sitting the test.


## Expanded visual learning update
This version adds eight original illustrated guides covering keeping left, roundabouts, pedestrian crossings, road markings, parking, motorway merging, wet-road stopping distance, and blind spots. All files, including the four app icons, are stored in the repository root; no icons folder is required. The service-worker cache has been updated to v3.


## Focused illustrated driving practice
This version adds a short 10-scenario illustrated quiz covering indicator timing, roundabout signalling, zip merging, motorway entry and exit, lane changes, blind spots and moving off. Each scenario includes a road diagram and English/Punjabi explanation. The illustrated quiz is a learning aid; always follow current signs, markings and NZTA guidance.

Official references for these scenarios:
- https://www.nzta.govt.nz/driving-skills/learn-to-drive/roadcode/general-road-code/about-driving/key-driving-skills/giving-signals
- https://www.nzta.govt.nz/driving-skills/learn-to-drive/roadcode/general-road-code/about-driving/giving-way/giving-way-at-roundabouts
- https://www.nzta.govt.nz/driving-skills/learn-to-drive/roadcode/general-road-code/about-driving/key-driving-skills/merging
- https://www.nzta.govt.nz/driving-skills/learn-to-drive/roadcode/general-road-code/about-driving/key-driving-skills/using-lanes-correctly


Roundabout diagrams: vehicles circulate clockwise in New Zealand, keeping left of the central island. The dashed yellow route is illustrative only and is not a painted road marking. Check the current NZTA Road Code for official guidance: https://www.nzta.govt.nz/driving-skills/learn-to-drive/roadcode/general-road-code/about-driving/giving-way/giving-way-at-roundabouts/
