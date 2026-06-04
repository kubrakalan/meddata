import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import SectionHeader from './SectionHeader'

const data = {
  tr: {
    title: '1997\'den Bu Yana\nSağlıkta Güvenilir Çözüm',
    sub: 'MedData, 1997 yılında Ankara\'da %100 yerli sermaye ile kurulmuştur. Yazılım sektöründe üretim, pazarlama, satış, danışmanlık ve eğitim alanlarında faaliyet göstermekteyiz.',
    btn: 'Hakkımızda Daha Fazla',
    mission: 'Misyon',
    missionText: 'Yazılım sektöründe konumunu güçlendirerek müşterilere uzman çözümler sunmak.',
    vision: 'Vizyon',
    visionText: '93/42/AT Tıbbi cihaz direktifi gerekliliklerine uygun şekilde yönetim sistemini sürekli geliştirmek.',
    stats: [{ n:'140+', l:'Özel Hastane' },{ n:'97+', l:'Tıp Merkezi' },{ n:'1997', l:'Kuruluş' },{ n:'%100', l:'Yerli Sermaye' }],
    imgCaption: 'Konya Özel Farabi Hastanesi — MedData HBYS referansı',
  },
  en: {
    title: 'Reliable Solution in\nHealthcare Since 1997',
    sub: 'MedData was founded in Ankara in 1997 with 100% domestic capital. We operate in software production, marketing, sales, consultancy and training.',
    btn: 'More About Us',
    mission: 'Mission',
    missionText: 'To provide expert solutions to customers by strengthening its position in the software sector.',
    vision: 'Vision',
    visionText: 'To continuously develop the management system in compliance with 93/42/EEC medical device directive.',
    stats: [{ n:'140+', l:'Private Hospitals' },{ n:'97+', l:'Medical Centers' },{ n:'1997', l:'Founded' },{ n:'100%', l:'Domestic Capital' }],
    imgCaption: 'Konya Özel Farabi Hospital — MedData HIS reference',
  }
}

function Counter({ n, l, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true })
  return (
    <div ref={ref} className={`text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      style={{ transitionDelay: `${delay}ms` }}>
      <div className="text-3xl font-extrabold text-brand mb-1">{n}</div>
      <div className="text-xs text-slate-500 dark:text-slate-400">{l}</div>
    </div>
  )
}

export default function About({ lang }) {
  const d = data[lang] || data.tr
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <div className={`transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <span className="inline-block bg-brand/10 text-brand text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-wider">
              {lang === 'tr' ? 'Hakkımızda' : 'About Us'}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy dark:text-white mb-5 whitespace-pre-line leading-tight">
              {d.title}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">{d.sub}</p>

            <div className="grid grid-cols-4 gap-4 mb-8">
              {d.stats.map((s, i) => <Counter key={i} n={s.n} l={s.l} delay={i * 100} />)}
            </div>

            <div className="space-y-3 mb-8">
              <div className="flex gap-4 bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border-l-4 border-brand">
                <div className="w-8 h-8 bg-brand/10 rounded-lg flex items-center justify-center flex-shrink-0 text-brand">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </div>
                <div>
                  <div className="font-bold text-navy dark:text-white text-sm mb-0.5">{d.mission}</div>
                  <div className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{d.missionText}</div>
                </div>
              </div>
              <div className="flex gap-4 bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border-l-4 border-navy dark:border-slate-500">
                <div className="w-8 h-8 bg-navy/10 dark:bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 text-navy dark:text-white">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <div>
                  <div className="font-bold text-navy dark:text-white text-sm mb-0.5">{d.vision}</div>
                  <div className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{d.visionText}</div>
                </div>
              </div>
            </div>

            <Link to="/hakkimizda" className="btn-primary inline-flex items-center gap-2">
              {d.btn}
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
            </Link>
          </div>

          {/* Real hospital image */}
          <div className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
                <img
                  src="https://www.meddata.com.tr/img/farabi.jpg"
                  alt="Konya Özel Farabi Hastanesi"
                  className="w-full object-cover"
                  style={{ height: 380 }}
                  onError={(e) => {
                    e.target.src = 'https://www.meddata.com.tr/img/irmet.jpg'
                  }}
                />
                {/* Overlay caption */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-5">
                  <p className="text-white text-sm font-semibold">{d.imgCaption}</p>
                </div>
              </div>
              {/* Stats badge */}
              <div className="absolute -top-4 -right-4 bg-brand text-white rounded-2xl px-5 py-3 shadow-xl text-center">
                <div className="text-2xl font-extrabold leading-none">237</div>
                <div className="text-xs text-white/80 mt-0.5">{lang === 'tr' ? 'Kurum' : 'Institutions'}</div>
              </div>
            </div>

            {/* Cert badges below image */}
            <div className="flex flex-wrap gap-2 mt-4">
              {['ISO 9001:2015','ISO/IEC 27001','TSE SPICE','KOSGEB'].map(c => (
                <span key={c} className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-full font-medium flex items-center gap-1.5">
                  <svg className="w-3 h-3 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
