import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { SERVICES_DATA } from '../data/servicesData';
import { ArrowRight, CheckCircle2, AlertCircle, Sparkles, ShieldCheck, Code, HelpCircle, PhoneCall, ChevronLeft } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

export const ServiceDetail: React.FC = () => {
  const { formatPrice } = useCurrency();
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <div className="container-custom pt-32 sm:pt-36 md:pt-44 pb-16 sm:pb-24 space-y-12 sm:space-y-20">
      {/* Back Button */}
      <Link to="/services" className="inline-flex items-center gap-1.5 text-xs font-black text-[#1D353A] dark:text-[#E3E8E6] hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] transition-colors">
        <ChevronLeft className="w-4 h-4" /> Back to All Services
      </Link>

      {/* SERVICE HERO */}
      <div className="card bg-white dark:bg-[#102930] rounded-3xl p-5 sm:p-10 md:p-14 border border-stone-200 dark:border-[#1B3B44] relative overflow-hidden space-y-6">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black bg-teal-500/15 text-[#0F4C5C] dark:text-[#4FD1C5] border border-[#0F4C5C]/40 dark:border-[#4FD1C5]/40 capitalize">
            <Sparkles className="w-3.5 h-3.5" /> {service.category.replace('-', ' ')} Service Blueprint
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0A1E22] dark:text-white font-heading leading-tight pt-2">
            {service.title}
          </h1>

          <p className="text-base sm:text-lg text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">
            {service.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-bold text-[#4F686D] dark:text-[#94B0B3] border-t border-stone-200 dark:border-[#1B3B44]">
            <div>
              <span className="text-[#4F686D] dark:text-[#94B0B3] block font-semibold">Investment Starting From</span>
              <span className="text-2xl font-black text-[#0A1E22] dark:text-white font-heading">{formatPrice(service.priceStarting)}</span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-4">
            <Link to="/book" className="btn-primary">
              <span>Book Service Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* PAIN vs SOLUTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card bg-white dark:bg-[#102930] p-8 space-y-4 border border-orange-500/30 bg-orange-500/5">
          <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 font-black">
            <AlertCircle className="w-5 h-5" /> The Common Market Problem
          </div>
          <p className="text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">{service.problem}</p>
        </div>

        <div className="card bg-white dark:bg-[#102930] p-8 space-y-4 border border-emerald-500/40 bg-emerald-500/10">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-[#34D399] font-black">
            <CheckCircle2 className="w-5 h-5" /> Nab Digital Studio Solution
          </div>
          <p className="text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">{service.solution}</p>
        </div>
      </div>

      {/* DELIVERABLES & PROCESS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] p-8 space-y-6">
          <h3 className="text-2xl font-black text-[#0A1E22] dark:text-white font-heading">Key Technical Deliverables</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold">
            {service.deliverables.map((deliv, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-100 dark:bg-[#0B1F24] border border-stone-200 dark:border-[#1B3B44]">
                <CheckCircle2 className="w-4 h-4 text-[#0F4C5C] dark:text-[#4FD1C5] shrink-0 mt-0.5" />
                <span className="text-[#1D353A] dark:text-[#E3E8E6]">{deliv}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Process Steps */}
        <div className="card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] p-8 space-y-6">
          <h3 className="text-xl font-black text-[#0A1E22] dark:text-white font-heading">Execution Phases</h3>
          <div className="space-y-4">
            {service.process.map((stepItem, idx) => (
              <div key={idx} className="flex items-start gap-3 text-xs">
                <div className="w-6 h-6 rounded-full bg-teal-500/20 text-[#0F4C5C] dark:text-[#4FD1C5] font-black flex items-center justify-center shrink-0">
                  {stepItem.step}
                </div>
                <div>
                  <h4 className="font-black text-[#0A1E22] dark:text-white font-heading">{stepItem.title}</h4>
                  <p className="text-[11px] text-[#1D353A] dark:text-[#E3E8E6] font-semibold">{stepItem.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
