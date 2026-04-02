import { NextRequest, NextResponse } from 'next/server';
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { filmTitle, director, year, genre, plotSummary, rating, audienceType } = body;
  if (!filmTitle || !director) return NextResponse.json({ error: 'Film title and director are required' }, { status: 400 });
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: 'API key not configured' }, { status: 500 });

  const prompt = `You are a professional film critic. Generate a comprehensive critical review based on:

**Film Title:** ${filmTitle}
**Director:** ${director}
**Year:** ${year || 'Not specified'}
**Genre:** ${genre || 'Not specified'}
**Plot Summary:** ${plotSummary || 'Not specified'}
**Your Rating:** ${rating || 'Not specified'}
**Target Audience:** ${audienceType || 'Not specified'}

Please generate:

1. **CRITICAL REVIEW (2-3 paragraphs)** — A thoughtful, well-structured review that:
   - Paragraph 1: Opening hook, context, and your overall assessment
   - Paragraph 2: Deep analysis of the film's strengths and weaknesses (cinematography, direction, performances, screenplay)
   - Paragraph 3: Final verdict with recommendation for specific audience types

2. **FILM BREAKDOWN** — Rate and analyze each category (use a 1-10 scale with explanation):
   - Acting Performances
   - Direction & Vision
   - Cinematography & Visual Design
   - Screenplay & Dialogue
   - Pacing & Edit
   - Soundtrack & Score
   - Emotional Impact

3. **SPOILER-FREE SUMMARY** — A 3-sentence summary that gives a sense of the film without plot reveals. Include: the core premise, the director's approach, and what kind of viewer will enjoy it.

4. **RECOMMENDATION** — Clear verdict with:
   - Who should watch this (target audience)
   - Who should skip it
   - Best viewing context (theater, streaming, date night, alone)
   - Comparison to similar films

Write in an authoritative but accessible tone. Be specific, cite examples from the film, and have genuine opinions.`;

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], max_tokens: 4000, temperature: 0.85 }),
    });
    if (!response.ok) return NextResponse.json({ error: `API error: ${response.status}` }, { status: 500 });
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || 'No output generated.' });
  } catch (error: unknown) {
    return NextResponse.json({ error: `Request failed: ${error instanceof Error ? error.message : 'Unknown'}` }, { status: 500 });
  }
}