import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Mail, Phone, MapPin, ExternalLink, Calendar, GraduationCap, Award, Briefcase } from 'lucide-react';
import { personalInfo, experiences, education, skillsData } from '../constants/data';

const ResumeModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/85 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glassmorphism rounded-2xl border border-white/10 shadow-2xl p-6 md:p-10 text-left z-10 flex flex-col justify-between"
          >
            {/* Header / Actions */}
            <div className="flex justify-between items-center pb-4 border-b border-neutral-900 mb-6">
              <div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">Muhamad Rustam</h3>
                <p className="text-xs text-violet-400 font-mono tracking-widest uppercase">MERN STACK DEVELOPER</p>
              </div>

              <div className="flex items-center space-x-3 pr-8">
                {/* Download actual pdf */}
                <a
                  href="/Muhamad_Rustam_Resume.pdf?v=2"
                  download="Muhamad_Rustam_Resume.pdf"
                  className="px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-700 text-white font-semibold text-xs tracking-wider uppercase transition duration-300 flex items-center space-x-1.5 cursor-pointer shadow-lg"
                >
                  <Download size={12} />
                  <span>Download PDF</span>
                </a>

                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition cursor-pointer"
                  title="Close resume"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Resume Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-neutral-300">
              
              {/* Left Column (Info, Contact, Skills) */}
              <div className="md:col-span-4 space-y-6 border-r border-neutral-900/60 pr-0 md:pr-6">
                
                {/* Contact Card */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-cyan-400 tracking-wider uppercase">Contact Details</h4>
                  <div className="space-y-2 text-xs font-light text-neutral-400">
                    <p className="flex items-center space-x-2">
                      <Mail size={12} className="text-neutral-500" />
                      <span>{personalInfo.email}</span>
                    </p>
                    <p className="flex items-center space-x-2">
                      <Phone size={12} className="text-neutral-500" />
                      <span>{personalInfo.phone}</span>
                    </p>
                    <p className="flex items-center space-x-2">
                      <MapPin size={12} className="text-neutral-500" />
                      <span>{personalInfo.location}</span>
                    </p>
                  </div>
                </div>

                {/* Technical Skills Summary */}
                <div className="space-y-4">
                  <h4 className="text-xs font-mono text-violet-400 tracking-wider uppercase">Skills Spectrum</h4>
                  
                  <div className="space-y-3">
                    {Object.entries(skillsData).map(([category, list]) => (
                      <div key={category} className="space-y-1.5">
                        <h5 className="text-[10px] font-semibold uppercase tracking-wider text-neutral-200 capitalize">
                          {category}
                        </h5>
                        <div className="flex flex-wrap gap-1.5">
                          {list.map((skill) => (
                            <span
                              key={skill.name}
                              className="text-[9px] font-mono bg-neutral-950 border border-neutral-900 px-2 py-0.5 rounded text-neutral-400"
                            >
                              {skill.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column (Experience, Education, Certifications) */}
              <div className="md:col-span-8 space-y-6">
                
                {/* Professional summary */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono text-pink-400 tracking-wider uppercase flex items-center space-x-1">
                    <Award size={12} />
                    <span>Summary</span>
                  </h4>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light">
                    {personalInfo.aboutMe}
                  </p>
                </div>

                {/* Work history */}
                <div className="space-y-4">
                  <h4 className="text-xs font-mono text-violet-400 tracking-wider uppercase flex items-center space-x-1.5">
                    <Briefcase size={12} />
                    <span>Experience</span>
                  </h4>

                  <div className="space-y-5">
                    {experiences.map((exp) => (
                      <div key={exp.id} className="space-y-1.5 text-xs">
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="font-semibold text-neutral-200">{exp.role}</h5>
                            <p className="text-[10px] text-neutral-500 font-medium">{exp.company} — {exp.location}</p>
                          </div>
                          <span className="text-[9px] font-mono text-neutral-500 bg-neutral-950 border border-neutral-900 px-2 py-0.5 rounded">
                            {exp.period}
                          </span>
                        </div>
                        <ul className="list-disc list-inside text-neutral-400 space-y-1 pl-1 font-light leading-relaxed">
                          {exp.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-cyan-400 tracking-wider uppercase flex items-center space-x-1.5">
                    <GraduationCap size={14} />
                    <span>Education</span>
                  </h4>

                  <div className="space-y-3">
                    {education.map((edu) => (
                      <div key={edu.id} className="flex justify-between items-start text-xs">
                        <div>
                          <h5 className="font-semibold text-neutral-200">{edu.degree}</h5>
                          <p className="text-[10px] text-neutral-500">{edu.school} — {edu.location}</p>
                        </div>
                        <span className="text-[9px] font-mono text-neutral-500">{edu.period}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>

            {/* Footer Close info */}
            <div className="flex justify-between items-center mt-8 pt-4 border-t border-neutral-900/60 text-[10px] font-mono text-neutral-600">
              <span>Recruiter Portal v2026</span>
              <button onClick={onClose} className="hover:text-white transition cursor-pointer">
                Close Viewer
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
