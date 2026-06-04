import { useInView } from 'react-intersection-observer'
import SectionHeader from './SectionHeader'

const icons = {
  flag: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M3 21V4m0 0l3-2 4 2 4-2 4 2v13l-4-2-4 2-4-2-3 2z"/></svg>,
  bolt: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
  headset: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a9 9 0 0 1 18 0v6"/><path strokeLinecap="round" strokeLinejoin="round" d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5zm-16 0a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H5v5z"/></svg>,
  flask: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6m-6 0v5L5 15a4 4 0 0 0 3.5 6h7A4 4 0 0 0 19 15L15 8V3M9 3H7m8 0h2"/></svg>,
  refresh: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 0 0 4.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 0 1-15.357-2m15.357 2H15"/></svg>,
}

const iconColors = [
  'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
  'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
  'bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400',
  'bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400',
  'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
  'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400',
]

const data = {
  tr: {
    title: 'Neden MedData?',
    sub: '27 yıllık deneyim ve %100 yerli yazılım ile sağlık sektörünün güvenilir çözüm ortağı.',
    items: [
      { iconKey: 'flag',    title: '%100 Yerli Yazılım',   desc: '1997\'den bu yana Ankara\'da geliştirilen, %100 yerli sermayeli yazılım çözümleri.' },
      { iconKey: 'bolt',    title: 'Tam Entegrasyon',       desc: 'SGK, MEDULA, ÇKYS, e-Reçete ve e-Fatura ile eksiksiz entegrasyon.' },
      { iconKey: 'phone',   title: 'Mobil Erişim',          desc: 'Doktor, hasta kabul ve yönetici modülleriyle her cihazdan güvenli kullanım.' },
      { iconKey: 'headset', title: '7/24 Destek',           desc: '444 1 201 çağrı merkezimiz ve uzman ekibimizle kesintisiz teknik destek.' },
      { iconKey: 'flask',   title: 'Ar-Ge Odaklı',          desc: 'Bilkent Cyberpark\'taki Ar-Ge merkezimizle sürekli yenilik ve geliştirme.' },
      { iconKey: 'refresh', title: 'Mevzuat Uyumu',         desc: 'Sağlık Bakanlığı düzenlemelerine otomatik uyum, her zaman güncel sistem.' },
    ]
  },
  en: {
    title: 'Why MedData?',
    sub: 'The trusted solution partner of the healthcare sector with 27 years of experience and 100% domestic software.',
    items: [
      { iconKey: 'flag',    title: '100% Domestic Software', desc: 'Software solutions developed in Ankara since 1997 with 100% domestic capital.' },
      { iconKey: 'bolt',    title: 'Full Integration',        desc: 'Complete integration with SGK, MEDULA, ÇKYS, e-Prescription and e-Invoice.' },
      { iconKey: 'phone',   title: 'Mobile Access',           desc: 'Secure use from any device with doctor, patient intake and manager modules.' },
      { iconKey: 'headset', title: '24/7 Support',            desc: 'Uninterrupted technical support with our 444 1 201 call center and expert team.' },
      { iconKey: 'flask',   title: 'R&D Focused',             desc: 'Continuous innovation with our R&D center at Bilkent Cyberpark.' },
      { iconKey: 'refresh', title: 'Regulatory Compliance',   desc: 'Automatic compliance with Ministry of Health regulations, always up-to-date.' },
    ]
  }
}

function FeatureCard({ iconKey, title, desc, delay, colorClass }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <div ref={ref}
      className={`card card-hover group transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${delay}ms` }}>
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${colorClass} transition-transform duration-300 group-hover:scale-110`}>
        {icons[iconKey]}
      </div>
      <h3 className="font-bold text-navy dark:text-white text-base mb-2">{title}</h3>
      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{desc}</p>
    </div>
  )
}

export default function Features({ lang }) {
  const d = data[lang] || data.tr
  return (
    <section id="features" className="py-24 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader title={d.title} sub={d.sub} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {d.items.map((item, i) => (
            <FeatureCard key={i} {...item} delay={i * 80} colorClass={iconColors[i % iconColors.length]} />
          ))}
        </div>
      </div>
    </section>
  )
}
