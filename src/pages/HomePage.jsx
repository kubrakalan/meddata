import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Products from '../components/Products'
import About from '../components/About'

export default function HomePage({ lang }) {
  const isEn = lang === 'en'
  useSEO({
    title: isEn ? 'MedData – Complete Hospital Solution' : 'MedData – Hastane Otomasyonunda Komple Çözüm',
    description: isEn
      ? 'Trusted partner in health informatics since 1997. HBYS, Laboratory, Mobile and more — 237 institutions nationwide.'
      : '1997\'den bu yana %100 yerli sermayeyle Türkiye\'nin sağlık bilişiminde güvenilir çözüm ortağı. 237 kurum, 27+ yıl deneyim.',
    path: '/',
  })

  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''))
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80)
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash])

  return (
    <>
      <Hero lang={lang} />
      <Features lang={lang} />
      <Products lang={lang} />
      <About lang={lang} />
    </>
  )
}
