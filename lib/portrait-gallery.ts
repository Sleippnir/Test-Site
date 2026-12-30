// The scroll-away gallery: every time the hero portrait is scrolled fully out
// of view, it comes back as one of these art-style portraits.
// To add one: put a 576×864 WebP in public/avatars and list it here.
export const GALLERY = [
  "/avatars/adventure-time.webp",
  "/avatars/berserk.webp",
  "/avatars/clamp.webp",
  "/avatars/fist-of-the-north-star.webp",
  "/avatars/gravity-falls.webp",
  "/avatars/jojo.webp",
  "/avatars/kaiji.webp",
  "/avatars/minecraft.webp",
  "/avatars/osamu-tezuka.webp",
  "/avatars/simpsons.webp",
  "/avatars/steven-universe.webp",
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
