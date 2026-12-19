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

const packageOrder = ['automation', 'landing', 'resto', 'finance'];

export default function UmkmSection({ t }) {
  const { setSelectedPackage } = useApp();
  const [activePreview, setActivePreview] = useState('automation');
  const packages = [...t.umkm.packages].sort(
    (a, b) => packageOrder.indexOf(a.id) - packageOrder.indexOf(b.id)
  );

  const activePkg = packages.find((p) => p.id === activePreview) || packages[0];

  const handleSelect = (id) => {
    setActivePreview(id);
    setSelectedPackage(packages.find((p) => p.id === id));
    scrollEvents.dispatchEvent(new Event('refresh'));
  };

  const handleOrder = () => {
    const message = `Halo itena., saya tertarik dengan paket *${activePkg.title}* (${activePkg.price}). Mohon info lebih lanjut.`;
    window.open(`https://wa.me/62895352067354?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="umkm" className="scroll-mt-28 py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto lg:mt-[50px]">
      <div className="mb-8 max-w-3xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-[1.1] text-on-surface mb-3">
          {t.umkm.title}
        </h2>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">{t.umkm.subtitle}</p>
      </div>

      <div>
        <div className="-my-1 mb-3 py-1 sm:overflow-x-auto">
          <div
            role="group"
            aria-label="Pilih paket"
            className="flex w-full flex-col items-stretch gap-1 rounded-2xl border border-[#e9e3da] bg-[#f5f2ed] p-1.5 sm:w-max sm:min-w-full sm:flex-row sm:items-center sm:rounded-full"
          >
            {packages.map((pkg) => {
              const Icon = iconMap[pkg.id] || Zap;
              const isActive = activePreview === pkg.id;
              return (
                <button
                  key={pkg.id}
                  onClick={() => handleSelect(pkg.id)}
                  aria-pressed={isActive}
                  className={`inline-flex w-full cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c99a5c] sm:w-auto sm:shrink-0 sm:whitespace-nowrap sm:rounded-full ${
                    isActive
                      ? 'border-[#e8dfd2] bg-white text-on-surface shadow-sm'
                      : 'border-transparent bg-transparent text-on-surface-variant hover:bg-white/70'
                  }`}
                >
                  <Icon size={15} className={isActive ? 'text-[#9b6b32]' : ''} />
                  <span>{pkg.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="bg-white border border-outline-variant/40 rounded-m3-xl p-5 sm:p-6 flex flex-col"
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