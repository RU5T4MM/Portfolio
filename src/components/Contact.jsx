import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, RefreshCw } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { personalInfo } from '../constants/data';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Invalid email address';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    // Simulating EmailJS endpoint execution
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      // Reset status after a few seconds
      setTimeout(() => setStatus('idle'), 5000);
    }, 2000);
  };

  const triggerWhatsApp = () => {
    const text = encodeURIComponent("Hi Rustam, I visited your MERN portfolio and would like to discuss a project.");
    const cleanPhone = personalInfo.phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 relative px-6 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-start space-y-2 mb-16">
          <span className="text-xs font-mono tracking-widest text-violet-400 uppercase">&lt;10 // COMMUNICATIONS&gt;</span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Let's <span className="font-semibold text-reveal font-sans">Connect</span>
          </h2>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          
          {/* Info cards (Left Side) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-semibold text-white">Contact Information</h3>
            <p className="text-xs text-neutral-400 leading-relaxed font-light">
              Have a product engineering vacancy, a freelance query, or just want to talk about API architectures? Send a message and let's start the conversation.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center space-x-4 p-4 rounded-xl border border-neutral-900 bg-neutral-950/20 hover:border-violet-500/20 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-violet-600/10 text-violet-400 group-hover:bg-violet-600 group-hover:text-white transition duration-300">
                  <Mail size={16} />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">Email</h4>
                  <p className="text-xs text-neutral-200 font-medium mt-0.5">{personalInfo.email}</p>
                </div>
              </a>

              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center space-x-4 p-4 rounded-xl border border-neutral-900 bg-neutral-950/20 hover:border-violet-500/20 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-cyan-600/10 text-cyan-400 group-hover:bg-cyan-600 group-hover:text-white transition duration-300">
                  <Phone size={16} />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">Phone</h4>
                  <p className="text-xs text-neutral-200 font-medium mt-0.5">{personalInfo.phone}</p>
                </div>
              </a>

              <div className="flex items-center space-x-4 p-4 rounded-xl border border-neutral-900 bg-neutral-950/20">
                <div className="p-3 rounded-lg bg-pink-600/10 text-pink-400">
                  <MapPin size={16} />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">Location</h4>
                  <p className="text-xs text-neutral-200 font-medium mt-0.5">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            {/* Direct Connect Buttons */}
            <div className="pt-4 border-t border-neutral-900 space-y-3">
              <button
                onClick={triggerWhatsApp}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs tracking-wider uppercase transition duration-300 flex items-center justify-center space-x-2 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.2)]"
              >
                <MessageCircle size={15} />
                <span>Chat on WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Form (Right Side) */}
          <div className="lg:col-span-7 glassmorphism-card p-6 md:p-8 rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-[#050505] border rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-700 focus:outline-none focus:ring-1 transition duration-300 ${
                      errors.name ? 'border-red-500 focus:ring-red-500/20' : 'border-neutral-900 focus:border-violet-500 focus:ring-violet-500/20'
                    }`}
                    placeholder="Enter name"
                  />
                  {errors.name && <p className="text-[10px] text-red-500 font-mono">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-[#050505] border rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-700 focus:outline-none focus:ring-1 transition duration-300 ${
                      errors.email ? 'border-red-500 focus:ring-red-500/20' : 'border-neutral-900 focus:border-violet-500 focus:ring-violet-500/20'
                    }`}
                    placeholder="Enter email"
                  />
                  {errors.email && <p className="text-[10px] text-red-500 font-mono">{errors.email}</p>}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full bg-[#050505] border rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-700 focus:outline-none focus:ring-1 transition duration-300 ${
                    errors.subject ? 'border-red-500 focus:ring-red-500/20' : 'border-neutral-900 focus:border-violet-500 focus:ring-violet-500/20'
                  }`}
                  placeholder="Subject details"
                />
                {errors.subject && <p className="text-[10px] text-red-500 font-mono">{errors.subject}</p>}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full bg-[#050505] border rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-700 focus:outline-none focus:ring-1 transition duration-300 ${
                    errors.message ? 'border-red-500 focus:ring-red-500/20' : 'border-neutral-900 focus:border-violet-500 focus:ring-violet-500/20'
                  }`}
                  placeholder="Tell me about your project..."
                />
                {errors.message && <p className="text-[10px] text-red-500 font-mono">{errors.message}</p>}
              </div>

              {/* Submit Trigger */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold text-xs tracking-wider uppercase hover:opacity-90 transition duration-300 flex items-center justify-center space-x-2 cursor-pointer shadow-[0_0_20px_rgba(139,92,246,0.2)] disabled:opacity-50"
              >
                {status === 'sending' ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {/* Feedback Alert Status */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 bg-emerald-950/20 border border-emerald-500/30 text-emerald-400 text-xs font-medium rounded-xl text-center"
                >
                  Message transmitted successfully! I will respond within 24 hours.
                </motion.div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
