'use client';

import React, { useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MessageCircle,
  X,
  Send,
  CheckCheck,
  ShieldCheck,
  Minus,
  BadgeCheck,
  Clock
} from 'lucide-react';

const WHATSAPP_NUMBER_RAW = '447480278486';

const QUICK_PROMPTS = [
  'Inquire about Retatrutide stock & UK delivery',
  'Request latest batch HPLC & COA test verification',
  'Multi-pen pricing & bulk clinical orders',
];

// Hydration-safe mounted hook
const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export default function WhatsAppFloatingWidget() {
  const isMounted = useIsMounted();
  const [isOpen, setIsOpen] = useState(true);
  const [message, setMessage] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);

  const buildWhatsAppUrl = (text: string) => {
    const defaultText =
      'Hello! I would like to inquire about SUPPLY-RETA Retatrutide.';
    const encoded = encodeURIComponent(text.trim() || defaultText);
    return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encoded}`;
  };

  const handlePromptClick = (prompt: string) => {
    setMessage(prompt);
    setSelectedPrompt(prompt);
  };

  if (!isMounted) {
    return null;
  }

  return (
    <aside
      aria-label="WhatsApp live agent chat widget"
      className="fixed bottom-4 right-3 sm:right-6 z-50 flex flex-col items-end gap-2 pointer-events-none"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="pointer-events-auto w-[calc(100vw-1.5rem)] sm:w-[360px] overflow-hidden rounded-2xl border border-emerald-500/35 bg-[#0b141a] shadow-2xl shadow-black/85 backdrop-blur-xl text-slate-100 flex flex-col"
            style={{ maxHeight: 'calc(100vh - 5rem)' }}
          >
            {/* Header */}
            <div className="bg-[#1f2c34] px-4 py-3 flex items-center justify-between border-b border-[#2a3942] shrink-0">
              <div className="flex items-center gap-3">
                {/* Agent Avatar */}
                <div className="relative">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-500 to-emerald-400 p-0.5 shadow-md flex items-center justify-center">
                    <div className="h-full w-full rounded-full bg-[#111b21] flex items-center justify-center text-emerald-300 font-bold text-xs tracking-wider">
                      SR
                    </div>
                  </div>
                  {/* Glowing Pulse Online Dot */}
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-[#1f2c34]" />
                  </span>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-mono tracking-wider text-emerald-400 font-bold uppercase">
                      SUPPLY-RETA
                    </span>
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[9.5px] font-semibold text-emerald-300">
                      <BadgeCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>Official</span>
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-white tracking-tight leading-tight">
                    Supply Reta Support
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium mt-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Live Agent Online &bull; UK &amp; EU</span>
                  </div>
                </div>
              </div>

              {/* Window controls */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimize live chat"
                  title="Minimize"
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-[#2a3942] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close live chat"
                  title="Close"
                  className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-[#2a3942] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#0b141a] bg-[radial-gradient(#1f2c34_1px,transparent_1px)] [background-size:16px_16px]">
              {/* Date stamp */}
              <div className="text-center my-1">
                <span className="bg-[#182229] border border-[#2a3942]/60 text-slate-300 text-[10px] font-mono px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Today &bull; Live Support</span>
                </span>
              </div>

              {/* Agent Message Bubble */}
              <div className="flex items-start gap-2 max-w-[92%]">
                <div className="flex-1 rounded-2xl rounded-tl-sm bg-[#202c33] p-3 text-xs text-slate-100 shadow-md border border-[#2a3942]/70">
                  <p className="leading-relaxed text-slate-100 font-medium">
                    Hello! 👋 Welcome to SUPPLY-RETA.
                  </p>
                  <p className="mt-2 leading-relaxed text-slate-200">
                    How can we help you today?
                  </p>
                  <div className="mt-2.5 pt-1.5 border-t border-[#2a3942]/70 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                    <span>Just now &bull; Verified Staff</span>
                    <CheckCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  </div>
                </div>
              </div>

              {/* Quick Inquiry Options */}
              <div className="space-y-1.5 pt-1">
                <div className="flex flex-col gap-1.5">
                  {QUICK_PROMPTS.map((prompt, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handlePromptClick(prompt)}
                      className={`text-left text-[11px] px-3 py-2 rounded-xl border transition-all text-slate-200 ${
                        selectedPrompt === prompt
                          ? 'border-emerald-500 bg-emerald-950/60 text-emerald-200 shadow-sm'
                          : 'border-[#222e35] bg-[#182229]/90 hover:border-emerald-500/50 hover:bg-[#202c33]'
                      }`}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* WhatsApp Composer Footer */}
            <div className="bg-[#202c33] p-3.5 border-t border-[#2a3942] space-y-2.5 shrink-0">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message or question..."
                  aria-label="Type your message or question"
                  className="flex-1 bg-[#2a3942] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-500 border border-transparent"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
                    }
                  }}
                />
                <a
                  href={buildWhatsAppUrl(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send via WhatsApp"
                  title="Send message"
                  className="h-10 w-10 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center shrink-0 transition-transform active:scale-95 shadow-md shadow-emerald-500/30"
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </a>
              </div>

              {/* Open Live Chat on WhatsApp Button */}
              <a
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-950/50 transition-all active:scale-[0.99]"
              >
                <MessageCircle className="w-4 h-4 fill-slate-950" />
                <span>Open Live Chat on WhatsApp</span>
              </a>

              {/* Encrypted Chat Channel & Response Time */}
              <div className="pt-0.5 flex items-center justify-between text-[10px] text-slate-400 font-mono px-1">
                <span className="flex items-center gap-1 text-slate-400">
                  <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Encrypted Chat Channel</span>
                </span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <Clock className="w-3 h-3 shrink-0" />
                  <span>Response: ~2-5 mins</span>
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Pill / Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Toggle live chat"
        className="pointer-events-auto group relative flex items-center gap-3 rounded-full border border-emerald-500/40 bg-[#111b21]/95 px-4 py-2.5 text-white shadow-2xl shadow-black/80 backdrop-blur-md transition-all hover:scale-105 hover:border-emerald-400 active:scale-95"
      >
        <div className="relative">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-md shadow-emerald-500/40">
            {isOpen ? (
              <Minus className="h-4 w-4" />
            ) : (
              <MessageCircle className="h-4 w-4 fill-white" />
            )}
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#111b21] animate-pulse" />
        </div>

        <div className="flex flex-col text-left pr-1">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors leading-tight">
              Supply Reta Support
            </span>
            <span className="inline-flex items-center px-1.5 py-0.2 rounded bg-emerald-500/20 text-[9px] font-mono font-semibold text-emerald-300">
              Official
            </span>
          </div>
          <span className="text-[10px] text-emerald-400/90 font-mono leading-tight">
            Live Agent Online &bull; UK &amp; EU
          </span>
        </div>
      </button>
    </aside>
  );
}
