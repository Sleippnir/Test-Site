// Tests for the starting-portrait rules. Run with `pnpm test`; `pnpm build` runs
// them first, so a broken rule stops the deploy.
import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { EVERYDAY_AVATAR, OCCASIONS, startingAvatar } from "./avatar-occasions.ts"

// The rules read the visitor's local clock; pin the zone so daylight saving
// never shifts an hour under the tests.
process.env.TZ = "UTC"

// Which portrait the page opens on at a local date and time (`month` is 1–12),
// as the occasion part of its file name: `occasion_night-owl_moonlit-night.webp`
// reads as "night-owl", and the everyday `everyday_marco_….webp` as "marco".
const portrait = (year: number, month: number, day: number, hour = 12, minute = 30) =>
  startingAvatar(new Date(year, month - 1, day, hour, minute))
    .split("/")
    .pop()!
    .split("_")[1]

test("every rule's image exists", () => {
  for (const { name, image } of [{ name: "Everyday", image: EVERYDAY_AVATAR }, ...OCCASIONS]) {
    assert.ok(existsSync(`public${image}`), `${name}: public${image} is missing`)
  }
})

test("every rule matches at least once in four years", () => {
  for (const occasion of OCCASIONS) {
    let matched = false
    for (let t = new Date(2027, 0, 1); t.getFullYear() < 2031 && !matched; t.setHours(t.getHours() + 1)) {
      matched = occasion.matches(t)
    }
    assert.ok(matched, `${occasion.name} never matches`)
  }
})

test("times of day on a plain day", () => {
  const expected = [
    "night-owl", "night-owl", // 00, 01
    "past-bedtime", "past-bedtime", "past-bedtime", // 02–04
    "early-bird", "early-bird", // 05, 06
    "first-coffee", "first-coffee", "first-coffee", // 07–09
    "marco", "marco", "marco", "marco", "marco", "marco", "marco", // 10–16
    "golden-hour", "golden-hour", "golden-hour", // 17–19
    "night-owl", "night-owl", "night-owl", "night-owl", // 20–23
  ]
  expected.forEach((name, hour) => assert.equal(portrait(2026, 12, 30, hour), name, `${hour}:30`))
  // Each range starts on the hour.
  assert.equal(portrait(2026, 12, 30, 9, 59), "first-coffee")
  assert.equal(portrait(2026, 12, 30, 10, 0), "marco")
  assert.equal(portrait(2026, 12, 30, 1, 59), "night-owl")
  assert.equal(portrait(2026, 12, 30, 2, 0), "past-bedtime")
})

test("fixed dates", () => {
  const dates: [number, number, string][] = [
    [1, 1, "new-years-day"], [1, 28, "data-privacy"], [2, 14, "valentines"], [3, 14, "pi-day"],
    [3, 17, "st-patricks"], [3, 31, "backup-day"], [4, 4, "404-day"], [5, 4, "may-the-4th"],
    [6, 6, "family-june-6"], [7, 4, "july-4th"], [7, 10, "family-july-10"], [7, 18, "anniversary"],
    [10, 1, "coffee-day"], [10, 31, "halloween"], [11, 3, "birthday"], [12, 24, "christmas"],
    [12, 25, "christmas"], [12, 31, "new-years-eve"],
  ]
  for (const [month, day, name] of dates) assert.equal(portrait(2027, month, day), name, `2027-${month}-${day}`)
  assert.equal(portrait(2027, 12, 26), "marco")
})

test("Easter Sunday", () => {
  const sundays: [number, number, number][] = [
    [2008, 3, 23], [2024, 3, 31], [2025, 4, 20], [2026, 4, 5], [2027, 3, 28], [2028, 4, 16], [2038, 4, 25],
  ]
  for (const [year, month, day] of sundays) {
    assert.equal(portrait(year, month, day), "easter", `${year}-${month}-${day}`)
    assert.notEqual(portrait(year, month, day + 1), "easter", `${year}-${month}-${day + 1}`)
  }
})

test("floating dates", () => {
  // Thanksgiving: fourth Thursday of November.
  assert.equal(portrait(2026, 11, 26), "thanksgiving")
  assert.equal(portrait(2027, 11, 25), "thanksgiving")
  assert.equal(portrait(2028, 11, 23), "thanksgiving")
  assert.equal(portrait(2027, 11, 18), "marco")
  // SysAdmin Day: last Friday of July.
  assert.equal(portrait(2026, 7, 31), "sysadmin-day")
  assert.equal(portrait(2027, 7, 30), "sysadmin-day")
  assert.equal(portrait(2028, 7, 28), "sysadmin-day")
  assert.equal(portrait(2027, 7, 23), "marco")
  // World Password Day: first Thursday of May.
  assert.equal(portrait(2027, 5, 6), "world-password")
  assert.equal(portrait(2027, 5, 13), "marco")
  // Ada Lovelace Day: second Tuesday of October.
  assert.equal(portrait(2027, 10, 12), "ada-lovelace-day")
  assert.equal(portrait(2028, 10, 10), "ada-lovelace-day")
  assert.equal(portrait(2027, 10, 5), "marco")
  // Programmers' Day: day 256, Sep 13 or Sep 12 in leap years.
  assert.equal(portrait(2027, 9, 13), "programmers-day")
  assert.equal(portrait(2028, 9, 12), "programmers-day")
  assert.equal(portrait(2028, 9, 13), "marco")
})

test("which rule wins on a shared date", () => {
  // Dates beat times of day, all day long.
  assert.equal(portrait(2027, 1, 1, 3), "new-years-day")
  assert.equal(portrait(2027, 11, 3, 0), "birthday")
  assert.equal(portrait(2027, 11, 3, 22), "birthday")
  assert.equal(portrait(2027, 12, 31, 23), "new-years-eve")
  // Personal dates beat tech days: in 2028 May 4 is also World Password Day.
  assert.equal(portrait(2028, 5, 4), "may-the-4th")
  // Holidays beat tech days: Easter on World Backup Day (2024) and on 404 Day (2021).
  assert.equal(portrait(2024, 3, 31), "easter")
  assert.equal(portrait(2021, 4, 4), "easter")
})
