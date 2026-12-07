import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, TrendingUp, Code, ChevronDown } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { INDUSTRIES_SERVED, FAQ_ITEMS } from '../data/generalData';
import { WebsiteCostCalculator } from '../components/tools/WebsiteCostCalculator';
import { InteractiveBiDemo } from '../components/tools/InteractiveBiDemo';
import { RoiCalculator } from '../components/tools/RoiCalculator';
import { StatsCounter } from '../components/common/StatsCounter';
import { TestimonialsCarousel } from '../components/common/TestimonialsCarousel';
import { useCurrency } from '../context/CurrencyContext';

export const Home: React.FC = () => {
  const { formatPrice } = useCurrency();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [activeToolTab, setActiveToolTab] = useState<'calculator' | 'bi-demo' | 'roi'>('calculator');
  const [showMobileTool, setShowMobileTool] = useState(false);

  const featuredServices = SERVICES_DATA.slice(0, 6);
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. ARCHITECTURAL PERSPECTIVE HERO SECTION */}
      <section className="relative flex flex-col justify-center items-center pt-28 sm:pt-36 md:pt-[140px] pb-10 sm:pb-24 overflow-hidden hero-perspective-stage">
        {/* Diagonal Champagne & Sea-Glass Light Beams */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-[480px] sm:w-[760px] h-[520px] sm:h-[680px] hero-light-beam-left -rotate-12 blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-16 -right-24 w-[440px] sm:w-[700px] h-[480px] sm:h-[640px] hero-light-beam-right rotate-12 blur-2xl pointer-events-none"
        />

        {/* Atmospheric Horizon Glow & Mist */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[32%] h-[1px] opacity-70 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(79, 209, 197, 0.45) 30%, rgba(243, 229, 195, 0.7) 50%, rgba(232, 153, 115, 0.4) 70%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 bottom-[22%] w-[85%] max-w-4xl h-40 bg-gradient-to-r from-[#4FD1C5]/12 via-[#F3E5C3]/14 to-[#E89973]/10 rounded-full blur-[90px] pointer-events-none"
        />

        {/* Bottom Seamless Blend */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F9F7F2]/40 dark:from-[#061417]/40 to-transparent pointer-events-none"
        />

        <div className="container-custom relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center w-full">
            {/* Left Headline */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
              <div className="inline-block max-w-full drop-shadow-[0_10px_28px_rgba(79,209,197,0.22)]">
                <div className="tagline-bezel-outer p-[1.5px] bg-gradient-to-r from-[#4FD1C5] via-[#F3E5C3] to-[#E89973]">
                  <div className="tagline-bezel-inner tagline-plaque-sheen inline-flex items-center justify-center gap-2.5 sm:gap-3.5 px-4 py-2 sm:px-6 sm:py-2.5 bg-white/95 dark:bg-[#07181C]/95 backdrop-blur-xl">
                    {/* Bespoke Geometric Twin-Chevron Crest (no star, no dot) */}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0 text-[#0F4C5C] dark:text-[#4FD1C5]"
                    >
                      <path
                        d="M3 16.5L12 7.5L21 16.5"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="square"
                      />
                      <path
                        d="M7 20L12 15L17 20"
                        stroke="#8B6B2E"
                        className="dark:stroke-[#F3E5C3]"
                        strokeWidth="2.1"
                        strokeLinecap="square"
                      />
                      <path
                        d="M9 5.5L12 2.5L15 5.5"
                        stroke="#B8522E"
                        className="dark:stroke-[#E89973]"
                        strokeWidth="1.9"
                        strokeLinecap="square"
                      />
                    </svg>

                    <span className="inline-flex items-center gap-2 sm:gap-2.5 text-[10px] sm:text-xs font-black uppercase tracking-[0.16em] sm:tracking-[0.24em] font-heading">
                      <span className="text-[#0A1E22] dark:text-[#F9F7F2]">THINK BIGGER</span>
                      <span
                        aria-hidden="true"
                        className="w-[1px] h-3.5 bg-gradient-to-b from-transparent via-[#8B6B2E] dark:via-[#F3E5C3] to-transparent"
                      />
                      <span className="gradient-text">BUILD BETTER</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6">
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#0A1E22] dark:text-white leading-[1.1] font-heading">
                  Building Websites.{' '}
                  <span className="gradient-text">
                    Creating Insights.
                  </span>{' '}
                  Growing Businesses.
                </h1>

                <p className="text-sm sm:text-lg md:text-xl text-[#1D353A] dark:text-[#E3E8E6] font-semibold leading-relaxed max-w-[42rem] mx-auto lg:mx-0">
                  We help startups, small businesses, healthcare clinics, restaurants, and growing enterprises establish an awarded digital presence with Next.js web3 architectures, Power BI dashboards, and AI automation.
                </p>
              </div>

              {/* Checkpoints */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-x-4 sm:gap-x-6 gap-y-2.5 pt-1 text-xs sm:text-sm font-bold text-[#1D353A] dark:text-[#E3E8E6]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F4C5C] dark:text-[#4FD1C5]" />
                  <span>95+ Lighthouse Score</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F4C5C] dark:text-[#4FD1C5]" />
                  <span>Data-Driven ROI Metrics</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F4C5C] dark:text-[#4FD1C5]" />
                  <span>100% Custom React Dev</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <Link to="/book" className="btn-primary">
                  <span>Book Scoping Session</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
                <a href="#interactive-tools" className="btn-outline">
                  <span>Explore Interactive Tools</span>
                </a>
              </div>
              {/* Compact Mobile Hero Metric Strip (Phones only) */}
              <div className="grid grid-cols-3 gap-2 pt-2 sm:hidden">
                <div className="p-3 rounded-2xl bg-white/90 dark:bg-[#102930]/90 border border-stone-200 dark:border-[#1B3B44] text-center shadow-lg">
                  <span className="text-sm font-black text-[#0F4C5C] dark:text-[#4FD1C5] font-heading block">$18.4K</span>
                  <span className="text-[9px] font-bold text-[#4F686D] dark:text-[#94B0B3] uppercase tracking-wider block mt-0.5">+42% Conv.</span>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 dark:bg-[#102930]/90 border border-stone-200 dark:border-[#1B3B44] text-center shadow-lg">
                  <span className="text-sm font-black text-emerald-600 dark:text-[#34D399] font-heading block">98/100</span>
                  <span className="text-[9px] font-bold text-[#4F686D] dark:text-[#94B0B3] uppercase tracking-wider block mt-0.5">Speed Score</span>
                </div>
                <div className="p-3 rounded-2xl bg-white/90 dark:bg-[#102930]/90 border border-stone-200 dark:border-[#1B3B44] text-center shadow-lg">
                  <span className="text-sm font-black text-[#8B6B2E] dark:text-[#F3E5C3] font-heading block">3.5x</span>
                  <span className="text-[9px] font-bold text-[#4F686D] dark:text-[#94B0B3] uppercase tracking-wider block mt-0.5">Avg ROI</span>
                </div>
              </div>
            </div>

            {/* Right HUD Floating Visual Cards (Tablet & Desktop) */}
            <div className="hidden sm:flex lg:col-span-5 relative h-[380px] md:h-[420px] w-full max-w-[420px] md:max-w-[450px] mx-auto items-center justify-center select-none overflow-visible">
              <div className="absolute w-64 sm:w-80 h-64 sm:h-80 bg-gradient-to-tr from-[#4FD1C5]/30 via-[#E2C98A]/30 to-[#E89973]/20 opacity-40 blur-[70px] sm:blur-[90px] rounded-full pointer-events-none" />

              {/* Card 1 */}
              <div className="absolute top-2 sm:top-6 right-0 w-44 sm:w-64 card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] shadow-2xl !p-3.5 sm:!p-6">
                <div className="flex items-center justify-between gap-1 mb-2.5 sm:mb-4">
                  <span className="text-[8px] sm:text-[10px] font-black text-[#0F4C5C] dark:text-[#4FD1C5] uppercase tracking-wider sm:tracking-widest font-heading">
                    Monthly Conversion
                  </span>
                  <span className="text-[8px] sm:text-[10px] font-bold text-emerald-600 dark:text-[#34D399] bg-emerald-500/15 px-1.5 sm:px-2 py-0.5 rounded border border-emerald-500/40 shrink-0">
                    +42.3%
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                  <span className="text-lg sm:text-2xl font-black text-[#0A1E22] dark:text-white font-heading">$18,400</span>
                  <span className="text-[9px] sm:text-[10px] text-[#4F686D] dark:text-[#94B0B3] font-bold">USD</span>
                </div>
                <div className="h-7 sm:h-10 flex items-end gap-1 sm:gap-1.5">
                  {[40, 55, 48, 65, 50, 75, 90].map((h, i) => (
                    <div
                      key={i}
                      className="flex-grow bg-gradient-to-t from-[#4FD1C5]/30 to-[#4FD1C5] rounded-sm shadow-[0_0_8px_#4FD1C5]"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Card 2 */}
              <div className="absolute bottom-2 sm:bottom-6 left-0 w-44 sm:w-60 card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] shadow-2xl !p-3.5 sm:!p-6">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="w-8 sm:w-11 h-8 sm:h-11 shrink-0 rounded-full border-2 border-emerald-500 dark:border-[#34D399] flex items-center justify-center text-[11px] sm:text-xs font-black text-emerald-600 dark:text-[#34D399] bg-emerald-500/15 shadow-[0_0_15px_rgba(52,211,153,0.3)]">
                    98
                  </div>
                  <div>
                    <span className="text-[11px] sm:text-xs font-black text-[#0A1E22] dark:text-white block leading-tight font-heading">
                      Lighthouse Speed
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-extrabold text-[#0F4C5C] dark:text-[#4FD1C5] uppercase tracking-wider sm:tracking-widest font-heading">
                      Next.js Web3 Engine
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="absolute top-[46%] sm:top-1/2 left-0 sm:left-4 -translate-y-1/2 w-36 sm:w-48 card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] flex items-center gap-2 sm:gap-2.5 shadow-2xl !p-3 sm:!p-5">
                <div className="w-7 sm:w-8 h-7 sm:h-8 shrink-0 rounded-lg bg-[#E89973]/15 border border-[#E89973]/30 flex items-center justify-center text-[#B8522E] dark:text-[#E89973]">
                  <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div>
                  <span className="text-[8px] sm:text-[9px] font-extrabold text-[#4F686D] dark:text-[#94B0B3] uppercase tracking-wider block font-heading">
                    ROI Rate
                  </span>
                  <span className="text-xs sm:text-sm font-black text-[#0A1E22] dark:text-white font-heading">
                    3.5x Return
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="py-8 sm:py-16 relative">
        <div className="container-custom">
          <StatsCounter />
        </div>
      </section>

      {/* 3. VALUE-FIRST INTERACTIVE TOOLS SUITE */}
      <section id="interactive-tools" className="py-10 sm:py-24 md:py-28 relative">
        <div className="container-custom">
          <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto mb-6 sm:mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border border-[#0F4C5C]/40 dark:border-[#4FD1C5]/40 bg-teal-500/15 text-[#0F4C5C] dark:text-[#4FD1C5] text-[10px] sm:text-xs font-extrabold uppercase tracking-widest backdrop-blur-md shadow-[0_0_15px_rgba(79,209,197,0.2)]">
              <span className="w-2 h-2 rounded-full bg-[#0F4C5C] dark:bg-[#4FD1C5] shadow-[0_0_8px_#4FD1C5]" />
              VALUE-FIRST INTERACTIVE SUITE
            </span>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#0A1E22] dark:text-white font-heading">
              Instant Pricing & ROI Intelligence Tools
            </h2>
            <p className="text-xs sm:text-sm text-[#1D353A] dark:text-[#E3E8E6] font-semibold max-w-2xl mx-auto">
              Calculate exact investment specs, simulate business intelligence dashboards, and estimate revenue growth before spending a single dollar.
            </p>

            {/* Tool Tab Controls */}
            <div className="flex justify-center pt-3 sm:pt-6">
              <div className="inline-flex flex-col sm:flex-row bg-stone-100 dark:bg-[#0B1F24] p-1.5 rounded-2xl border border-stone-200 dark:border-[#1B3B44] gap-1.5 shadow-lg w-full sm:w-auto">
                <button
                  onClick={() => {
                    setActiveToolTab('calculator');
                    setShowMobileTool(true);
                  }}
                  className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-black transition-all ${
                    activeToolTab === 'calculator' ? 'bg-[#0F4C5C] dark:bg-[#4FD1C5] text-white dark:text-[#061417] shadow-[0_0_15px_rgba(79,209,197,0.4)]' : 'text-[#1D353A] dark:text-[#E3E8E6] hover:text-[#0F4C5C] dark:hover:text-white'
                  }`}
                >
                  Website Cost Calculator
                </button>
                <button
                  onClick={() => {
                    setActiveToolTab('bi-demo');
                    setShowMobileTool(true);
                  }}
                  className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-black transition-all ${
                    activeToolTab === 'bi-demo' ? 'bg-[#8B6B2E] dark:bg-[#E2C98A] text-white dark:text-[#061417] shadow-[0_0_15px_rgba(243,229,195,0.4)]' : 'text-[#1D353A] dark:text-[#E3E8E6] hover:text-[#8B6B2E] dark:hover:text-white'
                  }`}
                >
                  Live BI Sandbox Demo
                </button>
                <button
                  onClick={() => {
                    setActiveToolTab('roi');
                    setShowMobileTool(true);
                  }}
                  className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-black transition-all ${
                    activeToolTab === 'roi' ? 'bg-emerald-600 dark:bg-[#34D399] text-white dark:text-[#061417] shadow-[0_0_15px_rgba(52,211,153,0.4)]' : 'text-[#1D353A] dark:text-[#E3E8E6] hover:text-emerald-600 dark:hover:text-white'
                  }`}
                >
                  ROI Growth Estimator
                </button>
              </div>
            </div>

            {/* Mobile Expand / Collapse Toggle */}
            <div className="flex sm:hidden items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowMobileTool((prev) => !prev)}
                className="px-4 py-2 rounded-xl bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] text-xs font-extrabold text-[#0F4C5C] dark:text-[#4FD1C5] flex items-center gap-1.5 shadow-sm"
              >
                <span>{showMobileTool ? 'Hide Interactive Tool' : 'Tap to Open Selected Tool'}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showMobileTool ? 'rotate-180' : ''}`} />
              </button>
              <Link
                to="/tools"
                className="text-xs font-extrabold text-[#8B6B2E] dark:text-[#F3E5C3] hover:underline flex items-center gap-1"
              >
                <span>All 6 Tools</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className={`transition-all duration-300 ${showMobileTool ? 'block' : 'hidden sm:block'}`}>
            {activeToolTab === 'calculator' && <WebsiteCostCalculator />}
            {activeToolTab === 'bi-demo' && <InteractiveBiDemo />}
            {activeToolTab === 'roi' && <RoiCalculator />}
          </div>
        </div>
      </section>

      {/* 4. FEATURED CORE SERVICES */}
      <section className="py-10 sm:py-24 md:py-28 relative">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6 mb-6 sm:mb-16">
            <div className="space-y-2.5 sm:space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border border-teal-500/40 bg-teal-500/15 text-[#8B6B2E] dark:text-[#F3E5C3] text-[10px] sm:text-xs font-extrabold uppercase tracking-widest backdrop-blur-md shadow-[0_0_15px_rgba(243,229,195,0.2)]">
                <span className="w-2 h-2 rounded-full bg-[#8B6B2E] dark:bg-[#F3E5C3] shadow-[0_0_8px_#E2C98A]" />
                FULL STACK CAPABILITIES
              </span>

              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#0A1E22] dark:text-white font-heading">
                Specialized Digital Practices
              </h2>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <span className="sm:hidden text-[11px] font-bold text-[#4F686D] dark:text-[#94B0B3]">Swipe cards →</span>
              <Link
                to="/services"
                className="text-xs sm:text-sm font-extrabold text-[#0F4C5C] dark:text-[#4FD1C5] hover:underline flex items-center gap-1.5 shrink-0"
              >
                <span>View All 18 Service Pages</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-8">
            {featuredServices.map((service) => (
              <div
                key={service.id}
                className="w-[82vw] max-w-[310px] shrink-0 snap-center sm:w-auto sm:max-w-none card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5]/40 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-2xl bg-stone-100 dark:bg-[#0B1F24] border border-stone-200 dark:border-[#1B3B44] text-[#0F4C5C] dark:text-[#4FD1C5] group-hover:scale-110 transition-transform">
                      <Code className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-[#4F686D] dark:text-[#94B0B3]">Starting from <span className="text-[#0A1E22] dark:text-white font-heading font-black text-sm">{formatPrice(service.priceStarting)}</span></span>
                  </div>

                  <h3 className="text-xl font-black text-[#0A1E22] dark:text-white font-heading mb-3 group-hover:text-[#0F4C5C] dark:group-hover:text-[#4FD1C5] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed mb-6 font-semibold">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-stone-200 dark:border-[#1B3B44]">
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
      </section>

      {/* 5. FEATURED PORTFOLIO CASE STUDIES */}
      <section className="py-10 sm:py-24 md:py-28 relative">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6 mb-6 sm:mb-16">
            <div className="space-y-2.5 sm:space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border border-[#E89973]/40 bg-[#E89973]/15 text-[#B8522E] dark:text-[#F5B89A] text-[10px] sm:text-xs font-extrabold uppercase tracking-widest backdrop-blur-md shadow-[0_0_15px_rgba(232,153,115,0.2)]">
                <span className="w-2 h-2 rounded-full bg-[#E89973] shadow-[0_0_8px_#E89973]" />
                PROVEN TRACK RECORD
              </span>

              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#0A1E22] dark:text-white font-heading">
                Client Success Outcomes
              </h2>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <span className="sm:hidden text-[11px] font-bold text-[#4F686D] dark:text-[#94B0B3]">Swipe cards →</span>
              <Link
                to="/portfolio"
                className="text-xs sm:text-sm font-extrabold text-[#0F4C5C] dark:text-[#4FD1C5] hover:underline flex items-center gap-1.5 shrink-0"
              >
                <span>Explore All {PORTFOLIO_PROJECTS.length} Case Studies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-1 md:grid-cols-2 sm:gap-8">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="w-[84vw] max-w-[330px] shrink-0 snap-center sm:w-auto sm:max-w-none card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5]/40 flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="badge badge-primary">
                      {project.category}
                    </span>
                    <span className="text-xs font-bold text-[#4F686D] dark:text-[#94B0B3]">{project.industry}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-[#0A1E22] dark:text-white font-heading group-hover:text-[#0F4C5C] dark:group-hover:text-[#4FD1C5] transition-colors">{project.title}</h3>
                  <p className="text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">{project.shortDesc}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-stone-100 dark:bg-[#0B1F24] border border-stone-200 dark:border-[#1B3B44]">
                  {project.metrics.slice(0, 2).map((m, idx) => (
                    <div key={idx}>
                      <span className="text-xl sm:text-2xl font-black text-[#0F4C5C] dark:text-[#4FD1C5] font-heading block">{m.value}</span>
                      <span className="text-[10px] sm:text-[11px] text-[#4F686D] dark:text-[#94B0B3] block font-bold">{m.label}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/portfolio/${project.slug}`}
                  className="w-full py-3 px-4 rounded-xl bg-stone-100 dark:bg-[#0B1F24] hover:bg-stone-200 dark:hover:bg-[#16363F] text-[#0A1E22] dark:text-white text-xs font-bold transition-all flex items-center justify-between border border-stone-200 dark:border-[#1B3B44]"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-4 h-4 text-[#0F4C5C] dark:text-[#4FD1C5]" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. AGILE METHODOLOGY */}
      <section className="py-10 sm:py-24 md:py-28 relative">
        <div className="container-custom">
          <div className="text-center space-y-2.5 sm:space-y-4 max-w-3xl mx-auto mb-6 sm:mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border border-[#0F4C5C]/40 dark:border-[#4FD1C5]/40 bg-teal-500/15 text-[#0F4C5C] dark:text-[#4FD1C5] text-[10px] sm:text-xs font-extrabold uppercase tracking-widest backdrop-blur-md shadow-[0_0_15px_rgba(79,209,197,0.2)]">
              <span className="w-2 h-2 rounded-full bg-[#0F4C5C] dark:bg-[#4FD1C5] shadow-[0_0_8px_#4FD1C5]" />
              OUR AGILE PROCESS
            </span>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#0A1E22] dark:text-white font-heading">
              From Discovery to 95+ Speed Deployment
            </h2>
            <span className="sm:hidden text-[11px] font-bold text-[#4F686D] dark:text-[#94B0B3] block">Swipe steps →</span>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
            {[
              { step: '01', title: 'Data Audit & Specs', desc: 'Requirements scoping, database schema mapping, and wireframe approval.' },
              { step: '02', title: 'Luxury UI/UX Blueprint', desc: 'Custom glassmorphism design system in Figma with zero templates.' },
              { step: '03', title: 'Next.js & BI Build', desc: 'TypeScript code, Power BI DAX modeling, and automated backend APIs.' },
              { step: '04', title: 'Launch & Growth', desc: '95+ speed score deployment, analytics tracking, and continuous scaling.' }
            ].map((item, idx) => (
              <div key={idx} className="w-[76vw] max-w-[280px] shrink-0 snap-center sm:w-auto sm:max-w-none card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5]/40 space-y-3">
                <span className="text-3xl sm:text-4xl font-black text-[#0F4C5C] dark:text-[#4FD1C5] font-heading block">{item.step}</span>
                <h4 className="text-base sm:text-lg font-black text-[#0A1E22] dark:text-white font-heading">{item.title}</h4>
                <p className="text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INDUSTRIES SERVED */}
      <section className="py-10 sm:py-24 relative">
        <div className="container-custom">
          <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto mb-6 sm:mb-16">
            <h2 className="text-2xl sm:text-4xl font-black text-[#0A1E22] dark:text-white font-heading">
              Built for High-Growth Verticals
            </h2>
          </div>

          {/* Mobile Compact Pill Chips */}
          <div className="flex sm:hidden flex-wrap justify-center gap-2">
            {INDUSTRIES_SERVED.map((ind) => (
              <span
                key={ind.name}
                className="px-3.5 py-2 rounded-full bg-white/95 dark:bg-[#102930]/95 border border-stone-200 dark:border-[#1B3B44] text-xs font-extrabold text-[#0A1E22] dark:text-[#F9F7F2] shadow-sm"
              >
                {ind.name}
              </span>
            ))}
          </div>

          {/* Tablet & Desktop Full Vertical Cards */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {INDUSTRIES_SERVED.map((ind) => (
              <div key={ind.name} className="card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5]/40">
                <h4 className="text-base sm:text-lg font-black text-[#0A1E22] dark:text-white font-heading mb-2">{ind.name}</h4>
                <p className="text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed font-semibold">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <section className="py-10 sm:py-24 md:py-28 relative">
        <div className="container-custom">
          <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto mb-6 sm:mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border border-teal-500/40 bg-teal-500/15 text-[#8B6B2E] dark:text-[#F3E5C3] text-[10px] sm:text-xs font-extrabold uppercase tracking-widest backdrop-blur-md shadow-[0_0_15px_rgba(243,229,195,0.2)]">
              <span className="w-2 h-2 rounded-full bg-[#8B6B2E] dark:bg-[#F3E5C3] shadow-[0_0_8px_#E2C98A]" />
              CLIENT FEEDBACK
            </span>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#0A1E22] dark:text-white font-heading">
              What Founders & Executives Say
            </h2>
          </div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section className="py-10 sm:py-24 relative">
        <div className="container-custom max-w-4xl">
          <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto mb-6 sm:mb-16">
            <h2 className="text-2xl sm:text-4xl font-black text-[#0A1E22] dark:text-white font-heading">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {FAQ_ITEMS.map((faq, idx) => (
              <div key={idx} className="card bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] overflow-hidden !p-0">
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full p-4 sm:p-6 text-left flex items-center justify-between font-black text-[#0A1E22] dark:text-white text-xs sm:text-sm font-heading"
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-[#0F4C5C] dark:text-[#4FD1C5] shrink-0 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === idx && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs text-[#1D353A] dark:text-[#E3E8E6] leading-relaxed border-t border-stone-200 dark:border-[#1B3B44]/60 pt-4 font-semibold">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL LEAD GEN CTA BANNER */}
      <section className="py-10 sm:py-20 relative">
        <div className="container-custom">
          <div className="card bg-white dark:bg-[#102930] p-6 sm:p-16 border border-stone-200 dark:border-[#1B3B44] text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#0A1E22] dark:text-white font-heading mb-4 max-w-3xl mx-auto">
              Ready to Build Your Enterprise Digital Asset?
            </h2>
            <p className="text-xs sm:text-sm text-[#1D353A] dark:text-[#E3E8E6] font-semibold mb-8 max-w-2xl mx-auto">
              Schedule an executive scoping call with Nabeela. We will audit your current site, review data sources, and provide a fixed quote estimate.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link to="/book" className="btn-primary w-full sm:w-auto">
                <span>Book 30-Min Strategy Call</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="btn-outline w-full sm:w-auto">
                <span>Submit RFP / Inquiry</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
