import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { BrandLogo } from '../common/BrandLogo'
import { siteFacts, siteNavigation } from '../../data/site'

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isMenuOpen) return

    firstLinkRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return

      setIsMenuOpen(false)
      triggerRef.current?.focus()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className="site-header">
      <div className="page-frame site-header__inner">
        <BrandLogo className="site-header__logo" />

        <nav className="site-header__navigation" aria-label="Ana navigasyon">
          <ul className="site-header__nav-list">
            {siteNavigation.map((item, index) => (
              <li className="site-header__nav-item" key={item.href}>
                <a
                  className="site-header__nav-link"
                  href={item.href}
                  aria-current={index === 0 ? 'page' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="site-header__order" href={siteFacts.phoneHref}>
          Sipariş / İletişim
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        <button
          ref={triggerRef}
          className="site-header__mobile-trigger"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span>{isMenuOpen ? 'Kapat' : 'Menü'}</span>
          {isMenuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.nav
            id="mobile-navigation"
            className="mobile-menu"
            aria-label="Mobil navigasyon"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.4, 0, 0.2, 1] }}
          >
            <ul className="page-frame mobile-menu__list">
              {siteNavigation.map((item, index) => (
                <li className="mobile-menu__item" key={item.href}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    className="mobile-menu__link"
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li className="mobile-menu__item">
                <a
                  className="mobile-menu__order"
                  href={siteFacts.phoneHref}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>Sipariş / İletişim</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
