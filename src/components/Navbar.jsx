import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Code2,
  Ellipsis,
  FolderKanban,
  Gem,
  GraduationCap,
  ShoppingBag,
  Store,
} from 'lucide-react';
import { scrollEvents } from '../hooks/useLenis';

const navItems = [
  { key: 'umkm', href: '#umkm', Icon: Store },
  { key: 'luxury', href: '#luxury', Icon: Gem },
  { key: 'academic', href: '#academic', Icon: GraduationCap },
  { key: 'portfolio', href: '#portfolio', Icon: FolderKanban },
  { key: 'developer', href: '#developer', Icon: Code2 },
  { key: 'order', href: '#order', Icon: ShoppingBag },
];

export default function Navbar({ t, lang, setLang }) {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    scrollEvents.dispatchEvent(new Event('refresh'));
  }, [lang]);

  useEffect(() => {
    let scrollStopTimeout;

    const handleScroll = () => {
      setIsScrolling(true);
      setIsMoreOpen(false);
      window.clearTimeout(scrollStopTimeout);
      scrollStopTimeout = window.setTimeout(() => setIsScrolling(false), 180);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(scrollStopTimeout);
    };
  }, []);

  return (
    <header className={`site-header${isScrolling ? ' site-header--scrolling' : ''}`}>
      <div className="site-navbar">
        <nav className="site-navbar__desktop-nav" aria-label={t.nav.ariaLabel}>
          <div className="site-navbar__links">
            {navItems.map((item) => (
              <a key={item.key} href={item.href} className="site-navbar__link">
                {t.nav[item.key]}
              </a>
            ))}
          </div>
        </nav>

        <div className="site-navbar__desktop-languages" aria-label={t.nav.languageLabel}>
          {['id', 'en'].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`site-navbar__language${lang === l ? ' is-active' : ''}`}
              aria-label={l === 'id' ? 'Bahasa Indonesia' : 'English'}
              aria-pressed={lang === l}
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

        <nav className="site-navbar__mobile-nav" aria-label={t.nav.ariaLabel}>
          <div className="site-navbar__mobile-links">
            {navItems.map(({ key, href, Icon }) => (
              <a key={key} href={href} className="site-navbar__mobile-link" aria-label={t.nav[key]}>
                <Icon size={18} aria-hidden="true" />
                <span>{t.nav.mobile[key]}</span>
              </a>
            ))}
          </div>
          <button
            type="button"
            className="site-navbar__mobile-more"
            aria-label={t.nav.mobile.more}
            aria-haspopup="menu"
            aria-expanded={isMoreOpen}
            onClick={() => setIsMoreOpen((open) => !open)}
          >
            <Ellipsis size={20} aria-hidden="true" />
            <span>{t.nav.mobile.more}</span>
          </button>
          {isMoreOpen && (
            <div className="site-navbar__mobile-overflow" role="menu" aria-label={t.nav.mobile.more}>
              {navItems.slice(3).map(({ key, href, Icon }) => (
                <a
                  key={key}
                  href={href}
                  role="menuitem"
                  className="site-navbar__mobile-overflow-link"
                  onClick={() => setIsMoreOpen(false)}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{t.nav[key]}</span>
                </a>
              ))}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
