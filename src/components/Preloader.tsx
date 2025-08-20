import React, { useEffect, useState } from 'react';
import '../CSS/Preloader.css';

const Preloader = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-black via-slate-900 to-black text-white font-mono">
      <div className="text-3xl font-bold tracking-widest text-cyan-400 mb-6 animate-pulse">
        LOADING<span className="animate-blink">_</span>
      </div>

      <div className="relative w-72 h-3 bg-gray-800 rounded overflow-hidden shadow-inner">
        <div
          className="absolute top-0 left-0 h-full bg-cyan-400 transition-all duration-200 shadow-md animate-glow"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-4 text-sm text-gray-400 tracking-widest">{progress}%</p>
    </div>
  );
};

export default Preloader;
