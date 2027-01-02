// Which portrait the hero starts on, by the visitor's own local date and time.
// The first rule that matches wins: personal dates, holidays, tech days, then times of day.
// To add one: put a 576×864 WebP in public/avatars/occasions, named
// occasion_<occasion>_<content>.webp (docs/naming.md), and add a rule.

export const EVERYDAY_AVATAR = "/avatars/everyday_marco_nes-shirt-sky.webp"

type Occasion = {
  name: string
  image: string
  matches: (now: Date) => boolean
}

// `month` is 1–12.
const on = (month: number, day: number) => (now: Date) => now.getMonth() + 1 === month && now.getDate() === day

// Easter Sunday (Western), by the anonymous Gregorian algorithm.
const onEaster = (now: Date) => {
  const y = now.getFullYear()
  const a = y % 19, b = Math.floor(y / 100), c = y % 100
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4), k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return on(month, day)(now)
}

// The `n`th `weekday` (0 is Sunday) of `month`, e.g. the 4th Thursday of November.
const nthWeekday = (month: number, weekday: number, n: number) => (now: Date) =>
  now.getMonth() + 1 === month && now.getDay() === weekday && Math.ceil(now.getDate() / 7) === n

// The last `weekday` (0 is Sunday) of `month`, e.g. the last Friday of July.
const lastWeekday = (month: number, weekday: number) => (now: Date) =>
  now.getMonth() + 1 === month &&
  now.getDay() === weekday &&
  now.getDate() + 7 > new Date(now.getFullYear(), month, 0).getDate()

// Day number in the year, 1 to 366.
const dayOfYear = (now: Date) =>
  (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(now.getFullYear(), 0, 1)) / 86_400_000 + 1

// From `fromHour` up to, but not including, `toHour`; wraps past midnight
// when `fromHour` is the larger one (20 to 2 means 8 p.m. to 1:59 a.m.).
const between = (fromHour: number, toHour: number) => (now: Date) => {
  const hour = now.getHours()
  return fromHour < toHour ? hour >= fromHour && hour < toHour : hour >= fromHour || hour < toHour
}

export const OCCASIONS: Occasion[] = [
  // Personal dates, all day. Listed first so they win over everything else
  // (May 4 can also be World Password Day).
  { name: "Birthday", image: "/avatars/occasions/occasion_birthday_party-hat-cupcake.webp", matches: on(11, 3) },
  { name: "Star Wars Day, and a family birthday", image: "/avatars/occasions/occasion_may-the-4th_jedi-robes-galaxy-cake.webp", matches: on(5, 4) },
  { name: "Family birthday", image: "/avatars/occasions/occasion_family-june-6_unicorn-cake.webp", matches: on(6, 6) },
  { name: "Family birthday", image: "/avatars/occasions/occasion_family-july-10_dinosaur-cake.webp", matches: on(7, 10) },
  { name: "Anniversary", image: "/avatars/occasions/occasion_anniversary_sunset-table-flowers.webp", matches: on(7, 18) },

  // Holidays, all day.
  { name: "New Year's Day", image: "/avatars/occasions/occasion_new-years-day_gold-hat-confetti.webp", matches: on(1, 1) },
  { name: "Valentine's Day", image: "/avatars/occasions/occasion_valentines_red-rose-hearts.webp", matches: on(2, 14) },
  { name: "St. Patrick's Day", image: "/avatars/occasions/occasion_st-patricks_shamrock-vest-stout.webp", matches: on(3, 17) },
  { name: "Easter", image: "/avatars/occasions/occasion_easter_bunny-ears-egg.webp", matches: onEaster },
  { name: "Fourth of July", image: "/avatars/occasions/occasion_july-4th_uncle-sam-hat-fireworks.webp", matches: on(7, 4) },
  { name: "Halloween", image: "/avatars/occasions/occasion_halloween_vampire-cape-goblet.webp", matches: on(10, 31) },
  { name: "Thanksgiving", image: "/avatars/occasions/occasion_thanksgiving_pumpkin-pie.webp", matches: nthWeekday(11, 4, 4) },
  { name: "Christmas", image: "/avatars/occasions/occasion_christmas_santa-hat-gift.webp", matches: (now) => on(12, 24)(now) || on(12, 25)(now) },
  { name: "New Year's Eve", image: "/avatars/occasions/occasion_new-years-eve_champagne-fireworks.webp", matches: on(12, 31) },

  // Tech days, all day. Listed after the holidays so a holiday wins if they
  // share a date (Easter can land on Mar 31 or Apr 4).
  { name: "Data Privacy Day", image: "/avatars/occasions/occasion_data-privacy_lock-shield.webp", matches: on(1, 28) },
  { name: "Pi Day", image: "/avatars/occasions/occasion_pi-day_pie-chalkboard.webp", matches: on(3, 14) },
  { name: "World Backup Day", image: "/avatars/occasions/occasion_backup-day_nas-drive-hug.webp", matches: on(3, 31) },
  { name: "404 Day", image: "/avatars/occasions/occasion_404-day_not-found-screen.webp", matches: on(4, 4) },
  { name: "World Password Day", image: "/avatars/occasions/occasion_world-password_golden-key-lock.webp", matches: nthWeekday(5, 4, 1) },
  { name: "SysAdmin Day", image: "/avatars/occasions/occasion_sysadmin-day_network-cable-rack.webp", matches: lastWeekday(7, 5) },
  { name: "Programmers' Day", image: "/avatars/occasions/occasion_programmers-day_256-shirt-laptop.webp", matches: (now) => dayOfYear(now) === 256 },
  { name: "International Coffee Day", image: "/avatars/occasions/occasion_coffee-day_emotional-support-bucket.webp", matches: on(10, 1) },
  { name: "Ada Lovelace Day", image: "/avatars/occasions/occasion_ada-lovelace-day_analytical-engine-notes.webp", matches: nthWeekday(10, 2, 2) },

  // Times of day; any hour not listed shows the everyday portrait.
  { name: "Early bird", image: "/avatars/occasions/occasion_early-bird_sunrise.webp", matches: between(5, 7) },
  { name: "First coffee", image: "/avatars/occasions/occasion_first-coffee_worlds-okayest-mug.webp", matches: between(7, 10) },
  { name: "Golden hour", image: "/avatars/occasions/occasion_golden-hour_sunset-glow.webp", matches: between(17, 20) },
  { name: "Night owl", image: "/avatars/occasions/occasion_night-owl_moonlit-night.webp", matches: between(20, 2) },
  { name: "Past bedtime", image: "/avatars/occasions/occasion_past-bedtime_sleepy-dark.webp", matches: between(2, 5) },
]

export function startingAvatar(now: Date) {
  return OCCASIONS.find((occasion) => occasion.matches(now))?.image ?? EVERYDAY_AVATAR
}

// Every rule changes on a local hour boundary (a new date starts at midnight),
// so an open page re-checks on the hour, and when it comes back into view
// (timers can run late while a laptop sleeps).
export function subscribeToHourChanges(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>
  const schedule = () => {
    const now = new Date()
    const nextHour = new Date(now)
    nextHour.setHours(now.getHours() + 1, 0, 0, 0)
    timer = setTimeout(() => {
      onChange()
      schedule()
    }, nextHour.getTime() - now.getTime() + 1000)
  }
  const onVisible = () => {
    if (document.visibilityState === "visible") onChange()
  }
  schedule()
  document.addEventListener("visibilitychange", onVisible)
  return () => {
    clearTimeout(timer)
    document.removeEventListener("visibilitychange", onVisible)
  }
}
