import { ArrowUpRight } from 'lucide-react'
import { siteFacts } from '../data/site'

export function ContactClose() {
  return (
    <section className="contact-close" aria-labelledby="contact-title">
      <div className="page-frame contact-close__grid">
        <div>
          <p className="editorial-label">Sipariş / İletişim</p>
          <h2 id="contact-title">Özel günler ve pasta siparişleri için konuşalım.</h2>
        </div>

        <div className="contact-close__actions">
          <a href={siteFacts.phoneHref}>
            <span>Telefon</span>
            <strong>{siteFacts.phoneDisplay}</strong>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <span className="contact-close__placeholder" aria-disabled="true">
            <span>WhatsApp / Instagram</span>
            <strong>İletişim & Sipariş</strong>
          </span>
        </div>
      </div>
    </section>
  )
}
