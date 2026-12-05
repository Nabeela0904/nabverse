import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { ArrowRight, ExternalLink } from 'lucide-react';

export const PortfolioOverview: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Case Studies' },
    { id: 'Web Applications', label: 'Web Engineering' },
    { id: 'Dashboards', label: 'Dashboards' },
    { id: 'BI & Analytics', label: 'BI & Analytics' },
    { id: 'AI & Automation', label: 'AI & Automation' }
  ];

  const filteredProjects = filter === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category === filter);

  return (
    <div className="container-custom pt-28 sm:pt-36 md:pt-44 pb-16 sm:pb-24 space-y-12 sm:space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#0F4C5C]/40 dark:border-[#4FD1C5]/40 bg-teal-500/15 text-[#0F4C5C] dark:text-[#4FD1C5] text-xs font-extrabold uppercase tracking-widest backdrop-blur-md shadow-[0_0_15px_rgba(79,209,197,0.2)]">
          <span className="w-2 h-2 rounded-full bg-[#0F4C5C] dark:bg-[#4FD1C5] shadow-[0_0_8px_#4FD1C5]" />
          {PORTFOLIO_PROJECTS.length} Featured Client Case Studies
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0A1E22] dark:text-white font-heading leading-tight pt-2">
          Engineered for Performance. Proven by Profit.
        </h1>
        <p className="text-base text-[#1D353A] dark:text-[#E3E8E6] font-semibold leading-relaxed pt-2">
          Explore real-world technical architecture, live metric lift, and client success stories across web development, Power BI dashboards, and enterprise automation.
        </p>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-center gap-2 pt-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                filter === cat.id
                  ? 'bg-[#0F4C5C] dark:bg-[#4FD1C5] text-white dark:text-[#061417] shadow-[0_0_15px_rgba(79,209,197,0.4)]'
                  : 'bg-stone-100 dark:bg-[#0B1F24] border border-stone-200 dark:border-[#1B3B44] text-[#1D353A] dark:text-[#E3E8E6] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5]/40 flex flex-col justify-between space-y-6 group"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="badge badge-primary">
                  {project.category}
                </span>
                <span className="text-xs font-bold text-[#4F686D] dark:text-[#94B0B3]">{project.industry}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-[#0A1E22] dark:text-white font-heading group-hover:text-[#0F4C5C] dark:group-hover:text-[#4FD1C5] transition-colors">{project.title}</h3>
              <p className="text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">{project.shortDesc}</p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-stone-100 dark:bg-[#0B1F24] border border-stone-200 dark:border-[#1B3B44]">
              {project.metrics.slice(0, 2).map((m, idx) => (
                <div key={idx}>
                  <span className="text-2xl font-black text-[#0F4C5C] dark:text-[#4FD1C5] font-heading block">{m.value}</span>
                  <span className="text-[11px] text-[#4F686D] dark:text-[#94B0B3] block font-bold">{m.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <Link
                to={`/portfolio/${project.slug}`}
                className="flex-1 py-3 px-4 rounded-xl bg-stone-100 dark:bg-[#0B1F24] hover:bg-stone-200 dark:hover:bg-[#16363F] text-[#0A1E22] dark:text-white text-xs font-bold transition-all flex items-center justify-between border border-stone-200 dark:border-[#1B3B44]"
              >
                <span>Read Full Case Study</span>
                <ArrowRight className="w-4 h-4 text-[#0F4C5C] dark:text-[#4FD1C5]" />
              </Link>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-[#0F4C5C] dark:bg-[#4FD1C5] text-white dark:text-[#061417] font-black text-xs transition-all flex items-center gap-1.5 shadow-md shrink-0 hover:opacity-90"
                  title="Launch Live Project Site"
                >
                  <span>{project.liveUrl.includes('github.com') ? 'GitHub Code' : 'Live Site'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
