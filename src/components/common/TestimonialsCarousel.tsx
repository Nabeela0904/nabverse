import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Building2 } from 'lucide-react';
import { TESTIMONIALS } from '../../data/generalData';

export const TestimonialsCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const item = TESTIMONIALS[current];

  return (
    <div className="card bg-white dark:bg-[#102930] p-8 sm:p-12 md:p-14 rounded-3xl relative overflow-hidden border border-stone-200 dark:border-[#1B3B44] shadow-2xl">
      <div className="absolute top-6 right-8 opacity-10 text-[#0F4C5C] dark:text-[#4FD1C5] pointer-events-none">
        <Quote className="w-24 h-24 sm:w-32 sm:h-32" />
      </div>

      <div className="flex items-center gap-1.5 text-[#9A7B3E] dark:text-[#F3E5C3] mb-6">
        {[...Array(item.rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-[#9A7B3E] dark:fill-[#F3E5C3]" />
        ))}
      </div>

      <p className="text-lg sm:text-xl md:text-2xl text-[#0A1E22] dark:text-white leading-relaxed font-bold mb-10 max-w-3xl italic">
        "{item.quote}"
      </p>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-stone-200 dark:border-[#1B3B44]/80">
        <div className="flex items-center gap-4">
          {(item as any).useIcon || !item.image ? (
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0F4C5C]/20 via-[#8B6B2E]/20 to-[#4FD1C5]/20 border-2 border-[#0F4C5C] dark:border-[#4FD1C5] flex items-center justify-center text-[#0F4C5C] dark:text-[#4FD1C5] shadow-lg shrink-0">
              <Building2 className="w-7 h-7" />
            </div>
          ) : (
            <img
              src={item.image}
              alt={item.author}
              className="w-14 h-14 rounded-full object-cover border-2 border-[#0F4C5C] dark:border-[#4FD1C5] shadow-lg shrink-0"
            />
          )}
          <div>
            <h5 className="text-base font-black text-[#0A1E22] dark:text-white font-heading">{item.author}</h5>
            <p className="text-xs font-bold text-[#4F686D] dark:text-[#94B0B3] mt-0.5">
              {item.role} • <span className="text-[#0F4C5C] dark:text-[#4FD1C5] font-black">{item.company}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="p-3 rounded-xl bg-stone-100 dark:bg-[#0B1F24] border border-stone-200 dark:border-[#1B3B44] text-[#1D353A] dark:text-[#E3E8E6] hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5] transition-all shadow-md"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="p-3 rounded-xl bg-stone-100 dark:bg-[#0B1F24] border border-stone-200 dark:border-[#1B3B44] text-[#1D353A] dark:text-[#E3E8E6] hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5] transition-all shadow-md"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
