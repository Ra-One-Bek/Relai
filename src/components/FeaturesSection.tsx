'use client';




import React, { useRef, useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { throttle } from 'lodash';








import {
  AlarmClock,
  Cable,
  Hourglass,
  Puzzle,
  RefreshCw,
  Rocket,
  Activity,
} from 'lucide-react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  easeInOut,
} from 'framer-motion';
import '../CSS/FeaturesSection.css';




const Gear3D = dynamic(() => import('./Gear3D'), { ssr: false });




const cards = [
  {
    icon: Hourglass,
    front: 'Manual checks',
    back: 'Manual reputation checks cost 40+ hours per month per analyst.',
    x: -200,
    y: 60,
    rotateZ: -15,
  },
  {
    icon: AlarmClock,
    front: 'Detection of violations',
    back: 'Critical ESG violations discovered weeks after they occur.',
    x: 50,
    y: 150,
    rotateZ: 0,
  },
  {
    icon: Cable,
    front: 'Legacy systems',
    back: 'Legacy systems require expensive custom integrations.',
    x: 300,
    y: 60,
    rotateZ: 15,
  },
];




const FlipCard = ({
  icon: Icon,
  front,
  back,
  x,
  y,
  rotateZ,
  shineActive,
  index,
}: any) => {
  const { scrollYProgress } = useScroll();


  // useTransform для позиций и поворотов
  const translateX = useTransform(scrollYProgress, [0, 0.2], [0, x]);
  const rotate = useTransform(scrollYProgress, [0, 0.2], [0, rotateZ]);
  const rotateY = useTransform(scrollYProgress, [0, 0.2], [0, 180]);


  // useSpring для плавности с мягкими настройками
  const springConfig = { damping: 40, stiffness: 60, mass: 0.5 };
  const translateXSpring = useSpring(translateX, springConfig);
  const rotateSpring = useSpring(rotate, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);


  // Плавное "плавание" вверх-вниз с задержкой, мемоизируем чтобы не пересоздавать
  const floatY = useMemo(() => ({
    y: [0, -2, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: easeInOut,
      delay: index * 0.6,
    },
  }), [index]);


  return (
    <motion.div
      className="flip-card"
      style={{
        x: translateXSpring,
        rotateZ: rotateSpring,
        y,
        willChange: 'transform', // ускорение рендеринга
      }}
      animate={floatY}
    >
      <motion.div
        className="flip-inner"
        style={{
          rotateY: rotateYSpring,
          willChange: 'transform',
        }}
      >
        <div
          className={`flip-front card-glow ${shineActive ? 'shine-active' : ''}`}
          style={{ animationDelay: `${index * 0.7}s` }}
        >
          <Icon className="mb-4 w-8 h-8" />
          <p className="text-center">{front}</p>
        </div>
        <div
          className={`flip-back text-sm card-glow ${shineActive ? 'shine-active' : ''}`}
          style={{ animationDelay: `${index * 0.7}s` }}
        >
          <Icon className="mb-4 w-8 h-8" />
          {back}
        </div>
      </motion.div>
    </motion.div>
  );
};






























const relaiCards = [
  {
    title: 'Onboarding',
    text: 'Streamline the onboarding process by efficiently screening new clients and partners. Ensure quick verification of identity and background checks, reducing manual effort and accelerating compliance workflows.',
    color: 'rgb(147 197 253)', // sky-400
    backgroundColor: 'rgba(21, 64, 113, 0.6)',
  },
  {
    title: 'KYC Monitoring',
    text: 'Perform real-time, continuous monitoring of clients to detect any changes or red flags. Maintain ongoing compliance with regulations by automatically tracking and assessing risk factors throughout the customer lifecycle.',
    color: 'rgb(132 204 22)', // lime-400
    backgroundColor: 'rgba(80, 94, 110, 0.74)',
  },
  {
    title: 'Risk & Compliance',
    text: 'Enable continuous risk evaluation and compliance management with minimal manual intervention. Automate alerts and reporting to stay ahead of regulatory requirements and mitigate potential compliance breaches effectively.',
    color: 'rgb(251 191 36)', // amber-400
    backgroundColor: 'rgba(0, 116, 248, 0.45)',
  },
];






const FeaturesSection: React.FC = () => {
  const videoSectionRef = useRef<HTMLDivElement | null>(null);
  const gearSectionRef = useRef<HTMLDivElement | null>(null);
  const challengeSectionRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeShineIndex, setActiveShineIndex] = useState(0);


  const [vh, setVh] = useState(1000);
  const [bgDark, setBgDark] = useState(false);
  const [showGearBg, setShowGearBg] = useState(true);


  // refs на карточки (можно оставить, но мы НЕ используем scrollIntoView для позиционирования)
  const relaiCardRefs = useRef<(HTMLDivElement | null)[]>([]);


  // флаг чтобы временно игнорировать автоматическое обновление индекса при прокрутке после клика
  const ignoreScrollRef = useRef(false);
  const ignoreTimeoutRef = useRef<number | null>(null);


  const scrollToCard = (index: number) => {
    const section = videoSectionRef.current;
    if (!section) return;


    // абсолютная позиция секции на странице
    const rect = section.getBoundingClientRect();
    const docTop = window.scrollY || window.pageYOffset;
    const sectionTop = rect.top + docTop;
    const sectionHeight = rect.height;
    const viewportHeight = window.innerHeight;


    let target = sectionTop; // default start


    if (index === 0) {
      // начало блока
      target = sectionTop;
    } else if (index === 1) {
      // центр блока
      target = sectionTop + sectionHeight / 2 - viewportHeight / 2;
    } else if (index === 2) {
      // конец блока (так чтобы низ секции совпал с низом viewport)
      target = sectionTop + sectionHeight - viewportHeight;
    }


    // clamp
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - viewportHeight);
    if (target < 0) target = 0;
    if (target > maxScroll) target = maxScroll;


    // блокируем обработчик прокрутки на 900ms чтобы он не перезаписал activeCardIndex
    ignoreScrollRef.current = true;
    if (ignoreTimeoutRef.current) window.clearTimeout(ignoreTimeoutRef.current);
    ignoreTimeoutRef.current = window.setTimeout(() => {
      ignoreScrollRef.current = false;
      ignoreTimeoutRef.current = null;
    }, 900);


    // обновляем индекс UI и скроллим
    setActiveCardIndex(index);
    window.scrollTo({ top: Math.round(target), behavior: 'smooth' });
  };


  useEffect(() => {
    const interval = setInterval(() => {
      setActiveShineIndex((prev) => (prev + 1) % cards.length);
    }, 1000);


    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    if (typeof window !== 'undefined') {
      setVh(window.innerHeight);
    }
  }, []);


  useEffect(() => {
    const handleScroll = () => {
      if (!videoSectionRef.current) return;


      const rect = videoSectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const isApproachingVideo = rect.top < windowHeight && rect.bottom > 0;
      setBgDark(isApproachingVideo);
    };


    window.addEventListener('scroll', handleScroll);
    handleScroll();


    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const { scrollY } = useScroll();
  const springScroll = useSpring(scrollY, {
    damping: 30,
    stiffness: 100,
    mass: 0.5,
  });


  useMotionValueEvent(springScroll, 'change', (latest) => {
    const video = videoRef.current;
    if (video) {
      const speed = Math.min(Math.max((latest / 1000) * 0.9, 0.3), 1.5);
      video.playbackRate = speed;
    }
  });


  const [activeCardIndex, setActiveCardIndex] = useState(0);


  const { scrollYProgress } = useScroll({
    target: videoSectionRef,
    offset: ['start end', 'end start'],
  });


  const xOffset = useTransform(scrollYProgress, [0, 1], [0, -300]);


  useEffect(() => {
    if (!scrollYProgress) return;


    const handleChange = throttle((value: number) => {
      // если недавно кликнули — игнорируем автообновление
      if (ignoreScrollRef.current) return;


      const totalCards = relaiCards.length;
      const step = 1 / totalCards;


      let index = 0;
      for (let i = 0; i < totalCards; i++) {
        if (value >= i * step && value < (i + 1) * step) {
          index = i;
          break;
        }
      }
      if (value >= 1) index = totalCards - 1;


      setActiveCardIndex(index);
    }, 50);


    const unsubscribe = scrollYProgress.onChange(handleChange);


    return () => {
      unsubscribe();
      handleChange.cancel();
    };
  }, [scrollYProgress]);


  const videos = ['/video/world.mp4', '/video/world2.mp4', '/video/aihead.mp4'];
  const videoOpacity = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [0, 1, 1, 0]);


  return (
    <section
      id="features"
      className={`transition-colors duration-700 text-white ${bgDark ? 'bg-slate-950' : 'bg-slate-950/20'}`}
    >
      {/* Challenges Section */}
      <div ref={challengeSectionRef} className="relative h-[400vh]">
        <div className="sticky top-0 h-screen flex items-center justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl px-6 w-full">
            <div className="sticky top-1/2 transform -translate-y-1/2 h-fit self-center z-10">
              <h2 className="text-4xl font-bold mb-4">Current Challenges</h2>
              <p className="text-lg text-slate-300 w-80">
                These are the key inefficiencies most compliance and risk teams face today.
              </p>
            </div>
            <div className="relative h-[500px] mt-4 z-10 pl-8 flex items-center">
              {cards.map((card, i) => (
                <FlipCard
                  key={i}
                  index={i}
                  icon={card.icon}
                  front={card.front}
                  back={card.back}
                  x={card.x}
                  y={card.y}
                  rotateZ={card.rotateZ}
                  shineActive={activeShineIndex === i}
                />
              ))}
            </div>
          </div>
        </div>
      </div>


      {/* Video & Relai Cards */}
      <div id="how-relai" ref={videoSectionRef} className="relative h-[400vh] rounded-2xl">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {videos.map((src, i) => (
            <motion.video
              key={i}
              ref={i === 0 ? videoRef : undefined}
              autoPlay
              muted
              loop
              playsInline
              className="absolute top-0 left-0 w-full h-full object-cover z-[-1]"
              style={{
                opacity: activeCardIndex === i ? videoOpacity : 0,
                transition: 'opacity 0.8s ease-in-out',
              }}
            >
              <source src={src} type="video/mp4" />
            </motion.video>
          ))}


          <div className="relative z-10 flex flex-col lg:flex-row justify-between h-full p-10">
            <div className="max-w-xl self-center">
              <h2 className="text-5xl font-bold mb-6 leading-tight">How Relai Works</h2>


              <div className="flex flex-col gap-4 max-w-md">
                {relaiCards.map((card, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-xl shadow-md cursor-pointer transition ${
                      i === activeCardIndex ? 'bg-white text-slate-900 font-semibold scale-105' : 'bg-slate-700 text-slate-300 opacity-70'
                    }`}
                    onClick={() => {
                      // при клике — скроллим к соответствующей позиции секции
                      scrollToCard(i);
                    }}
                    style={{
                      backgroundColor: i === activeCardIndex ? card.backgroundColor : undefined,
                      color: i === activeCardIndex ? card.color : undefined,
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <h3 className="text-xl mb-1">{card.title}</h3>
                  </div>
                ))}
              </div>
            </div>


            {/* Animated Cards (right block) */}
            <div className="absolute top-1/2 right-20 transform -translate-y-1/2 w-[400px] h-[200px]">
              {relaiCards.map((card, i) => (
                <div
                  key={i}
                  ref={(el) => (relaiCardRefs.current[i] = el)}
                  className="absolute top-0 left-0 w-full h-full p-6 rounded-xl backdrop-blur-lg text-slate-100 shadow-md transition-opacity duration-300"
                  style={{
                    backgroundColor: card.backgroundColor,
                    color: card.color,
                    opacity: activeCardIndex === i ? 1 : 0,
                    pointerEvents: activeCardIndex === i ? 'auto' : 'none',
                    transition: 'opacity 0.3s ease',
                  }}
                >
                  <h3 className="text-xl font-semibold mb-2" style={{ color: card.color }}>
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-200">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>




      {/* Gear Section (Key Features) */}
      <div
        ref={gearSectionRef}
        id="key-features"
        className="relative min-h-screen flex items-center justify-center h-[150vh] px-4 py-32 bg-transparent"
      >








        {/* Glow Background */}
        <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-100 opacity-40 blur-3xl z-0 pointer-events-none" />




        {/* 3D Gear */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] z-0">
          <Gear3D />
        </div>




        {/* Cards Around Gear */}
        {[
          {
            icon: Puzzle,
            title: 'API-First Architecture',
            desc: 'Seamless integration with existing compliance workflows',
            style: 'top-[30%] left-[19%]',
          },
          {
            icon: Activity,
            title: 'Real-Time Data',
            desc: 'Monitor reputation changes as they happen',
            style: 'top-[25%] right-[20%]',
          },
          {
            icon: RefreshCw,
            title: 'Case-Based Risk Modeling',
            desc: 'Relai adapts risk models to your specific screening goals',
            style: 'bottom-[25%] left-[23%]',
          },
          {
            icon: Rocket,
            title: 'AI-Powered Team Replacement',
            desc: 'Free your team from manual analysis with automation',
            style: 'bottom-[30%] right-[23%]',
          },
        ].map((item, i) => (
         <div
            key={i}
            className={`absolute w-64 text-left text-white p-4 rounded-xl backdrop-blur-md shadow-md gear-card-animate delay-[${i * 75}ms] ${item.style}`}
          >
            <item.icon className="w-6 h-6 mb-3 text-indigo-300" />
            <h4 className="text-lg font-semibold mb-1">{item.title}</h4>
            <p className="text-sm text-slate-300 leading-snug">{item.desc}</p>
          </div>




        ))}
      </div>








      {/* Flip Card Style */}
      <style>{`
        .flip-card {
          position: absolute;
          width: 240px;
          height: 240px;
          transform-style: preserve-3d;
        }
        .flip-inner {
          width: 100%;
          height: 100%;
          transition: transform 0.8s;
          transform-style: preserve-3d;
        }
        .flip-front,
        .flip-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          background-color: #1e293b;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 1rem;
          padding: 1rem;
        }
        .flip-back {
          transform: rotateY(180deg);
          background-color: #272f44ff;
          color: white;
        }
      `}</style>
    </section>
  );
};




export default FeaturesSection;









