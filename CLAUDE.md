# Working rules for this repository

These were agreed with the owner. Follow them in every session, including after a restart or a context compaction.

## Image generation for the portrait gallery

- **Send the owner's prompts exactly as written.** Add nothing and remove nothing: no "original composition" or "make it distinct" caveats, no substituted props, no reframing.
- **When he gives an instruction instead of a written prompt,** turn it into a prompt that says only what he asked. Show it with the full payload (every image attached, in order) and wait for his "send" before any paid call. Report the cost afterwards.
- **Fine, and sent as asked:** characters inspired by other characters; art styles, eras and genres; him or his family wearing a character's wardrobe or costume, even faithful to the on-set costumes; cosplay-style scenes; poses and compositions in a work's spirit; edits of images he provides.
- **Not generated:** a recreation of a specific copyrighted character itself, or of a studio's specific poster or prop artwork as the subject; sexual or degrading depictions of real people. If a request hits this, say so once, before anything is spent, and skip it. Never quietly reword it.
- **Style verdicts:** when he asks which image better matches a style, use a fresh subagent with neutral labels and relay its report word for word. Keep opinions out of handoff documents.

## Site workflow

- Vercel deploys `main` to production (www.pantalonemarco.com), so a merge goes live. Open PRs freely, but merge only when the owner asks, per PR.
- New files he drops in Downloads: review each one; if it is his avatar, add it to the gallery PR without asking (rename, convert, docs, tests). Merging still waits for his word.
- After a merge: confirm the changed images on the live site match the repo, run a full gallery swap check in a browser, reset the working branch from `main`, move the newly live originals from `queue/` to `originals/`, and update the manifest and handoff in the portfolio folder.
- Gallery portraits are 576 × 864 WebP at quality 82. Crop non-2:3 images to 2:3; never stretch or pad them. A replacement keeps its file name.
- Name every portrait file `<category>_<source>_<content>`, for what the image shows, as set out in `docs/naming.md`. Every new file that lands in Downloads, references and candidates included, is renamed to this structure first, then moved to the owner's portfolio folder (`~/portfolio-avatars`): `queue/` until it is live, `originals/` once it is, `archive/` for references and versions that were not chosen.
- One source per live image: its full-size original in `originals/`, with the same stem as the site file, and the site WebP is built from it. Keep no other copies anywhere: no package zip, no duplicates, no leftover temp copies. A replaced original goes to the Trash, or to `archive/` as `<stem>_superseded` if the owner wants it kept.
- With every gallery change, update `docs/gallery-styles.md` and `docs/ledger.md`, and run `pnpm test`.

## Privacy (this repository is public)

- No client names, client staff, internal system names, fees or private repository paths in public content.
- Never commit the avatar manifest or any reference photo. Family dates stay neutrally labeled in code.
- Client cloud logins on the owner's computer are off-limits without his permission.
