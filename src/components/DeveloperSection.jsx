import { motion } from 'motion/react';
import {
  Code2, Database, GitBranch, Server, Sparkles,
  ArrowUpRight, Mail,
  Zap, BrainCircuit, Layers
} from 'lucide-react';

// Inline SVG — lucide-react v1+ tidak lagi export brand icon
function GithubIcon({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
    </svg>
  );
}

function InstagramIcon({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function LinkedinIcon({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

// Data teknis developer (non-translatable)
// location, realName, WhatsApp sudah dihapus
const developerMeta = [
  {
    id: 'mrdev',
    name: 'Mr.Dev',
    initials: 'MR',
    accent: 'secondary',
    photo: null,
    logo: '/logo-mrdev.png',
    stacks: [
      { label: 'PHP', icon: Code2 },
      { label: 'C#', icon: Code2 },
      { label: 'JavaScript', icon: Code2 },
      { label: 'SQL', icon: Database },
      { label: 'Laravel', icon: Server },
      { label: 'ASP.NET MVC', icon: Server },
      { label: 'Laravel Blade', icon: Layers },
      { label: 'REST API', icon: Zap },
      { label: 'Git / GitHub', icon: GitBranch },
    ],
    contacts: [
      { type: 'email', label: 'Email', icon: Mail, url: 'mailto:muhammadrapiudinn@gmail.com' },
      { type: 'github', label: 'GitHub', icon: GithubIcon, url: 'https://github.com/' },
      { type: 'instagram', label: 'Instagram', icon: InstagramIcon, url: 'https://instagram.com/' },
    ],
  },
  {
    id: 'ramforge',
    name: 'RamForge',
    initials: 'RF',
    accent: 'tertiary',
    photo: '/developer-zacky.jpg',
    logo: '/logo-ramforge.png',
    stacks: [
      { label: 'JavaScript', icon: Code2 },
      { label: 'ReactJS', icon: Layers },
      { label: 'Tailwind CSS', icon: Layers },
      { label: 'Bootstrap 5', icon: Layers },
      { label: 'PHP / Laravel', icon: Server },
      { label: 'Dart', icon: Code2 },
      { label: 'Consume API', icon: Zap },
      { label: 'N8N Automation', icon: BrainCircuit },
      { label: 'Python ML', icon: BrainCircuit },
      { label: 'FastAPI', icon: Server },
      { label: 'Git Collaboration', icon: GitBranch },
    ],
    contacts: [
      { type: 'email', label: 'Email', icon: Mail, url: 'mailto:zackykeisyaa@gmail.com' },
      { type: 'linkedin', label: 'LinkedIn', icon: LinkedinIcon, url: 'http://linkedin.com/in/zackykeisyaakbar/' },
      { type: 'instagram', label: 'Instagram', icon: InstagramIcon, url: 'https://instagram.com/zackykeisya' },
    ],
  },
];

function DeveloperCard({ meta, profile, t, index }) {
  const accentBg = meta.accent === 'secondary'
    ? 'bg-secondary-container text-on-secondary-container'
    : 'bg-tertiary-container text-on-tertiary-container';
  const accentText = meta.accent === 'secondary' ? 'text-secondary' : 'text-tertiary';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ type: 'spring', stiffness: 260, damping: 28, delay: index * 0.1 }}
      className="bg-surface-container-low rounded-m3-xl overflow-hidden flex flex-col"
    >
      {/* Header */}
      <div className="relative bg-on-surface p-8 pb-10">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute -top-8 -left-8 w-48 h-48 rounded-full bg-tertiary blur-[90px]" />
          <div className="absolute -bottom-8 -right-8 w-52 h-52 rounded-full bg-primary blur-[100px]" />
        </div>

        <div className="relative z-10 flex items-start gap-5">
          <div className="shrink-0">
            {meta.photo ? (
              <img
                src={meta.photo}
                alt={meta.name}
                className="w-20 h-20 rounded-m3-xl object-cover border-2 border-surface/20 bg-surface-container-highest"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  if (e.currentTarget.nextSibling) e.currentTarget.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            {meta.logo ? (
              <div
                className={`w-20 h-20 rounded-m3-xl bg-surface items-center justify-center overflow-hidden border-2 border-surface/20 ${meta.photo ? 'hidden' : 'flex'}`}
              >
                <img
                  src={meta.logo}
                  alt={meta.name}
                  className="w-full h-full object-contain p-1"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
            ) : !meta.photo ? (
              <div className={`w-20 h-20 rounded-m3-xl ${accentBg} flex items-center justify-center text-2xl font-bold`}>
                {meta.initials}
              </div>
            ) : null}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-bold text-surface truncate">{meta.name}</h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-m3-full bg-surface/10 text-surface/80 text-[10px] font-semibold uppercase tracking-wider shrink-0">
                <Sparkles size={10} /> Dev
              </span>
            </div>
            <p className={`text-sm font-semibold ${accentText}`}>{profile.role}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 sm:p-8 flex flex-col flex-1">
        <p className="text-sm text-on-surface-variant leading-relaxed mb-4">{profile.bio}</p>
        <p className="text-xs text-on-surface-variant/80 leading-relaxed mb-5 italic">{profile.highlight}</p>

        {/* Stack */}
        <div className="mb-5">
          <p className="text-xs font-semibold text-on-surface uppercase tracking-wider mb-3">
            {t.developer.stackLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {meta.stacks.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-m3-full bg-surface-container-highest text-on-surface text-xs font-medium"
              >
                <Icon size={12} className={accentText} />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Certs */}
        {profile.certs.length > 0 && (
          <div className="mb-5">
            <p className="text-xs font-semibold text-on-surface uppercase tracking-wider mb-2">
              {t.developer.certLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {profile.certs.map((c) => (
                <span
                  key={c}
                  className="px-3 py-1 rounded-m3-full border border-outline-variant text-on-surface-variant text-xs"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Kontak */}
        <div className="mt-auto pt-5 border-t border-outline-variant/40">
          <p className="text-xs font-semibold text-on-surface uppercase tracking-wider mb-3">
            {t.developer.contactLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {meta.contacts.map(({ type, label, icon: Icon, url }) => (
              <a
                key={type}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-m3-full border border-outline-variant text-on-surface text-xs font-medium hover:bg-surface-container-highest transition-colors"
              >
                <Icon size={14} /> {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function DeveloperSection({ t }) {
  const handleTeamContact = () => {
    window.open(
      `https://wa.me/62895352067354?text=${encodeURIComponent(t.developer.contactTeamMessage)}`,
      '_blank'
    );
  };

  return (
    <section id="developer" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-surface-container-high rounded-m3-xl p-8 sm:p-12 lg:p-16">
        <div className="mb-12 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-secondary mb-4">
            <Code2 size={20} />
            <span className="text-sm font-semibold uppercase tracking-wider">{t.developer.label}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.1] text-on-surface mb-4">
            {t.developer.title}
          </h2>
          <p className="text-on-surface-variant leading-relaxed max-w-2xl">{t.developer.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {developerMeta.map((meta, i) => (
            <DeveloperCard
              key={meta.id}
              meta={meta}
              profile={t.developer.profiles[meta.id]}
              t={t}
              index={i}
            />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-outline-variant/30">
          <p className="text-sm text-on-surface-variant max-w-md">{t.developer.footerNote}</p>
          <button onClick={handleTeamContact} className="m3-btn-primary shrink-0">
            {t.developer.cta} <ArrowUpRight size={18} className="ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
}