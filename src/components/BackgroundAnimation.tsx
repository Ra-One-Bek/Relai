'use client';

import React, { useEffect, useRef } from 'react';

const BackgroundAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let tBlue = 0;
    let tRed = 0;

    let lastFrameTime = performance.now();
    const targetFPS = 30;

    const draw = (now: number) => {
      const delta = now - lastFrameTime;
      if (delta < 1000 / targetFPS) {
        animationRef.current = requestAnimationFrame(draw);
        return;
      }

      lastFrameTime = now;

      if (!ctx || !canvas) return;

      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const baseRadiusBlue = 220;
      const baseRadiusRed = 110;
      const lineCount = 45;
      const angleStep = 0.07;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = 0.35;

      for (let j = 0; j < lineCount; j++) {
        const isBlue = j % 2 === 0;
        const t = isBlue ? tBlue : tRed;
        const radius = (isBlue ? baseRadiusBlue : baseRadiusRed) + j * 4.5;
        const waveCount = isBlue ? 5 : 3;
        const waveStrength = isBlue ? 25 : 15;
        const phase = t + j * 0.1;

        ctx.beginPath();
        for (let angle = 0; angle < Math.PI * 2; angle += angleStep) {
          const wave = Math.sin(angle * waveCount + phase) * waveStrength;
          const r = radius + wave;
          const x = r * Math.cos(angle);
          const y = r * Math.sin(angle);
          if (angle === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath(); // ✅ исправляет разрыв
        ctx.strokeStyle = isBlue
          ? 'rgba(185, 226, 255, 1)'
          : 'rgba(172, 198, 255, 1)';
        ctx.stroke();
      }

      ctx.restore();

      tBlue += 0.008;
      tRed += 0.006;

      animationRef.current = requestAnimationFrame(draw);
    };

    animationRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none bg-slate-900"
      
    />
  );
};

export default BackgroundAnimation;
