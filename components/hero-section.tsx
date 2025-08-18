"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Mail, Linkedin, Github } from "lucide-react"
import { useState, useEffect } from "react"

export function HeroSection() {
  const [isHovering, setIsHovering] = useState(false)
  const [showChaos, setShowChaos] = useState(false)
  const [hoverTimer, setHoverTimer] = useState<NodeJS.Timeout | null>(null)

  const handleMouseEnter = () => {
    setIsHovering(true)
    const timer = setTimeout(() => {
      setShowChaos(true)
    }, 2000)
    setHoverTimer(timer)
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
    setShowChaos(false)
    if (hoverTimer) {
      clearTimeout(hoverTimer)
      setHoverTimer(null)
    }
  }

  useEffect(() => {
    return () => {
      if (hoverTimer) {
        clearTimeout(hoverTimer)
      }
    }
  }, [hoverTimer])

  const scrollToProjects = () => {
    const element = document.getElementById("projects")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="font-work-sans text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-slate-400">
                Marco Pantalone
                <span
                  className={`text-lg sm:text-xl lg:text-2xl block transition-all duration-300 cursor-default ${
                    showChaos
                      ? "bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent animate-pulse"
                      : "text-accent"
                  }`}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {showChaos ? "Chaos Coordinator" : "Technical Program Manager"}
                </span>
              </h1>
              <p className="font-open-sans text-lg sm:text-xl text-muted-foreground leading-relaxed">
                Results-driven Technical Program Manager with a Master's degree in Computer Science and 15+ years of
                experience driving technology programs across government, aerospace, and IT sectors. PMP certified with
                expertise in AI adoption, infrastructure modernization, and cross-functional team leadership.
              </p>
              <p className="font-open-sans text-base text-muted-foreground">📍 Frederick, MD, USA</p>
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
                className="font-open-sans font-medium border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                Download Resume
              </Button>
            </div>

            <div className="flex space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-accent"
                onClick={() => window.open("mailto:pantalone.marco@gmail.com", "_blank")}
              >
                <Mail className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-accent"
                onClick={() => window.open("https://linkedin.com/in/pantalonemarco", "_blank")}
              >
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-accent"
                onClick={() => window.open("https://github.com/Sleippnir", "_blank")}
              >
                <Github className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                <img
                  src="https://avatars.githubusercontent.com/u/13057889?s=400&u=a66365234a03e128f48a646216370e1da0eace47&v=4"
                  alt="Marco Pantalone - Technical Program Manager"
                  className="w-72 h-72 rounded-full object-cover border-4 border-background shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
