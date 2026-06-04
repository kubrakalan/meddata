/*
 * Form gönderim servisi — Formspree.io kullanır (ücretsiz plan: ayda 50 form).
 *
 * Kurulum:
 *   1. https://formspree.io adresine gidin ve ücretsiz hesap açın.
 *   2. İki ayrı form oluşturun: "İletişim" ve "Kariyer Başvurusu".
 *   3. Aldığınız endpoint ID'lerini aşağıya yazın.
 *
 * Alternatif: EmailJS (https://emailjs.com) — npm install @emailjs/browser
 */

const CONTACT_ENDPOINT = import.meta.env.VITE_FORMSPREE_CONTACT || ''
const CAREER_ENDPOINT  = import.meta.env.VITE_FORMSPREE_CAREER  || ''

async function post(endpoint, data) {
  if (!endpoint) {
    /* Geliştirme modunda gerçek gönderim yok — konsola yaz */
    console.info('[FormService] Endpoint yapılandırılmamış. .env dosyasına ekleyin:', data)
    return { ok: true, dev: true }
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.error || 'Gönderim başarısız')
  }

  return res.json()
}

export async function sendContactForm({ name, email, phone, subject, msg }) {
  return post(CONTACT_ENDPOINT, {
    _subject: `MedData İletişim: ${subject}`,
    name, email, phone, subject, message: msg,
  })
}

export async function sendCareerForm({ name, email, phone, position, info }) {
  return post(CAREER_ENDPOINT, {
    _subject: `MedData Başvuru: ${position} — ${name}`,
    name, email, phone, position, info,
  })
}
