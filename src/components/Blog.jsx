import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, Clock, ArrowRight } from 'lucide-react';
import { blogs } from '../constants/data';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['all', 'React', 'Backend', 'Design'];

  // Filter logic
  const filteredBlogs = blogs.filter((post) => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = 
      activeCategory === 'all' || 
      post.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section id="blog" className="py-24 relative px-6 border-b border-neutral-900/60 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-start space-y-2 mb-12">
          <span className="text-xs font-mono tracking-widest text-violet-400 uppercase">&lt;08 // DEVELOPER JOURNAL&gt;</span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            Technical <span className="font-semibold text-reveal font-sans">Blogs</span>
          </h2>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-12 pb-6 border-b border-neutral-900/60 text-left">
          {/* Categories */}
          <div className="flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 border cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-neutral-900 border-violet-500/30 text-white shadow-[0_0_15px_rgba(139,92,246,0.1)]'
                    : 'bg-transparent border-neutral-900 text-neutral-400 hover:text-neutral-200 hover:border-neutral-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-900 rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30 transition duration-300"
            />
          </div>
        </div>

        {/* Blog grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left animate-[fadeIn_0.5s_ease-out]"
        >
          <AnimatePresence mode="popLayout">
            {filteredBlogs.length > 0 ? (
              filteredBlogs.map((post, idx) => (
                <motion.div
                  layout
                  key={post.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="glassmorphism-card rounded-2xl overflow-hidden flex flex-col justify-between group h-full"
                >
                  {/* Blog Image */}
                  <div className="h-48 overflow-hidden bg-neutral-950 border-b border-neutral-900">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Blog Body */}
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-[10px] font-mono text-neutral-500 uppercase">
                        <span className="text-violet-400">{post.category}</span>
                        <span className="flex items-center">
                          <Clock size={10} className="mr-1" />
                          {post.readTime}
                        </span>
                      </div>
                      
                      <h3 className="text-base font-semibold text-white group-hover:text-violet-400 transition-colors duration-300 leading-tight">
                        {post.title}
                      </h3>
                      <p className="text-xs text-neutral-400 font-light leading-relaxed min-h-[40px]">
                        {post.summary}
                      </p>
                    </div>

                    {/* Blog footer details */}
                    <div className="flex justify-between items-center pt-4 border-t border-neutral-900/60 text-[10px] font-mono text-neutral-500">
                      <span className="flex items-center">
                        <Calendar size={10} className="mr-1 text-cyan-400" />
                        {post.date}
                      </span>

                      <button 
                        onClick={() => alert(`Redirecting to article: "${post.title}"`)}
                        className="text-xs text-neutral-300 hover:text-white flex items-center space-x-1 group-hover:translate-x-1 transition-transform duration-300 cursor-pointer"
                      >
                        <span>Read</span>
                        <ArrowRight size={11} className="text-violet-400" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              // Empty State
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-16 flex flex-col items-center justify-center text-center text-neutral-500 space-y-2"
              >
                <Search size={32} className="text-neutral-700 animate-bounce" />
                <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider">No Articles Found</h3>
                <p className="text-xs text-neutral-600 font-light">Try adjusting your filters or search keywords.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
