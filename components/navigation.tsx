"use client";

import React, { useState, useEffect, useRef } from 'react';

// --- Type Definitions ---
interface InteractiveNavigationProps {
  isChatOpen: boolean;
  onChatOpen: () => void;
  onChatClose: () => void;
}

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavigationProps {
  onChatOpen: () => void;
}

// --- Icon Components ---
const MenuIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
);
const XIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
);
const SendIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
);

// --- Chat Modal Component ---
function ChatModal({ isOpen, onClose }: ChatModalProps) {
    const [messages, setMessages] = useState([{ sender: 'bot', text: "Hello! I'm MarcoGPT, a digital assistant. How can I help you today?" }]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            setMessages([{ sender: 'bot', text: "Hello! I'm MarcoGPT, a digital assistant. How can I help you today?" }]);
        }
    }, [isOpen]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;
        const userMessage = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        const currentInput = input;
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userInput: currentInput }),
            });
            if (!response.ok) throw new Error("API request failed.");
            const result = await response.json();
            const botText = result.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't process that.";
            setMessages(prev => [...prev, { sender: 'bot', text: botText }]);
        } catch (error) {
            console.error("Error calling chat API:", error);
            setMessages(prev => [...prev, { sender: 'bot', text: "Apologies, an error occurred." }]);
        } finally {
            setIsLoading(false);
        }
    };
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl h-[80vh] flex flex-col shadow-2xl" onClick={e => e.stopPropagation()}>
                <header className="flex items-center justify-between p-4 border-b border-slate-700">
                    <h3 className="font-bold text-lg text-blue-400">MarcoGPT_</h3>
                    <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:bg-slate-800"><XIcon className="w-5 h-5" /></button>
                </header>
                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                           <div className={`rounded-xl px-4 py-2 max-w-[80%] text-white ${msg.sender === 'user' ? 'bg-blue-600' : 'bg-slate-700'}`}><p className="text-sm">{msg.text}</p></div>
                        </div>
                    ))}
                    {isLoading && ( <div className="flex items-end gap-2 justify-start"><div className="rounded-xl px-4 py-2 bg-slate-700"><div className="flex items-center space-x-1"><span className="h-2 w-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span><span className="h-2 w-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span><span className="h-2 w-2 bg-blue-400 rounded-full animate-bounce"></span></div></div></div>)}
                    <div ref={messagesEndRef} />
                </div>
                <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-700 flex items-center gap-2">
                    <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about Marco's skills..." className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" disabled={isLoading}/>
                    <button type="submit" className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-500 disabled:bg-slate-600" disabled={isLoading}><SendIcon className="w-5 h-5" /></button>
                </form>
            </div>
        </div>
    );
}

// --- Navigation Component ---
function Navigation({ onChatOpen }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "testimonials", "contact"];
      const scrollPosition = window.scrollY + 150;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setIsOpen(false);
  };

  const navItems = [{ id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "projects", label: "Experience" }, { id: "testimonials", label: "Testimonials" }, { id: "contact", label: "Contact" }];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-sm border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button onClick={onChatOpen} className="font-work-sans font-bold text-2xl text-blue-400 group flex items-center">
            <span>MarcoGPT</span><span className="bg-blue-400 h-6 w-2.5 ml-1 animate-pulse group-hover:animate-none"></span>
          </button>
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => scrollToSection(item.id)} className={`font-open-sans text-sm transition-colors relative group ${activeSection === item.id ? "text-blue-400 font-semibold" : "text-slate-200 hover:text-blue-300"}`}>
                {item.label}
                <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-blue-400 transform transition-transform ${activeSection === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
              </button>
            ))}
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-md text-slate-300 hover:text-blue-400 hover:bg-slate-800">
              {isOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-slate-800">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <button key={item.id} onClick={() => scrollToSection(item.id)} className={`font-open-sans text-left px-3 py-2 rounded-md text-base ${activeSection === item.id ? "text-blue-400 font-semibold bg-slate-800" : "text-slate-200 hover:text-blue-300 hover:bg-slate-800/50"}`}>{item.label}</button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// --- Main Exportable Component ---
export default function InteractiveNavigation({ isChatOpen, onChatOpen, onChatClose }: InteractiveNavigationProps) {
  return (
    <>
      <Navigation onChatOpen={onChatOpen} />
      <ChatModal isOpen={isChatOpen} onClose={onChatClose} />
    </>
  );
}
