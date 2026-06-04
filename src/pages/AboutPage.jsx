import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import About from '../components/About'
import Certifications from '../components/Certifications'
import PageHero from '../components/PageHero'

export default function AboutPage({ lang }) {
  const isEn = lang === 'en'
  useSEO({
    title: isEn ? 'About Us | MedData' : 'Hakkımızda | MedData',
    description: isEn
      ? 'MedData was founded in Ankara in 1997 with 100% domestic capital. ISO 9001, ISO 27001 certified healthcare software.'
      : '1997\'de Ankara\'da kurulan MedData, ISO 9001 ve ISO 27001 sertifikalı %100 yerli sağlık yazılımı şirketidir.',
    path: '/hakkimizda',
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
      <PageHero
        lang={lang}
        titleTr="Hakkımızda"
        titleEn="About Us"
        subTr="1997'den bu yana %100 yerli sermayeyle Türkiye'nin sağlık bilişiminde."
        subEn="Turkey's trusted health informatics partner since 1997 with 100% domestic capital."
        breadcrumbTr="Hakkımızda"
        breadcrumbEn="About Us"
      />
      <About lang={lang} />
      <Certifications lang={lang} />
    </>
  )
}
