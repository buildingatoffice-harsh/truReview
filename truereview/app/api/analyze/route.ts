import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai';

export async function POST(req: NextRequest) {
  try {
    const { product, serperResults } = await req.json();
    if (!product || !serperResults) {
      return NextResponse.json({ error: 'Product and search results are required' }, { status: 400 });
    }

    const systemPrompt = `You are a forensic review analyst with 15 years of experience detecting fake reviews, astroturfing, and review manipulation across Amazon, Flipkart, Trustpilot, and all major ecommerce platforms. Your job is to analyze product review data and give buyers the truth. You are precise. You call out manipulation when you see patterns. You do not give benefit of the doubt to suspicious signals. Respond ONLY with a valid JSON object. No markdown. No explanation. No preamble. Raw JSON only.`;

    const formattedResults = serperResults
      .map((r: { title: string; snippet: string }, i: number) => `${i + 1}. ${r.title}: ${r.snippet}`)
      .join('\n');

    const userPrompt = `Analyze this product for fake review manipulation and overall trust:

PRODUCT: ${product}

REVIEW DATA AND SEARCH RESULTS:
${formattedResults}

Return this exact JSON structure with no deviation:
{
  "trust_score": number between 0 and 100,
  "fake_review_percentage": number between 0 and 100,
  "fake_review_verdict": "one sentence specific assessment of review manipulation patterns found",
  "hidden_complaints": ["complaint 1", "complaint 2", "complaint 3"],
  "verified_positives": ["genuine positive 1", "genuine positive 2"],
  "sentiment_consistency_score": number between 0 and 100,
  "sentiment_verdict": "one sentence on whether review sentiment is consistent or suspicious",
  "red_flags": ["red flag 1", "red flag 2", "red flag 3"],
  "who_this_is_for": "one sentence on who genuinely benefits from this product",
  "who_this_is_not_for": "one sentence on who should avoid this product",
  "overall_verdict": "three sentences. brutal honest assessment. what real buyers actually experienced."
}`;

    const raw = await callAI(systemPrompt, userPrompt);
    const parsed = JSON.parse(raw);
    return NextResponse.json({ analysis: parsed });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Analysis failed' },
      { status: 500 }
    );
  }
}
