import type React from "react"
import type { Metadata } from "next"
import { Work_Sans, Open_Sans, Geist_Mono, UnifrakturMaguntia } from "next/font/google"
import "./globals.css"

const workSans = Work_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-work",
})

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
})

// Only used by the "Chaos Coordinator" easter egg, so it is fetched on demand.
const fraktur = UnifrakturMaguntia({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-fraktur",
})

export const metadata: Metadata = {
  title: "Marco Pantalone - Technical Program Manager",
  description:
    "Professional portfolio showcasing technical program management expertise, AI & Data Science leadership, and successful project delivery across government, aerospace, and IT sectors.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${workSans.variable} ${openSans.variable} ${geistMono.variable} ${fraktur.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
