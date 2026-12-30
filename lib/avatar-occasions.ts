// Which portrait the hero starts on, by the visitor's own local date and time.
// The first rule that matches wins, so dates go above times of day.
// To add one: put a 576×864 WebP in public/avatars/occasions and add a rule.

export const EVERYDAY_AVATAR = "/avatars/marco.webp"

type Occasion = {
  name: string
  image: string
  matches: (now: Date) => boolean
}

// `month` is 1–12.
const on = (month: number, day: number) => (now: Date) => now.getMonth() + 1 === month && now.getDate() === day

// From `fromHour` up to, but not including, `toHour`.
const between = (fromHour: number, toHour: number) => (now: Date) =>
  now.getHours() >= fromHour && now.getHours() < toHour

export const OCCASIONS: Occasion[] = [
  { name: "New Year", image: "/avatars/occasions/new-year.webp", matches: (now) => on(12, 31)(now) || on(1, 1)(now) },
  { name: "Night owl", image: "/avatars/occasions/night-owl.webp", matches: between(0, 5) },
  { name: "First coffee", image: "/avatars/occasions/first-coffee.webp", matches: between(6, 9) },
]

export function startingAvatar(now: Date) {
  return OCCASIONS.find((occasion) => occasion.matches(now))?.image ?? EVERYDAY_AVATAR
}
