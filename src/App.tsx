import React, { useState, useEffect } from 'react';
import { AuthProvider } from './hooks/useAuth';
import PublicHeader from './components/layout/PublicHeader';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Contact from './components/Contact';
import Downloads from './components/Downloads';
import Footer from './components/Footer';
import OrderWizard from './components/OrderWizard';
import VendorApp from './components/VendorApp';

function PublicApp() {
  const [currentSection, setCurrentSection] = useState('home');
  const [currentView, setCurrentView] = useState<'home' | 'order'>('home');
  const [purchasedPlans, setPurchasedPlans] = useState<number[]>([]);

  const handlePurchase = (planId: number) => {
    setPurchasedPlans(prev => [...prev, planId]);
    alert('Plan acheté avec succès ! Vous pouvez maintenant le télécharger dans la section "Téléchargements".');
  };

  useEffect(() => {
    // Listen for navigation events
    const handleNavigate = (event: any) => {
      if (event.detail === 'order') {
        setCurrentView('order');
      } else if (event.detail === 'home') {
        setCurrentView('home');
        setCurrentSection('home');
      }
    };

    window.addEventListener('navigate', handleNavigate);
    return () => window.removeEventListener('navigate', handleNavigate);
  }, []);

  if (currentView === 'order') {
    return (
      <OrderWizard />
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader 
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
      />
      <main>
        <Hero />
        <Portfolio onPurchase={handlePurchase} />
        <About />
        <Contact />
        <Downloads purchasedPlans={purchasedPlans} />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  // Check if we're in vendor mode
  const isVendorMode = window.location.pathname.startsWith('/vendor') || 
                       window.location.hash === '#vendor';

  return (
    <AuthProvider>
      {isVendorMode ? <VendorApp /> : <PublicApp />}
    </AuthProvider>
  );
}

export default App;