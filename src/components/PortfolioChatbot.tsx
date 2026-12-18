import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { portfolioData, type Project } from '../data/portfolio';
import {
  answerPortfolioQuestion,
  STARTER_QUESTIONS,
  type BotAction,
  type BotReply,
} from '../utils/portfolioBot';
import { LinkPreview } from './LinkPreview';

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
  text: "Hello, I'm X-Sager. Ask me specific questions from Brian's portfolio: current roles at FlyRank AI and Oikos Technologies, GitHub repos, live demos, VERDE metrics, GPA, or certifications. Personal and private details are not included.",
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
      {/* Origin-Aware Floating Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="X-Sager Portfolio Assistant"
            style={{ transformOrigin: 'bottom right' }}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="fixed bottom-20 right-4 z-50 flex max-h-[74vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-ink/10 sm:bottom-20 sm:right-5 sm:max-h-[560px] sm:w-[392px]"
          >
            {/* FEU Green & Gold Top Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none h-[3px] w-full bg-gradient-to-r from-[#046A38] via-[#0B874B] to-[#D49B1A]"
            />

            {/* Drawer Header */}
            <div className="flex items-center justify-between gap-2 border-b border-line bg-canvas px-4 py-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-signal"
                  />
                  <h2 className="truncate font-sans text-xs font-extrabold uppercase tracking-[0.14em] text-ink">
                    X-Sager
                  </h2>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#925E06]">
                    · Portfolio Assistant
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[10px] text-muted">
                  Portfolio facts only · No personal or private info
                </p>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset chat"
                  aria-label="Reset X-Sager conversation"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-signal/60 hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close X-Sager"
                  aria-label="Close X-Sager"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-signal/60 hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Viewport */}
            <div className="flex-1 space-y-3.5 overflow-y-auto bg-canvas/55 px-3.5 py-4">
              {messages.map((msg, idx) => {
                const isLastMessage = idx === messages.length - 1;
                const isUser = msg.role === 'user';

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                        isUser
                          ? 'rounded-br-sm bg-signal font-medium text-surface'
                          : msg.isPrivacyNotice
                            ? 'rounded-bl-sm border border-[#C89216]/45 bg-[#C89216]/10 text-ink'
                            : 'rounded-bl-sm border border-line bg-surface text-ink'
                      }`}
                    >
                      <p>{msg.text}</p>

                      {msg.bullets && msg.bullets.length > 0 && (
                        <ul className="mt-2 space-y-1.5 border-t border-line/70 pt-2 text-[11px] text-muted">
                          {msg.bullets.map((b) => (
                            <li key={b} className="flex gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-signal" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {msg.actions && msg.actions.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-line/70 pt-2.5">
                          {msg.actions.map((action) => {
                            if (action.type === 'link') {
                              const isExternal = action.href.startsWith('http');
                              const linkEl = (
                                <a
                                  key={action.label}
                                  href={action.href}
                                  target={isExternal ? '_blank' : undefined}
                                  rel={isExternal ? 'noopener noreferrer' : undefined}
                                  className="inline-flex items-center gap-1 rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-[10px] font-semibold text-ink transition-colors hover:border-signal hover:text-signal"
                                >
                                  <span>{action.label}</span>
                                  <ExternalLink className="h-2.5 w-2.5" />
                                </a>
                              );

                              return isExternal ? (
                                <LinkPreview key={action.label} href={action.href}>
                                  {linkEl}
                                </LinkPreview>
                              ) : (
                                linkEl
                              );
                            }

                            if (action.type === 'copy-email') {
                              return (
                                <button
                                  key={action.label}
                                  type="button"
                                  onClick={() => handleAction(action)}
                                  className="inline-flex items-center gap-1 rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-[10px] font-semibold text-ink transition-colors hover:border-signal hover:text-signal"
                                >
                                  {copiedEmail ? (
                                    <>
                                      <Check className="h-2.5 w-2.5 text-signal" />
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
                                className="inline-flex items-center gap-1 rounded-md bg-signal px-2.5 py-1 font-mono text-[10px] font-semibold text-surface transition-colors hover:bg-[#03552D]"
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
                            className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[10px] font-medium text-muted transition-colors hover:border-signal/60 hover:text-signal"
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
                  <div className="inline-flex items-center gap-1.5 rounded-xl rounded-bl-sm border border-line bg-surface px-3.5 py-2.5 font-mono text-[11px] text-muted">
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
                placeholder="Ask X-Sager: roles, GitHub, GPA, VERDE..."
                aria-label="Ask X-Sager a question about Brian's portfolio"
                className="h-9 min-w-0 flex-1 rounded-md border border-line bg-canvas px-3 font-sans text-xs text-ink placeholder:text-muted focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message to X-Sager"
                className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-md bg-signal text-surface transition-colors hover:bg-[#03552D] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Chatbot Launcher (FEU Green & Gold Editorial Style) */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileTap={shouldReduceMotion ? undefined : { scaleX: 1.03, scaleY: 0.95 }}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close X-Sager chatbot' : 'Open X-Sager portfolio assistant'}
        className={`group fixed bottom-5 right-4 z-40 inline-flex items-center gap-2.5 overflow-hidden rounded-xl border bg-surface/95 shadow-lg shadow-ink/10 backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal sm:right-5 ${
          isOpen
            ? 'h-11 border-line px-4 text-ink hover:border-signal/60'
            : 'border-signal/40 px-4 py-2.5 text-ink hover:border-[#C89216]'
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#046A38] via-[#0B874B] to-[#D49B1A]"
        />
        {isOpen ? (
          <>
            <X className="h-4 w-4 text-signal" />
            <span className="font-sans text-xs font-bold uppercase tracking-[0.12em]">
              Close Chat
            </span>
          </>
        ) : (
          <>
            <MessageSquare className="h-4 w-4 flex-none text-signal" />
            <span className="flex flex-col items-start text-left leading-tight">
              <span className="font-sans text-xs font-bold tracking-tight text-ink group-hover:text-signal">
                Ask X-Sager
              </span>
              <span className="mt-0.5 font-mono text-[10px] font-medium text-[#925E06]">
                Portfolio Assistant
              </span>
            </span>
          </>
        )}
      </motion.button>
    </>
  );
}
