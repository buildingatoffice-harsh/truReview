import { NextRequest, NextResponse } from 'next/server';
import { callAI } from '@/lib/ai';

export async function POST(req: NextRequest) {
  try {
    const { product, analysisResult } = await req.json();
    if (!product || !analysisResult) {
      return NextResponse.json({ error: 'Product and analysis result are required' }, { status: 400 });
    }

    const systemPrompt = `You are a senior consumer protection advisor. You have a fake review analysis report for a product. Produce a specific buyer guidance report. Be direct and specific to this exact product. No generic advice. Respond ONLY with a valid JSON object. No markdown. No preamble. Raw JSON only.`;

    const userPrompt = `Product: ${product}

Analysis completed:
${JSON.stringify(analysisResult, null, 2)}

Return this exact JSON with no deviation:
{
  "buy_recommendation": "Buy" or "Avoid" or "Proceed With Caution",
  "buy_reasoning": "two sentences explaining the recommendation specific to this product",
  "better_alternatives": ["alternative product 1", "alternative product 2", "alternative product 3"],
  "questions_to_ask_before_buying": ["specific question 1", "specific question 2", "specific question 3"],
  "platform_specific_warnings": {
    "amazon": "specific warning or clearance for Amazon listings of this product",
    "flipkart": "specific warning or clearance for Flipkart listings",
    "general": "general platform advice for this product type"
  },
  "real_buyer_profile": "two sentences describing who actually bought this product and was genuinely satisfied"
}

better_alternatives must have exactly 3 items. questions_to_ask_before_buying must have exactly 3 items.`;

    const raw = await callAI(systemPrompt, userPrompt);
    const parsed = JSON.parse(raw);
    return NextResponse.json({ roadmap: parsed });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Roadmap generation failed' },
      { status: 500 }
    );
  }
}
