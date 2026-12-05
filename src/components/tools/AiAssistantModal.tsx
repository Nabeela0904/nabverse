import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Send, User, ArrowUpRight, RotateCcw } from 'lucide-react';
import { useCurrency } from '../../context/CurrencyContext';
import { generateNabAiReply, AiReply } from '../../utils/nabAiEngine';

interface ChatMessage {
  sender: 'bot' | 'user';
  text?: string;
  reply?: AiReply;
}

/**
 * Bespoke luxury architectural crest icon for Nab AI Executive Concierge.
 */
const NabAiIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer Precision Octagon Frame */}
    <path
      d="M8.2 2.5H15.8L21.5 8.2V15.8L15.8 21.5H8.2L2.5 15.8V8.2L8.2 2.5Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    {/* Inner Neural Compass Star */}
    <path
      d="M12 5.6L13.55 10.45L18.4 12L13.55 13.55L12 18.4L10.45 13.55L5.6 12L10.45 10.45L12 5.6Z"
      fill="currentColor"
    />
    {/* Corner Telemetry Nodes */}
    <circle cx="12" cy="2.5" r="1.1" fill="currentColor" />
    <circle cx="21.5" cy="12" r="1.1" fill="currentColor" />
    <circle cx="12" cy="21.5" r="1.1" fill="currentColor" />
    <circle cx="2.5" cy="12" r="1.1" fill="currentColor" />
  </svg>
);

const INITIAL_SUGGESTIONS = [
  'Pricing & packages',
  'Power BI & SQL solutions',
  'View client case studies',
  'Delivery timeline',
  'Book scoping call',
];

export const AiAssistantModal: React.FC = () => {
  const { formatPrice, currency } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);

  const createWelcomeMessage = (): ChatMessage => ({
    sender: 'bot',
    reply: {
      title: 'NabVerse Executive AI Concierge',
      paragraphs: [
        'Welcome to NabVerse. I am trained across all 18 engineering, Power BI, SQL, and AI automation practices—with live pricing in your selected currency.',
        'Ask anything below or select a quick topic to begin:',
      ],
      followUps: INITIAL_SUGGESTIONS.slice(0, 4),
    },
  });

  const [messages, setMessages] = useState<ChatMessage[]>([createWelcomeMessage()]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const submitQuery = (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed || isTyping) return;

    setMessages((prev) => [...prev, { sender: 'user', text: trimmed }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateNabAiReply(trimmed, { formatPrice, currency });
      setMessages((prev) => [...prev, { sender: 'bot', reply }]);
      setIsTyping(false);
    }, 450);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    submitQuery(input);
  };

  const handleReset = () => {
    setMessages([createWelcomeMessage()]);
    setIsTyping(false);
    setInput('');
  };

  return (
    <>
      {/* Floating Executive AI Launcher Button */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open Nab AI Executive Concierge"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 px-3.5 py-3 sm:px-5 sm:py-3.5 rounded-full bg-gradient-to-r from-[#4FD1C5] via-[#2DD4BF] to-[#F3E5C3] text-[#061417] shadow-2xl shadow-teal-500/40 hover:scale-105 transition-all flex items-center gap-2 sm:gap-2.5 font-extrabold text-xs sm:text-sm border border-[#F3E5C3]/70 group"
      >
        <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#061417]/10">
          <NabAiIcon className="w-5 h-5 text-[#061417] group-hover:rotate-45 transition-transform duration-500" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#061417] ring-2 ring-[#4FD1C5]" />
        </span>
        <span className="hidden sm:inline tracking-wide font-heading">Ask Nab AI</span>
      </button>

      {/* Modal Chat Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:justify-center p-3 sm:p-4 bg-[#040E10]/75 backdrop-blur-md">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Nab AI Executive Concierge Modal"
            className="w-full sm:w-[460px] h-[580px] max-h-[88vh] bg-white dark:bg-[#102930] rounded-3xl border border-stone-200 dark:border-[#1B3B44] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 bg-white dark:bg-[#0B1F24] border-b border-stone-200 dark:border-[#1B3B44] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-[#4FD1C5]/20 to-[#F3E5C3]/20 border border-[#0F4C5C]/30 dark:border-[#4FD1C5]/40 text-[#0F4C5C] dark:text-[#4FD1C5]">
                  <NabAiIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-[#0A1E22] dark:text-white font-heading flex items-center gap-1.5">
                    Nab AI Executive Concierge
                  </h4>
                  <span className="text-[11px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse inline-block" />
                    Trained Specialist · {currency} Pricing Active
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleReset}
                  title="Reset Conversation"
                  aria-label="Reset Conversation"
                  className="p-1.5 rounded-lg bg-stone-100 dark:bg-[#16363F] text-[#4F686D] dark:text-[#94B0B3] hover:text-[#0A1E22] dark:hover:text-white transition-colors"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI Chat Assistant"
                  className="p-1.5 rounded-lg bg-stone-100 dark:bg-[#16363F] text-[#4F686D] dark:text-[#94B0B3] hover:text-[#0A1E22] dark:hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.sender === 'bot' && (
                    <div className="p-1.5 rounded-lg bg-teal-500/10 border border-[#0F4C5C]/20 dark:border-[#4FD1C5]/30 text-[#0F4C5C] dark:text-[#4FD1C5] shrink-0 mt-0.5">
                      <NabAiIcon className="w-4 h-4" />
                    </div>
                  )}

                  {m.sender === 'user' ? (
                    <div className="max-w-[80%] p-3 rounded-2xl bg-teal-800 dark:bg-[#4FD1C5] text-white dark:text-[#061417] font-semibold rounded-tr-none shadow-sm">
                      {m.text}
                    </div>
                  ) : (
                    <div className="max-w-[85%] p-3.5 rounded-2xl bg-stone-100 dark:bg-[#0B1F24] border border-stone-200 dark:border-[#1B3B44] text-[#1D353A] dark:text-[#E3E8E6] rounded-tl-none space-y-2.5 shadow-sm">
                      {m.reply?.title && (
                        <div className="font-black text-[13px] text-[#0F4C5C] dark:text-[#F3E5C3] font-heading">
                          {m.reply.title}
                        </div>
                      )}

                      {m.reply?.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="leading-relaxed font-medium text-[#1D353A] dark:text-[#E3E8E6]">
                          {p}
                        </p>
                      ))}

                      {m.reply?.bullets && m.reply.bullets.length > 0 && (
                        <ul className="space-y-1.5 pt-1 border-t border-stone-200 dark:border-[#1B3B44]">
                          {m.reply.bullets.map((b, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-1.5 leading-snug text-[#1D353A] dark:text-[#CBDADB]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0F4C5C] dark:bg-[#4FD1C5] shrink-0 mt-1.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {m.reply?.actions && m.reply.actions.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1.5">
                          {m.reply.actions.map((act, aIdx) =>
                            act.external ? (
                              <a
                                key={aIdx}
                                href={act.to}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-800 dark:bg-[#4FD1C5] text-white dark:text-[#061417] font-bold text-[11px] hover:opacity-90 transition-opacity"
                              >
                                <span>{act.label}</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </a>
                            ) : (
                              <Link
                                key={aIdx}
                                to={act.to}
                                onClick={() => setIsOpen(false)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-800 dark:bg-[#4FD1C5] text-white dark:text-[#061417] font-bold text-[11px] hover:opacity-90 transition-opacity"
                              >
                                <span>{act.label}</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            )
                          )}
                        </div>
                      )}

                      {m.reply?.followUps && m.reply.followUps.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1.5 border-t border-stone-200/80 dark:border-[#1B3B44]/80">
                          {m.reply.followUps.map((f, fIdx) => (
                            <button
                              key={fIdx}
                              type="button"
                              onClick={() => submitQuery(f)}
                              className="px-2.5 py-1 rounded-full bg-white dark:bg-[#102930] border border-stone-300 dark:border-[#1B3B44] text-[10px] font-bold text-[#0F4C5C] dark:text-[#4FD1C5] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5] transition-colors"
                            >
                              {f}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {m.sender === 'user' && (
                    <div className="p-1.5 rounded-lg bg-teal-500/10 text-[#8B6B2E] dark:text-[#F3E5C3] shrink-0 mt-0.5">
                      <User className="w-4 h-4" aria-hidden="true" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-[#4F686D] dark:text-[#94B0B3] italic text-xs pl-1">
                  <NabAiIcon className="w-4 h-4 animate-spin text-[#0F4C5C] dark:text-[#4FD1C5]" />
                  <span>Nab AI is analyzing your request...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Bar */}
            <div className="px-3 py-2 bg-stone-50 dark:bg-[#08191D] border-t border-stone-200 dark:border-[#1B3B44] flex gap-1.5 overflow-x-auto">
              {INITIAL_SUGGESTIONS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => submitQuery(chip)}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-white dark:bg-[#102930] border border-stone-200 dark:border-[#1B3B44] text-[10px] font-bold text-[#1D353A] dark:text-[#CBDADB] hover:text-[#0F4C5C] dark:hover:text-[#4FD1C5] hover:border-[#0F4C5C] dark:hover:border-[#4FD1C5] transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 bg-white dark:bg-[#0B1F24] border-t border-stone-200 dark:border-[#1B3B44] flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Power BI, Next.js, timelines, or pricing..."
                aria-label="Type your message to Nab AI"
                className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-[#0B1F24] text-[#0A1E22] dark:text-white border border-stone-300 dark:border-[#1B3B44] placeholder:text-stone-500 dark:placeholder:text-stone-400 text-xs focus:outline-none focus:border-[#0F4C5C] dark:focus:border-[#4FD1C5]"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={isTyping}
                className="p-2.5 rounded-xl bg-teal-800 dark:bg-[#4FD1C5] hover:bg-teal-700 dark:hover:bg-teal-300 text-white dark:text-[#061417] font-bold disabled:opacity-50 transition-colors"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
