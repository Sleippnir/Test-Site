import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Linkedin, Github, Calendar } from "lucide-react"

export function ContactSection() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "pantalone.marco@gmail.com",
      href: "mailto:pantalone.marco@gmail.com",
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
      href: "#",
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
      href: "#",
    },
    {
      icon: Calendar,
      label: "Schedule Meeting",
      href: "#",
    },
  ]

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-work-sans text-3xl sm:text-4xl font-bold text-foreground mb-4">Let's Connect</h2>
          <p className="font-open-sans text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm always interested in discussing new opportunities, sharing insights about technical program management,
            AI implementation, or exploring how we can work together to drive meaningful digital transformation results.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="font-work-sans text-xl font-semibold text-foreground mb-6">Get in Touch</h3>
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-open-sans text-sm text-muted-foreground">{item.label}</div>
                      <a
                        href={item.href}
                        className="font-open-sans text-foreground hover:text-accent transition-colors"
                      >
                        {item.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-work-sans text-xl font-semibold text-foreground mb-6">Connect Online</h3>
              <div className="flex space-x-4">
                {socialLinks.map((link, index) => (
                  <Button key={index} variant="outline" size="sm" className="font-open-sans bg-transparent" asChild>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      <link.icon className="h-4 w-4 mr-2" />
                      {link.label}
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="font-work-sans text-xl text-foreground">Send a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-open-sans text-sm font-medium text-foreground mb-2 block">First Name</label>
                  <Input placeholder="John" className="font-open-sans" />
                </div>
                <div>
                  <label className="font-open-sans text-sm font-medium text-foreground mb-2 block">Last Name</label>
                  <Input placeholder="Doe" className="font-open-sans" />
                </div>
              </div>
              <div>
                <label className="font-open-sans text-sm font-medium text-foreground mb-2 block">Email</label>
                <Input type="email" placeholder="john.doe@example.com" className="font-open-sans" />
              </div>
              <div>
                <label className="font-open-sans text-sm font-medium text-foreground mb-2 block">Subject</label>
                <Input placeholder="Let's discuss a potential collaboration" className="font-open-sans" />
              </div>
              <div>
                <label className="font-open-sans text-sm font-medium text-foreground mb-2 block">Message</label>
                <Textarea
                  placeholder="Tell me about your project or opportunity..."
                  className="font-open-sans min-h-[120px]"
                />
              </div>
              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-open-sans font-medium">
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-border text-center">
          <p className="font-open-sans text-muted-foreground">
            © 2024 Marco Pantalone. Built with passion for technical program management excellence.
          </p>
        </div>
      </div>
    </section>
  )
}
