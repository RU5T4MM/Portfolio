import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Code, Cpu, Database, Wrench } from 'lucide-react';
import { skillsData } from '../constants/data';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');

  const categories = [
    { id: 'frontend', name: 'Frontend', icon: Code, color: 'text-violet-400', glow: 'glow-primary' },
    { id: 'backend', name: 'Backend', icon: Cpu, color: 'text-cyan-400', glow: 'glow-secondary' },
    { id: 'database', name: 'Database', icon: Database, color: 'text-pink-400', glow: 'box-shadow: 0 0 40px -5px rgba(236,72,153,0.25)' },
    { id: 'tools', name: 'Developer Tools', icon: Wrench, color: 'text-emerald-400', glow: 'box-shadow: 0 0 40px -5px rgba(16,185,129,0.25)' }
  ];

  const getSkills = () => {
    return skillsData[activeCategory] || [];
  };

  return (
    <section id="skills" className="py-24 relative px-6 border-b border-neutral-900/60 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-start space-y-2 mb-12">
          <span className="text-xs font-mono tracking-widest text-violet-400 uppercase">&lt;02 // CAPABILITIES&gt;</span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Technical <span className="font-semibold text-reveal font-sans">Skills</span>
          </h2>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-2.5 mb-10 border-b border-neutral-900 pb-6 text-left">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center space-x-2 px-5 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? 'bg-neutral-900 border-violet-500/30 text-white shadow-[0_0_15px_rgba(139,92,246,0.1)]'
                    : 'bg-transparent border-neutral-900 text-neutral-400 hover:text-neutral-200 hover:border-neutral-800'
                }`}
              >
                <Icon size={14} className={isActive ? cat.color : 'text-neutral-500'} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left"
        >
          {getSkills().map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              className="glassmorphism-card p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between"
            >
              {/* Corner Glow Accent */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-violet-600/10 to-transparent rounded-bl-full pointer-events-none" />

              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold text-neutral-200">{skill.name}</span>
                <span className="text-[10px] font-mono tracking-widest text-violet-400 bg-violet-600/5 px-2 py-0.5 rounded border border-violet-500/10">
                  {skill.level}% Proficiency
                </span>
              </div>

              {/* Progress Line */}
              <div className="space-y-1.5">
                <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                  />
                </div>
                <div className="flex justify-between text-[9px] font-mono text-neutral-500 tracking-wider">
                  <span>FOUNDATIONAL</span>
                  <span>ADVANCED</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Summary Note */}
        <div className="mt-12 glassmorphism p-5 rounded-2xl flex items-start space-y-2 md:space-y-0 md:space-x-4 border border-violet-500/10 text-left">
          <div className="p-2 rounded-lg bg-violet-600/10 text-violet-400 flex-shrink-0 mt-0.5">
            <Sparkles size={16} />
          </div>
          <div>
            <h4 className="text-xs font-semibold text-neutral-200 tracking-wider uppercase">Production Engineering Standard</h4>
            <p className="text-xs text-neutral-400 leading-relaxed font-light mt-1">
              Every technology listed is utilized actively following SOLID patterns, proper error checking, asynchronous state controls, and semantic optimization. Checked against digicoders enterprise standards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
