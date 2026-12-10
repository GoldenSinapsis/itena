import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink } from 'lucide-react';
import projects from '../data/projects.json';

export default function PortfolioSection({ t }) {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = [
    { key: 'all', label: t.portfolio.filters.all },
    { key: 'umkm', label: t.portfolio.filters.umkm },
    { key: 'luxury', label: t.portfolio.filters.luxury },
    { key: 'academic', label: t.portfolio.filters.academic },
  ];

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12">
        <span className="text-sm font-semibold text-primary uppercase tracking-wider">{t.portfolio.label}</span>
        <h2 className="text-4xl sm:text-5xl font-bold text-on-surface mt-4 mb-8">{t.portfolio.title}</h2>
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
        <AnimatePresence>
          {filtered.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedProject(project)}
              className="m3-card m3-card-hover cursor-pointer group overflow-hidden p-0"
            >
              <div className="relative aspect-video overflow-hidden rounded-t-m3-xl">
                <img
                  src={project.media}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => { e.target.src = 'https://placehold.co/600x400/E8DEF8/1D192B?text=' + project.title; }}
                />
                <div className="absolute inset-0 bg-on-surface/0 group-hover:bg-on-surface/20 transition-colors flex items-center justify-center">
                  <ExternalLink className="text-surface opacity-0 group-hover:opacity-100 transition-opacity" size={32} />
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold text-primary uppercase">{project.category}</span>
                <h3 className="text-lg font-bold text-on-surface mt-1">{project.title}</h3>
                <p className="text-sm text-on-surface-variant mt-1">{project.client}</p>
              </div>
            </motion.div>
          ))}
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
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface rounded-m3-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative">
                <img
                  src={selectedProject.media}
                  alt={selectedProject.title}
                  className="w-full aspect-video object-cover rounded-t-m3-xl"
                  onError={(e) => { e.target.src = 'https://placehold.co/800x450/E8DEF8/1D192B?text=' + selectedProject.title; }}
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-m3-full bg-surface/80 hover:bg-surface transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <span className="text-xs font-semibold text-primary uppercase">{selectedProject.category}</span>
                <h3 className="text-2xl font-bold text-on-surface mt-1 mb-4">{selectedProject.title}</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <h4 className="font-semibold text-on-surface mb-1">Klien</h4>
                    <p className="text-on-surface-variant">{selectedProject.client}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-on-surface mb-1">Masalah</h4>
                    <p className="text-on-surface-variant">{selectedProject.problem}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-on-surface mb-1">Solusi</h4>
                    <p className="text-on-surface-variant">{selectedProject.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-on-surface mb-1">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {selectedProject.stack.map((s) => (
                        <span key={s} className="px-3 py-1 rounded-m3-full bg-secondary-container text-on-secondary-container text-xs font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}