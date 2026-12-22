import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Wrench, Car, Layers } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  {
    id: 'scene1',
    label: 'Body Kit Fitment',
    image: '/projects/autofit-bodykit.jpg',
    fallback: 'https://placehold.co/800x600/21005D/EADDFF?text=Body+Kit+Fitment',
  },
  {
    id: 'scene2',
    label: 'Wheel & Stance Preview',
    image: '/projects/autofit-wheels.jpg',
    fallback: 'https://placehold.co/800x600/2D1600/FFDDB3?text=Wheel+%26+Stance',
  },
];

export default function Luxury3dSection({ t }) {
  const sectionRef = useRef(null);
  const parallaxRef = useRef(null);
  const [activeScene, setActiveScene] = useState(0);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(springY, [0, 1], [6, -6]);
  const rotateY = useTransform(springX, [0, 1], [-6, 6]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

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

  const handlePointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleReset = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const scene = scenes[activeScene];

  return (
    <section id="luxury" ref={sectionRef} className="py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 max-w-3xl">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-[1.1] text-on-surface mb-2">
            {t.luxury.title}
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">{t.luxury.subtitle}</p>
        </div>

        <div className="relative bg-on-surface rounded-m3-xl overflow-hidden">
          <div ref={parallaxRef} className="absolute inset-0 opacity-40">
            <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-tertiary blur-[100px]" />
            <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-primary blur-[120px]" />
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-5 p-4 sm:p-5 lg:p-6">
            <div className="flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-tertiary mb-3">
                <Car size={14} />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Part Fitment Showcase
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-surface mb-2 leading-tight">
                Lihat Part Terpasang Sebelum Beli
              </h3>
              <p className="text-xs sm:text-sm text-surface/70 leading-relaxed mb-4 max-w-md">
                Gerakkan kursor di atas stage untuk melihat detail part dari berbagai sudut.
                Pilih kategori untuk mengecek kecocokan part dengan tipe dan tahun mobil Anda.
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {scenes.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveScene(i)}
                    className={`px-2.5 py-1 rounded-m3-full text-[11px] font-medium transition-colors ${
                      activeScene === i
                        ? 'bg-tertiary text-on-tertiary'
                        : 'bg-surface/10 text-surface/70 hover:bg-surface/20'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#order"
                  className="inline-flex items-center gap-2 bg-tertiary text-on-tertiary px-3 py-2 rounded-m3-full text-xs font-semibold hover:bg-tertiary/90 transition-colors w-fit"
                >
                  {t.luxury.cta} <ArrowUpRight size={14} />
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs text-surface/60">
                  <Wrench size={14} /> Fitment real-time by merk, model & tahun
                </span>
              </div>

              {t.luxury.note && (
                <p className="mt-3 text-[11px] text-surface/50 max-w-md">
                  {t.luxury.note}
                </p>
              )}
            </div>

            <motion.div
              onPointerMove={handlePointer}
              onPointerLeave={handleReset}
              style={{ rotateX, rotateY, transformPerspective: 1000 }}
              className="relative aspect-[16/9] rounded-m3-xl overflow-hidden bg-surface-container-highest"
            >
              <img
                key={scene.id}
                src={scene.image}
                alt={scene.label}
                className="w-full h-full object-cover"
                onError={(e) => {
                  if (e.target.src !== scene.fallback) e.target.src = scene.fallback;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 text-surface">
                <Layers size={16} />
                <span className="text-sm font-medium">{scene.label}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}