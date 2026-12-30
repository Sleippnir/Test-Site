// Tests for the scroll-away gallery's no-repeat shuffle. Run with `pnpm test`.
import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { GALLERY, nextGalleryPortrait } from "./portrait-gallery.ts"

// A stand-in for the browser's localStorage.
const memory = () => {
  const data = new Map<string, string>()
  return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => void data.set(key, value) }
}

test("every gallery image exists", () => {
  for (const portrait of GALLERY) assert.ok(existsSync(`public${portrait}`), `public${portrait} is missing`)
})

test("every portrait shows once before any repeats, round after round", () => {
  const storage = memory()
  let current: string | null = null
  const shown: string[] = []
  for (let i = 0; i < GALLERY.length * 5; i++) {
    current = nextGalleryPortrait(current, GALLERY, storage)
    shown.push(current)
  }
  for (let round = 0; round < 5; round++) {
    const slice = shown.slice(round * GALLERY.length, (round + 1) * GALLERY.length)
    assert.equal(new Set(slice).size, GALLERY.length, `round ${round + 1} repeated a portrait`)
  }
  // Never the same portrait twice in a row, including where rounds meet.
  shown.forEach((portrait, i) => i > 0 && assert.notEqual(portrait, shown[i - 1], `repeat at swap ${i}`))
})

test("a return visit carries on the same round", () => {
  const storage = memory()
  const firstVisit = [nextGalleryPortrait(null, GALLERY, storage), nextGalleryPortrait(null, GALLERY, storage)]
  const secondVisit: string[] = []
  for (let i = 0; i < GALLERY.length - 2; i++) secondVisit.push(nextGalleryPortrait(null, GALLERY, storage))
  assert.equal(new Set([...firstVisit, ...secondVisit]).size, GALLERY.length)
})

test("portraits added later join the current round; removed ones are dropped", () => {
  const storage = memory()
  const first = nextGalleryPortrait(null, ["/a.webp", "/b.webp", "/c.webp"], storage)
  // The gallery changes mid-round: c leaves, d and e join.
  const grown = ["/a.webp", "/b.webp", "/d.webp", "/e.webp"]
  const expected = grown.filter((portrait) => portrait !== first)
  const rest: string[] = []
  for (let i = 0; i < expected.length; i++) rest.push(nextGalleryPortrait(rest.at(-1) ?? first, grown, storage))
  assert.deepEqual([...rest].sort(), [...expected].sort())
})

test("bad or missing saved data starts a fresh round", () => {
  const broken = { getItem: () => "{not json", setItem: () => {} }
  assert.ok(GALLERY.includes(nextGalleryPortrait(null, GALLERY, broken)))
  assert.ok(GALLERY.includes(nextGalleryPortrait(null)))
})
