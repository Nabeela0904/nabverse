import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, Phone, CheckCircle2, ShieldCheck, Zap, Globe, Sparkles, ChevronDown } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openSection, setOpenSection] = useState<'services' | 'tools' | 'support' | null>(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const toggleSection = (key: 'services' | 'tools' | 'support') => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className={`relative z-10 bg-stone-100/85 dark:bg-[#040E10]/85 backdrop-blur-xl border-t border-stone-300 dark:border-[#1B3B44]/80 pt-16 pb-12 overflow-hidden text-[#0A1E22] dark:text-[#F9F7F2] transition-all ${!isHome ? 'mt-20 lg:mt-32' : 'mt-0'}`}>
      {/* Top Neon Ambient Glow & Divider */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-80"
        style={{ background: 'linear-gradient(90deg, transparent 0%, #4FD1C5 35%, #E2C98A 65%, transparent 100%)' }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-teal-500/10 dark:bg-[#4FD1C5]/5 blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 pb-14 border-b border-stone-300 dark:border-[#1B3B44]/80">
          {/* Column 1 & 2: Brand Info & Newsletter */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-3 group w-fit" aria-label="NabVerse Homepage">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4FD1C5] via-[#2DD4BF] to-[#F3E5C3] flex items-center justify-center shadow-[0_0_20px_rgba(79,209,197,0.4)] group-hover:scale-105 transition-transform duration-300">
                <span className="text-[#061417] text-xl font-black tracking-wider font-heading">N</span>
              </div>
              <div>
                <span className="font-black text-base md:text-lg leading-none block tracking-wider text-[#0A1E22] dark:text-white font-heading">
                  NABVERSE
                </span>
                <span className="text-[9px] sm:text-[10px] font-black text-[#0F4C5C] dark:text-[#4FD1C5] uppercase tracking-[0.2em] leading-none block mt-1 font-heading">
                  THINK BIGGER. BUILD BETTER.
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#1D353A] dark:text-[#CBDADB] leading-relaxed max-w-md font-semibold">
              Empowering ambitious brands with awarded Next.js web applications, enterprise Power BI analytics, SQL data warehouses, and AI automation.
            </p>

            {/* Glassmorphism Newsletter Card */}
            <div className="p-5 rounded-2xl bg-white/80 dark:bg-[#0B1F24]/80 border border-stone-300 dark:border-[#1B3B44] shadow-lg backdrop-blur-xl space-y-3 max-w-md">
              <div className="flex items-center justify-between">
                <label htmlFor="footer-newsletter" className="text-xs font-black text-[#0A1E22] dark:text-white uppercase tracking-wider font-heading flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#0F4C5C] dark:text-[#4FD1C5]" />
                  <span>Executive Insights Newsletter</span>
                </label>
                <span className="text-[10px] font-bold text-stone-500 dark:text-[#94B0B3]">Weekly</span>
              </div>

              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter business email..."
                  aria-label="Your Business Email Address"
                  required
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-[#061417] border border-stone-300 dark:border-[#234B56] text-[#0A1E22] dark:text-white text-xs font-bold focus:outline-none focus:border-[#0F4C5C] dark:focus:border-[#4FD1C5] placeholder:text-stone-500 dark:placeholder:text-stone-400"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="btn-primary !py-2.5 !px-5 text-xs font-bold min-h-[44px] flex items-center justify-center shrink-0"
                >
                  <span>{subscribed ? <CheckCircle2 className="w-4 h-4" /> : 'Subscribe'}</span>
                </button>
              </form>
              {subscribed && <span className="text-[11px] text-[#047857] dark:text-[#34D399] font-bold block">Subscribed successfully! Welcome aboard.</span>}
            </div>
          </div>

          {/* Column 3: Core Services */}
          <div className="space-y-3 sm:space-y-4 border-t border-stone-300/70 dark:border-[#1B3B44]/60 pt-4 sm:border-t-0 sm:pt-0">
            <button
              type="button"
              onClick={() => toggleSection('services')}
              className="sm:hidden w-full flex items-center justify-between text-xs font-black uppercase tracking-widest font-heading text-[#0F4C5C] dark:text-[#4FD1C5]"
            >
              <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> Core Services</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'services' ? 'rotate-180' : ''}`} />
            </button>
            <h4 className="hidden sm:flex text-xs font-black uppercase tracking-widest font-heading text-[#0F4C5C] dark:text-[#4FD1C5] items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              <span>Core Services</span>
            </h4>
            <ul className={`${openSection === 'services' ? 'block' : 'hidden'} sm:block space-y-2.5 text-xs font-bold text-[#1D353A] dark:text-[#CBDADB]`}>
              <li><Link to="/services/custom-website-development" className="hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] transition-colors">Custom Website Dev</Link></li>
              <li><Link to="/services/web-applications" className="hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] transition-colors">Web Applications & SaaS</Link></li>
              <li><Link to="/services/power-bi-dashboard-development" className="hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] transition-colors">Power BI Dashboards</Link></li>
              <li><Link to="/services/excel-dashboard-automation" className="hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] transition-colors">Excel Automation</Link></li>
              <li><Link to="/services/sql-data-solutions" className="hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] transition-colors">SQL Data Solutions</Link></li>
              <li><Link to="/services/ai-integrations" className="hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] transition-colors">AI & Workflow Automation</Link></li>
            </ul>
          </div>

          {/* Column 4: Interactive Suite */}
          <div className="space-y-3 sm:space-y-4 border-t border-stone-300/70 dark:border-[#1B3B44]/60 pt-4 sm:border-t-0 sm:pt-0">
            <button
              type="button"
              onClick={() => toggleSection('tools')}
              className="sm:hidden w-full flex items-center justify-between text-xs font-black uppercase tracking-widest font-heading text-[#8B6B2E] dark:text-[#F3E5C3]"
            >
              <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" /> Interactive Tools</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'tools' ? 'rotate-180' : ''}`} />
            </button>
            <h4 className="hidden sm:flex text-xs font-black uppercase tracking-widest font-heading text-[#8B6B2E] dark:text-[#F3E5C3] items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>Interactive Tools</span>
            </h4>
            <ul className={`${openSection === 'tools' ? 'block' : 'hidden'} sm:block space-y-2.5 text-xs font-bold text-[#1D353A] dark:text-[#CBDADB]`}>
              <li><Link to="/tools" className="hover:text-[#8B6B2E] dark:hover:text-[#F3E5C3] transition-colors">Website Cost Calculator</Link></li>
              <li><Link to="/tools" className="hover:text-[#8B6B2E] dark:hover:text-[#F3E5C3] transition-colors">BI Dashboard Estimator</Link></li>
              <li><Link to="/tools" className="hover:text-[#8B6B2E] dark:hover:text-[#F3E5C3] transition-colors">ROI Growth Calculator</Link></li>
              <li><Link to="/tools" className="hover:text-[#8B6B2E] dark:hover:text-[#F3E5C3] transition-colors">Live BI Command Suite</Link></li>
              <li><Link to="/tools" className="hover:text-[#8B6B2E] dark:hover:text-[#F3E5C3] transition-colors">Speed & SEO Simulator</Link></li>
              <li><Link to="/tools" className="hover:text-[#8B6B2E] dark:hover:text-[#F3E5C3] transition-colors">Tech Recommendation Quiz</Link></li>
            </ul>
          </div>

          {/* Column 5: Direct Contact & SLA */}
          <div className="space-y-3 sm:space-y-4 border-t border-stone-300/70 dark:border-[#1B3B44]/60 pt-4 sm:border-t-0 sm:pt-0">
            <button
              type="button"
              onClick={() => toggleSection('support')}
              className="sm:hidden w-full flex items-center justify-between text-xs font-black uppercase tracking-widest font-heading text-[#B8522E] dark:text-[#E89973]"
            >
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" /> Direct Support</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openSection === 'support' ? 'rotate-180' : ''}`} />
            </button>
            <h4 className="hidden sm:flex text-xs font-black uppercase tracking-widest font-heading text-[#B8522E] dark:text-[#E89973] items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Direct Support</span>
            </h4>
            <ul className={`${openSection === 'support' ? 'block' : 'hidden'} sm:block space-y-3.5 text-xs font-bold text-[#0A1E22] dark:text-white`}>
              <li className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-teal-500/10 text-[#0F4C5C] dark:text-[#4FD1C5]">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <a href="mailto:nabverse8@gmail.com" className="hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] transition-colors">nabverse8@gmail.com</a>
              </li>
              <li className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-teal-500/10 text-[#8B6B2E] dark:text-[#F3E5C3]">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <a href="tel:+918838811746" className="hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] transition-colors">+91 8838811746</a>
              </li>
              <li className="pt-2">
                <span className="badge badge-primary !text-[10px] !py-1 !px-3">
                  SLA Response: Under 2 Hours
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-[#28444A] dark:text-[#94B0B3]">
          <p>© {new Date().getFullYear()} NabVerse. All rights reserved. Built with precision and passion.</p>
          <div className="flex flex-wrap gap-6 text-[#1D353A] dark:text-[#CBDADB]">
            <Link to="/privacy" className="hover:text-[#0F4C5C] dark:hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#0F4C5C] dark:hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/resources" className="hover:text-[#0F4C5C] dark:hover:text-white transition-colors">Resources</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
