import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Mail, Download, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import Card3D from './Card3D';
import { personalInfo } from '../constants/data';

const Hero = ({ onViewResume }) => {
  const titles = [
    "MERN Stack Developer",
    "React Developer",
    "Node.js Developer",
    "JavaScript Engineer",
    "Full Stack Engineer",
    "Creative Web Developer"
  ];
  
  const [currentTitleIdx, setCurrentTitleIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullText = titles[currentTitleIdx];
    
    // Typing speed configurations
    const typeSpeed = isDeleting ? 35 : 75;
    const holdTime = 1800; // time to hold word

    const handleType = () => {
      if (!isDeleting) {
        setTypedText(fullText.substring(0, typedText.length + 1));
        if (typedText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), holdTime);
          return;
        }
      } else {
        setTypedText(fullText.substring(0, typedText.length - 1));
        if (typedText === '') {
          setIsDeleting(false);
          setCurrentTitleIdx((prev) => (prev + 1) % titles.length);
          return;
        }
      }
      timer = setTimeout(handleType, typeSpeed);
    };

    timer = setTimeout(handleType, typeSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentTitleIdx]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const triggerCVDownload = () => {
    alert("Downloading Muhamad Rustam's Resume PDF.");
  };

  return (
    <section className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden px-6">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Typography Block */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left order-2 lg:order-1">
          {/* Subtitle Accent */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex items-center space-x-2.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-600/5 text-xs font-mono tracking-widest text-violet-400 uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-ping" />
            <span>Available for Hire</span>
          </motion.div>

          {/* Large Headline */}
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl md:text-7xl font-extralight tracking-tight text-white leading-tight"
            >
              Hi, I'm <br />
              <span className="font-semibold text-reveal font-sans uppercase">
                {personalInfo.name}
              </span>
            </motion.h1>

            {/* Typewriter Display */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-xl sm:text-3xl font-mono text-neutral-400 flex items-center h-10"
            >
              <span className="text-cyan-400 font-semibold">&gt;&nbsp;</span>
              <span>{typedText}</span>
              <span className="w-1 h-6 bg-cyan-400 ml-1.5 animate-pulse" />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="text-neutral-400 text-sm sm:text-base max-w-lg leading-relaxed font-light"
          >
            {personalInfo.aboutMe}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold text-xs tracking-wider uppercase hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-[0_0_25px_rgba(139,92,246,0.3)] cursor-pointer flex items-center space-x-2"
            >
              <span>Hire Me</span>
              <ArrowUpRight size={14} />
            </button>
            
            <button
              onClick={onViewResume}
              className="px-6 py-3.5 rounded-full border border-neutral-800 text-white bg-neutral-900/60 hover:bg-neutral-800 hover:border-neutral-700 font-semibold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center space-x-2"
            >
              <span>View Resume</span>
            </button>

            <a
              href="/Muhamad_Rustam_Resume.pdf?v=2"
              download="Muhamad_Rustam_Resume.pdf"
              className="px-6 py-3.5 rounded-full border border-violet-500/20 text-violet-400 bg-violet-600/5 hover:bg-violet-600/10 hover:border-violet-500/40 font-semibold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center space-x-2"
            >
              <Download size={14} />
              <span>Download CV</span>
            </a>
          </motion.div>

          {/* Floaters - Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="flex items-center space-x-6 pt-6 border-t border-neutral-900 w-full max-w-sm text-neutral-500"
          >
            <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-600">Connect:</span>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition duration-300 flex items-center space-x-1.5 text-xs"
            >
              <FaGithub size={14} />
              <span className="font-mono">GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition duration-300 flex items-center space-x-1.5 text-xs"
            >
              <FaLinkedinIn size={14} />
              <span className="font-mono">LinkedIn</span>
            </a>
          </motion.div>
        </div>

        {/* Right Avatar Card Block */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, type: 'spring', stiffness: 50 }}
            className="w-72 sm:w-80 h-96 relative group cursor-grab"
          >
            <Card3D className="w-full h-full" maxRotation={15}>
              {/* Outer decorative glowing ring */}
              <div className="absolute inset-[-4px] bg-gradient-to-r from-violet-600 via-cyan-500 to-pink-500 rounded-2xl opacity-30 filter blur-[15px] group-hover:opacity-60 transition duration-500" />
              
              {/* Card Surface */}
              <div className="absolute inset-0 bg-[#0c0c10] border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between p-6">
                {/* Top Corner Details */}
                <div className="flex justify-between items-start text-[10px] font-mono text-neutral-500 tracking-widest uppercase">
                  <span>MERN // CORE</span>
                  <span>IP: 192.168.1.1</span>
                </div>

                {/* Avatar Placeholder / Visual */}
                <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-tr from-violet-600/30 to-cyan-500/10 border border-violet-500/20 flex items-center justify-center relative overflow-hidden shadow-inner my-6 group-hover:scale-105 transition-transform duration-500">
                  {/* Floating abstract code lines */}
                  <div className="absolute inset-0 opacity-15 flex flex-col justify-center items-center text-[10px] font-mono text-cyan-400 space-y-1 select-none">
                    <span>const dev = MuhamadRustam;</span>
                    <span>db.connect("mongodb");</span>
                    <span>express.use(auth);</span>
                    <span>react.render(App);</span>
                  </div>
                  {/* Avatar graphic (a glowing particle stack) */}
                  <div className="w-24 h-24 rounded-full bg-violet-600/30 glow-primary relative flex items-center justify-center">
                    <span className="text-4xl">⚡</span>
                  </div>
                </div>

                {/* Bottom details */}
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-white font-sans">{personalInfo.name}</h3>
                  <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                    <span>DigiCoders Developer</span>
                    <span className="text-violet-400">LUCKNOW, IN</span>
                  </div>
                </div>
              </div>
            </Card3D>
          </motion.div>
        </div>
      </div>

      {/* Down arrow indicator */}
      <div 
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer text-neutral-500 hover:text-white transition duration-300 flex flex-col items-center space-y-1"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase opacity-70">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
