import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play } from 'lucide-react';
import projects from '../data/projects.json';
import { scrollEvents } from '../hooks/useLenis';

function getProjectText(project, lang) {
  const fallback = {
    client: project.client || '',
    problem: project.problem || '',
    solution: project.solution || '',
  };
  return project.i18n?.[lang] || fallback;
}

function VideoThumb({ src, poster, fallback, isHovered }) {
  const ref = useRef(null);

  // Play saat hover, pause + reset ke awal saat tidak hover
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (isHovered) {
      // Pastikan mulai dari awal setiap kali hover
      try {
        video.currentTime = 0;
      } catch {
        // Abaikan jika metadata belum siap
      }
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isHovered]);

  // Cleanup: pause saat unmount
  useEffect(() => {
    const video = ref.current;
    return () => {
      if (video) video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      className="w-full h-full object-cover"
      onError={(e) => {
        e.target.style.display = 'none';
        if (e.target.nextSibling) e.target.nextSibling.style.display = 'block';
      }}
    >
      <img src={fallback} alt="fallback" className="hidden w-full h-full object-cover" />
    </video>
  );
}

function ProjectCard({ project, t, lang, onOpen }) {
  const txt = getProjectText(project, lang);
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerEnter = useCallback(() => setIsHovered(true), []);
  const handlePointerLeave = useCallback(() => setIsHovered(false), []);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      onClick={() => onOpen(project)}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className="group cursor-pointer w-[220px] sm:w-[260px] lg:w-[300px] shrink-0"
    >
      <div className="relative aspect-video overflow-hidden rounded-m3-xl bg-surface-container-highest shadow-md group-hover:shadow-xl transition-shadow">
        {project.video ? (
          <VideoThumb
            src={project.video}
            poster={project.media}
            fallback={project.media}
            isHovered={isHovered}
          />
        ) : (
          <img
            src={project.media}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            onError={(e) => {
              e.target.src = `https://placehold.co/600x400/E8DEF8/1D192B?text=${encodeURIComponent(project.title)}`;
            }}
          />
        )}
        <div className="absolute inset-0 bg-on-surface/0 group-hover:bg-on-surface/30 transition-colors flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-surface/90 text-on-surface px-4 py-2 rounded-m3-full text-sm font-medium flex items-center gap-2">
            {project.video && <Play size={14} />}
            {t.portfolio.viewCase}
          </span>
        </div>
      </div>
      <div className="pt-4">
        <span className="text-xs font-semibold text-primary uppercase tracking-wider">
          {project.category}
        </span>
        <h3 className="text-lg font-bold text-on-surface mt-1">{project.title}</h3>
        <p className="text-sm text-on-surface-variant line-clamp-1">{txt.client}</p>
      </div>
    </motion.div>
  );
}

// Marquee row: duplikat item 2x supaya loop mulus
function MarqueeRow({ items, direction = 'left', t, lang, onOpen }) {
  const duplicated = useMemo(() => [...items, ...items], [items]);
  if (duplicated.length === 0) return null;

  return (
    <div
      className="portfolio-marquee relative w-full overflow-hidden"
      data-direction={direction}
    >
      <div className={`portfolio-marquee__track portfolio-marquee__track--${direction}`}>
        {duplicated.map((project, idx) => (
          <ProjectCard
            key={`${project.id}-${idx}`}
            project={project}
            t={t}
            lang={lang}
            onOpen={onOpen}
          />
        ))}
      </div>
    </div>
  );
}

export default function PortfolioSection({ t, lang }) {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const modalRef = useRef(null);

  const filters = [
    { key: 'all', label: t.portfolio.filters.all },
    { key: 'umkm', label: t.portfolio.filters.umkm },
    { key: 'luxury', label: t.portfolio.filters.luxury },
    { key: 'academic', label: t.portfolio.filters.academic },
  ];

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  // Pecah 2 row: genap → kiri, ganjil → kanan
  const { rowA, rowB } = useMemo(() => {
    const a = [];
    const b = [];
    filtered.forEach((p, i) => (i % 2 === 0 ? a.push(p) : b.push(p)));
    return { rowA: a, rowB: b };
  }, [filtered]);

  useEffect(() => {
    scrollEvents.dispatchEvent(new Event('refresh'));
  }, [filter]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedProject]);

  return (
    <section id="portfolio" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Scoped CSS — marquee loop + responsive tanpa sentuh index.css */}
      <style>{`
        @keyframes pf-marquee-left {
          0%   { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes pf-marquee-right {
          0%   { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .portfolio-marquee {
          -webkit-mask-image: linear-gradient(to right, transparent 0, #000 6%, #000 94%, transparent 100%);
                  mask-image: linear-gradient(to right, transparent 0, #000 6%, #000 94%, transparent 100%);
        }
        .portfolio-marquee__track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          will-change: transform;
        }
        .portfolio-marquee__track--left {
          animation: pf-marquee-left 55s linear infinite;
        }
        .portfolio-marquee__track--right {
          animation: pf-marquee-right 55s linear infinite;
        }
        .portfolio-marquee:hover .portfolio-marquee__track,
        .portfolio-marquee:focus-within .portfolio-marquee__track {
          animation-play-state: paused;
        }
        @media (max-width: 640px) {
          .portfolio-marquee__track {
            gap: 1rem;
          }
          .portfolio-marquee__track--left,
          .portfolio-marquee__track--right {
            animation-duration: 75s;
          }
          .portfolio-marquee {
            -webkit-mask-image: linear-gradient(to right, transparent 0, #000 8%, #000 92%, transparent 100%);
                    mask-image: linear-gradient(to right, transparent 0, #000 8%, #000 92%, transparent 100%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .portfolio-marquee {
            -webkit-mask-image: none;
                    mask-image: none;
            overflow-x: auto;
          }
          .portfolio-marquee__track--left,
          .portfolio-marquee__track--right {
            animation: none;
          }
        }
      `}</style>

      <div className="mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-[1.1] text-on-surface mb-6">
          {t.portfolio.title}
        </h2>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`m3-chip ${filter === f.key ? 'm3-chip-active' : 'm3-chip-inactive'}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* MARQUEE LOOP — 2 row, arah berlawanan */}
      <div className="space-y-6 sm:space-y-8 -mx-4 sm:-mx-6 lg:-mx-8">
        {rowA.length > 0 && (
          <MarqueeRow items={rowA} direction="left" t={t} lang={lang} onOpen={setSelectedProject} />
        )}
        {rowB.length > 0 && (
          <MarqueeRow items={rowB} direction="right" t={t} lang={lang} onOpen={setSelectedProject} />
        )}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-on-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              ref={modalRef}
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface rounded-m3-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {(() => {
                const txt = getProjectText(selectedProject, lang);
                return (
                  <>
                    <div className="relative">
                      <img
                        src={selectedProject.media}
                        alt={selectedProject.title}
                        className="w-full aspect-video object-cover rounded-t-m3-xl"
                        onError={(e) => {
                          e.target.src = `https://placehold.co/800x450/E8DEF8/1D192B?text=${encodeURIComponent(selectedProject.title)}`;
                        }}
                      />
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="absolute top-4 right-4 p-2 rounded-m3-full bg-surface/80 hover:bg-surface transition-colors"
                        aria-label={t.portfolio.modal.close}
                      >
                        <X size={20} />
                      </button>
                    </div>
                    <div className="p-6 sm:p-8">
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                        {selectedProject.category}
                      </span>
                      <h3 className="text-2xl font-bold text-on-surface mt-1 mb-6">
                        {selectedProject.title}
                      </h3>
                      <div className="space-y-6 text-sm">
                        <div>
                          <h4 className="font-semibold text-on-surface mb-1">{t.portfolio.modal.client}</h4>
                          <p className="text-on-surface-variant leading-relaxed">{txt.client}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-on-surface mb-1">{t.portfolio.modal.problem}</h4>
                          <p className="text-on-surface-variant leading-relaxed">{txt.problem}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-on-surface mb-1">{t.portfolio.modal.solution}</h4>
                          <p className="text-on-surface-variant leading-relaxed">{txt.solution}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-on-surface mb-2">{t.portfolio.modal.stack}</h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedProject.stack.map((s) => (
                              <span
                                key={s}
                                className="px-3 py-1 rounded-m3-full bg-secondary-container text-on-secondary-container text-xs font-medium"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}