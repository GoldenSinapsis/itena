import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';

export default function Hero({ t }) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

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
    <section ref={containerRef} className="pt-36 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div>
          <h1 ref={titleRef} className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-on-surface mb-6">
            {t.hero.title}
          </h1>
          <p ref={subtitleRef} className="text-lg text-on-surface-variant leading-relaxed mb-10 max-w-xl">
            {t.hero.subtitle}
          </p>
          <div ref={ctaRef} className="flex flex-wrap gap-4">
            <a href="#order" className="m3-btn-primary">
              {t.hero.cta} <ArrowRight size={18} className="ml-2" />
            </a>
            <a href="#portfolio" className="m3-btn-outline">
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        <div ref={cardsRef} className="grid grid-cols-2 gap-4">
          <div className="col-span-2 rounded-m3-xl bg-primary-container text-on-primary-container p-8">
            <h3 className="text-2xl font-bold mb-2">UMKM & Sistem</h3>
            <p className="text-sm opacity-80 leading-relaxed">Automatisasi, landing page, kasir resto, pembukuan.</p>
          </div>
          <div className="rounded-m3-xl bg-secondary-container text-on-secondary-container p-6">
            <h3 className="text-xl font-bold mb-2">Web 3D</h3>
            <p className="text-sm opacity-80 leading-relaxed">Imersif & luxury.</p>
          </div>
          <div className="rounded-m3-xl bg-tertiary-container text-on-tertiary-container p-6">
            <h3 className="text-xl font-bold mb-2">Akademik</h3>
            <p className="text-sm opacity-80 leading-relaxed">Tugas akhir & analisis.</p>
          </div>
        </div>
      </div>
    </section>
  );
}