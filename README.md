# NutriApp

Mobile-first nutrition tracker (USDA FoodData Central data). Installable PWA.

## What's in this repo

- **Root** (`index.html`, `assets/`, `manifest.webmanifest`, icons, `sw.js`) — the
  **compiled, ready-to-serve app**. GitHub Pages serves these files directly; nothing
  is built on GitHub's side.
- **`docs/`** — an identical copy of the compiled app, in case your Pages "folder" is
  set to `/docs` instead of the repo root.
- **`app-src/`** — the editable React/Vite source, used only if you want to change the
  app later.

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, pick **Deploy from a branch**.
4. **Branch:** `main` (or `master`). **Folder:** `/ (root)` — this works because the
   compiled app is at the root. (If you prefer, `/docs` also works.) **Save.**
5. Wait ~1 minute. The app is live at `https://<your-username>.github.io/<repo-name>/`.

## If the page was stuck loading before (important)

Earlier versions could leave a broken **service worker** cached on your phone or
browser, which keeps serving the old broken page no matter what is redeployed. This
build removes that automatically, but to fix an already-affected device **right now**,
open the site once with `?reset` added to the end of the URL:

```
https://<your-username>.github.io/<repo-name>/?reset
```

That clears the stuck worker and loads the fixed app. Afterwards the normal URL works.
(You can also just confirm the fix in a private/incognito window or a browser you
haven't used for this site — it will load immediately, with no cache to clear.)

## Install on your phone

After the site loads in the browser:

- **iOS (Safari):** **Share → Add to Home Screen**.
- **Android (Chrome):** **menu (⋮) → Install app / Add to Home screen**.

## Editing the app later

```bash
cd app-src
npm install        # first time only
npm run build      # output goes to app-src/dist
```

Then copy the contents of `app-src/dist/` over the repo root (and `/docs/`) and commit.

## Tech

React 18 + Vite, lucide-react, recharts. Data stored in `localStorage` (key prefix
`nutriapp:`). Build uses `base: './'` so the app works from any subpath.
