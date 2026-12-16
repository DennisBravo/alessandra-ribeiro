import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProceduresSection } from './components/ProceduresSection';
import { BookingSection } from './components/BookingSection';
import { BrowProductsSection } from './components/BrowProductsSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { PROCEDURES } from './data/brand';

export default function App() {
  const [selectedProcedure, setSelectedProcedure] = useState<string>(PROCEDURES[0].name);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const scrollToBooking = () => {
    const bookingEl = document.getElementById('agendamento');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickBookProcedure = (procedureName: string) => {
    setSelectedProcedure(procedureName);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-white text-[#231F1D]">
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header onSelectBooking={scrollToBooking} />

      <main>
        <HeroSection />
        <AboutSection />
        <ProceduresSection onQuickBookProcedure={handleQuickBookProcedure} />
        <BookingSection preselectedProcedure={selectedProcedure} />
        <BrowProductsSection />
        <LocationSection />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
