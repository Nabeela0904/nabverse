import React from 'react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="container-custom max-w-4xl pt-28 sm:pt-36 md:pt-44 pb-16 sm:pb-24 space-y-6 sm:space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-black text-[#0A1E22] dark:text-white font-heading">Privacy Policy</h1>
        <p className="text-xs text-[#4F686D] dark:text-[#94B0B3] font-bold">Last updated: August 2026</p>
      </div>

      <div className="card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] p-8 sm:p-12 space-y-6 text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">
        <h3 className="text-lg font-black text-[#0A1E22] dark:text-white font-heading">1. Data Collection & Privacy</h3>
        <p>At NabVerse, we respect your privacy and protect client intellectual property and analytics data under strict non-disclosure parameters.</p>

        <h3 className="text-lg font-black text-[#0A1E22] dark:text-white font-heading">2. Information We Collect</h3>
        <p>We collect form submissions (name, email, project specifications) solely to assess project feasibility and deliver custom software or BI solutions.</p>

        <h3 className="text-lg font-black text-[#0A1E22] dark:text-white font-heading">3. Contact & Inquiries</h3>
        <p>For privacy inquiries, contact our executive team at <a href="mailto:nabverse8@gmail.com" className="text-[#0F4C5C] dark:text-[#4FD1C5] underline font-bold">nabverse8@gmail.com</a>.</p>
      </div>
    </div>
  );
};
