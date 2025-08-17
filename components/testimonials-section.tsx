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
    {
      name: "Dr. Elena Rodriguez",
      role: "Director of Digital Innovation",
      company: "Ministry of Human Capital, Argentina",
      image: "/placeholder.svg?height=60&width=60&text=ER",
      quote:
        "Marco's leadership in our digital transformation program was exceptional. His ability to manage complex stakeholder relationships while delivering measurable outcomes for 15,000+ students was truly remarkable.",
    },
    {
      name: "James Mitchell",
      role: "Senior Data Scientist",
      company: "Anyone AI",
      image: "/placeholder.svg?height=60&width=60&text=JM",
      quote:
        "Working with Marco on AI and data science initiatives has been incredible. His technical expertise combined with program management skills helped us achieve 82% accuracy on our CNN models and deliver scalable solutions.",
    },
    {
      name: "Dr. Sarah Thompson",
      role: "NASA Project Director",
      company: "Central Florida Remote Sensing Laboratory",
      image: "/placeholder.svg?height=60&width=60&text=ST",
      quote:
        "Marco's technical program management on our satellite simulation projects was outstanding. He improved our system performance by 25% while managing international teams and ensuring on-time delivery.",
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-white mb-4">What Colleagues Say</h2>
          <p className="font-open-sans text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Feedback from leaders and team members I've had the privilege to work with across government, aerospace, and
            IT sectors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-gray-700 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Quote className="h-8 w-8 text-accent/30 mr-3" />
                </div>
                <blockquote className="font-open-sans text-gray-400 leading-relaxed mb-6">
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
                    <div className="font-work-sans font-semibold text-white">{testimonial.name}</div>
                    <div className="font-open-sans text-sm text-gray-400">{testimonial.role}</div>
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
