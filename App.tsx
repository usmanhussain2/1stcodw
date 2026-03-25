
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ScannerSection from './components/ScannerSection';
import AIAssistant from './components/AIAssistant';
import DashboardPreview from './components/DashboardPreview';
import DownloadSection from './components/DownloadSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'scanner' | 'dashboard'>('home');

  return (
    <div className="min-h-screen selection:bg-emerald-500/30">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-600/10 blur-[120px] animate-pulse rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] animate-pulse rounded-full" style={{ animationDelay: '2s' }}></div>
      </div>

      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pt-20">
        {activeTab === 'home' && (
          <>
            <Hero onGetStarted={() => setActiveTab('scanner')} />
            <Features />
            <DashboardPreview />
            <DownloadSection />
          </>
        )}

        {activeTab === 'scanner' && (
          <ScannerSection onBack={() => setActiveTab('home')} />
        )}

        {activeTab === 'dashboard' && (
          <DashboardPreview />
        )}
      </main>

      <AIAssistant />
      <Footer />
    </div>
  );
};

export default App;
