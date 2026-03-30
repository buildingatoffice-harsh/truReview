'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { safeSessionSet } from '@/lib/utils';

export default function AnalyzerSection() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleAnalyze = async () => {
    if (!input.trim()) {
      setError('Please paste a product URL or name first.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const searchRes = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: input.trim() }),
      });
      if (!searchRes.ok) throw new Error('Search failed');
      const { results } = await searchRes.json();

      const analyzeRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product: input.trim(), serperResults: results }),
      });
      if (!analyzeRes.ok) throw new Error('Analysis failed');
      const { analysis } = await analyzeRes.json();

      const roadmapRes = await fetch('/api/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product: input.trim(), analysisResult: analysis }),
      });
      if (!roadmapRes.ok) throw new Error('Roadmap failed');
      const { roadmap } = await roadmapRes.json();

      const results_data = {
        product: input.trim(),
        analysis,
        roadmap,
        timestamp: new Date().toISOString(),
      };
      safeSessionSet('truereview_results', JSON.stringify(results_data));
      router.push('/results');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="analyzer" className="bg-[#e7fff3] py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-epilogue font-black text-[#1A1A1A] text-4xl md:text-5xl mb-4 text-center">
          Paste The Product. Get The Truth.
        </h2>
        <p className="font-inter font-light text-[#1A1A1A]/60 text-lg mb-10 text-center">
          Works with Amazon, Flipkart, Google Shopping, and any product listing.
        </p>
        <div className="bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_20px_40px_-15px_rgba(27,77,62,0.1)] p-8 card-asymmetric">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
            placeholder="Paste product URL or type product name..."
            className="w-full bg-white/70 backdrop-blur-sm border border-white/80 shadow-[0_0_15px_rgba(255,255,255,0.6)] text-[#1A1A1A] font-inter text-base placeholder-[#1A1A1A]/50 px-6 py-4 rounded-full outline-none hover:border-[#F5A623]/40 hover:shadow-[0_0_20px_rgba(245,166,35,0.2)] focus:bg-white focus:border-[#F5A623]/60 focus:ring-4 focus:ring-[#F5A623]/20 focus:shadow-[0_0_25px_rgba(245,166,35,0.3)] transition-all duration-300 mb-6"
          />
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="relative w-full overflow-hidden bg-gradient-to-r from-[#F5A623]/80 via-[#ffb940]/90 to-[#F5A623]/80 backdrop-blur-md border border-white/50 text-[#1A1A1A] font-epilogue font-bold py-4 rounded-full hover:scale-[1.02] hover:shadow-[0_15px_30px_-10px_rgba(245,166,35,0.4)] transition-all duration-300 disabled:scale-100 disabled:opacity-60 disabled:cursor-not-allowed text-base"
          >
            <div className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10">{loading ? 'Scanning Reviews...' : 'Run TrueReview'}</span>
          </button>
          {error && <p className="font-inter text-red-600 text-sm text-center mt-3">{error}</p>}
          <p className="font-inter text-[#1A1A1A]/40 text-xs text-center mt-3">
            Free. No signup. Instant results.
          </p>
        </div>
        <p className="font-inter text-[#1B4D3E]/60 text-sm mt-4 text-center">
          Works with: Amazon · Flipkart · Google Shopping · Trustpilot · G2
        </p>
      </div>
    </section>
  );
}
