import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, ArrowUpRight, GraduationCap, Sparkles, Store } from 'lucide-react';
import projects from '../data/projects.json';

const categoryDetails = {
  luxury: { Icon: Sparkles },
  umkm: { Icon: Store },
  academic: { Icon: GraduationCap },
};

export default function Hero({ t }) {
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
        y: 40, opacity: 0, duration: 0.6, stagger: 0.1, delay: 0.3, ease: 'power3.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="hero-showcase">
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
        {projects.slice(0, 5).map((project) => {
          const { Icon } = categoryDetails[project.category];
          const label = t.nav[project.category];
          return (
            <a
              key={project.id}
              href="#portfolio"
              className={`hero-project-card hero-project-card--${project.category}`}
              aria-label={`${project.title} — ${t.hero.projectsLabel}`}
            >
              <div className="hero-project-card__art" aria-hidden="true">
                <span className="hero-project-card__category">{label}</span>
                <div className="hero-project-card__visual">
                  <span className="hero-project-card__orb" />
                  <span className="hero-project-card__window">
                    <Icon size={28} strokeWidth={1.5} />
                    <span className="hero-project-card__window-lines" />
                  </span>
                  <span className="hero-project-card__sparkle">✳</span>
                </div>
                <span className="hero-project-card__number">0{project.id}</span>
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
