import { Link } from 'react-router-dom'

/* ---- Social icon definitions ---- */
function FbIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )
}
function LiIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.5H4.7V24H.24V8.5zM7.98 8.5h4.28v2.12h.06c.6-1.12 2.06-2.3 4.24-2.3C20.7 8.32 22 11.2 22 15.14V24h-4.46v-7.96c0-1.9-.04-4.34-2.64-4.34-2.66 0-3.06 2.08-3.06 4.2V24H7.98V8.5z"/>
    </svg>
  )
}
function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}
function IgIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )
}
function YtIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16">
      <path fill="currentColor" d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon fill="#0d1b5c" points="9.75,15.02 15.5,12 9.75,8.98"/>
    </svg>
  )
}

const socials = [
  { label: 'Facebook',  href: 'https://www.facebook.com/MedDataBilisim', Icon: FbIcon },
  { label: 'LinkedIn',  href: 'https://www.linkedin.com/company/meddata', Icon: LiIcon },
  { label: 'X',         href: 'https://twitter.com/meddata',              Icon: XIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/meddata',        Icon: IgIcon },
  { label: 'YouTube',   href: 'https://www.youtube.com/@meddata',         Icon: YtIcon },
]

const cols = {
  tr: [
    { title: 'ÜRÜNLER', links: [
      { l: 'HBYS – Hastane Bilgi Sistemi', id: 'products' },
      { l: 'Otomasyonlar', id: 'products' },
      { l: 'MedData Mobil', id: 'products' },
      { l: 'Laboratuvar Sistemi', id: 'products' },
      { l: 'Stok & Eczane', id: 'products' },
      { l: 'İş Zekası & Raporlama', id: 'products' },
    ]},
    { title: 'KURUMSAL', links: [
      { l: 'Hakkımızda', id: 'about' },
      { l: 'Sertifikalar', id: 'certifications' },
      { l: 'Referanslar', id: 'references' },
      { l: 'Etkinlikler', id: 'events' },
      { l: 'İş Ortaklarımız', id: 'partners' },
    ]},
    { title: 'DESTEK & İLETİŞİM', links: [
      { l: 'İletişim Formu', id: 'contact' },
      { l: 'Demo Talep Et', id: 'demo' },
      { l: '444 1 201', href: 'tel:44412201' },
      { l: '+90 312 473 90 80', href: 'tel:+903124739080' },
      { l: 'meddata@meddata.com.tr', href: 'mailto:meddata@meddata.com.tr' },
    ]},
  ],
  en: [
    { title: 'PRODUCTS', links: [
      { l: 'HIS – Hospital Information System', id: 'products' },
      { l: 'Automations', id: 'products' },
      { l: 'MedData Mobile', id: 'products' },
      { l: 'Laboratory System', id: 'products' },
      { l: 'Stock & Pharmacy', id: 'products' },
      { l: 'Business Intelligence', id: 'products' },
    ]},
    { title: 'CORPORATE', links: [
      { l: 'About Us', id: 'about' },
      { l: 'Certifications', id: 'certifications' },
      { l: 'References', id: 'references' },
      { l: 'Events', id: 'events' },
      { l: 'Partners', id: 'partners' },
    ]},
    { title: 'SUPPORT & CONTACT', links: [
      { l: 'Contact Form', id: 'contact' },
      { l: 'Request Demo', id: 'demo' },
      { l: '444 1 201', href: 'tel:44412201' },
      { l: '+90 312 473 90 80', href: 'tel:+903124739080' },
      { l: 'meddata@meddata.com.tr', href: 'mailto:meddata@meddata.com.tr' },
    ]},
  ],
}

export default function Footer({ lang }) {
  const isEn = lang === 'en'
  const colData = cols[lang] || cols.tr
  const scrollTo = (id) => id && document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-slate-950">
      {/* Stats strip */}
      <div className="border-b border-white/6 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { n: '237',  l: isEn ? 'Institutions'    : 'Kurum',          icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M3 7v14M21 7v14M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2M9 21V10h6v11M12 6v4m-2-2h4"/></svg> },
              { n: '140+', l: isEn ? 'Private Hospitals': 'Özel Hastane',   icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg> },
              { n: '97+',  l: isEn ? 'Medical Centers'  : 'Tıp Merkezi',    icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6m-6 0v5L5 15a4 4 0 0 0 3.5 6h7A4 4 0 0 0 19 15L15 8V3M9 3H7m8 0h2"/></svg> },
              { n: '27+',  l: isEn ? 'Years Experience' : 'Yıl Deneyim',    icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="8" r="6"/><path strokeLinecap="round" strokeLinejoin="round" d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg> },
            ].map(s => (
              <div key={s.l} className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-xl bg-white/8 flex items-center justify-center text-brand-light mb-1">{s.icon}</div>
                <div className="text-2xl font-extrabold text-brand-light">{s.n}</div>
                <div className="text-xs text-slate-500">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-10">
        <div className="grid lg:grid-cols-[280px_1fr] gap-14 mb-12">

          {/* Brand column */}
          <div>
            <svg viewBox="0 0 520 160" className="h-11 w-auto mb-4">
              <path d="M 60 115 Q 290 -15 520 55" fill="none" stroke="#4a9eff" strokeWidth="3.5" strokeLinecap="round"/>
              <polyline points="0,100 30,100 38,100 44,68 50,132 58,38 66,132 74,100 112,100" fill="none" stroke="#4a9eff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <text x="112" y="112" fontFamily="Inter,Arial,sans-serif" fontWeight="800" fontSize="72" fill="#e8edf8" letterSpacing="-2">Med</text>
              <text x="278" y="112" fontFamily="Inter,Arial,sans-serif" fontWeight="800" fontSize="72" fill="#4a9eff" letterSpacing="-2">Data</text>
              <line x1="112" y1="122" x2="516" y2="122" stroke="#4a9eff" strokeWidth="1.5" opacity="0.35"/>
              <text x="112" y="146" fontFamily="Inter,Arial,sans-serif" fontWeight="400" fontSize="15.5" fill="#8899bb" letterSpacing="5">INTEGRATED MEDICAL SOFTWARE</text>
            </svg>

            <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-xs">
              {isEn
                ? "Turkey's trusted partner in health informatics since 1997. 100% domestic capital."
                : "1997'den bu yana %100 yerli sermayeyle Türkiye'nin sağlık bilişiminde güvenilir çözüm ortağı."}
            </p>

            {/* Social icons */}
            <div className="flex gap-2 mb-6" role="list">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} role="listitem"
                  className="w-9 h-9 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-brand hover:border-brand hover:text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/20">
                  <Icon />
                </a>
              ))}
            </div>

            {/* Call button */}
            <a href="tel:44412201"
              className="inline-flex items-center gap-2.5 border border-white/15 hover:border-brand hover:bg-brand/15 text-slate-300 hover:text-white px-5 py-2.5 rounded-xl text-sm font-bold tracking-widest transition-all duration-200">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.62 4.37 2 2 0 0 1 3.59 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              444 1 201
            </a>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {colData.map((col, i) => (
              <div key={i}>
                <h4 className="text-slate-400 text-xs font-bold tracking-[0.15em] mb-5 uppercase">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links?.map(link => (
                    <li key={link.l}>
                      {link.href
                        ? <a href={link.href} className="text-slate-500 hover:text-brand-light text-sm transition-colors duration-150 flex items-center gap-1.5 group">
                            <span className="w-0 group-hover:w-1.5 h-0.5 bg-brand rounded-full transition-all duration-200 flex-shrink-0"/>
                            {link.l}
                          </a>
                        : <button onClick={() => scrollTo(link.id)} className="text-slate-500 hover:text-brand-light text-sm transition-colors duration-150 flex items-center gap-1.5 group text-left">
                            <span className="w-0 group-hover:w-1.5 h-0.5 bg-brand rounded-full transition-all duration-200 flex-shrink-0"/>
                            {link.l}
                          </button>
                      }
                    </li>
                  ))}
                  {col.items?.map((item, j) => (
                    <li key={j} className="text-slate-600 text-xs leading-relaxed whitespace-pre-line">{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Office info as 4th column */}
            <div>
              <h4 className="text-slate-400 text-xs font-bold tracking-[0.15em] mb-5 uppercase">{isEn ? 'OUR OFFICES' : 'OFİSLERİMİZ'}</h4>
              <div className="space-y-4">
                {[
                  { name: isEn ? 'Ankara HQ' : 'Ankara Merkez', addr: 'Mustafa Kemal Mah.\n2129. Sokak No: 6\nÇankaya / ANKARA' },
                  { name: isEn ? 'R&D Center' : 'Ar-Ge Merkezi', addr: 'Cyberplaza B Blok\nZemin Kat BZ-02\nBilkent / ANKARA' },
                ].map(o => (
                  <div key={o.name}>
                    <div className="text-slate-400 text-xs font-semibold mb-1">{o.name}</div>
                    <div className="text-slate-600 text-xs leading-relaxed whitespace-pre-line">{o.addr}</div>
                  </div>
                ))}
                {/* Certifications */}
                <div>
                  <div className="text-slate-400 text-xs font-semibold mb-2">{isEn ? 'Certifications' : 'Sertifikalar'}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {['ISO 9001', 'ISO 27001', 'TSE SPICE'].map(c => (
                      <span key={c} className="text-xs bg-brand/15 text-brand-light px-2 py-0.5 rounded-full font-medium">{c}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-slate-600 text-xs text-center sm:text-left">
            © 2024 MedData Bilişim İletişim Sistemleri Proje Danışmanlık Medikal Tic. ve San. Ltd. Şti.
            {isEn ? ' All rights reserved.' : ' Tüm hakları saklıdır.'}
          </p>
          <div className="flex gap-5">
            <Link to="/kvkk" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">
              {isEn ? 'Privacy Policy' : 'Gizlilik Politikası'}
            </Link>
            <Link to="/kvkk" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">
              {isEn ? 'GDPR / KVKK' : 'KVKK'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
