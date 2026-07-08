import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import SplashLoader from './components/SplashLoader';
import CustomCursor from './components/CustomCursor';
import Home from './pages/Home';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) return;

    // Initialize Lenis smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isLoading]);

  return (
    <Router>
      {/* Constant Noise Texture Overlay */}
      <div className="noise-overlay" />
      
      {/* Premium Cursor Tracker */}
      <CustomCursor />

      {/* Intro Load Screen & Page routing */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <SplashLoader key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        )}
      </AnimatePresence>
    </Router>
  );
}

export default App;
