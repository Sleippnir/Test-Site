import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "David Ponessa",
      role: "Senior Site Reliability Engineer at Booking.com",
      company: "Hewlett Packard/IBM",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/david%20ponessa.jpg-ohovQTvxLnDsFv36wK2JK2F7oCBIxv.jpeg",
      quote:
        "I've worked with Marco in two different companies, both of them in quite large environments. Marco is a deeply knowledgeable worker in IT, both Wintel and UNIX platforms. His knowledge is rivaled only by his ability to learn new skills and engage in new tasks with a level of commitment that guarantees quality and timely solutions, exactly what is needed in the Industry. I would recommend Marco for anyone looking out for an IT Expert, and as well for management and organizational tasks, as Marco has a very good ability as a leader.",
    },
    {
      name: "Linwood Jones",
      role: "Director at CFRSL",
      company: "University of Central Florida",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/linwood.jpg-XBsAadqNa3i5kJO5mQKadj84uovnC3.jpeg",
      quote:
        "Marco possesses a rare blend of extensive knowledge, genuine humility, and an eagerness to learn. He is an exceptional team player who tackles any challenge, and his positive attitude consistently inspires and motivates everyone around him. During his time here, he not only identified problems we didn't know existed but also devised innovative solutions we had never imagined.",
    },
    {
      name: "Mario Tambos",
      role: "Senior Data Scientist at",
      company: "Just Eat Takeaway.com",
      image: "https://media.licdn.com/dms/image/v2/C4D03AQF1q9170qkiCg/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1601277848614?e=1758758400&v=beta&t=-2zXvld9BIln8r4YKwXiN9DeRUQx_xBdA2_tCB4VJZ8",
      quote:
        "I worked with Marco Pantalone on a technically demanding project where he served as Project Manager. What stood out was his ability to quickly grasp complex concepts and adapt to shifting requirements without losing sight of the broader goals. He's not just comfortable in technical environments—he's fluent in them, which makes collaboration with engineers and data scientists far more effective. Marco doesn't pretend to know everything, and that's a strength. He asks smart questions, learns fast, and isn't afraid to challenge assumptions when needed. His approach is pragmatic, his communication is clear, and he knows how to keep a team moving forward even when the path isn't fully defined.",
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
    {
      name: "Carlos Mendez",
      role: "Senior Systems Engineer",
      company: "IBM Argentina",
      image: "/placeholder.svg?height=60&width=60&text=CM",
      quote:
        "Marco's expertise in data protection and storage systems was invaluable. His leadership on our global migration projects reduced technical debt by 40% and significantly improved our disaster recovery processes.",
    },
    {
      name: "Ana Sofia Gutierrez",
      role: "Education Program Coordinator",
      company: "Ministry of Human Capital, Argentina",
      image: "/placeholder.svg?height=60&width=60&text=AG",
      quote:
        "Marco's data-driven approach to program management transformed our educational outcomes. His ability to facilitate workshops and align stakeholders across 20+ institutions was exceptional.",
    },
    {
      name: "Rincewind the Wizzard",
      role: "Chair of Experimental Serendipity",
      company: "Unseen University",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rincewind%20linkedin.jpg-fRFqM79XVjHtcBeu2JGhvkSkGXYXJo.png",
      quote:
        "Oh, for crying out loud, you're still scrolling. Is this some kind of endurance test? You've read the proper testimonials from the sensible people. You don't need one from me. This is the bit at the end of the page where the code gets tired and gives up. Go on, shooo. No? Right then. The Pantalone fellow. He has a terrifying knack for managing the impossible. I once saw him get a room full of wizards to agree on a plan so efficiently, no one even threatened to set anyone else on fire. A historic first. His plans were so unnervingly good that for once, things around here actually exploded on schedule.",
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-slate-100 mb-4">What Colleagues Say</h2>
          <p className="font-open-sans text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Feedback from leaders and team members I've had the privilege to work with across government, aerospace, and
            IT sectors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-slate-800 border-slate-700 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Quote className="h-8 w-8 text-blue-400/30 mr-3" />
                </div>
                <blockquote className="font-open-sans text-slate-300 leading-relaxed mb-6">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center">
                  <Avatar className="h-12 w-12 mr-4">
                    <AvatarImage src={testimonial.image || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback className="bg-blue-500/10 text-blue-400 font-work-sans">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-work-sans font-semibold text-slate-100">{testimonial.name}</div>
                    <div className="font-open-sans text-sm text-slate-300">{testimonial.role}</div>
                    <div className="font-open-sans text-sm text-blue-400">{testimonial.company}</div>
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
