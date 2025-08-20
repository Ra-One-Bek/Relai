import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  };

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-700/50 bg-slate-900/80">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <div 
            className="flex items-center justify-center space-x-3 mb-4 group cursor-pointer"
            onClick={scrollToTop}
          >
            <div className="w-32 h-32 flex items-center justify-center">
              <Logo />
            </div> 
            {/* <span className="text-2xl font-bold text-white group-hover:text-blue-100 transition-colors">Relai</span> */}
          </div>
          <p className="text-slate-400 mb-6">
            Professional reputation scoring system for the corporate sector
          </p>
          <p className="text-slate-500 text-sm">
            © 2025 relai. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
