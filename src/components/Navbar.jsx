import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { scrollEvents } from '../hooks/useLenis';

export default function Navbar({ t, lang, setLang }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { key: 'umkm', href: '#umkm' },
    { key: 'luxury', href: '#luxury' },
    { key: 'academic', href: '#academic' },
    { key: 'portfolio', href: '#portfolio' },
    { key: 'order', href: '#order' },
  ];

  useEffect(() => {
    scrollEvents.dispatchEvent(new Event('refresh'));
  }, [lang]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/assets/logo.png"
              alt="itena."
              className="h-9 w-9 object-contain"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <span className="text-2xl font-bold tracking-tight text-on-surface">itena.</span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="px-4 py-2 rounded-m3-full text-sm font-medium text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center bg-surface-container-low rounded-m3-full p-1">
              {['id', 'en'].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`relative px-3 py-1.5 rounded-m3-full text-xs font-semibold uppercase transition-colors ${
                    lang === l ? 'text-on-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {lang === l && (
                    <motion.div
                      layoutId="lang-pill"
                      className="absolute inset-0 bg-primary rounded-m3-full"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{l}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            className="md:hidden p-2 rounded-m3-full hover:bg-surface-container-low"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-surface overflow-hidden"
        >
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-m3-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                {t.nav[item.key]}
              </a>
            ))}
            <div className="flex items-center gap-2 pt-4">
              {['id', 'en'].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-4 py-2 rounded-m3-full text-xs font-semibold uppercase transition-colors ${
                    lang === l ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface-variant'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}