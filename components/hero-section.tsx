"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Mail, Linkedin, Github } from "lucide-react"

export function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-card"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="font-work-sans text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Transforming Vision into
                <span className="text-accent"> Results</span>
              </h1>
              <p className="font-open-sans text-lg sm:text-xl text-muted-foreground leading-relaxed">
                Senior Program Manager with 8+ years of experience leading cross-functional teams, delivering complex
                initiatives, and driving organizational transformation at scale.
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
                className="font-open-sans font-medium border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                Download Resume
              </Button>
            </div>

            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent">
                <Mail className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent">
                <Github className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                <img
                  src="/placeholder-sj7f3.png"
                  alt="Sarah Johnson - Program Manager"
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
