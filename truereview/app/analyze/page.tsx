import Navbar from '@/components/Navbar';
import AnalyzerSection from '@/components/AnalyzerSection';
import Footer from '@/components/Footer';

export default function AnalyzePage() {
  return (
    <main>
      <Navbar />
      <div className="pt-20">
        <AnalyzerSection />
      </div>
      <Footer />
    </main>
  );
}
