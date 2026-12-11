import { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, ShoppingCart, Utensils, Wallet, Check, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { scrollEvents } from '../hooks/useLenis';

const iconMap = {
  automation: Zap,
  landing: ShoppingCart,
  resto: Utensils,
  finance: Wallet,
};

export default function UmkmSection({ t }) {
  const { selectedPackage, setSelectedPackage } = useApp();
  const [activePreview, setActivePreview] = useState(t.umkm.packages[0].id);

  const activePkg = t.umkm.packages.find((p) => p.id === activePreview) || t.umkm.packages[0];

  const handleSelect = (id) => {
    setActivePreview(id);
    setSelectedPackage(t.umkm.packages.find((p) => p.id === id));
    scrollEvents.dispatchEvent(new Event('refresh'));
  };

  const handleOrder = () => {
    const pkg = t.umkm.packages.find((p) => p.id === activePreview);
    const message = `Halo itena., saya tertarik dengan paket *${pkg.title}* (${pkg.price}). Mohon info lebih lanjut.`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="umkm" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-16 max-w-3xl">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-on-surface mb-4">
          {t.umkm.title}
        </h2>
        <p className="text-lg text-on-surface-variant leading-relaxed">{t.umkm.subtitle}</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-3">
          {t.umkm.packages.map((pkg) => {
            const Icon = iconMap[pkg.id] || Zap;
            const isActive = activePreview === pkg.id;
            return (
              <motion.button
                key={pkg.id}
                onClick={() => handleSelect(pkg.id)}
                className={`w-full text-left p-5 rounded-m3-xl transition-colors duration-300 ${
                  isActive ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-low hover:bg-surface-container'
                }`}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-m3-lg flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-on-primary-container/10' : 'bg-primary/10 text-primary'
                  }`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold mb-1">{pkg.title}</h3>
                    <p className={`text-sm leading-relaxed ${isActive ? 'opacity-80' : 'text-on-surface-variant'}`}>
                      {pkg.desc}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          layout
          className="lg:col-span-3 bg-surface-container-low rounded-m3-xl p-8 sm:p-10 flex flex-col"
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        >
          <div className="mb-6">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
              {t.umkm.label}
            </p>
            <h3 className="text-2xl font-bold text-on-surface mb-2">{activePkg.title}</h3>
            <p className="text-on-surface-variant leading-relaxed">{activePkg.desc}</p>
          </div>

          <ul className="space-y-3 mb-8 flex-1">
            {activePkg.features.map((f, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-on-surface">
                <span className="w-6 h-6 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0">
                  <Check size={14} />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between pt-6 border-t border-outline-variant/40">
            <span className="text-lg font-semibold text-on-surface">{activePkg.price}</span>
            <button onClick={handleOrder} className="m3-btn-primary">
              {t.umkm.orderBtn} <ArrowRight size={18} className="ml-2" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}