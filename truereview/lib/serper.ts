export async function searchProduct(query: string): Promise<Array<{ title: string; snippet: string; link: string }>> {
  const apiKey = process.env.SERPER_API_KEY;
  if (!apiKey) {
    throw new Error('SERPER_API_KEY is not set in environment variables');
  }
  try {
    const response = await fetch('https://google.serper.dev/search', {
      method: 'POST',
      headers: {
        'X-API-KEY': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        q: `${query} reviews fake reviews problems complaints`,
        num: 8,
      }),
    });
    if (!response.ok) {
      throw new Error(`Serper API returned status ${response.status}`);
    }
    const data = await response.json();
    return (data.organic || []).slice(0, 8).map((r: { title: string; snippet: string; link: string }) => ({
      title: r.title || '',
      snippet: r.snippet || '',
      link: r.link || '',
    }));
  } catch (error) {
    throw new Error(`Serper search failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
