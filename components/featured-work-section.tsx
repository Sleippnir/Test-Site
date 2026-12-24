import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowDown, ArrowRight } from "lucide-react"

type Flow = {
  label?: string
  steps: string[]
  // Index of the step that carries the main idea, drawn in the accent color.
  highlight?: number
}

type CaseStudy = {
  eyebrow: string
  title: string
  context: string
  metrics: { value: string; label: string }[]
  challenge: string
  approach: string[]
  result: string
  flows: Flow[]
  technologies: string[]
  writeUp?: string
}

// Client names, people, fees and internal system names are left out on purpose.
// Figures come from the engagements' own benchmarks and delivery records.
const caseStudies: CaseStudy[] = [
  {
    eyebrow: "66degrees · Gemini Enterprise · 2026",
    title: "An operations agent that keeps the rules in code",
    context: "Retail-technology SaaS company · campaign operations team",
    metrics: [
      { value: "24", label: "playbook rules turned into tested code" },
      { value: "~1,100×", label: "fewer tokens per milestone than a playbook-only agent" },
      { value: "74 s", label: "to evaluate 25 live milestones end to end" },
      { value: "43 / 43", label: "first live changes accepted by the reviewer" },
    ],
    challenge:
      "Two weeks into a four-week pilot, the client traded a simple Q&A assistant for a much harder goal: automating a team’s review of about 150 campaign milestones a day, across Salesforce, Certinia and Snowflake, before Salesforce closed them automatically. The rules weren’t written down anywhere; they lived in a long playbook and in people’s heads.",
    approach: [
      "Turned the team’s practice into 24 testable rules, settling each open question with live data: nine rounds of queries and 30+ fields traced from schema to rule.",
      "Built the agent as a sieve: gates, checks and flags run in Python, and only the milestones the code can’t settle reach Gemini, which can add a protection but never remove one.",
      "Put a chat agent in front so the team simply asks, while code enforces the guardrails: nothing is written until the user confirms, every record is re-read first, and each change runs under that user’s own Salesforce permissions.",
      "Benchmarked it on 100 live milestones against three LLM-only designs. Given only the playbook, a generic agent got 9 of 25 right and used about 1,100 times the tokens.",
    ],
    result:
      "The team started using it the day it was deployed, and in the first live week a reviewer applied 43 of its changes without disagreeing on any. After handover, an analysis of the team’s full bypass history cut model reviews from 65 to 10 per 100 milestones, and run-to-run variation to zero.",
    flows: [
      {
        steps: [
          "Milestone queue",
          "Rules in code: gates, checks, flags",
          "Gemini reviews flagged cases only",
          "Report with reasons",
          "User confirms",
          "Writes as that user",
        ],
        highlight: 1,
      },
    ],
    technologies: [
      "Gemini Enterprise",
      "Google ADK",
      "Vertex AI Agent Runtime",
      "Gemini Flash",
      "Salesforce",
      "Certinia",
      "Snowflake",
      "Python",
    ],
    writeUp: "https://github.com/Sleippnir/enterprise-ai-case-studies/tree/main/milestone-review-agent",
  },
  {
    eyebrow: "66degrees · Gemini Enterprise · 2026",
    title: "Meeting summaries without keeping a single transcript",
    context: "Large U.S. distribution company · enterprise IT and security",
    metrics: [
      { value: "0", label: "transcripts stored in Google Cloud" },
      { value: "7", label: "architecture decision records reviewed by the client’s board" },
      { value: "20 / 20", label: "declined meetings caught once the logic moved into code" },
      { value: "2 days", label: "from recommendation to an approved platform switch" },
    ],
    challenge:
      "The client wanted Teams meetings summarized inside Gemini Enterprise under strict rules: no transcript could be stored in Google Cloud, and every read had to happen with the employee’s own Microsoft permissions.",
    approach: [
      "Designed a Python MCP server on Cloud Run that reads Microsoft Graph as the signed-in user through Entra ID, screens content with Model Armor and persists nothing. Seven architecture decision records took it through the client’s architecture review board.",
      "Proved every capability on a stand-in Microsoft 365 tenant, with synthetic meetings carrying a planted answer key (a code word, a figure and an owner per section), so lost content and invented owners were counted rather than judged.",
      "Moved fragile steps from prompts into code: a script found declined meetings 20 of 20 times after written instructions were ignored, and flagged cut-off recordings so the model stopped guessing who owned an unfinished item.",
    ],
    result:
      "Ten days before the engagement ended, Google shipped native Teams transcript actions. I compared them with the custom server on the same test meetings, found they matched every capability, and recommended switching. The client approved it in two days, and the custom server stays as the fallback. Knowing when to stop building is part of the job.",
    flows: [
      {
        label: "Built first",
        steps: ["Gemini Enterprise", "Custom MCP server on Cloud Run", "Model Armor", "Microsoft Graph, as the user"],
        highlight: 1,
      },
      {
        label: "Switched to",
        steps: ["Gemini Enterprise", "Skill with tested scripts", "Native Microsoft 365 connector, as the user"],
        highlight: 2,
      },
    ],
    technologies: ["Gemini Enterprise", "MCP", "Cloud Run", "Model Armor", "Microsoft Graph", "Entra ID", "Python"],
    writeUp: "https://github.com/Sleippnir/enterprise-ai-case-studies/tree/main/teams-meeting-summaries",
  },
]

function FlowDiagram({ flow }: { flow: Flow }) {
  return (
    <div>
      {flow.label && (
        <div className="font-open-sans text-xs uppercase tracking-wide text-slate-400 mb-2">{flow.label}</div>
      )}
      {/* Vertical until there's room for every step on one row; long labels wrap inside their box. */}
      <ol className="flex flex-col lg:flex-row lg:items-stretch gap-2" aria-label={flow.label ?? "How it works"}>
        {flow.steps.map((step, index) => (
          <li key={step} className="flex flex-col lg:flex-row items-center gap-2 lg:flex-1 lg:min-w-0">
            <span
              className={`w-full lg:flex-1 lg:self-stretch flex items-center justify-center rounded-md border px-3 py-2 text-center font-open-sans text-sm ${
                index === flow.highlight
                  ? "border-blue-400 bg-blue-500/10 text-blue-300"
                  : "border-slate-600 bg-slate-800 text-slate-200"
              }`}
            >
              {step}
            </span>
            {index < flow.steps.length - 1 && (
              <>
                <ArrowDown className="lg:hidden h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                <ArrowRight className="hidden lg:block h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
              </>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Card className="bg-slate-900 border-slate-700 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
      <CardContent className="p-6 sm:p-8 space-y-8">
        <div>
          <p className="font-open-sans text-sm font-medium uppercase tracking-wide text-blue-400 mb-2">{study.eyebrow}</p>
          <h3 className="font-work-sans text-2xl font-semibold text-slate-100 mb-2">{study.title}</h3>
          <p className="font-open-sans text-slate-400">{study.context}</p>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {study.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col rounded-lg border border-slate-700 bg-slate-800/60 p-4">
              {/* The label is the term and the value its definition; CSS order keeps the value on top. */}
              <dt className="order-2 font-open-sans text-sm text-slate-300 mt-1">{metric.label}</dt>
              <dd className="order-1 font-work-sans text-2xl font-bold text-blue-400">{metric.value}</dd>
            </div>
          ))}
        </dl>

        <div className="grid lg:grid-cols-3 gap-8">
          <div>
            <h4 className="font-work-sans font-semibold text-slate-100 mb-3">Challenge</h4>
            <p className="font-open-sans text-sm text-slate-300 leading-relaxed">{study.challenge}</p>
          </div>
          <div>
            <h4 className="font-work-sans font-semibold text-slate-100 mb-3">Approach</h4>
            <ul className="space-y-3">
              {study.approach.map((item) => (
                <li key={item} className="font-open-sans text-sm text-slate-300 leading-relaxed flex items-start">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-work-sans font-semibold text-slate-100 mb-3">Result</h4>
            <p className="font-open-sans text-sm text-slate-300 leading-relaxed">{study.result}</p>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-work-sans font-semibold text-slate-100">How it works</h4>
          {study.flows.map((flow, index) => (
            <FlowDiagram key={flow.label ?? index} flow={flow} />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {study.technologies.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="font-open-sans text-xs text-slate-200 border-slate-600 hover:border-blue-400"
              >
                {tech}
              </Badge>
            ))}
          </div>
          {study.writeUp && (
            <a
              href={study.writeUp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-open-sans text-sm font-medium text-blue-400 hover:text-blue-300 underline transition-colors duration-200"
            >
              Read the full case study →
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export function FeaturedWorkSection() {
  return (
    <section id="work" className="py-20 bg-slate-950 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-slate-100 mb-4">Featured Work</h2>
          <p className="font-open-sans text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            A closer look at recent production AI work: the problem, the design decisions, and what was measured.
            Client names are left out.
          </p>
        </div>

        <div className="space-y-12">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.title} study={study} />
          ))}
        </div>
      </div>
    </section>
  )
}
