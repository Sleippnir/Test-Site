"use client";

import { Button } from "@/components/ui/button";
import { ArrowDown, Mail, Linkedin, Github } from "lucide-react";
import { useState, useEffect, useRef } from "react";

// your GitHub avatar as the on-load image
const originalAvatar = "https://avatars.githubusercontent.com/u/13057889?v=4";
// 1. Full list of everything in public/avatars:
const avatarList = [
  "/avatars/AdventureTimestyle.png",
  "/avatars/Berserkstyle.png",
  "/avatars/CLAMP.png",
  "/avatars/fistofthenort.png",
  "/avatars/GravityFallsstyle.png",
  "/avatars/jojo.png",
  "/avatars/kaijiultimatesurvi.png",
  "/avatars/MarcoGhibli.jpg",
  "/avatars/minecraft.png",
  "/avatars/Osamutezuka.png",
  "/avatars/simpsonsstyle.png",
  "/avatars/stevenuniversestyl.png",
];

// start with your GitHub avatar

export function HeroSection() {
  // existing state…
  const [isHovering, setIsHovering] = useState(false);
  const [showChaos, setShowChaos] = useState(false);
  const [hoverTimer, setHoverTimer] = useState<NodeJS.Timeout | null>(null);
  const [currentAvatar, setCurrentAvatar] = useState(originalAvatar);

  // new avatar‐swap state + ref
  const [currentAvatar, setCurrentAvatar] = useState("/avatars/default.jpg");
  const avatarRef = useRef<HTMLDivElement>(null);

  // fire‐text CSS injection (unchanged)…
  useEffect(() => {
    const styleId = "fire-text-style";
    if (document.getElementById(styleId)) return;
    const style = document.createElement("style");
    style.id = styleId;
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&display=swap');
      .fire-text {
        font-family: 'UnifrakturMaguntia', cursive;
        font-size: 2rem;
        color: #fff;
        text-shadow: 0 3px 20px red, 0 0 20px red, 0 0 10px orange,
                     4px -5px 6px yellow, -4px -10px 10px yellow, 0 -10px 30px yellow;
        animation: fire 2s infinite alternate linear;
      }
      @keyframes fire { /* … your keyframes here … */ }
    `;
    document.head.appendChild(style);
    return () => document.getElementById(styleId)?.remove();
  }, []);

  // scroll‐away observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          // pick a new random avatar
          const next =
            avatarList[Math.floor(Math.random() * avatarList.length)];
          setCurrentAvatar(next);   
      },
      { threshold: 0.5 }
    );
    avatarRef.current && obs.observe(avatarRef.current);
    return () => obs.disconnect();
  }, []);

  // chaos hover logic (unchanged)…
  const handleMouseEnter = () => {
    setIsHovering(true);
    const timer = setTimeout(() => setShowChaos(true), 2000);
    setHoverTimer(timer);
  };
  const handleMouseLeave = () => {
    setIsHovering(false);
    setShowChaos(false);
    hoverTimer && clearTimeout(hoverTimer);
    setHoverTimer(null);
  };
  useEffect(
    () => () => hoverTimer && clearTimeout(hoverTimer),
    [hoverTimer]
  );

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  // helper to strip path → filename
  const currentFilename = currentAvatar.split("/").pop();

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* TEXT BLOCK */}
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
                Eternal tech head… project is about to be declared FUBAR.
              </p>
              <p className="font-open-sans text-base text-slate-500">
                📍 Frederick, MD, USA
              </p>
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
                    "_blank"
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
                onClick={() => window.open("mailto:pantalone.marco@gmail.com")}
              >
                <Mail className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-slate-300 hover:text-accent border border-slate-600 hover:border-accent bg-slate-800/50 hover:bg-slate-700/50 rounded-full"
                onClick={() =>
                  window.open("https://linkedin.com/in/pantalonemarco", "_blank")
                }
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

          {/* AVATAR BLOCK */}
          <div
            className="flex flex-col items-center lg:items-end"
            ref={avatarRef}
          >
            <div className="relative">
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                <img
                  src={currentAvatar}
                  alt="Marco Pantalone – Technical Program Manager"
                  className="w-72 h-72 rounded-full object-cover border-4 border-gray-800 shadow-xl transition-all duration-500 ease-in-out"
                />
              </div>
            </div>
            {/* 3. Filename on screen */}
            <p className="mt-4 text-sm text-slate-400">
              {currentFilename}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
