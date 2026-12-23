"use client"

import { useSyncExternalStore } from "react"

const subscribe = () => () => {}
const currentYear = () => new Date().getFullYear()

// The page is prerendered at build time, so a year computed on the server
// would stay at the build year. The static HTML shows the build year (passed
// in from the server so hydration matches), then the visitor's current year.
export function CurrentYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(subscribe, currentYear, () => buildYear)
}
