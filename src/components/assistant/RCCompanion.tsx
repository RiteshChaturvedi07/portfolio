import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, ArrowUpRight } from 'lucide-react';
import {
  QUICK_PROMPTS,
  resolveAssistantQuery,
  type AssistantAction,
} from '../../data/assistantKnowledge';
import { usePrefersReducedMotion } from '../../hooks/usePortfolioHooks';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actions?: AssistantAction[];
}

export const RCCompanion: React.FC = () => {
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hi! I’m RC Companion—backed strictly by Ritesh Chaturvedi’s verified portfolio facts. Pick a prompt below or ask about his projects, SIH 2024 work, stack, education, or resume.',
    },
  ]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const response = resolveAssistantQuery(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: response.text,
        actions: response.actions,
      },
    ]);
    setInput('');
  };

  const handleAction = (action: AssistantAction) => {
    if (action.sectionId) {
      document.getElementById(action.sectionId)?.scrollIntoView({ behavior: 'smooth' });
      setOpen(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 flex h-[450px] w-[min(92vw,370px)] flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
            role="dialog"
            aria-label="RC Companion Portfolio Assistant"
          >
            {/* Assistant Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <svg width="24" height="24" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <rect x="4" y="8" width="28" height="22" rx="6" className="fill-[var(--bg-primary)] stroke-[var(--accent)]" strokeWidth="1.6" />
                  <circle cx="14" cy="19" r="2.5" className="fill-[var(--accent)]" />
                  <circle cx="22" cy="19" r="2.5" className="fill-[var(--accent)]" />
                  <path d="M18 4V8" className="stroke-[var(--accent)]" strokeWidth="1.6" />
                </svg>
                <div>
                  <div className="font-display text-xs font-bold text-[var(--text-primary)]">
                    RC Companion
                  </div>
                  <div className="font-mono text-[10px] text-[var(--text-muted)]">
                    Verified Portfolio Knowledge Base
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close RC Companion"
                className="rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-lg px-3.5 py-2.5 leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[var(--accent)] text-[#050807] font-medium'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.actions.map((act) =>
                        act.href ? (
                          <a
                            key={act.label}
                            href={act.href}
                            target={act.href.startsWith('http') ? '_blank' : undefined}
                            rel={act.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            download={act.href.endsWith('.pdf') ? 'Ritesh_Chaturvedi_Resume.pdf' : undefined}
                            className="inline-flex items-center gap-1 rounded border border-[var(--accent)]/50 bg-[var(--accent)]/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#050807] transition-colors"
                          >
                            <span>{act.label}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ) : (
                          <button
                            key={act.label}
                            type="button"
                            onClick={() => handleAction(act)}
                            className="inline-flex items-center gap-1 rounded border border-[var(--accent)]/50 bg-[var(--accent)]/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#050807] transition-colors cursor-pointer"
                          >
                            <span>{act.label}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Action Prompts */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 px-3 py-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendQuery(prompt)}
                  className="shrink-0 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuery(input);
              }}
              className="flex items-center gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about RVC, SIH, stack..."
                aria-label="Ask RC Companion"
                className="flex-1 bg-transparent px-2 py-1 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[var(--accent)] text-[#050807] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Robotic Face Launcher (Reference Video Inspired) */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close RC Companion' : 'Open RC Companion'}
        aria-expanded={open}
        animate={reduced ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={reduced ? undefined : { scale: 1.06 }}
        className="group relative flex h-13 w-13 items-center justify-center rounded-xl border border-[var(--accent)]/60 bg-[var(--bg-surface)] shadow-[0_8px_28px_var(--accent-glow)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 3V8" className="stroke-[var(--accent)]" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="18" cy="3" r="1.8" className="fill-[var(--accent)]" />
          <rect
            x="5"
            y="8"
            width="26"
            height="21"
            rx="6"
            className="fill-[var(--bg-primary)] stroke-[var(--border-strong)] group-hover:stroke-[var(--accent)] transition-colors"
            strokeWidth="1.6"
          />
          <rect x="9" y="13" width="18" height="10" rx="3" className="fill-[var(--bg-secondary)]" />
          <circle cx="14.5" cy="18" r="2.2" className="fill-[var(--accent)]" />
          <circle cx="21.5" cy="18" r="2.2" className="fill-[var(--accent)]" />
        </svg>
      </motion.button>
    </div>
  );
};
