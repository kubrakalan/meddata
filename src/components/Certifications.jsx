import { useInView } from 'react-intersection-observer'
import SectionHeader from './SectionHeader'

const certIcons = {
  iso9001: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  iso27001: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>,
  tse: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>,
  service: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>,
  kosgeb: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>,
  brand: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>,
}

const certs = [
  { iconKey:'iso9001',  code:'ISO 9001:2015',         name:{tr:'Kalite Yönetim Sistemi',en:'Quality Management System'},         color:'from-blue-500 to-brand',      bg:'bg-blue-50 dark:bg-blue-900/20',     border:'border-blue-200 dark:border-blue-800' },
  { iconKey:'iso27001', code:'ISO/IEC 27001:2013',     name:{tr:'Bilgi Güvenliği Yönetimi',en:'Information Security Management'},  color:'from-navy to-blue-700',         bg:'bg-slate-50 dark:bg-slate-800',       border:'border-slate-200 dark:border-slate-700' },
  { iconKey:'tse',      code:'TSE SPICE',               name:{tr:'Yazılım Proses Değerlendirme',en:'Software Process Assessment'},  color:'from-indigo-500 to-brand',      bg:'bg-indigo-50 dark:bg-indigo-900/20', border:'border-indigo-200 dark:border-indigo-800' },
  { iconKey:'service',  code:'TSE Hizmet Yeterlilik',   name:{tr:'Hizmet Yeterlilik Belgesi (2023)',en:'Service Qualification Certificate (2023)'}, color:'from-teal-500 to-green-500', bg:'bg-teal-50 dark:bg-teal-900/20', border:'border-teal-200 dark:border-teal-800' },
  { iconKey:'kosgeb',   code:'KOSGEB',                   name:{tr:'KOBİ Belgesi',en:'SME Certificate'},                             color:'from-red-600 to-red-700',       bg:'bg-red-50 dark:bg-red-900/20',        border:'border-red-200 dark:border-red-800' },
  { iconKey:'brand',    code:'MedDataPACS',              name:{tr:'Marka Tescil Belgesi',en:'Brand Registration Certificate'},      color:'from-slate-500 to-slate-700',   bg:'bg-slate-50 dark:bg-slate-800',       border:'border-slate-200 dark:border-slate-700' },
]

function CertCard({ cert, lang, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <div ref={ref}
      className={`flex items-center gap-4 ${cert.bg} ${cert.border} border rounded-xl p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-md ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
      style={{ transitionDelay: `${delay}ms` }}>
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-white flex-shrink-0 shadow-sm`}>
        {certIcons[cert.iconKey]}
      </div>
      <div>
        <div className="font-extrabold text-navy dark:text-white text-sm mb-0.5">{cert.code}</div>
        <div className="text-slate-500 dark:text-slate-400 text-xs leading-snug">{cert.name[lang] || cert.name.tr}</div>
      </div>
    </div>
  )
}

export default function Certifications({ lang }) {
  const title = lang === 'tr' ? 'Sertifikalar & Belgeler' : 'Certifications & Documents'
  const sub   = lang === 'tr'
    ? 'Kalite ve güvenlik standartlarına tam uyum sağlayan uluslararası sertifikalarımız.'
    : 'Our international certificates ensuring full compliance with quality and security standards.'

  return (
    <section id="certifications" className="py-24 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader title={title} sub={sub} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((c, i) => <CertCard key={c.code} cert={c} lang={lang} delay={i * 80} />)}
        </div>
      </div>
    </section>
  )
}
