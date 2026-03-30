'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TrueReviewResults } from '@/types';
import { safeSessionGet, getRecommendationColor } from '@/lib/utils';
import TrustScoreMeter from '@/components/TrustScoreMeter';
import AnalysisChip from '@/components/AnalysisChip';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ResultsPage() {
  const [results, setResults] = useState<TrueReviewResults | null>(null);
  const router = useRouter();

  useEffect(() => {
    const raw = safeSessionGet('truereview_results');
    if (!raw) { router.push('/'); return; }
    try {
      setResults(JSON.parse(raw));
    } catch {
      router.push('/');
    }
  }, [router]);

  if (!results) {
    return (
      <div className="min-h-screen bg-[#1B4D3E] flex items-center justify-center">
        <div className="text-white font-epilogue font-bold text-2xl animate-pulse">Analyzing...</div>
      </div>
    );
  }

  const { analysis, roadmap, product } = results;

  return (
    <main>
      <Navbar />
      <section className="bg-[#1B4D3E] pt-32 pb-20 px-6 text-center">
        <p className="font-inter text-white/60 text-sm uppercase tracking-widest mb-2">Results For</p>
        <h1 className="font-epilogue font-black text-white text-3xl md:text-4xl mb-10 max-w-2xl mx-auto">{product}</h1>
        <div className="flex flex-col items-center gap-4">
          <TrustScoreMeter score={analysis.trust_score} />
          <span className="inline-flex items-center px-5 py-2 rounded-full font-epilogue font-bold text-[#1A1A1A] text-sm"
            style={{ backgroundColor: getRecommendationColor(roadmap.buy_recommendation) }}>
            {roadmap.buy_recommendation}
          </span>
        </div>
      </section>

      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-10">

          <div className="card-asymmetric bg-[#caffea] p-8">
            <p className="font-inter text-[#1A1A1A]/50 text-xs uppercase tracking-widest mb-3">Overall Verdict</p>
            <p className="font-inter text-[#1A1A1A] text-lg leading-relaxed">{analysis.overall_verdict}</p>
            <p className="font-inter text-[#1A1A1A]/70 text-sm mt-4 leading-relaxed">{roadmap.buy_reasoning}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="card-asymmetric bg-[#FFE8E8] p-8">
              <p className="font-epilogue font-bold text-[#1A1A1A] text-xl mb-4">🚩 Red Flags</p>
              {analysis.red_flags.map((f, i) => (
                <div key={i} className="flex items-start gap-3 mb-3">
                  <div className="w-6 h-6 rounded bg-[#baeed9] flex items-center justify-center text-xs shrink-0">!</div>
                  <p className="font-inter text-[#1A1A1A]/80 text-sm leading-relaxed">{f}</p>
                </div>
              ))}
            </div>
            <div className="card-asymmetric bg-[#FFF3CD] p-8">
              <p className="font-epilogue font-bold text-[#1A1A1A] text-xl mb-4">🔍 Hidden Complaints</p>
              {analysis.hidden_complaints.map((c, i) => (
                <div key={i} className="flex items-start gap-3 mb-3">
                  <div className="w-6 h-6 rounded bg-[#baeed9] flex items-center justify-center text-xs shrink-0">⚠</div>
                  <p className="font-inter text-[#1A1A1A]/80 text-sm leading-relaxed">{c}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card-asymmetric bg-[#caffea] p-8">
            <p className="font-epilogue font-bold text-[#1A1A1A] text-xl mb-4">✅ Verified Positives</p>
            <div className="flex flex-wrap gap-3">
              {analysis.verified_positives.map((v, i) => (
                <AnalysisChip key={i} label={v} type="real" />
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="card-asymmetric bg-[#e7fff3] p-8">
              <p className="font-epilogue font-bold text-[#1A1A1A] text-xl mb-3">✅ This Product Is For</p>
              <p className="font-inter text-[#1A1A1A]/70 text-base leading-relaxed">{analysis.who_this_is_for}</p>
            </div>
            <div className="card-asymmetric bg-[#bff3de] p-8">
              <p className="font-epilogue font-bold text-[#1A1A1A] text-xl mb-3">❌ This Product Is NOT For</p>
              <p className="font-inter text-[#1A1A1A]/70 text-base leading-relaxed">{analysis.who_this_is_not_for}</p>
            </div>
          </div>

          <div className="card-asymmetric bg-[#caffea] p-8">
            <p className="font-epilogue font-bold text-[#1A1A1A] text-xl mb-4">💡 Better Alternatives</p>
            <div className="flex flex-wrap gap-3">
              {roadmap.better_alternatives.map((alt, i) => (
                <span key={i} className="bg-[#F5A623] text-[#1A1A1A] font-inter font-medium text-sm px-4 py-2 rounded-full">
                  {alt}
                </span>
              ))}
            </div>
          </div>

          <div className="card-asymmetric bg-[#e7fff3] p-8">
            <p className="font-epilogue font-bold text-[#1A1A1A] text-xl mb-4">❓ Ask These Before Buying</p>
            {roadmap.questions_to_ask_before_buying.map((q, i) => (
              <div key={i} className="flex items-start gap-3 mb-3">
                <span className="font-epilogue font-black text-[#F5A623] text-lg shrink-0">{i + 1}.</span>
                <p className="font-inter text-[#1A1A1A]/80 text-base leading-relaxed">{q}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {Object.entries(roadmap.platform_specific_warnings).map(([platform, warning]) => (
              <div key={platform} className="card-asymmetric bg-[#caffea] p-6">
                <p className="font-inter text-[#1A1A1A]/50 text-xs uppercase tracking-widest mb-2">{platform}</p>
                <p className="font-inter text-[#1A1A1A]/80 text-sm leading-relaxed">{warning}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
