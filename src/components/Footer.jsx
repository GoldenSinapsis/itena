import logo from '../assets/logo.png';

export default function Footer({ t }) {
  return (
    <footer className="border-t border-outline-variant/30 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand: logo jelas, tanpa teks dobel */}
        <a href="#" className="flex items-center">
          <img
            src={logo}
            alt="itena."
            className="h-11 w-auto object-contain rounded-xl"
          />
        </a>

        <p className="text-sm text-on-surface-variant text-center max-w-md leading-relaxed">
          {t.footer.desc}
        </p>

        <p className="text-sm text-on-surface-variant">
          © {new Date().getFullYear()} itena. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}