"use client"

import type React from "react"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { ArrowDown, BadgeCheck, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RobotCats } from "@/components/robot-cats"
import { playRobotMeow, unlockAudio } from "@/lib/robot-meow"
import { CREDLY_PROFILE_URL } from "@/lib/links"
import { EVERYDAY_AVATAR, startingAvatar, subscribeToHourChanges } from "@/lib/avatar-occasions"
import { LivePortrait } from "@/components/live-portrait"

// Easter egg: the hero starts on the everyday portrait, or an occasion's
// (see lib/avatar-occasions.ts), and every time it is scrolled fully out of
// view it comes back as a different art-style portrait.
const AVATARS = [
  "/avatars/adventure-time.webp",
  "/avatars/berserk.webp",
  "/avatars/clamp.webp",
  "/avatars/fist-of-the-north-star.webp",
  "/avatars/ghibli.webp",
  "/avatars/gravity-falls.webp",
  "/avatars/jojo.webp",
  "/avatars/kaiji.webp",
  "/avatars/minecraft.webp",
  "/avatars/osamu-tezuka.webp",
  "/avatars/simpsons.webp",
  "/avatars/steven-universe.webp",
  "/avatars/ghibli-198.webp",
]

function pickDifferentAvatar(current: string | null) {
  const options = AVATARS.filter((avatar) => avatar !== current)
  return options[Math.floor(Math.random() * options.length)]
}

const iconLinkClass =
  "text-slate-300 hover:text-accent border border-slate-600 hover:border-accent bg-slate-800/50 hover:bg-slate-700/50 rounded-full"

export function HeroSection() {
  const [showChaos, setShowChaos] = useState(false)
  const chaosTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // The starting portrait depends on the visitor's local date and time, so the
  // server renders the everyday one and the browser switches after hydration.
  const startAvatar = useSyncExternalStore(subscribeToHourChanges, () => startingAvatar(new Date()), () => EVERYDAY_AVATAR)
  const [swappedAvatar, setSwappedAvatar] = useState<string | null>(null)
  const currentAvatar = swappedAvatar ?? startAvatar
  const avatarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = avatarRef.current
    if (!element) return

    // Swap only after the avatar has actually been on screen and has then
    // moved well clear of it. On phones the avatar often starts below the
    // fold, and the browser bar resizing the viewport must not count as a
    // scroll-away, so "seen" uses the real viewport and "gone" a wider one.
    let seen = false
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) seen = true
    })
    const departure = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && seen) {
          seen = false
          setSwappedAvatar(pickDifferentAvatar)
        }
      },
      { rootMargin: "120px 0px" },
    )
    visibility.observe(element)
    departure.observe(element)
    return () => {
      visibility.disconnect()
      departure.disconnect()
    }
  }, [])

  const clearChaosTimer = () => {
    if (chaosTimer.current) clearTimeout(chaosTimer.current)
    chaosTimer.current = null
  }

  const startChaos = () => {
    clearChaosTimer()
    chaosTimer.current = setTimeout(() => {
      chaosTimer.current = null
      setShowChaos(true)
    }, 2000)
  }

  const stopChaos = () => {
    clearChaosTimer()
    setShowChaos(false)
  }

  // Mouse: hover for two seconds. Browsers allow no sound until the visitor
  // clicks, taps or types, so a hover alone brings silent cats; a click on the
  // title brings them at once with a meow, or makes the running cats meow.
  // Touch screens send "enter" and "leave" together on a tap, so there a tap
  // starts the same wait and another tap ends it.
  const handlePointerEnter = (event: React.PointerEvent) => {
    if (event.pointerType === "mouse") startChaos()
  }

  const handlePointerLeave = (event: React.PointerEvent) => {
    if (event.pointerType === "mouse") stopChaos()
  }

  const handlePointerUp = (event: React.PointerEvent) => {
    unlockAudio()
    if (event.pointerType === "mouse") {
      if (showChaos) void playRobotMeow()
      else {
        clearChaosTimer()
        setShowChaos(true)
      }
      return
    }
    if (showChaos || chaosTimer.current) stopChaos()
    else startChaos()
  }

  // Any click, tap or key press on the page allows the cats' meow to play later.
  useEffect(() => {
    window.addEventListener("pointerdown", unlockAudio, { once: true })
    window.addEventListener("keydown", unlockAudio, { once: true })
    return () => {
      window.removeEventListener("pointerdown", unlockAudio)
      window.removeEventListener("keydown", unlockAudio)
    }
  }, [])

  useEffect(
    () => () => {
      if (chaosTimer.current) clearTimeout(chaosTimer.current)
    },
    [],
  )

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white"
    >
      <RobotCats active={showChaos} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* TEXT BLOCK */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="font-work-sans text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-slate-400">
                Marco Pantalone
                <span
                  className={`block transition-all duration-500 cursor-default mt-2 font-open-sans ${
                    showChaos ? "fire-text" : "text-accent text-lg sm:text-xl lg:text-2xl"
                  }`}
                  onPointerEnter={handlePointerEnter}
                  onPointerLeave={handlePointerLeave}
                  onPointerUp={handlePointerUp}
                >
                  {showChaos ? "Chaos Coordinator, Agent Herder" : "Solutions Architecture, AI Leadership"}
                </span>
              </h1>
              <p className="font-open-sans text-lg sm:text-xl text-slate-400 leading-relaxed">
                Eternal tech head, used to think I was just better at googling stuff than the average Joe, turns out I
                have a knack for this. Lovingly referred to as MarcoGPT by friends. Usual last line of defense when a
                project is about to be declared FUBAR.
              </p>
              <p className="font-open-sans text-base text-slate-300">
                🏅{" "}
                <a
                  href={CREDLY_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-500 underline-offset-4 transition-colors hover:text-blue-400 hover:decoration-blue-400"
                >
                  Certified by Google Cloud, AWS, NVIDIA, Anthropic, and PMI
                </a>
              </p>
              <p className="font-open-sans text-base text-slate-500">📍 Frederick, MD, USA</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={scrollToProjects}
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-open-sans font-medium"
              >
                View My Work
                <ArrowDown className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="font-open-sans font-medium border-slate-400 text-slate-100 hover:bg-slate-100 hover:text-slate-900 bg-transparent border-2"
                asChild
              >
                <a
                  href="https://drive.google.com/file/d/1WyEBVP0jxfm-qGkgTU8prNhbd3gsC8PI/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Resume
                </a>
              </Button>
            </div>

            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className={iconLinkClass} asChild>
                <a href="mailto:pantalone.marco@gmail.com" aria-label="Email Marco">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className={iconLinkClass} asChild>
                <a
                  href="https://linkedin.com/in/pantalonemarco"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Marco on LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className={iconLinkClass} asChild>
                <a
                  href="https://github.com/Sleippnir"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Marco on GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className={iconLinkClass} asChild>
                <a
                  href={CREDLY_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Marco’s certifications on Credly"
                >
                  <BadgeCheck className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* AVATAR BLOCK */}
          <div className="flex flex-col items-center lg:items-end" ref={avatarRef}>
            <div className="relative">
              <div className="w-64 h-92 sm:w-80 sm:h-116 rounded-[2rem] bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                {currentAvatar === EVERYDAY_AVATAR ? (
                  <LivePortrait
                    src={currentAvatar}
                    alt="Portrait of Marco Pantalone"
                    className="w-56 h-84 sm:w-72 sm:h-108 rounded-3xl border-4 border-gray-800 shadow-xl"
                  />
                ) : (
                  <img
                    src={currentAvatar}
                    alt="Portrait of Marco Pantalone"
                    decoding="async"
                    className="w-56 h-84 sm:w-72 sm:h-108 rounded-3xl object-cover object-top border-4 border-gray-800 shadow-xl transition-all duration-500 ease-in-out"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
