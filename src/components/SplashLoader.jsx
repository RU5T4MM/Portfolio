import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SplashLoader = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const loadingTexts = [
    "INITIALIZING PORTFOLIO...",
    "COMPILING DESIGN SYSTEM...",
    "ESTABLISHING DATABASE CONNECTIONS...",
    "WELCOME TO MUHAMAD RUSTAM"
  ];

  useEffect(() => {
    // Increment progress counter
    const duration = 2000; // 2 seconds total loading
    const intervalTime = 20;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setCount((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 400);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Update text indices at thresholds
  useEffect(() => {
    if (count < 25) setTextIndex(0);
    else if (count < 55) setTextIndex(1);
    else if (count < 85) setTextIndex(2);
    else setTextIndex(3);
  }, [count]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ 
        y: '-100%',
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
      }}
      className="fixed inset-0 z-50 bg-[#050505] flex flex-col justify-between p-8 md:p-16 select-none"
    >
      {/* Header */}
      <div className="flex justify-between items-center text-xs tracking-[0.2em] text-neutral-500 font-mono">
        <div>MUHAMAD RUSTAM</div>
        <div>PORTFOLIO v2026</div>
      </div>

      {/* Center content */}
      <div className="flex flex-col items-start max-w-4xl mx-auto w-full">
        <div className="overflow-hidden mb-2">
          <AnimatePresence mode="wait">
            <motion.p
              key={textIndex}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="text-xs font-mono tracking-[0.3em] text-violet-500 h-6"
            >
              {loadingTexts[textIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <h1 className="text-4xl md:text-7xl font-light tracking-tight text-white mb-6">
          Creative Full-Stack <span className="font-semibold text-reveal font-sans">MERN</span> Developer
        </h1>

        {/* Progress Bar Container */}
        <div className="w-full h-[2px] bg-neutral-900 relative rounded-full overflow-hidden">
          <motion.div 
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-violet-500 via-cyan-500 to-pink-500 glow-primary"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>

      {/* Footer / Counters */}
      <div className="flex justify-between items-end w-full">
        <div className="text-xs text-neutral-500 font-mono tracking-widest uppercase hidden md:block max-w-xs">
          Engineered for top product engineering teams
        </div>
        <div className="text-7xl md:text-9xl font-light font-sans tracking-tighter text-neutral-300 tabular-nums">
          {Math.floor(count)}%
        </div>
      </div>
    </motion.div>
  );
};

export default SplashLoader;
