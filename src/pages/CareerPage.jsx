import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { useSEO } from '../hooks/useSEO'
import { sendCareerForm } from '../services/formService'

const CareerBenefitIcons = {
  target: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  book: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
    </svg>
  ),
  lab: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6m-6 0v5L5 15a4 4 0 0 0 3.5 6h7A4 4 0 0 0 19 15L15 8V3M9 3H7m8 0h2"/>
    </svg>
  ),
  team: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path strokeLinecap="round" strokeLinejoin="round" d="M23 21v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
}

const positions = {
  tr: ['Yazılım Geliştirici', 'Kıdemli Yazılım Geliştirici', 'Proje Yöneticisi', 'Sağlık Bilişim Uzmanı', 'Sistem Analisti', 'Teknik Destek Uzmanı', 'Satış & Pazarlama Uzmanı', 'Stajyer – Yazılım', 'Stajyer – İş Zekası'],
  en: ['Software Developer', 'Senior Software Developer', 'Project Manager', 'Health Informatics Specialist', 'System Analyst', 'Technical Support Specialist', 'Sales & Marketing Specialist', 'Intern – Software', 'Intern – Business Intelligence'],
}

export default function CareerPage({ lang, showToast }) {
  const isEn = lang === 'en'
  useSEO({
    title: isEn ? 'Career | MedData' : 'Kariyer | MedData',
    description: isEn
      ? 'Join MedData and contribute to Turkey\'s health informatics. Open positions in software development, health IT and more.'
      : 'MedData ailesine katılın, Türkiye\'nin sağlık bilişimine katkı sağlayın. Yazılım geliştirme ve sağlık bilişimi pozisyonları.',
    path: '/kariyer',
  })

  const [form, setForm]       = useState({ name:'', email:'', phone:'', position:'', info:'', kvkk: false, personal: false })
  const [file, setFile]       = useState(null)
  const [drag, setDrag]       = useState(false)
  const [loading, setLoading] = useState(false)
  const fileRef = useRef()

  useEffect(() => { window.scrollTo(0, 0) }, [])

  function handleFile(f) {
    if (f && f.type === 'application/pdf') setFile(f)
    else if (f) showToast(isEn ? 'Lütfen PDF dosyası yükleyin.' : 'Please upload a PDF file.')
  }

  function handleDrop(e) {
    e.preventDefault(); setDrag(false)
    handleFile(e.dataTransfer.files[0])
  }

  async function submit(e) {
    e.preventDefault()
    if (!form.kvkk) { showToast(isEn ? 'Please accept the KVKK terms.' : 'KVKK metnini kabul etmeniz gerekiyor.'); return }
    setLoading(true)
    try {
      await sendCareerForm({ name: form.name, email: form.email, phone: form.phone, position: form.position, info: form.info })
      showToast(isEn ? 'Application received, we will contact you!' : 'Başvurunuz alındı, sizinle iletişime geçeceğiz!')
      setForm({ name:'', email:'', phone:'', position:'', info:'', kvkk:false, personal:false })
      setFile(null)
    } catch {
      showToast(isEn ? 'Could not send. Please try again.' : 'Gönderilemedi, lütfen tekrar deneyin.')
    } finally {
      setLoading(false)
    }
  }

  const pos = positions[lang] || positions.tr

  return (
    <>
      <PageHero
        lang={lang}
        titleTr="Kariyer"
        titleEn="Career"
        subTr="MedData ailesine katıl, Türkiye'nin sağlık bilişimine katkı sağla."
        subEn="Join the MedData family, contribute to Turkey's health informatics."
        breadcrumbTr="Kariyer"
        breadcrumbEn="Career"
      />

      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 items-start">

            {/* Left info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-navy dark:text-white mb-3">
                  {isEn ? 'Why MedData?' : 'Neden MedData?'}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  {isEn
                    ? "Join a company that has been shaping Turkey's health informatics since 1997. We work on projects that make a difference in thousands of healthcare institutions."
                    : "1997'den bu yana Türkiye'nin sağlık bilişimini şekillendiren bir şirkette yer al. Binlerce sağlık kuruluşunda fark yaratan projelerde çalış."}
                </p>
              </div>

              {[
                { iconKey: 'target', t: isEn ? '237+ Institutions, Real Impact'   : '237+ Kurum, Gerçek Etki',          d: isEn ? 'Your code runs in hospitals treating real patients every day.'      : 'Yazdığın kod, her gün gerçek hastalara hizmet eden sistemlerde çalışır.' },
                { iconKey: 'book',   t: isEn ? 'Technical Growth Support'         : 'Teknik Gelişim Desteği',            d: isEn ? 'Certification budget, conference attendance and in-house training.' : 'Sertifikasyon bütçesi, konferans katılımı ve şirket içi eğitim fırsatları.' },
                { iconKey: 'lab',    t: isEn ? 'Bilkent Cyberpark R&D'             : 'Bilkent Cyberpark Ar-Ge',           d: isEn ? 'KOSGEB-certified R&D center focused on health technology.'          : 'KOSGEB destekli Ar-Ge merkezinde sağlık teknolojisi geliştir.' },
                { iconKey: 'team',   t: isEn ? 'Merit-Based Work Culture'          : 'Liyakat Odaklı Çalışma Kültürü',   d: isEn ? 'Promotions and roles are based on contribution, not seniority.'    : 'Kariyer adımları kıdeme değil, katkı ve yetkinliğe göre şekillenir.' },
              ].map(item => (
                <div key={item.t} className="flex gap-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
                  <div className="w-9 h-9 rounded-lg bg-brand/10 flex items-center justify-center text-brand flex-shrink-0 mt-0.5">{CareerBenefitIcons[item.iconKey]}</div>
                  <div>
                    <div className="font-bold text-navy dark:text-white text-sm mb-0.5">{item.t}</div>
                    <div className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{item.d}</div>
                  </div>
                </div>
              ))}

              {/* İK Policy */}
              <div className="bg-brand/5 dark:bg-brand/10 border border-brand/20 rounded-xl p-5">
                <h3 className="font-bold text-navy dark:text-white text-sm mb-2">
                  {isEn ? 'HR Policy' : 'İnsan Kaynakları Politikamız'}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                  {isEn
                    ? 'We evaluate all applications fairly on the basis of merit. We are committed to equal opportunity, diversity and an inclusive work environment.'
                    : 'Tüm başvuruları liyakat temelli ve adil biçimde değerlendiriyoruz. Fırsat eşitliği, çeşitlilik ve kapsayıcı bir çalışma ortamı taahhüt ediyoruz.'}
                </p>
              </div>
            </div>

            {/* Application form */}
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-extrabold text-navy dark:text-white mb-6">
                {isEn ? 'Apply Now' : 'Başvuru Formu'}
              </h3>
              <form onSubmit={submit} className="space-y-4">

                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Full Name' : 'Ad Soyad'} *</label>
                    <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder={isEn ? 'Full Name' : 'Ad Soyad'} required className="input-field"/>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">E-posta *</label>
                    <input value={form.email} onChange={e => setForm({...form, email: e.target.value})} type="email" placeholder="ornek@email.com" required className="input-field"/>
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Phone' : 'Telefon'} *</label>
                  <div className="flex">
                    <div className="flex items-center gap-2 px-3 py-3 bg-slate-100 dark:bg-slate-700 border border-r-0 border-slate-200 dark:border-slate-600 rounded-l-lg text-sm text-slate-600 dark:text-slate-300 font-medium flex-shrink-0">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.69 13 19.79 19.79 0 011.62 4.37 2 2 0 013.59 2.18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 9.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                      +90
                    </div>
                    <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} type="tel" placeholder="5XX XXX XX XX" required
                      className="flex-1 px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-r-lg bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"/>
                  </div>
                </div>

                {/* Position */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Applied Position' : 'Başvurulan Pozisyon'} *</label>
                  <div className="relative">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                      <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
                    </svg>
                    <select value={form.position} onChange={e => setForm({...form, position: e.target.value})} required
                      className="w-full pl-9 pr-4 py-3 border border-slate-200 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all appearance-none">
                      <option value="">{isEn ? 'Select Position' : 'Pozisyon Seçiniz'}</option>
                      {pos.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
                  </div>
                </div>

                {/* Additional info */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Additional Info' : 'Ek Bilgi'} *</label>
                  <textarea value={form.info} onChange={e => setForm({...form, info: e.target.value})} rows={4}
                    placeholder={isEn ? 'About yourself, your experience, CV link, etc.' : 'Kendiniz hakkında bilgi, deneyimleriniz, CV linkiniz vb.'}
                    required className="input-field resize-none"/>
                </div>

                {/* CV Upload */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">CV (PDF) *</label>
                  <div
                    onDragOver={e => { e.preventDefault(); setDrag(true) }}
                    onDragLeave={() => setDrag(false)}
                    onDrop={handleDrop}
                    onClick={() => fileRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
                      drag ? 'border-brand bg-brand/5' :
                      file ? 'border-green-400 bg-green-50 dark:bg-green-900/10' :
                      'border-slate-300 dark:border-slate-600 hover:border-brand hover:bg-brand/5'
                    }`}>
                    <input ref={fileRef} type="file" accept=".pdf" className="hidden" onChange={e => handleFile(e.target.files[0])}/>
                    {file ? (
                      <div className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        <span className="text-sm font-semibold truncate max-w-xs">{file.name}</span>
                        <button type="button" onClick={e => { e.stopPropagation(); setFile(null) }} className="text-slate-400 hover:text-red-500 ml-2">×</button>
                      </div>
                    ) : (
                      <div className="text-slate-400">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10 mx-auto mb-2 text-slate-300"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                        <p className="text-sm">{isEn ? 'Drag your CV or click to select' : 'CV dosyanızı sürükleyin veya seçin'}</p>
                        <p className="text-xs mt-1 text-slate-300">PDF, maks. 5 MB</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* KVKK */}
                <div className="space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input type="checkbox" checked={form.kvkk} onChange={e => setForm({...form, kvkk: e.target.checked})}
                      className="mt-0.5 w-4 h-4 rounded border-slate-300 text-brand focus:ring-brand flex-shrink-0"/>
                    <span className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      <Link to="#" className="text-brand font-semibold hover:underline">{isEn ? 'KVKK Disclosure Text' : 'KVKK Aydınlatma Metni'}</Link>
                      {'\'ni okudum, kabul ediyorum.'} *
                    </span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" checked={form.personal} onChange={e => setForm({...form, personal: e.target.checked})}
                      className="mt-0.5 w-4 h-4 rounded border-slate-300 text-brand focus:ring-brand flex-shrink-0"/>
                    <span className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {isEn
                        ? 'I do not share special personal data such as association, foundation or union membership, health information in my CV. I am aware that such information will be deleted.'
                        : 'Dernek, vakıf veya sendika üyeliği, sağlık bilgileri gibi özel nitelikli kişisel bilgilerimi özgeçmişimde sizinle paylaşmıyorum. Bu bilgiler paylaşılmış ise silineceğini biliyorum.'}
                    </span>
                  </label>
                </div>

                <button type="submit" disabled={loading} className="w-full btn-primary py-4 text-base font-bold flex items-center justify-center gap-2 disabled:opacity-70">
                  {loading
                    ? <><svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/></svg>{isEn ? 'Sending…' : 'Gönderiliyor…'}</>
                    : <>{isEn ? 'Submit Application' : 'Başvuruyu Gönder'}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg></>
                  }
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
