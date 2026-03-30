import OpenAI from 'openai';

export async function callAI(systemPrompt: string, userPrompt: string): Promise<string> {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    throw new Error('NVIDIA_API_KEY is not set in environment variables');
  }

  try {
    const openai = new OpenAI({
      apiKey: apiKey,
      baseURL: 'https://integrate.api.nvidia.com/v1',
    });

    const completion = await openai.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.2, // Low temperature for high JSON structure consistency
      max_tokens: 1536,
    });

    const text = completion.choices[0]?.message?.content || "";
    
    // Robust JSON extraction: Find the first '{' and the last '}'
    const startIndex = text.indexOf('{');
    const endIndex = text.lastIndexOf('}');
    
    if (startIndex !== -1 && endIndex !== -1 && endIndex >= startIndex) {
      return text.substring(startIndex, endIndex + 1);
    }
    
    // Fallback if no braces found (shouldn't happen with good prompts)
    return text.replace(/```json|```/gi, '').trim();
  } catch (error) {
    throw new Error(`Nvidia API call failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
