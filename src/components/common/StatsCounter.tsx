import React from 'react';
import { AGENCY_STATS } from '../../data/generalData';

export const StatsCounter: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
      {AGENCY_STATS.map((stat, idx) => (
        <div
          key={idx}
          className="card bg-white dark:bg-[#102930] text-center border border-stone-200 dark:border-[#1B3B44] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5]/40 transition-all"
        >
          <div className="text-2xl sm:text-3xl md:text-5xl font-black gradient-text font-heading">
            {stat.value}
          </div>
          <span className="text-[10px] sm:text-xs font-extrabold text-[#4F686D] dark:text-[#94B0B3] mt-1.5 sm:mt-2 block tracking-wide uppercase font-heading">{stat.label}</span>
        </div>
      ))}
    </div>
  );
};
