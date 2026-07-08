import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import CanvasBackground from '../components/CanvasBackground';
import Navbar from '../layout/Navbar';
import FloatingDock from '../layout/FloatingDock';
import Footer from '../layout/Footer';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Services from '../components/Services';
import Certificates from '../components/Certificates';
import GitHubSection from '../components/GitHubSection';
import Blog from '../components/Blog';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import ResumeModal from '../components/ResumeModal';

const Home = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Intersection Observer to trigger entry transitions (.reveal-up)
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-up');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const triggerWhatsApp = () => {
    const text = encodeURIComponent("Hi Rustam, I visited your MERN portfolio and would like to discuss a project.");
    window.open("https://wa.me/917905823236?text=" + text, '_blank');
  };

  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      {/* 3D constellations particles + Aurora blur backing */}
      <CanvasBackground />

      {/* Floating progress scroll bar */}
      <ScrollProgressBar />

      {/* Header Top Nav */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main className="relative z-10 w-full">
        {/* Sections are wrapped in .reveal-up for entrance animations */}
        <div className="reveal-up active">
          <Hero onViewResume={() => setIsResumeOpen(true)} />
        </div>
        
        <div className="reveal-up">
          <About />
        </div>

        <div className="reveal-up">
          <Skills />
        </div>

        <div className="reveal-up">
          <Projects />
        </div>

        <div className="reveal-up">
          <Experience />
        </div>

        <div className="reveal-up">
          <Services />
        </div>

        <div className="reveal-up">
          <Certificates />
        </div>

        <div className="reveal-up">
          <GitHubSection />
        </div>

        <div className="reveal-up">
          <Blog />
        </div>

        <div className="reveal-up">
          <Testimonials />
        </div>

        <div className="reveal-up">
          <Contact />
        </div>
      </main>

      {/* Resume Viewer overlay modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      {/* Floating WhatsApp Button */}
      <motion.button
        onClick={triggerWhatsApp}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring' }}
        className="fixed bottom-24 right-6 z-40 p-4 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-[0_4px_15px_rgba(37,211,102,0.4)] hover:shadow-[0_4px_25px_rgba(37,211,102,0.6)] cursor-pointer flex items-center justify-center transition-all duration-300 hover:scale-110 group"
        aria-label="Contact on WhatsApp"
      >
        <FaWhatsapp size={22} className="text-white" />
        <span className="absolute right-14 bg-neutral-900 border border-neutral-800 text-[10px] font-mono tracking-widest text-neutral-300 px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-xl pointer-events-none">
          WhatsApp Chat
        </span>
      </motion.button>

      {/* Bottom Floating Nav Bar (Apple dock) */}
      <FloatingDock onViewResume={() => setIsResumeOpen(true)} />

      {/* Footer information blocks */}
      <Footer />
    </div>
  );
};

// Sub-component: Scroll Progress Bar indicator at very top
const ScrollProgressBar = () => {
  const [scrollProgress, setScrollProgress] = React.useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] bg-neutral-900/50 z-50 pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-violet-500 via-cyan-400 to-pink-500 shadow-[0_0_10px_rgba(139,92,246,0.8)]"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
};

export default Home;
