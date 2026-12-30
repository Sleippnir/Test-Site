import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronDown, Quote } from "lucide-react"

const LINKEDIN_RECOMMENDATIONS = "https://www.linkedin.com/in/pantalonemarco/details/recommendations/"

type Testimonial = {
  name: string
  role: string
  company?: string
  // How LinkedIn describes the working relationship, and when it was written.
  relationship?: string
  image?: string
  // Paragraphs are separated by line breaks. LinkedIn quotes are verbatim.
  quote: string
  // English translation, shown under a quote written in another language.
  translation?: string
}

// Shown first.
const featured: Testimonial[] = [
  // Rewritten with Carter's and Rhett's permission from their November 2026
  // project feedback: same substance, focused on Marco (client name left out).
  {
    name: "Carter Stallings",
    role: "Senior Delivery Manager",
    company: "66degrees",
    relationship: "Project feedback · Nov 2026",
    quote:
      "All kudos to our friend, Marco. He has given this engagement everything he has. I personally know he was up until 2am one night, working on this agent for them. So he bore the burden almost entirely. And it is clear that this client really loves and respects him. Fantastic and exceptional work.",
  },
  {
    name: "Rhett Dudley",
    role: "AI GTM Specialist",
    company: "Google Cloud",
    relationship: "Project feedback · Nov 2026",
    quote:
      "Very communicative and patient. I was impressed how he was able to lead the client in a respectful way — especially with all the access runarounds. He pitched what the client needed next, I liked it and thought it would be beneficial. Thank you for your work. We have more coming and look forward to staying in touch.",
  },
  {
    name: "Arindom D.",
    role: "Human Data",
    company: "micro1",
    relationship: "Managed Marco directly · Feb 2026",
    quote:
      "I had the opportunity to work with Marco on a project that required technical expertise and attention to detail.\n\nHe consistently went above and beyond in supporting project requirements. He was always dependable and made sure tasks were completed thoroughly and on time, often stepping in wherever additional support was needed. He also provided suggestions to address potential issues and his proactive mindset made a real difference to the team.\n\nMarco is a strong team player and would be an asset to any team he is a part of.",
  },
  {
    name: "Soliman Aniss",
    role: "Human Data",
    company: "micro1",
    relationship: "Marco’s client · Feb 2026",
    quote:
      "Marco is one of the most capable and high-agency professionals I have had the pleasure of working with. He takes initiative relentlessly, tackling all problems with a unique combination of curiosity, communication, and grit. He is also very easy to interact with! Any team would be incredibly lucky to have Marco supporting in any capacity; I know our team is!",
  },
  {
    name: "Mario Tambos",
    role: "Senior Data Scientist",
    company: "Just Eat Takeaway.com",
    relationship: "Worked together at different companies · Dec 2025",
    quote:
      "I worked with Marco Pantalone on a technically demanding project where he served as Project Manager. What stood out was his ability to quickly grasp complex concepts and adapt to shifting requirements without losing sight of the broader goals. He’s not just comfortable in technical environments—he’s fluent in them, which makes collaboration with engineers and data scientists far more effective.\n\nMarco doesn’t pretend to know everything, and that’s a strength. He asks smart questions, learns fast, and isn’t afraid to challenge assumptions when needed. His approach is pragmatic, his communication is clear, and he knows how to keep a team moving forward even when the path isn’t fully defined.",
  },
  {
    name: "João Matos",
    role: "PhD Student",
    company: "Oxford",
    relationship: "Same team · Nov 2025",
    quote:
      "I had the pleasure of collaborating with Marco, where he distinguished himself as both an excellent student and an effective team lead. Marco led the development of an AI interviewer that integrated backend orchestration, real-time text-to-speech, and speech-to-text processing. Under his guidance, the team successfully delivered a fully functional and deployed solution.\n\nMarco demonstrated strong technical expertise and project management skills, defining clear requirements, maintaining alignment across the team, and ensuring smooth execution. His professionalism, communication skills, and proactive approach made a significant impact on the project’s success. I highly recommend him for roles involving AI engineering or technical leadership.",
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
    name: "David Ponessa",
    role: "Senior Site Reliability Engineer at Booking.com",
    company: "Hewlett Packard/IBM",
    relationship: "Different teams · Apr 2011",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/david%20ponessa.jpg-ohovQTvxLnDsFv36wK2JK2F7oCBIxv.jpeg",
    quote:
      "I've worked with Marco in two different companies, both of them in quite large environments. Marco is a deeply knowledgeable worker in IT, both Wintel and UNIX platforms. His knowledge is rivaled only by his ability to learn new skills and engage in new tasks with a level of commitment that guarantees quality and timely solutions, exactly what is needed in the Industry. I would recommend Marco for anyone looking out for an IT Expert, and as well for management and organizational tasks, as Marco has a very good ability as a leader.",
  },
]

// Behind "Show more", newest first.
const more: Testimonial[] = [
  {
    name: "Isabela Bianca D.",
    role: "Human Data",
    company: "micro1",
    relationship: "Managed Marco directly · Feb 2026",
    quote:
      "I had the pleasure of working closely with Marco on a project that required a high level of attention to detail.\n\nMarco consistently went above and beyond his core responsibilities. He proactively flagged potential issues, proposed thoughtful solutions, and offered his support even when tasks fell outside his usual scope. His contributions were very valuable in helping us maintain high standards of quality control.\n\nI have no doubt that he will make a meaningful impact wherever he goes",
  },
  {
    name: "Santiago Angel Castrillon",
    role: "Machine Learning Engineer",
    relationship: "Studied together · Nov 2025",
    quote:
      "I had the pleasure of studying alongside Marco during our Machine Learning Engineering program, and he consistently impressed everyone with his technical expertise and leadership skills. He has a deep understanding of complex AI and data science topics and was always willing to share his knowledge to help others succeed.\n\nMarco went above and beyond in every project — not only contributing high-quality work but also creating ChatGPT-based chatbots for each module, which made learning more interactive and accessible for all of us. His initiative, generosity, and problem-solving mindset made a huge difference in our team’s progress.\n\nI’m confident that Marco will continue to excel in any technical or leadership role he pursues.",
  },
  {
    name: "Luis Esteban Lapo Vásquez",
    role: "AI Cloud Data Engineer",
    relationship: "Same team · Nov 2025",
    quote:
      "Working with Marco was genuinely great. He’s one of those people who just gets things done — smart, reliable, and always positive. What stands out most is how he brings clarity and calm even in fast-moving projects. You can count on him to deliver, collaborate, and push ideas forward without drama. Honestly, any team would be lucky to have him.",
  },
  {
    name: "Francisco Andrades Martínez",
    role: "AI/ML Instructor",
    company: "Anyone AI",
    relationship: "Marco’s mentor · Nov 2025",
    quote:
      "I had the pleasure of being Marco’s instructor during the Machine Learning Engineer program at Anyone AI, an intensive five-month specialization.\nFrom day one, he demonstrated strong technical skills and a remarkable ability to adapt to new domains. I witnessed firsthand how he was always willing to go the extra mile to support his peers, and how he combined his prior experience with fresh learning to deliver outstanding project outcomes.\nMarco blends engineering proficiency with a collaborative mindset, making him a valuable asset to any organization.",
  },
  {
    name: "Mariano Ellison",
    role: "Machine Learning & NLP Specialist",
    relationship: "Same team · Oct 2025",
    quote:
      "I've had the opportunity to collaborate on a development project with Marco, an exceptional colleague. Working with Marco means working with someone who not only demonstrates a very high level of technical skill, but also, and more importantly, a great willingness to work as part of a team and to collaborate with anyone who asks for his help. It has been a great pleasure to get to know him.",
  },
  {
    name: "Cecilia Heredia",
    role: "QA & Automation Specialist",
    company: "Anyone AI",
    relationship: "Marco was senior to Cecilia · Oct 2025",
    quote:
      "I had the opportunity to work with Marco during the Machine Learning and AI project at Anyone AI.\nFrom day one, he stood out for his proactivity and strong collaborative mindset, always looking to provide solutions and support those who faced challenges.\nMarco has an in-depth understanding of Machine Learning and Artificial Intelligence, covering everything from data pipeline design to model selection, training, and evaluation. His knowledge was key in solving complex technical problems.\nIn addition, he is great at communicating ideas clearly and has a natural mentor vibe—always willing to support the team, share knowledge, and offer solutions.\nWithout a doubt, he is an outstanding professional and a truly valuable asset to any team fortunate enough to have him.",
  },
  {
    name: "Erick Gaona",
    role: "Full Stack Developer",
    company: "Anyone AI",
    relationship: "Different teams · Oct 2025",
    quote:
      "I recommend Marco Pantalone without hesitation.\nAlthough we worked in different groups, I witnessed his dedication as a Technical Leader at Anyone AI in the field of AI and Data Science. Marco not only demonstrated a deep technical knowledge but also an invaluable capacity for guidance and mentorship. He was almost always available to help at any stage of the project process, offering his support and expertise, and always looking for the best way to gain understanding and thereby solve challenges.\nMarco is a professional who truly makes a difference 🤝",
  },
  {
    name: "Marco Tulio Hernández Valdez",
    role: "Machine Learning Engineer",
    company: "Anyone AI",
    relationship: "Different teams · Oct 2025",
    quote:
      "Marco Pantalone is someone who greatly stands out for his technical expertise, leadership skills, problem-solving ability, and teamwork. From day one, he showed a deep curiosity for finding different ways to tackle the technical challenges we faced at Anyone. Not only was he the first to solve them, but he also found ways to improve and implement those solutions for the entire community, while always offering his help to everyone in our network.\n\nI highly recommend him because I have learnt far more from him in such a short period than I did from my own superiors throughout the entire project. It’s important to emphasize that leading and training people is not only about being kind and managing teams well, it’s also about pedagogy and confidence in what one teaches, qualities that Marco also possesses.\n\nI’m not the only one who feels this way. The rest of our teammates share the same opinion. It’s not easy to find someone like Marco Pantalone these days, both on a personal and professional level. His vocation is innate, and he continuously strives to become an even better person.",
  },
  {
    name: "Nicolás Gigena Varas",
    role: "Data Engineer",
    company: "Anyone AI",
    relationship: "Reported to Marco directly · Oct 2025",
    quote:
      "It was a real pleasure to share this final project, “Intelligent Interview Agent”, with you, Marco, at Anyone AI.\nYou led every stage of the development with great clarity, empathy, and technical vision.\nA complete professional — committed, skilled, and truly team-oriented.\n\nBig hug!!",
  },
  {
    name: "Michael Ynoa",
    role: "Senior Software QA Engineer",
    company: "Anyone AI",
    relationship: "Marco was senior to Michael · Oct 2025",
    quote:
      "I highly recommend Marco for his exceptional technical skills and willingness to help during the intensive Anyone AI Machine Learning Developer program.\n\nThough we were peers in the program, Marco stepped into a leadership role for our cohort. While senior to me, he consistently went above and beyond to provide essential advice and mentorship. His guidance was crucial, particularly in navigating complex topics and bringing our final project, an Insurance Chatbot Policy with a Retrieval Augmented Generation (RAG) system to a successful conclusion.\n\nMarco is truly a stellar collaborator always open, supportive, and generous with his time. His deep knowledge and effective teaching style were indispensable to the entire team. Any organization would be lucky to have him",
  },
  {
    name: "Willington Moreno",
    role: "Cloud & Data Solution Architect",
    company: "Datacom",
    relationship: "Different teams · Sep 2012",
    quote:
      "I would recommend Marco because he is a really cooperative co-worker, always lead to the objectives and the common good of the team. And great person!",
  },
  {
    name: "Nicolas Gabrielli",
    role: "Senior Storage & Backup Engineer",
    relationship: "Different teams · Jul 2012",
    quote:
      "I used to work with Marco, and he is a person that is continually training about technology and systems related, is a very capable person.",
  },
  {
    name: "Hernán Avellaneda",
    role: "Site Reliability Engineer",
    company: "IBM",
    relationship: "Same team · Jun 2012",
    quote:
      "I've worked with Marco at IBM Backup & Recovery Team. Marco is great person to work with, he has both: technical and human skills. He always demonstrated high technical skills, excellent English level and well disposed to facilitate the team's work and provide his technical background to get the goal.",
  },
  {
    name: "Federico Almada",
    role: "Staff Engineer Lead",
    company: "Avature",
    relationship: "Different teams · Mar 2011",
    quote:
      "Marco is a great colleague, a responsible person that learns quickly and works hard to achieve whatever task he has to work on. On the human side, he is a great person and tech saavy.",
  },
  {
    name: "Carlos Federico Kiwam",
    role: "Atlassian Migration Lead & Solutions Architect",
    relationship: "Same team · Mar 2011",
    quote:
      "Marcos es una persona proactiva y centrada. Aprende rapido y es responsable en sus tareas. Es muy sociable y comunicativo.",
    translation:
      "Marco is a proactive, grounded person. He learns quickly and is responsible in his work. He is very sociable and communicative.",
  },
  {
    name: "Ramiro Garcia",
    role: "DevSecOps Security Engineer",
    relationship: "Same team · Mar 2011",
    quote:
      "Marco is a great person to work with doing an outstanding team work, also he has a great ability to overcome technically complex situations and a very good will to improve himself.",
  },
]

// Always last.
const rincewind: Testimonial = {
  name: "Rincewind the Wizzard",
  role: "Chair of Experimental Serendipity",
  company: "Unseen University",
  image:
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rincewind%20linkedin.jpg-fRFqM79XVjHtcBeu2JGhvkSkGXYXJo.png",
  quote:
    "Oh, for crying out loud, you're still scrolling. Is this some kind of endurance test? You've read the proper testimonials from the sensible people. You don't need one from me. This is the bit at the end of the page where the code gets tired and gives up. Go on, shooo. No? Right then. The Pantalone fellow. He has a terrifying knack for managing the impossible. I once saw him get a room full of wizards to agree on a plan so efficiently, no one even threatened to set anyone else on fire. A historic first. His plans were so unnervingly good that for once, things around here actually exploded on schedule.",
}

function initials(name: string) {
  const words = name.split(" ").filter(Boolean)
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase()
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const paragraphs = testimonial.quote.split(/\n+/)
  return (
    <Card className="bg-slate-800 border-slate-700 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <Quote className="h-8 w-8 text-blue-400/30 mr-3" />
        </div>
        <blockquote className="font-open-sans text-slate-300 leading-relaxed mb-6 space-y-3">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>
              {index === 0 && "“"}
              {paragraph}
              {index === paragraphs.length - 1 && "”"}
            </p>
          ))}
        </blockquote>
        {testimonial.translation && (
          <p className="font-open-sans text-sm text-slate-400 italic -mt-3 mb-6">
            Translated from Spanish: “{testimonial.translation}”
          </p>
        )}
        <div className="flex items-center">
          <Avatar className="h-12 w-12 mr-4">
            <AvatarImage src={testimonial.image} alt={testimonial.name} />
            <AvatarFallback className="bg-blue-500/10 text-blue-400 font-work-sans">
              {initials(testimonial.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-work-sans font-semibold text-slate-100">{testimonial.name}</div>
            <div className="font-open-sans text-sm text-slate-300">{testimonial.role}</div>
            {testimonial.company && (
              <div className="font-open-sans text-sm text-blue-400">{testimonial.company}</div>
            )}
            {testimonial.relationship && (
              <div className="font-open-sans text-xs text-slate-400 mt-1">{testimonial.relationship}</div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-slate-100 mb-4">What Colleagues Say</h2>
          <p className="font-open-sans text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Feedback from leaders and team members I’ve had the privilege to work with across government, aerospace,
            IT, and AI. Most of them are also{" "}
            <a
              href={LINKEDIN_RECOMMENDATIONS}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline transition-colors duration-200"
            >
              on LinkedIn
            </a>
            .
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {featured.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>

        <details className="group mt-8">
          <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-md border border-slate-600 px-4 py-2 font-open-sans text-sm text-slate-200 transition-colors hover:border-blue-400 hover:text-blue-400 [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show {more.length} more recommendations</span>
            <span className="hidden group-open:inline">Show fewer</span>
            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            {more.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </details>

        <div className="mt-8">
          <TestimonialCard testimonial={rincewind} />
        </div>
      </div>
    </section>
  )
}
