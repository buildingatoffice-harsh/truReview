import SparkleIcon from './SparkleIcon';

const features = [
  { icon: '🛡', title: 'Paid and Bot Reviews', body: 'Incentivized, copy-paste, and automated bot-generated reviews detected and flagged.' },
  { icon: '⚠️', title: 'Buried Complaints', body: 'Real product failures hidden under floods of fake five-star manipulation.' },
  { icon: '📊', title: 'Sentiment Patterns', body: 'What verified buyers actually felt versus what the manipulated star rating shows.' },
];

export default function DarkFeatureSection() {
  return (
    <section className="bg-[#1B4D3E] py-24 px-6 relative">
      <div className="absolute top-8 right-16 opacity-50"><SparkleIcon size={22} color="#F5A623" /></div>
      <div className="absolute top-20 left-24 opacity-30"><SparkleIcon size={16} color="#F5A623" /></div>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-14">
          <h2 className="font-epilogue font-black text-white text-4xl md:text-5xl text-center">
            What TrueReview Exposes For You
          </h2>
          <SparkleIcon size={28} color="#F5A623" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="group card-asymmetric-inverted bg-[#2A6355] p-8 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)]">
              <div className="w-12 h-12 rounded-lg bg-[#baeed9] flex items-center justify-center text-2xl">
                {f.icon}
              </div>
              <h3 className="font-epilogue font-bold text-white text-2xl">{f.title}</h3>
              <p className="font-inter font-light text-white/70 text-base leading-relaxed">{f.body}</p>
              <span className="font-inter text-white/80 text-sm font-medium mt-auto group-hover:translate-x-1 transition-transform duration-300">Read More →</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
