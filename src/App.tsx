import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/layout/Footer';
import { QuoteModal } from './components/forms/QuoteModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { SectorsPage } from './pages/SectorsPage';
import { ScrollToTop } from './components/utils/ScrollToTop';
import { MobileBottomBar } from './components/ui/MobileBottomBar';

const MainAppContent: React.FC = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [modalService, setModalService] = useState<string>('');
  const [modalIndustry, setModalIndustry] = useState<string>('');

  const openQuoteModalWithContext = (serviceName?: string, industryName?: string) => {
    if (serviceName) setModalService(serviceName);
    if (industryName) setModalIndustry(industryName);
    setIsQuoteModalOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen dark:bg-[#08090B] bg-[#F4F4F2] dark:text-[#F4F4F2] text-zinc-900 flex flex-col selection:bg-[#D71920] selection:text-white transition-colors duration-200">
        {/* Navbar with Theme Toggle */}
        <Navbar onOpenQuoteModal={() => openQuoteModalWithContext()} />

        {/* Routes */}
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenQuoteModalWithContext={openQuoteModalWithContext}
                modalService={modalService}
                modalIndustry={modalIndustry}
              />
            }
          />
          <Route
            path="/services"
            element={
              <ServicesPage
                onSelectServiceForQuote={(serviceTitle) =>
                  openQuoteModalWithContext(serviceTitle)
                }
              />
            }
          />
          <Route
            path="/sectors"
            element={
              <SectorsPage
                onSelectIndustryForQuote={(industryName) =>
                  openQuoteModalWithContext(undefined, industryName)
                }
              />
            }
          />
          <Route
            path="/industries"
            element={
              <SectorsPage
                onSelectIndustryForQuote={(industryName) =>
                  openQuoteModalWithContext(undefined, industryName)
                }
              />
            }
          />
        </Routes>

        {/* Footer */}
        <Footer />

        {/* Mobile Fixed Bottom Action Bar: Call, WhatsApp, Connect */}
        <MobileBottomBar onOpenConnect={() => openQuoteModalWithContext('Direct Mobile Connect')} />

        {/* Global Interactive Quote Modal */}
        <QuoteModal
          isOpen={isQuoteModalOpen}
          onClose={() => setIsQuoteModalOpen(false)}
          preselectedService={modalService}
          preselectedIndustry={modalIndustry}
        />
      </div>
    </BrowserRouter>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <MainAppContent />
    </ThemeProvider>
  );
};
