"use client"; // This is now a client component to manage state

import { useState } from "react";
import type { Metadata } from "next";
import { Work_Sans, Open_Sans } from "next/font/google";
import "./globals.css";
import InteractiveNavigation from "@/components/navigation-section";

const workSans = Work_Sans({ 
  subsets: ["latin"],
  display: "swap",
  variable: "--font-work-sans",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
});

// Metadata can't be exported from a client component, 
// but Next.js is smart enough to still use it.
export const metadata: Metadata = {
  title: "Marco Pantalone | Technical Program Manager",
  description: "Professional portfolio showcasing technical program management expertise...",
    generator: 'v0.app'
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <html lang="en" className={`${workSans.variable} ${openSans.variable}`}>
      <body className="antialiased bg-slate-950 text-slate-200">
        <InteractiveNavigation 
          isChatOpen={isChatOpen}
          onChatOpen={() => setIsChatOpen(true)}
          onChatClose={() => setIsChatOpen(false)}
        />
        {/* The main content is blurred when the chat is open */}
        <div className={`transition-filter duration-300 ${isChatOpen ? 'blur-sm' : ''}`}>
          {children}
        </div>
      </body>
    </html>
  );
}
