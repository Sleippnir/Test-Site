import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Target, Lightbulb, TrendingUp } from "lucide-react"

export function AboutSection() {
  const skills = [
    "Program Management",
    "Agile/Scrum",
    "Strategic Planning",
    "Cross-functional Leadership",
    "Risk Management",
    "Stakeholder Management",
    "Process Optimization",
    "Data Analysis",
    "Budget Management",
    "Change Management",
    "Team Development",
    "Product Strategy",
  ]

  const competencies = [
    {
      icon: Users,
      title: "Leadership Excellence",
      description:
        "Led teams of 20+ across engineering, design, and product to deliver complex initiatives on time and under budget.",
    },
    {
      icon: Target,
      title: "Strategic Execution",
      description:
        "Transformed high-level business objectives into actionable roadmaps, achieving 95% on-time delivery rate.",
    },
    {
      icon: Lightbulb,
      title: "Innovation Driver",
      description:
        "Championed process improvements that reduced project delivery time by 30% and increased team productivity.",
    },
    {
      icon: TrendingUp,
      title: "Results Focused",
      description:
        "Delivered $50M+ in program value through efficient resource allocation and risk mitigation strategies.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-foreground mb-4">About Me</h2>
          <p className="font-open-sans text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm passionate about bridging the gap between strategy and execution, turning ambitious visions into
            tangible outcomes through collaborative leadership and systematic program management.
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

        <div className="bg-background rounded-lg p-8 border border-border">
          <h3 className="font-work-sans text-xl font-semibold text-foreground mb-6 text-center">
            Core Skills & Expertise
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
      </div>
    </section>
  )
}
