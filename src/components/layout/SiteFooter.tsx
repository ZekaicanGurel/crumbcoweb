import { BrandLogo } from '../common/BrandLogo'
import { siteFacts, siteNavigation } from '../../data/site'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-frame site-footer__grid">
        <div className="site-footer__brand">
          <BrandLogo className="site-footer__logo" />
          <p>{siteFacts.descriptor}</p>
        </div>

        <nav aria-label="Alt navigasyon">
          {siteNavigation.map((item) => (
            <a href={item.href} key={item.href}>{item.label}</a>
          ))}
        </nav>

        <div className="site-footer__facts">
          <p>{siteFacts.location}</p>
          <p>{siteFacts.delivery}</p>
          <p>{siteFacts.payment}</p>
        </div>
      </div>
      <div className="page-frame site-footer__legal">
        <span>© {new Date().getFullYear()} Crumb & Co.</span>
      </div>
    </footer>
  )
}
