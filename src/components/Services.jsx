import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Monitor, Terminal, Zap, ShieldAlert, Cpu } from 'lucide-react';
import { services } from '../constants/data';

const Services = () => {
  // Maps icon names to Lucide icons
  const iconMap = {
    Mern: Cpu,
    Layout: Monitor,
    Api: Terminal,
    Speed: Zap,
    Dashboard: Layers,
    Bug: ShieldAlert
  };

  return (
    <section id="services" className="py-24 relative px-6 border-b border-neutral-900/60 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-start space-y-2 mb-16">
          <span className="text-xs font-mono tracking-widest text-violet-400 uppercase">&lt;05 // SERVICES&gt;</span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            What I <span className="font-semibold text-reveal font-sans">Deliver</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] || Cpu;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                className="glassmorphism-card p-6 md:p-8 rounded-2xl relative overflow-hidden group flex flex-col justify-between"
              >
                {/* Glow Effect Background Layer */}
                <div className="absolute top-[-10%] right-[-10%] w-24 h-24 bg-violet-600/5 rounded-full filter blur-xl group-hover:bg-violet-600/10 transition-colors duration-300" />
                
                <div className="space-y-4">
                  {/* Service Icon Container */}
                  <div className="w-12 h-12 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-violet-600 group-hover:text-white transition-all duration-300 shadow-[0_0_10px_rgba(139,92,246,0.1)]">
                    <Icon size={20} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base font-semibold text-white group-hover:text-violet-400 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-xs text-neutral-400 font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Decorative baseline indicator */}
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-neutral-900 group-hover:bg-gradient-to-r group-hover:from-violet-500 group-hover:to-cyan-400 transition-colors duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
