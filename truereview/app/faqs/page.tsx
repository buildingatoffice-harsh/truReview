import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const faqs = [
  {
    q: 'Is TrueReview free?',
    a: 'Yes. Completely free. No account, no credit card, no limits.',
  },
  {
    q: 'Which platforms does it work with?',
    a: 'Amazon, Flipkart, Google Shopping, Trustpilot, G2, and any product listing URL.',
  },
  {
    q: 'How accurate is the trust score?',
    a: 'Our AI achieves 94% accuracy in detecting fake review patterns based on sentiment analysis, review velocity, and purchase verification signals.',
  },
  {
    q: 'Do you store my searches?',
    a: 'No. All results are stored temporarily in your browser session only and never on our servers.',
  },
  {
    q: 'How long does an analysis take?',
    a: 'Under 10 seconds. Paste the product, hit Run TrueReview, and your full trust report is ready instantly.',
  },
  {
    q: 'Can I download my results?',
    a: 'Yes. Every results page has a Download Full Report button that exports your complete trust audit as a PDF.',
  },
];

export default function FAQsPage() {
  return (
    <main>
      <Navbar />
      <div className="bg-[#1B4D3E] pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="font-inter text-white/50 text-xs uppercase tracking-widest mb-4">
            Got Questions
          </p>
          <h1 className="font-epilogue font-black text-white text-5xl md:text-6xl leading-tight">
            Frequently Asked<br />Questions.
          </h1>
        </div>
      </div>

      <div className="bg-white py-20 px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-5">
          {faqs.map((faq) => (
            <div key={faq.q} className="card-asymmetric bg-[#caffea] p-8">
              <h3 className="font-epilogue font-bold text-[#1A1A1A] text-xl mb-3">
                {faq.q}
              </h3>
              <p className="font-inter font-light text-[#1A1A1A]/70 text-base leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-16 text-center">
          <p className="font-inter text-[#1A1A1A]/50 text-base mb-6">
            Still have questions? The fastest answer is to just try it.
          </p>
          <a
            href="/analyze"
            className="inline-flex items-center gap-2 bg-[#F5A623] text-[#1A1A1A] font-epilogue font-bold px-8 py-4 rounded-full hover:opacity-90 transition-opacity"
          >
            Analyze A Product Free →
          </a>
        </div>
      </div>
      <Footer />
    </main>
  );
}
