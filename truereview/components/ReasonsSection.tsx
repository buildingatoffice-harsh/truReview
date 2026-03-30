import SparkleIcon from './SparkleIcon';

const reasons = [
  {
    icon: '🛡',
    title: 'Fake Review Filter',
    body: 'AI detects paid, bot-generated, and copy-paste reviews across every platform instantly.',
  },
  {
    icon: '📈',
    title: 'Real Trust Score',
    body: 'A score built only from verified authentic purchase patterns, not manipulated star averages.',
  },
  {
    icon: '🔍',
    title: 'Hidden Problem Finder',
    body: 'Surfaces buried complaints that fake five-star floods deliberately conceal from buyers.',
  },
];

export default function ReasonsSection() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center mb-12">
          <div className="flex items-center justify-center gap-3">
            <h2 className="font-epilogue font-black text-[#1A1A1A] text-4xl md:text-5xl text-center">
              3 Reasons To Trust TrueReview
            </h2>
            <SparkleIcon size={28} color="#F5A623" />
          </div>
          <div className="w-24 h-1.5 bg-[#F5A623] rounded-full mt-4"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((r) => (
            <div key={r.title} className="group card-asymmetric bg-[#caffea] p-8 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(27,77,62,0.2)]">
              <div className="w-12 h-12 rounded-lg bg-[#baeed9] flex items-center justify-center text-2xl">
                {r.icon}
              </div>
              <h3 className="font-epilogue font-bold text-[#1A1A1A] text-2xl">{r.title}</h3>
              <p className="font-inter font-light text-[#1A1A1A]/70 text-base leading-relaxed">{r.body}</p>
              <span className="font-inter text-[#1B4D3E] text-sm font-medium mt-auto group-hover:translate-x-1 transition-transform duration-300">Learn More →</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
