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
        "I’ve always had a genuine interest in ML, but I’d be lying if I said I saw the rise of LLMs coming. As my kids became more independent, I decided to dive in. Lacking formal AI program management experience, I spent five months studying the landscape before joining the team at Anyone AI. It was a paradoxically familiar feeling: a completely new context again. But I had a career's worth of experience connecting the dots between technology and people. I found new team dynamics and new types of projects, but by now I could draw from all my previous roles to tackle mentorship and challenges with a confident smile. I'll let the recent testimonials speak for themselves, as my focus was simply on doing what the team needed. Now, I'm ready for the next challenge.",
      achievements: [
        "Accelerated the ELT pipeline development lifecycle by 30% from end to end.",
        "Enabled a strategic overhaul of a distribution network by delivering a new analytics system.",
        "Increased engineer retention and cut onboarding time by 50% through direct mentorship.",
      ],
      technologies: ["Python", "AWS", "Docker", "Data Science", "XGBoost", "LightGBM", "SQL", "SQLite"],
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/anyone%20ai.jpg-DS1cPfe4BD5Imqw3W2BEHPAzxYx5sn.jpeg",
      link: "https://chatgpt.com/g/g-6866ea704d3c81918bdc1a872ยานfab00-anyone-ai-sprint-02-tutor-cyber-joao",
    },
    {
      title: "Digital Transformation for Education",
      company: "Ministry of Human Capital, Argentina",
      duration: "July 2017 - January 2025",
      teamSize: "Hybrid teams",
      budget: "$500K+ secured",
      description:
        "Parenthood and the need for more flexibility led me to 'scale back' (or so I thought) and take a fully remote position with the Ministry of Human Capital in my home country. By now, I was more seasoned, so the redefined stakes and challenges were less of a surprise. Managing long-term projects in an inherently unstable economy made budgeting and logistics a true exercise in ingenuity, requiring near-oracular levels of forecasting and risk management. Influencing principals and directors at over 20 institutions to join the initiative, all while holding no formal power, was demanding. But seeing the results of that change directly impact students was by far the most satisfying part of any program I've led. My other endeavors certainly changed lives, but here, instead of just proudly overachieving on KPIs, I got to see the human results first-hand and be thanked by the people we were helping.",
      achievements: [
        "Achieved 95% on-time, on-budget project delivery via a new governance framework.",
        "Cut procurement costs by 15% and inventory spoilage by 25% by directing the supply chain.",
        "Aligned cross-team dependencies for 15+ concurrent projects through quarterly planning.",
      ],
      technologies: ["Data Analysis", "KPI Tracking", "Stakeholder Management", "Workshop Facilitation"],
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/education-oLAmE6WhmSfBL7aGKnfZn5UQARpAwA.png",
      link: "https://nexos.unc.edu.ar/",
    },
    {
      title: "NASA Remote Sensing & Data Systems",
      company: "Central Florida Remote Sensing Laboratory, USA",
      duration: "January 2013 - January 2017",
      teamSize: "International teams",
      location: "USA",
      description:
        "After a stint managing tech and information architecture for a software company, an opportunity took me to what I thought was a 'small' lab at UCF. Boy, was I wrong. The data was immense, and the stakes were astronomical. That 20-person lab was part of a constellation of brilliant international collaborators. That more decentralized yet still global scope brought new challenges. While I had experience in procurement, moving sensitive equipment between borders and dealing with diverse government institutions was a whole new endeavor, not only in matters of a very particular kind of red tape, but in understanding an industry that wasn't always purely driven by profit. Observing and encouraging people in their academic growth was a surprisingly contrasting dynamic compared to helping colleagues in the private sector. Most importantly, it was my first time working hand-in-hand with people from wonderfully diverse cultures and backgrounds. While I'd collaborated remotely before, I never fully grasped the depth of that diversity until I was there, dealing with their worries, sharing their needs, and, in some cases, forming friendships I'll cherish for life.",
      achievements: [
        "Orchestrated global logistics for $5M+ in sensitive satellite components, ensuring zero delays.",
        "Spearheaded infrastructure upgrades that doubled the lab's research capacity.",
        "Delivered all project milestones on time and 5% under budget.",
      ],
      technologies: ["Satellite Simulation", "Data Processing", "Infrastructure", "Project Management"],
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hirad-ANjXTpPOWvxHfElsBb7D1FVGls1m4V.avif",
      link: "https://airbornescience.nasa.gov/instrument/Hurricane_Imaging_Radiometer",
    },
    {
      title: "Global Data Protection & Storage in the Pharmaceutical Industry",
      company: "IBM Argentina",
      duration: "April 2009 - May 2012",
      teamSize: "Global teams",
      location: "Argentina",
      description:
        "This was my first time in charge of a truly massive system—one that, I confess, I didn't fully understand at the time. The program's goal was to consolidate diverse global sites into a unified platform, something that had never been done at this scale in the field. When I arrived, and for some time after, everything felt constantly on the verge of going belly-up. It was also my first encounter with global procurement, and I saw how quickly silos formed between teams. I didn't have a name for it back then, but I instinctively worked to break them down, noticing that teams perform best when they understand each other's needs instead of 'othering' them. Something broke and I learned something new almost every day. It was so much fun.",
      achievements: [
        "Established 'fire-and-forget' reliability for on-time, on-budget hardware procurement.",
        "Led ServiceNow migration, achieving 95% adoption and 25% faster ticket resolution.",
        "Headed a unification program that cut deployment cycles by 50% and reduced defects.",
      ],
      technologies: ["Data Protection", "Global Compliance", "Disaster Recovery", "Procurement"],
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/robot%20library%20ibm.jpg-vzBzCqmxX6zHd9gsyirXHXLGZ0QUWz.jpeg",
      link: "https://www.youtube.com/watch?v=3Yh9OddmgS0",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-slate-100 mb-4">Professional Experience</h2>
          <p className="font-open-sans text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            This is not a section for KPMs and ROIs (ok, I migth use them a little as a TL;DR, but not the purpose). This is the human side of my professional experience, if you happen to want to know me better. After all, the most immeasurable impact of my carrer was the one it had on myself.
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <Card
              key={`project-${index}`}
              className="overflow-hidden bg-slate-900 border-slate-700 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
            >
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative h-64 lg:h-auto">
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </a>
                  ) : (
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="p-8">
                  <CardHeader className="p-0 mb-6">
                    <CardTitle className="font-work-sans text-2xl text-slate-100 mb-3">{project.title}</CardTitle>
                    <p className="font-open-sans text-blue-400 font-medium mb-3">{project.company}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                        <Calendar className="w-3 h-3 mr-1" />
                        {project.duration}
                      </Badge>
                      <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                        <Users className="w-3 h-3 mr-1" />
                        {project.teamSize}
                      </Badge>
                      {project.budget && (
                        <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                          <DollarSign className="w-3 h-3 mr-1" />
                          {project.budget}
                        </Badge>
                      )}
                      {project.location && (
                        <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                          <MapPin className="w-3 h-3 mr-1" />
                          {project.location}
                        </Badge>
                      )}
                    </div>
                    <p className="font-open-sans text-slate-300 leading-relaxed">{project.description}</p>
                  </CardHeader>

                  <CardContent className="p-0">
                    <div className="mb-6">
                      <h4 className="font-work-sans font-semibold text-slate-100 mb-3">Key Achievements</h4>
                      <ul className="space-y-2">
                        {project.achievements.map((achievement, idx) => (
                          <li
                            key={`achievement-${index}-${idx}`}
                            className="font-open-sans text-sm text-slate-300 flex items-start"
                          >
                            <span className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-work-sans font-semibold text-slate-100 mb-3">Technologies & Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <Badge
                            key={`tech-${index}-${idx}`}
                            variant="outline"
                            className="font-open-sans text-xs text-slate-200 border-slate-600 hover:border-blue-400"
                          >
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
