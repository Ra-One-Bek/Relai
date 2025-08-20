'use client';

import React, { useEffect, useRef } from 'react';
import '@google/model-viewer';

interface HeroSectionProps {
  scrollToSection: (sectionId: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ scrollToSection }) => {
  const modelViewerRef = useRef<any>(null);

  useEffect(() => {
  const viewer = modelViewerRef.current;
  if (!viewer) return;

  viewer.cameraOrbit = `0deg 80deg 2.8m`;

  let mouseX = window.innerWidth / 2; // начальные координаты — центр экрана
  let mouseY = window.innerHeight / 2;

  const updateMousePos = (e: MouseEvent) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  };

  window.addEventListener("mousemove", updateMousePos);

  const animate = () => {
    const bounds = viewer.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;

    const dx = mouseX - centerX;
    const dy = mouseY - centerY;

    const azimuth = dx * -0.05;
    const elevation = 80 + dy * -0.1;

    viewer.cameraOrbit = `${azimuth}deg ${elevation}deg 2.8m`;

    requestAnimationFrame(animate);
  };

  animate(); // запускаем анимацию

  return () => {
    window.removeEventListener("mousemove", updateMousePos);
  };
}, []);

  



  const handleHighlight = (highlight: boolean) => {
    const circle = document.getElementById('main-circle');
    if (circle) {
      circle.style.transition = 'box-shadow 4s ease';
      circle.style.boxShadow = highlight
        ? '0 0 25px rgba(158, 195, 255, 1), 120px 0 90px rgba(231, 240, 255, 1)'
        : '0 0 25px rgba(108, 164, 255, 1)';
    }
  };

  return (
    <section id='hero' className="relative snap-section pt-12 pb-12 px-4 sm:px-6 lg:px-8 min-h-screen bg-slate-900/40 flex items-center justify-center overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* Left side */}
        <div className="relative w-full md:w-1/2 flex flex-col items-center text-center md:items-start md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight animate-fade-up">
            <span>Reputation</span>{' '}
            <span
              className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent font-bold px-4 py-2 mx-2"
              style={{
                textShadow: '0 0 15px rgba(59, 130, 246, 0.4)',
                filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.3))',
                lineHeight: '1.2',
              }}
            >
              Scoring
            </span>
          </h1>

          <p className="text-xl text-slate-200 mb-7 max-w-xl leading-relaxed">
            Transform manual compliance into AI powered reputation intelligence. Monitor, assess, and act on reputational risks before they impact your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              onClick={() => scrollToSection('features')}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 border border-blue-500/50 hover:border-blue-400/50 shadow-lg hover:shadow-blue-500/25 transform hover:scale-105"
            >
              Find out more
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              onMouseEnter={() => handleHighlight(true)}
              onMouseLeave={() => handleHighlight(false)}
              className="border-2 border-slate-600 text-blue-500 px-8 py-4 rounded-lg font-semibold text-lg hover:border-blue-400 transition-all duration-300 hover:text-blue-200 transform hover:scale-105"
            >
              Request a demo
            </button>
          </div>
        </div>

        {/* Right side: 3D robot */}
        <div style={{ overflow: 'hidden' }} className="w-[120px] h-[160px] md:w-[600px] md:h-[300px] mx-auto md:mx-0 rounded-xl overflow-hidden mb-0 animate-blur-in">
          <model-viewer
            ref={modelViewerRef}
            src="/models/robohead.glb"
            alt="Robot"
            disable-zoom
            shadow-intensity="0"
            shadow-softness="0"
            exposure="0.4"
            environment-image="neutral"
            skybox-image="" 
            field-of-view="30deg"
            disable-pan
            disable-tap
            reveal="auto"
            style={{
              
              width: '100%',
              height: '100%',
              '--poster-color': 'transparent',
              '--progress-bar-color': 'transparent',
              background: 'transparent',
              pointerEvents: 'none',
              userSelect: 'none',
              display: 'block',
              objectFit: 'contain',

            }}
          />

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
