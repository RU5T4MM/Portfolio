import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Sparkles, Layers, Briefcase, Award, MessageSquare, FileDown } from 'lucide-react';
import { personalInfo } from '../constants/data';

const FloatingDock = ({ onViewResume }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const dockItems = [
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills', icon: Sparkles },
    { id: 'projects', label: 'Projects', icon: Layers },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'certificates', label: 'Credentials', icon: Award },
    { id: 'contact', label: 'Contact', icon: MessageSquare },
  ];

  const handleNav = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResumeDownload = () => {
    if (onViewResume) {
      onViewResume();
    }
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 select-none pointer-events-none hidden md:block">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.6, type: 'spring', stiffness: 80 }}
        className="glassmorphism px-5 py-3 rounded-full flex items-center space-x-5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-auto border border-white/5 relative"
      >
        {dockItems.map((item, idx) => {
          const Icon = item.icon;
          const isHovered = hoveredIdx === idx;

          return (
            <div
              key={item.id}
              className="relative group"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Tooltip */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.8 }}
                    animate={{ opacity: 1, y: -45, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-1/2 -translate-x-1/2 bg-neutral-900 border border-neutral-800 text-[10px] font-mono tracking-widest text-neutral-300 px-2.5 py-1 rounded-md whitespace-nowrap shadow-xl"
                  >
                    {item.label}
                    <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-neutral-900 border-r border-b border-neutral-800 rotate-45" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Icon button */}
              <motion.button
                onClick={() => handleNav(item.id)}
                animate={{
                  scale: isHovered ? 1.25 : 1,
                  y: isHovered ? -5 : 0
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className={`p-2.5 rounded-full cursor-pointer flex items-center justify-center transition-colors duration-200 ${
                  isHovered ? 'bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]' : 'bg-neutral-900/60 text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <Icon size={18} />
              </motion.button>
            </div>
          );
        })}

        {/* Separator Line */}
        <div className="w-[1px] h-6 bg-neutral-800" />

        {/* Resume Download Action */}
        <div
          className="relative group"
          onMouseEnter={() => setHoveredIdx(dockItems.length)}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <AnimatePresence>
            {hoveredIdx === dockItems.length && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.8 }}
                animate={{ opacity: 1, y: -45, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                className="absolute left-1/2 -translate-x-1/2 bg-neutral-900 border border-neutral-800 text-[10px] font-mono tracking-widest text-neutral-300 px-2.5 py-1 rounded-md whitespace-nowrap shadow-xl"
              >
                Get CV
                <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-neutral-900 border-r border-b border-neutral-800 rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            onClick={handleResumeDownload}
            animate={{
              scale: hoveredIdx === dockItems.length ? 1.25 : 1,
              y: hoveredIdx === dockItems.length ? -5 : 0
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className={`p-2.5 rounded-full cursor-pointer flex items-center justify-center transition-colors duration-200 ${
              hoveredIdx === dockItems.length ? 'bg-cyan-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'bg-neutral-900/60 text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <FileDown size={18} />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default FloatingDock;
