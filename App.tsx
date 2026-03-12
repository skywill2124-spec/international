import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { JobBoard } from './components/JobBoard';
import { AICareerAssistant } from './components/AICareerAssistant';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CVSupport } from './components/CVSupport';
import { AdminDashboard } from './components/AdminDashboard';
import { NoticeBanner } from './components/NoticeBanner';
import { PageView } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>('home');

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onNavigate={setCurrentPage} />
            <AboutSection />
            <JobBoard limit={3} onViewAll={() => setCurrentPage('jobs')} />
            <ContactSection />
          </>
        );
      case 'jobs':
        return <JobBoard />;
      case 'cv-support':
        return <CVSupport onNavigate={setCurrentPage} />;
      case 'ai-consult':
        return <AICareerAssistant />;
      case 'about':
        return (
          <>
            <AboutSection fullPage />
            <ContactSection />
          </>
        );
      case 'contact':
        return <ContactSection />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <Hero onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <NoticeBanner />
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
};

export default App;