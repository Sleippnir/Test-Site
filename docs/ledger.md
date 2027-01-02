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
| More gallery styles | Planned | 288 portraits are in the gallery, named as in `docs/naming.md`; each is a 576 × 864 WebP built from one full-size original kept in the owner's portfolio folder, with no other copies. Added on 2027-01-02: Solo Leveling, Duke Nukem, Killer7, Metal Gear Solid (three versions), No More Heroes, Saint of Killers, Mass Effect, Hitman, Danganronpa, Psychonauts, SteamWorld, Viewtiful Joe, Skyrim, Plants vs. Zombies, PowerWash Simulator, Dark Souls, Deus Ex, Resident Evil 4, Control, The Witcher, Warhammer 40,000, Darkest Dungeon, Monster Hunter, Elden Ring and Devil May Cry, and ten Neapolitan heritage portraits (Pulcinella, a pizzaiuolo, the Munaciello, a Totò-era still, the Pazzariello, Luca Cupiello, 'a cuccumella, San Gennaro, the Re di Spade and Napoli 1987); a Half-Life portrait was added and later taken out as too plain; Cazador was replaced, and the hands were fixed in Like a Dragon, Pokémon, Die Hard, Game of Thrones, Duke Nukem, Dhalsim, Hazbin Hotel, Hades, the Byzantine icon, the Doom poster, Willy Wonka, Balatro, Plants vs. Zombies, It Takes Two, 8-bit NES, Wind Waker, Game Boy, inFAMOUS and Baldur's Gate 3, and Dexter's Lab got a new pose that hides the arms. Still to make: Chainsaw Man (refused by the image tool), 6 more game ideas, 8 manhwa ideas, 8 proposed revisions and 9 Neapolitan heritage ideas (costume-and-set tributes in his own likeness, never an actor's face), all in `docs/gallery-styles.md`. The Matrix was skipped because it overlaps the Matrix code rain portrait. Open in review: the Funko Pop box's real POP! VINYL logo; Mafalda's real *Toda Mafalda* cover with Quino's drawing. A replaced image keeps its file name, so swaps need no code change. |

## Housekeeping

| Item | Status | Notes |
|---|---|---|
| Tests in the Vercel build | Waiting | `pnpm build` runs all the tests first (the occasion rules and the portrait gallery). Confirm in a Vercel build log that the test summary appears ("# tests 12", "# pass 12" today); if it is missing, set the project's Build Command to `pnpm build`. |
| Lint on every change | Idea | Builds stop on type errors and failing tests, not on lint. A small CI workflow could run `pnpm lint` too. |
| Midday portrait | Idea | An image exists (`occasion_midday_nes-shirt-clouds_candidate`, in the portfolio folder's archive) but has no time slot. |
| Review bot apps | Waiting | Qodo reviews are paused on Marco's account; CodeRabbit skips reviews (repo under 10 stars) and shows a billing notice. Keep, upgrade or remove at github.com/settings/installations. |
| Adobe transfer folders | Waiting | The "portfolio-avatar" and "portfolio-transfer" folders in Adobe Creative Cloud hold copies of images sent between machines. Delete both, so no copies remain outside the portfolio folder. |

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
| Portrait files renamed to `<category>_<source>_<content>` | #37 |
| One full-size original per live image; five site files rebuilt from theirs | this PR |
