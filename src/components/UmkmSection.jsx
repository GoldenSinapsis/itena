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
    <section id="umkm" className="scroll-mt-28 py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto lg:mt-[50px]">
      <div className="mb-8 max-w-3xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-[1.1] text-on-surface mb-3">
          {t.umkm.title}
        </h2>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">{t.umkm.subtitle}</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-4">
        <div className="lg:col-span-2 space-y-2">
          {t.umkm.packages.map((pkg) => {
            const Icon = iconMap[pkg.id] || Zap;
            const isActive = activePreview === pkg.id;
            return (
              <button
                key={pkg.id}
                onClick={() => handleSelect(pkg.id)}
                aria-pressed={isActive}
                className={`w-full cursor-pointer text-left p-3 rounded-m3-lg border transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c99a5c] ${
                  isActive
                    ? 'bg-[#fffaf3] border-[#ead6b8]'
                    : 'bg-white border-outline-variant/40 hover:border-[#dfd0bc] hover:bg-[#fffdfb]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div className={`w-8 h-8 rounded-m3-md flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-[#fbf2e5] text-[#9b6b32]' : 'bg-[#f8f5f1] text-on-surface-variant'
                  }`}>
                    <Icon size={16} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold mb-1 text-on-surface">{pkg.title}</h3>
                    <p className="text-[13px] leading-5 text-on-surface-variant">
                      {pkg.desc}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="lg:col-span-3 lg:self-start bg-white border border-outline-variant/40 rounded-m3-xl p-5 sm:p-6 flex flex-col"
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        >
          <div className="mb-4">
            <p className="text-xs font-semibold text-[#a9793e] uppercase tracking-wider mb-2">
              {t.umkm.label}
            </p>
            <h3 className="text-lg font-bold text-on-surface mb-2">{activePkg.title}</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">{activePkg.desc}</p>
          </div>

          <ul className="space-y-2 mb-5">
            {activePkg.features.map((f, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-on-surface">
                <span className="w-5 h-5 rounded-full bg-[#fbf2e5] text-[#a9793e] flex items-center justify-center shrink-0">
                  <Check size={12} />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between gap-4 pt-4 border-t border-outline-variant/40">
            <span className="text-sm font-semibold text-on-surface">{activePkg.price}</span>
            <button onClick={handleOrder} className="inline-flex items-center justify-center px-3.5 py-2 rounded-m3-full bg-[#fbf2e5] text-[#795624] text-xs font-semibold transition-colors hover:bg-[#f6e8d2]">
              {t.umkm.orderBtn} <ArrowRight size={14} className="ml-2" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}