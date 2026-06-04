import { useEffect } from 'react'
import Contact from '../components/Contact'
import CTA from '../components/CTA'
import PageHero from '../components/PageHero'

export default function ContactPage({ lang, showToast }) {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <PageHero
        lang={lang}
        titleTr="İletişim"
        titleEn="Contact"
        subTr="Resmi iletişim kanallarımızdan bize her zaman ulaşabilirsiniz."
        subEn="You can always reach us through our official communication channels."
        breadcrumbTr="İletişim"
        breadcrumbEn="Contact"
      />
      <Contact lang={lang} showToast={showToast} />
      <CTA lang={lang} showToast={showToast} />
    </>
  )
}
