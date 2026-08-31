import logo from '../../assets/crumb-co-logo.png'

type BrandLogoProps = {
  className?: string
}

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <a
      className={`brand-logo ${className}`.trim()}
      href="#top"
      aria-label="Crumb & Co. ana sayfa"
    >
      <img
        className="brand-logo__image"
        src={logo}
        alt="Crumb & Co. Patisserie & Cafe logosu"
      />
    </a>
  )
}
