import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero({ t }) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, { y: 60, opacity: 0, duration: 1, ease: 'power3.out' });
      gsap.from(subtitleRef.current, { y: 40, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out' });
      gsap.from(ctaRef.current, { y: 30, opacity: 0, duration: 0.8, delay: 0.4, ease: 'power3.out' });
      gsap.from(cardsRef.current.children, {
        y: 60, opacity: 0, duration: 0.8, stagger: 0.15, delay: 0.6, ease: 'power3.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-m3-full bg-tertiary-container text-on-tertiary-container text-sm font-medium mb-8">
            <Sparkles size={16} />
            <span>Studio Digital Terpercaya</span>
          </div>
          <h1 ref={titleRef} className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-on-surface mb-6">
            {t.hero.title}
          </h1>
          <p ref={subtitleRef} className="text-lg text-on-surface-variant leading-relaxed mb-10 max-w-lg">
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
          <div className="m3-card bg-primary-container text-on-primary-container col-span-2 rounded-m3-xl p-8">
            <h3 className="text-2xl font-bold mb-2">UMKM & Sistem</h3>
            <p className="text-sm opacity-80">Automatisasi, landing page, kasir resto, pembukuan.</p>
          </div>
          <div className="m3-card bg-secondary-container text-on-secondary-container rounded-m3-xl p-6">
            <h3 className="text-xl font-bold mb-2">Web 3D</h3>
            <p className="text-sm opacity-80">Imersif & luxury.</p>
          </div>
          <div className="m3-card bg-tertiary-container text-on-tertiary-container rounded-m3-xl p-6">
            <h3 className="text-xl font-bold mb-2">Akademik</h3>
            <p className="text-sm opacity-80">Tugas akhir & analisis.</p>
          </div>
        </div>
      </div>
    </section>
  );
}