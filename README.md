# Program manager portfolio

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/pantalonemarco-1203s-projects/v0-program-manager-portfolio)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/projects/4GITYmXNMKU)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Deployment

Project is live at:

**[https://vercel.com/pantalonemarco-1203s-projects/v0-program-manager-portfolio](https://vercel.com/pantalonemarco-1203s-projects/v0-program-manager-portfolio)**

## Build your app

Continue building your app on:

**[https://v0.app/chat/projects/4GITYmXNMKU](https://v0.app/chat/projects/4GITYmXNMKU)**

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository

## Portrait gallery

The hero portrait swaps to a different art-style portrait each time it scrolls out of view, and opens on a dated or time-of-day portrait on special days.

- **Gallery:** the WebPs in `public/avatars/`, listed in `lib/portrait-gallery.ts`; the style checklist is `docs/gallery-styles.md`.
- **Occasions:** `public/avatars/occasions/`, with the date and time rules in `lib/avatar-occasions.ts`. The everyday portrait and its live (moving-eyes) layers are in `public/avatars/` and `public/avatars/live/`.
- **Names:** every file is `<category>_<source>_<content>`, named for what it shows; see `docs/naming.md`.
- **Sources:** each site file is a 576 × 864 WebP at quality 82, built from one full-size original the owner keeps outside the repo. There are no other copies.
- **Checks:** `pnpm test` confirms that every listed image exists; `pnpm build` runs the tests first.
- **Working rules** for changes to the site and the gallery are in `CLAUDE.md`; open items are in `docs/ledger.md`.
