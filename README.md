# Gravy Suite

The welcome page for the Gravy suite of apps: Recipe Pal, Redact Pal, Lyric Pal, Budget Pal and Weather Pal. It links to each one and can be shared by email, share button or QR code.

- Runs entirely in the browser (installable as a home-screen app). Hosted on GitHub Pages at **https://gravyfbg.github.io/Gravy-Suite/**.
- Works offline once opened, though the apps it links to each keep their own offline copy.
- No sign-in, no server, no AI, no ads, no tracking.

## Files
Everything sits at the top level of the repo:
`index.html`, `sw.js`, `manifest.webmanifest`, `privacy.html`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `README.md`.

There is no `config.js`, unlike the other apps, because this page doesn't use Google sign-in. Nothing needs changing in Google Cloud.

## First time
1. Make a public repo named exactly **Gravy-Suite** and upload all the files.
2. Settings → Pages → Deploy from a branch → **main**, **/ (root)** → Save.
3. After a few minutes it's at https://gravyfbg.github.io/Gravy-Suite/

The QR code, email and share button all use that address. If the repo gets a different name, they need to be remade.

## Updating
Upload the changed files to the repo. Each release bumps the cache name in `sw.js` and `APP_VERSION` in `index.html`, and adds an entry to the top of `CHANGELOG` in `index.html` (shown at the bottom of the page under Update log).
