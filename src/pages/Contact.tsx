import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2, MessageCircle, Clock, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sendSubmissionToNabverse, buildMailtoFallbackUrl } from '../utils/emailService';

const SERVICE_LABELS: Record<string, string> = {
  'custom-website': 'Custom Website Development',
  'web-app': 'Web Application / SaaS',
  'power-bi': 'Power BI & Data Solutions',
  'excel-auto': 'Excel Dashboard Automation',
  'ai-auto': 'AI Integrations & Automation',
  'consulting': 'Technical Consulting',
};

const CONTACT_WEB3FORMS_KEY = '8dc1c8ea-9765-4446-9453-5a73bda26924';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'custom-website',
    budget: '$2,500 - $5,000',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const buildFields = () => ({
    form_type: 'Studio Contact Inquiry',
    phone: formData.phone || 'Not provided',
    company: formData.company || 'Not provided',
    service: SERVICE_LABELS[formData.service] || formData.service,
    budget: formData.budget,
    message: formData.message || 'Not provided',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setSubmitting(true);
    setSubmitError(null);

    const subject = `New Studio Inquiry from ${formData.name} (${formData.budget})`;
    const result = await sendSubmissionToNabverse({
      accessKey: CONTACT_WEB3FORMS_KEY,
      fromName: 'NabVerse Studio Contact',
      subject,
      senderName: formData.name,
      senderEmail: formData.email,
      fields: buildFields(),
    });

    setSubmitting(false);

    if (result.ok) {
      setSubmitted(true);
      confetti({ particleCount: 70, spread: 80, origin: { y: 0.7 } });
    } else {
      setSubmitError(result.errorMessage || 'Failed to send inquiry.');
    }
  };

  return (
    <div className="container-custom pt-28 sm:pt-36 md:pt-44 pb-16 sm:pb-24 space-y-10 sm:space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#0F4C5C]/40 dark:border-[#4FD1C5]/40 bg-teal-500/15 text-[#0F4C5C] dark:text-[#4FD1C5] text-xs font-extrabold uppercase tracking-widest backdrop-blur-md shadow-[0_0_15px_rgba(79,209,197,0.2)]">
          <span className="w-2 h-2 rounded-full bg-[#0F4C5C] dark:bg-[#4FD1C5] shadow-[0_0_8px_#4FD1C5]" />
          DIRECT STUDIO ACCESS
        </span>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0A1E22] dark:text-white font-heading leading-tight pt-2">
          Let’s Build Something Exceptional
        </h1>
        <p className="text-base text-[#1D353A] dark:text-[#E3E8E6] font-semibold pt-2">
          Have a project in mind or need executive technical advisory? Fill out the form below or chat directly on WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info Sidebar */}
        <div className="space-y-6">
          <div className="card bg-white dark:bg-[#102930] rounded-3xl p-8 border border-stone-200 dark:border-[#1B3B44] space-y-6">
            <h3 className="text-xl font-black text-[#0A1E22] dark:text-white font-heading">Studio Direct Info</h3>
            
            <div className="space-y-5 text-xs">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-teal-500/10 text-[#0F4C5C] dark:text-[#4FD1C5] shrink-0 border border-[#0F4C5C]/30 dark:border-[#4FD1C5]/30">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[#4F686D] dark:text-[#94B0B3] font-bold block">Executive Email</span>
                  <a href="mailto:nabverse8@gmail.com" className="text-[#0A1E22] dark:text-white font-black hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] text-sm">nabverse8@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-teal-500/10 text-[#8B6B2E] dark:text-[#F3E5C3] shrink-0 border border-teal-500/30">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[#4F686D] dark:text-[#94B0B3] font-bold block">Direct Line</span>
                  <a href="tel:+918838811746" className="text-[#0A1E22] dark:text-white font-black hover:text-[#8B6B2E] dark:hover:text-[#F3E5C3] text-sm">+91 8838811746</a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-[#34D399] shrink-0 border border-emerald-500/30">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[#4F686D] dark:text-[#94B0B3] font-bold block">WhatsApp Direct Chat</span>
                  <a href="https://wa.me/918838811746" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-[#34D399] font-black hover:underline text-sm">
                    Start Instant WhatsApp Chat →
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="card bg-white dark:bg-[#102930] rounded-3xl p-6 border border-emerald-500/40 bg-emerald-500/10 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-[#34D399] font-black">
              <Clock className="w-4 h-4" /> SLA Response Time SLA
            </div>
            <p className="text-[#1D353A] dark:text-[#E3E8E6] font-bold">We guarantee an initial response and project feasibility review within 2 hours during business hours.</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          {submitted ? (
            <div className="card bg-white dark:bg-[#102930] rounded-3xl p-6 sm:p-12 text-center border border-emerald-500/40 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-[#34D399] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#0A1E22] dark:text-white font-heading">Inquiry Received Successfully!</h3>
              <p className="text-sm text-[#1D353A] dark:text-[#E3E8E6] font-semibold max-w-md mx-auto">
                Thank you, {formData.name}. Your inquiry has been sent directly to <strong className="text-[#0A1E22] dark:text-white">nabverse8@gmail.com</strong>—our senior architects will review your specs and respond within 2 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    company: '',
                    service: 'custom-website',
                    budget: '$2,500 - $5,000',
                    message: ''
                  });
                }}
                className="btn-outline !py-2.5 !px-5 text-xs"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card bg-white dark:bg-[#102930] rounded-3xl p-5 sm:p-8 md:p-10 border border-stone-200 dark:border-[#1B3B44] space-y-6">
              <h3 className="text-2xl font-black text-[#0A1E22] dark:text-white font-heading">Submit Project Specification</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-extrabold text-[#1D353A] dark:text-[#E3E8E6] block mb-1.5 font-heading">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1F24] text-[#0A1E22] dark:text-white border border-stone-300 dark:border-[#1B3B44] placeholder:text-stone-500 dark:placeholder:text-stone-400 font-bold text-xs focus:outline-none focus:border-[#0F4C5C] dark:focus:border-[#4FD1C5]"
                  />
                </div>

                <div>
                  <label className="text-xs font-extrabold text-[#1D353A] dark:text-[#E3E8E6] block mb-1.5 font-heading">Business Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1F24] text-[#0A1E22] dark:text-white border border-stone-300 dark:border-[#1B3B44] placeholder:text-stone-500 dark:placeholder:text-stone-400 font-bold text-xs focus:outline-none focus:border-[#0F4C5C] dark:focus:border-[#4FD1C5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-extrabold text-[#1D353A] dark:text-[#E3E8E6] block mb-1.5 font-heading">Phone / WhatsApp</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 8838811746"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1F24] text-[#0A1E22] dark:text-white border border-stone-300 dark:border-[#1B3B44] placeholder:text-stone-500 dark:placeholder:text-stone-400 font-bold text-xs focus:outline-none focus:border-[#0F4C5C] dark:focus:border-[#4FD1C5]"
                  />
                </div>

                <div>
                  <label className="text-xs font-extrabold text-[#1D353A] dark:text-[#E3E8E6] block mb-1.5 font-heading">Company / Brand Name</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Aegis Global"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1F24] text-[#0A1E22] dark:text-white border border-stone-300 dark:border-[#1B3B44] placeholder:text-stone-500 dark:placeholder:text-stone-400 font-bold text-xs focus:outline-none focus:border-[#0F4C5C] dark:focus:border-[#4FD1C5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-extrabold text-[#1D353A] dark:text-[#E3E8E6] block mb-1.5 font-heading">Service Practice Required</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1F24] text-[#0A1E22] dark:text-white border border-stone-300 dark:border-[#1B3B44] font-bold text-xs focus:outline-none focus:border-[#0F4C5C] dark:focus:border-[#4FD1C5]"
                  >
                    <option value="custom-website">Custom Website Development</option>
                    <option value="web-app">Web Application / SaaS</option>
                    <option value="power-bi">Power BI & Data Solutions</option>
                    <option value="excel-auto">Excel Dashboard Automation</option>
                    <option value="ai-auto">AI Integrations & Automation</option>
                    <option value="consulting">Technical Consulting</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-extrabold text-[#1D353A] dark:text-[#E3E8E6] block mb-1.5 font-heading">Target Budget Range</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1F24] text-[#0A1E22] dark:text-white border border-stone-300 dark:border-[#1B3B44] font-bold text-xs focus:outline-none focus:border-[#0F4C5C] dark:focus:border-[#4FD1C5]"
                  >
                    <option value="$1,000 - $2,500">$1,000 - $2,500</option>
                    <option value="$2,500 - $5,000">$2,500 - $5,000</option>
                    <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                    <option value="$10,000+">$10,000+ Enterprise</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-extrabold text-[#1D353A] dark:text-[#E3E8E6] block mb-1.5 font-heading">Project Details & Requirements</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your project goals, timelines, and target metrics..."
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0B1F24] text-[#0A1E22] dark:text-white border border-stone-300 dark:border-[#1B3B44] placeholder:text-stone-500 dark:placeholder:text-stone-400 font-bold text-xs focus:outline-none focus:border-[#0F4C5C] dark:focus:border-[#4FD1C5]"
                />
              </div>

              {submitError && (
                <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/40 text-xs text-orange-700 dark:text-orange-300 space-y-2">
                  <div className="flex items-center gap-2 font-bold">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                  <a
                    href={buildMailtoFallbackUrl(`New Studio Inquiry from ${formData.name}`, {
                      name: formData.name,
                      email: formData.email,
                      ...buildFields(),
                    })}
                    className="inline-block underline font-extrabold hover:opacity-80"
                  >
                    Open in your email app to send directly to nabverse8@gmail.com →
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending to nabverse8@gmail.com...' : 'Submit Inquiry for Review'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
