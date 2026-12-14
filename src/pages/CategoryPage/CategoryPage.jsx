import { Link, useParams } from 'react-router-dom'
import { Button } from '../../components/common/Button/Button.jsx'
import { PageIntro } from '../../components/common/PageIntro/PageIntro.jsx'
import { ProductListing } from '../../components/products/ProductListing/ProductListing.jsx'
import { categories } from '../../data/demo/categories.js'
import './CategoryPage.css'

export function CategoryPage() {
  const { category: categorySlug } = useParams()
  const category = categories.find((item) => item.slug === categorySlug)
  const relatedCategories = categories.filter((item) => item.slug !== categorySlug)

  if (!category) {
    return (
      <section className="category-page__empty">
        <PageIntro eyebrow="Collection" title="Style not found" description="Explore all of our made-to-measure blind styles instead." breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: 'Collection' }]} />
        <Button href="/shop">Browse all styles <span aria-hidden="true">↗</span></Button>
      </section>
    )
  }

  return (
    <div className="category-page">
      <PageIntro
        eyebrow="Made to measure"
        title={category.name}
        description={category.description}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: category.name }]}
      />
      <figure className="category-page__hero content-wrap">
        <img src={category.image} alt={`${category.name} in a considered interior`} />
        <figcaption>{category.description}</figcaption>
      </figure>
      <div className="category-page__collection-heading content-wrap">
        <div>
          <p className="eyebrow">Explore the collection</p>
          <h2>{category.name} for your space</h2>
        </div>
        <p>Explore illustrative styles and filter by colour, material and features to find a direction for your windows.</p>
      </div>
      <ProductListing categorySlug={categorySlug} categoryFilterVisible={false} />
      <section className="category-page__related content-wrap" aria-labelledby="related-categories-title">
        <div className="category-page__related-heading">
          <div>
            <p className="eyebrow">Explore more</p>
            <h2 id="related-categories-title">Related blind styles</h2>
          </div>
          <Link to="/shop">View all styles <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="category-page__related-grid">
          {relatedCategories.slice(0, 3).map((item) => (
            <Link className="category-page__related-card" to={`/shop/${item.slug}`} key={item.slug}>
              <img src={item.image} alt="" loading="lazy" />
              <span>{item.name}<span aria-hidden="true"> ↗</span></span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
