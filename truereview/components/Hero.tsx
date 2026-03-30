import Link from 'next/link';
import SparkleIcon from './SparkleIcon';
import AnalysisChip from './AnalysisChip';

export default function Hero() {
  return (
    <section className="relative bg-[#1B4D3E] min-h-screen pt-20 pb-32 overflow-hidden">
      <SparkleIcon size={28} color="#F5A623" opacity={0.7} />
      <div className="absolute top-32 right-[48%] opacity-50">
        <SparkleIcon size={18} color="#F5A623" />
      </div>
      <div className="absolute bottom-40 left-12 opacity-40">
        <SparkleIcon size={22} color="#F5A623" />
      </div>
      <div className="absolute top-48 left-[30%] opacity-30">
        <SparkleIcon size={14} color="#F5A623" />
      </div>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center min-h-[85vh]">
        <div className="flex flex-col gap-6 z-10">
          <div className="flex items-center gap-2">
            {[1,2,3,4,5].map(i => (
              <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#F5A623">
                <path d="M8 1l1.8 5h5.2l-4.2 3 1.6 5L8 11l-4.4 3 1.6-5L1 6h5.2z" />
              </svg>
            ))}
            <span className="font-inter text-white/80 text-sm ml-1">4.9 Stars (800K+ Reviews Analyzed)</span>
            <SparkleIcon size={14} color="#F5A623" />
          </div>
          <h1 className="font-epilogue font-black text-white leading-tight text-5xl md:text-6xl lg:text-7xl">
            Because Fake<br />Reviews Are<br />Everywhere. 🔍
          </h1>
          <p className="font-inter font-light text-white/70 text-lg max-w-md leading-relaxed">
            Paste any product URL. TrueReview strips fake reviews and shows you what real buyers actually experienced.
          </p>
          <div className="flex items-center gap-4 flex-wrap">
            <Link href="/analyze"
              className="inline-flex items-center gap-2 bg-[#F5A623] text-[#1A1A1A] font-epilogue font-bold px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity text-sm">
              Analyze A Product →
            </Link>
            <button className="inline-flex items-center gap-2 border border-white/15 text-white font-epilogue font-medium px-7 py-3.5 rounded-full hover:border-white/40 transition-colors text-sm">
              ▶ Watch How It Works
            </button>
          </div>
          <div className="flex items-center gap-8 pt-4 border-t border-white/10">
            {[
              { num: '2M+', label: 'Reviews Analyzed' },
              { num: '94%', label: 'Accuracy Rate' },
              { num: 'Free', label: 'No Credit Card Ever' },
            ].map((stat, i) => (
              <div key={stat.num} className={`flex flex-col ${i < 2 ? 'pr-8 border-r border-white/20' : ''}`}>
                <span className="font-epilogue font-black text-white text-2xl">{stat.num}</span>
                <span className="font-inter text-white/60 text-xs">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative hidden md:flex justify-center items-end h-full">
          <div className="relative w-full flex justify-center">
            <div className="w-72 h-80 bg-[#2A6355] rounded-2xl flex items-center justify-center text-white/20 font-inter text-sm">
              [Product Review Photo]
            </div>
            <div className="absolute bottom-8 -left-4 bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-[1.5rem_0_1.5rem_0] max-w-[220px] transform -rotate-2">
              <p className="font-inter text-white/70 text-xs mb-1">PRODUCT ANALYZED</p>
              <p className="font-epilogue font-black text-white text-3xl mb-1">72</p>
              <AnalysisChip label="14 Fake Reviews Detected" type="fake" />
              <div className="flex flex-col gap-1 mt-3">
                {['Verified Purchases ✓', 'Sentiment ✗', 'Patterns ⚠'].map(m => (
                  <p key={m} className="font-inter text-white/60 text-xs">{m}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%' }}>
          <path d="M0,0 C240,80 480,0 720,40 C960,80 1200,20 1440,50 L1440,80 L0,80 Z" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  );
}
