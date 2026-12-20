import React, { useId } from 'react';
import { ArrowUpRight } from 'lucide-react';

const clipPath = 'M0.0249688 0C0.0111789 0 0 0.0112775 0 0.0251889V0.851385C0 0.865297 0.0111789 0.876574 0.0249688 0.876574H0.179775V0.974811C0.179775 0.988723 0.190954 1 0.204744 1H0.975031C0.988821 1 1 0.988723 1 0.974811V0.157431C1 0.143519 0.988821 0.132242 0.975031 0.132242H0.810237V0.0251889C0.810237 0.0112775 0.799058 0 0.785268 0H0.0249688Z';

function TeamPhoto({ name, src }) {
  const clipPathId = `team-photo-${useId().replace(/:/g, '')}`;

  return (
    <React.Fragment>
      <svg aria-hidden="true" className="pointer-events-none absolute -left-[999px] -top-[999px] h-0 w-0">
        <defs>
          <clipPath id={clipPathId} clipPathUnits="objectBoundingBox">
            <path d={clipPath} fill="black" />
          </clipPath>
        </defs>
      </svg>
      <figure
        className="aspect-square overflow-hidden"
        style={{ clipPath: `url(#${clipPathId})` }}
      >
        <img
          src={src}
          alt={name}
          className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </figure>
    </React.Fragment>
  );
}

function TeamMember({ member, experienceLabel }) {
  return (
    <article className="flex min-w-0 max-w-sm flex-col">
      <TeamPhoto name={member.name} src={member.photo} />
      <div className="flex flex-1 flex-col pt-4">
        <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
        <p className="mt-1 text-sm font-semibold text-primary">{member.role}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
        <div className="mt-auto pt-4">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            {experienceLabel}
          </h4>
          <div className="flex items-center gap-2">
            {member.experience.map((experience) => (
              <img
                key={experience.name}
                src={experience.image}
                alt={experience.name}
                title={experience.name}
                className="h-10 w-10 rounded-md bg-white object-contain p-1"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function DeveloperSection({ t }) {
  const handleTeamContact = () => {
    window.open(
      `https://wa.me/62895352067354?text=${encodeURIComponent(t.developer.contactTeamMessage)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const gridPatternStyle = {
    backgroundImage:
      'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
    backgroundSize: '20px 30px',
    WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)',
    maskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)',
  };

  return (
    <section
      id="developer"
      className="relative isolate overflow-hidden bg-slate-50 pt-10 pb-16 sm:pt-12 sm:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={gridPatternStyle}
      />
      <div className="relative z-10 mx-auto w-full px-4 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col items-start gap-1 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            {t.developer.label}
          </p>
          <h2 className="text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl">
            {t.developer.title}
          </h2>
        </header>

        <div className="mb-10 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3">
          {t.developer.members.map((member) => (
            <TeamMember
              key={member.id}
              member={member}
              experienceLabel={t.developer.experienceLabel}
            />
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-300/70 pt-5 sm:flex-row sm:items-center">
          <p className="max-w-md text-sm text-slate-600">{t.developer.footerNote}</p>
          <button onClick={handleTeamContact} className="m3-btn-primary shrink-0">
            {t.developer.cta} <ArrowUpRight size={18} className="ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
}
