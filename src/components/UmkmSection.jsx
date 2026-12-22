import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Zap, ShoppingCart, Check, ArrowRight,
  X, Clock, RefreshCw, MessageCircle, Store, Box, Sparkles, ShieldCheck, Globe
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { scrollEvents } from '../hooks/useLenis';

const WHATSAPP_NUMBER = '62895352067354';

const iconMap = {
  landing: ShoppingCart,
  company: Store,
  'company-pro': Sparkles,
  'toko-katalog': Box,
  'toko-online-pro': Zap,
};

const packageOrder = [
  'landing',
  'company',
  'company-pro',
  'toko-katalog',
  'toko-online-pro',
];

const packageTheme = {
  landing: {
    chipActive: 'bg-tertiary text-on-tertiary border-tertiary',
    chipInactive: 'text-tertiary/90 hover:bg-tertiary/10',
    iconActive: 'bg-black/10 text-on-tertiary',
    badge: 'bg-tertiary/15 text-tertiary',
  },
  company: {
    chipActive: 'bg-primary text-on-primary border-primary',
    chipInactive: 'text-primary/80 hover:bg-primary/10',
    iconActive: 'bg-white/15 text-white',
    badge: 'bg-primary/10 text-primary',
  },
  'company-pro': {
    chipActive: 'bg-secondary text-on-secondary border-secondary',
    chipInactive: 'text-secondary/80 hover:bg-secondary/10',
    iconActive: 'bg-white/15 text-white',
    badge: 'bg-secondary/10 text-secondary',
  },
  'toko-katalog': {
    chipActive: 'bg-primary-container text-on-primary-container border-primary-container',
    chipInactive: 'text-on-primary-container/80 hover:bg-primary-container/40',
    iconActive: 'bg-primary/15 text-primary',
    badge: 'bg-primary-container/60 text-on-primary-container',
  },
  'toko-online-pro': {
    chipActive: 'bg-primary text-on-primary border-primary',
    chipInactive: 'text-primary/80 hover:bg-primary/10',
    iconActive: 'bg-white/15 text-white',
    badge: 'bg-primary/10 text-primary',
  },
};

export default function UmkmSection({ t }) {
  const { setSelectedPackage } = useApp();
  const [activePreview, setActivePreview] = useState('landing');
  const [modalPkg, setModalPkg] = useState(null);

  const packages = [...t.umkm.packages].sort(
    (a, b) => packageOrder.indexOf(a.id) - packageOrder.indexOf(b.id)
  );

  const activePkg = packages.find((p) => p.id === activePreview) || packages[0];

  const handleSelect = (id) => {
    setActivePreview(id);
    setSelectedPackage(packages.find((p) => p.id === id));
    scrollEvents.dispatchEvent(new Event('refresh'));
  };

  const openModal = (pkg) => setModalPkg(pkg);
  const closeModal = () => setModalPkg(null);

  const handleSendWhatsApp = () => {
    if (!modalPkg) return;
    const message = `Halo itena., saya tertarik dengan paket *${modalPkg.title}* (${modalPkg.price}). Mohon info lebih lanjut.\n\n_Estimasi: ${modalPkg.eta}._\n_${t.umkm.warrantyNote}_\n_${t.umkm.domainNote}_\n_${t.umkm.taxNote}_`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
    closeModal();
  };

  useEffect(() => {
    if (!modalPkg) return;
    const onKey = (e) => { if (e.key === 'Escape') closeModal(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [modalPkg]);

  return (
    <section id="umkm" className="scroll-mt-28 py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto lg:mt-[50px]">
      <div className="mb-8 max-w-3xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-[1.1] text-on-surface mb-3">
          {t.umkm.title}
        </h2>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">{t.umkm.subtitle}</p>
      </div>

      <div>
        {/* Tabs menu */}
        <div className="-my-1 mb-3 py-1 sm:overflow-x-auto">
          <div
            role="group"
            aria-label="Pilih paket"
            className="flex w-full flex-col items-stretch gap-1 rounded-2xl border border-[#e9e3da] bg-[#f5f2ed] p-1.5 sm:w-max sm:min-w-full sm:flex-row sm:items-center sm:rounded-full"
          >
            {packages.map((pkg) => {
              const Icon = iconMap[pkg.id] || Zap;
              const isActive = activePreview === pkg.id;
              const theme = packageTheme[pkg.id] || packageTheme.landing;
              return (
                <button
                  key={pkg.id}
                  onClick={() => handleSelect(pkg.id)}
                  aria-pressed={isActive}
                  className={`inline-flex w-full cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary sm:w-auto sm:shrink-0 sm:whitespace-nowrap sm:rounded-full ${
                    isActive
                      ? `${theme.chipActive} shadow-sm`
                      : `border-transparent bg-transparent ${theme.chipInactive}`
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
                      isActive ? theme.iconActive : 'bg-black/5'
                    }`}
                  >
                    <Icon size={14} />
                  </span>
                  <span>{pkg.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Kartu detail paket aktif */}
        <motion.div
          layout
          className="bg-white border border-outline-variant/40 rounded-m3-xl p-5 sm:p-6 flex flex-col"
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        >
          <div className="mb-4">
            <p className={`inline-block text-xs font-semibold uppercase tracking-wider mb-2 px-2.5 py-1 rounded-m3-full ${(packageTheme[activePkg.id] || packageTheme.landing).badge}`}>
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

          {/* Hint member — tanpa total member */}
          <div className="rounded-m3-lg bg-surface-container-low p-3 mb-4 space-y-1.5">
            <p className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
              Info Perpanjangan & Member
            </p>
            <p className="text-xs text-on-surface-variant">{activePkg.renewalHint}</p>
            <p className="text-xs text-on-surface-variant">{activePkg.memberHint}</p>
            <p className="text-xs text-primary font-medium flex items-start gap-1.5">
              <ShieldCheck size={13} className="mt-0.5 shrink-0" />
              {activePkg.memberBenefit}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 pt-4 border-t border-outline-variant/40">
            <div className="text-left">
              <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-0.5">
                {t.order?.form?.priceLabel || 'Estimasi Harga'}
              </p>
              <p className="text-lg font-extrabold text-on-surface">{activePkg.price}</p>
              <p className="text-[11px] text-on-surface-variant mt-0.5">{activePkg.eta}</p>
            </div>
            <button
              onClick={() => openModal(activePkg)}
              className="inline-flex items-center justify-center px-3.5 py-2 rounded-m3-full bg-[#fbf2e5] text-[#795624] text-xs font-semibold transition-colors hover:bg-[#f6e8d2]"
            >
              {t.umkm.orderBtn} <ArrowRight size={14} className="ml-2" />
            </button>
          </div>
        </motion.div>

        {/* Note-note di bawah kartu */}
        <div className="mt-4 space-y-1.5">
          {t.umkm.warrantyNote && (
            <p className="flex items-start gap-1.5 text-xs text-on-surface-variant">
              <ShieldCheck size={13} className="mt-0.5 shrink-0 text-primary" />
              {t.umkm.warrantyNote}
            </p>
          )}
          {t.umkm.domainNote && (
            <p className="flex items-start gap-1.5 text-xs text-on-surface-variant">
              <Globe size={13} className="mt-0.5 shrink-0 text-primary" />
              {t.umkm.domainNote}
            </p>
          )}
          {t.umkm.taxNote && (
            <p className="text-xs text-on-surface-variant italic">{t.umkm.taxNote}</p>
          )}
          {t.umkm.customNote && (
            <p className="text-xs text-on-surface-variant">{t.umkm.customNote}</p>
          )}
        </div>
      </div>

      {/* MODAL DETAIL PAKET */}
      <AnimatePresence>
        {modalPkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-on-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface rounded-m3-xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-outline-variant/40 shadow-2xl"
            >
              <div className="relative p-6 sm:p-8">
                <button
                  onClick={closeModal}
                  aria-label={t.portfolio?.modal?.close || 'Tutup'}
                  className="absolute top-4 right-4 p-2 rounded-m3-full bg-surface-container-low hover:bg-surface-container transition-colors"
                >
                  <X size={18} />
                </button>

                <p className={`inline-block text-xs font-semibold uppercase tracking-wider mb-2 px-2.5 py-1 rounded-m3-full ${(packageTheme[modalPkg.id] || packageTheme.landing).badge}`}>
                  {t.umkm.label}
                </p>

                <h3 className="text-xl sm:text-2xl font-bold text-on-surface mb-1 pr-8">
                  {modalPkg.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                  {modalPkg.desc}
                </p>

                <div className="rounded-m3-xl bg-surface-container-low p-4 sm:p-5 mb-6 flex items-end justify-between">
                  <div>
                    <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                      Harga Paket
                    </p>
                    <p className="text-2xl font-extrabold text-on-surface">{modalPkg.price}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-m3-full ${(packageTheme[modalPkg.id] || packageTheme.landing).badge}`}>
                    {t.umkm.label}
                  </span>
                </div>

                <div className="mb-6">
                  <p className="text-xs font-semibold text-on-surface uppercase tracking-wider mb-3">
                    Rincian Paket
                  </p>
                  <ul className="space-y-2.5">
                    {modalPkg.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-on-surface">
                        <span className="w-5 h-5 mt-0.5 rounded-full bg-[#fbf2e5] text-[#a9793e] flex items-center justify-center shrink-0">
                          <Check size={12} />
                        </span>
                        <span className="leading-relaxed">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Estimasi + hint perpanjangan */}
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="rounded-m3-lg bg-surface-container-low p-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                      <Clock size={13} /> Estimasi
                    </div>
                    <p className="text-sm font-semibold text-on-surface">{modalPkg.eta}</p>
                  </div>
                  <div className="rounded-m3-lg bg-surface-container-low p-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                      <RefreshCw size={13} /> Perpanjangan
                    </div>
                    <p className="text-sm font-semibold text-on-surface">{modalPkg.renewalHint}</p>
                  </div>
                </div>

                <div className="rounded-m3-lg bg-surface-container-low p-3 mb-6">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                    <Sparkles size={13} /> Member
                  </div>
                  <p className="text-sm font-semibold text-on-surface">{modalPkg.memberHint}</p>
                  <p className="mt-1.5 text-xs text-primary font-medium flex items-start gap-1.5">
                    <ShieldCheck size={13} className="mt-0.5 shrink-0" />
                    {modalPkg.memberBenefit}
                  </p>
                </div>

                {/* Note garansi, domain, pajak */}
                <div className="space-y-1.5 mb-5">
                  {t.umkm.warrantyNote && (
                    <p className="flex items-start gap-1.5 text-[11px] text-on-surface-variant">
                      <ShieldCheck size={12} className="mt-0.5 shrink-0 text-primary" />
                      {t.umkm.warrantyNote}
                    </p>
                  )}
                  {t.umkm.domainNote && (
                    <p className="flex items-start gap-1.5 text-[11px] text-on-surface-variant">
                      <Globe size={12} className="mt-0.5 shrink-0 text-primary" />
                      {t.umkm.domainNote}
                    </p>
                  )}
                  {t.umkm.taxNote && (
                    <p className="text-[11px] text-on-surface-variant italic">{t.umkm.taxNote}</p>
                  )}
                </div>

                <button onClick={handleSendWhatsApp} className="m3-btn-primary w-full">
                  <MessageCircle size={17} className="mr-2" />
                  Lanjut ke WhatsApp
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}