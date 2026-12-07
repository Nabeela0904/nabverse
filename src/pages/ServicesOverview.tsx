import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES_DATA } from '../data/servicesData';
import { ArrowRight, CheckCircle2, ShieldCheck, Code, Database, Zap } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

export const ServicesOverview: React.FC = () => {
  const { formatPrice } = useCurrency();
  return (
    <div className="container-custom pt-32 sm:pt-36 md:pt-44 pb-16 sm:pb-24 space-y-10 sm:space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#0F4C5C]/40 dark:border-[#4FD1C5]/40 bg-teal-500/15 text-[#0F4C5C] dark:text-[#4FD1C5] text-xs font-extrabold uppercase tracking-widest backdrop-blur-md shadow-[0_0_15px_rgba(79,209,197,0.2)]">
          <span className="w-2 h-2 rounded-full bg-[#0F4C5C] dark:bg-[#4FD1C5] shadow-[0_0_8px_#4FD1C5]" />
          18 Core Service Practices
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0A1E22] dark:text-white font-heading leading-tight pt-2">
          Full Stack Digital Architecture & Data Solutions
        </h1>
        <p className="text-base text-[#1D353A] dark:text-[#E3E8E6] font-semibold leading-relaxed pt-2">
          From custom Next.js web applications to C-suite Power BI dashboards and AI agent automation, we engineer every asset for speed, security, and measurable ROI.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES_DATA.map((service) => (
          <div
            key={service.id}
            className="card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5]/40 flex flex-col justify-between group"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div className="p-3 rounded-2xl bg-stone-100 dark:bg-[#0B1F24] border border-stone-200 dark:border-[#1B3B44] text-[#0F4C5C] dark:text-[#4FD1C5] group-hover:scale-110 transition-transform">
                  <Code className="w-6 h-6" />
                </div>
                <span className="badge badge-primary">
                  {service.category}
                </span>
              </div>

              <h3 className="text-xl font-black text-[#0A1E22] dark:text-white font-heading mb-3 group-hover:text-[#0F4C5C] dark:group-hover:text-[#4FD1C5] transition-colors">
                {service.title}
              </h3>
              <p className="text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed mb-6 font-semibold">
                {service.shortDesc}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-stone-200 dark:border-[#1B3B44]">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#4F686D] dark:text-[#94B0B3] font-bold">Investment Starts:</span>
                <span className="text-[#0A1E22] dark:text-white font-black font-heading text-sm">{formatPrice(service.priceStarting)}</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {service.techStack.map((tech) => (
                  <span key={tech} className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 dark:bg-[#0B1F24] text-[#1D353A] dark:text-[#E3E8E6] border border-stone-200 dark:border-[#1B3B44]">
                    {tech}
                  </span>
                ))}
              </div>

              <Link
                to={`/services/${service.slug}`}
                className="w-full py-2.5 px-4 rounded-xl bg-stone-100 dark:bg-[#0B1F24] hover:bg-stone-200 dark:hover:bg-[#16363F] text-[#0A1E22] dark:text-white text-xs font-bold transition-all flex items-center justify-between border border-stone-200 dark:border-[#1B3B44]"
              >
                <span>Explore Service Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0F4C5C] dark:text-[#4FD1C5] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
