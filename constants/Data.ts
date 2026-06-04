/* ─────────────────────────────────────────────
   Tüm içerik verisi — web sitesinden aynen taşındı
   ───────────────────────────────────────────── */

export const COMPANY = {
  name:    'MedData',
  full:    'MedData Bilişim İletişim Sistemleri Proje Danışmanlık Medikal Tic. ve San. Ltd. Şti.',
  phone1:  '+90 312 473 90 80',
  phone2:  '444 1 201',
  email:   'meddata@meddata.com.tr',
  address: 'Mustafa Kemal Mah. 2129. Sokak No: 6\nÇankaya / ANKARA',
  rdAddr:  'Cyberplaza B Blok Zemin Kat BZ-02\nBilkent / ANKARA',
  founded: '1997',
}

/* ── Hero Stats ── */
export const STATS = {
  tr: [
    { n: '237',  label: 'Sağlık Kuruluşu' },
    { n: '140+', label: 'Özel Hastane' },
    { n: '97+',  label: 'Tıp Merkezi' },
    { n: '27+',  label: 'Yıl Deneyim' },
  ],
  en: [
    { n: '237',  label: 'Institutions' },
    { n: '140+', label: 'Private Hospitals' },
    { n: '97+',  label: 'Medical Centers' },
    { n: '27+',  label: 'Years Experience' },
  ],
}

/* ── Hero Slides ── */
export const SLIDES = {
  tr: [
    {
      badge: 'Hastane Bilgi Yönetim Sistemleri',
      title: 'Hastane Otomasyonunda\nKomple Çözüm',
      sub: 'Hasta kabulden taburculuğa, muhasebeye, eczaneye kadar tüm süreçler tek platformda.',
    },
    {
      badge: 'Otomasyon Modülleri',
      title: 'Akıllı Otomasyonlarla\nVerimliliği Artırın',
      sub: 'Muhasebe, laboratuvar, personel, iş zekası ve radyoloji modülleriyle tam otomasyon.',
    },
    {
      badge: 'MedData Mobil',
      title: 'Her Yerden\nGüvenli Erişim',
      sub: 'Doktor, hasta kabul, laboratuvar ve yönetici modülleriyle mobil cihazlardan tam kontrol.',
    },
  ],
  en: [
    {
      badge: 'Hospital Information Management System',
      title: 'Complete Solution in\nHospital Automation',
      sub: 'All processes from admission to discharge, accounting to pharmacy on a single platform.',
    },
    {
      badge: 'Automation Modules',
      title: 'Increase Efficiency with\nSmart Automations',
      sub: 'Full automation with accounting, laboratory, personnel, BI and radiology.',
    },
    {
      badge: 'MedData Mobile',
      title: 'Secure Access\nFrom Anywhere',
      sub: 'Full control from mobile devices with doctor, patient intake, lab and manager modules.',
    },
  ],
}

/* ── Features ── */
export const FEATURES = {
  tr: {
    title: 'Neden MedData?',
    sub: '27 yıllık deneyim ve %100 yerli yazılım ile sağlık sektörünün güvenilir çözüm ortağı.',
    items: [
      { icon: 'flag',     title: '%100 Yerli Yazılım',   desc: '1997\'den bu yana Ankara\'da geliştirilen %100 yerli sermayeli yazılım çözümleri.' },
      { icon: 'flash',    title: 'Tam Entegrasyon',       desc: 'SGK, MEDULA, ÇKYS, e-Reçete ve e-Fatura ile eksiksiz entegrasyon.' },
      { icon: 'phone',    title: 'Mobil Erişim',          desc: 'Doktor, hasta kabul ve yönetici modülleriyle her cihazdan güvenli kullanım.' },
      { icon: 'headset',  title: '7/24 Destek',           desc: '444 1 201 çağrı merkezimiz ve uzman ekibimizle kesintisiz teknik destek.' },
      { icon: 'flask',    title: 'Ar-Ge Odaklı',          desc: 'Bilkent Cyberpark\'taki Ar-Ge merkezimizle sürekli yenilik ve geliştirme.' },
      { icon: 'refresh',  title: 'Mevzuat Uyumu',         desc: 'Sağlık Bakanlığı düzenlemelerine otomatik uyum, her zaman güncel sistem.' },
    ],
  },
  en: {
    title: 'Why MedData?',
    sub: 'The trusted solution partner of the healthcare sector with 27 years of experience.',
    items: [
      { icon: 'flag',     title: '100% Domestic Software', desc: 'Software solutions developed in Ankara since 1997 with 100% domestic capital.' },
      { icon: 'flash',    title: 'Full Integration',        desc: 'Complete integration with SGK, MEDULA, ÇKYS, e-Prescription and e-Invoice.' },
      { icon: 'phone',    title: 'Mobile Access',           desc: 'Secure use from any device with doctor, patient intake and manager modules.' },
      { icon: 'headset',  title: '24/7 Support',            desc: 'Uninterrupted technical support with our 444 1 201 call center.' },
      { icon: 'flask',    title: 'R&D Focused',             desc: 'Continuous innovation with our R&D center at Bilkent Cyberpark.' },
      { icon: 'refresh',  title: 'Regulatory Compliance',   desc: 'Automatic compliance with Ministry of Health regulations.' },
    ],
  },
}

/* ── Products ── */
export const PRODUCTS = {
  tr: [
    {
      id: 'hbys', label: 'HBYS', icon: 'business',
      title: 'Hastane Bilgi Yönetim Sistemleri',
      sub: 'Hasta kabulden taburculuğa tüm klinik ve idari süreçleri tek platformda yönetin.',
      features: [
        'Yönetim / Supervisor modülü',
        'Hasta kabul / Hasta yatış çıkış',
        'Ön muhasebe, Resmi muhasebe, Maliyet yönetimi',
        'Personel işlemleri',
        'Kurumlar – İcmal – Stok – Ambar – Eczane',
        'Tüm doktor modülleri, Servisler, Laboratuarlar',
      ],
    },
    {
      id: 'auto', label: 'Otomasyonlar', icon: 'settings',
      title: 'Otomasyonlar',
      sub: 'SGK, MEDULA ve ÇKYS entegrasyonuyla muhasebe, personel ve radyoloji süreçlerinizi otomatikleştirin.',
      features: [
        'Muhasebe otomasyonu',
        'Laboratuar otomasyonu',
        'Personel otomasyonu',
        'İş zekası',
        'Maliyet muhasebesi',
        'Radyoloji bilgi sistemi',
        'Stok-Eczane',
      ],
    },
    {
      id: 'mobile', label: 'MedData Mobil', icon: 'phone-portrait',
      title: 'MedData Mobil',
      sub: 'iOS ve Android üzerinden doktor, laboratuvar ve yönetici işlemlerine güvenli erişim.',
      features: [
        'Hasta kabul modülü',
        'Doktor modülü',
        'Laboratuar Modülü',
        'Yönetici',
      ],
    },
  ],
  en: [
    {
      id: 'hbys', label: 'HIS', icon: 'business',
      title: 'Hospital Information System',
      sub: 'Manage all clinical and administrative processes — from admission to discharge — on a single platform.',
      features: [
        'Management / Supervisor module',
        'Patient intake / Admission & discharge',
        'Accounting, cost management',
        'Personnel operations',
        'Stock, warehouse, pharmacy management',
        'All doctor modules, services, laboratories',
      ],
    },
    {
      id: 'auto', label: 'Automations', icon: 'settings',
      title: 'Automations',
      sub: 'Automate accounting, personnel and radiology workflows with SGK, MEDULA and ÇKYS integration.',
      features: [
        'Accounting automation',
        'Laboratory automation',
        'Personnel automation',
        'Business intelligence',
        'Cost accounting',
        'Radiology information system',
        'Stock-Pharmacy',
      ],
    },
    {
      id: 'mobile', label: 'MedData Mobile', icon: 'phone-portrait',
      title: 'MedData Mobile',
      sub: 'Secure access to doctor, laboratory and manager operations via iOS and Android.',
      features: [
        'Patient intake module',
        'Doctor module',
        'Laboratory module',
        'Manager module',
      ],
    },
  ],
}

/* ── About ── */
export const ABOUT = {
  tr: {
    title: '1997\'den Bu Yana\nSağlıkta Güvenilir Çözüm',
    sub: 'MedData, 1997 yılında Ankara\'da %100 yerli sermaye ile kurulmuştur. Yazılım sektöründe üretim, pazarlama, satış, danışmanlık ve eğitim alanlarında faaliyet göstermekteyiz.',
    mission: 'Misyon',
    missionText: 'Yazılım sektöründe konumunu güçlendirerek müşterilere uzman çözümler sunmak.',
    vision: 'Vizyon',
    visionText: '93/42/AT Tıbbi cihaz direktifi gerekliliklerine uygun şekilde yönetim sistemini sürekli geliştirmek.',
    stats: [{ n: '140+', l: 'Özel Hastane' }, { n: '97+', l: 'Tıp Merkezi' }, { n: '1997', l: 'Kuruluş' }, { n: '%100', l: 'Yerli Sermaye' }],
  },
  en: {
    title: 'Reliable Solution in\nHealthcare Since 1997',
    sub: 'MedData was founded in Ankara in 1997 with 100% domestic capital. We operate in software production, marketing, sales, consultancy and training.',
    mission: 'Mission',
    missionText: 'To provide expert solutions to customers by strengthening its position in the software sector.',
    vision: 'Vision',
    visionText: 'To continuously develop the management system in compliance with 93/42/EEC medical device directive.',
    stats: [{ n: '140+', l: 'Private Hospitals' }, { n: '97+', l: 'Medical Centers' }, { n: '1997', l: 'Founded' }, { n: '100%', l: 'Domestic Capital' }],
  },
}

/* ── Certifications ── */
export const CERTS = [
  { code: 'ISO 9001:2015',       tr: 'Kalite Yönetim Sistemi',       en: 'Quality Management System',         color: '#1a6fd4' },
  { code: 'ISO/IEC 27001:2013',  tr: 'Bilgi Güvenliği Yönetimi',     en: 'Information Security Management',   color: '#0d1b5c' },
  { code: 'TSE SPICE',           tr: 'Yazılım Proses Değerlendirme', en: 'Software Process Assessment',       color: '#6366f1' },
  { code: 'TSE Hizmet Yeterlilik', tr: 'Hizmet Yeterlilik (2023)',   en: 'Service Qualification (2023)',      color: '#0d9488' },
  { code: 'KOSGEB',              tr: 'KOBİ Belgesi',                  en: 'SME Certificate',                   color: '#dc2626' },
  { code: 'MedDataPACS',         tr: 'Marka Tescil Belgesi',         en: 'Brand Registration Certificate',    color: '#64748b' },
]

/* ── Featured References ── */
export const FEATURED_REFS = [
  { name: 'Konya Özel Farabi Hastanesi',   city: 'Konya',      tr: 'Özel Hastane',   en: 'Private Hospital', since: '2008' },
  { name: 'İrmet Hastanesi',               city: 'Çerkezköy',  tr: 'Özel Hastane',   en: 'Private Hospital', since: '2011' },
  { name: 'Özel Ankara Güven Hastanesi',   city: 'Ankara',     tr: 'Özel Hastane',   en: 'Private Hospital', since: '2005' },
  { name: 'Özel Bursa Acıbadem',           city: 'Bursa',      tr: 'Tıp Merkezi',    en: 'Medical Center',   since: '2013' },
  { name: 'Gaziantep Özel Sanko',          city: 'Gaziantep',  tr: 'Özel Hastane',   en: 'Private Hospital', since: '2010' },
  { name: 'Kayseri Özel Hastanesi',        city: 'Kayseri',    tr: 'Özel Hastane',   en: 'Private Hospital', since: '2009' },
  { name: 'İzmir Özel Konak',             city: 'İzmir',      tr: 'Tıp Merkezi',    en: 'Medical Center',   since: '2014' },
  { name: 'Mersin Özel Hastanesi',         city: 'Mersin',     tr: 'Özel Hastane',   en: 'Private Hospital', since: '2016' },
]

/* ── Career positions ── */
export const POSITIONS = {
  tr: ['Yazılım Geliştirici', 'Kıdemli Yazılım Geliştirici', 'Proje Yöneticisi', 'Sağlık Bilişim Uzmanı', 'Sistem Analisti', 'Teknik Destek Uzmanı', 'Satış & Pazarlama Uzmanı', 'Stajyer – Yazılım', 'Stajyer – İş Zekası'],
  en: ['Software Developer', 'Senior Software Developer', 'Project Manager', 'Health Informatics Specialist', 'System Analyst', 'Technical Support Specialist', 'Sales & Marketing Specialist', 'Intern – Software', 'Intern – Business Intelligence'],
}

/* ── System integrations ── */
export const INTEGRATIONS = [
  { code: 'SGK',       tr: 'Sosyal Güvenlik Kurumu',      en: 'Social Security Institution',    color: '#dc2626' },
  { code: 'MEDULA',    tr: 'e-Reçete & SGK Entegrasyonu', en: 'e-Prescription & SGK Integration', color: '#1a6fd4' },
  { code: 'ÇKYS',      tr: 'Çekirdek Kaynak Yönetim Sistemi', en: 'Core Resource Management',   color: '#16a34a' },
  { code: 'e-NABIZ',   tr: 'Kişisel Sağlık Sistemi',      en: 'Personal Health System',          color: '#0d9488' },
  { code: 'e-FATURA',  tr: 'Elektronik Fatura',            en: 'Electronic Invoice',              color: '#ea580c' },
  { code: 'HIZMET.NET', tr: 'Sağlık Bilişim Sistemi',     en: 'Health Information System',       color: '#7c3aed' },
]

/* ── KVKK sections ── */
export const KVKK_SECTIONS = {
  tr: [
    { no: '1', title: 'Toplanan Kişisel Verileriniz', body: 'Kimlik, iletişim, özlük, sosyal medya, finans bilgileriniz ile görsel ve işitsel kayıtlarınız tarafımızca, çerezler ve benzeri teknolojiler vasıtasıyla, otomatik veya otomatik olmayan yöntemlerle işlenecektir.' },
    { no: '2', title: 'Kişisel Verilerinizin İşlenme Amacı', body: 'Bizimle paylaştığınız kişisel verileriniz; hizmetlerimizden faydalanabilmeniz amacıyla sizlerle sözleşmeler kurabilmek, sunduğumuz hizmetlerin gerekliliklerini en iyi şekilde yerine getirebilmek ve kanundan doğan zorunlulukların yerine getirilebilmesi amacıyla işlenecektir.' },
    { no: '3', title: 'Verilerin Aktarılması', body: 'Kişisel verileriniz; faaliyetlerimizi yürütmek üzere hizmet aldığımız ve/veya verdiğimiz, sözleşmesel ilişki içerisinde bulunduğumuz kurum ve kuruluşlara ve talep halinde adli ve idari makamlara aktarılabilecektir.' },
    { no: '4', title: 'Haklarınız (KVKK Madde 11)', body: 'Kişisel veri işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını öğrenme, yurt içi/dışı aktarımları bilme, düzeltme/silme/yok etme talep etme, otomatik analiz sonucuna itiraz etme ve zararın giderilmesini talep etme haklarına sahipsiniz.\n\nHaklarınızı kullanmak için: meddata@meddata.com.tr' },
    { no: '5', title: 'İletişim', body: 'Kişisel verilerinizin işlenmesini kabul edip etmemek hususunda tamamen özgürsünüz. Ayrıntılı bilgi için meddata@meddata.com.tr adresi üzerinden iletişime geçebilirsiniz.' },
  ],
  en: [
    { no: '1', title: 'Personal Data We Collect', body: 'Your identity, contact, personnel, social media and financial information, along with visual and audio records, will be processed by us through cookies and similar technologies, by both automated and non-automated methods.' },
    { no: '2', title: 'Purpose of Processing', body: 'The personal data you share with us will be processed in order to enter into contracts, to fulfill the requirements of our services in the best possible way, and to comply with legal obligations.' },
    { no: '3', title: 'Data Transfers', body: 'Your personal data may be transferred to institutions with whom we have contractual relationships, and upon request, to judicial and administrative authorities.' },
    { no: '4', title: 'Your Rights (KVKK Article 11)', body: 'You have the right to learn whether your data is processed, request information, learn the purpose of processing, know third-party transfers, request correction/deletion/destruction, object to automated analysis results, and claim compensation for damages.\n\nTo exercise your rights: meddata@meddata.com.tr' },
    { no: '5', title: 'Contact', body: 'You are completely free to accept or decline the processing of your personal data. For detailed information, please contact us at meddata@meddata.com.tr' },
  ],
}
