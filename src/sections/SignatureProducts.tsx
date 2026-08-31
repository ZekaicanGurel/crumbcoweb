import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import cafeImage from '../assets/cafe-still-life-placeholder.png'
import heroImage from '../assets/hero-patisserie-placeholder.png'
import signatureImage from '../assets/signature-pastry-placeholder.png'
import { signatureProducts } from '../data/homepage'

const productVisuals = [
  {
    src: signatureImage,
    alt: 'Çikolata, krema ve meyve katmanları görünen pasta dilimi',
    position: '50% 54%',
  },
  {
    src: heroImage,
    alt: 'Krem zeminde kruvasan, meyveli tart ve çikolatalı küçük pasta',
    position: '58% 58%',
  },
  {
    src: cafeImage,
    alt: 'Kahve fincanı yanında çikolatalı ve meyveli küçük tatlı',
    position: '45% 62%',
  },
]

export function SignatureProducts() {
  const reduceMotion = useReducedMotion()
  const [activeProduct, setActiveProduct] = useState(0)
  const activeVisual = productVisuals[activeProduct]

  return (
    <section id="signature" className="signature-products" aria-labelledby="signature-title">
      <div className="page-frame">
        <header className="signature-products__header">
          <p className="editorial-label signature-products__label">İmza seçkisi</p>
          <h2 id="signature-title" className="signature-products__title">
            Seçkinin başrolü ürünlerde.
          </h2>
          <p className="signature-products__note">
            Seçki ve sunum detayları mevsime göre güncellenir.
          </p>
        </header>

        <div className="signature-products__spread">
          <div className="signature-products__records">
            {signatureProducts.map((product, index) => (
              <button
                className="product-record"
                type="button"
                key={product.number}
                aria-pressed={activeProduct === index}
                onClick={() => setActiveProduct(index)}
                onFocus={() => setActiveProduct(index)}
                onMouseEnter={() => setActiveProduct(index)}
              >
                <span className="product-record__number">{product.number}</span>
                <span className="product-record__content">
                  <span className="product-record__name">{product.name}</span>
                  <span className="product-record__description">{product.description}</span>
                </span>
                <span className="product-record__status" aria-hidden="true">
                  {activeProduct === index ? 'Görselde' : 'İncele'}
                </span>
              </button>
            ))}
          </div>

          <div className="signature-products__visual-wrap">
            <AnimatePresence mode="wait">
              <motion.figure
                className="signature-products__primary"
                key={activeVisual.src}
                initial={reduceMotion ? false : { opacity: 0, clipPath: 'inset(6% 0 0 0)' }}
                animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  className="signature-products__image"
                  src={activeVisual.src}
                  alt={activeVisual.alt}
                  style={{ objectPosition: activeVisual.position }}
                />
              </motion.figure>
            </AnimatePresence>
            {/* Asset source note: demo visuals, to be replaced with real Crumb & Co. product photography */}
          </div>
        </div>
      </div>
    </section>
  )
}
