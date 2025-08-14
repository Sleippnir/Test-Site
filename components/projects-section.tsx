import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Calendar, Users, DollarSign } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "Digital Transformation Initiative",
      company: "TechCorp Inc.",
      duration: "18 months",
      teamSize: "25 people",
      budget: "$2.5M",
      description:
        "Led enterprise-wide digital transformation program, migrating legacy systems to cloud infrastructure while maintaining 99.9% uptime during transition.",
      achievements: [
        "Reduced operational costs by 40%",
        "Improved system performance by 60%",
        "Zero security incidents during migration",
        "Delivered 2 months ahead of schedule",
      ],
      technologies: ["AWS", "Kubernetes", "Microservices", "DevOps"],
      image: "/digital-office-transformation.png",
    },
    {
      title: "Product Launch Program",
      company: "InnovateLabs",
      duration: "12 months",
      teamSize: "15 people",
      budget: "$1.2M",
      description:
        "Orchestrated the end-to-end launch of a new SaaS product, coordinating across engineering, marketing, and sales teams to ensure successful market entry.",
      achievements: [
        "Achieved 150% of Q1 sales targets",
        "Onboarded 500+ customers in first 3 months",
        "Maintained 98% customer satisfaction score",
        "Generated $3M ARR within first year",
      ],
      technologies: ["React", "Node.js", "MongoDB", "Agile"],
      image: "/placeholder.svg?height=300&width=500&text=Product+Launch",
    },
    {
      title: "Global Process Optimization",
      company: "MegaCorp Solutions",
      duration: "15 months",
      teamSize: "30 people",
      budget: "$1.8M",
      description:
        "Standardized and optimized business processes across 12 international offices, implementing new workflows and automation tools.",
      achievements: [
        "Reduced process completion time by 45%",
        "Increased team productivity by 35%",
        "Saved $800K annually in operational costs",
        "Improved cross-team collaboration by 50%",
      ],
      technologies: ["Salesforce", "Power BI", "Automation Tools", "Six Sigma"],
      image: "/placeholder.svg?height=300&width=500&text=Process+Optimization",
    },
  ]

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="font-open-sans text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A showcase of complex programs I've successfully delivered, demonstrating strategic thinking,
            cross-functional leadership, and measurable business impact.
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden border-border hover:shadow-xl transition-shadow duration-300">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative h-64 lg:h-auto">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <CardHeader className="p-0 mb-6">
                    <CardTitle className="font-work-sans text-2xl text-foreground mb-3">{project.title}</CardTitle>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="secondary" className="bg-accent/10 text-accent">
                        <Calendar className="w-3 h-3 mr-1" />
                        {project.duration}
                      </Badge>
                      <Badge variant="secondary" className="bg-accent/10 text-accent">
                        <Users className="w-3 h-3 mr-1" />
                        {project.teamSize}
                      </Badge>
                      <Badge variant="secondary" className="bg-accent/10 text-accent">
                        <DollarSign className="w-3 h-3 mr-1" />
                        {project.budget}
                      </Badge>
                    </div>
                    <p className="font-open-sans text-muted-foreground leading-relaxed">{project.description}</p>
                  </CardHeader>

                  <CardContent className="p-0">
                    <div className="mb-6">
                      <h4 className="font-work-sans font-semibold text-foreground mb-3">Key Achievements</h4>
                      <ul className="space-y-2">
                        {project.achievements.map((achievement, idx) => (
                          <li key={idx} className="font-open-sans text-sm text-muted-foreground flex items-start">
                            <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-work-sans font-semibold text-foreground mb-3">
                        Technologies & Methodologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <Badge key={idx} variant="outline" className="font-open-sans text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button variant="outline" className="font-open-sans bg-transparent">
                      View Case Study
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
