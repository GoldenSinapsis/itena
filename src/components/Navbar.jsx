import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { scrollEvents } from '../hooks/useLenis';
import logo from '../assets/logo.png';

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
    <header className={`site-header${isOpen ? ' site-header--open' : ''}`}>
      <div className="site-navbar">
        <a href="#" className="site-navbar__brand" aria-label="itena home">
          <img src={logo} alt="itena." />
        </a>

        <nav className="site-navbar__desktop-nav" aria-label="Main navigation">
          <div className="site-navbar__links">
            {navItems.map((item) => (
              <a key={item.key} href={item.href} className="site-navbar__link">
                {t.nav[item.key]}
              </a>
            ))}
          </div>
        </nav>

        <div className="site-navbar__desktop-languages" aria-label="Language">
          {['id', 'en'].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`site-navbar__language${lang === l ? ' is-active' : ''}`}
            >
              {lang === l && (
                <motion.span
                  layoutId="lang-pill"
                  className="site-navbar__language-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="site-navbar__language-label">{l}</span>
            </button>
          ))}
        </div>

        <button
          className="site-navbar__toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="site-navbar__mobile-menu"
          >
            <nav aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="site-navbar__mobile-link"
                >
                  {t.nav[item.key]}
                </a>
              ))}
            </nav>
            <div className="site-navbar__mobile-languages" aria-label="Language">
              {['id', 'en'].map((l) => (
                <button
                  key={l}
                  onClick={() => {
                    setLang(l);
                    setIsOpen(false);
                  }}
                  className={`site-navbar__mobile-language${lang === l ? ' is-active' : ''}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
}
