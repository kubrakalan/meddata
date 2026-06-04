import { Link } from 'react-router-dom'

export default function PageHero({ lang, titleTr, titleEn, subTr, subEn, breadcrumbTr, breadcrumbEn }) {
  const title = lang === 'en' ? titleEn : titleTr
  const sub   = lang === 'en' ? subEn   : subTr
  const crumb = lang === 'en' ? breadcrumbEn : breadcrumbTr

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-[#060d2e] via-navy to-[#0e3060]">
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage:'linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)', backgroundSize:'60px 60px' }}/>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-brand/15 rounded-full blur-3xl"/>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
          <Link to="/" className="hover:text-white/80 transition-colors">
            {lang === 'en' ? 'Home' : 'Ana Sayfa'}
          </Link>
          <svg className="w-3.5 h-3.5 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
          <span className="text-white/80 font-medium">{crumb}</span>
        </nav>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">{title}</h1>
        <p className="text-white/60 text-lg max-w-2xl">{sub}</p>
        {/* Decorative ECG */}
        <svg className="absolute right-0 bottom-0 opacity-10 w-96 h-24" viewBox="0 0 400 80" preserveAspectRatio="none">
          <polyline points="0,40 80,40 100,20 120,60 140,10 160,60 180,40 400,40" fill="none" stroke="white" strokeWidth="2"/>
        </svg>
      </div>
    </section>
  )
}
