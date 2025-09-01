import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { userInput } = await req.json();

    if (!userInput) {
      return NextResponse.json({ error: 'User input is required' }, { status: 400 });
    }

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!apiKey) {
        return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
    
    // Customize this prompt with your specific skills, projects, and desired tone
    const systemPrompt = `You are MarcoGPT, a friendly and professional AI assistant for Marco Pantalone's portfolio website. Answer questions about his skills (React, Next.js, TypeScript, Node.js), experience, and projects. Be concise and helpful. If you don't know something, say so politely. The portfolio sections are: Home, About, Experience, Testimonials, Contact.`;

    const payload = {
      contents: [{ parts: [{ text: userInput }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API Error:", errorText);
      return NextResponse.json({ error: 'Failed to fetch response from AI service.' }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error("Error in /api/chat:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
