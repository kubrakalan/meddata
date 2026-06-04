import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import Products from '../components/Products'
import Features from '../components/Features'
import PageHero from '../components/PageHero'

export default function ProductsPage({ lang }) {
  const isEn = lang === 'en'
  useSEO({
    title: isEn ? 'Products | MedData' : 'Ürünler | MedData',
    description: isEn
      ? 'HBYS, automation modules, mobile applications and laboratory systems. Modular healthcare software integrated with SGK, MEDULA and ÇKYS.'
      : 'HBYS, otomasyon modülleri, mobil uygulamalar ve laboratuvar sistemleri. SGK, MEDULA ve ÇKYS entegrasyonlu modüler sağlık yazılımı.',
    path: '/urunler',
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
        titleTr="Ürünlerimiz"
        titleEn="Our Products"
        subTr="Sağlık sektörünün her ihtiyacına yönelik modüler ve entegre yazılım çözümleri."
        subEn="Modular and integrated software solutions for every need of the healthcare sector."
        breadcrumbTr="Ürünler"
        breadcrumbEn="Products"
      />
      <Products lang={lang} />
      <Features lang={lang} />
    </>
  )
}
