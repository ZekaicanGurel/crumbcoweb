import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import atelierImage from '../assets/atelier-preparation-placeholder.png'
import { siteFacts } from '../data/site'

export function AtelierFeature() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="atolye" className="atelier-feature" aria-labelledby="atelier-title">
      <div className="page-frame atelier-feature__grid">
        <div className="atelier-feature__copy">
          <p className="editorial-label">Pasta Atölyesi</p>
          <h2 id="atelier-title">Son dokunuş, tezgahta.</h2>
          <p>
            Krema uygulamasından pasta dekorasyonuna, bu alan Crumb & Co.'nun
            hazırlık sürecine ayrılır.
          </p>
          <a className="editorial-link atelier-feature__link" href={siteFacts.phoneHref}>
            Pasta siparişi için ara
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <motion.figure
          className="atelier-feature__media"
          initial={reduceMotion ? false : { opacity: 0, clipPath: 'inset(0 0 8% 0)' }}
          whileInView={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.62, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={atelierImage}
            alt="Bir pastacının katlı bir pastaya krema sıktığı atölye sahnesi"
          />
        </motion.figure>

        <figure className="atelier-feature__detail" aria-hidden="true">
          <img src={atelierImage} alt="" />
        </figure>
      </div>
    </section>
  )
}
