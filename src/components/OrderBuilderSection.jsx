import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  Box,
  Check,
  GraduationCap,
  MessageCircle,
  Send,
  Sparkles,
  Store,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const serviceIcons = [Store, Box, GraduationCap, Sparkles];
const serviceTransitions = { type: 'spring', stiffness: 420, damping: 32 };

function FloatingField({ id, label, value, onChange, placeholder, type = 'text', required = false }) {
  return (
    <div className="brief-floating-field">
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder=" "
        aria-label={label}
        autoComplete={id === 'brief-name' ? 'name' : undefined}
      />
      <label htmlFor={id}>{label}</label>
      {placeholder && <span className="brief-field-hint">{placeholder}</span>}
    </div>
  );
}

function WhatsAppPreview({ form, otherService, t, isTyping, reduceMotion }) {
  const { preview, priceMap, priceLabel, taxNote, warrantyNote, domainNote } = t.order.form;
  const service = form.service === t.order.form.otherService
    ? otherService || `[${t.order.form.otherService}]`
    : form.service;
  const estPrice = priceMap?.[form.service] || priceMap?.['Lainnya'] || priceMap?.['Other'] || 'Sesuai scope';

  const lines = [
    [`${t.order.form.name}:`, form.name || `[${t.order.form.name}]`],
    [`${t.order.form.serviceType}:`, service || `[${t.order.form.serviceType}]`],
    [`${priceLabel || 'Estimasi Harga'}:`, estPrice],
    [`${t.order.form.budget}:`, form.budget || `[${t.order.form.budget}]`],
    [`${t.order.form.deadline}:`, form.deadline || `[${t.order.form.deadline}]`],
    [`${t.order.form.features}:`, form.features || `[${t.order.form.features}]`],
  ];

  return (
    <div className="brief-preview-card">
      <div className="mb-4 flex items-center justify-between gap-3 lg:mb-2">
        <div className="flex items-center gap-2 text-on-surface">
          <span className="grid size-9 place-items-center rounded-full bg-primary/10 text-primary lg:size-8">
            <MessageCircle size={17} />
          </span>
          <div>
            <h3 className="text-sm font-bold">{preview.title}</h3>
            <p className="text-xs text-on-surface-variant">{preview.hint}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-2.5 py-1 text-[10px] font-semibold text-on-surface-variant">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          WhatsApp
        </span>
      </div>

      <div className="brief-chat-surface">
        <AnimatePresence mode="wait" initial={false}>
          {isTyping ? (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="brief-typing-bubble"
              aria-label={preview.typing}
            >
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  animate={{ opacity: [0.35, 1, 0.35], y: [0, -2, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: dot * 0.12 }}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="message"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 8, scale: reduceMotion ? 1 : 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="brief-message-bubble"
              aria-live="polite"
              aria-label={`${preview.messageLabel}. ${lines.map(([label, value]) => `${label} ${value}`).join('. ')}`}
            >
              <p className="mb-2 text-sm font-semibold text-primary lg:mb-1 lg:text-xs">
                Halo itena., saya ingin memesan jasa.
              </p>
              <div className="space-y-1.5 text-xs leading-relaxed text-on-surface-variant lg:space-y-1 lg:text-[11px]">
                {lines.map(([label, value]) => (
                  <p key={label} className={value.startsWith('[') ? 'brief-placeholder' : ''}>
                    <span className="font-semibold text-on-surface">{label}</span>{' '}
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={value}
                        initial={{ opacity: 0, y: reduceMotion ? 0 : 3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reduceMotion ? 0 : -3 }}
                        transition={{ duration: reduceMotion ? 0.15 : 0.22 }}
                      >
                        {value}
                      </motion.span>
                    </AnimatePresence>
                  </p>
                ))}
              </div>
              {(warrantyNote || domainNote || taxNote) && (
                <div className="mt-2 space-y-0.5 text-[10px] italic text-on-surface-variant/70">
                  {warrantyNote && <p>{warrantyNote}</p>}
                  {domainNote && <p>{domainNote}</p>}
                  {taxNote && <p>{taxNote}</p>}
                </div>
              )}
              <div className="mt-2 flex items-center justify-end gap-1 text-[10px] text-on-surface-variant/70">
                <span>12:08</span>
                <Check size={12} className="text-primary" aria-label={preview.sent} />
                <Check size={12} className="-ml-2 text-primary" aria-hidden="true" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function OrderBuilderSection({ t }) {
  const { selectedPackage } = useApp();
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState({
    name: '',
    service: t.order.form.services[0],
    budget: '',
    deadline: '',
    features: '',
  });
  const [otherService, setOtherService] = useState('');
  const [isTyping, setIsTyping] = useState(!reduceMotion);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const buttonRef = useRef(null);
  const magneticX = useMotionValue(0);
  const magneticY = useMotionValue(0);
  const springX = useSpring(magneticX, { stiffness: 260, damping: 20 });
  const springY = useSpring(magneticY, { stiffness: 260, damping: 20 });

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setTimeout(() => setIsTyping(false), 650);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (selectedPackage) {
      setForm((prev) => ({
        ...prev,
        service: t.order.form.services[0],
        features: selectedPackage.title,
      }));
    }
  }, [selectedPackage, t.order.form.services]);

  const updateForm = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleMagneticMove = (event) => {
    if (reduceMotion || !buttonRef.current) return;
    const bounds = buttonRef.current.getBoundingClientRect();
    magneticX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 16);
    magneticY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 16);
  };

  const resetMagnetic = () => {
    magneticX.set(0);
    magneticY.set(0);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const service = form.service === t.order.form.otherService ? otherService : form.service;
    const estPrice = t.order.form.priceMap?.[form.service]
      || t.order.form.priceMap?.['Lainnya']
      || t.order.form.priceMap?.['Other']
      || 'Sesuai scope';
    const message = `Halo itena., saya ingin memesan jasa.\n\n*Nama:* ${form.name}\n*Layanan:* ${service}\n*Estimasi Harga:* ${estPrice}\n*Budget:* ${form.budget}\n*Target Selesai:* ${form.deadline}\n*Fitur Tambahan:* ${form.features}\n\n_${t.order.form.warrantyNote || ''}_\n_${t.order.form.domainNote || ''}_\n_${t.order.form.taxNote || ''}_`;
    const whatsappUrl = `https://wa.me/62895352067354?text=${encodeURIComponent(message)}`;
    setIsSubmitted(true);

    const whatsappWindow = window.open('about:blank', '_blank');
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      window.setTimeout(() => {
        whatsappWindow.location.href = whatsappUrl;
      }, 600);
    } else {
      window.open(whatsappUrl, '_blank');
    }
    window.setTimeout(() => setIsSubmitted(false), 1600);
  };

  const titleWords = t.order.title.split(' ');
  const serviceOptions = [
    ...t.order.form.services.map((service, index) => ({
      service,
      description: t.order.form.serviceDescriptions[index],
      Icon: serviceIcons[index],
    })),
    {
      service: t.order.form.otherService,
      description: t.order.form.serviceDescriptions[3],
      Icon: serviceIcons[3],
    },
  ];
  const formVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.09 },
    },
  };
  const fieldVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0.2 : 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const currentEstimate = t.order.form.priceMap?.[form.service]
    || t.order.form.priceMap?.['Lainnya']
    || t.order.form.priceMap?.['Other']
    || 'Sesuai scope';

  return (
    <section
      id="order"
      className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:pb-10"
    >
      <div className="brief-section-glow" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-x-12 lg:gap-y-6">
        <header className="order-1 self-start lg:col-start-1 lg:row-start-1">
          <motion.h2
            aria-label={t.order.title}
            className="mb-4 text-4xl font-bold leading-[1.08] tracking-tight text-on-surface sm:text-5xl lg:mb-3 lg:text-4xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: reduceMotion ? 0 : 0.06 },
              },
            }}
          >
            {titleWords.map((word, index) => (
              <span key={`${word}-${index}`} className="mr-[0.25em] inline-block overflow-hidden pb-1">
                <motion.span
                  aria-hidden="true"
                  className="inline-block"
                  variants={{
                    hidden: { opacity: 0, y: reduceMotion ? 0 : '105%' },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: reduceMotion ? 0.2 : 0.48, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.h2>
          <p className="mb-7 max-w-xl text-base leading-relaxed text-on-surface-variant sm:text-lg lg:mb-4 lg:text-base">
            {t.order.subtitle}
          </p>
        </header>

        <motion.form
          onSubmit={handleSubmit}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={formVariants}
          className="brief-form-card order-2 space-y-6 rounded-m3-xl p-5 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:space-y-3 lg:p-5"
        >
          <motion.div variants={fieldVariants}>
            <FloatingField
              id="brief-name"
              label={t.order.form.name}
              value={form.name}
              onChange={(event) => updateForm('name', event.target.value)}
              placeholder="John Doe"
              required
            />
          </motion.div>

          <motion.fieldset variants={fieldVariants} className="min-w-0">
            <legend className="mb-3 text-sm font-semibold text-on-surface lg:mb-2">
              {t.order.form.serviceType}
            </legend>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:gap-2">
              {serviceOptions.map(({ service, description, Icon }) => {
                const isSelected = form.service === service;
                return (
                  <label
                    key={service}
                    className={`brief-service-card ${isSelected ? 'is-selected' : ''}`}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        event.preventDefault();
                        updateForm('service', service);
                      }
                    }}
                  >
                    <input
                      type="radio"
                      name="brief-service"
                      value={service}
                      checked={isSelected}
                      onChange={() => updateForm('service', service)}
                      aria-label={`${service}. ${description}`}
                    />
                    {isSelected && (
                      <motion.span
                        layoutId="brief-service-indicator"
                        className="brief-service-indicator"
                        transition={serviceTransitions}
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 flex min-h-24 flex-col items-start lg:min-h-0">
                      <motion.span
                        animate={{ scale: isSelected ? 1.08 : 1 }}
                        transition={serviceTransitions}
                        className={`mb-2 grid size-8 place-items-center rounded-xl lg:mb-1 lg:size-7 ${
                          isSelected ? 'bg-primary text-white' : 'bg-surface-container text-primary'
                        }`}
                      >
                        <Icon size={16} aria-hidden="true" />
                      </motion.span>
                      <span className="text-xs font-bold leading-tight text-on-surface">{service}</span>
                      <span className="mt-1 text-[10px] leading-snug text-on-surface-variant">
                        {description}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-on-surface-variant">
              <span className="font-semibold text-primary">{t.order.form.priceLabel || 'Estimasi Harga'}:</span>{' '}
              {currentEstimate}
            </p>
            <AnimatePresence initial={false}>
              {form.service === t.order.form.otherService && (
                <motion.div
                  initial={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
                  transition={{ duration: 0.25 }}
                  className="mt-3"
                >
                  <FloatingField
                    id="brief-other-service"
                    label={t.order.form.otherServiceLabel}
                    value={otherService}
                    onChange={(event) => setOtherService(event.target.value)}
                    placeholder={t.order.form.otherServicePlaceholder}
                    required
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.fieldset>

          <motion.div variants={fieldVariants} className="grid gap-4 sm:grid-cols-2 lg:gap-3">
            <FloatingField
              id="brief-budget"
              label={t.order.form.budget}
              value={form.budget}
              onChange={(event) => updateForm('budget', event.target.value)}
              placeholder="Rp 2jt - 5jt"
            />
            <FloatingField
              id="brief-deadline"
              label={t.order.form.deadline}
              value={form.deadline}
              onChange={(event) => updateForm('deadline', event.target.value)}
              placeholder="2 Minggu"
            />
          </motion.div>

          <motion.div variants={fieldVariants}>
            <label
              htmlFor="brief-features"
              className="mb-2 block text-sm font-semibold text-on-surface"
            >
              {t.order.form.features}
            </label>
            <textarea
              id="brief-features"
              rows={3}
              value={form.features}
              onChange={(event) => updateForm('features', event.target.value)}
              className="brief-textarea"
              placeholder="Contoh: Integrasi WhatsApp, Dashboard Admin, dll."
            />
          </motion.div>

          <motion.div variants={fieldVariants} className="relative">
            {!reduceMotion && isSubmitted && (
              <div className="brief-confetti" aria-hidden="true">
                {['#493474', '#E3A857', '#8E79B5', '#B9A8D4', '#E6DDF2'].map((color, index) => (
                  <motion.i
                    key={color}
                    style={{ backgroundColor: color }}
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                    animate={{
                      opacity: [0, 1, 0],
                      x: [-24, -45 + index * 23],
                      y: [-8, -54 - (index % 2) * 18],
                      scale: [0.5, 1, 0.7],
                    }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                ))}
              </div>
            )}
            <motion.button
              ref={buttonRef}
              type="submit"
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagnetic}
              style={{ x: springX, y: springY }}
              className="brief-submit-button m3-btn-primary w-full cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isSubmitted ? (
                  <motion.span
                    key="success"
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                    className="mr-2 inline-flex"
                  >
                    <Check size={18} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="send"
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    transition={{ duration: 0.2 }}
                    className="brief-send-icon mr-2 inline-flex"
                  >
                    <Send size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
              {t.order.form.submit}
            </motion.button>
            <div className="mt-2 space-y-0.5 text-center text-[11px] text-on-surface-variant">
              {t.order.form.warrantyNote && <p>{t.order.form.warrantyNote}</p>}
              {t.order.form.domainNote && <p>{t.order.form.domainNote}</p>}
              {t.order.form.taxNote && <p className="italic">{t.order.form.taxNote}</p>}
            </div>
          </motion.div>
        </motion.form>
        <div className="order-3 lg:col-start-1 lg:row-start-2">
          <WhatsAppPreview
            form={form}
            otherService={otherService}
            t={t}
            isTyping={isTyping}
            reduceMotion={reduceMotion}
          />
        </div>
      </div>
    </section>
  );
}