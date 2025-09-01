"use client"; // This is now a client component to manage state

import { useState } from "react";
import type { Metadata } from "next";
// Corrected the import path to be relative
import InteractiveNavigation from "../components/navigation-section";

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
    // Removed the font variables from the className
    <html lang="en">
      <head>
        {/* Added direct Google Font imports as a workaround for the build environment */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Work+Sans:wght@700&display=swap" rel="stylesheet" />
        <style>{`
          /* Define font classes to match the component's usage */
          body {
            font-family: 'Open Sans', sans-serif;
          }
          .font-work-sans {
            font-family: 'Work Sans', sans-serif;
          }
          .font-open-sans {
            font-family: 'Open Sans', sans-serif;
          }
        `}</style>
      </head>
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


import './globals.css'