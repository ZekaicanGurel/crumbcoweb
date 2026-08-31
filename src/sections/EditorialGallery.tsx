import { motion, useReducedMotion } from 'framer-motion'
import cafeImage from '../assets/cafe-still-life-placeholder.png'
import heroImage from '../assets/hero-patisserie-placeholder.png'
import signatureImage from '../assets/signature-pastry-placeholder.png'

const galleryItems = [
  {
    className: 'editorial-gallery__item editorial-gallery__item--lead',
    src: cafeImage,
    alt: 'Kahve fincanı yanında çikolatalı ve meyveli küçük tatlı',
  },
  {
    className: 'editorial-gallery__item editorial-gallery__item--square',
    src: signatureImage,
    alt: 'Çikolatalı pasta diliminin katman detayı',
  },
  {
    className: 'editorial-gallery__item editorial-gallery__item--wide',
    src: heroImage,
    alt: 'Meyveli tart ve kruvasandan oluşan tezgâh görünümü',
  },
]

export function EditorialGallery() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="galeri" className="editorial-gallery" aria-labelledby="gallery-title">
      <div className="page-frame">
        <header className="editorial-gallery__header">
          <p className="editorial-label">Tezgahtan notlar</p>
          <h2 id="gallery-title">Yakından bakınca.</h2>
          <p>Ürün, katman ve cafe ritminden üç kontrollü kadraj.</p>
        </header>

        <div className="editorial-gallery__grid">
          {galleryItems.map((item, index) => (
            <motion.figure
              className={item.className}
              key={item.className}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : index * 0.07 }}
            >
              <img src={item.src} alt={item.alt} />
            </motion.figure>
          ))}
        </div>
        {/* Asset note: placeholder visuals for development; to be replaced with real Crumb & Co. photography */}
      </div>
    </section>
  )
}
