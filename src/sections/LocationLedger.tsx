import { ArrowUpRight, MapPin } from 'lucide-react'
import { siteFacts } from '../data/site'

const locationDetails = [
  { label: 'Adres', value: siteFacts.address },
  { label: 'Telefon', value: siteFacts.phoneDisplay },
  { label: 'Teslimat', value: siteFacts.delivery },
  { label: 'Ödeme', value: siteFacts.payment },
]

export function LocationLedger() {
  return (
    <section id="iletisim" className="location-ledger" aria-labelledby="location-title">
      <div className="page-frame location-ledger__grid">
        <div className="location-ledger__intro">
          <p className="editorial-label">Konum</p>
          <h2 id="location-title">Eyüp / İstanbul</h2>
          <p>Eyüpsultan'daki atölye ve cafe alanımız.</p>
          <div className="location-ledger__actions">
            <a className="editorial-link editorial-link--accent" href={siteFacts.mapsUrl} target="_blank" rel="noreferrer">
              Yol tarifi
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a className="editorial-link" href={siteFacts.phoneHref}>
              Telefon
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="location-ledger__details">
          {locationDetails.map((detail) => (
            <div className="location-ledger__row" key={detail.label}>
              <span>{detail.label}</span>
              <strong>{detail.value}</strong>
            </div>
          ))}
        </div>

        <div className="location-ledger__map">
          <iframe
            src={siteFacts.mapsEmbedUrl}
            title="Crumb & Co. Patisserie & Cafe Google Maps konumu"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <span className="location-ledger__map-label">
            <MapPin size={15} aria-hidden="true" />
            Karadolap / Eyüpsultan
          </span>
        </div>
      </div>
    </section>
  )
}
