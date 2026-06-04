import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from './SectionHeader'

const TAB_ICONS = {
  hbys: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M3 7v14M21 7v14M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2M9 21V10h6v11M12 6v4m-2-2h4"/>
    </svg>
  ),
  auto: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 0 0 2.572-1.065z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  mobile: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="5" y="2" width="14" height="20" rx="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3"/>
    </svg>
  ),
}

const TAB_ICONS_LG = {
  hbys: (
    <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M3 7v14M21 7v14M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2M9 21V10h6v11M12 6v4m-2-2h4"/>
    </svg>
  ),
  auto: (
    <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 0 0 2.572-1.065z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  mobile: (
    <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="5" y="2" width="14" height="20" rx="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3"/>
    </svg>
  ),
}

const data = {
  tr: {
    title: 'Ürünlerimiz',
    sub: 'Sağlık sektörünün her ihtiyacına yönelik modüler ve entegre yazılım çözümleri.',
    tabs: [
      {
        id: 'hbys', label: 'HBYS',
        title: 'Hastane Bilgi Yönetim Sistemleri',
        sub: 'Hasta kabulden taburculuğa tüm klinik ve idari süreçleri tek platformda yönetin.',
        features: ['Yönetim / Supervisor modülü', 'Hasta kabul / Hasta yatış çıkış', 'Ön muhasebe, Resmi muhasebe, Maliyet yönetimi, Personel işlemleri', 'Kurumlar – İcmal – Stok – Ambar – Ayniyet – Eczane', 'Tüm doktor modülleri, Servisler, Laboratuarlar'],
        btn: 'Demo Talep Et'
      },
      {
        id: 'auto', label: 'Otomasyonlar',
        title: 'Otomasyonlar',
        sub: 'SGK, MEDULA ve ÇKYS entegrasyonuyla muhasebe, personel ve radyoloji süreçlerinizi otomatikleştirin.',
        features: ['Muhasebe otomasyonu', 'Laboratuar otomasyonu', 'Personel otomasyonu', 'İş zekası', 'Maliyet muhasebesi', 'Radyoloji bilgi sistemi', 'Stok-Eczane'],
        btn: 'Demo Talep Et'
      },
      {
        id: 'mobile', label: 'MedData Mobil',
        title: 'MedData Mobil',
        sub: 'iOS ve Android üzerinden doktor, laboratuvar ve yönetici işlemlerine güvenli erişim.',
        features: ['Hasta kabul modülü', 'Doktor modülü', 'Laboratuar Modülü', 'Yönetici'],
        btn: 'Demo Talep Et'
      },
    ]
  },
  en: {
    title: 'Our Products',
    sub: 'Modular and integrated software solutions for every need of the healthcare sector.',
    tabs: [
      {
        id: 'hbys', label: 'HIS',
        title: 'Hospital Information System',
        sub: 'Manage all clinical and administrative processes — from admission to discharge — on a single platform.',
        features: ['Management / Supervisor module', 'Patient intake / Admission & discharge', 'Accounting, cost management, personnel operations', 'Stock, warehouse, pharmacy management', 'All doctor modules, services, laboratories'],
        btn: 'Request Demo'
      },
      {
        id: 'auto', label: 'Automations',
        title: 'Automations',
        sub: 'Automate accounting, personnel and radiology workflows with SGK, MEDULA and ÇKYS integration.',
        features: ['Accounting automation', 'Laboratory automation', 'Personnel automation', 'Business intelligence', 'Cost accounting', 'Radiology information system', 'Stock-Pharmacy'],
        btn: 'Request Demo'
      },
      {
        id: 'mobile', label: 'MedData Mobile',
        title: 'MedData Mobile',
        sub: 'Secure access to doctor, laboratory and manager operations via iOS and Android.',
        features: ['Patient intake module', 'Doctor module', 'Laboratory module', 'Manager module'],
        btn: 'Request Demo'
      },
    ]
  }
}

export default function Products({ lang }) {
  const [active, setActive] = useState(0)
  const d = data[lang] || data.tr
  const tab = d.tabs[active]

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="products" className="py-24 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader title={d.title} sub={d.sub} />

        {/* Tab Bar */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-1 gap-1">
            {d.tabs.map((t, i) => (
              <button key={t.id} onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${active===i ? 'bg-brand text-white shadow-md' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                <span>{TAB_ICONS[t.id]}</span><span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-2 gap-12 items-start bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 md:p-12 shadow-sm">
            <div>
              <div className="w-16 h-16 rounded-2xl bg-brand/10 flex items-center justify-center mb-5 text-brand">{TAB_ICONS_LG[tab.id]}</div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-navy dark:text-white mb-2">{tab.title}</h3>
              <p className="text-brand font-semibold mb-6">{tab.sub}</p>
              <ul className="space-y-3 mb-8">
                {tab.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <svg className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => scrollTo('contact')} className="btn-primary">{tab.btn}</button>
            </div>
            <div className="flex justify-center">
              <ProductMockup type={tab.id} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

const PRODUCT_IMGS = {
  hbys:   'https://www.meddata.com.tr/img/mockups/tab1.png',
  auto:   'https://www.meddata.com.tr/img/mockups/tab3.png',
  mobile: 'https://www.meddata.com.tr/img/mockups/tab2.png',
}

function ProductMockup({ type }) {
  const src = PRODUCT_IMGS[type] || PRODUCT_IMGS.hbys
  const isMobile = type === 'mobile'

  if (isMobile) return (
    <div className="relative flex justify-center items-end gap-4 py-4">
      {/* Back phone */}
      <div className="absolute right-8 top-8 w-44 rounded-[2rem] border-4 border-slate-300 dark:border-slate-600 shadow-xl overflow-hidden opacity-60">
        <img src={src} alt="MedData Mobil" className="w-full object-cover object-top" style={{ height: 300 }} loading="lazy"/>
      </div>
      {/* Front phone */}
      <div className="relative z-10 w-48 bg-white dark:bg-slate-900 rounded-[2.4rem] border-4 border-slate-400 dark:border-slate-500 shadow-2xl overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-6 bg-black/20 dark:bg-black/40 flex items-center justify-center z-10">
          <div className="w-14 h-1 bg-slate-400 dark:bg-slate-600 rounded-full"/>
        </div>
        <img src={src} alt="MedData Mobil" className="w-full object-cover object-top" style={{ height: 320 }} loading="lazy"/>
      </div>
    </div>
  )

  return (
    <div className="w-full max-w-lg">
      <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-slate-700 border-b border-slate-200 dark:border-slate-600">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400"/>
            <div className="w-3 h-3 rounded-full bg-yellow-400"/>
            <div className="w-3 h-3 rounded-full bg-green-400"/>
          </div>
          <div className="flex-1 mx-2 bg-white dark:bg-slate-600 rounded-md px-3 py-0.5 text-slate-400 dark:text-slate-300 text-xs font-mono truncate">
            meddata.com.tr/{type === 'hbys' ? 'hbys' : 'otomasyonlar'}
          </div>
        </div>
        <img
          src={src}
          alt={type === 'hbys' ? 'HBYS Ekranı' : 'Otomasyonlar Ekranı'}
          className="w-full object-cover object-top"
          style={{ maxHeight: 340 }}
          loading="lazy"
        />
      </div>
      {/* Stand base */}
      <div className="h-2.5 bg-slate-200 dark:bg-slate-700 rounded-b-sm mx-6"/>
      <div className="h-1.5 bg-slate-300 dark:bg-slate-600 rounded-b-lg mx-4"/>
    </div>
  )

  return (
    <div className="flex gap-5 justify-center">
      {[false, true].map((offset, i) => (
        <div key={i} className={`${offset ? 'mt-8' : ''} w-36 bg-white dark:bg-slate-800 rounded-[1.8rem] border-4 border-slate-300 dark:border-slate-600 shadow-2xl overflow-hidden`}>
          <div className="bg-slate-200 dark:bg-slate-700 text-center text-xs py-1 text-slate-500">{i===0?'09:31':'09:35'}</div>
          <div className="bg-navy px-3 py-2 flex justify-between items-center">
            <span className="text-white font-bold text-xs">MEDDATA</span>
            <svg className="w-4 h-4 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>
          </div>
          <div className="p-2 space-y-1.5">
            {i===0
              ? [['A.YÜKSEL','Üroloji','green'],['F.DEMİR','Kardiyoloji','amber'],['A.KAYA','Nöroloji','blue']].map(([n,d,c]) => (
                  <div key={n} className="bg-slate-50 dark:bg-slate-700 rounded-lg p-1.5 text-xs">
                    <div className="font-bold text-slate-800 dark:text-white truncate">{n}</div>
                    <span className={`text-${c}-600 bg-${c}-100 text-xs px-1.5 py-0.5 rounded-full`}>{d}</span>
                  </div>
                ))
              : ['Hemogram','Biyokimya','Koagülasyon'].map(n => (
                  <div key={n} className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-700 rounded-lg p-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0"/>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate">{n}</span>
                  </div>
                ))
            }
          </div>
        </div>
      ))}
    </div>
  )
}
