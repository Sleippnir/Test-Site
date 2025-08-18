import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Target, Lightbulb, TrendingUp } from "lucide-react"

export function AboutSection() {
  const skills = [
    "Technical Program Management",
    "AI & Data Science",
    "Agile Methodologies",
    "Cloud Solutions (AWS)",
    "Data Analysis",
    "Risk Management",
    "Infrastructure Modernization",
    "Cross-functional Leadership",
    "KPI Development",
    "Machine Learning",
    "Docker & Containerization",
    "Stakeholder Management",
    "Budget Management",
    "Team Development",
    "Process Optimization",
  ]

  const competencies = [
    {
      icon: Users,
      title: "Cross-functional Leadership",
      description:
        "Led hybrid teams across government, aerospace, and IT sectors, managing international teams and driving digital transformation for 15,000+ students.",
    },
    {
      icon: Target,
      title: "Technical Excellence",
      description:
        "Architected CNN-based vehicle recognition models and supervised learning ensembles, achieving 82% accuracy and ROC AUC > 0.77 on real-world data.",
    },
    {
      icon: Lightbulb,
      title: "Innovation & AI Adoption",
      description:
        "Spearheaded AI and data science initiatives, implementing scalable AWS APIs and full ELT pipelines for e-commerce revenue analytics.",
    },
    {
      icon: TrendingUp,
      title: "Measurable Impact",
      description:
        "Delivered 95% satisfaction rates, reduced dropout rates by 20%, improved system performance by 25%, and secured $500K+ in funding.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-slate-100 mb-4">About Me</h2>
          <p className="font-open-sans text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            {
              "I’m the solution to your problem. If you’re here, you’ve either read my CV… or taken a spectacular wrong turn. In the first case, I’m confident I can help. Yes, even if I have no idea who you are. My point still stands. Worst case? We have a great conversation. In the second case, don't worry. "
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
              <p className="font-open-sans text-slate-100 font-medium">Master's Degree in Computer Science</p>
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
              "Project Management Professional (PMP)",
              "Generative AI: Introduction and Applications",
              "Generative AI for Project Managers",
              "Strategic Project Risk Management",
              "Risk Response and Reporting Effectively",
            ].map((cert, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span className="font-open-sans text-sm text-slate-200">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
