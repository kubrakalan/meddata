import { useState, useEffect, createContext } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import ScrollToTop from './components/ScrollToTop'

import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import ReferencesPage from './pages/ReferencesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import CareerPage from './pages/CareerPage'
import KvkkPage from './pages/KvkkPage'
import NotFoundPage from './pages/NotFoundPage'
import CookieBanner from './components/CookieBanner'
import TopProgress from './components/TopProgress'

export const LangCtx = createContext('tr')

function ColorBlindFilters() {
  return (
    <svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
      <defs>
        <filter id="cb-deuteranopia">
          <feColorMatrix type="matrix" values="0.367 0.861 -0.228 0 0  0.280 0.673 0.047 0 0  -0.012 0.043 0.969 0 0  0 0 0 1 0"/>
        </filter>
        <filter id="cb-protanopia">
          <feColorMatrix type="matrix" values="0.152 1.053 -0.205 0 0  0.115 0.786 0.099 0 0  -0.004 -0.048 1.052 0 0  0 0 0 1 0"/>
        </filter>
        <filter id="cb-tritanopia">
          <feColorMatrix type="matrix" values="1.256 -0.077 -0.179 0 0  -0.078 0.931 0.148 0 0  0.005 0.691 0.304 0 0  0 0 0 1 0"/>
        </filter>
        <filter id="cb-achromatopsia">
          <feColorMatrix type="matrix" values="0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0"/>
        </filter>
      </defs>
    </svg>
  )
}

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.2, ease: 'easeIn' } },
}

function AnimatedRoutes({ lang, showToast }) {
  const location = useLocation()

  // Update <html lang> and <title> on route change
  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'tr'
    const titles = {
      '/':           lang === 'en' ? 'MedData – Complete Hospital Solution' : 'MedData – Hastane Otomasyonunda Komple Çözüm',
      '/urunler':    lang === 'en' ? 'Products | MedData' : 'Ürünler | MedData',
      '/hakkimizda': lang === 'en' ? 'About Us | MedData' : 'Hakkımızda | MedData',
      '/referanslar':lang === 'en' ? 'References | MedData' : 'Referanslar | MedData',
      '/iletisim':   lang === 'en' ? 'Contact | MedData' : 'İletişim | MedData',
      '/kariyer':    lang === 'en' ? 'Career | MedData' : 'Kariyer | MedData',
      '/kvkk':       lang === 'en' ? 'Privacy Policy | MedData' : 'Gizlilik Politikası | MedData',
    }
    document.title = titles[location.pathname] || 'MedData'
  }, [location.pathname, lang])

  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
        <Routes location={location}>
          <Route path="/"            element={<HomePage     lang={lang} />} />
          <Route path="/urunler"     element={<ProductsPage lang={lang} />} />
          <Route path="/hakkimizda"  element={<AboutPage    lang={lang} />} />
          <Route path="/referanslar" element={<ReferencesPage lang={lang} />} />
          <Route path="/iletisim"    element={<ContactPage  lang={lang} showToast={showToast} />} />
          <Route path="/kariyer"     element={<CareerPage   lang={lang} showToast={showToast} />} />
          <Route path="/kvkk"        element={<KvkkPage      lang={lang} />} />
          <Route path="*"            element={<NotFoundPage  lang={lang} />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function AppInner() {
  const [dark, setDark]           = useState(() => localStorage.getItem('theme') === 'dark')
  const [lang, setLang]           = useState(() => localStorage.getItem('lang') || 'tr')
  const [toast, setToast]         = useState(null)
  const [colorMode, setColorMode] = useState(() => localStorage.getItem('colorMode') || 'normal')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => { localStorage.setItem('lang', lang) }, [lang])
  useEffect(() => { localStorage.setItem('colorMode', colorMode) }, [colorMode])

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(null), 3500)
  }

  const filterClass = {
    deuteranopia:  'cb-deuteranopia',
    protanopia:    'cb-protanopia',
    tritanopia:    'cb-tritanopia',
    achromatopsia: 'cb-achromatopsia',
    'high-contrast': 'cb-high-contrast',
  }[colorMode] || ''

  return (
    <LangCtx.Provider value={lang}>
      <ColorBlindFilters />
      <TopProgress />
      <div className={`min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300 ${filterClass}`}>
        <Navbar dark={dark} setDark={setDark} lang={lang} setLang={setLang} colorMode={colorMode} setColorMode={setColorMode} />
        <main>
          <AnimatedRoutes lang={lang} showToast={showToast} />
        </main>
        <Footer lang={lang} />
        {toast && <Toast msg={toast} />}
        <ScrollToTop />
        <CookieBanner lang={lang} />
      </div>
    </LangCtx.Provider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
