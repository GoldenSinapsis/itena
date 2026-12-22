// From Uiverse.io by PriyanshuGupta28 - https://uiverse.io/PriyanshuGupta28/dry-mole-12
// MIT License, Copyright (c) PriyanshuGupta28 (Priyanshu Gupta)
import logo from '../assets/logo-footer.png';

const currentYear = new Date().getFullYear();

/* ============================================================
   KONTAK & SOSMED — edit di sini saja
   ============================================================ */
const CONTACT = {
  email: 'itena.tech@gmail.com',
  phoneDisplay: '0895-3520-67354',
  phoneTel: '+62895352067354',
  whatsapp: '62895352067354',
};

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    handle: '@itena.tech',
    href: 'https://www.instagram.com/itena.tech',
    viewBox: '0 0 16 16',
    path: 'M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334',
  },
  {
    name: 'TikTok',
    handle: '@itenatech',
    href: 'https://www.tiktok.com/@itenatech',
    viewBox: '0 0 48 48',
    path: 'M38.0766847,15.8542954 C36.0693906,15.7935177 34.2504839,14.8341149 32.8791434,13.5466056 C32.1316475,12.8317108 31.540171,11.9694126 31.1415066,11.0151329 C30.7426093,10.0603874 30.5453728,9.03391952 30.5619062,8 L24.9731521,8 L24.9731521,28.8295196 C24.9731521,32.3434487 22.8773693,34.4182737 20.2765028,34.4182737 C19.6505623,34.4320127 19.0283477,34.3209362 18.4461858,34.0908659 C17.8640239,33.8612612 17.3337909,33.5175528 16.8862248,33.0797671 C16.4386588,32.6422142 16.0833071,32.1196657 15.8404292,31.5426268 C15.5977841,30.9658208 15.4727358,30.3459348 15.4727358,29.7202272 C15.4727358,29.0940539 15.5977841,28.4746337 15.8404292,27.8978277 C16.0833071,27.3207888 16.4386588,26.7980074 16.8862248,26.3604545 C17.3337909,25.9229017 17.8640239,25.5791933 18.4461858,25.3491229 C19.0283477,25.1192854 19.6505623,25.0084418 20.2765028,25.0219479 C20.7939283,25.0263724 21.3069293,25.1167239 21.794781,25.2902081 L21.794781,19.5985278 C21.2957518,19.4900128 20.7869423,19.436221 20.2765028,19.4380839 C18.2431278,19.4392483 16.2560928,20.0426009 14.5659604,21.1729264 C12.875828,22.303019 11.5587449,23.9090873 10.7814424,25.7878401 C10.003907,27.666593 9.80084889,29.7339663 10.1981162,31.7275214 C10.5953834,33.7217752 11.5748126,35.5530237 13.0129853,36.9904978 C14.4509252,38.4277391 16.2828722,39.4064691 18.277126,39.8028054 C20.2711469,40.1991413 22.3382874,39.9951517 24.2163416,39.2169177 C26.0948616,38.4384508 27.7002312,37.1209021 28.8296253,35.4300711 C29.9592522,33.7397058 30.5619062,31.7522051 30.5619062,29.7188301 L30.5619062,18.8324027 C32.7275484,20.3418321 35.3149087,21.0404263 38.0766847,21.0867664 L38.0766847,15.8542954 Z',
  },
  {
    name: 'YouTube',
    handle: '@itenatech',
    href: 'https://youtube.com/@itenatech',
    viewBox: '0 0 16 16',
    path: 'M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z',
  },
  {
    name: 'WhatsApp',
    handle: '0895-3520-67354',
    href: `https://wa.me/${CONTACT.whatsapp}`,
    viewBox: '0 0 24 24',
    path: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z',
  },
];

export default function Footer({ t }) {
  return (
    <footer className="itena-footer bg-slate-50 border-t border-slate-200">
      <div className="itena-footer__inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* TOP: grid 4 kolom di desktop */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* BRAND */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="itena-footer__logo inline-block" aria-label="itena.">
              <img src={logo} alt="itena." className="h-10 w-auto" />
            </a>
            <p className="mt-4 text-sm font-medium leading-relaxed text-slate-800 max-w-sm">
              {t.footer.desc}
            </p>

            <ul
              className="mt-6 flex flex-wrap items-center gap-3"
              aria-label={t.footer.socialTitle}
            >
              {SOCIAL_LINKS.map(({ name, href, viewBox, path, handle }) => (
                <li key={name} className="relative">
                  <a
                    className="itena-footer__social-link inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-800 border border-slate-300 shadow-sm transition-colors hover:bg-primary hover:text-white hover:border-primary"
                    data-social={name.toLowerCase()}
                    href={href}
                    aria-label={`${name} ${handle}`}
                    title={`${name} ${handle}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <svg
                      viewBox={viewBox}
                      aria-hidden="true"
                      focusable="false"
                      className="h-4 w-4"
                    >
                      <path fill="currentColor" d={path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* EXPLORE */}
          <nav
            className="itena-footer__column flex flex-col"
            aria-label={t.footer.exploreTitle}
          >
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900 mb-4">
              {t.footer.exploreTitle}
            </h2>
            <a
              href="#umkm"
              className="py-1.5 text-sm font-medium text-slate-800 hover:text-primary transition-colors"
            >
              {t.nav.umkm}
            </a>
            <a
              href="#luxury"
              className="py-1.5 text-sm font-medium text-slate-800 hover:text-primary transition-colors"
            >
              {t.nav.luxury}
            </a>
            <a
              href="#academic"
              className="py-1.5 text-sm font-medium text-slate-800 hover:text-primary transition-colors"
            >
              {t.nav.academic}
            </a>
            <a
              href="#portfolio"
              className="py-1.5 text-sm font-medium text-slate-800 hover:text-primary transition-colors"
            >
              {t.nav.portfolio}
            </a>
          </nav>

          {/* HELP */}
          <div className="itena-footer__column flex flex-col">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900 mb-4">
              {t.footer.helpTitle}
            </h2>
            <a
              href="#order"
              className="py-1.5 text-sm font-medium text-slate-800 hover:text-primary transition-colors"
            >
              {t.nav.order}
            </a>
            <a
              href="#developer"
              className="py-1.5 text-sm font-medium text-slate-800 hover:text-primary transition-colors"
            >
              {t.nav.developer}
            </a>
          </div>

          {/* CONTACT */}
          <div className="itena-footer__column itena-footer__contact flex flex-col">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900 mb-4">
              {t.footer.contactTitle}
            </h2>
            <a
              href={`mailto:${CONTACT.email}`}
              className="py-1.5 text-sm font-medium text-slate-800 hover:text-primary transition-colors break-all"
            >
              {CONTACT.email}
            </a>
            <a
              href={`tel:${CONTACT.phoneTel}`}
              className="py-1.5 text-sm font-medium text-slate-800 hover:text-primary transition-colors"
            >
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>

        {/* NOTE */}
        {/* {t.footer.note && (
          <div className="mt-10 rounded-lg border border-slate-300 bg-slate-100 px-4 py-3">
            <p className="text-xs font-medium leading-relaxed text-slate-800">
              {t.footer.note}
            </p>
          </div>
        )} */}

        {/* BOTTOM */}
        <div className="mt-8 flex flex-col gap-2 border-t border-slate-300 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-slate-800">
            © {currentYear} itena. {t.footer.rights}
          </p>
          <p className="text-xs font-semibold text-slate-800">{t.footer.location}</p>
        </div>
      </div>
    </footer>
  );
}