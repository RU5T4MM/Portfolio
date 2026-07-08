import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../constants/data';

const Testimonials = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const timerRef = useRef(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % testimonials.length);
    }, 6000); // 6 seconds slide interval
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    resetTimer();
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % testimonials.length);
    resetTimer();
  };

  const activeTestimonial = testimonials[currentIdx];

  return (
    <section id="testimonials" className="py-24 relative px-6 border-b border-neutral-900/60 select-none overflow-hidden">
      {/* Decorative blurred glow backdrop spot */}
      <div className="absolute top-[40%] right-[-10%] w-80 h-80 bg-violet-600/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center space-y-2 mb-16 text-center">
          <span className="text-xs font-mono tracking-widest text-violet-400 uppercase">&lt;09 // RECOMMENDATIONS&gt;</span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Client <span className="font-semibold text-reveal font-sans">Endorsements</span>
          </h2>
        </div>

        {/* Testimonials Slider Wrapper */}
        <div className="relative glassmorphism-card p-8 md:p-14 rounded-2xl border border-white/5 relative min-h-[300px] flex flex-col justify-between items-center text-center">
          {/* Quote mark decorator */}
          <div className="absolute top-6 left-8 text-violet-500/10">
            <Quote size={80} strokeWidth={1} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-6 w-full relative z-10 flex flex-col items-center justify-between"
            >
              {/* Feedback text */}
              <p className="text-sm md:text-base text-neutral-300 leading-relaxed font-light italic max-w-2xl">
                "{activeTestimonial.feedback}"
              </p>

              {/* Client Info details */}
              <div className="flex flex-col items-center space-y-3 pt-4">
                <img
                  src={activeTestimonial.avatar}
                  alt={activeTestimonial.name}
                  className="w-14 h-14 rounded-full object-cover border border-violet-500/30 glow-primary"
                />
                <div>
                  <h4 className="text-sm font-semibold text-white">{activeTestimonial.name}</h4>
                  <p className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase mt-0.5">
                    {activeTestimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center w-full mt-8 pt-6 border-t border-neutral-900/60 z-10">
            {/* Dots indicators */}
            <div className="flex space-x-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentIdx(idx);
                    resetTimer();
                  }}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIdx === idx ? 'w-4 bg-violet-500' : 'bg-neutral-800 hover:bg-neutral-700'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex space-x-2">
              <button
                onClick={handlePrev}
                className="p-2 rounded-full border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition cursor-pointer"
                aria-label="Previous Slide"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={handleNext}
                className="p-2 rounded-full border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition cursor-pointer"
                aria-label="Next Slide"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
