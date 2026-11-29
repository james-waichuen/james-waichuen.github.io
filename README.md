# Workspace Portal app wrapper

A small website that shows the Master portal full screen, with the web app manifest and service worker that PWABuilder
needs to build an Android app (APK / AAB). The portal itself still runs on Google Apps Script and always loads live.

Files: `index.html` (the portal in a full-screen frame, and a "No internet connection" message), `manifest.webmanifest`
(app name, colours, icons), `sw.js` (keeps only this wrapper on the phone), `icons/`, `.nojekyll` (lets GitHub Pages serve
the `.well-known` folder added in step 4).

1. Host these files on GitHub Pages: a public repository named `<your-github-username>.github.io`, upload everything in
   this folder to its root, then Settings > Pages > Deploy from a branch > `main` / root. The site is
   `https://<your-github-username>.github.io/`.
2. In pwabuilder.com enter that address. The manifest and service worker checks pass.
3. Package for stores > Android. Keep the downloaded signing key (`signing.keystore` and its passwords) safe: every later
   update of the app must be signed with the same key.
4. The download has `assetlinks.json`. Upload it to this site as `.well-known/assetlinks.json`, so the app opens without
   a browser address bar at the top.
5. Install the `.apk` on phones (allow installing from this source when Android asks), or publish the `.aab` on Google Play.

If the Master web app address ever changes, update the `src` of the frame in `index.html`.
