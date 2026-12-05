import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogData';
import { ArrowRight, Calendar, Clock, User, Tag } from 'lucide-react';

export const BlogOverview: React.FC = () => {
  return (
    <div className="container-custom pt-28 sm:pt-36 md:pt-44 pb-16 sm:pb-24 space-y-10 sm:space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#0F4C5C]/40 dark:border-[#4FD1C5]/40 bg-teal-500/15 text-[#0F4C5C] dark:text-[#4FD1C5] text-xs font-extrabold uppercase tracking-widest backdrop-blur-md shadow-[0_0_15px_rgba(79,209,197,0.2)]">
          <span className="w-2 h-2 rounded-full bg-[#0F4C5C] dark:bg-[#4FD1C5] shadow-[0_0_8px_#4FD1C5]" />
          EXECUTIVE THOUGHT LEADERSHIP
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0A1E22] dark:text-white font-heading leading-tight pt-2">
          Engineering Insights, BI Strategies & AI Growth
        </h1>
        <p className="text-base text-[#1D353A] dark:text-[#E3E8E6] font-semibold leading-relaxed pt-2">
          Actionable technical breakdowns, CRO frameworks, and data architecture guides written by our senior engineering team.
        </p>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {BLOG_POSTS.map((post) => (
          <div
            key={post.id}
            className="card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5]/40 flex flex-col justify-between space-y-6 group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="badge badge-primary">
                  {post.category}
                </span>
                <span className="text-xs font-bold text-[#4F686D] dark:text-[#94B0B3] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {post.readTime}
                </span>
              </div>

              <h3 className="text-2xl font-black text-[#0A1E22] dark:text-white font-heading group-hover:text-[#0F4C5C] dark:group-hover:text-[#4FD1C5] transition-colors">{post.title}</h3>
              <p className="text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">{post.excerpt}</p>
            </div>

            <div className="pt-4 border-t border-stone-200 dark:border-[#1B3B44] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full object-cover" />
                <div>
                  <span className="text-xs font-black text-[#0A1E22] dark:text-white block font-heading">{post.author.name}</span>
                  <span className="text-[10px] text-[#4F686D] dark:text-[#94B0B3] font-bold">{post.date}</span>
                </div>
              </div>

              <Link
                to={`/blog/${post.slug}`}
                className="text-xs font-black text-[#0F4C5C] dark:text-[#4FD1C5] hover:underline flex items-center gap-1"
              >
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
