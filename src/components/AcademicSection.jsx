import { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Clock, ArrowRight } from 'lucide-react';
import { scrollEvents } from '../hooks/useLenis';

export default function AcademicSection({ t }) {
  const [deadline, setDeadline] = useState(t.academic.deadlines[0]);

  const handleConsult = () => {
    const message = `Halo itena., saya mahasiswa dan butuh bantuan tugas akademik dengan tenggat waktu *${deadline}*. Mohon info lebih lanjut.`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleDeadline = (d) => {
    setDeadline(d);
    scrollEvents.dispatchEvent(new Event('refresh'));
  };

  return (
    <section id="academic" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-surface-container-high rounded-m3-xl p-8 sm:p-12 lg:p-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-secondary mb-6">
              <GraduationCap size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">{t.academic.label}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.1] text-on-surface mb-4">
              {t.academic.title}
            </h2>
            <p className="text-on-surface-variant leading-relaxed mb-8 max-w-md">{t.academic.subtitle}</p>

            <div className="mb-8">
              <label className="flex items-center gap-2 text-sm font-medium text-on-surface mb-3">
                <Clock size={16} /> {t.academic.deadlineLabel}
              </label>
              <div className="flex flex-wrap gap-2">
                {t.academic.deadlines.map((d) => (
                  <button
                    key={d}
                    onClick={() => handleDeadline(d)}
                    className={`m3-chip ${deadline === d ? 'm3-chip-active' : 'm3-chip-inactive'}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleConsult} className="m3-btn-primary">
              {t.academic.cta} <ArrowRight size={18} className="ml-2" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {['Aplikasi/Web TA', 'Makalah & Laporan', 'Analisis Data', 'Presentasi'].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="bg-surface-container-lowest rounded-m3-xl p-6"
              >
                <div className="w-10 h-10 rounded-m3-lg bg-tertiary-container text-on-tertiary-container flex items-center justify-center mb-3 font-bold">
                  {i + 1}
                </div>
                <p className="text-sm font-semibold text-on-surface leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}