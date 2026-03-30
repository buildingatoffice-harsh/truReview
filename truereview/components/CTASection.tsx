import Link from 'next/link';
import SparkleIcon from './SparkleIcon';

export default function CTASection() {
  return (
    <section className="bg-[#1B4D3E] py-24 px-6 relative">
      <div className="absolute top-10 left-20 opacity-40"><SparkleIcon size={20} color="#F5A623" /></div>
      <div className="absolute top-16 right-32 opacity-50"><SparkleIcon size={28} color="#F5A623" /></div>
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-epilogue font-black text-white text-4xl md:text-6xl leading-tight mb-6">
          Stop Trusting Stars.<br />Start Trusting Data.
        </h2>
        <p className="font-inter font-light text-white/70 text-lg mb-10">
          Analyze any product free. No account needed. Instant results.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link href="/analyze"
            className="inline-flex items-center gap-2 bg-[#F5A623] text-[#1A1A1A] font-epilogue font-bold px-8 py-4 rounded-full hover:opacity-90 transition-opacity">
            Analyze A Product →
          </Link>
          <Link href="/about"
            className="inline-flex items-center gap-2 border border-white/15 text-white font-epilogue font-medium px-8 py-4 rounded-full hover:border-white/40 transition-colors">
            Learn How It Works →
          </Link>
        </div>
      </div>
    </section>
  );
}
