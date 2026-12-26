import { useState } from 'react';
import { AntiFraudBanner } from './components/AntiFraudBanner';
import { CorridorSeoModal } from './components/CorridorSeoModal';
import { DispatchAdminModal } from './components/DispatchAdminModal';
import { FleetAndPackaging } from './components/FleetAndPackaging';
import { Footer } from './components/Footer';
import { HeroQuoteSection, type QuotePrefill } from './components/HeroQuoteSection';
import { InventoryCalculatorSection } from './components/InventoryCalculatorSection';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Navbar } from './components/Navbar';
import { PopularRoutes } from './components/PopularRoutes';
import { PricingSection } from './components/PricingSection';
import { ProcessSteps } from './components/ProcessSteps';
import { RecentQuotesDrawer } from './components/RecentQuotesDrawer';
import { ReviewsAndFaq } from './components/ReviewsAndFaq';
import { ServicesSection } from './components/ServicesSection';
import { TopTrustBar } from './components/TopTrustBar';
import { TrackingModal } from './components/TrackingModal';
import { VideoSurveyModal } from './components/VideoSurveyModal';
import { WrittenQuoteModal } from './components/WrittenQuoteModal';
import type { RouteCorridor, ServiceItem } from './data/logisticsData';
import {
  deleteSavedQuote,
  loadSavedQuotes,
  saveQuoteRecord,
  type SavedQuoteRecord,
} from './utils/quoteCalculator';

export function App() {
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);
  const [videoSurveyOpen, setVideoSurveyOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [savedQuotes, setSavedQuotes] = useState<SavedQuoteRecord[]>(() =>
    loadSavedQuotes()
  );
  const [activeWrittenQuote, setActiveWrittenQuote] =
    useState<SavedQuoteRecord | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [activeCorridor, setActiveCorridor] = useState<RouteCorridor | null>(
    null
  );

  const scrollToQuote = () => {
    const el = document.getElementById('quote-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSelectService = (service: ServiceItem) => {
    setQuotePrefill({
      tab: service.defaultQuoteTab,
      homeSize: service.defaultHomeSize,
      timestamp: Date.now(),
    });
    scrollToQuote();
  };

  const handleSelectRoute = (route: RouteCorridor) => {
    setActiveCorridor(route);
  };

  const handleRequestCorridorQuote = (route: RouteCorridor) => {
    setActiveCorridor(null);
    setQuotePrefill({
      tab: 'packers',
      from: route.from,
      to: route.to,
      timestamp: Date.now(),
    });
    scrollToQuote();
  };

  const handleGenerateWrittenQuote = (record: SavedQuoteRecord) => {
    setSavedQuotes(saveQuoteRecord(record));
    setActiveWrittenQuote(record);
  };

  const handleDeleteSavedQuote = (id: string) => {
    setSavedQuotes(deleteSavedQuote(id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-[#334155]">
      <div className="print:hidden">
        <TopTrustBar onOpenTracking={() => setTrackingOpen(true)} />
        <Navbar
          onGetQuote={scrollToQuote}
          savedQuotesCount={savedQuotes.length}
          onOpenSavedQuotes={() => setSavedDrawerOpen(true)}
        />

        <main className="flex-1">
          <HeroQuoteSection
            prefill={quotePrefill}
            onOpenVideoSurvey={() => setVideoSurveyOpen(true)}
          />
          <ServicesSection onSelectService={handleSelectService} />
          <FleetAndPackaging />
          <PricingSection onOpenVideoSurvey={() => setVideoSurveyOpen(true)} />
          <InventoryCalculatorSection
            onGenerateWrittenQuote={handleGenerateWrittenQuote}
          />
          <PopularRoutes onSelectRoute={handleSelectRoute} />
          <ProcessSteps />
          <AntiFraudBanner />
          <ReviewsAndFaq />
        </main>

        <Footer onOpenAdmin={() => setAdminOpen(true)} />
        <MobileBottomBar onGetQuote={scrollToQuote} />
      </div>

      <VideoSurveyModal
        isOpen={videoSurveyOpen}
        onClose={() => setVideoSurveyOpen(false)}
      />
      <TrackingModal
        isOpen={trackingOpen}
        onClose={() => setTrackingOpen(false)}
      />
      <WrittenQuoteModal
        record={activeWrittenQuote}
        onClose={() => setActiveWrittenQuote(null)}
      />
      <RecentQuotesDrawer
        isOpen={savedDrawerOpen}
        quotes={savedQuotes}
        onClose={() => setSavedDrawerOpen(false)}
        onOpenQuote={(rec) => {
          setSavedDrawerOpen(false);
          setActiveWrittenQuote(rec);
        }}
        onDeleteQuote={handleDeleteSavedQuote}
      />
      <DispatchAdminModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
      />
      <CorridorSeoModal
        route={activeCorridor}
        onClose={() => setActiveCorridor(null)}
        onRequestQuote={handleRequestCorridorQuote}
      />
    </div>
  );
}

export default App;
