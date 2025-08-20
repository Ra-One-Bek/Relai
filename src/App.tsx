import React, { useEffect, useState } from 'react';
import BackgroundAnimation from './components/BackgroundAnimation';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Preloader from './components/Preloader';


function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Запрещаем скролл пока загрузка
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isLoading]);

  // Завершить загрузку через 2.5 сек (или по факту загрузки данных)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  if (isLoading) {
    return <Preloader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative">
      {/* Background Animation */}
      <BackgroundAnimation />

      {/* Content */}
      <div className="relative z-10">
        <Header scrollToSection={scrollToSection} />
        <HeroSection scrollToSection={scrollToSection} />
        <FeaturesSection />
        <FAQSection scrollToSection={scrollToSection} />
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
}

export default App;
