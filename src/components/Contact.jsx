import { useState } from 'react'
import SectionHeader from './SectionHeader'
import { sendContactForm } from '../services/formService'

const Icon = ({ d }) => <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d}/></svg>

const infoItems = {
  tr: [
    { label: 'Ankara Genel Merkez', value: 'Mustafa Kemal Mah. 2129. Sokak No: 6\nÇankaya / ANKARA', icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 10m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0' },
    { label: 'Ar-Ge Merkezi – Bilkent Cyberpark', value: 'Cyberplaza B Blok, Zemin Kat BZ-02\nBilkent / ANKARA', icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 10m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0' },
    { label: 'Telefon', value: '+90 312 473 90 80\nFaks: +90 312 473 90 81', icon: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.62 4.37 2 2 0 0 1 3.59 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z' },
    { label: 'E-posta', value: 'meddata@meddata.com.tr', icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6' },
  ],
  en: [
    { label: 'Ankara Headquarters', value: 'Mustafa Kemal Mah. 2129. Sokak No: 6\nÇankaya / ANKARA', icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 10m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0' },
    { label: 'R&D Center – Bilkent Cyberpark', value: 'Cyberplaza B Block, Ground Floor BZ-02\nBilkent / ANKARA', icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 10m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0' },
    { label: 'Phone', value: '+90 312 473 90 80\nFax: +90 312 473 90 81', icon: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.62 4.37 2 2 0 0 1 3.59 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z' },
    { label: 'Email', value: 'meddata@meddata.com.tr', icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6' },
  ]
}

export default function Contact({ lang, showToast }) {
  const isEn = lang === 'en'
  const [form, setForm]       = useState({ name: '', email: '', phone: '', subject: '', msg: '' })
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await sendContactForm(form)
      showToast(isEn ? 'Message sent, thank you!' : 'Mesajınız gönderildi, teşekkürler!')
      setForm({ name: '', email: '', phone: '', subject: '', msg: '' })
    } catch {
      showToast(isEn ? 'Could not send. Please try again.' : 'Gönderilemedi, lütfen tekrar deneyin.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader title={isEn ? 'Contact' : 'İletişim'} sub={isEn ? 'You can always reach us through our official communication channels.' : 'Resmi iletişim kanallarımızdan bize her zaman ulaşabilirsiniz.'} />
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10 items-start">
          {/* Form */}
          <div className="card shadow-md">
            <h3 className="text-xl font-bold text-navy dark:text-white mb-6">{isEn ? 'Contact Form' : 'İletişim Formu'}</h3>
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Full Name' : 'Ad Soyad'}</label>
                <input value={form.name} onChange={e => setForm({...form,name:e.target.value})} placeholder={isEn ? 'Full Name' : 'Ad Soyad'} required className="input-field"/>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">E-posta</label>
                  <input value={form.email} onChange={e => setForm({...form,email:e.target.value})} type="email" placeholder="ornek@email.com" required className="input-field"/>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Phone' : 'Telefon'}</label>
                  <input value={form.phone} onChange={e => setForm({...form,phone:e.target.value})} type="tel" placeholder="5XX XXX XX XX" className="input-field"/>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Subject' : 'Mesaj Konusu'}</label>
                <input value={form.subject} onChange={e => setForm({...form,subject:e.target.value})} placeholder={isEn ? 'Subject' : 'Mesaj konusu'} required className="input-field"/>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">{isEn ? 'Message' : 'Mesaj Alanı'}</label>
                <textarea value={form.msg} onChange={e => setForm({...form,msg:e.target.value})} rows={5} placeholder={isEn ? 'Write your message here...' : 'Mesajınızı buraya yazın...'} required className="input-field resize-none"/>
              </div>
              <button type="submit" disabled={loading} className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 disabled:opacity-70">
                {loading && <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/></svg>}
                {loading ? (isEn ? 'Sending…' : 'Gönderiliyor…') : (isEn ? 'Send Message' : 'Gönder')}
              </button>
            </form>
          </div>

          {/* Info Cards */}
          <div>
            <h3 className="text-xl font-bold text-navy dark:text-white mb-2">{isEn ? 'Contact Information' : 'İletişim Bilgileri'}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">{isEn ? 'You can always reach us through our official communication channels.' : 'Resmi iletişim kanallarımızdan bize her zaman ulaşabilirsiniz.'}</p>
            <div className="space-y-3">
              {infoItems[lang].map((item, i) => (
                <div key={i} className="card flex items-start gap-4 hover:border-brand transition-colors">
                  <div className="w-9 h-9 bg-brand/10 dark:bg-brand/20 rounded-lg flex items-center justify-center flex-shrink-0 text-brand">
                    <Icon d={item.icon}/>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">{item.label}</div>
                    <div className="text-sm text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed">{item.value}</div>
                  </div>
                </div>
              ))}
              {/* Highlighted call center */}
              <div className="flex items-center gap-4 bg-gradient-to-r from-navy to-brand rounded-xl p-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 text-white">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.62 4.37 2 2 0 0 1 3.59 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <div className="text-xs font-bold text-white/75 uppercase tracking-wider">{isEn ? 'SUPPORT LINE' : 'DESTEK HATTI'}</div>
                  <div className="text-white text-lg font-extrabold tracking-widest">444 1 201</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
