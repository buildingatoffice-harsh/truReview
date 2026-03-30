import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ReasonsSection from '@/components/ReasonsSection';
import HowItWorks from '@/components/HowItWorks';
import AnalyzerSection from '@/components/AnalyzerSection';
import DarkFeatureSection from '@/components/DarkFeatureSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import AboutSection from '@/components/AboutSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ReasonsSection />
      <HowItWorks />
      <AnalyzerSection />
      <DarkFeatureSection />
      <TestimonialsSection />
      <AboutSection />
      <CTASection />
      <Footer />
    </main>
  );
}
