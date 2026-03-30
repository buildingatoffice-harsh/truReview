import Link from 'next/link';

const links = {
  Product: ['How It Works', 'Analyze', 'Results'],
  Company: ['About', 'Contact'],
  Resources: ['Blog', 'FAQ'],
  Legal: ['Privacy Policy', 'Terms of Use'],
};

export default function Footer() {
  return (
    <footer className="bg-[#1B4D3E] pt-16 pb-8 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-start justify-between flex-wrap gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="6" fill="#F5A623" />
                <path d="M14 6 L18 11 H16 V17 H18 L14 22 L10 17 H12 V11 H10 Z" fill="#1A1A1A" />
              </svg>
              <span className="font-epilogue font-bold text-white text-xl">TrueReview</span>
            </div>
            <p className="font-inter text-white/60 text-sm max-w-xs">The truth behind every product review.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10">
            {Object.entries(links).map(([category, items]) => (
              <div key={category}>
                <p className="font-inter text-white/40 text-xs uppercase tracking-widest mb-4">{category}</p>
                <div className="flex flex-col gap-2">
                  {items.map(item => (
                    <Link key={item} href="#"
                      className="font-inter text-white/60 text-sm hover:text-white transition-colors">
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-white/10 pt-6">
          <p className="font-inter text-white/40 text-xs">© 2025 TrueReview. Built for buyers who want the truth.</p>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center overflow-hidden pointer-events-none">
        <span className="font-epilogue font-black text-white/[0.06] text-[8rem] md:text-[12rem] leading-none select-none">
          TrueReview
        </span>
      </div>
    </footer>
  );
}
