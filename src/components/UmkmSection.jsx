import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, ShoppingCart, Utensils, Wallet, Check } from 'lucide-react';

const iconMap = {
  automation: Zap,
  landing: ShoppingCart,
  resto: Utensils,
  finance: Wallet,
};

export default function UmkmSection({ t }) {
  const [selected, setSelected] = useState(null);

  const handleOrder = (pkg) => {
    const message = `Halo itena., saya tertarik dengan paket *${pkg.title}* (${pkg.price}). Mohon info lebih lanjut.`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="umkm" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-16">
        <span className="text-sm font-semibold text-primary uppercase tracking-wider">{t.umkm.label}</span>
        <h2 className="text-4xl sm:text-5xl font-bold text-on-surface mt-4 mb-4">{t.umkm.title}</h2>
        <p className="text-lg text-on-surface-variant max-w-2xl">{t.umkm.subtitle}</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {t.umkm.packages.map((pkg, idx) => {
          const Icon = iconMap[pkg.id] || Zap;
          const isLarge = idx === 0;
          return (
            <motion.div
              key={pkg.id}
              layout
              onClick={() => setSelected(selected === pkg.id ? null : pkg.id)}
              className={`m3-card m3-card-hover cursor-pointer ${
                isLarge ? 'md:col-span-2 bg-primary-container text-on-primary-container' : 'bg-surface-container-low'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className={`w-12 h-12 rounded-m3-lg flex items-center justify-center mb-4 ${
                isLarge ? 'bg-on-primary-container/10' : 'bg-primary/10 text-primary'
              }`}>
                <Icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">{pkg.title}</h3>
              <p className={`text-sm mb-4 ${isLarge ? 'opacity-80' : 'text-on-surface-variant'}`}>{pkg.desc}</p>
              <p className="text-sm font-semibold mb-4">{pkg.price}</p>

              <AnimatePresence>
                {selected === pkg.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <ul className="space-y-2 mb-4 pt-4 border-t border-current/10">
                      {pkg.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <Check size={16} /> {f}
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleOrder(pkg); }}
                      className={`w-full py-2 rounded-m3-full text-sm font-semibold transition-colors ${
                        isLarge ? 'bg-on-primary-container text-primary-container' : 'bg-primary text-on-primary'
                      }`}
                    >
                      {t.umkm.orderBtn}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}