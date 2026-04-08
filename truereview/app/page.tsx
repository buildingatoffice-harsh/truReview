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
      <section id="home"><Hero /></section>
      <ReasonsSection />
      <section id="how-it-works"><HowItWorks /></section>
      <AnalyzerSection />
      <DarkFeatureSection />
      <TestimonialsSection />
      <section id="about"><AboutSection /></section>
      <CTASection />
      <Footer />
    </main>
  );
}
