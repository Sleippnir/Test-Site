"use client"

import { useEffect, useRef, useState } from "react"

// The everyday portrait in layers, so its eyes can move: a base with the irises
// removed, the irises (moved, and clipped to the eye openings by a still mask),
// and the glasses on top. Made at 1024×1536; served at 576×864.
const LAYERS = {
  base: "/avatars/live/everyday_marco_live-base.webp",
  irises: "/avatars/live/everyday_marco_live-irises.webp",
  glasses: "/avatars/live/everyday_marco_live-glasses.webp",
  mask: "/avatars/live/everyday_marco_live-eye-mask.png",
}

// Furthest the irises travel, as a share of the portrait (13 × 7 px on the original).
const TRAVEL_X = 13 / 1024
const TRAVEL_Y = 7 / 1536
// Point between the eyes, as a share of the portrait.
const EYES_X = (347.25 + 579.5) / 2 / 1024
const EYES_Y = 461 / 1536

// After this long without mouse movement, the eyes start looking around on their own.
const IDLE_MS = 3000
// Where an idle glance can land, from -1 to 1 on each axis; repeats of the centre
// make resting the most common.
const GLANCES = [
  [0, 0], [0, 0], [0, 0], [-1, 0], [1, 0], [-0.7, -0.6], [0.7, -0.5], [-0.5, 0.6], [0.6, 0.5],
]

const clamp = (value: number) => Math.max(-1, Math.min(1, value))

type Props = {
  src: string
  alt: string
  className: string
}

export function LivePortrait({ src, alt, className }: Props) {
  const [ready, setReady] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const irisRef = useRef<HTMLImageElement>(null)

  // Show the flat portrait until every layer has loaded, so nobody sees empty eyes.
  // The short delay lets an occasion portrait replace this one first, without
  // downloading layers that would not be used; reduced motion keeps the flat one.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let cancelled = false
    const start = setTimeout(() => {
      Promise.all(
        Object.values(LAYERS).map((url) => {
          const image = new Image()
          image.src = url
          return image.decode()
        }),
      )
        .then(() => {
          if (!cancelled) setReady(true)
        })
        .catch(() => {})
    }, 300)
    return () => {
      cancelled = true
      clearTimeout(start)
    }
  }, [])

  useEffect(() => {
    const root = rootRef.current
    const iris = irisRef.current
    if (!ready || !root || !iris) return

    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0
    let frame = 0
    let lastMouse = 0
    let glance: ReturnType<typeof setTimeout>

    const draw = () => {
      x += (targetX - x) * 0.18
      y += (targetY - y) * 0.18
      if (Math.abs(targetX - x) < 0.002) x = targetX
      if (Math.abs(targetY - y) < 0.002) y = targetY
      iris.style.transform = `translate(${x * TRAVEL_X * 100}%, ${y * TRAVEL_Y * 100}%)`
      frame = x !== targetX || y !== targetY ? requestAnimationFrame(draw) : 0
    }
    const lookAt = (nextX: number, nextY: number) => {
      targetX = clamp(nextX)
      targetY = clamp(nextY)
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      lastMouse = Date.now()
      const box = root.getBoundingClientRect()
      lookAt(
        (event.clientX - (box.left + box.width * EYES_X)) / box.width,
        (event.clientY - (box.top + box.height * EYES_Y)) / (box.height * 0.5),
      )
    }

    const lookAround = () => {
      if (Date.now() - lastMouse > IDLE_MS) {
        const [nextX, nextY] = GLANCES[Math.floor(Math.random() * GLANCES.length)]
        lookAt(nextX, nextY)
      }
      glance = setTimeout(lookAround, 1800 + Math.random() * 2400)
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    glance = setTimeout(lookAround, 1500)
    return () => {
      window.removeEventListener("pointermove", onPointerMove)
      clearTimeout(glance)
      cancelAnimationFrame(frame)
    }
  }, [ready])

  if (!ready) {
    return <img src={src} alt={alt} decoding="async" className={`${className} object-cover object-top`} />
  }

  // Every layer uses the same cover crop, so they stay aligned with each other and the mask.
  const layer = "absolute inset-0 h-full w-full object-cover object-top"
  const mask = {
    maskImage: `url(${LAYERS.mask})`,
    WebkitMaskImage: `url(${LAYERS.mask})`,
    maskSize: "cover",
    WebkitMaskSize: "cover",
    maskPosition: "center top",
    WebkitMaskPosition: "center top",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
  }
  return (
    <div ref={rootRef} role="img" aria-label={alt} className={`${className} relative overflow-hidden`}>
      <img src={LAYERS.base} alt="" className={layer} />
      <div className="absolute inset-0" style={mask}>
        <img ref={irisRef} src={LAYERS.irises} alt="" className={`${layer} will-change-transform`} />
      </div>
      <img src={LAYERS.glasses} alt="" className={layer} />
    </div>
  )
}
