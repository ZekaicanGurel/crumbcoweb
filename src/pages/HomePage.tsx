import { SiteHeader } from '../components/layout/SiteHeader'
import { SiteFooter } from '../components/layout/SiteFooter'
import { AtelierFeature } from '../sections/AtelierFeature'
import { BrandStatement } from '../sections/BrandStatement'
import { CategoryIndex } from '../sections/CategoryIndex'
import { ContactClose } from '../sections/ContactClose'
import { EditorialHero } from '../sections/EditorialHero'
import { EditorialGallery } from '../sections/EditorialGallery'
import { LocationLedger } from '../sections/LocationLedger'
import { SignatureProducts } from '../sections/SignatureProducts'

export function HomePage() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <EditorialHero />
        <SignatureProducts />
        <CategoryIndex />
        <BrandStatement />
        <AtelierFeature />
        <EditorialGallery />
        <LocationLedger />
        <ContactClose />
      </main>
      <SiteFooter />
    </div>
  )
}
