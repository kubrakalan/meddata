import { useState } from 'react'

export default function CTA({ lang, showToast }) {
  const isEn = lang === 'en'
  const [form, setForm] = useState({ name: '', institution: '', phone: '', email: '' })

  function submit(e) {
    e.preventDefault()
    showToast(isEn ? '✓ Demo request received, we will call you!' : '✓ Demo talebiniz alındı, sizi arayacağız!')
    setForm({ name: '', institution: '', phone: '', email: '' })
  }

  return (
    <section id="demo" className="py-24 bg-gradient-to-br from-navy via-[#1a3a8a] to-brand">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              {isEn ? 'Request Demo or Training' : 'Demo veya Eğitim Talep Edin'}
            </h2>
            <p className="text-white/75 text-lg mb-6">
              {isEn ? 'Let our experts prepare a presentation tailored to your institution.' : 'Uzmanlarımız kurumunuza özel sunum hazırlasın.'}
            </p>
            <a href="tel:44412201" className="inline-flex items-center gap-3 border-2 border-white/30 hover:border-white/70 hover:bg-white/10 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 text-lg tracking-wide">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.62 4.37 2 2 0 0 1 3.59 2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              444 1 201
            </a>
          </div>
          <form onSubmit={submit} className="space-y-3">
            <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder={isEn ? 'Full Name' : 'Adınız Soyadınız'} required className="input-field bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/60 focus:ring-white/20"/>
            <input value={form.institution} onChange={e => setForm({...form, institution: e.target.value})} placeholder={isEn ? 'Institution Name' : 'Kurum Adı'} required className="input-field bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/60 focus:ring-white/20"/>
            <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} type="tel" placeholder={isEn ? 'Phone Number' : 'Telefon Numarası'} required className="input-field bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/60 focus:ring-white/20"/>
            <input value={form.email} onChange={e => setForm({...form, email: e.target.value})} type="email" placeholder={isEn ? 'Email Address' : 'E-posta Adresi'} required className="input-field bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/60 focus:ring-white/20"/>
            <button type="submit" className="w-full bg-white text-navy hover:bg-slate-100 font-bold py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
              {isEn ? 'Request Demo / Training' : 'Demo / Eğitim Talep Et'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
