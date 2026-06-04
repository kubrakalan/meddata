import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import References from '../components/References'
import Events from '../components/Events'
import Partners from '../components/Partners'
import PageHero from '../components/PageHero'

export default function ReferencesPage({ lang }) {
  const isEn = lang === 'en'
  useSEO({
    title: isEn ? 'References | MedData' : 'Referanslar | MedData',
    description: isEn
      ? '237 healthcare institutions across Turkey trust MedData. Private hospitals, medical centers and more.'
      : 'Türkiye genelinde 237 sağlık kuruluşu MedData\'ya güveniyor. Özel hastaneler, tıp merkezleri ve daha fazlası.',
    path: '/referanslar',
  })

  const { hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''))
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80)
    } else window.scrollTo(0, 0)
  }, [hash])

  return (
    <>
      <PageHero
        lang={lang}
        titleTr="Referanslarımız"
        titleEn="Our References"
        subTr="Türkiye genelinde 237 sağlık kuruluşunda güvenle kullanılıyor."
        subEn="Trusted by 237 healthcare institutions across Turkey."
        breadcrumbTr="Referanslar"
        breadcrumbEn="References"
      />
      <References lang={lang} />
      <Events lang={lang} />
      <Partners lang={lang} />
    </>
  )
}
