import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import SectionHeader from './SectionHeader'

const events = {
  tr: [
    {
      month: 'KAS', year: '2018', tag: 'Bilgilendirme Toplantısı',
      title: 'MedData Bilgilendirme Toplantısı 2018',
      desc: 'e-Nabız, Tele-Tıp, Akılcı Laboratuvar ve HBYS çalıştayı. Hastane yetkilileri ve Sağlık Bakanlığı temsilcilerinin katılımıyla gerçekleştirildi.',
      detail: '01 – 02 Kasım 2018',
      cover: 'https://www.meddata.com.tr/img/meddatabilgilendirme061118/1.jpg',
      gallery: [
        'https://www.meddata.com.tr/img/meddatabilgilendirme061118/1.jpg',
        'https://www.meddata.com.tr/img/meddatabilgilendirme061118/2.jpg',
        'https://www.meddata.com.tr/img/meddatabilgilendirme061118/3.jpg',
        'https://www.meddata.com.tr/img/meddatabilgilendirme061118/4.jpg',
        'https://www.meddata.com.tr/img/meddatabilgilendirme061118/5.jpg',
        'https://www.meddata.com.tr/img/meddatabilgilendirme061118/6.jpg',
        'https://www.meddata.com.tr/img/meddatabilgilendirme061118/7.jpg',
      ],
    },
    {
      month: 'NİS', year: '2018', tag: 'Çalıştay',
      title: 'MedData Bilgi İşlem Çalıştayı – Antalya',
      desc: 'Hastane bilgi işlem personeli ve yazılım uzmanlarının bir araya geldiği teknik çalıştay. Antalya\'da gerçekleştirildi.',
      detail: '19 – 23 Nisan 2018',
      cover: 'https://www.meddata.com.tr/img/bilgiislemcalistayiantalya/1.jpg',
      gallery: [
        'https://www.meddata.com.tr/img/bilgiislemcalistayiantalya/1.jpg',
        'https://www.meddata.com.tr/img/bilgiislemcalistayiantalya/2.jpg',
      ],
    },
    {
      month: 'EYL', year: '2017', tag: 'Bilgilendirme Toplantısı',
      title: 'MedData Bilgilendirme Toplantısı 2017',
      desc: 'SGK daire başkanları ve MEDULA yazılım ekibinin katılımıyla Aktif Metropolitan Otel Ankara\'da düzenlendi.',
      detail: '23 Eylül 2017 · Aktif Metropolitan Otel, Ankara',
      cover: 'https://www.meddata.com.tr/tr/images/2017bilgilendirme/1.jpg',
      gallery: [
        'https://www.meddata.com.tr/tr/images/2017bilgilendirme/1.jpg',
        'https://www.meddata.com.tr/tr/images/2017bilgilendirme/2.jpg',
        'https://www.meddata.com.tr/tr/images/2017bilgilendirme/3.jpg',
        'https://www.meddata.com.tr/tr/images/2017bilgilendirme/4.jpg',
        'https://www.meddata.com.tr/tr/images/2017bilgilendirme/5.jpg',
        'https://www.meddata.com.tr/tr/images/2017bilgilendirme/6.jpg',
        'https://www.meddata.com.tr/tr/images/2017bilgilendirme/7.jpg',
        'https://www.meddata.com.tr/tr/images/2017bilgilendirme/8.jpg',
        'https://www.meddata.com.tr/tr/images/2017bilgilendirme/9.jpg',
      ],
    },
    {
      month: 'SGK', year: 'Pilot', tag: 'Pilot Proje',
      title: 'Türkiye\'de İlk: Fatura Eki Belgelerin Dijital Gönderimi',
      desc: 'SGK işbirliğiyle Konak Hastanesinde gerçekleştirilen pilot proje ile fatura eki belgeler ilk kez dijital ortamda gönderildi.',
      detail: 'SGK işbirliği – Konak Hastanesi',
      cover: 'https://www.meddata.com.tr/tr/images/2017konakhastanesi/1.jpg',
      gallery: [
        'https://www.meddata.com.tr/tr/images/2017konakhastanesi/1.jpg',
        'https://www.meddata.com.tr/tr/images/konakhastanesi/2.jpg',
      ],
    },
  ],
  en: [
    {
      month: 'NOV', year: '2018', tag: 'Information Meeting',
      title: 'MedData Information Meeting 2018',
      desc: 'e-Pulse, Tele-Medicine, Smart Laboratory and HIS workshop. Held with the participation of hospital officials and Ministry of Health representatives.',
      detail: '01 – 02 November 2018',
      cover: 'https://www.meddata.com.tr/img/meddatabilgilendirme061118/1.jpg',
      gallery: ['https://www.meddata.com.tr/img/meddatabilgilendirme061118/1.jpg','https://www.meddata.com.tr/img/meddatabilgilendirme061118/2.jpg','https://www.meddata.com.tr/img/meddatabilgilendirme061118/3.jpg'],
    },
    {
      month: 'APR', year: '2018', tag: 'Workshop',
      title: 'MedData IT Workshop – Antalya',
      desc: 'Technical workshop bringing together hospital IT staff and software experts. Held in Antalya.',
      detail: '19 – 23 April 2018',
      cover: 'https://www.meddata.com.tr/img/bilgiislemcalistayiantalya/1.jpg',
      gallery: ['https://www.meddata.com.tr/img/bilgiislemcalistayiantalya/1.jpg','https://www.meddata.com.tr/img/bilgiislemcalistayiantalya/2.jpg'],
    },
    {
      month: 'SEP', year: '2017', tag: 'Information Meeting',
      title: 'MedData Information Meeting 2017',
      desc: 'Organized at Aktif Metropolitan Hotel Ankara with SGK directors and MEDULA software team.',
      detail: '23 September 2017 · Aktif Metropolitan Hotel, Ankara',
      cover: 'https://www.meddata.com.tr/tr/images/2017bilgilendirme/1.jpg',
      gallery: ['https://www.meddata.com.tr/tr/images/2017bilgilendirme/1.jpg','https://www.meddata.com.tr/tr/images/2017bilgilendirme/2.jpg'],
    },
    {
      month: 'SGK', year: 'Pilot', tag: 'Pilot Project',
      title: 'First in Turkey: Digital Invoice Submission',
      desc: 'Invoice attachments were sent digitally for the first time in Turkey at Konak Hospital in cooperation with SGK.',
      detail: 'SGK cooperation – Konak Hospital',
      cover: 'https://www.meddata.com.tr/tr/images/2017konakhastanesi/1.jpg',
      gallery: ['https://www.meddata.com.tr/tr/images/2017konakhastanesi/1.jpg'],
    },
  ]
}

/* Lightbox */
function Lightbox({ images, start, onClose }) {
  const [idx, setIdx] = useState(start)
  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={onClose}>
      <button className="absolute top-5 right-5 text-white/70 hover:text-white text-3xl leading-none" onClick={onClose}>×</button>
      <button className="absolute left-5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl" onClick={e => { e.stopPropagation(); setIdx(i => Math.max(0, i-1)) }}>‹</button>
      <img src={images[idx]} alt="" className="max-h-[85vh] max-w-full rounded-xl shadow-2xl" onClick={e => e.stopPropagation()} />
      <button className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl" onClick={e => { e.stopPropagation(); setIdx(i => Math.min(images.length-1, i+1)) }}>›</button>
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_,i) => <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i===idx?'bg-white':'bg-white/30'}`}/>)}
      </div>
    </div>
  )
}

function EventCard({ ev, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })
  const [lb, setLb] = useState(null)

  return (
    <>
      {lb !== null && <Lightbox images={ev.gallery} start={lb} onClose={() => setLb(null)} />}
      <div ref={ref}
        className={`card overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        style={{ transitionDelay: `${delay}ms` }}>
        {/* Cover image */}
        <div className="relative -mx-7 -mt-7 mb-5 overflow-hidden" style={{ height: 200 }}>
          <img
            src={ev.cover}
            alt={ev.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105 cursor-pointer"
            onClick={() => setLb(0)}
            loading="lazy"
          />
          {/* Tag overlay */}
          <div className="absolute top-3 left-3">
            <span className="bg-brand text-white text-xs font-bold px-3 py-1 rounded-full">{ev.tag}</span>
          </div>
          {/* Gallery count */}
          {ev.gallery.length > 1 && (
            <button onClick={() => setLb(0)}
              className="absolute bottom-3 right-3 bg-black/60 hover:bg-black/80 text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              {ev.gallery.length}
            </button>
          )}
        </div>

        {/* Date badge + content */}
        <div className="flex gap-4">
          <div className="flex-shrink-0 w-12 bg-gradient-to-b from-navy to-brand rounded-xl flex flex-col items-center justify-center text-white py-2.5 text-center">
            <span className="text-xs font-extrabold tracking-widest leading-none">{ev.month}</span>
            <span className="text-sm font-bold mt-1">{ev.year}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-navy dark:text-white text-sm mb-1.5 leading-snug">{ev.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-2 line-clamp-2">{ev.desc}</p>
            <span className="text-brand text-xs font-semibold">{ev.detail}</span>
          </div>
        </div>

        {/* Thumbnail strip */}
        {ev.gallery.length > 1 && (
          <div className="flex gap-1.5 mt-4 overflow-x-auto scrollbar-hide">
            {ev.gallery.slice(0, 5).map((img, i) => (
              <button key={i} onClick={() => setLb(i)}
                className="flex-shrink-0 w-14 h-10 rounded-lg overflow-hidden border-2 border-transparent hover:border-brand transition-all">
                <img src={img} alt="" className="w-full h-full object-cover" loading="lazy"/>
              </button>
            ))}
            {ev.gallery.length > 5 && (
              <button onClick={() => setLb(5)}
                className="flex-shrink-0 w-14 h-10 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-500 dark:text-slate-400 hover:bg-brand hover:text-white transition-all">
                +{ev.gallery.length - 5}
              </button>
            )}
          </div>
        )}
      </div>
    </>
  )
}

export default function Events({ lang }) {
  const d = events[lang] || events.tr
  const title = lang === 'tr' ? 'Etkinlikler' : 'Events'
  const sub   = lang === 'tr' ? 'MedData olarak sektörün nabzını tuttuğumuz toplantı ve çalıştaylar.' : 'Meetings and workshops where MedData keeps a pulse on the industry.'
  return (
    <section id="events" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader title={title} sub={sub} />
        <div className="grid md:grid-cols-2 gap-6">
          {d.map((ev, i) => <EventCard key={i} ev={ev} delay={i * 100} />)}
        </div>
      </div>
    </section>
  )
}
