"use client"

import React, { useState, useEffect, useRef } from "react"

// --- SVG Icon Components ---
// Replaced lucide-react imports with self-contained SVG components
// to resolve the missing module error.
const ArrowDown = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 5v14" />
    <path d="m19 12-7 7-7-7" />
  </svg>
);

const Mail = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const Linkedin = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Github = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);


// --- Avatar Configuration ---
const defaultAvatar = "https://avatars.githubusercontent.com/u/13057889?s=400&u=a66365234a03e128f48a646216370e1da0eace47&v=4";

const randomAvatars = [
  "/Avatars/Adventure Time style.png",
  "/Avatars/Berserk style.png",
  "/Avatars/CLAMP.png",
  "/Avatars/fist of the nort.png",
  "/Avatars/Gravity Falls style.png",
  "/Avatars/jojo.png",
  "/Avatars/kaiji ultimate survi.png",
  "/Avatars/MarcoGhibli.jpg",
  "/Avatars/minecraft .png",
  "/Avatars/Osamu tezuka.png",
  "/Avatars/Simpsons style.png",
  "/Avatars/steven universe styl.png",
];
// --- End Configuration ---


export default function App() {
  const [isHovering, setIsHovering] = useState(false)
  const [showChaos, setShowChaos] = useState(false)
  const [hoverTimer, setHoverTimer] = useState<ReturnType<typeof setTimeout> | null>(null)
  const [currentAvatar, setCurrentAvatar] = useState(defaultAvatar);
  
  const heroSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCurrentAvatar(defaultAvatar);
        } else {
          if (randomAvatars.length > 0) {
            const randomIndex = Math.floor(Math.random() * randomAvatars.length);
            setCurrentAvatar(randomAvatars[randomIndex]);
          }
        }
      },
      {
        threshold: 0.1 
      }
    );

    const currentRef = heroSectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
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
      ref={heroSectionRef} 
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white font-sans"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-slate-400">
                Marco Pantalone
                <span
                  className={`block transition-all duration-500 cursor-default mt-2 ${
                    showChaos
                      ? "fire-text"
                      : "text-blue-400 text-lg sm:text-xl lg:text-2xl"
                  }`}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {showChaos ? "Chaos Coordinator" : "Technical Program Manager"}
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-400 leading-relaxed">
                Eternal tech head, used to think I was just better at googling stuff than the average joe, turns out I
                have a knack for this. Lovingly referred to as MarcoGPT by friends. Usual last line of defense when a
                project is about to be declared FUBAR.
              </p>
              <p className="text-base text-slate-500">📍 Frederick, MD, USA</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
              >
                View My Work
                <ArrowDown className="ml-2 h-4 w-4" />
              </button>
              <button
                className="inline-flex items-center justify-center px-6 py-3 rounded-md font-medium border-slate-400 text-slate-100 hover:bg-slate-100 hover:text-slate-900 bg-transparent border-2 transition-colors"
                onClick={() =>
                  window.open(
                    "https://drive.google.com/file/d/1vKNb41hGzb6LEHgFsBPlgQF7i6VJChb6/view?usp=drive_link",
                    "_blank",
                  )
                }
              >
                Download Resume
              </button>
            </div>

            <div className="flex space-x-4">
               <button
                className="inline-flex items-center justify-center h-10 w-10 text-slate-300 hover:text-blue-400 border border-slate-600 hover:border-blue-400 bg-slate-800/50 hover:bg-slate-700/50 rounded-full transition-colors"
                onClick={() => window.open("mailto:pantalone.marco@gmail.com", "_blank")}
              >
                <Mail className="h-5 w-5" />
              </button>
              <button
                className="inline-flex items-center justify-center h-10 w-10 text-slate-300 hover:text-blue-400 border border-slate-600 hover:border-blue-400 bg-slate-800/50 hover:bg-slate-700/50 rounded-full transition-colors"
                onClick={() => window.open("https://linkedin.com/in/pantalonemarco", "_blank")}
              >
                <Linkedin className="h-5 w-5" />
              </button>
              <button
                className="inline-flex items-center justify-center h-10 w-10 text-slate-300 hover:text-blue-400 border border-slate-600 hover:border-blue-400 bg-slate-800/50 hover:bg-slate-700/50 rounded-full transition-colors"
                onClick={() => window.open("https://github.com/Sleippnir", "_blank")}
              >
                <Github className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-blue-500/20 to-indigo-500/20 flex items-center justify-center">
                <img
                  src={currentAvatar}
                  alt="Marco Pantalone - Technical Program Manager"
                  className="w-72 h-72 rounded-full object-cover border-4 border-gray-800 shadow-xl transition-opacity duration-500"
                  key={currentAvatar}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
