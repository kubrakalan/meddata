import { useInView } from 'react-intersection-observer'
import SectionHeader from './SectionHeader'

const BASE = 'https://www.meddata.com.tr/img/logos/'
const logos = [
  { src: `${BASE}logo1.png`, alt: 'İş Ortağı 1' },
  { src: `${BASE}logo2.png`, alt: 'İş Ortağı 2' },
  { src: `${BASE}logo3.png`, alt: 'İş Ortağı 3' },
  { src: `${BASE}logo4.png`, alt: 'İş Ortağı 4' },
  { src: `${BASE}logo5.png`, alt: 'İş Ortağı 5' },
  { src: `${BASE}logo6.png`, alt: 'İş Ortağı 6' },
  { src: `${BASE}logo7.png`, alt: 'İş Ortağı 7' },
  { src: `${BASE}logo8.png`, alt: 'İş Ortağı 8' },
  { src: `${BASE}logo9.png`, alt: 'İş Ortağı 9' },
]

/* System integration partners shown as branded cards */
const integrations = [
  { code: 'SGK',      color: 'bg-red-50 dark:bg-red-900/20',     border: 'border-red-200 dark:border-red-800',     text: 'text-red-700 dark:text-red-400',     sub: { tr: 'Sosyal Güvenlik Kurumu', en: 'Social Security Institution' } },
  { code: 'MEDULA',   color: 'bg-blue-50 dark:bg-blue-900/20',   border: 'border-blue-200 dark:border-blue-800',   text: 'text-blue-700 dark:text-blue-400',   sub: { tr: 'e-Reçete & SGK Entegrasyonu', en: 'e-Prescription & SGK Integration' } },
  { code: 'ÇKYS',     color: 'bg-green-50 dark:bg-green-900/20', border: 'border-green-200 dark:border-green-800', text: 'text-green-700 dark:text-green-400', sub: { tr: 'Çekirdek Kaynak Yönetim Sistemi', en: 'Core Resource Management System' } },
  { code: 'e-NABIZ',  color: 'bg-teal-50 dark:bg-teal-900/20',   border: 'border-teal-200 dark:border-teal-800',   text: 'text-teal-700 dark:text-teal-400',   sub: { tr: 'Kişisel Sağlık Sistemi', en: 'Personal Health System' } },
  { code: 'e-FATURA', color: 'bg-orange-50 dark:bg-orange-900/20',border:'border-orange-200 dark:border-orange-800',text: 'text-orange-700 dark:text-orange-400',sub: { tr: 'Elektronik Fatura', en: 'Electronic Invoice' } },
  { code: 'HIZMET.NET',color:'bg-purple-50 dark:bg-purple-900/20',border:'border-purple-200 dark:border-purple-800',text:'text-purple-700 dark:text-purple-400', sub: { tr: 'Sağlık Bilişim Sistemi', en: 'Health Information System' } },
]

function LogoCard({ src, alt, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <div ref={ref}
      className={`card card-hover flex items-center justify-center h-20 transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      style={{ transitionDelay: `${delay}ms` }}>
      <img
        src={src}
        alt={alt}
        className="max-h-12 max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
        onError={(e) => { e.target.closest('div').style.display = 'none' }}
      />
    </div>
  )
}

export default function Partners({ lang }) {
  const isEn = lang === 'en'
  return (
    <section id="partners" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title={isEn ? 'Our Partners' : 'İş Ortaklarımız'}
          sub={isEn ? 'We offer more comprehensive solutions with our strong partnerships in the healthcare sector.' : 'Sağlık sektöründe güçlü iş birliklerimizle daha kapsamlı çözümler sunuyoruz.'}
        />

        {/* Real logos */}
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3 mb-12">
          {logos.map((l, i) => <LogoCard key={i} {...l} delay={i * 50} />)}
        </div>

        {/* System integrations */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-10">
          <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
            {isEn ? 'System Integrations' : 'Sistem Entegrasyonları'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {integrations.map((item) => (
              <div key={item.code}
                className={`${item.color} ${item.border} border rounded-xl p-3 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md`}>
                <div className={`font-extrabold text-sm ${item.text} mb-0.5`}>{item.code}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 leading-tight">{item.sub[lang] || item.sub.tr}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
