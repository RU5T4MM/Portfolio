import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Briefcase, Award, GraduationCap, Target, Eye, Sparkles } from 'lucide-react';
import { personalInfo, experiences, education } from '../constants/data';

const About = () => {
  const [activeTab, setActiveTab] = useState('story'); // story, timeline, values

  return (
    <section id="about" className="py-24 relative px-6 border-b border-neutral-900/60 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col items-start space-y-2 mb-12">
          <span className="text-xs font-mono tracking-widest text-violet-400 uppercase">&lt;01 // PROFILE&gt;</span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Professional <span className="font-semibold text-reveal font-sans">Story</span>
          </h2>
        </div>

        {/* Section Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column Tabs */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <button
              onClick={() => setActiveTab('story')}
              className={`p-4 rounded-xl text-left border transition-all duration-300 cursor-pointer ${
                activeTab === 'story'
                  ? 'bg-violet-600/10 border-violet-500/30 text-white shadow-[0_0_15px_rgba(139,92,246,0.08)]'
                  : 'bg-neutral-900/20 border-neutral-800/40 text-neutral-400 hover:bg-neutral-900/40 hover:text-neutral-200'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${activeTab === 'story' ? 'bg-violet-600 text-white' : 'bg-neutral-800 text-neutral-400'}`}>
                  <UserIcon />
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-wide">The Narrative</h3>
                  <p className="text-[10px] text-neutral-500 font-mono tracking-wider">CAREER JOURNEY & MISSION</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('timeline')}
              className={`p-4 rounded-xl text-left border transition-all duration-300 cursor-pointer ${
                activeTab === 'timeline'
                  ? 'bg-cyan-600/10 border-cyan-500/30 text-white shadow-[0_0_15px_rgba(6,182,212,0.08)]'
                  : 'bg-neutral-900/20 border-neutral-800/40 text-neutral-400 hover:bg-neutral-900/40 hover:text-neutral-200'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${activeTab === 'timeline' ? 'bg-cyan-600 text-white' : 'bg-neutral-800 text-neutral-400'}`}>
                  <GraduationCap size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-wide">Chronology</h3>
                  <p className="text-[10px] text-neutral-500 font-mono tracking-wider">EDUCATION & MILESTONES</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('values')}
              className={`p-4 rounded-xl text-left border transition-all duration-300 cursor-pointer ${
                activeTab === 'values'
                  ? 'bg-pink-600/10 border-pink-500/30 text-white shadow-[0_0_15px_rgba(236,72,153,0.08)]'
                  : 'bg-neutral-900/20 border-neutral-800/40 text-neutral-400 hover:bg-neutral-900/40 hover:text-neutral-200'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${activeTab === 'values' ? 'bg-pink-600 text-white' : 'bg-neutral-800 text-neutral-400'}`}>
                  <Target size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-wide">Vision & Core</h3>
                  <p className="text-[10px] text-neutral-500 font-mono tracking-wider">STRENGTHS & OBJECTIVES</p>
                </div>
              </div>
            </button>
          </div>

          {/* Right Column Content Box */}
          <div className="lg:col-span-8 glassmorphism-card p-6 md:p-10 rounded-2xl min-h-[400px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {activeTab === 'story' && (
                <motion.div
                  key="story"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 text-left"
                >
                  <h3 className="text-xl font-medium text-white flex items-center space-x-2">
                    <span>The Journey of Muhamad Rustam</span>
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed font-light">
                    {personalInfo.aboutMe}
                  </p>
                  <p className="text-neutral-400 text-sm leading-relaxed font-light">
                    Graduated with a B.Tech in Computer Science, I started building frontend solutions with jQuery and React. Today, as a full-stack developer at <strong>DigiCoders Technologies</strong>, I engineer secure, optimized RESTful APIs and modern React frontends that load fast and look premium.
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-900 text-left">
                    <div>
                      <h4 className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">ROLE</h4>
                      <p className="text-xs text-neutral-200 font-medium">MERN Developer</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">CURRENT LOCATION</h4>
                      <p className="text-xs text-neutral-200 font-medium">Lucknow / Bhatni, India</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'timeline' && (
                <motion.div
                  key="timeline"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 text-left"
                >
                  <h3 className="text-xl font-medium text-white flex items-center space-x-2">
                    <span>Academic Chronology</span>
                  </h3>
                  
                  {/* Vertical Timeline */}
                  <div className="space-y-6 relative before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-neutral-800">
                    {education.map((edu) => (
                      <div key={edu.id} className="relative pl-8 flex flex-col md:flex-row md:justify-between items-start gap-2">
                        {/* Bullet */}
                        <div className="absolute left-1 top-1.5 w-3.5 h-3.5 rounded-full bg-cyan-500 border-4 border-neutral-950 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                        
                        <div>
                          <h4 className="text-sm font-semibold text-neutral-200">{edu.degree}</h4>
                          <p className="text-xs text-neutral-400 font-medium">{edu.school}</p>
                          <p className="text-[11px] text-neutral-500 max-w-md mt-1 leading-relaxed">{edu.details}</p>
                        </div>

                        <span className="text-[10px] font-mono tracking-widest text-cyan-400 bg-cyan-600/5 border border-cyan-500/10 px-2 py-0.5 rounded-full whitespace-nowrap mt-1 md:mt-0">
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'values' && (
                <motion.div
                  key="values"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 text-left"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Mission */}
                    <div className="space-y-2 border border-neutral-900 bg-neutral-950/20 p-4 rounded-xl">
                      <h4 className="text-xs font-mono text-pink-400 tracking-wider flex items-center space-x-1.5">
                        <Target size={12} />
                        <span>MISSION</span>
                      </h4>
                      <p className="text-xs text-neutral-400 leading-relaxed font-light">{personalInfo.mission}</p>
                    </div>

                    {/* Vision */}
                    <div className="space-y-2 border border-neutral-900 bg-neutral-950/20 p-4 rounded-xl">
                      <h4 className="text-xs font-mono text-violet-400 tracking-wider flex items-center space-x-1.5">
                        <Eye size={12} />
                        <span>VISION</span>
                      </h4>
                      <p className="text-xs text-neutral-400 leading-relaxed font-light">{personalInfo.vision}</p>
                    </div>
                  </div>

                  {/* Strengths and Goals */}
                  <div className="pt-4 border-t border-neutral-900 space-y-4">
                    <div>
                      <h4 className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase mb-2">Core Strengths</h4>
                      <div className="flex flex-wrap gap-2">
                        {personalInfo.strengths.map((str, idx) => (
                          <span key={idx} className="text-[10px] font-mono text-neutral-300 bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded-md">
                            {str}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase mb-2">Active Technical Goals</h4>
                      <ul className="text-xs text-neutral-400 space-y-1.5 list-disc list-inside font-light">
                        {personalInfo.goals.map((goal, idx) => (
                          <li key={idx}>{goal}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

// Helper User Icon
const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

export default About;
