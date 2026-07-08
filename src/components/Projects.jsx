import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, GitBranch, Terminal, Shield, ListChecks, Layers, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Card3D from './Card3D';
import { projects } from '../constants/data';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['all', 'Full Stack MERN', 'Frontend Design', 'Business Showcase'];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative px-6 border-b border-neutral-900/60 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-start space-y-2 mb-12">
          <span className="text-xs font-mono tracking-widest text-violet-400 uppercase">&lt;03 // CASE STUDIES&gt;</span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Featured <span className="font-semibold text-reveal font-sans">Projects</span>
          </h2>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap gap-2.5 mb-12 text-left">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 border cursor-pointer ${
                filter === cat
                  ? 'bg-neutral-900 border-violet-500/30 text-white shadow-[0_0_15px_rgba(139,92,246,0.1)]'
                  : 'bg-transparent border-neutral-900 text-neutral-400 hover:text-neutral-200 hover:border-neutral-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {filteredProjects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="glassmorphism-card rounded-2xl overflow-hidden flex flex-col justify-between group h-full"
            >
              {/* Large Image Container */}
              <div className="relative h-64 overflow-hidden bg-neutral-950 border-b border-neutral-900">
                <img
                  src={proj.image}
                  alt={proj.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-90" />
                <span className="absolute top-4 left-4 text-[10px] font-mono tracking-widest text-violet-400 bg-[#050505]/80 border border-violet-500/20 px-2.5 py-1 rounded-full uppercase">
                  {proj.category}
                </span>
              </div>

              {/* Text / Body Content */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-white group-hover:text-violet-400 transition-colors duration-300">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-neutral-400 font-light leading-relaxed min-h-[50px]">
                    {proj.description}
                  </p>
                </div>

                {/* Tech stack badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {proj.techStack.map((tech) => (
                    <span key={tech} className="text-[9px] font-mono text-neutral-400 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex justify-between items-center pt-4 border-t border-neutral-900">
                  <div className="flex space-x-3">
                    {proj.liveUrl !== '#' && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono font-medium text-neutral-300 hover:text-white flex items-center space-x-1 transition"
                      >
                        <ExternalLink size={12} className="text-cyan-400" />
                        <span>Live Preview</span>
                      </a>
                    )}
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono font-medium text-neutral-300 hover:text-white flex items-center space-x-1 transition"
                    >
                      <FaGithub size={12} className="text-violet-400" />
                      <span>Codebase</span>
                    </a>
                  </div>

                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-widest text-violet-400 bg-violet-600/5 hover:bg-violet-600/15 border border-violet-500/20 hover:border-violet-500/40 transition duration-300 cursor-pointer"
                  >
                    CASE STUDY
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox / Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-neutral-950/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', stiffness: 260, damping: 25 }}
              className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto glassmorphism rounded-2xl border border-white/10 shadow-2xl p-6 md:p-10 text-left z-10 flex flex-col justify-between"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition cursor-pointer"
              >
                <X size={16} />
              </button>

              {/* Title Header */}
              <div className="space-y-1 mb-6 pr-8">
                <span className="text-[10px] font-mono tracking-widest text-violet-400 uppercase">
                  {selectedProject.category} Case Study
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-xs text-neutral-400 font-mono tracking-wider">
                  {selectedProject.subtitle}
                </p>
              </div>

              {/* Large Image Banner */}
              <div className="h-64 rounded-xl overflow-hidden mb-6 bg-neutral-950 border border-neutral-900">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover opacity-85"
                />
              </div>

              {/* Project details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Left Side: Summary & Features */}
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-mono text-cyan-400 tracking-wider flex items-center space-x-1.5 uppercase">
                      <Terminal size={12} />
                      <span>Description</span>
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed font-light mt-1.5">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono text-violet-400 tracking-wider flex items-center space-x-1.5 uppercase">
                      <ListChecks size={12} />
                      <span>Key Features</span>
                    </h4>
                    <ul className="text-xs text-neutral-400 space-y-1.5 mt-1.5 list-disc list-inside font-light">
                      {selectedProject.features.map((feat, i) => (
                        <li key={i}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Side: Architecture & Tech */}
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-mono text-pink-400 tracking-wider flex items-center space-x-1.5 uppercase">
                      <Layers size={12} />
                      <span>Architecture</span>
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed font-light mt-1.5">
                      {selectedProject.architecture}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono text-emerald-400 tracking-wider flex items-center space-x-1.5 uppercase">
                      <Shield size={12} />
                      <span>Technology Stack</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {selectedProject.techStack.map((tech) => (
                        <span key={tech} className="text-[9px] font-mono text-emerald-300 bg-emerald-950/20 border border-emerald-500/10 px-2 py-0.5 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action row */}
              <div className="flex justify-between items-center pt-6 border-t border-neutral-900">
                <div className="flex space-x-4">
                  {selectedProject.liveUrl !== '#' && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold text-xs tracking-wider uppercase hover:opacity-90 transition duration-300 flex items-center space-x-1.5 shadow-[0_0_15px_rgba(139,92,246,0.3)]"
                    >
                      <ExternalLink size={12} />
                      <span>Live Preview</span>
                    </a>
                  )}
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full border border-neutral-800 text-white bg-neutral-900/60 hover:bg-neutral-800 transition duration-300 flex items-center space-x-1.5"
                  >
                    <FaGithub size={12} />
                    <span>View Repository</span>
                  </a>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-xs font-mono text-neutral-500 hover:text-white transition cursor-pointer"
                >
                  Close Case Study
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
