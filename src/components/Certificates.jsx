import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Download, X, Calendar, Award } from 'lucide-react';
import { certificates } from '../constants/data';

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const handleDownload = (title) => {
    alert(`Initiating download for ${title}.`);
  };

  return (
    <section id="certificates" className="py-24 relative px-6 border-b border-neutral-900/60 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-start space-y-2 mb-16">
          <span className="text-xs font-mono tracking-widest text-violet-400 uppercase">&lt;06 // CREDENTIALS&gt;</span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Certifications & <span className="font-semibold text-reveal font-sans">Honors</span>
          </h2>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="glassmorphism-card rounded-2xl overflow-hidden flex flex-col justify-between group h-full"
            >
              {/* Image preview placeholder with hover eye icon */}
              <div className="relative h-48 overflow-hidden bg-neutral-950 border-b border-neutral-900">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="p-3.5 rounded-full bg-violet-600 text-white shadow-lg cursor-pointer transform scale-75 group-hover:scale-100 transition-all duration-300"
                  >
                    <Eye size={18} />
                  </button>
                </div>
              </div>

              {/* Certificate content */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase flex items-center">
                    <Award size={10} className="mr-1.5 text-violet-500" />
                    {cert.issuer}
                  </span>
                  <h3 className="text-sm font-semibold text-white group-hover:text-violet-400 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light">
                    {cert.description}
                  </p>
                </div>

                {/* Footer details & download button */}
                <div className="flex justify-between items-center pt-4 border-t border-neutral-900/60">
                  <span className="text-[9px] font-mono text-neutral-500 flex items-center">
                    <Calendar size={10} className="mr-1 text-cyan-400" />
                    {cert.date}
                  </span>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="p-2 rounded-full border border-neutral-800 text-neutral-400 hover:text-white transition cursor-pointer"
                      title="Quick Preview"
                    >
                      <Eye size={13} />
                    </button>
                    <button
                      onClick={() => handleDownload(cert.title)}
                      className="p-2 rounded-full border border-neutral-800 text-neutral-400 hover:text-white transition cursor-pointer"
                      title="Download Credential"
                    >
                      <Download size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-neutral-950/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-xl glassmorphism rounded-2xl border border-white/10 shadow-2xl p-6 text-left z-10 flex flex-col justify-between"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition cursor-pointer"
              >
                <X size={16} />
              </button>

              <div className="mb-4">
                <span className="text-[9px] font-mono tracking-widest text-violet-400 uppercase">
                  {selectedCert.issuer}
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{selectedCert.title}</h3>
              </div>

              {/* Large Image */}
              <div className="rounded-xl overflow-hidden bg-neutral-950 border border-neutral-900 mb-6">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full h-auto max-h-[50vh] object-cover"
                />
              </div>

              {/* Action row */}
              <div className="flex justify-between items-center pt-4 border-t border-neutral-950">
                <span className="text-[10px] font-mono text-neutral-500">{selectedCert.date}</span>
                <button
                  onClick={() => handleDownload(selectedCert.title)}
                  className="px-5 py-2 rounded-full bg-violet-600 text-white font-semibold text-xs tracking-wider uppercase hover:bg-violet-700 transition flex items-center space-x-1.5 cursor-pointer shadow-lg"
                >
                  <Download size={12} />
                  <span>Download</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
