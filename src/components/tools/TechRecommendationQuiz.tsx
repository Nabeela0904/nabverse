import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, ArrowRight, RotateCcw, Cpu, Layers } from 'lucide-react';

export const TechRecommendationQuiz: React.FC = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    goal: '',
    traffic: '',
    data: '',
    hosting: ''
  });

  const questions = [
    {
      key: 'goal',
      title: 'What is your primary digital objective?',
      options: [
        { label: 'High-Converting Marketing & Lead Generation Site', val: 'lead' },
        { label: 'Full-Stack Web App, Client Portal or SaaS', val: 'saas' },
        { label: 'Direct E-Commerce Storefront', val: 'ecom' },
        { label: 'Executive BI Dashboard & Data Automation', val: 'bi' }
      ]
    },
    {
      key: 'traffic',
      title: 'What is your expected monthly visitor volume?',
      options: [
        { label: 'Under 10,000 Visitors / Month', val: 'small' },
        { label: '10,000 - 100,000 Visitors / Month', val: 'medium' },
        { label: '100,000+ Enterprise Concurrent Traffic', val: 'large' }
      ]
    },
    {
      key: 'data',
      title: 'What type of backend data architecture is required?',
      options: [
        { label: 'Content Management (CMS) Only', val: 'cms' },
        { label: 'Relational Database (PostgreSQL / SQL Server)', val: 'sql' },
        { label: 'Real-Time Power BI / BigQuery Analytics Pipeline', val: 'warehouse' }
      ]
    }
  ];

  const handleSelect = (key: string, val: string) => {
    setAnswers({ ...answers, [key]: val });
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setStep(questions.length); // Result screen
    }
  };

  const getRecommendation = () => {
    if (answers.goal === 'bi' || answers.data === 'warehouse') {
      return {
        stack: 'Power BI + PostgreSQL + SQL Server + Recharts + React',
        reason: 'Recommended for enterprise data modeling, high DAX performance, and custom live web dashboard visualization.'
      };
    }
    if (answers.goal === 'saas' || answers.data === 'sql') {
      return {
        stack: 'Next.js + TypeScript + Supabase + Tailwind CSS + Vercel',
        reason: 'Ideal for scalable full-stack web applications with authentication, serverless database backends, and sub-second rendering.'
      };
    }
    return {
      stack: 'Next.js + Tailwind CSS + Sanity Headless CMS + Framer Motion',
      reason: 'Perfect for luxury brand aesthetics, 95+ speed scores, and effortless non-technical content management.'
    };
  };

  const rec = getRecommendation();

  return (
    <div className="bg-white dark:bg-[#102930] rounded-3xl p-6 md:p-10 border border-stone-200 dark:border-[#1B3B44] relative overflow-hidden">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-[#8B6B2E] dark:text-[#F3E5C3]">
          <Cpu className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-[#0A1E22] dark:text-white font-heading">Technology Recommendation Wizard</h3>
          <p className="text-sm text-[#4F686D] dark:text-[#94B0B3]">Answer 3 quick questions to discover your optimal software architecture.</p>
        </div>
      </div>

      {step < questions.length ? (
        <div className="space-y-6">
          <div className="flex justify-between items-center text-xs font-semibold text-[#8B6B2E] dark:text-[#F3E5C3]">
            <span>Question {step + 1} of {questions.length}</span>
            <span>{Math.round(((step + 1) / questions.length) * 100)}% Completed</span>
          </div>

          <h4 className="text-xl font-bold text-[#0A1E22] dark:text-white font-heading">{questions[step].title}</h4>

          <div className="grid grid-cols-1 gap-3">
            {questions[step].options.map(opt => (
              <button
                key={opt.val}
                onClick={() => handleSelect(questions[step].key, opt.val)}
                className="p-4 rounded-2xl bg-stone-100 dark:bg-[#0B1F24] hover:bg-stone-200 dark:hover:bg-[#16363F] border border-stone-200 dark:border-[#1B3B44] hover:border-teal-500/50 text-left text-[#1D353A] dark:text-[#E3E8E6] text-sm font-semibold transition-all flex items-center justify-between group"
              >
                <span>{opt.label}</span>
                <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#8B6B2E] dark:group-hover:text-[#F3E5C3] group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1F24] border border-teal-500/40 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" /> Recommended Architecture Stack
          </div>
          <div className="text-2xl font-extrabold text-[#0A1E22] dark:text-white font-heading">{rec.stack}</div>
          <p className="text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed">{rec.reason}</p>

          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <a
              href="#contact"
              className="py-2.5 px-5 rounded-xl bg-teal-800 dark:bg-teal-500 hover:bg-teal-900 dark:hover:bg-teal-400 text-white dark:text-[#061417] font-bold text-xs transition-all flex items-center justify-center min-h-[44px]"
            >
              Discuss Architecture Spec
            </a>
            <button
              onClick={() => { setStep(0); setAnswers({ goal: '', traffic: '', data: '', hosting: '' }); }}
              className="py-2.5 px-4 rounded-xl bg-stone-100 dark:bg-[#16363F] hover:bg-stone-200 dark:hover:bg-[#1E4752] text-[#1D353A] dark:text-[#E3E8E6] font-semibold text-xs transition-all flex items-center justify-center gap-1.5 border border-stone-300 dark:border-[#234B56] min-h-[44px]"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
