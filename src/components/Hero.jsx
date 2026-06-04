import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'


/* ---- Animated counter ---- */
function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef()
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const duration = 1800
        const steps = 60
        const increment = target / steps
        let current = 0
        const timer = setInterval(() => {
          current = Math.min(current + increment, target)
          setCount(Math.floor(current))
          if (current >= target) clearInterval(timer)
        }, duration / steps)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

/* ---- Slide data ---- */
const slides = {
  tr: [
    { badge: 'Hastane Bilgi Yönetim Sistemleri', title: ['Hastane Otomasyonunda', 'Komple Çözüm'], highlight: 1, sub: 'Hasta kabulden taburculuğa, muhasebeye, eczaneye kadar tüm süreçler tek platformda.', mockup: 'hbys' },
    { badge: 'Otomasyon Modülleri', title: ['Akıllı Otomasyonlarla', 'Verimliliği Artırın'], highlight: 1, sub: 'Muhasebe, laboratuvar, personel, iş zekası ve radyoloji modülleriyle tam otomasyon.', mockup: 'auto' },
    { badge: 'MedData Mobil', title: ['Her Yerden', 'Güvenli Erişim'], highlight: 1, sub: 'Doktor, hasta kabul, laboratuvar ve yönetici modülleriyle mobil cihazlardan tam kontrol.', mockup: 'mobile' },
  ],
  en: [
    { badge: 'Hospital Information Management System', title: ['Complete Solution in', 'Hospital Automation'], highlight: 1, sub: 'All processes from admission to discharge, accounting to pharmacy on a single platform.', mockup: 'hbys' },
    { badge: 'Automation Modules', title: ['Increase Efficiency with', 'Smart Automations'], highlight: 1, sub: 'Full automation with accounting, laboratory, personnel, business intelligence and radiology.', mockup: 'auto' },
    { badge: 'MedData Mobile', title: ['Secure Access', 'From Anywhere'], highlight: 1, sub: 'Full control from mobile devices with doctor, patient intake, lab and manager modules.', mockup: 'mobile' },
  ]
}

const stats = {
  tr: [{ n: 237, sfx: '', l: 'Sağlık Kuruluşu' }, { n: 140, sfx: '+', l: 'Özel Hastane' }, { n: 97, sfx: '+', l: 'Tıp Merkezi' }, { n: 27, sfx: '+', l: 'Yıl Deneyim' }],
  en: [{ n: 237, sfx: '', l: 'Institutions' }, { n: 140, sfx: '+', l: 'Private Hospitals' }, { n: 97, sfx: '+', l: 'Medical Centers' }, { n: 27, sfx: '+', l: 'Years Experience' }],
}

/* ---- Real screenshot mockups ---- */
const IMGS = {
  hbys:   'https://www.meddata.com.tr/img/mockups/tab1.png',
  auto:   'https://www.meddata.com.tr/img/mockups/tab3.png',
  mobile: 'https://www.meddata.com.tr/img/mockups/tab2.png',
}

function ScreenMockup({ src, label, isMobile }) {
  if (isMobile) {
    return (
      <div className="relative flex justify-center items-end gap-4">
        {/* Back phone (slightly offset) */}
        <div className="absolute -right-4 top-6 w-44 h-[340px] bg-slate-800/60 rounded-[2.2rem] border-4 border-slate-600/50 shadow-xl overflow-hidden">
          <img src={src} alt={label} className="w-full h-full object-cover object-top opacity-70" loading="lazy" decoding="async"/>
        </div>
        {/* Front phone */}
        <div className="relative z-10 w-48 h-[360px] bg-slate-900 rounded-[2.4rem] border-4 border-slate-500 shadow-2xl overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-6 bg-black/40 flex items-center justify-center z-10">
            <div className="w-16 h-1 bg-slate-600 rounded-full"/>
          </div>
          <img src={src} alt={label} className="w-full h-full object-cover object-top"/>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-lg">
      {/* Laptop-style frame */}
      <div className="relative">
        <div className="bg-slate-800/60 backdrop-blur-sm rounded-t-2xl border border-white/15 overflow-hidden shadow-2xl">
          {/* Fake browser bar */}
          <div className="flex items-center gap-2 px-4 py-2.5 bg-black/30 border-b border-white/10">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400/80"/>
              <div className="w-3 h-3 rounded-full bg-yellow-400/80"/>
              <div className="w-3 h-3 rounded-full bg-green-400/80"/>
            </div>
            <div className="flex-1 mx-3 bg-white/10 rounded-md px-3 py-0.5 text-white/40 text-xs font-mono">
              meddata.com.tr/hbys
            </div>
          </div>
          {/* Screenshot */}
          <img
            src={src}
            alt={label}
            className="w-full object-cover object-top"
            style={{ maxHeight: '280px' }}
            loading="lazy"
            decoding="async"
          />
        </div>
        {/* Laptop base */}
        <div className="h-3 bg-slate-700/60 rounded-b-sm mx-4 shadow-lg"/>
        <div className="h-2 bg-slate-600/40 rounded-b-xl mx-2"/>
      </div>
    </div>
  )
}

function HBYSMockup()   { return <ScreenMockup src={IMGS.hbys}   label="HBYS Ekranı" /> }
function AutoMockup()   { return <ScreenMockup src={IMGS.auto}   label="Otomasyonlar Ekranı" /> }
function MobileMockup() { return <ScreenMockup src={IMGS.mobile} label="MedData Mobil" isMobile /> }

const Mockups = { hbys: HBYSMockup, auto: AutoMockup, mobile: MobileMockup }

/* ---- Hero ---- */
export default function Hero({ lang }) {
  const [current, setCurrent] = useState(0)
  const [progress, setProgress] = useState(0)
  const data = slides[lang] || slides.tr
  const slide = data[current]
  const Mockup = Mockups[slide.mockup]
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  useEffect(() => {
    setProgress(0)
    const interval = 5000
    const step = 50
    let elapsed = 0
    const timer = setInterval(() => {
      elapsed += step
      setProgress((elapsed / interval) * 100)
      if (elapsed >= interval) {
        setCurrent(c => (c + 1) % data.length)
        elapsed = 0
        setProgress(0)
      }
    }, step)
    return () => clearInterval(timer)
  }, [current, data.length])

  const statData = stats[lang] || stats.tr

  return (
    <>
      <section id="home" className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#060d2e] via-navy to-[#0e3060]"/>

        {/* Animated grid */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px)', backgroundSize: '60px 60px' }}/>

        {/* Glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand/20 rounded-full blur-3xl pointer-events-none"/>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-navy-light/30 rounded-full blur-3xl pointer-events-none"/>

        {/* ECG decoration */}
        <svg className="absolute bottom-16 left-0 w-full opacity-8 pointer-events-none" viewBox="0 0 1440 80" preserveAspectRatio="none">
          <polyline points="0,40 200,40 260,40 290,10 320,70 350,5 380,70 410,40 700,40 760,40 790,15 820,65 850,10 880,65 910,40 1440,40" fill="none" stroke="#1a6fd4" strokeWidth="1.5" opacity="0.5"/>
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 w-full">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-center mb-16">

            {/* Text */}
            <AnimatePresence mode="wait">
              <motion.div key={current} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-blue-200 text-xs font-bold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-light animate-pulse"/>
                  {slide.badge}
                </div>

                {/* Title */}
                <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-[1.08] mb-6">
                  {slide.title.map((line, i) => (
                    <span key={i} className={`block ${i === slide.highlight ? 'text-transparent bg-clip-text bg-gradient-to-r from-brand-light to-blue-300' : ''}`}>
                      {line}
                    </span>
                  ))}
                </h1>

                <p className="text-white/65 text-lg leading-relaxed mb-8 max-w-[480px]">{slide.sub}</p>

                {/* CTAs */}
                <div className="flex gap-4 flex-wrap mb-10">
                  <button onClick={() => scrollTo('contact')}
                    className="group relative overflow-hidden bg-brand hover:bg-brand/90 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-brand/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/40">
                    <span className="relative z-10 flex items-center gap-2">
                      {lang === 'tr' ? 'Demo Talep Et' : 'Request Demo'}
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/></svg>
                    </span>
                  </button>
                  <button onClick={() => scrollTo('products')}
                    className="border-2 border-white/25 hover:border-white/60 text-white hover:bg-white/8 font-semibold py-3.5 px-8 rounded-xl transition-all duration-200 backdrop-blur-sm">
                    {lang === 'tr' ? 'Ürünleri İncele' : 'Explore Products'}
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Mockup */}
            <AnimatePresence mode="wait">
              <motion.div key={`${current}-mockup`} initial={{ opacity: 0, scale: 0.95, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={{ opacity: 0, scale: 0.95, x: -20 }} transition={{ duration: 0.5, ease: 'easeOut' }} className="flex justify-center">
                <Mockup />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide indicators with progress */}
          <div className="flex justify-center items-center gap-3 mb-16">
            {data.map((s, i) => (
              <button key={i} onClick={() => setCurrent(i)} className="group flex items-center gap-2">
                <div className={`relative overflow-hidden rounded-full transition-all duration-300 ${i === current ? 'w-16 h-2 bg-white/20' : 'w-2 h-2 bg-white/25 hover:bg-white/50'}`}>
                  {i === current && (
                    <div className="absolute inset-0 bg-white rounded-full origin-left transition-none" style={{ transform: `scaleX(${progress / 100})` }}/>
                  )}
                </div>
                <span className={`text-xs font-medium transition-colors hidden sm:block ${i === current ? 'text-white' : 'text-white/30 group-hover:text-white/60'}`}>{s.badge.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Stats bar — full width, pinned to bottom of hero */}
        <div className="relative z-10 border-t border-white/10 bg-black/20 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 md:divide-x md:divide-white/10">
              {statData.map((s, i) => (
                <div key={i} className="flex flex-col items-center gap-1 py-2 md:px-8">
                  <div className="text-3xl md:text-4xl font-extrabold text-white tabular-nums">
                    <Counter target={s.n} suffix={s.sfx} />
                  </div>
                  <div className="text-white/50 text-xs font-medium text-center">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
