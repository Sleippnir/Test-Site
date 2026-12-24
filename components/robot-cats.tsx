"use client"

import type React from "react"
import { useEffect } from "react"
import { playRobotMeow } from "@/lib/robot-meow"

// Easter egg: while "Chaos Coordinator, Agent Herder" is showing, a few robot
// cats trot across the bottom of the screen with a surprised robotic meow. One
// goes the wrong way, as herded cats do, and adds a confused meow of its own.
// Decorative only: no pointer events, hidden from screen readers, and sitting
// still for visitors who prefer reduced motion (see globals.css).

type Cat = { delay: number; duration: number; size: number; reverse?: boolean; rest: string }

const CATS: Cat[] = [
  { delay: 0, duration: 5.5, size: 44, rest: "6%" },
  { delay: 0.7, duration: 4.6, size: 36, rest: "16%" },
  { delay: 1.4, duration: 6.2, size: 50, rest: "26%" },
  { delay: 2.2, duration: 5.2, size: 40, reverse: true, rest: "38%" },
]

function RobotCat({ size }: { size: number }) {
  return (
    <svg width={size} height={(size * 40) / 48} viewBox="0 0 48 40" fill="none">
      {/* tail */}
      <path d="M9 20 L4 17 L3 10" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="3" cy="9" r="1.5" fill="#60a5fa" />
      {/* legs, in two pairs that swing in turn */}
      <g className="robot-cat__legs">
        <rect x="11" y="28" width="3" height="8" rx="1" fill="#475569" />
        <rect x="30" y="28" width="3" height="8" rx="1" fill="#475569" />
      </g>
      <g className="robot-cat__legs robot-cat__legs--alt">
        <rect x="16" y="28" width="3" height="8" rx="1" fill="#64748b" />
        <rect x="35" y="28" width="3" height="8" rx="1" fill="#64748b" />
      </g>
      {/* body with two bolts */}
      <rect x="8" y="17" width="30" height="13" rx="4" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
      <circle cx="14" cy="23.5" r="1" fill="#60a5fa" />
      <circle cx="19" cy="23.5" r="1" fill="#60a5fa" />
      {/* ears, then the head over their base */}
      <path d="M32 10 L33.5 3 L37 8.5 Z" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M40.5 8.5 L44 3 L45.5 10 Z" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="31" y="8" width="15" height="12" rx="3" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
      {/* antenna with a blinking light, and a visor eye */}
      <line x1="38.75" y1="8" x2="38.75" y2="2.5" stroke="#60a5fa" strokeWidth="1.2" />
      <circle className="robot-cat__led" cx="38.75" cy="2" r="1.4" fill="#22d3ee" />
      <rect x="40" y="12" width="4" height="2.5" rx="1" fill="#22d3ee" />
    </svg>
  )
}

export function RobotCats({ active }: { active: boolean }) {
  useEffect(() => {
    if (!active) return
    void playRobotMeow()
    const wrongWay = CATS.find((cat) => cat.reverse)
    const timer = wrongWay ? setTimeout(() => void playRobotMeow(1.35), wrongWay.delay * 1000) : undefined
    return () => clearTimeout(timer)
  }, [active])

  if (!active) return null
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-16 overflow-hidden" aria-hidden="true">
      {CATS.map((cat, index) => (
        <div
          key={index}
          className={`robot-cat${cat.reverse ? " robot-cat--reverse" : ""}`}
          style={
            {
              "--cat-delay": `${cat.delay}s`,
              "--cat-duration": `${cat.duration}s`,
              "--cat-rest": cat.rest,
            } as React.CSSProperties
          }
        >
          <div className="robot-cat__hop">
            <RobotCat size={cat.size} />
          </div>
        </div>
      ))}
    </div>
  )
}
