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

// From `fromHour` up to, but not including, `toHour`; wraps past midnight
// when `fromHour` is the larger one (20 to 2 means 8 p.m. to 1:59 a.m.).
const between = (fromHour: number, toHour: number) => (now: Date) => {
  const hour = now.getHours()
  return fromHour < toHour ? hour >= fromHour && hour < toHour : hour >= fromHour || hour < toHour
}

export const OCCASIONS: Occasion[] = [
  { name: "New Year", image: "/avatars/occasions/new-year.webp", matches: (now) => on(12, 31)(now) || on(1, 1)(now) },

  // Times of day; any hour not listed shows the everyday portrait.
  { name: "Early bird", image: "/avatars/occasions/early-bird.webp", matches: between(5, 7) },
  { name: "First coffee", image: "/avatars/occasions/first-coffee.webp", matches: between(7, 10) },
  { name: "Golden hour", image: "/avatars/occasions/golden-hour.webp", matches: between(17, 20) },
  { name: "Night owl", image: "/avatars/occasions/night-owl.webp", matches: between(20, 2) },
  { name: "Past bedtime", image: "/avatars/occasions/past-bedtime.webp", matches: between(2, 5) },
]

export function startingAvatar(now: Date) {
  return OCCASIONS.find((occasion) => occasion.matches(now))?.image ?? EVERYDAY_AVATAR
}
