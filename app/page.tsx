import { Navigation } from "@/components/navigation"
import { ConsoleGreeting } from "@/components/console-greeting"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { FeaturedWorkSection } from "@/components/featured-work-section"
import { ProjectsSection } from "@/components/projects-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ContactSection } from "@/components/contact-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900">
      <ConsoleGreeting />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <FeaturedWorkSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  )
}
