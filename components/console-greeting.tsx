"use client"

import { useEffect } from "react"

// Easter egg for visitors who open the browser's developer console.
let greeted = false

const COFFEE = String.raw`
      ( (
       ) )
    ........
    |      |]
    \      /
     '----'
`

export function ConsoleGreeting() {
  useEffect(() => {
    // Effects can run twice in development; greet once per page load.
    if (greeted) return
    greeted = true
    console.log(`%c${COFFEE}`, "color:#60a5fa;font-family:monospace;font-size:14px;line-height:1.2")
    console.log("%cPeeking under the hood? Respect.", "color:#60a5fa;font-size:16px;font-weight:bold")
    console.log(
      [
        "This site runs on Next.js, Tailwind and a worrying amount of coffee.",
        "If you're the kind of person who opens DevTools on a portfolio, we should talk:",
        "  → https://calendar.app.google/rPhZ1FGSUdQ1Ay5Q9",
        "  → https://www.linkedin.com/in/pantalonemarco",
      ].join("\n"),
    )
  }, [])

  return null
}
