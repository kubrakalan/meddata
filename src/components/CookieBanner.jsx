import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function CookieBanner({ lang }) {
  const [visible, setVisible] = useState(false)
  const isEn = lang === 'en'

  useEffect(() => {
    if (!localStorage.getItem('cookieConsent')) {
      const t = setTimeout(() => setVisible(true), 900)
      return () => clearTimeout(t)
    }
  }, [])

  const accept = () => { localStorage.setItem('cookieConsent', 'accepted'); setVisible(false) }
  const reject = () => { localStorage.setItem('cookieConsent', 'rejected'); setVisible(false) }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 inset-x-0 z-[9998] animate-fade-in">
      {/* Backdrop blur strip */}
      <div className="bg-slate-950/97 backdrop-blur-md border-t border-white/8 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">

          {/* Icon */}
          <div className="w-9 h-9 rounded-xl bg-brand/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-brand-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
          </div>

          {/* Text */}
          <p className="flex-1 text-sm text-slate-300 leading-relaxed">
            <span className="font-semibold text-white">
              {isEn ? 'Cookie & Privacy Notice' : 'Çerez ve Gizlilik Bildirimi'}
            </span>
            {' — '}
            {isEn
              ? 'We use cookies to improve your browsing experience. By continuing to use this site you accept our '
              : 'Deneyiminizi iyileştirmek için çerez kullanıyoruz. Siteyi kullanmaya devam ederek '}
            <Link to="/kvkk" className="text-brand-light hover:underline font-medium">
              {isEn ? 'Privacy Policy' : 'Gizlilik Politikamızı'}
            </Link>
            {isEn ? '.' : ' kabul etmiş olursunuz.'}
          </p>

          {/* Buttons */}
          <div className="flex gap-2.5 flex-shrink-0">
            <button onClick={reject}
              className="text-slate-400 hover:text-slate-200 text-sm px-4 py-2 rounded-lg border border-white/10 hover:border-white/25 transition-all duration-200">
              {isEn ? 'Reject' : 'Reddet'}
            </button>
            <button onClick={accept}
              className="bg-brand hover:bg-brand/90 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-brand/30 hover:-translate-y-0.5">
              {isEn ? 'Accept All' : 'Tümünü Kabul Et'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
