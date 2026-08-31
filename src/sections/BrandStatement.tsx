import { BrandLogo } from '../components/common/BrandLogo'
import { siteFacts } from '../data/site'

export function BrandStatement() {
  return (
    <section id="hakkimizda" className="brand-statement" aria-labelledby="brand-title">
      <div className="page-frame brand-statement__grid">
        <div className="brand-statement__identity">
          <p className="editorial-label">Crumb & Co.</p>
          <BrandLogo className="brand-statement__mark" />
          <p>{siteFacts.location}</p>
        </div>

        <div className="brand-statement__copy">
          <h2 id="brand-title">Pastane vitrini, atölye düzeni.</h2>
          <p>
            Crumb & Co., Eyüp'te Patisserie & Cafe ve pasta atölyesi kimliğiyle
            çalışıyor. Ürün, hazırlık ve sunum aynı bütünün parçaları.
          </p>
        </div>

        <p className="brand-statement__note">
          Her ürün tezgaha gelmeden önce hazırlık alanında başlar; seçki ve sunum
          bu günlük ritmin çevresinde şekillenir.
        </p>
      </div>
    </section>
  )
}
