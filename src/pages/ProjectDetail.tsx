import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { ArrowRight, ChevronLeft, Quote, ExternalLink } from 'lucide-react';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <div className="container-custom pt-28 sm:pt-36 md:pt-44 pb-16 sm:pb-24 space-y-12 sm:space-y-16">
      {/* Back Button */}
      <Link to="/portfolio" className="inline-flex items-center gap-1.5 text-xs font-black text-[#1D353A] dark:text-[#E3E8E6] hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] transition-colors">
        <ChevronLeft className="w-4 h-4" /> Back to Case Studies
      </Link>

      {/* PROJECT HERO */}
      <div className="card bg-white dark:bg-[#102930] rounded-3xl p-5 sm:p-10 md:p-14 border border-stone-200 dark:border-[#1B3B44] space-y-6">
        <div className="max-w-3xl space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="badge badge-primary">
              {project.category}
            </span>
            <span className="text-xs font-bold text-[#4F686D] dark:text-[#94B0B3]">• {project.industry}</span>
            <span className="text-xs font-bold text-[#4F686D] dark:text-[#94B0B3]">• Client: {project.clientName}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0A1E22] dark:text-white font-heading leading-tight pt-2">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">
            {project.tagline}
          </p>

          {/* External Live Link if Available */}
          {project.liveUrl && (
            <div className="pt-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 !py-3 !px-6"
              >
                <span>{project.liveUrl.includes('github.com') ? 'Explore GitHub Repository' : 'Launch Live Project Site'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-stone-200 dark:border-[#1B3B44]">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-stone-100 dark:bg-[#0B1F24] border border-stone-200 dark:border-[#1B3B44]">
                <span className="text-2xl sm:text-3xl font-black text-[#0F4C5C] dark:text-[#4FD1C5] font-heading block">{m.value}</span>
                <span className="text-xs text-[#4F686D] dark:text-[#94B0B3] block font-bold">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* VIDEO WALKTHROUGH PLAYER */}
      {project.videoUrl && (
        <div className="card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-[#0A1E22] dark:text-white font-heading">Interactive Video Walkthrough</h3>
            <span className="badge badge-primary">HD Screen Recording</span>
          </div>
          <div className="rounded-2xl overflow-hidden bg-stone-950 border border-stone-800 shadow-2xl">
            <video controls controlsList="nodownload" preload="metadata" className="w-full h-auto max-h-[550px] object-contain">
              <source src={project.videoUrl} type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>
          </div>
        </div>
      )}

      {/* OVERVIEW & TECH STACK */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] p-8 space-y-6">
          <h3 className="text-2xl font-black text-[#0A1E22] dark:text-white font-heading">Technical Challenge & Architecture</h3>
          <p className="text-sm text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">{project.challenge}</p>

          <h3 className="text-xl font-black text-[#0A1E22] dark:text-white font-heading pt-4">Engineering Development</h3>
          <p className="text-sm text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">{project.development}</p>
        </div>

        <div className="card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] p-8 space-y-6">
          <h3 className="text-xl font-black text-[#0A1E22] dark:text-white font-heading">Technologies Deployed</h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span key={tech} className="px-3 py-1 rounded-full text-xs font-bold bg-stone-100 dark:bg-[#0B1F24] text-[#1D353A] dark:text-[#E3E8E6] border border-stone-200 dark:border-[#1B3B44]">
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-6 border-t border-stone-200 dark:border-[#1B3B44] space-y-4">
            <Link to="/book" className="btn-primary w-full">
              <span>Book Similar Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* TESTIMONIAL QUOTE */}
      {project.testimonial && (
        <div className="card bg-white dark:bg-[#102930] p-8 sm:p-12 border border-[#0F4C5C]/40 dark:border-[#4FD1C5]/40 relative">
          <Quote className="w-10 h-10 text-[#0F4C5C] dark:text-[#4FD1C5] mb-4" />
          <p className="text-base sm:text-xl text-[#1D353A] dark:text-[#E3E8E6] font-bold leading-relaxed italic mb-6">
            "{project.testimonial.quote}"
          </p>
          <div className="flex items-center gap-4">
            <div>
              <span className="font-black text-[#0A1E22] dark:text-white block font-heading">{project.testimonial.author}</span>
              <span className="text-xs text-[#4F686D] dark:text-[#94B0B3] font-bold">{project.testimonial.role} • {project.testimonial.company}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
