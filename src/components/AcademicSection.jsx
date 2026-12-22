import { useState } from 'react';
import { ArrowRight, BarChart3, Clock, Code2, FileText, GraduationCap, Presentation, Sparkles, ShieldCheck } from 'lucide-react';
import { scrollEvents } from '../hooks/useLenis';

const services = [
  { title: 'Aplikasi/Web TA', Icon: Code2 },
  { title: 'Makalah & Laporan', Icon: FileText },
  { title: 'Analisis Data', Icon: BarChart3 },
  { title: 'Presentasi', Icon: Presentation },
];

export default function AcademicSection({ t }) {
  const [deadline, setDeadline] = useState(t.academic.deadlines[0]);

  const handleConsult = () => {
    const message = `Halo itena., saya butuh bantuan tugas akademik (jasa joki/tugas) dengan tenggat waktu *${deadline}*. Mohon info lebih lanjut.`;
    window.open(`https://wa.me/62895352067354?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleDeadline = (d) => {
    setDeadline(d);
    scrollEvents.dispatchEvent(new Event('refresh'));
  };

  return (
    <section id="academic" className="academic-section py-10 px-4 sm:px-6 lg:px-8">
      <div className="academic-section__panel max-w-6xl mx-auto">
        <div className="academic-section__intro">
          <div className="academic-section__intro-copy">
            <div className="inline-flex items-center gap-2 text-secondary mb-2">
              <GraduationCap size={16} />
              <span className="text-xs font-semibold uppercase tracking-wider">{t.academic.label}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight leading-[1.1] text-on-surface mb-2">
              {t.academic.title}
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-2xl">
              {t.academic.subtitle}
            </p>
            {t.academic.jokiPrice && (
              <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-tertiary bg-tertiary/10 px-3 py-1.5 rounded-m3-full">
                <Sparkles size={13} />
                <span>{t.academic.jokiPrice}</span>
                <span className="font-normal text-on-surface-variant">— {t.academic.jokiNote}</span>
              </p>
            )}
            <div className="mt-3 space-y-1">
              {t.academic.warrantyNote && (
                <p className="flex items-start gap-1.5 text-[11px] text-on-surface-variant">
                  <ShieldCheck size={12} className="mt-0.5 shrink-0 text-primary" />
                  {t.academic.warrantyNote}
                </p>
              )}
              {t.academic.taxNote && (
                <p className="text-[11px] text-on-surface-variant italic">{t.academic.taxNote}</p>
              )}
            </div>
          </div>
        </div>

        <div className="academic-section__controls">
          <div>
            <label className="flex items-center gap-2 text-xs font-medium text-on-surface mb-2">
              <Clock size={14} /> {t.academic.deadlineLabel}
            </label>
            <div className="flex flex-wrap gap-2">
              {t.academic.deadlines.map((d) => (
                <button
                  key={d}
                  onClick={() => handleDeadline(d)}
                  aria-pressed={deadline === d}
                  className={`academic-section__deadline ${deadline === d ? 'is-active' : ''}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <button onClick={handleConsult} className="academic-btn">
            <span className="academic-btn__text-container">
              <span className="academic-btn__text">{t.academic.cta}</span>
            </span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="academic-section__services">
          {services.map(({ title, Icon }, index) => (
            <div
              key={title}
              className="academic-service-card"
              data-text={title}
              style={{ '--card-rotation': `${[-4, -1.5, 1.5, 4][index]}deg` }}
            >
              <Icon size={28} strokeWidth={1.7} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}