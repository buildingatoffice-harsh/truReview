import SparkleIcon from './SparkleIcon';

export default function AboutSection() {
  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="bg-[#1B4D3E] rounded-[2rem] p-12 relative transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)]">
          <div className="absolute top-6 right-6"><SparkleIcon size={20} color="#F5A623" opacity={0.7} /></div>
          <h2 className="font-epilogue font-black text-white text-4xl md:text-5xl leading-tight mb-6">
            We Got Burned.<br />So We Built<br />TrueReview.
          </h2>
          <p className="font-inter font-light text-white/70 text-base leading-relaxed mb-4">
            We bought a 4.8 star product. Glowing reviews. Fell apart in two weeks. Every review was fake.
          </p>
          <p className="font-inter font-light text-white/70 text-base leading-relaxed mb-8">
            TrueReview was built from that frustration. No more star manipulation. Just the truth about what you are actually buying.
          </p>
          <button className="inline-flex items-center gap-2 bg-[#F5A623] text-[#1A1A1A] font-epilogue font-bold px-6 py-3 rounded-full hover:opacity-90 transition-opacity text-sm">
            Our Story →
          </button>
        </div>
        <div className="flex justify-center items-center">
          <div className="relative">
            <div className="w-72 h-72 rounded-full bg-[#caffea] overflow-hidden flex items-center justify-center border-4 border-[#baeed9]">
              <div className="text-[#1B4D3E]/30 font-inter text-sm">[Founder Photo]</div>
            </div>
            <div className="absolute -top-3 -right-3">
              <SparkleIcon size={26} color="#F5A623" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
