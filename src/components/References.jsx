import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import SectionHeader from './SectionHeader'

/* Öne çıkan referans hastaneler */
const featuredRefs = [
  { name: 'Konya Özel Farabi Hastanesi',     city: 'Konya',       type: { tr: 'Özel Hastane',   en: 'Private Hospital'  }, since: '2008' },
  { name: 'İrmet Hastanesi',                  city: 'Çerkezköy',   type: { tr: 'Özel Hastane',   en: 'Private Hospital'  }, since: '2011' },
  { name: 'Özel Ankara Güven Hastanesi',      city: 'Ankara',      type: { tr: 'Özel Hastane',   en: 'Private Hospital'  }, since: '2005' },
  { name: 'Özel Bursa Acıbadem',              city: 'Bursa',       type: { tr: 'Tıp Merkezi',    en: 'Medical Center'    }, since: '2013' },
  { name: 'Gaziantep Özel Sanko Hastanesi',   city: 'Gaziantep',   type: { tr: 'Özel Hastane',   en: 'Private Hospital'  }, since: '2010' },
  { name: 'Kayseri Özel Hastanesi',           city: 'Kayseri',     type: { tr: 'Özel Hastane',   en: 'Private Hospital'  }, since: '2009' },
  { name: 'İzmir Özel Konak',                 city: 'İzmir',       type: { tr: 'Tıp Merkezi',    en: 'Medical Center'    }, since: '2014' },
  { name: 'Mersin Şehir Hastanesi',           city: 'Mersin',      type: { tr: 'Özel Hastane',   en: 'Private Hospital'  }, since: '2016' },
  { name: 'Diyarbakır Özel Hastanesi',        city: 'Diyarbakır',  type: { tr: 'Özel Hastane',   en: 'Private Hospital'  }, since: '2012' },
  { name: 'İstanbul Özel Medikal Park',       city: 'İstanbul',    type: { tr: 'Hastane Grubu',  en: 'Hospital Group'    }, since: '2007' },
  { name: 'Tekirdağ Özel Sağlık Merkezi',     city: 'Tekirdağ',    type: { tr: 'Sağlık Merkezi', en: 'Health Center'     }, since: '2015' },
  { name: 'Ankara Bilkent Şehir Hastanesi',   city: 'Ankara',      type: { tr: 'Kamu Ortaklığı', en: 'PPP Hospital'      }, since: '2019' },
]

function RefCard({ data: refData, lang, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const isEn = lang === 'en'
  return (
    <div ref={ref}
      className={`card card-hover group transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      style={{ transitionDelay: `${delay}ms` }}>
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center flex-shrink-0 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M3 7v14M21 7v14M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2M9 21V10h6v11M12 6v4m-2-2h4"/>
          </svg>
        </div>
        <span className="text-[10px] font-bold text-brand bg-brand/10 px-2 py-0.5 rounded-full whitespace-nowrap">
          {isEn ? 'Since' : 'Yılından beri'} {refData.since}
        </span>
      </div>
      <h4 className="font-bold text-navy dark:text-white text-sm leading-snug mb-1 group-hover:text-brand transition-colors">
        {refData.name}
      </h4>
      <div className="flex items-center gap-1.5 text-xs text-slate-400">
        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
        </svg>
        {refData.city}
        <span className="opacity-40">·</span>
        {refData.type[lang] || refData.type.tr}
      </div>
    </div>
  )
}

const cityData = {
  istanbul:   { name: 'İstanbul',   nameEn: 'Istanbul',   region: 'Marmara Bölgesi',        regionEn: 'Marmara Region',          hospitals: 35, centers: 22, note: 'En yoğun hizmet bölgesi',    noteEn: 'Highest service density',    cx: 145, cy: 69 },
  tekirdag:   { name: 'Tekirdağ',   nameEn: 'Tekirdağ',   region: 'Marmara Bölgesi',        regionEn: 'Marmara Region',          hospitals: 5,  centers: 4,  note: 'İrmet Hospital – Çerkezköy', noteEn: 'İrmet Hospital – Çerkezköy', cx: 95,  cy: 74 },
  bursa:      { name: 'Bursa',      nameEn: 'Bursa',      region: 'Marmara Bölgesi',        regionEn: 'Marmara Region',          hospitals: 8,  centers: 6,  note: '',                           noteEn: '',                           cx: 158, cy: 108 },
  ankara:     { name: 'Ankara',     nameEn: 'Ankara',     region: 'İç Anadolu (Merkez)',    regionEn: 'Central Anatolia',        hospitals: 28, centers: 18, note: 'MedData Genel Merkezi',       noteEn: 'MedData Headquarters',       cx: 318, cy: 119, hq: true },
  izmir:      { name: 'İzmir',      nameEn: 'Izmir',      region: 'Ege Bölgesi',            regionEn: 'Aegean Region',           hospitals: 20, centers: 15, note: '',                           noteEn: '',                           cx: 58,  cy: 190 },
  konya:      { name: 'Konya',      nameEn: 'Konya',      region: 'İç Anadolu',             regionEn: 'Central Anatolia',        hospitals: 7,  centers: 5,  note: 'Konya Özel Farabi Hastanesi', noteEn: 'Konya Özel Farabi Hospital', cx: 302, cy: 210 },
  kayseri:    { name: 'Kayseri',    nameEn: 'Kayseri',    region: 'İç Anadolu',             regionEn: 'Central Anatolia',        hospitals: 8,  centers: 6,  note: '',                           noteEn: '',                           cx: 438, cy: 170 },
  mersin:     { name: 'Mersin',     nameEn: 'Mersin',     region: 'Akdeniz Bölgesi',        regionEn: 'Mediterranean',           hospitals: 7,  centers: 5,  note: '',                           noteEn: '',                           cx: 399, cy: 258 },
  gaziantep:  { name: 'Gaziantep',  nameEn: 'Gaziantep',  region: 'Güneydoğu Anadolu',      regionEn: 'Southeastern Anatolia',   hospitals: 9,  centers: 7,  note: '',                           noteEn: '',                           cx: 525, cy: 248 },
  diyarbakir: { name: 'Diyarbakır', nameEn: 'Diyarbakır', region: 'Güneydoğu Anadolu',      regionEn: 'Southeastern Anatolia',   hospitals: 6,  centers: 5,  note: '',                           noteEn: '',                           cx: 648, cy: 208 },
}

/*
 * Daha doğru ve pürüzsüz Türkiye sınır yolu.
 * Koordinat sistemi: viewBox 0 0 900 330
 * x ≈ (boylam - 26°) × 45   |   y ≈ (42.2° - enlem) × 51
 */
const TURKEY_PATH = `
  M 12,50
  C 10,56 10,66 12,76
  L 14,92
  C 14,100 12,108 10,116
  C 16,120 24,124 30,132
  C 32,140 30,150 26,160
  C 28,168 34,176 38,184
  C 40,190 44,196 48,202
  C 50,210 48,218 44,226
  C 42,234 42,242 46,250
  C 52,258 62,268 76,278
  C 90,286 108,292 128,295
  C 148,297 168,296 184,292
  C 198,288 208,282 214,275
  C 226,278 240,280 256,280
  C 278,280 300,278 320,276
  C 336,278 350,280 365,276
  C 378,264 386,254 394,258
  C 406,252 420,247 432,254
  C 446,263 460,270 474,272
  C 484,268 494,264 500,270
  C 518,263 540,256 562,250
  C 586,244 612,242 638,240
  C 668,239 702,238 740,237
  C 775,234 820,230 862,226
  L 862,128
  C 856,116 846,106 840,96
  C 830,82 818,68 808,60
  C 794,50 778,44 760,44
  C 742,40 722,42 702,46
  C 680,40 656,36 630,36
  C 606,32 582,28 558,32
  C 534,26 510,20 485,16
  C 458,10 428,6 396,4
  C 360,2 322,4 286,10
  C 254,16 224,26 198,36
  C 178,42 160,50 148,58
  C 138,54 126,52 112,50
  C 98,46 84,42 70,42
  C 54,42 38,46 28,50
  C 22,50 16,50 12,50 Z
`

/* Türkiye'nin kuzey kıyı şeridini yansıtan dekoratif arka plan dalgası */
const SEA_HIGHLIGHT = `M 0,100 C 150,80 300,110 450,90 C 600,70 750,95 900,75 L 900,0 L 0,0 Z`

export default function References({ lang }) {
  const [active, setActive]       = useState(null)
  const [tipPos, setTipPos]       = useState({ x: 0, y: 0 })
  const isEn = lang === 'en'

  const title = isEn ? 'Our References' : 'Referanslarımız'
  const sub   = isEn
    ? 'Trusted by 237 healthcare institutions across Turkey.'
    : 'Türkiye genelinde 237 sağlık kuruluşunda güvenle kullanılıyor.'

  const stats = isEn
    ? [['237','Total Institutions'],['140','Private Hospitals'],['97','Medical Centers'],['27+','Years Experience']]
    : [['237','Toplam Kurum'],['140','Özel Hastane'],['97','Tıp Merkezi'],['27+','Yıl Tecrübe']]

  const onEnter = (e, key) => {
    const rect = e.currentTarget.closest('svg').getBoundingClientRect()
    const svgW = rect.width
    const svgH = rect.height
    const scaleX = 900 / svgW
    const scaleY = 330 / svgH
    const rawX   = (e.clientX - rect.left) * scaleX
    const rawY   = (e.clientY - rect.top)  * scaleY
    setActive(key)
    setTipPos({ x: rawX, y: rawY })
  }
  const onMove = (e) => {
    if (!active) return
    const rect = e.currentTarget.getBoundingClientRect()
    const svgW = rect.width
    const svgH = rect.height
    const scaleX = 900 / svgW
    const scaleY = 330 / svgH
    setTipPos({
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top)  * scaleY,
    })
  }
  const onLeave = () => setActive(null)

  const d = active ? cityData[active] : null

  return (
    <section id="references" className="py-24 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader title={title} sub={sub} />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">
          {stats.map(([n, l]) => (
            <div key={l} className="card card-hover text-center">
              <div className="text-4xl font-extrabold text-brand mb-1">{n}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{l}</div>
            </div>
          ))}
        </div>

        {/* Featured reference hospitals */}
        <div className="mb-14">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-6">
            {isEn ? 'Featured References' : 'Öne Çıkan Referanslarımız'}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredRefs.map((r, i) => (
              <RefCard key={r.name} data={r} lang={lang} delay={i * 60} />
            ))}
          </div>
        </div>

        {/* Map wrapper */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50">

          {/* Floating tooltip — positioned absolutely over the card */}
          {d && (
            <div
              className="absolute z-30 pointer-events-none"
              style={{
                left: `calc(${(tipPos.x / 900) * 100}% + 14px)`,
                top:  `calc(${(tipPos.y / 330) * 100}% - 10px)`,
                maxWidth: 220,
              }}>
              <div className="bg-white/96 dark:bg-slate-900/96 backdrop-blur-md border border-slate-200 dark:border-slate-600 rounded-xl shadow-2xl p-4">
                <div className="flex items-center gap-2 mb-2.5 pb-2 border-b border-slate-100 dark:border-slate-700">
                  <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${d.hq ? 'bg-amber-400' : 'bg-brand'}`}/>
                  <span className="font-bold text-navy dark:text-white text-sm">{isEn ? d.nameEn : d.name}</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-400">{isEn ? 'Region' : 'Bölge'}</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200 text-right leading-tight">
                      {isEn ? d.regionEn : d.region}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-400">{isEn ? 'Private Hospitals' : 'Özel Hastane'}</span>
                    <span className="font-bold text-brand">{d.hospitals}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-400">{isEn ? 'Medical Centers' : 'Tıp Merkezi'}</span>
                    <span className="font-bold text-brand">{d.centers}</span>
                  </div>
                  {(isEn ? d.noteEn : d.note) && (
                    <div className="text-amber-600 dark:text-amber-400 font-semibold pt-1.5 border-t border-slate-100 dark:border-slate-700">
                      {isEn ? d.noteEn : d.note}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SVG map */}
          <svg
            viewBox="0 0 900 330"
            className="w-full h-auto block"
            onMouseMove={onMove}
            onMouseLeave={onLeave}>

            <defs>
              {/* Ocean gradient */}
              <linearGradient id="ref-ocean" x1="0%" y1="0%" x2="60%" y2="100%">
                <stop offset="0%"   stopColor="#03091a"/>
                <stop offset="100%" stopColor="#06122e"/>
              </linearGradient>

              {/* Land gradient */}
              <linearGradient id="ref-land" x1="10%" y1="0%" x2="90%" y2="100%">
                <stop offset="0%"   stopColor="#1c3d72"/>
                <stop offset="40%"  stopColor="#1e4585"/>
                <stop offset="100%" stopColor="#142f5e"/>
              </linearGradient>

              {/* Land border glow */}
              <filter id="ref-glow" x="-8%" y="-8%" width="116%" height="116%">
                <feGaussianBlur stdDeviation="3.5" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>

              {/* Pin soft glow */}
              <filter id="ref-pin-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="2.5" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>

              {/* Gold glow for HQ */}
              <filter id="ref-hq-glow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="5" result="blur"/>
                <feColorMatrix in="blur" type="matrix"
                  values="1.2 0.5 0 0 0  0.8 0.6 0 0 0  0 0 0.1 0 0  0 0 0 0.9 0"/>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>

              {/* Dot pattern for ocean texture */}
              <pattern id="ref-dots" width="30" height="30" patternUnits="userSpaceOnUse">
                <circle cx="15" cy="15" r="0.8" fill="rgba(100,160,255,0.06)"/>
              </pattern>

              {/* Thin grid for land */}
              <pattern id="ref-grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5"/>
              </pattern>

              {/* Radial highlight over Turkey */}
              <radialGradient id="ref-land-highlight" cx="45%" cy="40%" r="55%">
                <stop offset="0%"   stopColor="rgba(74,158,255,0.12)"/>
                <stop offset="100%" stopColor="rgba(74,158,255,0)"/>
              </radialGradient>
            </defs>

            {/* ── Ocean ── */}
            <rect width="900" height="330" fill="url(#ref-ocean)"/>
            <rect width="900" height="330" fill="url(#ref-dots)"/>

            {/* Subtle sea shimmer */}
            <path d={SEA_HIGHLIGHT} fill="rgba(26,111,212,0.04)"/>

            {/* Longitude/latitude hint lines */}
            {[200, 400, 600, 800].map(x => (
              <line key={x} x1={x} y1="0" x2={x} y2="330"
                stroke="rgba(100,160,255,0.05)" strokeWidth="0.5" strokeDasharray="4 6"/>
            ))}
            {[80, 165, 250].map(y => (
              <line key={y} x1="0" y1={y} x2="900" y2={y}
                stroke="rgba(100,160,255,0.05)" strokeWidth="0.5" strokeDasharray="4 6"/>
            ))}

            {/* ── Turkey land — glow layer ── */}
            <path d={TURKEY_PATH}
              fill="rgba(30,69,133,0.5)"
              stroke="#3a7fd8"
              strokeWidth="7"
              strokeLinejoin="round"
              filter="url(#ref-glow)"/>

            {/* ── Turkey land — fill ── */}
            <path d={TURKEY_PATH}
              fill="url(#ref-land)"
              stroke="#4a9eff"
              strokeWidth="1.8"
              strokeLinejoin="round"/>

            {/* Land highlight overlay */}
            <path d={TURKEY_PATH} fill="url(#ref-land-highlight)"/>
            <path d={TURKEY_PATH} fill="url(#ref-grid)"/>

            {/* Subtle inner border */}
            <path d={TURKEY_PATH}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.5"/>

            {/* ── City pins ── */}
            {Object.entries(cityData).map(([key, c]) => {
              const isHQ  = !!c.hq
              const isAct = active === key
              const r     = isHQ ? 7 : (isAct ? 6 : 5)

              return (
                <g key={key} className="cursor-pointer"
                  onMouseEnter={(e) => onEnter(e, key)}>

                  {/* HQ pulse ring (SVG animate) */}
                  {isHQ && (
                    <circle cx={c.cx} cy={c.cy} fill="none" stroke="#f59e0b" strokeWidth="1.5">
                      <animate attributeName="r"       values="10;20;10" dur="2.2s" repeatCount="indefinite"/>
                      <animate attributeName="opacity" values="0.7;0.1;0.7" dur="2.2s" repeatCount="indefinite"/>
                    </circle>
                  )}

                  {/* Active ring */}
                  {isAct && !isHQ && (
                    <circle cx={c.cx} cy={c.cy} r={18}
                      fill="none" stroke="#4a9eff" strokeWidth="0.8" opacity="0.35"/>
                  )}

                  {/* Regular city halo */}
                  {!isHQ && (
                    <circle cx={c.cx} cy={c.cy} r={isAct ? 12 : 10}
                      fill="none" stroke="#4a9eff" strokeWidth="1"
                      opacity={isAct ? 0.5 : 0.2}/>
                  )}

                  {/* Core pin dot */}
                  {isHQ ? (
                    <circle cx={c.cx} cy={c.cy} r={r}
                      fill="#f59e0b"
                      stroke="#fef3c7" strokeWidth="2"
                      filter="url(#ref-hq-glow)"/>
                  ) : (
                    <circle cx={c.cx} cy={c.cy} r={r}
                      fill={isAct ? '#60a5fa' : '#3b82f6'}
                      stroke="rgba(255,255,255,0.9)" strokeWidth="1.6"
                      filter="url(#ref-pin-glow)"/>
                  )}

                  {/* City label — shadow via stroke trick */}
                  <text
                    x={c.cx}
                    y={c.cy - (isHQ ? 14 : 11)}
                    textAnchor="middle"
                    fontSize={isHQ ? '9' : '7.5'}
                    fontFamily="Inter, system-ui, sans-serif"
                    fontWeight={isHQ ? '700' : '600'}
                    stroke="rgba(3,9,26,0.85)"
                    strokeWidth="3"
                    paintOrder="stroke"
                    fill={isHQ ? '#fcd34d' : (isAct ? '#e0f2fe' : 'rgba(186,220,255,0.9)')}>
                    {isEn ? c.nameEn : c.name}
                  </text>
                </g>
              )
            })}

            {/* ── Legend ── */}
            <g transform="translate(762, 270)">
              <rect x="-6" y="-6" width="140" height="52" rx="7"
                fill="rgba(3,9,26,0.65)" stroke="rgba(74,158,255,0.2)" strokeWidth="0.8"/>

              {/* HQ */}
              <circle cx="7" cy="9" r="5" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.5"/>
              <text x="17" y="13" fontSize="7.5" fontFamily="Inter,sans-serif"
                fill="rgba(255,255,255,0.75)">
                {isEn ? 'MedData HQ' : 'MedData Merkezi'}
              </text>

              {/* City */}
              <circle cx="7" cy="29" r="4.5" fill="#3b82f6" stroke="rgba(255,255,255,0.8)" strokeWidth="1.2"/>
              <text x="17" y="33" fontSize="7.5" fontFamily="Inter,sans-serif"
                fill="rgba(255,255,255,0.75)">
                {isEn ? 'Service City' : 'Hizmet Şehri'}
              </text>
            </g>

            {/* ── Bottom info bar inside SVG ── */}
            <rect x="0" y="308" width="900" height="22" fill="rgba(3,9,26,0.7)"/>
            <text x="12" y="322" fontSize="7.5" fontFamily="Inter,sans-serif"
              fill="rgba(150,190,255,0.6)">
              {isEn ? 'Hover over a city to see details' : 'Şehrin üzerine gelin — detayları görün'}
            </text>
            <text x="888" y="322" textAnchor="end" fontSize="7.5" fontFamily="Inter,sans-serif"
              fontWeight="700" fill="rgba(74,158,255,0.9)">
              {isEn ? '237 institutions · Nationwide' : '237 kurum · Türkiye geneli'}
            </text>
          </svg>
        </div>
      </div>
    </section>
  )
}
