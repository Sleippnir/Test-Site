import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Michael Chen",
      role: "VP of Engineering",
      company: "TechCorp Inc.",
      image: "/placeholder.svg?height=60&width=60&text=MC",
      quote:
        "Sarah's ability to translate complex technical requirements into actionable roadmaps is exceptional. She led our digital transformation with remarkable precision and kept all stakeholders aligned throughout the 18-month journey.",
    },
    {
      name: "Lisa Rodriguez",
      role: "Chief Product Officer",
      company: "InnovateLabs",
      image: "/placeholder.svg?height=60&width=60&text=LR",
      quote:
        "Working with Sarah was transformative for our product launch. Her strategic thinking and attention to detail ensured we not only met our deadlines but exceeded our initial success metrics by 150%.",
    },
    {
      name: "David Park",
      role: "Director of Operations",
      company: "MegaCorp Solutions",
      image: "/placeholder.svg?height=60&width=60&text=DP",
      quote:
        "Sarah's process optimization program revolutionized how we operate globally. Her collaborative approach and data-driven insights helped us achieve cost savings we never thought possible.",
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-foreground mb-4">What Colleagues Say</h2>
          <p className="font-open-sans text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Feedback from leaders and team members I've had the privilege to work with across various organizations and
            complex initiatives.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Quote className="h-8 w-8 text-accent/30 mr-3" />
                </div>
                <blockquote className="font-open-sans text-muted-foreground leading-relaxed mb-6">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center">
                  <Avatar className="h-12 w-12 mr-4">
                    <AvatarImage src={testimonial.image || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback className="bg-accent/10 text-accent font-work-sans">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-work-sans font-semibold text-foreground">{testimonial.name}</div>
                    <div className="font-open-sans text-sm text-muted-foreground">{testimonial.role}</div>
                    <div className="font-open-sans text-sm text-accent">{testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
