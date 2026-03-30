import SparkleIcon from './SparkleIcon';

const steps = [
  { num: '01', title: 'Paste Your Product', desc: 'Drop in any product URL or name from any platform.' },
  { num: '02', title: 'AI Scans The Reviews', desc: 'We analyze hundreds of reviews for fakes, patterns, and buried complaints.' },
  { num: '03', title: 'Get Your Trust Score', desc: 'A full honest breakdown of what real buyers actually experienced.' },
];

const stats = [
  { num: '2M+', label: 'Reviews Analyzed' },
  { num: '94%', label: 'Accuracy Rate' },
  { num: '500+', label: 'Products Checked' },
  { num: 'Free', label: 'Forever' },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-epilogue font-black text-[#1A1A1A] text-4xl md:text-5xl text-center mb-16">
          Follow These 3 Simple Steps To Check Any Product
        </h2>
        <div className="grid md:grid-cols-3 gap-12 items-center">
          <div className="flex flex-col gap-8">
            {steps.map((step) => (
              <div key={step.num} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#F5A623] flex items-center justify-center font-epilogue font-black text-[#1A1A1A] text-sm shrink-0">
                  {step.num}
                </div>
                <div>
                  <h4 className="font-epilogue font-bold text-[#1A1A1A] text-lg mb-1">{step.title}</h4>
                  <p className="font-inter font-light text-[#1A1A1A]/60 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 rounded-full bg-[#caffea] overflow-hidden flex items-center justify-center border-4 border-[#baeed9]">
                <div className="text-[#1B4D3E]/30 font-inter text-sm">[User Photo]</div>
              </div>
              <div className="absolute -top-2 -right-2">
                <SparkleIcon size={24} color="#F5A623" />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            {stats.map((stat, i) => (
              <div key={stat.num} className={`flex flex-col ${i < stats.length - 1 ? 'pb-6 border-b border-[#e7fff3]' : ''}`}>
                <span className="font-epilogue font-black text-[#1A1A1A] text-4xl">{stat.num}</span>
                <span className="font-inter text-[#1A1A1A]/50 text-sm">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
