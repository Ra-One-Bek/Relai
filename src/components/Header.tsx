import React from 'react';
import Logo from './Logo';

interface HeaderProps {
  scrollToSection: (sectionId: string) => void;
}

const Header: React.FC<HeaderProps> = ({ scrollToSection }) => {
  const scrollToTop = () => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-90/90 backdrop-blur-md border-b border-slate-700/50 animate-slide-down">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div 
            className="flex items-center space-x-3 group cursor-pointer"
            onClick={scrollToTop}
          >
            <div className="w-30 h-30 flex items-center justify-center">
              <Logo />
            </div> 
            {/* <span className="text-xl font-bold text-white group-hover:text-blue-100 transition-colors">Relai</span> */}
          </div>
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('features')}
              className="text-slate-200 hover:text-blue-300 transition-colors cursor-pointer relative group"
            >
              Advantages
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => scrollToSection('faq')}
              className="text-slate-200 hover:text-blue-300 transition-colors cursor-pointer relative group"
            >
              FAQ
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-slate-200 hover:text-blue-300 transition-colors cursor-pointer relative group"
            >
              Contacts
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;