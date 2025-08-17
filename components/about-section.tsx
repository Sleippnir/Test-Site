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
    <section id="about" className="py-20 bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-foreground mb-4">About Marco</h2>
          <p className="font-open-sans text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            With a Master's degree in Computer Science and PMP certification, I specialize in bridging technical
            innovation with strategic business outcomes. My experience spans AI implementation, infrastructure
            modernization, and leading multicultural teams to deliver scalable solutions that drive organizational
            transformation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {competencies.map((competency, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <competency.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-work-sans font-semibold text-foreground mb-2">{competency.title}</h3>
                <p className="font-open-sans text-sm text-muted-foreground leading-relaxed">{competency.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-700">
            <h3 className="font-work-sans text-lg font-semibold text-foreground mb-4">Education</h3>
            <div className="space-y-2">
              <p className="font-open-sans text-foreground font-medium">Master's Degree in Computer Science</p>
              <p className="font-open-sans text-sm text-muted-foreground">
                Universidad Nacional de Córdoba | 1999 - 2008
              </p>
            </div>
          </div>

          <div className="bg-gray-900 rounded-lg p-6 border border-gray-700">
            <h3 className="font-work-sans text-lg font-semibold text-foreground mb-4">Languages</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-open-sans text-foreground">Spanish</span>
                <span className="font-open-sans text-sm text-muted-foreground">Native</span>
              </div>
              <div className="flex justify-between">
                <span className="font-open-sans text-foreground">English</span>
                <span className="font-open-sans text-sm text-muted-foreground">Native</span>
              </div>
              <div className="flex justify-between">
                <span className="font-open-sans text-foreground">Italian</span>
                <span className="font-open-sans text-sm text-muted-foreground">Limited Working</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-8 border border-gray-700 mb-8">
          <h3 className="font-work-sans text-xl font-semibold text-foreground mb-6 text-center">
            Technical Skills & Expertise
          </h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {skills.map((skill, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-accent/10 text-accent hover:bg-accent/20 font-open-sans"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-8 border border-gray-700">
          <h3 className="font-work-sans text-xl font-semibold text-foreground mb-6 text-center">Certifications</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Project Management Professional (PMP)",
              "Generative AI: Introduction and Applications",
              "Generative AI for Project Managers",
              "Strategic Project Risk Management",
              "Risk Response and Reporting Effectively",
            ].map((cert, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="font-open-sans text-sm text-foreground">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
