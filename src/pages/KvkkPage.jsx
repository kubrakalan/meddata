import { useEffect } from 'react'
import PageHero from '../components/PageHero'

const sections = {
  tr: {
    updated: 'Son güncelleme: Ocak 2025',
    intro: 'Güvenliğiniz bizim için önemli. Bu sebeple bizimle paylaşacağınız kişisel verileriz hassasiyetle korunmaktadır.',
    introSub: 'Biz, MedData Bilişim İletişim Sistemleri Proje Danışmanlık Medikal Tic. ve San. Ltd. Şti., veri sorumlusu olarak, bu gizlilik ve kişisel verilerin korunması politikası ile hangi kişisel verilerinizin hangi amaçla işleneceğini, işlenen verilerin kimlerle ve neden paylaşılabileceği hususunda sizleri aydınlatmayı amaçlıyoruz.',
    items: [
      {
        no: '1',
        title: 'Toplanan Kişisel Verileriniz',
        body: 'Kimlik, iletişim, özlük, sosyal medya, finans bilgileriniz ile görsel ve işitsel kayıtlarınız tarafımızca, çerezler ve benzeri teknolojiler vasıtasıyla, otomatik veya otomatik olmayan yöntemlerle işlenecektir.',
      },
      {
        no: '2',
        title: 'Kişisel Verilerinizin İşlenme Amacı',
        body: 'Bizimle paylaştığınız kişisel verileriniz; hizmetlerimizden faydalanabilmeniz amacıyla sizlerle sözleşmeler kurabilmek, sunduğumuz hizmetlerin gerekliliklerini en iyi şekilde yerine getirebilmek ve kanundan doğan zorunlulukların yerine getirilebilmesi amacıyla işlenecektir.',
      },
      {
        no: '3',
        title: 'Verilerin Aktarılması',
        body: 'Bizimle paylaştığınız kişisel verileriniz; faaliyetlerimizi yürütmek üzere hizmet aldığımız ve/veya verdiğimiz, sözleşmesel ilişki içerisinde bulunduğumuz kurum ve kuruluşlara ve talep halinde adli ve idari makamlara aktarılabilecektir.',
      },
      {
        no: '4',
        title: 'Haklarınız',
        body: '6698 sayılı Kişisel Verilerin Korunması Kanunu\'nun 11. maddesi uyarınca aşağıdaki haklara sahipsiniz:',
        rights: [
          'Kişisel veri işlenip işlenmediğini öğrenme,',
          'Kişisel verileri işlenmişse buna ilişkin bilgi talep etme,',
          'Kişisel verilerin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,',
          'Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme,',
          'Kişisel verilerin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme,',
          'KVKK\'nın 7. maddesi çerçevesinde kişisel verilerin silinmesini veya yok edilmesini isteme,',
          'Kişisel verilerin düzeltilmesi, silinmesi veya yok edilmesine ilişkin işlemlerin üçüncü kişilere bildirilmesini isteme,',
          'İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle kişinin kendisi aleyhine bir sonucun ortaya çıkmasına itiraz etme,',
          'Kişisel verilerin kanuna aykırı olarak işlenmesi sebebiyle zarara uğraması hâlinde zararın giderilmesini talep etme.',
        ],
        contact: 'Yukarıda sayılan haklarınızı kullanmak üzere',
        contactLink: 'meddata@meddata.com.tr',
        contactEnd: 'adresi üzerinden bizimle iletişime geçebilirsiniz.',
      },
      {
        no: '5',
        title: 'İletişim',
        body: 'Sizlere talepleriniz doğrultusunda hizmet sunabilmek amacıyla kişisel verilerinizin işlenmesini kabul edip etmemek hususunda tamamen özgürsünüz. Ayrıntılı bilgi için bizimle aşağıdaki e-posta adresi üzerinden iletişime geçmekten lütfen çekinmeyiniz.',
        contactLink: 'meddata@meddata.com.tr',
      },
    ],
    footer: 'Bu gizlilik politikası, MedData Bilişim İletişim Sistemleri Proje Danışmanlık Medikal Tic. ve San. Ltd. Şti. tarafından oluşturulmuştur.',
  },
  en: {
    updated: 'Last updated: January 2025',
    intro: 'Your security is important to us. Personal data you share with us is handled with utmost care.',
    introSub: 'We, MedData Bilişim İletişim Sistemleri Proje Danışmanlık Medikal Tic. ve San. Ltd. Şti., as data controller, aim to inform you through this privacy and personal data protection policy about which personal data will be processed, for what purpose, and with whom it may be shared.',
    items: [
      {
        no: '1',
        title: 'Personal Data We Collect',
        body: 'Your identity, contact, personnel, social media and financial information, along with visual and audio records, will be processed by us through cookies and similar technologies, by both automated and non-automated methods.',
      },
      {
        no: '2',
        title: 'Purpose of Processing',
        body: 'The personal data you share with us will be processed in order to enter into contracts with you so you can benefit from our services, to fulfill the requirements of the services we provide in the best possible way, and to comply with legal obligations.',
      },
      {
        no: '3',
        title: 'Data Transfers',
        body: 'Your personal data may be transferred to institutions and organizations with whom we have contractual relationships, from or to whom we receive or provide services, and upon request, to judicial and administrative authorities.',
      },
      {
        no: '4',
        title: 'Your Rights',
        body: 'Under Article 11 of the Law No. 6698 on Protection of Personal Data (KVKK), you have the following rights:',
        rights: [
          'To learn whether your personal data is processed,',
          'To request information if your personal data has been processed,',
          'To learn the purpose of processing and whether data is used in accordance with that purpose,',
          'To know the third parties to whom your personal data is transferred domestically or abroad,',
          'To request correction of incomplete or inaccurate personal data,',
          'To request deletion or destruction of personal data under Article 7 of KVKK,',
          'To request that corrections, deletions or destructions be notified to third parties,',
          'To object to a result arising against you through automated analysis of processed data,',
          'To claim compensation for damages suffered due to unlawful processing of personal data.',
        ],
        contact: 'To exercise the rights listed above, you may contact us at',
        contactLink: 'meddata@meddata.com.tr',
        contactEnd: '',
      },
      {
        no: '5',
        title: 'Contact',
        body: 'You are completely free to accept or decline the processing of your personal data for the purpose of providing services to you. Please do not hesitate to contact us at the e-mail address below for detailed information.',
        contactLink: 'meddata@meddata.com.tr',
      },
    ],
    footer: 'This privacy policy has been prepared by MedData Bilişim İletişim Sistemleri Proje Danışmanlık Medikal Tic. ve San. Ltd. Şti.',
  },
}

export default function KvkkPage({ lang }) {
  const isEn = lang === 'en'
  const d = isEn ? sections.en : sections.tr

  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      <PageHero
        lang={lang}
        titleTr="Gizlilik Politikası & KVKK"
        titleEn="Privacy Policy & KVKK"
        subTr="Kişisel verileriniz 6698 sayılı KVKK kapsamında korunmaktadır."
        subEn="Your personal data is protected under Law No. 6698 (KVKK)."
        breadcrumbTr="Gizlilik Politikası"
        breadcrumbEn="Privacy Policy"
      />

      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-3xl mx-auto px-6">

          {/* Header card */}
          <div className="bg-brand/5 dark:bg-brand/10 border border-brand/20 rounded-2xl p-6 mb-10">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand/15 flex items-center justify-center flex-shrink-0 text-brand mt-0.5">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <div>
                <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed font-medium mb-2">
                  {d.intro}
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  {d.introSub}
                </p>
                <p className="text-xs text-slate-400 mt-3">{d.updated}</p>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {d.items.map((item) => (
              <div key={item.no} className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                {/* Section header */}
                <div className="flex items-center gap-3 px-6 py-4 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                  <span className="w-7 h-7 rounded-lg bg-brand flex items-center justify-center text-white text-xs font-extrabold flex-shrink-0">
                    {item.no}
                  </span>
                  <h2 className="font-bold text-navy dark:text-white text-base">{item.title}</h2>
                </div>

                {/* Section body */}
                <div className="px-6 py-5">
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {item.body}
                  </p>

                  {/* Rights list (section 4) */}
                  {item.rights && (
                    <ul className="mt-4 space-y-2">
                      {item.rights.map((r, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                          <svg className="w-4 h-4 text-brand flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                          </svg>
                          {r}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Contact line (section 4) */}
                  {item.contact && (
                    <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                      {item.contact}{' '}
                      <a href={`mailto:${item.contactLink}`}
                        className="text-brand hover:underline font-semibold">
                        {item.contactLink}
                      </a>
                      {item.contactEnd ? ` ${item.contactEnd}` : ''}
                    </p>
                  )}

                  {/* Contact link (section 5) */}
                  {!item.contact && item.contactLink && (
                    <a href={`mailto:${item.contactLink}`}
                      className="inline-flex items-center gap-2 mt-4 text-brand hover:underline font-semibold text-sm">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                      {item.contactLink}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <p className="text-center text-xs text-slate-400 mt-10 pb-4 leading-relaxed">
            {d.footer}
          </p>
        </div>
      </section>
    </>
  )
}
