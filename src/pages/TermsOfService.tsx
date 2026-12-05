import React from 'react';

export const TermsOfService: React.FC = () => {
  return (
    <div className="container-custom max-w-4xl pt-28 sm:pt-36 md:pt-44 pb-16 sm:pb-24 space-y-6 sm:space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-black text-[#0A1E22] dark:text-white font-heading">Terms of Service</h1>
        <p className="text-xs text-[#4F686D] dark:text-[#94B0B3] font-bold">Last updated: August 2026</p>
      </div>

      <div className="card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] p-8 sm:p-12 space-y-6 text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">
        <h3 className="text-lg font-black text-[#0A1E22] dark:text-white font-heading">1. Scope of Work & Deliverables</h3>
        <p>All web development, Power BI dashboards, and AI integrations delivered by NabVerse are governed by signed statement-of-work (SOW) documents.</p>

        <h3 className="text-lg font-black text-[#0A1E22] dark:text-white font-heading">2. Intellectual Property Ownership</h3>
        <p>Upon final milestone payment, full source code, repository access, and database credentials are transferred 100% to the client.</p>

        <h3 className="text-lg font-black text-[#0A1E22] dark:text-white font-heading">3. Executive Contact</h3>
        <p>Questions regarding service agreements can be sent to <a href="mailto:nabverse8@gmail.com" className="text-[#0F4C5C] dark:text-[#4FD1C5] underline font-bold">nabverse8@gmail.com</a> or phone <a href="tel:+918838811746" className="text-[#0F4C5C] dark:text-[#4FD1C5] underline font-bold">+91 8838811746</a>.</p>
      </div>
    </div>
  );
};
