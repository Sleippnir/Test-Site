// The scroll-away gallery: every time the hero portrait is scrolled fully out
// of view, it comes back as one of these art-style portraits.
// To add one: put a 576×864 WebP in public/avatars and list it here; the
// style checklist is docs/gallery-styles.md.
export const GALLERY = [
  "/avatars/16-bit-jrpg.webp",
  "/avatars/8-bit-nes.webp",
  "/avatars/adventure-time.webp",
  "/avatars/akira.webp",
  "/avatars/animal-crossing.webp",
  "/avatars/architect-blueprint.webp",
  "/avatars/berserk.webp",
  "/avatars/borderlands.webp",
  "/avatars/captain-tsubasa.webp",
  "/avatars/chibi-super-deformed.webp",
  "/avatars/clamp.webp",
  "/avatars/cowboy-bebop.webp",
  "/avatars/cuphead.webp",
  "/avatars/detective-conan.webp",
  "/avatars/disco-elysium.webp",
  "/avatars/doom.webp",
  "/avatars/doraemon.webp",
  "/avatars/dragon-ball.webp",
  "/avatars/el-eternauta.webp",
  "/avatars/fileteado-porteno.webp",
  "/avatars/fist-of-the-north-star.webp",
  "/avatars/game-boy.webp",
  "/avatars/ghost-in-the-shell.webp",
  "/avatars/golgo-13.webp",
  "/avatars/gravity-falls.webp",
  "/avatars/gta-loading-screen.webp",
  "/avatars/hades.webp",
  "/avatars/hearthstone.webp",
  "/avatars/jojo.webp",
  "/avatars/junji-ito.webp",
  "/avatars/kaiji.webp",
  "/avatars/lego.webp",
  "/avatars/lupin-iii.webp",
  "/avatars/mafalda.webp",
  "/avatars/mazinger-z.webp",
  "/avatars/metal-slug.webp",
  "/avatars/minecraft.webp",
  "/avatars/monkey-island.webp",
  "/avatars/mortal-kombat.webp",
  "/avatars/naruto.webp",
  "/avatars/neon-genesis-evangelion.webp",
  "/avatars/one-piece.webp",
  "/avatars/osamu-tezuka.webp",
  "/avatars/persona-5.webp",
  "/avatars/pixar-like.webp",
  "/avatars/pokemon-trainer-card.webp",
  "/avatars/portal.webp",
  "/avatars/ps1-low-poly.webp",
  "/avatars/sailor-moon.webp",
  "/avatars/saint-seiya.webp",
  "/avatars/simpsons.webp",
  "/avatars/space-invaders-pac-man.webp",
  "/avatars/spider-verse.webp",
  "/avatars/stardew-valley.webp",
  "/avatars/steven-universe.webp",
  "/avatars/street-fighter-ii-dhalsim.webp",
  "/avatars/street-fighter-ii-zangief.webp",
  "/avatars/street-fighter-ii.webp",
  "/avatars/studio-trigger-kill-la-kill.webp",
  "/avatars/super-mario-3d.webp",
  "/avatars/team-fortress-2.webp",
  "/avatars/terminator.webp",
  "/avatars/tetris.webp",
  "/avatars/the-sims.webp",
  "/avatars/ukiyo-e-hokusai.webp",
  "/avatars/undertale-earthbound.webp",
  "/avatars/van-gogh.webp",
  "/avatars/zelda-wind-waker.webp",
]

// Each visitor sees every portrait once, in random order, before any repeats.
// The round is kept in the browser, so a return visit carries on where it left
// off, and portraits added to the gallery since then join the current round.
const KEY = "portrait-gallery"

type Round = { left: string[]; seen: string[] }
type Storage = Pick<globalThis.Storage, "getItem" | "setItem">

function shuffled(items: string[]) {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

function load(storage: Storage | undefined): Round {
  try {
    const saved = JSON.parse(storage?.getItem(KEY) ?? "null")
    if (Array.isArray(saved?.left) && Array.isArray(saved?.seen)) return saved
  } catch {}
  return { left: [], seen: [] }
}

export function nextGalleryPortrait(current: string | null, gallery = GALLERY, storage?: Storage): string {
  const round = load(storage)
  // Forget portraits that have left the gallery; slot in ones that joined it.
  round.left = round.left.filter((portrait) => gallery.includes(portrait))
  round.seen = round.seen.filter((portrait) => gallery.includes(portrait))
  for (const portrait of gallery) {
    if (!round.left.includes(portrait) && !round.seen.includes(portrait)) {
      round.left.splice(Math.floor(Math.random() * (round.left.length + 1)), 0, portrait)
    }
  }
  // A new round, never starting with the portrait already on screen.
  if (round.left.length === 0) {
    round.left = shuffled(gallery.filter((portrait) => portrait !== current))
    round.seen = []
  }
  const next = round.left.shift() ?? gallery[0]
  round.seen.push(next)
  try {
    storage?.setItem(KEY, JSON.stringify(round))
  } catch {}
  return next
}
