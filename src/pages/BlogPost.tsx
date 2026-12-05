import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogData';
import { ArrowRight, ChevronLeft, Clock, User, Share2, Sparkles } from 'lucide-react';

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div className="container-custom max-w-4xl pt-28 sm:pt-36 md:pt-44 pb-16 sm:pb-24 space-y-8 sm:space-y-12">
      {/* Back Button */}
      <Link to="/blog" className="inline-flex items-center gap-1.5 text-xs font-black text-[#1D353A] dark:text-[#E3E8E6] hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] transition-colors">
        <ChevronLeft className="w-4 h-4" /> Back to Knowledge Hub
      </Link>

      {/* Article Header */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="badge badge-primary">
            {post.category}
          </span>
          <span className="text-xs text-[#4F686D] dark:text-[#94B0B3] font-bold flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {post.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-[#0A1E22] dark:text-white font-heading leading-tight pt-2">
          {post.title}
        </h1>

        <div className="flex items-center justify-between p-4 rounded-2xl bg-stone-100 dark:bg-[#0B1F24] border border-stone-200 dark:border-[#1B3B44] text-xs">
          <div className="flex items-center gap-3">
            <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full object-cover border border-[#0F4C5C]/40 dark:border-[#4FD1C5]/40" />
            <div>
              <span className="font-black text-[#0A1E22] dark:text-white block font-heading">{post.author.name}</span>
              <span className="text-[#4F686D] dark:text-[#94B0B3] font-bold">{post.author.role} • Published {post.date}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <div className="card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] p-8 sm:p-12 space-y-6">
        <div className="prose dark:prose-invert max-w-none text-[#1D353A] dark:text-[#E3E8E6] text-sm leading-relaxed space-y-4 font-semibold">
          <p>{post.excerpt}</p>
          <div className="p-6 rounded-2xl bg-stone-100 dark:bg-[#0B1F24] border border-stone-200 dark:border-[#1B3B44] text-[#1D353A] dark:text-[#E3E8E6] whitespace-pre-line font-bold">
            {post.content}
          </div>
        </div>
      </div>
    </div>
  );
};
