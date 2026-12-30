"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, DollarSign, MapPin, BrainCircuit, Cloud, type LucideIcon } from "lucide-react"
import { CaseStudyCard, caseStudiesByCompany } from "@/components/case-studies"

type Project = {
  title: string
  company: string
  duration: string
  teamSize: string
  location?: string
  budget?: string
  description: string
  achievements: string[]
  technologies: string[]
  // Banner images, in public/experience as <company>-desktop.webp (2:3, beside
  // the text) and <company>-mobile.webp (4:3, the full-width banner on phones
  // and tablets).
  image?: string
  imageMobile?: string
  // For images whose edges are one flat colour: shows the whole image on that colour at every size.
  fill?: string
  // Shown on a gradient panel when there is no image.
  icon?: LucideIcon
  link?: string
}

export function ProjectsSection() {
  const projects: Project[] = [
    {
      title: "Production GenAI on Google Cloud",
      company: "66degrees",
      duration: "September 2026 - Present",
      teamSize: "Concurrent client programs",
      description:
        "Bridge Partners taught me how to make AI accountable on paper; 66degrees is where I get to prove it in production. As a principal architect at a Google Cloud consulting partner, I lead concurrent client programs across retail technology, distribution, telecom, and data storage, taking each one from requirements to something people actually use. The work I’m proudest of is a Gemini agent that reviews around 150 project milestones a day. Instead of letting the model do everything, I built the guardrails into its structure: tested rules handle the routine cases, Gemini only looks at what they flag, and nothing is written back without the user’s confirmation. It turns out the oldest lesson of my career still holds: the technology is the easy part; trust is what you actually have to build.",
      achievements: [
        "Shipped a production Gemini agent that reviews ~150 milestones a day at ~1,900 tokens per record, versus ~2.1 million for a playbook-only agent.",
        "Led a Teams meeting-summarization build for a large U.S. distributor, then recommended Google’s new native connector over it; approved in two days.",
        "Wrote a multi-vendor AI architecture brief that converted directly into a sale, and started the firm’s AI governance practice.",
      ],
      technologies: ["Gemini Enterprise", "Vertex AI", "Google ADK", "MCP", "Cloud Run", "Model Armor", "Python", "BigQuery"],
      icon: Cloud,
      image: "/experience/66degrees-desktop.webp",
      imageMobile: "/experience/66degrees-mobile.webp",
      fill: "#00061b",
    },
    {
      title: "Enterprise AI Governance & Agent Delivery",
      company: "Bridge Partners",
      duration: "January 2026 - August 2026",
      teamSize: "PM team & client teams",
      location: "Remote",
      description:
        "After years of building AI products from the inside, I joined Bridge Partners to help large organizations answer a harder question: what exactly are we deploying, and who is accountable for it? For a Fortune 20 technology client’s security business, I designed a four-tier framework that separates plain automation from AI-enabled features, assistants, and true agents, built on one principle: agency requires consequence. In parallel, I built an end-to-end methodology for designing and shipping AI agents that held up across nine enterprise platforms, from Copilot Studio and Azure AI Foundry to Amazon Bedrock and Vertex AI. Along the way I led the product-management team and mentored junior consultants. It was the first role where every thread of my career, from governance and infrastructure to people and AI, showed up in the same week.",
      achievements: [
        "Designed a four-tier AI classification framework mapping 30+ AI capabilities by tier, identity class, and threat surface.",
        "Built an AI agent delivery methodology from scratch: a 15-section design template, six intake forms, and adapters for nine platforms.",
        "Led the product-management team, provided the performance input behind its reviews, and mentored junior consultants.",
      ],
      technologies: [
        "Azure AI Foundry",
        "Copilot Studio",
        "Amazon Bedrock",
        "Vertex AI",
        "Google ADK",
        "LangGraph",
        "AI Governance",
      ],
      icon: BrainCircuit,
      image: "/experience/bridge-partners-desktop.webp",
      imageMobile: "/experience/bridge-partners-mobile.webp",
    },
    {
      title: "AI & Data Science Program Leadership",
      company: "Anyone AI",
      duration: "May 2025 - November 2025",
      teamSize: "Junior contributors",
      location: "Remote",
      description:
        "I’ve always had a genuine interest in ML, but I’d be lying if I said I saw the rise of LLMs coming. As my kids became more independent, I decided to dive in. Lacking formal AI program management experience, I spent five months studying the landscape before joining the team at Anyone AI. It was a paradoxically familiar feeling: a completely new context again. But I had a career's worth of experience connecting the dots between technology and people. I found new team dynamics and new types of projects, but by now I could draw from all my previous roles to tackle mentorship and challenges with a confident smile. I'll let the recent testimonials speak for themselves, as my focus was simply on doing what the team needed. It turned out to be the launchpad for everything that came next.",
      achievements: [
        "Accelerated the ELT pipeline development lifecycle by 30% from end to end.",
        "Enabled a strategic overhaul of a distribution network by delivering a new analytics system.",
        "Increased engineer retention and cut onboarding time by 50% through direct mentorship.",
      ],
      technologies: ["Python", "AWS", "Docker", "Data Science", "XGBoost", "LightGBM", "SQL", "SQLite"],
      image: "/experience/anyone-ai-desktop.webp",
      imageMobile: "/experience/anyone-ai-mobile.webp",
      link: "https://chatgpt.com/g/g-6866ea704d3c81918bdc1a87274fab00-anyone-ai-sprint-02-tutor-cyber-joao",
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
      image: "/experience/ministry-human-capital-desktop.webp",
      imageMobile: "/experience/ministry-human-capital-mobile.webp",
      link: "https://nexos.unc.edu.ar/",
    },
    {
      title: "NASA Remote Sensing & Data Systems",
      company: "Central Florida Remote Sensing Laboratory, USA",
      duration: "January 2013 - January 2017",
      teamSize: "International teams",
      location: "USA",
      description:
        "After a stint managing tech and information architecture for a software company, an opportunity took me to what I thought was a 'small' lab at UCF. Boy, was I wrong. The data was immense, and the stakes were astronomical. That 20-person lab was part of a constellation of brilliant international collaborators. That more decentralized yet still global scope brought new challenges. While I had experience in procurement, moving sensitive equipment across borders and dealing with diverse government institutions was a whole new endeavor, not only in matters of a very particular kind of red tape, but in understanding an industry that wasn't always purely driven by profit. Observing and encouraging people in their academic growth was a surprisingly contrasting dynamic compared to helping colleagues in the private sector. Most importantly, it was my first time working hand-in-hand with people from wonderfully diverse cultures and backgrounds. While I'd collaborated remotely before, I never fully grasped the depth of that diversity until I was there, dealing with their worries, sharing their needs, and, in some cases, forming friendships I'll cherish for life.",
      achievements: [
        "Orchestrated global logistics for $5M+ in sensitive satellite components, ensuring zero delays.",
        "Spearheaded infrastructure upgrades that doubled the lab's research capacity.",
        "Delivered all project milestones on time and 5% under budget.",
      ],
      technologies: ["Satellite Simulation", "Data Processing", "Infrastructure", "Project Management"],
      image: "/experience/cfrsl-desktop.webp",
      imageMobile: "/experience/cfrsl-mobile.webp",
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
            This is not a section for KPIs and ROIs (OK, I might use them a little as a TL;DR, but that’s not the purpose). This is the human side of my professional experience, if you happen to want to know me better. After all, the most immeasurable impact of my career was the one it had on me.
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <ProjectCard key={`project-${index}`} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

// One Experience card. When the company has case studies, its banner opens
// them under the card instead of linking away, like the other cards' banners.
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const studies = caseStudiesByCompany[project.company]
  const [open, setOpen] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const studiesRef = useRef<HTMLDivElement>(null)
  const bannerRef = useRef<HTMLButtonElement>(null)
  const toggled = useRef(false)
  const studiesId = `case-studies-${index}`

  // After opening, bring the case studies into view; after closing, bring the
  // card back if it has scrolled above the screen.
  useEffect(() => {
    if (!toggled.current) return
    if (open) studiesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    else if (cardRef.current && cardRef.current.getBoundingClientRect().top < 0)
      cardRef.current.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [open])

  const toggle = () => {
    toggled.current = true
    setOpen((value) => !value)
  }

  const panel = (
    <div className="w-full h-full min-h-64 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-blue-500/20 via-slate-900 to-purple-500/20">
      {project.icon ? (
        <project.icon className="h-16 w-16 text-blue-400" aria-hidden="true" />
      ) : (
        <BrainCircuit className="h-16 w-16 text-blue-400" aria-hidden="true" />
      )}
      <span className="font-work-sans text-xl font-semibold text-slate-200">{project.company}</span>
      {studies && (
        <span className="font-open-sans text-sm text-blue-400 group-hover:underline">
          {open ? "Hide the case studies ↑" : "See the case studies ↓"}
        </span>
      )}
    </div>
  )

  // The banner image. The mobile version is used below the two-column layout
  // (lg), where the banner is a full-width strip. With `fill`, the whole image
  // shows on that colour at every size. Otherwise it fills the banner, except
  // on tablets, where the strip is too wide and short to crop well: there the
  // mobile image shows whole, its sides fading into a blurred copy of itself.
  const alt = studies ? project.company : project.title
  const hover = project.link ? "hover:scale-105 transition-transform duration-300" : ""
  const mobileSource = project.imageMobile && <source media="(max-width: 1023px)" srcSet={project.imageMobile} />
  const picture = !project.image ? null : project.fill ? (
    <picture>
      {mobileSource}
      <img src={project.image} alt={alt} className={`h-full w-full object-contain ${hover}`} />
    </picture>
  ) : project.imageMobile ? (
    <>
      <img
        src={project.imageMobile}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 hidden h-full w-full scale-110 object-cover blur-2xl md:block lg:hidden"
      />
      <div className="relative mx-auto h-full w-full md:aspect-[4/3] md:w-auto md:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] lg:aspect-auto lg:w-full lg:[mask-image:none]">
        <picture>
          {mobileSource}
          <img src={project.image} alt={alt} className={`h-full w-full object-cover ${hover}`} />
        </picture>
      </div>
    </>
  ) : (
    <img src={project.image} alt={alt} className={`h-full w-full object-cover ${hover}`} />
  )

  return (
    <Card
      ref={cardRef}
      className="scroll-mt-20 overflow-hidden bg-slate-900 border-slate-700 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
    >
      <div className="grid lg:grid-cols-2 gap-0">
        <div className="relative h-64 overflow-hidden lg:h-auto" style={project.fill ? { backgroundColor: project.fill } : undefined}>
          {studies ? (
            <button
              ref={bannerRef}
              type="button"
              onClick={toggle}
              aria-expanded={open}
              aria-controls={studiesId}
              className="group relative block w-full h-full cursor-pointer"
            >
              {picture ? (
                <>
                  {picture}
                  <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-blue-500/40 bg-slate-950/80 px-4 py-1.5 font-open-sans text-sm text-blue-300 group-hover:underline">
                    {open ? "Hide the case studies ↑" : "See the case studies ↓"}
                  </span>
                </>
              ) : (
                panel
              )}
            </button>
          ) : !picture ? (
            panel
          ) : project.link ? (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
              {picture}
            </a>
          ) : (
            picture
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
              <h4 className="font-work-sans font-semibold text-slate-100 mb-3">Impact</h4>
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

      {studies && (
        <div
          id={studiesId}
          ref={studiesRef}
          hidden={!open}
          className="scroll-mt-20 border-t border-slate-700 bg-slate-950/40 p-3 sm:p-8 space-y-8"
        >
          {studies.map((study) => (
            <CaseStudyCard key={study.title} study={study} />
          ))}
          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                toggle()
                // This button is about to be hidden; keep keyboard focus on the banner.
                bannerRef.current?.focus({ preventScroll: true })
              }}
              aria-controls={studiesId}
              className="font-open-sans text-sm text-blue-400 hover:text-blue-300 underline transition-colors duration-200 cursor-pointer"
            >
              Hide the case studies ↑
            </button>
          </div>
        </div>
      )}
    </Card>
  )
}
