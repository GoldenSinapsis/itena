import { useState, useRef, useEffect } from 'react';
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

function VideoThumb({ src, poster, fallback }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    if (isVisible) {
      ref.current.play().catch(() => {});
    } else {
      ref.current.pause();
    }
  }, [isVisible]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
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
      <div className="mb-12">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-on-surface mb-6">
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

      <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => {
            const txt = getProjectText(project, lang);
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-video overflow-hidden rounded-m3-xl bg-surface-container-highest">
                  {project.video ? (
                    <VideoThumb src={project.video} poster={project.media} fallback={project.media} />
                  ) : (
                    <img
                      src={project.media}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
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
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">{project.category}</span>
                  <h3 className="text-lg font-bold text-on-surface mt-1">{project.title}</h3>
                  <p className="text-sm text-on-surface-variant">{txt.client}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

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
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">{selectedProject.category}</span>
                      <h3 className="text-2xl font-bold text-on-surface mt-1 mb-6">{selectedProject.title}</h3>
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
                              <span key={s} className="px-3 py-1 rounded-m3-full bg-secondary-container text-on-secondary-container text-xs font-medium">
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