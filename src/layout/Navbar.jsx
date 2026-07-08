import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { personalInfo } from '../constants/data';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center space-x-2 text-white font-bold text-xl font-sans tracking-wide hover:opacity-80 transition"
        >
          <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">MUHAMAD</span>
          <span className="font-light text-neutral-400">RUSTAM</span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-neutral-300">
          {['about', 'skills', 'projects', 'experience', 'services', 'contact'].map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className="hover:text-violet-400 capitalize cursor-pointer transition-colors duration-200"
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Header CTAs */}
        <div className="flex items-center space-x-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition hidden sm:inline-block"
            aria-label="GitHub Profile"
          >
            <FaGithub size={20} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition hidden sm:inline-block"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedinIn size={20} />
          </a>
          <button
            onClick={() => handleNavClick('contact')}
            className="px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-violet-500/30 text-white bg-violet-600/10 hover:bg-violet-600/25 hover:border-violet-500 transition duration-300 cursor-pointer shadow-[0_0_15px_rgba(139,92,246,0.1)]"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
