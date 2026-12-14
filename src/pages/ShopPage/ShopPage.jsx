import { PageIntro } from '../../components/common/PageIntro/PageIntro.jsx'
import { ProductListing } from '../../components/products/ProductListing/ProductListing.jsx'
import './ShopPage.css'

export function ShopPage() {
  return (
    <div className="shop-page">
      <PageIntro
        eyebrow="The collection"
        title="Find your window’s finishing touch"
        description="Explore made-to-measure styles, considered for the light, privacy and character you want in every room."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Shop' }]}
      />
      <ProductListing />
    </div>
  )
}
