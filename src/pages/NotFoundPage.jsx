import { Link } from 'react-router-dom'

export default function NotFoundPage({ lang }) {
  const isEn = lang === 'en'

  return (
    <div className="min-h-[82vh] flex flex-col items-center justify-center px-6 text-center bg-white dark:bg-slate-900">

      {/* ECG decoration */}
      <svg className="w-72 h-14 mb-6" viewBox="0 0 480 60" preserveAspectRatio="xMidYMid meet">
        <polyline
          points="0,30 100,30 120,30 136,8 148,52 158,4 170,52 182,30 260,30 272,30 285,12 298,48 310,8 322,48 334,30 480,30"
          fill="none" stroke="#1a6fd4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.4"/>
      </svg>

      {/* 404 number */}
      <div className="relative mb-4">
        <span className="text-[9rem] font-extrabold leading-none select-none"
          style={{ color: 'transparent', WebkitTextStroke: '2px rgba(26,111,212,0.2)' }}>
          404
        </span>
        <span className="absolute inset-0 flex items-center justify-center text-[9rem] font-extrabold leading-none text-navy/15 dark:text-white/10 select-none blur-sm">
          404
        </span>
      </div>

      {/* Message */}
      <h1 className="text-2xl font-extrabold text-navy dark:text-white mb-3">
        {isEn ? 'Page Not Found' : 'Sayfa Bulunamadı'}
      </h1>
      <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-md leading-relaxed">
        {isEn
          ? 'The page you are looking for may have been moved, renamed or no longer exists.'
          : 'Aradığınız sayfa taşınmış, yeniden adlandırılmış veya artık mevcut olmayabilir.'}
      </p>

      {/* Actions */}
      <div className="flex gap-3 flex-wrap justify-center mb-12">
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
          </svg>
          {isEn ? 'Go to Homepage' : 'Ana Sayfaya Dön'}
        </Link>
        <Link to="/iletisim"
          className="border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:border-brand hover:text-brand dark:hover:text-brand-light font-semibold py-3 px-7 rounded-lg transition-all duration-200">
          {isEn ? 'Contact Us' : 'İletişime Geç'}
        </Link>
      </div>

      {/* Quick links */}
      <div className="flex flex-wrap gap-2 justify-center">
        {[
          { to: '/urunler',     tr: 'Ürünler',     en: 'Products' },
          { to: '/hakkimizda',  tr: 'Hakkımızda',  en: 'About Us' },
          { to: '/referanslar', tr: 'Referanslar',  en: 'References' },
          { to: '/kariyer',     tr: 'Kariyer',      en: 'Career' },
        ].map(l => (
          <Link key={l.to} to={l.to}
            className="text-xs text-slate-400 hover:text-brand dark:hover:text-brand-light border border-slate-200 dark:border-slate-700 hover:border-brand/40 px-3 py-1.5 rounded-full transition-all duration-200">
            {isEn ? l.en : l.tr}
          </Link>
        ))}
      </div>
    </div>
  )
}
