import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';
import { experiences } from '../constants/data';

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative px-6 border-b border-neutral-900/60 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-start space-y-2 mb-16">
          <span className="text-xs font-mono tracking-widest text-violet-400 uppercase">&lt;04 // CHRONOLOGY&gt;</span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Professional <span className="font-semibold text-reveal font-sans">Experience</span>
          </h2>
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-neutral-900 pl-6 md:pl-10 space-y-12 before:absolute before:left-[-1px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-violet-500 before:via-cyan-400 before:to-transparent text-left">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="relative space-y-4"
            >
              {/* Timeline bubble icon */}
              <div className="absolute left-[-31px] md:left-[-45px] top-1 w-[12px] h-[12px] rounded-full bg-[#050505] border-[3px] border-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.6)]" />

              {/* Title & Metadata header */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 pb-3 border-b border-neutral-900">
                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-white">
                    {exp.role}
                  </h3>
                  <p className="text-xs text-neutral-400 font-medium flex items-center space-x-1.5 mt-0.5">
                    <span className="text-violet-400">{exp.company}</span>
                    <span>•</span>
                    <span className="flex items-center text-neutral-500">
                      <MapPin size={11} className="mr-1" />
                      {exp.location}
                    </span>
                  </p>
                </div>

                <div className="flex items-center text-[10px] font-mono tracking-widest text-cyan-400 bg-cyan-600/5 border border-cyan-500/10 px-3 py-1 rounded-full w-max mt-1 md:mt-0">
                  <Calendar size={10} className="mr-1.5" />
                  {exp.period}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                {exp.description}
              </p>

              {/* Bullet details */}
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-neutral-500 font-light">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start space-x-2 bg-neutral-950/20 border border-neutral-900/40 p-3.5 rounded-xl hover:border-violet-500/15 transition duration-300">
                    <div className="p-1 rounded-md bg-violet-600/10 text-violet-400 flex-shrink-0 mt-0.5">
                      <Award size={10} />
                    </div>
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
