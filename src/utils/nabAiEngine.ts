import { SERVICES_DATA, ServiceItem } from '../data/servicesData';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { PRICING_TIERS, INDUSTRIES_SERVED, FAQ_ITEMS } from '../data/generalData';
import { CurrencyCode } from '../context/CurrencyContext';

export interface AiActionLink {
  label: string;
  to: string;
  external?: boolean;
}

export interface AiReply {
  title?: string;
  paragraphs: string[];
  bullets?: string[];
  actions?: AiActionLink[];
  followUps?: string[];
}

interface QueryContext {
  formatPrice: (usd: number) => string;
  currency: CurrencyCode;
}

function formatTierPrice(
  tier: (typeof PRICING_TIERS)[number],
  { formatPrice, currency }: QueryContext
): string {
  if (currency === 'INR' && tier.priceInr) {
    return `₹${tier.priceInr.toLocaleString('en-IN')}`;
  }
  return formatPrice(tier.price);
}

function formatServiceSummary(service: ServiceItem, ctx: QueryContext): AiReply {
  return {
    title: service.title,
    paragraphs: [
      `${service.tagline}`,
      `Starting investment: ${ctx.formatPrice(service.priceStarting)}. Built with ${service.techStack.slice(0, 4).join(', ')}.`,
    ],
    bullets: [
      ...service.benefits.slice(0, 3),
      `Proven Impact (${service.caseStudyPreview.title}): ${service.caseStudyPreview.resultMetric}`,
    ],
    actions: [
      { label: 'View Service Blueprint', to: `/services/${service.slug}` },
      { label: 'Book Scoping Call', to: '/book' },
    ],
    followUps: ['What is the timeline?', 'Show pricing packages', 'See case studies'],
  };
}

const SERVICE_KEYWORDS: Array<{ slug: string; keywords: string[] }> = [
  { slug: 'power-bi-dashboard-development', keywords: ['power bi', 'powerbi', 'dax', 'pbix', 'power query'] },
  { slug: 'excel-dashboard-automation', keywords: ['excel', 'spreadsheet', 'vba', 'macro', 'xlsm'] },
  { slug: 'sql-data-solutions', keywords: ['sql', 'database', 'postgres', 'postgresql', 'mysql', 'etl', 'query optimization'] },
  { slug: 'business-intelligence', keywords: ['business intelligence', 'data warehouse', 'star schema', 'bi architecture', 'snowflake', 'bigquery'] },
  { slug: 'dashboard-development', keywords: ['dashboard', 'kpi', 'executive portal', 'recharts'] },
  { slug: 'data-analytics', keywords: ['data analytics', 'analytics', 'insights', 'churn', 'cohort', 'forecasting'] },
  { slug: 'e-commerce-development', keywords: ['ecommerce', 'e-commerce', 'shopify', 'storefront', 'checkout', 'online store', 'shop'] },
  { slug: 'landing-pages', keywords: ['landing page', 'ad campaign', 'roas', 'funnel'] },
  { slug: 'website-redesign', keywords: ['redesign', 'overhaul', 'outdated', 'legacy', 'modernize'] },
  { slug: 'website-performance-optimization', keywords: ['speed', 'slow', 'lighthouse', 'core web vitals', 'lcp', 'performance'] },
  { slug: 'website-maintenance', keywords: ['maintenance', 'retainer', 'support', 'backup', 'security', 'uptime'] },
  { slug: 'seo-optimization', keywords: ['seo', 'google ranking', 'schema', 'organic traffic', 'search console'] },
  { slug: 'ui-ux-design', keywords: ['ui/ux', 'ui ux', 'figma', 'prototype', 'design system', 'wireframe'] },
  { slug: 'ai-integrations', keywords: ['ai', 'chatbot', 'llm', 'openai', 'gpt', 'gemini', 'rag', 'agent'] },
  { slug: 'business-automation', keywords: ['automation', 'automate', 'zapier', 'make.com', 'workflow', 'crm sync'] },
  { slug: 'technical-consulting', keywords: ['cto', 'consulting', 'advisory', 'code audit', 'architecture'] },
  { slug: 'web-applications', keywords: ['web app', 'web application', 'saas', 'portal', 'full stack', 'full-stack'] },
  { slug: 'custom-website-development', keywords: ['website', 'web development', 'next.js', 'nextjs', 'react', 'custom site'] },
];

/**
 * Generates an executive, NabVerse-grounded assistant response using live catalog,
 * portfolio, pricing, and multi-currency formatting context.
 */
export function generateNabAiReply(rawInput: string, ctx: QueryContext): AiReply {
  const q = rawInput.trim().toLowerCase();

  // 1. Greetings
  if (/^(hi|hello|hey|greetings|salam|assalam|good\s*(morning|afternoon|evening))\b/.test(q)) {
    return {
      title: 'Welcome to NabVerse Executive Concierge',
      paragraphs: [
        'I am Nab AI, trained on NabVerse’s full engineering, Business Intelligence, and AI automation architecture.',
        'Whether you are scoping a custom Next.js web application, an executive Power BI suite, or workflow automation, I can provide exact pricing, timelines, and case study benchmarks.',
      ],
      bullets: [
        'Web Engineering: Custom Next.js platforms, SaaS portals & headless e-commerce (95+ Lighthouse guarantee)',
        'Data & BI: Power BI DAX suites, SQL data warehouses & 1-click Excel automation',
        'AI & Growth: Custom RAG chatbots, Make/Zapier automation & technical SEO',
      ],
      actions: [
        { label: 'Explore All 18 Services', to: '/services' },
        { label: 'Book 1-on-1 Call', to: '/book' },
      ],
      followUps: ['Pricing & packages', 'Power BI & SQL solutions', 'View client case studies'],
    };
  }

  // 2. Gratitude / Closing
  if (/^(thanks|thank you|thx|appreciate|great|awesome|perfect)\b/.test(q)) {
    return {
      title: 'Always Happy to Assist',
      paragraphs: [
        'Whenever you are ready to move forward, our engineering & BI leadership team responds within 2 hours.',
        'You can generate a live itemized spec in our Tools Hub or book a complimentary 30-minute scoping session directly with Nabeela.',
      ],
      actions: [
        { label: 'Book Scoping Session', to: '/book' },
        { label: 'Open Interactive Calculators', to: '/tools' },
      ],
    };
  }

  // 3. Direct Booking / Contact / WhatsApp / Email
  if (/(book|schedule|call|consult|meeting|contact|hire|whatsapp|email|phone|reach)/.test(q)) {
    return {
      title: 'Schedule Your Executive Scoping Session',
      paragraphs: [
        'You can book a complimentary 30-minute technical roadmap & architecture call directly with Nabeela and our lead solution architects.',
        'Our executive team maintains an SLA response time of under 2 hours.',
      ],
      bullets: [
        'Direct Email: nabverse8@gmail.com',
        'WhatsApp / Direct Line: +91 8838811746',
        'Includes instant Google Calendar & Apple/Outlook (.ics) scheduling',
      ],
      actions: [
        { label: 'Book 1-on-1 Consultation', to: '/book' },
        { label: 'Open Contact Form', to: '/contact' },
        { label: 'WhatsApp Direct', to: 'https://wa.me/918838811746', external: true },
      ],
      followUps: ['What happens on the scoping call?', 'Show fixed pricing packages'],
    };
  }

  // 4. Pricing, Quotes, Cost, Investment, Currency
  if (/(price|pricing|cost|quote|budget|package|packages|tier|how much|invest|inr|usd|aed|sar|eur|gbp)/.test(q)) {
    const tierBullets = PRICING_TIERS.map(
      (t) => `${t.name}: ${formatTierPrice(t, ctx)} (${t.period === '/month' ? 'monthly retainer' : 'one-time fixed investment'})`
    );

    return {
      title: `Transparent Fixed-Investment Pricing (${ctx.currency})`,
      paragraphs: [
        'Every NabVerse package includes 100% source code ownership, 95+ Lighthouse speed compliance, responsive UX, and 15-day post-launch support.',
      ],
      bullets: tierBullets,
      actions: [
        { label: 'Compare All Packages', to: '/pricing' },
        { label: 'Website Cost Calculator', to: '/tools' },
        { label: 'Book Scoping Call', to: '/book' },
      ],
      followUps: ['Estimate a BI dashboard cost', 'What is included in Enterprise Web?', 'How long does delivery take?'],
    };
  }

  // 5. Portfolio / Case Studies / Results / Clients
  if (/(portfolio|case stud|project|client|example|work|testimonial|review|proof|shoaib|yasatoz|treeland|attrition|inventory|ab test|a\/b)/.test(q)) {
    const matchedProject = PORTFOLIO_PROJECTS.find(
      (p) =>
        q.includes(p.clientName.toLowerCase()) ||
        p.title.toLowerCase().split(' ').some((w) => w.length > 4 && q.includes(w))
    );

    if (matchedProject) {
      return {
        title: matchedProject.title,
        paragraphs: [
          `${matchedProject.tagline}`,
          `Outcome: ${matchedProject.result}`,
        ],
        bullets: [
          ...matchedProject.metrics.map((m) => `${m.label}: ${m.value}`),
          `Stack: ${matchedProject.techStack.join(', ')}`,
        ],
        actions: [
          { label: 'Read Full Case Study', to: `/portfolio/${matchedProject.slug}` },
          { label: 'View All Projects', to: '/portfolio' },
        ],
        followUps: ['Book a similar project', 'Show pricing packages'],
      };
    }

    return {
      title: 'Proven Client Outcomes & Case Studies',
      paragraphs: [
        'NabVerse combines luxury frontend engineering with empirical data science across 8 featured case studies:',
      ],
      bullets: [
        'YasAtoZ E-Commerce Portal: +280% mobile sales lift & 99/100 Lighthouse score',
        'TreeLand Nursery Web Portal: +245% quote inquiries & -42% bounce rate',
        'A/B Testing Experimentation Platform: +38.4% checkout conversion lift (99.2% confidence)',
        'Supply Chain & Inventory Engine: $320,000 working capital unlocked & 94% fewer stockouts',
        'HR Employee Attrition Predictive Suite: -32% turnover & $450,000+ saved',
      ],
      actions: [
        { label: 'Explore Full Portfolio', to: '/portfolio' },
        { label: 'Try Live BI Sandbox', to: '/tools' },
      ],
      followUps: ['Tell me about the BI projects', 'How do we start a project?'],
    };
  }

  // 6. About / Founder / Nabeela / Company / Stack / Process
  if (/(founder|nabeela|about|who are you|nabverse|company|story|team|process|methodology|agile|tech stack|technology)/.test(q)) {
    return {
      title: 'About NabVerse & Founder Nabeela',
      paragraphs: [
        'Founded by Nabeela (Founder & Innovation Architect) in 2020, NabVerse is a luxury technology studio and BI consultancy built on the philosophy: "Think Bigger. Build Better."',
        'Unlike traditional agencies that stop at aesthetics, we unify Silicon Valley Next.js engineering, enterprise Power BI & SQL architecture, and AI automation to drive measurable ROI (3.4x average client lead lift).',
      ],
      bullets: [
        '01. Audit & Specs: Requirements scoping, SQL/database mapping & KPI blueprint',
        '02. Luxury UI/UX: Custom Figma design systems with zero generic templates',
        '03. Engineering & BI: Next.js/TypeScript, Power BI DAX modeling & API pipelines',
        '04. 95+ Speed Launch: Edge deployment, analytics tracking & 15-day post-launch care',
      ],
      actions: [
        { label: 'Read Our Full Story', to: '/about' },
        { label: 'Book Strategy Call', to: '/book' },
      ],
      followUps: ['What industries do you serve?', 'Show pricing packages'],
    };
  }

  // 7. Timeline / Delivery Speed / Turnaround
  if (/(how long|timeline|duration|turnaround|delivery|fast|weeks|days|deadline)/.test(q)) {
    return {
      title: 'Project Delivery Timelines & SLA',
      paragraphs: [
        'We operate in focused agile sprints with a 99.8% on-time SLA delivery rate:',
      ],
      bullets: [
        'High-Converting Landing Pages & Excel Automation: 5 – 10 business days',
        'Custom Next.js Websites & Power BI Dashboard Suites: 2 – 4 weeks',
        'Full-Stack SaaS Applications & Enterprise Data Warehouses: 4 – 8 weeks',
        'Every launch includes 15-day post-launch support & optional 24-hour SLA retainers',
      ],
      actions: [
        { label: 'Book Scoping Call', to: '/book' },
        { label: 'Estimate Your Timeline', to: '/tools' },
      ],
      followUps: ['Show pricing packages', 'How do we get started?'],
    };
  }

  // 8. Industries Served
  if (/(industry|industries|healthcare|medical|clinic|hospital|real estate|restaurant|legal|law|education|school|finance|banking|startup)/.test(q)) {
    return {
      title: 'High-Growth Industries We Serve',
      paragraphs: [
        'NabVerse has delivered bespoke platforms and analytics suites for 150+ international clients across 8 core verticals:',
      ],
      bullets: INDUSTRIES_SERVED.slice(0, 5).map((ind) => `${ind.name}: ${ind.desc}`),
      actions: [
        { label: 'View Portfolio Case Studies', to: '/portfolio' },
        { label: 'Book Industry Consultation', to: '/book' },
      ],
      followUps: ['Do you build HIPAA-compliant portals?', 'Show pricing packages'],
    };
  }

  // 9. Tools / Calculators / Quiz / ROI
  if (/(calculator|estimate|roi|quiz|sandbox|demo|audit|tool)/.test(q)) {
    return {
      title: 'Interactive NabVerse Intelligence Tools',
      paragraphs: [
        'You can scope your investment and benchmark your ROI directly inside our interactive Tools Hub before spending a dollar:',
      ],
      bullets: [
        'Website & Web App Cost Calculator — itemized instant spec & quote',
        'Dashboard & BI Cost Estimator — configure Power BI, Excel & SQL sources',
        'Live BI Command Suite — inspect real-time Sales, HR, Finance & Inventory SQL',
        'ROI Growth Calculator & Website Speed/SEO Audit Simulator',
        '3-Step Technology Recommendation Quiz',
      ],
      actions: [
        { label: 'Launch Tools Hub', to: '/tools' },
        { label: 'Book Scoping Call', to: '/book' },
      ],
    };
  }

  // 10. Specific Service Matching across all 18 services
  for (const mapping of SERVICE_KEYWORDS) {
    if (mapping.keywords.some((kw) => q.includes(kw))) {
      const matched = SERVICES_DATA.find((s) => s.slug === mapping.slug);
      if (matched) {
        return formatServiceSummary(matched, ctx);
      }
    }
  }

  // 11. FAQ fallback check
  const matchedFaq = FAQ_ITEMS.find((f) =>
    f.question
      .toLowerCase()
      .split(' ')
      .some((word) => word.length > 5 && q.includes(word))
  );
  if (matchedFaq) {
    return {
      title: matchedFaq.question,
      paragraphs: [matchedFaq.answer],
      actions: [
        { label: 'Explore Services', to: '/services' },
        { label: 'Book Scoping Call', to: '/book' },
      ],
    };
  }

  // 12. Executive Intelligent Fallback
  return {
    title: 'NabVerse Solutions Overview',
    paragraphs: [
      'Thank you for sharing your question. NabVerse specializes in unifying high-converting software engineering with enterprise analytics across three core pillars:',
    ],
    bullets: [
      `Web Engineering: Custom Next.js sites (${ctx.formatPrice(1499)}+), SaaS web apps (${ctx.formatPrice(2999)}+), & headless e-commerce (${ctx.formatPrice(2499)}+)`,
      `Data & BI: Power BI DAX suites (${ctx.formatPrice(1199)}+), SQL data pipelines (${ctx.formatPrice(999)}+), & Excel automation (${ctx.formatPrice(699)}+)`,
      `AI & Growth: LLM/RAG chatbots (${ctx.formatPrice(1599)}+), workflow automation (${ctx.formatPrice(899)}+), & technical SEO (${ctx.formatPrice(799)}+)`,
    ],
    actions: [
      { label: 'Browse All 18 Services', to: '/services' },
      { label: 'Calculate Project Cost', to: '/tools' },
      { label: 'Book 1-on-1 Call', to: '/book' },
    ],
    followUps: ['Pricing & packages', 'Power BI & SQL solutions', 'View client case studies'],
  };
}
