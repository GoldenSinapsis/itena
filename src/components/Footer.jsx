export default function Footer({ t }) {
  return (
    <footer className="border-t border-outline-variant/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <img
            src="/assets/logo.png"
            alt="itena."
            className="h-8 w-8 object-contain"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <span className="text-xl font-bold text-on-surface">itena.</span>
        </div>
        <p className="text-sm text-on-surface-variant text-center max-w-md leading-relaxed">{t.footer.desc}</p>
        <p className="text-sm text-on-surface-variant">© {new Date().getFullYear()} itena. {t.footer.rights}</p>
      </div>
    </footer>
  );
}