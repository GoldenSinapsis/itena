import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageCircle, X, Bot, RotateCcw, ArrowLeft,
  ExternalLink, Search, HelpCircle, Sparkles
} from 'lucide-react';
import chatbot from '../data/chatbot.json';

const WHATSAPP_NUMBER = '62895352067354';

// Pola SVG latar chat
function BackdropPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="itena-pattern" width="120" height="120" patternUnits="userSpaceOnUse">
          <path d="M0 60 H120 M60 0 V120" stroke="rgba(73,52,116,0.06)" strokeWidth="1" />
          <circle cx="20" cy="20" r="2" fill="rgba(73,52,116,0.08)" />
          <circle cx="100" cy="90" r="2" fill="rgba(227,168,87,0.10)" />
          <path d="M30 100 L40 84 L50 100 Z" fill="none" stroke="rgba(73,52,116,0.07)" strokeWidth="1.2" />
          <path d="M80 30 Q90 22 100 30 T120 30" fill="none" stroke="rgba(227,168,87,0.10)" strokeWidth="1.2" />
          <rect x="78" y="62" width="10" height="8" rx="1.5" fill="none" stroke="rgba(73,52,116,0.08)" strokeWidth="1.2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#itena-pattern)" />
    </svg>
  );
}

const quickChips = {
  id: [
    { label: 'Layanan', next: 'services' },
    { label: 'Harga', next: 'pricing' },
    { label: 'Cara pesan', next: 'order' },
    { label: 'Tim', next: 'team' },
  ],
  en: [
    { label: 'Services', next: 'services' },
    { label: 'Pricing', next: 'pricing' },
    { label: 'How to order', next: 'order' },
    { label: 'Team', next: 'team' },
  ],
};

// Cegah scroll bocor ke body: hanya scroll di container yang sedang di-hover
function useScrollLock(containerRef) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const onWheel = (e) => {
      // Selalu cegah body ikut scroll saat wheel di area chat
      e.preventDefault();
      // Scroll manual ke container
      el.scrollTop += e.deltaY;
    };

    const onTouchMove = (e) => {
      // Cegah body scroll saat touch di area chat
      e.preventDefault();
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchmove', onTouchMove);
    };
  }, [containerRef]);
}

export default function ChatbotWidget({ lang = 'id' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [history, setHistory] = useState([]);
  const [currentNodeId, setCurrentNodeId] = useState('root');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);
  const optionsRef = useRef(null);
  const typingTimer = useRef(null);

  const data = chatbot[lang] || chatbot.id;
  const node = data.nodes[currentNodeId] || data.nodes.root;
  const chips = quickChips[lang] || quickChips.id;

  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Lock scroll body saat chat terbuka
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow || '';
    };
  }, [isOpen]);

  // Cegah scroll bocor ke body di area pesan & opsi
  useScrollLock(scrollRef);
  useScrollLock(optionsRef);

  useEffect(() => {
    setCurrentNodeId('root');
    setHistory([]);
    setIsTyping(false);
    if (typingTimer.current) clearTimeout(typingTimer.current);
  }, [lang]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [history, isTyping, isOpen, currentNodeId, reducedMotion]);

  useEffect(() => () => {
    if (typingTimer.current) clearTimeout(typingTimer.current);
  }, []);

  const pushBotWithTyping = (text, delay = 500) => {
    if (reducedMotion) {
      setHistory((prev) => [...prev, { role: 'bot', text }]);
      return;
    }
    setIsTyping(true);
    if (typingTimer.current) clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => {
      setIsTyping(false);
      setHistory((prev) => [...prev, { role: 'bot', text }]);
    }, delay);
  };

  const pushUser = (text) => {
    setHistory((prev) => [...prev, { role: 'user', text }]);
  };

  const handleOpen = () => {
    setIsOpen(true);
    if (history.length === 0) pushBotWithTyping(data.greeting, 300);
  };

  const handleClose = () => setIsOpen(false);

  const handleRestart = () => {
    setHistory([]);
    setCurrentNodeId('root');
    setIsTyping(false);
    if (typingTimer.current) clearTimeout(typingTimer.current);
    pushBotWithTyping(data.greeting, 250);
  };

  const handleBack = () => {
    if (history.length > 0) {
      const next = [...history];
      next.pop();
      if (next.length > 0 && next[next.length - 1].role === 'user') next.pop();
      setHistory(next);
    }
    if (currentNodeId !== 'root') setCurrentNodeId('root');
  };

  const handleAction = (action) => {
    if (action.startsWith('scroll:')) {
      const id = action.split(':')[1];
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      setTimeout(() => setIsOpen(false), 200);
      return;
    }
    if (action === 'whatsapp') {
      const msg = lang === 'id'
        ? 'Halo itena., saya ingin konsultasi proyek.'
        : 'Hi itena., I would like to consult about a project.';
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    }
  };

  const handleOption = (opt) => {
    pushUser(opt.label);
    if (opt.action) {
      handleAction(opt.action);
      return;
    }
    if (opt.next) {
      const nextNode = data.nodes[opt.next];
      if (nextNode) {
        setCurrentNodeId(opt.next);
        pushBotWithTyping(nextNode.text, 550);
      }
    }
  };

  // Cegah event wheel di panel ikut ke body (capture)
  const stopWheelPropagation = useCallback((e) => {
    e.stopPropagation();
  }, []);

  return (
    <>
      {/* ============ Floating Button ============ */}
      <motion.button
        onClick={isOpen ? handleClose : handleOpen}
        className="fixed bottom-24 right-4 sm:bottom-6 sm:right-6 z-[60] w-14 h-14 rounded-full bg-primary text-on-primary shadow-2xl flex items-center justify-center"
        aria-label={isOpen ? data.closeLabel : data.openLabel}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 380, damping: 22 }}
      >
        {!isOpen && !reducedMotion && (
          <>
            <motion.span
              className="absolute inset-0 rounded-full bg-primary/40"
              animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.span
              className="absolute inset-0 rounded-full bg-primary/30"
              animate={{ scale: [1, 1.9, 1], opacity: [0.35, 0, 0.35] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut', delay: 0.4 }}
            />
          </>
        )}

        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle size={22} />
            </motion.span>
          )}
        </AnimatePresence>

        <motion.span
          className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-surface"
          animate={reducedMotion ? {} : { scale: [1, 1.2, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.button>

      {/* ============ Chat Panel ============ */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            onWheel={stopWheelPropagation}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="
              fixed z-[60]
              right-3 left-3 sm:left-auto sm:right-6
              top-4 sm:top-auto
              bottom-[9.5rem] sm:bottom-24
              sm:w-[min(380px,calc(100vw-1.5rem))]
              sm:h-[min(580px,calc(100dvh-7rem))]
              bg-surface-container-lowest rounded-m3-xl shadow-2xl
              overflow-hidden flex flex-col
              border border-outline-variant/40
              origin-top sm:origin-bottom-right
              overscroll-contain
            "
          >
            {/* Header */}
            <div className="relative flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-primary via-primary to-primary/85 text-on-primary shrink-0 overflow-hidden">
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)',
                  backgroundSize: '14px 14px',
                }}
              />
              <motion.div
                className="relative w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0 ring-2 ring-white/25"
                animate={reducedMotion ? {} : { rotate: [0, -6, 6, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
              >
                <Bot size={20} />
                <motion.span
                  className="absolute inset-0 rounded-full ring-2 ring-white/30"
                  animate={reducedMotion ? {} : { scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-primary" />
              </motion.div>
              <div className="relative flex-1 min-w-0">
                <p className="text-sm font-bold truncate">{data.title}</p>
                <p className="text-[11px] text-white/80 truncate flex items-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  {data.subtitle}
                </p>
              </div>
              <motion.button
                onClick={handleClose}
                className="relative p-1.5 rounded-full hover:bg-white/15 transition-colors"
                aria-label={data.closeLabel}
                whileHover={{ rotate: 90, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={18} />
              </motion.button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="chat-scroll relative flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#FAF7F2] overscroll-contain"
              style={{
                overscrollBehavior: 'contain',
                scrollbarWidth: 'thin',
                scrollbarColor: 'rgba(73,52,116,0.35) transparent',
              }}
            >
              <BackdropPattern />

              {history.length === 0 && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative flex items-start gap-2"
                >
                  <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 mt-0.5 shadow-md ring-2 ring-primary/20">
                    <Bot size={15} />
                  </div>
                  <div className="bg-white/80 backdrop-blur-sm border border-primary/10 text-on-surface text-sm rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[85%] leading-relaxed shadow-sm">
                    {data.greeting}
                  </div>
                </motion.div>
              )}

              <AnimatePresence initial={false}>
                {history.map((m, i) => (
                  <motion.div
                    key={`${i}-${m.role}-${m.text.slice(0, 10)}`}
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className={`relative flex items-start gap-2 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    {m.role === 'bot' && (
                      <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 mt-0.5 shadow-md ring-2 ring-primary/20">
                        <Bot size={15} />
                      </div>
                    )}
                    <div
                      className={`text-sm rounded-2xl px-4 py-2.5 max-w-[85%] leading-relaxed shadow-sm ${
                        m.role === 'user'
                          ? 'bg-primary text-on-primary rounded-tr-sm'
                          : 'bg-white/80 backdrop-blur-sm border border-primary/10 text-on-surface rounded-tl-sm'
                      }`}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="relative flex items-start gap-2"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 mt-0.5 shadow-md ring-2 ring-primary/20">
                      <Bot size={15} />
                    </div>
                    <div className="bg-white/80 backdrop-blur-sm border border-primary/10 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1 shadow-sm">
                      {[0, 1, 2].map((d) => (
                        <motion.span
                          key={d}
                          className="w-1.5 h-1.5 rounded-full bg-primary/70"
                          animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15, ease: 'easeInOut' }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {currentNodeId === 'root' && history.length <= 1 && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="relative flex flex-wrap gap-2 pt-2 pl-10"
                >
                  {chips.map((c, i) => (
                    <motion.button
                      key={c.label}
                      whileHover={{ y: -2, scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.06 }}
                      onClick={() => handleOption({ label: c.label, next: c.next })}
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-m3-full bg-white/90 border border-primary/20 text-primary hover:bg-primary hover:text-on-primary transition-colors shadow-sm"
                    >
                      <Sparkles size={11} /> {c.label}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Options */}
            <div
              ref={optionsRef}
              className="chat-scroll relative border-t border-outline-variant/40 bg-surface-container-low p-3 space-y-2 shrink-0 max-h-[45%] overflow-y-auto overscroll-contain"
              style={{
                overscrollBehavior: 'contain',
                scrollbarWidth: 'thin',
                scrollbarColor: 'rgba(73,52,116,0.35) transparent',
              }}
            >
              <AnimatePresence mode="popLayout">
                {!isTyping && node.options?.map((opt, i) => (
                  <motion.button
                    key={`${currentNodeId}-${opt.label}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ delay: i * 0.06, type: 'spring', stiffness: 420, damping: 30 }}
                    whileHover={{ x: 4, scale: 1.01 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleOption(opt)}
                    className="w-full text-left text-sm font-medium text-on-surface bg-white hover:bg-surface-container rounded-m3-lg border border-outline-variant/60 px-3 py-3 flex items-center gap-3 transition-colors shadow-sm"
                  >
                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      {opt.action === 'whatsapp' ? (
                        <ExternalLink size={15} />
                      ) : opt.next === 'portfolio' ? (
                        <Search size={15} />
                      ) : (
                        <HelpCircle size={15} />
                      )}
                    </span>
                    <span className="flex-1">{opt.label}</span>
                    <motion.span
                      className="text-primary shrink-0"
                      animate={reducedMotion ? {} : { x: [0, 3, 0] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      →
                    </motion.span>
                  </motion.button>
                ))}
              </AnimatePresence>

              <div className="flex items-center justify-between pt-1">
                <motion.button
                  onClick={handleBack}
                  disabled={history.length === 0}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <ArrowLeft size={13} /> {data.backLabel}
                </motion.button>
                <motion.button
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant hover:text-primary transition-colors"
                  whileHover={{ rotate: -180, scale: 1.1 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                >
                  <RotateCcw size={13} /> {data.restartLabel}
                </motion.button>
              </div>
            </div>

            {/* Scrollbar styling (webkit) — scoped ke panel chat */}
            <style>{`
              .chat-scroll::-webkit-scrollbar {
                width: 6px;
              }
              .chat-scroll::-webkit-scrollbar-track {
                background: transparent;
              }
              .chat-scroll::-webkit-scrollbar-thumb {
                background: rgba(73, 52, 116, 0.35);
                border-radius: 9999px;
              }
              .chat-scroll::-webkit-scrollbar-thumb:hover {
                background: rgba(73, 52, 116, 0.55);
              }
            `}</style>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}