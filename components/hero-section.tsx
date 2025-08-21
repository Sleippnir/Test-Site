"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Mail, Linkedin, Github } from "lucide-react"
import { useState, useEffect } from "react"

export default function HeroSection() {
  const [isHovering, setIsHovering] = useState(false)
  const [showChaos, setShowChaos] = useState(false)
  const [hoverTimer, setHoverTimer] = useState<NodeJS.Timeout | null>(null)

  // This useEffect hook injects the custom CSS for the fire effect into the document's head.
  // It runs only once when the component mounts and cleans up after itself when it unmounts.
  useEffect(() => {
    const styleId = "fire-text-style";
    // Avoid adding the style if it already exists
    if (document.getElementById(styleId)) {
      return;
    }

    const style = document.createElement("style");
    style.id = styleId;
    // The new CSS for the fire effect, provided by the user.
    // It has been adapted to use a class selector (.fire-text) for better targeting.
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&display=swap');

      .fire-text {
        font-family: 'UnifrakturMaguntia', cursive;
        font-size: 2rem; /* Adjusted font size for the new font */
        color: #fff;
        text-shadow: 0 3px 20px red,
                     0 0 20px red,
                     0 0 10px orange,
                     4px -5px 6px yellow,
                     -4px -10px 10px yellow,
                     0 -10px 30px yellow;
        animation: fire 2s infinite alternate linear;
      }

      @keyframes fire {
          0% {
              text-shadow: 0 3px 20px red,
                           0 0 20px red,
                           0 0 10px orange,
                           4px -5px 6px yellow,
                           -4px -10px 10px yellow,
                           0 -10px 30px yellow;
            }
          25% {
                text-shadow: 0 3px 20px red,
                             0 0 20px red,
                             0 0 10px orange,
                             -2px -5px 5px yellow,
                             3px -10px 10px yellow,
                             -4px -15px 20px yellow;
            }
          50% {
                text-shadow: 0 3px 20px red,
                             0 0 20px red,
                             0 -5px 10px orange,
                             3px -10px 10px yellow,
                             -4px -15px 20px yellow,
                             2px -20px 30px yellow;
            }
          75% {
                text-shadow: 0 3px 20px red,
                             0 0 20px red,
                             0 -5px 10px orange,
                             3px -10px 5px yellow,
                             2px -20px 30px yellow,
                             0 -25px 40px yellow;
            }
          100% {
                text-shadow: 0 3px 20px red,
                             0 0 10px red,
                             0 0 0 orange,
                             0 0 5px yellow,
                             -2px -5px 5px yellow,
                             4px -10px 10px yellow;
            }
      }
    `;
    document.head.appendChild(style);

    // Cleanup function to remove the style when the component unmounts
    return () => {
      const styleElement = document.getElementById(styleId);
      if (styleElement) {
        document.head.removeChild(styleElement);
      }
    };
  }, []);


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
    // Cleanup timer on component unmount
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
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="font-work-sans text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-slate-400">
                Marco Pantalone
                <span
                  className={`block transition-all duration-500 cursor-default mt-2 font-open-sans ${
                    showChaos
                      ? "fire-text"
                      : "text-accent text-lg sm:text-xl lg:text-2xl"
                  }`}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {showChaos ? "Chaos Coordinator" : "Technical Program Manager"}
                </span>
              </h1>
              <p className="font-open-sans text-lg sm:text-xl text-slate-400 leading-relaxed">
                Eternal tech head, used to think I was just better at googling stuff than the average joe, turns out I
                have a knack for this. Lovingly referred to as MarcoGPT by friends. Usual last line of defense when a
                project is about to be declared FUBAR.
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
                onClick={() =>
                  window.open(
                    "https://drive.google.com/file/d/1vKNb41hGzb6LEHgFsBPlgQF7i6VJChb6/view?usp=drive_link",
                    "_blank",
                  )
                }
              >
                Download Resume
              </Button>
            </div>

            <div className="flex space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="text-slate-300 hover:text-accent border border-slate-600 hover:border-accent bg-slate-800/50 hover:bg-slate-700/50 rounded-full"
                onClick={() => window.open("mailto:pantalone.marco@gmail.com", "_blank")}
              >
                <Mail className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-slate-300 hover:text-accent border border-slate-600 hover:border-accent bg-slate-800/50 hover:bg-slate-700/50 rounded-full"
                onClick={() => window.open("https://linkedin.com/in/pantalonemarco", "_blank")}
              >
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-slate-300 hover:text-accent border border-slate-600 hover:border-accent bg-slate-800/50 hover:bg-slate-700/50 rounded-full"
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
                  className="w-72 h-72 rounded-full object-cover border-4 border-gray-800 shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
