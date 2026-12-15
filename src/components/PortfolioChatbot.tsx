import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { portfolioData, type Project } from '../data/portfolio';
import {
  answerPortfolioQuestion,
  STARTER_QUESTIONS,
  type BotAction,
  type BotReply,
} from '../utils/portfolioBot';

interface PortfolioChatbotProps {
  onOpenProject: (project: Project) => void;
  onOpenChange?: (isOpen: boolean) => void;
  hidden?: boolean;
}

interface ChatMessage {
  id: number;
  role: 'bot' | 'user';
  text: string;
  bullets?: string[];
  actions?: BotAction[];
  suggestions?: string[];
  isPrivacyNotice?: boolean;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 1,
  role: 'bot',
  text: "Hi, I'm X-Sager! Ask me specific questions from Brian's portfolio: GitHub repos, live demos, VERDE's accuracy, GPA, certifications, or internship availability. (Personal and private info isn't included.)",
  suggestions: STARTER_QUESTIONS.slice(0, 4),
};

export function PortfolioChatbot({
  onOpenProject,
  onOpenChange,
  hidden = false,
}: PortfolioChatbotProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const nextIdRef = useRef(2);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    if (isOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 140);
      return () => window.clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    endRef.current?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  }, [messages, isTyping, isOpen, shouldReduceMotion]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const pushQuestion = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: nextIdRef.current++,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const reply: BotReply = answerPortfolioQuestion(trimmed);
    const delayMs = shouldReduceMotion ? 0 : 210;

    replyTimerRef.current = window.setTimeout(() => {
      const botMsg: ChatMessage = {
        id: nextIdRef.current++,
        role: 'bot',
        text: reply.text,
        bullets: reply.bullets,
        actions: reply.actions,
        suggestions: reply.suggestions,
        isPrivacyNotice: reply.isPrivacyNotice,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, delayMs);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    pushQuestion(input);
  };

  const handleReset = () => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
    }
    setIsTyping(false);
    setMessages([INITIAL_MESSAGE]);
    setInput('');
  };

  const handleAction = async (action: BotAction) => {
    if (action.type === 'open-project') {
      setIsOpen(false);
      onOpenProject(action.project);
    } else if (action.type === 'scroll') {
      setIsOpen(false);
      const el = document.getElementById(action.targetId);
      if (el) {
        el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    } else if (action.type === 'copy-email') {
      try {
        await navigator.clipboard.writeText(portfolioData.profile.links.email);
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 2000);
      } catch {
        // clipboard unavailable
      }
    }
  };

  if (hidden && !isOpen) return null;

  return (
    <>
      {/* Floating Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="X-Sager Portfolio Assistant"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="fixed bottom-20 right-4 z-50 flex max-h-[74vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl sm:bottom-20 sm:right-5 sm:max-h-[560px] sm:w-[392px]"
          >
            {/* Signature K/DA Iridescent Top Edge */}
            <div
              aria-hidden="true"
              className="kda-prism-line pointer-events-none absolute inset-x-0 top-0 z-10 h-[2.5px]"
            />

            {/* Drawer Header */}
            <div className="flex items-center justify-between gap-2 border-b border-line bg-canvas/90 px-4 py-3 backdrop-blur-md">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-xl bg-signal text-white shadow-sm dark:text-slate-950">
                  <Bot className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h2 className="truncate font-sans text-xs font-extrabold uppercase tracking-[0.14em] text-ink">
                      X-Sager
                    </h2>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-signal">
                      · Chatbot
                    </span>
                  </div>
                  <p className="mt-0.5 flex items-center gap-1 font-mono text-[10px] text-muted">
                    <ShieldCheck className="h-3 w-3 flex-none text-status" />
                    <span>Portfolio facts only · No personal info</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset chat"
                  aria-label="Reset X-Sager conversation"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-signal/60 hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close X-Sager"
                  aria-label="Close X-Sager"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-signal/60 hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Viewport */}
            <div className="flex-1 space-y-3.5 overflow-y-auto bg-canvas/45 px-3.5 py-4">
              {messages.map((msg, idx) => {
                const isLastMessage = idx === messages.length - 1;
                const isUser = msg.role === 'user';

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                        isUser
                          ? 'rounded-br-sm bg-signal font-medium text-white dark:text-slate-950'
                          : msg.isPrivacyNotice
                            ? 'rounded-bl-sm border border-amber-500/40 bg-amber-500/10 text-ink'
                            : 'rounded-bl-sm border border-line bg-surface text-ink'
                      }`}
                    >
                      <p>{msg.text}</p>

                      {msg.bullets && msg.bullets.length > 0 && (
                        <ul className="mt-2 space-y-1.5 border-t border-line/70 pt-2 text-[11px] text-muted">
                          {msg.bullets.map((b) => (
                            <li key={b} className="flex gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 flex-none rotate-45 rounded-[1px] bg-signal" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {msg.actions && msg.actions.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-line/70 pt-2.5">
                          {msg.actions.map((action) => {
                            if (action.type === 'link') {
                              return (
                                <a
                                  key={action.label}
                                  href={action.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-2.5 py-1 font-mono text-[10px] font-semibold text-ink transition-colors hover:border-signal hover:text-signal"
                                >
                                  <span>{action.label}</span>
                                  <ExternalLink className="h-2.5 w-2.5" />
                                </a>
                              );
                            }

                            if (action.type === 'copy-email') {
                              return (
                                <button
                                  key={action.label}
                                  type="button"
                                  onClick={() => handleAction(action)}
                                  className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-2.5 py-1 font-mono text-[10px] font-semibold text-ink transition-colors hover:border-signal hover:text-signal"
                                >
                                  {copiedEmail ? (
                                    <>
                                      <Check className="h-2.5 w-2.5 text-status" />
                                      <span>Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-2.5 w-2.5" />
                                      <span>{action.label}</span>
                                    </>
                                  )}
                                </button>
                              );
                            }

                            return (
                              <button
                                key={action.label}
                                type="button"
                                onClick={() => handleAction(action)}
                                className="inline-flex items-center gap-1 rounded-full bg-signal px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90 dark:text-slate-950"
                              >
                                <span>{action.label}</span>
                                <ArrowUpRight className="h-2.5 w-2.5" />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Quick Follow-Up Chips on the Latest Bot Message */}
                    {!isUser && isLastMessage && msg.suggestions && msg.suggestions.length > 0 && !isTyping && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.suggestions.map((suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            onClick={() => pushQuestion(suggestion)}
                            className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[10px] font-medium text-muted transition-colors hover:border-signal/60 hover:text-ink"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-line bg-surface px-3.5 py-2.5 font-mono text-[11px] text-muted">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal [animation-delay:120ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal [animation-delay:240ms]" />
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Message Composer */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-line bg-surface px-3 py-2.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask X-Sager: GitHub, GPA, VERDE..."
                aria-label="Ask X-Sager a question about Brian's portfolio"
                className="h-9 min-w-0 flex-1 rounded-full border border-line bg-canvas px-3.5 font-sans text-xs text-ink placeholder:text-muted focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message to X-Sager"
                className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-full bg-signal text-white transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 dark:text-slate-950"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Chatbot Launcher */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close X-Sager chatbot' : 'Open X-Sager portfolio chatbot'}
        className={`group fixed bottom-5 right-4 z-40 inline-flex items-center gap-3 overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal sm:right-5 ${
          isOpen
            ? 'h-12 border-line bg-surface/95 px-4 text-ink hover:border-signal/60'
            : 'border-signal/55 bg-surface/95 py-2.5 pl-3 pr-4 text-ink ring-1 ring-signal/25 hover:border-signal hover:shadow-[0_12px_32px_-8px_rgba(56,189,248,0.45)]'
        }`}
      >
        <span
          aria-hidden="true"
          className="kda-prism-line pointer-events-none absolute inset-x-0 top-0 h-[2.5px] opacity-95"
        />
        {isOpen ? (
          <>
            <X className="h-4 w-4 text-signal" />
            <span className="font-sans text-xs font-extrabold uppercase tracking-[0.14em]">
              Close Chat
            </span>
          </>
        ) : (
          <>
            <span className="relative flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-signal text-white shadow-md transition-transform duration-200 group-hover:scale-105 dark:text-slate-950">
              <Bot className="h-5 w-5" />
            </span>
            <span className="flex flex-col items-start text-left leading-tight">
              <span className="inline-flex items-center gap-1.5 font-sans text-xs font-extrabold tracking-wide text-ink">
                <span>Ask X-Sager</span>
                <MessageCircle className="h-3.5 w-3.5 text-signal" />
              </span>
              <span className="mt-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-signal">
                Portfolio Chatbot
              </span>
            </span>
          </>
        )}
      </button>
    </>
  );
}
