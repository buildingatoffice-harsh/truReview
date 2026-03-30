const testimonials = [
  { quote: "Saved me from a $200 mistake. The product had 847 fake reviews and TrueReview caught every pattern.", name: 'Priya M.', role: 'Saved By TrueReview' },
  { quote: "I never buy anything online without running it through TrueReview first. The trust score is always spot on.", name: 'Rahul K.', role: 'Regular User' },
  { quote: "The hidden complaints feature is insane. Found out the product had a known defect buried under five-stars.", name: 'Ananya S.', role: 'Saved By TrueReview' },
  { quote: "Finally a tool that tells you the truth. Not what the seller paid for you to see.", name: 'Dev R.', role: 'Verified User' },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-epilogue font-black text-[#1A1A1A] text-4xl md:text-5xl text-center mb-14">
          What Our Users Say
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="card-asymmetric bg-[#caffea] p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(27,77,62,0.2)]">
              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} width="14" height="14" viewBox="0 0 16 16" fill="#F5A623">
                    <path d="M8 1l1.8 5h5.2l-4.2 3 1.6 5L8 11l-4.4 3 1.6-5L1 6h5.2z" />
                  </svg>
                ))}
              </div>
              <p className="font-inter font-light text-[#1A1A1A] text-sm leading-relaxed">&quot;{t.quote}&quot;</p>
              <div className="mt-auto">
                <p className="font-epilogue font-bold text-[#1A1A1A] text-sm">{t.name}</p>
                <p className="font-inter text-[#1A1A1A]/50 text-xs">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
