import { Link } from 'react-router-dom'
import { SectionHeading } from '../../common/SectionHeading/SectionHeading.jsx'
import { Reveal } from '../../common/Reveal/Reveal.jsx'
import { ProductCard } from '../../products/ProductCard/ProductCard.jsx'
import { products } from '../../../data/demo/products.js'
import './FeaturedProductsSection.css'

export function FeaturedProductsSection() {
  return (
    <section className="featured-products-section">
      <Reveal>
        <SectionHeading
          animated
          eyebrow="A few favourites"
          title="Considered pieces for every window"
          description="Discover made-to-measure styles and request a quote for a finish that suits your space."
        />
      </Reveal>
      <div className="featured-products-section__grid">
        {products.slice(0, 3).map((product, index) => (
          <Reveal delay={index * 0.05} key={product.slug}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
      <Reveal className="featured-products-section__all">
        <Link className="text-link" to="/shop">View all products <span aria-hidden="true">→</span></Link>
      </Reveal>
    </section>
  )
}
