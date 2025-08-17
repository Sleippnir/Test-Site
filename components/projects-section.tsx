import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, DollarSign, MapPin } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "AI & Data Science Program Leadership",
      company: "Anyone AI",
      duration: "May 2025 - Present",
      teamSize: "Junior contributors",
      location: "Remote",
      description:
        "Leading technical program for AI and data science initiatives, architecting CNN-based vehicle recognition models and supervised learning ensembles for credit risk analysis.",
      achievements: [
        "Deployed CNN-based vehicle recognition model as scalable AWS API with 82% accuracy",
        "Implemented supervised learning ensembles (DecisionTree, XGBoost, LightGBM) for 350,000+ transactions",
        "Achieved ROC AUC > 0.77 for credit risk segmentation",
        "Engineered full ELT pipeline for e-commerce revenue analytics",
        "Mentored junior contributors through end-to-end ML project lifecycles",
      ],
      technologies: ["Python", "AWS", "Docker", "CNN", "XGBoost", "LightGBM", "SQL", "SQLite"],
      image: "/placeholder.svg?height=300&width=500&text=AI+Data+Science",
    },
    {
      title: "Digital Transformation for Education",
      company: "Ministry of Human Capital, Argentina",
      duration: "July 2017 - January 2025",
      teamSize: "Hybrid teams",
      budget: "$500K+ secured",
      description:
        "Directed education-focused digital transformation program, improving transition outcomes for 15,000+ students and increasing first-year university enrollment by 10%.",
      achievements: [
        "Improved transition outcomes for 15,000+ students",
        "Increased first-year university enrollment by 10%",
        "Achieved 95% satisfaction rate among students and educators",
        "Reduced student dropout rates by 20% through data-informed enhancements",
        "Managed stakeholder engagement with 20+ educational institutions",
        "Facilitated 50+ workshops to align goals and secure funding",
      ],
      technologies: ["Data Analysis", "KPI Tracking", "Stakeholder Management", "Workshop Facilitation"],
      image: "/placeholder.svg?height=300&width=500&text=Education+Transformation",
    },
    {
      title: "NASA Remote Sensing & Data Systems",
      company: "Central Florida Remote Sensing Laboratory, USA",
      duration: "January 2013 - January 2017",
      teamSize: "International teams",
      location: "USA",
      description:
        "Spearheaded technical infrastructure upgrades supporting satellite simulation and data processing, managing NASA-awarded project resources.",
      achievements: [
        "Improved system performance and reduced timelines by 25%",
        "Enhanced data workflows by 25% through KPI implementation",
        "Accelerated decision-making processes across teams",
        "Ensured on-time, within-budget delivery of NASA projects",
        "Managed international teams effectively",
      ],
      technologies: ["Satellite Simulation", "Data Processing", "Infrastructure", "Project Management"],
      image: "/placeholder.svg?height=300&width=500&text=NASA+Remote+Sensing",
    },
    {
      title: "Global Data Protection & Storage",
      company: "IBM Argentina",
      duration: "April 2009 - May 2012",
      teamSize: "Global teams",
      location: "Argentina",
      description:
        "Managed global data protection initiatives, maintaining high system availability and optimizing disaster recovery processes.",
      achievements: [
        "Maintained 99.9% system availability",
        "Reduced technical debt by 40% through migration projects",
        "Improved ticket resolution time by 25% with ServiceNow",
        "Optimized disaster recovery processes globally",
        "Led standardization projects across regions",
      ],
      technologies: ["Data Protection", "ServiceNow", "Disaster Recovery", "System Migration"],
      image: "/placeholder.svg?height=300&width=500&text=IBM+Data+Protection",
    },
  ]

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Professional Experience
          </h2>
          <p className="font-open-sans text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            15+ years of technical program management across government, aerospace, and IT sectors, delivering complex
            initiatives that drive organizational transformation and measurable business impact.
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
                    <p className="font-open-sans text-accent font-medium mb-3">{project.company}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="secondary" className="bg-accent/10 text-accent">
                        <Calendar className="w-3 h-3 mr-1" />
                        {project.duration}
                      </Badge>
                      <Badge variant="secondary" className="bg-accent/10 text-accent">
                        <Users className="w-3 h-3 mr-1" />
                        {project.teamSize}
                      </Badge>
                      {project.budget && (
                        <Badge variant="secondary" className="bg-accent/10 text-accent">
                          <DollarSign className="w-3 h-3 mr-1" />
                          {project.budget}
                        </Badge>
                      )}
                      {project.location && (
                        <Badge variant="secondary" className="bg-accent/10 text-accent">
                          <MapPin className="w-3 h-3 mr-1" />
                          {project.location}
                        </Badge>
                      )}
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
                      <h4 className="font-work-sans font-semibold text-foreground mb-3">Technologies & Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <Badge key={idx} variant="outline" className="font-open-sans text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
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
