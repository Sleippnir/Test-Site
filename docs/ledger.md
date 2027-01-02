# Ledger

Proposals and open items for the portfolio, so nothing gets lost between sessions.
Update the status as things move; add new items at the end of their section.

**Status:** Idea · Planned · Waiting (on an input) · Deferred · Done

## Contact and chat

| Item | Status | Notes |
|---|---|---|
| Contact form backend | Idea | Today the form opens the visitor's email app (`mailto:`), which stays as the fallback. A server route on Vercel would take the form and forward it, with spam protection (hidden trap field, rate limit). Destination decided with the chat item below. |
| Chat that reaches Marco | Deferred | After the voice/video agent is live, as a handoff from the agent to Marco. Telegram is the simplest relay (free bot, no approval, can be two-way); WhatsApp needs Meta's business platform (business account, separate number, approval, paid templates). |
| MarcoGPT link | Waiting | "MarcoGPT" in the bio opens the Cloud Run voice/video agent. Needs the agent's address. |

## Content

| Item | Status | Notes |
|---|---|---|
| Bridge Partners case studies | Waiting | Materials are on another PC. They would open from the Bridge Partners banner, like the 66degrees ones. |
| Testimonial photos | Waiting | Marco to provide. |
| Credly links | Waiting | Three links (hero icon, bio line, About). Marco to review before calling the site final. |
| IBM banner images | Waiting | Every other Experience card has a desktop and a mobile image; IBM still uses its old 644 × 360 photo, which crops to the middle robot on desktop. Needed: `ibm-desktop` (2:3) and `ibm-mobile` (4:3), important content centered and away from the side edges. Files go in `public/experience` as `<company>-desktop.webp` and `<company>-mobile.webp`. Images with plain, flat-colored edges can be shown whole everywhere on that color (`fill`, as 66degrees); others fill the banner, and on tablets show whole with their sides fading into a blurred copy. |

## Easter eggs

| Item | Status | Notes |
|---|---|---|
| Konami code | Idea | ↑↑↓↓←→←→BA switches the site to an 8-bit mode: pixel font, the Minecraft portrait, a chiptune blip. Fits the NES shirt. |
| Achievements | Idea | Small "Achievement unlocked" toasts: found the robot cats, read to the bottom, night owl (visited after midnight); running count in the console. |
| Console commands | Idea | `marco.help()` and `marco.hire()` (returns the calendar link), next to the console greeting. |
| Custom 404 page | Idea | The 404 Day portrait with a way back home. |
| Tab title when away | Idea | "The cats miss you 🐱" while the tab is in the background. |
| Portrait reactions | Idea | Blinking (needs a closed-eyes layer), a worried glance when the mouse is over "FUBAR", an annoyed look after five quick clicks on the portrait. |
| More gallery styles | Planned | 266 portraits are in the gallery (diff 29 added 17 Movies and TV portraits plus Megas XLR and Miracleman; a comic-style Transformers portrait followed; diff 47 added the remaining 34 Movies and TV portraits, a Xenomorph take on Aliens, the Banksy stencil and the Polaroid redo; a Day of the Tentacle portrait followed, then V for Vendetta, Watchmen and a classic Doom poster, then Warcraft, StarCraft II and Command & Conquer, then Baldur's Gate 3, Balatro and a Fallout Vault Boy, then two Bloodborne portraits, inFAMOUS and Ghost of Tsushima, then Castlevania: Symphony of the Night and Like a Dragon, then Deep Rock Galactic, Cult of the Lamb, Don't Starve, It Takes Two, Katamari, LittleBigPlanet, Ace Attorney and Tearaway, plus a cut-paper papercraft portrait). Berserk, the Lotería card, Megas XLR, Monkey Island and the Hearthstone card were replaced with newer versions. The final-review swaps are in (Cuphead, now also covering the rubber-hose style, Mafalda, Dragon Ball, Doom, Asterix, Borderlands) and Dr. Slump was added. Still to make: Chainsaw Man (refused by the image tool), 17 more game ideas, 8 manhwa ideas and 8 proposed revisions in `docs/gallery-styles.md` (Cazador was replaced on 2027-01-02), and 12 Neapolitan heritage ideas (costume-and-set tributes in his own likeness, never an actor's face). The Matrix was skipped because it overlaps the Matrix code rain portrait. Metal Slug (newest sprite version, bigger weapon) and the travel poster (bolder v2 with the faithful beard) were swapped for the latest candidates. Open in review: the Funko Pop box's real POP! VINYL logo; Mafalda's real *Toda Mafalda* cover with Quino's drawing. A replaced image keeps its file name, so swaps need no code change. Keep the site versions of Mazinger Z, The Sims (candidate B) and the Naruto crop over older package copies. |

## Housekeeping

| Item | Status | Notes |
|---|---|---|
| Tests in the Vercel build | Waiting | `pnpm build` runs the date tests first. Confirm in a Vercel build log ("# tests 7", "# pass 7"); if missing, set the project's Build Command to `pnpm build`. |
| Lint on every change | Idea | Builds stop on type errors and failing tests, not on lint. A small CI workflow could run `pnpm lint` too. |
| Midday portrait | Idea | An image exists but has no time slot. |
| Review bot apps | Waiting | Qodo reviews are paused on Marco's account; CodeRabbit skips reviews (repo under 10 stars) and shows a billing notice. Keep, upgrade or remove at github.com/settings/installations. |
| Adobe transfer folder | Waiting | The "portfolio-avatar" folder in Adobe Creative Cloud held images in transit and can be deleted. |

## Done

| Item | Where |
|---|---|
| Portrait card, occasion and time-of-day portraits, day cycle | #6 |
| Open tabs switch portraits on the hour | #7 |
| Birthday | #8 |
| Family dates, 2:3 portrait card | #9 |
| Moving eyes on the everyday portrait, new Coffee Day image | #10 |
| Click on the title brings the robot cats with a meow | #11 |
| Builds fail on type errors; date-rule tests | #12 |
| Desktop and mobile banner images for 66degrees, Bridge Partners, Anyone AI, Ministry and CFRSL; one naming scheme | this ledger's PR |
