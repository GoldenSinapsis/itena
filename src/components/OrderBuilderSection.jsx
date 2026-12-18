import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function OrderBuilderSection({ t }) {
  const { selectedPackage } = useApp();
  const [form, setForm] = useState({
    name: '',
    service: t.order.form.services[0],
    budget: '',
    deadline: '',
    features: '',
  });

  useEffect(() => {
    if (selectedPackage) {
      setForm((prev) => ({
        ...prev,
        service: t.order.form.services[0],
        features: selectedPackage.title,
      }));
    }
  }, [selectedPackage, t.order.form.services]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Halo itena., saya ingin memesan jasa.\n\n*Nama:* ${form.name}\n*Layanan:* ${form.service}\n*Budget:* ${form.budget}\n*Target Selesai:* ${form.deadline}\n*Fitur Tambahan:* ${form.features}`;
    window.open(`https://wa.me/62895352067354?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="order" className="py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      <div className="mb-12">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-on-surface mb-4">
          {t.order.title}
        </h2>
        <p className="text-lg text-on-surface-variant leading-relaxed">{t.order.subtitle}</p>
      </div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        className="bg-surface-container-low rounded-m3-xl p-8 sm:p-10 space-y-6"
      >
        <div>
          <label className="block text-sm font-medium text-on-surface mb-2">{t.order.form.name}</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 rounded-m3-lg bg-surface-container-lowest border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-on-surface mb-2">{t.order.form.serviceType}</label>
          <div className="flex flex-wrap gap-2">
            {t.order.form.services.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => setForm({ ...form, service: s })}
                className={`m3-chip ${form.service === s ? 'm3-chip-active' : 'm3-chip-inactive'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">{t.order.form.budget}</label>
            <input
              type="text"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
              className="w-full px-4 py-3 rounded-m3-lg bg-surface-container-lowest border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              placeholder="Rp 2jt - 5jt"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">{t.order.form.deadline}</label>
            <input
              type="text"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              className="w-full px-4 py-3 rounded-m3-lg bg-surface-container-lowest border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              placeholder="2 Minggu"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-on-surface mb-2">{t.order.form.features}</label>
          <textarea
            rows={3}
            value={form.features}
            onChange={(e) => setForm({ ...form, features: e.target.value })}
            className="w-full px-4 py-3 rounded-m3-lg bg-surface-container-lowest border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
            placeholder="Contoh: Integrasi WhatsApp, Dashboard Admin, dll."
          />
        </div>

        <button type="submit" className="m3-btn-primary w-full">
          <Send size={18} className="mr-2" /> {t.order.form.submit}
        </button>
      </motion.form>
    </section>
  );
}
