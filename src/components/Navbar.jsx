import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

/* ---- Topbar SVG icons ---- */
const PhoneIcon = () => (
  <svg className="w-3.5 h-3.5 inline-block mr-1 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.62 4.37 2 2 0 0 1 3.59 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)
const CallIcon = () => (
  <svg className="w-3.5 h-3.5 inline-block mr-1 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="5" y="2" width="14" height="20" rx="2"/>
    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3"/>
  </svg>
)
const MailIcon = () => (
  <svg className="w-3.5 h-3.5 inline-block mr-1 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
)

/* ---- Nav solution SVG icons ---- */
const NavIcons = {
  hospital: (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M3 7v14M21 7v14M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2M9 21V10h6v11M12 6v4m-2-2h4"/>
    </svg>
  ),
  gear: (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 0 0 2.572-1.065z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  mobile: (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="5" y="2" width="14" height="20" rx="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3"/>
    </svg>
  ),
  flask: (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6m-6 0v5L5 15a4 4 0 0 0 3.5 6h7A4 4 0 0 0 19 15L15 8V3M9 3H7m8 0h2"/>
    </svg>
  ),
  pill: (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7zM8.5 8.5l7 7"/>
    </svg>
  ),
  chart: (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 20V10M12 20V4M6 20v-6"/>
    </svg>
  ),
  hospitalLarge: (
    <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M3 7v14M21 7v14M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2M9 21V10h6v11M12 6v4m-2-2h4"/>
    </svg>
  ),
}

/* ---- Translations ---- */
const t = {
  tr: {
    home:'Ana Sayfa', solutions:'Çözümler', refs:'Referanslar',
    events:'Etkinlikler', contact:'İletişim', form:'İletişim Formu',
    call:'Çağrı Merkezi: 444 1 201', demo:'Demo Talep Et',
    about:'Hakkımızda', corporate:'Kurumsal', products:'Ürünler',
    hbys:'HBYS – Hastane Bilgi Sistemi', auto:'Otomasyonlar',
    mobile:'MedData Mobil', lab:'Laboratuvar Sistemi',
    stock:'Stok & Eczane', bi:'İş Zekası',
    career:'Kariyer', hrPolicy:'İnsan Kaynakları Politikamız',
    jobApp:'İş Başvurusu', internApp:'Staj Başvurusu',
    hrSection:'İNSAN KAYNAKLARI', applySection:'BAŞVURULAR',
    accessibility:'Erişilebilirlik', fontSize:'Yazı Boyutu',
    eventsPreview:'Son Etkinlikler',
  },
  en: {
    home:'Home', solutions:'Solutions', refs:'References',
    events:'Events', contact:'Contact', form:'Contact Form',
    call:'Call Center: 444 1 201', demo:'Request Demo',
    about:'About Us', corporate:'Corporate', products:'Products',
    hbys:'HIS – Hospital Information System', auto:'Automations',
    mobile:'MedData Mobile', lab:'Laboratory System',
    stock:'Stock & Pharmacy', bi:'Business Intelligence',
    career:'Career', hrPolicy:'HR Policy', jobApp:'Job Application',
    internApp:'Internship Application', hrSection:'HUMAN RESOURCES',
    applySection:'APPLICATIONS', accessibility:'Accessibility',
    fontSize:'Font Size', eventsPreview:'Latest Events',
  }
}

const recentEvents = [
  { title: 'MedData Bilgilendirme Toplantısı 2018', date: '01-02 Kas 2018', img: 'https://www.meddata.com.tr/img/meddatabilgilendirme061118/1.jpg' },
  { title: 'Bilgi İşlem Çalıştayı – Antalya',        date: '19-23 Nis 2018', img: 'https://www.meddata.com.tr/img/bilgiislemcalistayiantalya/1.jpg' },
  { title: 'MedData Bilgilendirme Toplantısı 2017',  date: '23 Eyl 2017',    img: 'https://www.meddata.com.tr/tr/images/2017bilgilendirme/1.jpg' },
]

/* ---- Accessibility panel (font size + color modes) ---- */
function AccessPanel({ lang, btnRef, colorMode, setColorMode }) {
  const l = t[lang] || t.tr
  const isTr = lang !== 'en'

  const change = (dir) => {
    const sizes = [13, 15, 17, 19]
    const cur = parseFloat(getComputedStyle(document.documentElement).fontSize)
    const idx = sizes.findIndex(s => s >= cur)
    const next = sizes[Math.max(0, Math.min(sizes.length - 1, (idx === -1 ? 1 : idx) + dir))]
    document.documentElement.style.fontSize = next + 'px'
    localStorage.setItem('fontSize', next)
  }
  const reset = () => {
    document.documentElement.style.fontSize = '16px'
    localStorage.removeItem('fontSize')
  }

  const rect = btnRef?.current?.getBoundingClientRect()
  const top   = rect ? rect.bottom + 8 : 48
  const right = rect ? window.innerWidth - rect.right : 20

  const colorModes = [
    { key: 'normal',         tr: 'Normal',            en: 'Normal' },
    { key: 'deuteranopia',   tr: 'Yeşil Körlük',      en: 'Deuteranopia' },
    { key: 'protanopia',     tr: 'Kırmızı Körlük',    en: 'Protanopia' },
    { key: 'tritanopia',     tr: 'Mavi Körlük',       en: 'Tritanopia' },
    { key: 'achromatopsia',  tr: 'Renksizlik',        en: 'Achromatopsia' },
    { key: 'high-contrast',  tr: 'Yüksek Kontrast',   en: 'High Contrast' },
  ]

  return (
    <div
      className="fixed bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl p-4 w-60 animate-fade-in"
      style={{ top, right, zIndex: 9999 }}>

      {/* Font size */}
      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">{l.fontSize}</p>
      <div className="flex gap-2 mb-4">
        {[{ label:'A−', fn:() => change(-1) },{ label:'A', fn:reset },{ label:'A+', fn:() => change(1) }].map(b => (
          <button key={b.label} onClick={b.fn}
            className="flex-1 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm hover:bg-brand hover:text-white transition-colors">
            {b.label}
          </button>
        ))}
      </div>

      {/* Color mode */}
      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
        {isTr ? 'Renk Modu' : 'Color Mode'}
      </p>
      <div className="space-y-1">
        {colorModes.map(m => (
          <button key={m.key} onClick={() => setColorMode(m.key)}
            className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 ${
              colorMode === m.key
                ? 'bg-brand text-white'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}>
            {colorMode === m.key && (
              <svg className="w-3 h-3 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
              </svg>
            )}
            {isTr ? m.tr : m.en}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Navbar({ dark, setDark, lang, setLang, colorMode, setColorMode }) {
  const [scrolled, setScrolled]     = useState(false)
  const [open, setOpen]             = useState(false)
  const [activeDrop, setActiveDrop] = useState(null)
  const [showAccess, setShowAccess] = useState(false)
  const navRef    = useRef()
  const topbarRef = useRef()   // topbar — erişilebilirlik butonu burada, navRef dışında
  const accessRef = useRef()
  const navigate  = useNavigate()
  const l = t[lang] || t.tr

  /* restore font size */
  useEffect(() => {
    const saved = localStorage.getItem('fontSize')
    if (saved) document.documentElement.style.fontSize = saved + 'px'
  }, [])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    const fn = (e) => {
      const inNav    = navRef.current    && navRef.current.contains(e.target)
      const inTopbar = topbarRef.current && topbarRef.current.contains(e.target)
      if (!inNav && !inTopbar) {
        setActiveDrop(null); setOpen(false); setShowAccess(false)
      }
    }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  const go = (to) => { navigate(to); setOpen(false); setActiveDrop(null) }

  const activeCls = ({ isActive }) =>
    `nav-link flex items-center gap-1 ${isActive ? 'text-brand dark:text-brand-light font-semibold' : ''}`

  const chevron = (key) => (
    <span className={`text-[10px] transition-transform duration-200 ${activeDrop === key ? 'rotate-180' : ''}`}>▾</span>
  )

  const DropItem = ({ to, children, onClick }) => (
    <Link to={to} onClick={() => { setActiveDrop(null); onClick?.() }}
      className="block px-3 py-2.5 text-sm rounded-lg text-slate-700 dark:text-slate-200 hover:bg-brand/10 hover:text-brand dark:hover:text-brand-light transition-colors">
      {children}
    </Link>
  )

  return (
    <>
      {/* ── TOPBAR ── */}
      <div ref={topbarRef} className="bg-navy dark:bg-slate-950 text-slate-300 text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex gap-5">
            <a href="tel:+903124739080" className="hover:text-white transition-colors flex items-center"><PhoneIcon/>+90 312 473 90 80</a>
            <a href="tel:44412201"      className="hover:text-white transition-colors flex items-center"><CallIcon/>444 1 201</a>
            <a href="mailto:meddata@meddata.com.tr" className="hover:text-white transition-colors flex items-center"><MailIcon/>meddata@meddata.com.tr</a>
          </div>
          <div className="flex items-center gap-2">
            {/* Language */}
            <button onClick={() => setLang('tr')} className={`text-xs font-bold px-2 py-0.5 rounded transition-colors ${lang==='tr'?'text-white bg-white/15':'hover:text-white'}`}>TR</button>
            <span className="opacity-30">|</span>
            <button onClick={() => setLang('en')} className={`text-xs font-bold px-2 py-0.5 rounded transition-colors ${lang==='en'?'text-white bg-white/15':'hover:text-white'}`}>EN</button>

            {/* Accessibility */}
            <div className="relative ml-1">
              <button ref={accessRef} onClick={() => setShowAccess(v => !v)}
                title={l.accessibility}
                className="p-1.5 rounded-md hover:bg-white/10 transition-colors text-slate-300 hover:text-white flex items-center gap-1">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="5" r="2"/>
                  <path d="M12 22V13m0 0l-3.5-5m3.5 5l3.5-5M8.5 9l-3 4m10-4l3 4"/>
                </svg>
              </button>
              {showAccess && <AccessPanel lang={lang} btnRef={accessRef} colorMode={colorMode} setColorMode={setColorMode} />}
            </div>

            {/* Dark mode */}
            <button onClick={() => setDark(!dark)} className="p-1.5 rounded-md hover:bg-white/10 transition-colors text-slate-300 hover:text-white">
              {dark
                ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              }
            </button>
          </div>
        </div>
      </div>

      {/* ── MAIN NAVBAR ── */}
      <nav ref={navRef} className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'bg-white/96 dark:bg-slate-900/96 shadow-md backdrop-blur-md border-slate-200/80 dark:border-slate-800'
          : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 gap-4">

            {/* Logo */}
            <Link to="/" className="flex-shrink-0" onClick={() => { setOpen(false); setActiveDrop(null) }}>
              <svg viewBox="0 0 520 160" className="h-14 w-auto" xmlns="http://www.w3.org/2000/svg">
                <path d="M 60 115 Q 290 -15 520 55" fill="none" stroke="#1a6fd4" strokeWidth="3.5" strokeLinecap="round"/>
                <polyline points="0,100 30,100 38,100 44,68 50,132 58,38 66,132 74,100 112,100" fill="none" stroke="#1a6fd4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <text x="112" y="112" fontFamily="Inter,Arial,sans-serif" fontWeight="800" fontSize="72" fill={dark?'#c8d5f0':'#0d1b5c'} letterSpacing="-2">Med</text>
                <text x="278" y="112" fontFamily="Inter,Arial,sans-serif" fontWeight="800" fontSize="72" fill="#1a6fd4" letterSpacing="-2">Data</text>
                <line x1="112" y1="122" x2="516" y2="122" stroke={dark?'#c8d5f0':'#0d1b5c'} strokeWidth="1.5" opacity="0.35"/>
                <text x="112" y="146" fontFamily="Inter,Arial,sans-serif" fontWeight="400" fontSize="15.5" fill={dark?'#7a90b8':'#5a6a88'} letterSpacing="5">INTEGRATED MEDICAL SOFTWARE</text>
              </svg>
            </Link>

            {/* ── Desktop nav links ── */}
            <ul className="hidden lg:flex items-center gap-0.5">

              {/* Ana Sayfa */}
              <li><NavLink to="/" end className={activeCls}>{l.home}</NavLink></li>

              {/* Kurumsal */}
              <li className="relative" onMouseEnter={() => setActiveDrop('corporate')} onMouseLeave={() => setActiveDrop(null)}>
                <NavLink to="/hakkimizda" className={activeCls}>{l.corporate} {chevron('corporate')}</NavLink>
                {activeDrop === 'corporate' && (
                  <div className="absolute top-full left-0 mt-2 w-[320px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-fade-in z-50 flex">
                    {/* Sol: Şirket */}
                    <div className="flex-1 p-4 border-r border-slate-100 dark:border-slate-700">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                        {lang === 'tr' ? 'ŞİRKET' : 'COMPANY'}
                      </p>
                      <Link to="/hakkimizda" onClick={() => setActiveDrop(null)}
                        className="flex items-center gap-2 px-3 py-2.5 text-sm rounded-lg text-brand dark:text-brand-light bg-brand/8 dark:bg-brand/15 font-semibold hover:bg-brand/15 transition-colors">
                        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
                        {l.about}
                      </Link>
                    </div>
                    {/* Sağ: Belgeler */}
                    <div className="flex-1 p-4">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                        {lang === 'tr' ? 'BELGELER' : 'DOCUMENTS'}
                      </p>
                      <Link to="/hakkimizda#certifications" onClick={() => setActiveDrop(null)}
                        className="block px-3 py-2.5 text-sm rounded-lg text-slate-700 dark:text-slate-200 hover:bg-brand/10 hover:text-brand dark:hover:text-brand-light transition-colors">
                        {lang === 'tr' ? 'Sertifikalar' : 'Certifications'}
                      </Link>
                    </div>
                  </div>
                )}
              </li>

              {/* Çözümler mega */}
              <li className="relative" onMouseEnter={() => setActiveDrop('solutions')} onMouseLeave={() => setActiveDrop(null)}>
                <NavLink to="/urunler" className={activeCls}>{l.solutions} {chevron('solutions')}</NavLink>
                {activeDrop === 'solutions' && (
                  <div className="absolute top-full left-0 mt-2 w-[460px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-fade-in flex z-50">
                    <div className="bg-gradient-to-br from-navy to-brand text-white p-6 w-52 flex flex-col gap-3 flex-shrink-0">
                      <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center">{NavIcons.hospitalLarge}</div>
                      <strong className="text-sm font-bold leading-snug">{lang==='tr'?'Entegre Hastane Platformu':'Integrated Hospital Platform'}</strong>
                      <p className="text-xs text-white/70 leading-relaxed">{lang==='tr'?'HBYS\'den mobil uygulamalara entegre platform':'Integrated platform from HIS to mobile apps'}</p>
                      <Link to="/iletisim" onClick={() => setActiveDrop(null)} className="mt-auto text-xs font-bold bg-white/20 hover:bg-white/30 px-3 py-2 rounded-lg transition-colors text-center">
                        {l.demo} →
                      </Link>
                    </div>
                    <div className="flex-1 p-2">
                      {[
                        [NavIcons.hospital, l.hbys,   '/urunler'],
                        [NavIcons.gear,     l.auto,   '/urunler'],
                        [NavIcons.mobile,   l.mobile, '/urunler'],
                        [NavIcons.flask,    l.lab,    '/urunler'],
                        [NavIcons.pill,     l.stock,  '/urunler'],
                        [NavIcons.chart,    l.bi,     '/urunler'],
                      ].map(([icon, label, to]) => (
                        <Link key={label} to={to} onClick={() => setActiveDrop(null)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-700 dark:text-slate-200 hover:bg-brand/10 hover:text-brand dark:hover:text-brand-light transition-colors">
                          <span className="text-brand dark:text-brand-light">{icon}</span><span>{label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>

              {/* Referanslar */}
              <li><NavLink to="/referanslar" className={activeCls}>{l.refs}</NavLink></li>

              {/* Etkinlikler dropdown with preview */}
              <li className="relative" onMouseEnter={() => setActiveDrop('events')} onMouseLeave={() => setActiveDrop(null)}>
                <NavLink to="/referanslar#events" className={activeCls}>{l.events} {chevron('events')}</NavLink>
                {activeDrop === 'events' && (
                  <div className="absolute top-full left-0 mt-2 w-72 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-fade-in z-50">
                    <div className="px-4 pt-4 pb-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">{l.eventsPreview}</p>
                      <div className="space-y-2">
                        {recentEvents.map((ev, i) => (
                          <Link key={i} to="/referanslar#events" onClick={() => setActiveDrop(null)}
                            className="flex items-center gap-3 p-2 rounded-xl hover:bg-brand/8 dark:hover:bg-brand/15 transition-colors group">
                            <img src={ev.img} alt={ev.title} className="w-12 h-10 rounded-lg object-cover flex-shrink-0 group-hover:opacity-90" loading="lazy" decoding="async" width="48" height="40"/>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug line-clamp-2 group-hover:text-brand">{ev.title}</p>
                              <p className="text-xs text-slate-400 mt-0.5">{ev.date}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="border-t border-slate-100 dark:border-slate-700 px-4 py-3">
                      <Link to="/referanslar#events" onClick={() => setActiveDrop(null)}
                        className="text-xs font-bold text-brand hover:underline flex items-center gap-1">
                        {lang === 'tr' ? 'Tüm etkinlikleri gör' : 'View all events'}
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/></svg>
                      </Link>
                    </div>
                  </div>
                )}
              </li>

              {/* Kariyer dropdown */}
              <li className="relative" onMouseEnter={() => setActiveDrop('career')} onMouseLeave={() => setActiveDrop(null)}>
                <NavLink to="/kariyer" className={activeCls}>{l.career} {chevron('career')}</NavLink>
                {activeDrop === 'career' && (
                  <div className="absolute top-full right-0 mt-2 w-[380px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-fade-in z-50 flex">
                    {/* Sol: İK */}
                    <div className="flex-1 p-4 border-r border-slate-100 dark:border-slate-700">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">{l.hrSection}</p>
                      <Link to="/kariyer#policy" onClick={() => setActiveDrop(null)}
                        className="block px-3 py-2.5 text-sm rounded-lg text-slate-700 dark:text-slate-200 hover:bg-brand/10 hover:text-brand transition-colors">
                        {l.hrPolicy}
                      </Link>
                    </div>
                    {/* Sağ: Başvurular */}
                    <div className="flex-1 p-4">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">{l.applySection}</p>
                      <Link to="/kariyer" onClick={() => setActiveDrop(null)}
                        className="flex items-center gap-2 px-3 py-2.5 text-sm rounded-lg text-brand dark:text-brand-light bg-brand/8 dark:bg-brand/15 font-semibold hover:bg-brand/15 transition-colors">
                        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
                        {l.jobApp}
                      </Link>
                      <Link to="/kariyer" onClick={() => setActiveDrop(null)}
                        className="flex items-center gap-2 px-3 py-2.5 text-sm rounded-lg text-slate-700 dark:text-slate-200 hover:bg-brand/10 hover:text-brand transition-colors mt-1">
                        <svg className="w-3.5 h-3.5 flex-shrink-0 opacity-0" viewBox="0 0 24 24"/>
                        {l.internApp}
                      </Link>
                    </div>
                  </div>
                )}
              </li>

              {/* İletişim */}
              <li className="relative" onMouseEnter={() => setActiveDrop('contact')} onMouseLeave={() => setActiveDrop(null)}>
                <NavLink to="/iletisim" className={activeCls}>{l.contact} {chevron('contact')}</NavLink>
                {activeDrop === 'contact' && (
                  <div className="absolute top-full right-0 mt-2 w-56 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-2 animate-fade-in z-50">
                    <DropItem to="/iletisim">{l.form}</DropItem>
                    <a href="tel:44412201" className="block px-3 py-2.5 text-sm rounded-lg text-slate-700 dark:text-slate-200 hover:bg-brand/10 hover:text-brand transition-colors">{l.call}</a>
                    <a href="mailto:meddata@meddata.com.tr" className="block px-3 py-2.5 text-sm rounded-lg text-slate-700 dark:text-slate-200 hover:bg-brand/10 hover:text-brand transition-colors">meddata@meddata.com.tr</a>
                  </div>
                )}
              </li>
            </ul>

            {/* Right side */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <Link to="/iletisim" className="hidden sm:inline-flex btn-primary text-sm py-2 px-4 whitespace-nowrap">{l.demo}</Link>

              {/* Mobile accessibility + dark toggle */}
              <div className="relative md:hidden">
                <button onClick={() => setShowAccess(v => !v)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-300">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="5" r="2"/><path d="M12 22V13m0 0l-3.5-5m3.5 5l3.5-5M8.5 9l-3 4m10-4l3 4"/>
                  </svg>
                </button>
                {showAccess && <AccessPanel lang={lang} colorMode={colorMode} setColorMode={setColorMode} />}
              </div>

              <button onClick={() => setDark(!dark)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-600 dark:text-slate-300 md:hidden">
                {dark
                  ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                  : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                }
              </button>

              {/* Hamburger */}
              <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <div className={`w-5 h-0.5 bg-slate-700 dark:bg-slate-200 transition-all duration-200 ${open?'rotate-45 translate-y-1.5':''}`}/>
                <div className={`w-5 h-0.5 bg-slate-700 dark:bg-slate-200 my-1 transition-all duration-200 ${open?'opacity-0':''}`}/>
                <div className={`w-5 h-0.5 bg-slate-700 dark:bg-slate-200 transition-all duration-200 ${open?'-rotate-45 -translate-y-1.5':''}`}/>
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile menu ── */}
        {open && (
          <div className="lg:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-1">
            {[['/',l.home],['/hakkimizda',l.corporate],['/urunler',l.solutions],['/referanslar',l.refs],['/referanslar#events',l.events],['/kariyer',l.career],['/iletisim',l.contact]].map(([to, label]) => (
              <button key={to} onClick={() => go(to)}
                className="block w-full text-left px-3 py-2.5 text-sm rounded-lg text-slate-700 dark:text-slate-200 hover:bg-brand/10 hover:text-brand transition-colors font-medium">
                {label}
              </button>
            ))}
            <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 mt-3">
              <button onClick={() => setLang('tr')} className={`text-xs font-bold px-3 py-1.5 rounded-lg ${lang==='tr'?'bg-brand text-white':'text-slate-400 hover:text-slate-700'}`}>TR</button>
              <button onClick={() => setLang('en')} className={`text-xs font-bold px-3 py-1.5 rounded-lg ${lang==='en'?'bg-brand text-white':'text-slate-400 hover:text-slate-700'}`}>EN</button>
              <button onClick={() => setDark(!dark)} className="ml-auto p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200">
                {dark
                  ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                  : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                }
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
