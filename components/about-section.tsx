import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Combine, Target, BrainCog, TrendingUp } from "lucide-react"
import { CREDLY_PROFILE_URL } from "@/lib/links"

export function AboutSection() {
  const skills = [
    "Technical Program Management",
    "AI & Data Science",
    "Agile Methodology",
    "Scrum Management",
    "JIRA",
    "Confluence",
    "Risk Assessment",
    "Stakeholder Engagement",
    "Roadmap Planning",
    "DevOps Practices",
    "Cloud Computing (AWS/Azure/GCP)",
    "CI/CD Pipeline Management",
    "Project Scheduling (MS Project)",
    "Data Analysis (SQL, Python)",
    "Cross-functional Leadership",
    "KPI Development",
    "Machine Learning",
    "Docker & Containerization",
    "Infrastructure Modernization",
    "Budget Management",
    "Team Development",
    "Process Optimization",
  ]

  const competencies = [
    {
      icon: Combine,
      title: "Cross-functional Leadership",
      description:
        "My core belief is that you don't just lead people; you lead the culture. Perhaps the greatest threat to any big project is our natural tendency toward tribalism, which fractures teams and kills talent. I've made one of my core skills the action of actively cultivating a culture of teamwork and mutual understanding that dismantles those silos.",
    },
    {
      icon: Target,
      title: "Technical Excellence",
      description:
        "For me, technical excellence is a foundation of effective leadership. You cannot strategically manage the 'When, Where, and What-ifs' of a program until you have properly grasped the technical 'What, How, and Why.' I make it a point to dive as deep as possible into the technologies my teams use. It's impossible to unleash the full potential of a tool or a team without understanding the craft.",
    },
    {
      icon: BrainCog,
      title: "Innovation & AI Adoption",
      description:
        "I believe we are at a pivotal moment in technological history. AI is simultaneously not the simple silver bullet many are being sold, yet it's far more powerful than they can imagine. For me, driving AI adoption isn't just about implementing new features; it's about the responsibility to ethically guide the transformation it will bring. This is the opportunity of a lifetime, and it's why I've moved beyond theory to make changes in the real world.",
    },
    {
      icon: TrendingUp,
      title: "Measurable Impact",
      description:
        "I don't rely on dreams alone. Any dream, no matter how preposterous, is somewhat achievable if you are willing to set tangible goals to make it a reality. We dreamed of going to space and landing on the Moon, but we only succeeded when we decided to roll up our sleeves and take concrete action, step by step, while carefully measuring them. That's how you make a difference.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-slate-100 mb-4">About Me</h2>
          <p className="font-open-sans text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            {
              "I’m the solution to your problem. If you’re here, you’ve either read my CV… or taken a spectacular wrong turn. In the first case, I’m confident I can help. Yes, even if I have no idea who you are, my point still stands. Worst case? We have a great conversation. In the second case, don’t worry. "
            }
            <a
              href="https://jumpstick.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline transition-colors duration-200"
            >
              You are in good hands too.
            </a>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {competencies.map((competency, index) => (
            <Card
              key={index}
              className="bg-slate-800 border-slate-700 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <competency.icon className="h-6 w-6 text-blue-400" />
                </div>
                <h3 className="font-work-sans font-semibold text-slate-100 mb-2">{competency.title}</h3>
                <p className="font-open-sans text-sm text-slate-300 leading-relaxed">{competency.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="font-work-sans text-lg font-semibold text-slate-100 mb-4">Education</h3>
            <div className="space-y-2">
              <p className="font-open-sans text-slate-100 font-medium">Computer Science</p>
              <p className="font-open-sans text-sm text-slate-300">Universidad Nacional de Córdoba | 1999 - 2008</p>
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h3 className="font-work-sans text-lg font-semibold text-slate-100 mb-4">Languages</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-open-sans text-slate-100">Spanish</span>
                <span className="font-open-sans text-sm text-slate-300">Native</span>
              </div>
              <div className="flex justify-between">
                <span className="font-open-sans text-slate-100">English</span>
                <span className="font-open-sans text-sm text-slate-300">Native</span>
              </div>
              <div className="flex justify-between">
                <span className="font-open-sans text-slate-100">Italian</span>
                <span className="font-open-sans text-sm text-slate-300">Limited Working</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-8 border border-slate-700 mb-8">
          <h3 className="font-work-sans text-xl font-semibold text-slate-100 mb-6 text-center">
            Technical Skills & Expertise
          </h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {skills.map((skill, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 font-open-sans border-blue-500/20"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg p-8 border border-slate-700">
          <h3 className="font-work-sans text-xl font-semibold text-slate-100 mb-6 text-center">Certifications</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Google Cloud Professional Cloud Architect",
              "Google Cloud Professional Agentic Architect",
              "Claude Certified Architect – Professional (Anthropic)",
              "AWS Certified AI Business Strategist",
              "NVIDIA Certified Professional: Agentic AI",
              "Project Management Professional (PMP)",
            ].map((cert, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span className="font-open-sans text-sm text-slate-200">{cert}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center">
            <a
              href={CREDLY_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-open-sans text-sm text-blue-400 hover:text-blue-300 underline transition-colors duration-200"
            >
              View all badges on Credly
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
