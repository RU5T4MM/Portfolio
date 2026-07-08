import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaStar, FaCodeBranch } from 'react-icons/fa';
import { ExternalLink, GitCommit, GitFork, Users } from 'lucide-react';
import { personalInfo } from '../constants/data';

const GitHubSection = () => {
  // Generate mock contribution grid data (53 weeks * 7 days = 371 cells)
  // Level 0: dark grey, Level 1: soft violet, Level 2: violet, Level 3: cyan, Level 4: glowing cyan
  const contributionGrid = Array.from({ length: 112 }, () => ({
    level: Math.floor(Math.random() * 5)
  }));

  const pinnedRepos = [
    {
      name: "library-frontend",
      description: "Smart Library management system dashboard built with React and Tailwind CSS. REST API controls.",
      stars: 12,
      forks: 4,
      language: "JavaScript",
      color: "bg-yellow-500",
      link: "https://github.com/RU5T4MM"
    },
    {
      name: "nahidgroup-web",
      description: "Corporate showcase and service catalog system featuring Apple-level entry transitions.",
      stars: 8,
      forks: 2,
      language: "JavaScript",
      color: "bg-yellow-500",
      link: "https://github.com/RU5T4MM"
    },
    {
      name: "fanta-experience",
      description: "Interactive visual soda splash promotional advertising landing experience with CSS card morphs.",
      stars: 15,
      forks: 5,
      language: "HTML/CSS",
      color: "bg-orange-500",
      link: "https://github.com/RU5T4MM"
    }
  ];

  return (
    <section id="github" className="py-24 relative px-6 border-b border-neutral-900/60 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-start space-y-2 mb-16">
          <span className="text-xs font-mono tracking-widest text-violet-400 uppercase">&lt;07 // VERIFIABLE STATISTICS&gt;</span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
            GitHub <span className="font-semibold text-reveal font-sans">Contributions</span>
          </h2>
        </div>

        {/* GitHub stats dashboard layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          
          {/* Contribution graph (Left side) */}
          <div className="lg:col-span-8 glassmorphism-card p-6 md:p-8 rounded-2xl space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-neutral-900">
              <div className="flex items-center space-x-3">
                <FaGithub size={24} className="text-violet-400" />
                <div>
                  <h3 className="text-sm font-semibold text-neutral-200">RU5T4MM Contribution Matrix</h3>
                  <p className="text-[10px] text-neutral-500 font-mono">1,824 Commits in the last year</p>
                </div>
              </div>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-neutral-400 hover:text-white flex items-center space-x-1 transition"
              >
                <span>Visit Hub</span>
                <ExternalLink size={11} />
              </a>
            </div>

            {/* Contribution Cells */}
            <div className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto pb-2 justify-start md:justify-center">
              {contributionGrid.map((cell, i) => {
                let colorClass = 'bg-neutral-900';
                if (cell.level === 1) colorClass = 'bg-violet-950/60';
                if (cell.level === 2) colorClass = 'bg-violet-800/60';
                if (cell.level === 3) colorClass = 'bg-cyan-600/60';
                if (cell.level === 4) colorClass = 'bg-cyan-400 glow-secondary';

                return (
                  <div
                    key={i}
                    className={`w-3.5 h-3.5 rounded-[2px] transition-colors duration-300 ${colorClass}`}
                    title={`Activity level: ${cell.level}`}
                  />
                );
              })}
            </div>

            {/* Graph Legend */}
            <div className="flex justify-between items-center text-[9px] font-mono text-neutral-500 tracking-wider">
              <span>LESS ACTIVITY</span>
              <div className="flex items-center space-x-1">
                <span>LESS</span>
                <div className="w-2.5 h-2.5 rounded-[2px] bg-neutral-900" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-violet-950/60" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-violet-800/60" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-cyan-600/60" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-cyan-400" />
                <span>MORE</span>
              </div>
            </div>
          </div>

          {/* Quick stats numbers (Right side) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 h-full">
            <div className="glassmorphism-card p-5 rounded-2xl flex flex-col justify-between items-start">
              <Users size={16} className="text-violet-400" />
              <div className="mt-4">
                <span className="text-3xl font-light text-white tracking-tight">40+</span>
                <p className="text-[10px] text-neutral-500 font-mono tracking-wider uppercase mt-1">Followers</p>
              </div>
            </div>

            <div className="glassmorphism-card p-5 rounded-2xl flex flex-col justify-between items-start">
              <GitCommit size={16} className="text-cyan-400" />
              <div className="mt-4">
                <span className="text-3xl font-light text-white tracking-tight">320+</span>
                <p className="text-[10px] text-neutral-500 font-mono tracking-wider uppercase mt-1">Commits</p>
              </div>
            </div>

            <div className="glassmorphism-card p-5 rounded-2xl flex flex-col justify-between items-start">
              <GitFork size={16} className="text-pink-400" />
              <div className="mt-4">
                <span className="text-3xl font-light text-white tracking-tight">15+</span>
                <p className="text-[10px] text-neutral-500 font-mono tracking-wider uppercase mt-1">Repositories</p>
              </div>
            </div>

            <div className="glassmorphism-card p-5 rounded-2xl flex flex-col justify-between items-start">
              <FaCodeBranch size={16} className="text-emerald-400" />
              <div className="mt-4">
                <span className="text-3xl font-light text-white tracking-tight">4+</span>
                <p className="text-[10px] text-neutral-500 font-mono tracking-wider uppercase mt-1">MERN Projects</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pinned Repositories List */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {pinnedRepos.map((repo, idx) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="glassmorphism-card p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-semibold text-neutral-200 group-hover:text-violet-400 transition-colors">
                    {repo.name}
                  </h4>
                  <a
                    href={repo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-500 hover:text-white transition"
                  >
                    <ExternalLink size={12} />
                  </a>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed font-light min-h-[50px]">
                  {repo.description}
                </p>
              </div>

              {/* Repo Stats */}
              <div className="flex justify-between items-center pt-4 border-t border-neutral-900 mt-4 text-[10px] font-mono text-neutral-500">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center">
                    <FaStar className="mr-1 text-yellow-500" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center">
                    <GitFork size={10} className="mr-1 text-neutral-400" />
                    {repo.forks}
                  </span>
                </div>
                <span className="flex items-center space-x-1.5">
                  <span className={`w-2 h-2 rounded-full ${repo.color}`} />
                  <span>{repo.language}</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GitHubSection;
