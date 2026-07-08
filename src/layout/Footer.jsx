import React from 'react';
import { ChevronUp, Mail, Phone, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { personalInfo } from '../constants/data';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#030303] border-t border-neutral-900 pt-16 pb-24 relative select-none">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Profile Summary */}
        <div className="md:col-span-2 space-y-4">
          <h3 className="text-xl font-bold tracking-tight text-white">
            <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">MUHAMAD</span> RUSTAM
          </h3>
          <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
            High-performance full-stack web developer specializing in the MERN stack. Crafting robust APIs and premium interfaces.
          </p>
          {/* Social icons */}
          <div className="flex space-x-4 pt-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-violet-500 transition-colors duration-300"
              aria-label="GitHub Profile"
            >
              <FaGithub size={16} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-violet-500 transition-colors duration-300"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedinIn size={16} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-xs font-mono tracking-widest text-neutral-400 uppercase">Navigation</h4>
          <ul className="space-y-2.5 text-xs text-neutral-500">
            {['about', 'skills', 'projects', 'experience', 'services'].map((item) => (
              <li key={item}>
                <button
                  onClick={() => handleNav(item)}
                  className="hover:text-violet-400 transition-colors duration-200 capitalize cursor-pointer"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="text-xs font-mono tracking-widest text-neutral-400 uppercase">Contact</h4>
          <ul className="space-y-3 text-xs text-neutral-500">
            <li className="flex items-center space-x-2">
              <Mail size={14} className="text-violet-500" />
              <a href={`mailto:${personalInfo.email}`} className="hover:text-white transition">
                {personalInfo.email}
              </a>
            </li>
            <li className="flex items-center space-x-2">
              <Phone size={14} className="text-cyan-500" />
              <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="hover:text-white transition">
                {personalInfo.phone}
              </a>
            </li>
            <li className="flex items-start space-x-2">
              <MapPin size={14} className="text-pink-500 mt-0.5" />
              <span className="leading-relaxed">{personalInfo.location}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-neutral-900/60 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono tracking-wider text-neutral-600 gap-4">
        <div>
          © {new Date().getFullYear()} MUHAMAD RUSTAM. HANDCRAFTED IN LUCKNOW. ALL RIGHTS RESERVED.
        </div>
        <div className="flex items-center space-x-4">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-white transition">Terms of Service</a>
        </div>
      </div>

      {/* Scroll to Top Trigger */}
      <button
        onClick={scrollToTop}
        className="absolute right-6 top-[-24px] w-12 h-12 rounded-full bg-violet-600 border border-violet-500 flex items-center justify-center text-white hover:bg-violet-700 hover:scale-110 shadow-lg cursor-pointer transition-all duration-300"
        aria-label="Scroll to Top"
      >
        <ChevronUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;
