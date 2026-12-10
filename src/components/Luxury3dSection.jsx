import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Box } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Luxury3dSection({ t }) {
  const sectionRef = useRef(null);
  const parallaxRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(parallaxRef.current, {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="luxury" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-on-surface rounded-m3-xl overflow-hidden">
          <div ref={parallaxRef} className="absolute inset-0 opacity-30">
            <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-tertiary blur-[100px]" />
            <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-primary blur-[120px]" />
          </div>
          <div className="relative z-10 p-12 sm:p-20 lg:p-28">
            <div className="flex items-center gap-2 text-tertiary mb-6">
              <Box size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">{t.luxury.label}</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-surface mb-6 max-w-3xl leading-tight">
              {t.luxury.title}
            </h2>
            <p className="text-lg text-surface/70 max-w-xl mb-10">{t.luxury.subtitle}</p>
            <a href="#order" className="inline-flex items-center gap-2 bg-tertiary text-on-tertiary px-8 py-4 rounded-m3-full font-semibold hover:bg-tertiary/90 transition-colors">
              {t.luxury.cta} <ArrowUpRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}