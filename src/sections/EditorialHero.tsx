import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import heroImage from '../assets/hero-patisserie-placeholder.png'
import { siteFacts } from '../data/site'

export function EditorialHero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="editorial-hero editorial-hero--refined" aria-labelledby="hero-title">
      <div className="page-frame editorial-hero__composition">
        <div className="editorial-hero__mastline">
          <p className="editorial-label editorial-hero__eyebrow">
            {siteFacts.location}
          </p>
          <span className="editorial-hero__edition">Pastane / Pasta Atölyesi</span>
        </div>

        <motion.h1
          id="hero-title"
          className="editorial-hero__title"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          Pastaneden çıkan güzel şeyler.
        </motion.h1>

        <div className="editorial-hero__lower">
          <div className="editorial-hero__intro">
          <motion.p
            className="editorial-hero__summary"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.48, delay: reduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Crumb & Co., Eyüp'te Patisserie & Cafe ve pasta atölyesi.
          </motion.p>
            <div className="editorial-hero__actions">
              <a className="editorial-link" href="#signature">
                İmza seçkisine bak
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <a className="editorial-link editorial-link--accent" href={siteFacts.phoneHref}>
                Telefonla iletişim
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <motion.figure
            className="editorial-hero__media editorial-hero__media--compact"
            initial={reduceMotion ? false : { opacity: 0, clipPath: 'inset(8% 0 0 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: reduceMotion ? 0 : 0.68, delay: reduceMotion ? 0 : 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              className="editorial-hero__image"
              src={heroImage}
              alt="Krem rengi bir yüzeyde kruvasan, meyveli tart ve çikolatalı küçük pasta"
            />
          </motion.figure>
        </div>

        <div className="editorial-hero__facts" aria-label="Hizmet bilgileri">
          <span>{siteFacts.delivery}</span>
          <span>{siteFacts.payment}</span>
          <span>{siteFacts.phoneDisplay}</span>
        </div>
      </div>
    </section>
  )
}
