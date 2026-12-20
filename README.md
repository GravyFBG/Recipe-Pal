# Recipe Box

A personal recipe and drink app. Recipes, bar drinks, timers, cooking log and 40 themes.

- Runs entirely in the browser (installable as a home-screen app). Hosted on GitHub Pages.
- All recipes live in one file, **Recipe Box data.json**, in the owner's Google Drive, shared with anyone else who uses it.
- Google access uses the `drive.file` permission only: the app can open files it created or that you picked, nothing else in your Drive.
- Works offline: the app, your recipes, fonts and themes are kept on the phone. Changes made offline wait on the phone and save when you're back online.
- No server, no AI, no ads, no tracking.

## Files
Everything sits at the top level of the repo:
`index.html`, `config.js`, `sw.js`, `manifest.webmanifest`, `privacy.html`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `README.md`.

Never upload personal files (recipe backups, the client-secret JSON from Google Cloud). The repo is public.

## Google Cloud setup
Recipe Box uses the same Google Cloud project as Budget Crisis. Both apps live at `https://yummygravy.github.io`, so the same OAuth client, API key and project number work for both, and nothing needs changing in Google Cloud.

The Google sign-in screen shows the consent screen's app name, currently "Budget Crisis". To make it fit both apps, rename it in Google Cloud Console → Google Auth Platform → Branding.

## First run
1. **First person:** open the site → **Continue with Google** → **Start a new Recipe Box file**. Then Settings › **Restore from backup file** and pick the backup made from the Claude version.
2. **Everyone else:** share the file from Settings › Account & sharing. They open the site → **Continue with Google** → **Open a file shared with me** → pick **Recipe Box data.json**.
3. Add to home screen: Chrome ⋮ → **Add to home screen** (or **Install app**). On iPhone: Safari → Share → **Add to Home Screen**.

## Your data
- Don't edit the JSON by hand, rename it, or move it to the trash.
- Drive keeps earlier versions of the file (Drive → the file → **Manage versions**).
- Settings › Back up downloads a .json backup or a spreadsheet (.csv).
- Display settings (theme, text sizes, full screen, fireworks) and cooking progress are saved per device.

## Updating
Upload the changed files to the repo. Each release bumps the `?v=` number on `config.js` in `index.html`, the cache name in `sw.js`, and `APP_VERSION` in `index.html` (shown in Settings › About). Data in Drive is never touched by an update.

## Troubleshooting
- **"Chrome blocked the sign-in window":** tap the button again; sign-in has to start from a tap.
- **"Access blocked" / "redirect_uri_mismatch":** the Authorized JavaScript origin in Google Cloud doesn't match `https://yummygravy.github.io` exactly.
- **"Sign in to sync" after an hour:** Google sign-ins last an hour. Tapping Continue with Google (or saving a change) renews it.
