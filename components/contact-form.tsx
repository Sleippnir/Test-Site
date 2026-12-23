"use client"

import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const fieldClass = "font-open-sans bg-gray-700 border-gray-600 text-white placeholder-gray-400"
const labelClass = "font-open-sans text-sm font-medium text-white mb-2 block"

// No backend: the form opens the visitor's mail app with the message filled in.
export function ContactForm({ email }: { email: string }) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const field = (name: string) => String(data.get(name) ?? "").trim()

    // "required" accepts a message of only spaces, so check the trimmed text.
    const messageInput = form.elements.namedItem("message") as HTMLTextAreaElement
    if (!field("message")) {
      messageInput.setCustomValidity("Please write a message.")
      messageInput.reportValidity()
      return
    }

    const name = [field("firstName"), field("lastName")].filter(Boolean).join(" ")
    const from = [name, field("email") && `<${field("email")}>`].filter(Boolean).join(" ")
    const subject = field("subject") || "Hello from your portfolio"
    const body = from ? `${field("message")}\n\n— ${from}` : field("message")

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="font-work-sans text-xl text-white">Send a Message</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-first-name" className={labelClass}>
                First Name
              </label>
              <Input id="contact-first-name" name="firstName" autoComplete="given-name" placeholder="Warren" className={fieldClass} />
            </div>
            <div>
              <label htmlFor="contact-last-name" className={labelClass}>
                Last Name
              </label>
              <Input id="contact-last-name" name="lastName" autoComplete="family-name" placeholder="Buffett" className={fieldClass} />
            </div>
          </div>
          <div>
            <label htmlFor="contact-email" className={labelClass}>
              Email
            </label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="warren.buffett@acme.com"
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="contact-subject" className={labelClass}>
              Subject
            </label>
            <Input id="contact-subject" name="subject" placeholder="Let’s discuss a potential collaboration" className={fieldClass} />
          </div>
          <div>
            <label htmlFor="contact-message" className={labelClass}>
              Message
            </label>
            <Textarea
              id="contact-message"
              name="message"
              required
              onInput={(event) => event.currentTarget.setCustomValidity("")}
              placeholder="Tell me about your project or opportunity..."
              className={`${fieldClass} min-h-[120px]`}
            />
          </div>
          <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-open-sans font-medium">
            Send Message
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
