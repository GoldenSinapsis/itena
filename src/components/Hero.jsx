import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import logo from '../assets/logo.png';
import projects from '../data/projects.json';

const featuredProjectOrder = [
  'AutoFit Performance',
  'notefloww',
  'AKSI',
  'Peminjaman Barang',
  'VitaTrack',
];
const featuredProjects = featuredProjectOrder.flatMap((title) =>
  projects.filter((project) => project.title === title));

export default function Hero({ t, lang, setLang }) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, { y: 50, opacity: 0, duration: 0.75, ease: 'power3.out' });
      gsap.from(subtitleRef.current, { y: 30, opacity: 0, duration: 0.75, delay: 0.1, ease: 'power3.out' });
      gsap.from(ctaRef.current, { y: 20, opacity: 0, duration: 0.6, delay: 0.2, ease: 'power3.out' });
      gsap.from(cardsRef.current.children, {
        opacity: 0, duration: 0.6, stagger: 0.1, delay: 0.3, ease: 'power3.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="hero-showcase">
      <div className="hero-showcase__mobile-bar">
        <a href="#" className="hero-showcase__mobile-brand" aria-label="itena.">
          <img src={logo} alt="itena." />
        </a>
        <div className="site-navbar__desktop-languages" aria-label={t.nav.languageLabel}>
          {['id', 'en'].map((language) => (
            <button
              key={language}
              onClick={() => setLang(language)}
              className={`site-navbar__language${lang === language ? ' is-active' : ''}`}
              aria-label={language === 'id' ? 'Bahasa Indonesia' : 'English'}
              aria-pressed={lang === language}
            >
              {lang === language && (
                <motion.span
                  layoutId="mobile-lang-pill"
                  className="site-navbar__language-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="site-navbar__language-label">{language}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="hero-showcase__content">
        <p className="hero-showcase__eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          {t.hero.eyebrow}
        </p>
        <h1 ref={titleRef} className="hero-showcase__title">{t.hero.title}</h1>
        <p ref={subtitleRef} className="hero-showcase__subtitle">{t.hero.subtitle}</p>
        <div ref={ctaRef} className="hero-showcase__actions">
          <a href="#order" className="hero-showcase__button hero-showcase__button--primary">
            {t.hero.cta}
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a href="#portfolio" className="hero-showcase__button hero-showcase__button--secondary">
            {t.hero.ctaSecondary}
          </a>
        </div>
      </div>

      <div ref={cardsRef} className="hero-showcase__projects" role="group" aria-label={t.hero.projectsLabel}>
        {featuredProjects.map((project, index) => {
          const label = t.nav[project.category];
          return (
            <a
              key={project.id}
              href="#portfolio"
              className="hero-project-card"
              aria-label={`${project.title} — ${t.hero.projectsLabel}`}
            >
              <div className="hero-project-card__art" aria-hidden="true">
                <img className="hero-project-card__image" src={project.media} alt="" loading="lazy" />
                <span className="hero-project-card__image-shade" />
                <span className="hero-project-card__category">{label}</span>
                <span className="hero-project-card__number">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="hero-project-card__caption">
                <span>{project.client}</span>
                <h2>{project.title}</h2>
                <ArrowUpRight size={18} aria-hidden="true" />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
