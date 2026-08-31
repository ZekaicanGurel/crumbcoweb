import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { ArrowDownRight } from 'lucide-react'
import heroImage from '../assets/hero-patisserie-placeholder.png'
import cafeImage from '../assets/cafe-still-life-placeholder.png'
import { draftCategories } from '../data/homepage'

const categoryVisuals = [
  { src: heroImage, alt: 'Kruvasan ve meyveli tarttan oluşan seçki görünümü' },
  { src: cafeImage, alt: 'Kahve yanında çikolatalı küçük tatlı' },
]

export function CategoryIndex() {
  const [activeCategory, setActiveCategory] = useState(0)
  const reduceMotion = useReducedMotion()
  const visual = categoryVisuals[activeCategory % categoryVisuals.length]

  return (
    <section id="kategoriler" className="category-index" aria-labelledby="categories-title">
      <div className="page-frame category-index__grid">
        <header className="category-index__header">
          <p className="editorial-label">Seçki</p>
          <h2 id="categories-title">Neye bakmak istersiniz?</h2>
        </header>

        <div className="category-index__list" aria-label="Taslak ürün kategorileri">
          {draftCategories.map((category, index) => (
            <button
              type="button"
              className="category-row"
              key={category.number}
              aria-pressed={activeCategory === index}
              onClick={() => setActiveCategory(index)}
              onFocus={() => setActiveCategory(index)}
              onMouseEnter={() => setActiveCategory(index)}
            >
              <span className="category-row__number">{category.number}</span>
              <span className="category-row__name">{category.name}</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </button>
          ))}
        </div>

        <motion.figure
          className="category-index__preview"
          key={visual.src}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.32 }}
        >
          <img src={visual.src} alt={visual.alt} />
        </motion.figure>
      </div>
    </section>
  )
}
