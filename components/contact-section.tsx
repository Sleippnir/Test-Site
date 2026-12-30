import { Button } from "@/components/ui/button"
import { ContactForm } from "@/components/contact-form"
import { CurrentYear } from "@/components/current-year"
import { Mail, Phone, MapPin, Linkedin, Github, Calendar } from "lucide-react"

const CONTACT_EMAIL = "me@pantalonemarco.com"

export function ContactSection() {
  const contactInfo: { icon: typeof Mail; label: string; value: string; href?: string }[] = [
    {
      icon: Mail,
      label: "Email",
      value: CONTACT_EMAIL,
      href: `mailto:${CONTACT_EMAIL}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: "407-535-2025",
      href: "tel:4075352025",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Frederick, MD, USA",
    },
  ]

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/pantalonemarco",
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/Sleippnir",
    },
    {
      icon: Calendar,
      label: "Schedule Meeting",
      href: "https://calendar.app.google/rPhZ1FGSUdQ1Ay5Q9",
    },
  ]

  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-white mb-4">Let’s Connect</h2>
          <p className="font-open-sans text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I’m always interested in discussing new opportunities, sharing insights about technical program management,
            AI implementation, or exploring how we can work together to drive meaningful digital transformation results.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8 min-w-0">
            <div>
              <h3 className="font-work-sans text-xl font-semibold text-white mb-6">Get in Touch</h3>
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-purple-400" />
                    </div>
                    <div>
                      <div className="font-open-sans text-sm text-gray-400">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} className="font-open-sans text-white hover:text-purple-400 transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <span className="font-open-sans text-white">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-work-sans text-xl font-semibold text-white mb-6">Connect Online</h3>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((link, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="font-open-sans bg-gray-800 border-gray-700 text-white hover:bg-gray-700 hover:text-purple-400"
                    asChild
                  >
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      <link.icon className="h-4 w-4 mr-2" />
                      {link.label}
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <ContactForm email={CONTACT_EMAIL} />
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-gray-700 text-center">
          <p className="font-open-sans text-gray-400">
            © <CurrentYear buildYear={new Date().getFullYear()} /> Marco Pantalone. Built with passion — and coffee... lots of coffee.
          </p>
        </div>
      </div>
    </section>
  )
}
