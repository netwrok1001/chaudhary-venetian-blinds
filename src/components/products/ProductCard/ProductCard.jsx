import { motion, useReducedMotion } from 'framer-motion'
import { Eye, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../common/Button/Button.jsx'
import { ColourSwatch } from '../ColourSwatch/ColourSwatch.jsx'
import { colourOptions } from '../../../data/demo/colourOptions.js'
import { cardHover } from '../../../utils/motionVariants.js'
import './ProductCard.css'

export function ProductCard({ product, isWishlisted = false, onToggleWishlist, onQuickView }) {
  const reduceMotion = useReducedMotion()
  const availableColours = colourOptions.filter((colour) => product.colors.includes(colour.slug))

  return (
    <motion.article
      className="product-card"
      whileHover={reduceMotion ? undefined : cardHover}
    >
      <div className="product-card__visual">
        <Link className="product-card__image-wrap" to={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
          <img src={product.image} alt={`${product.name} shown in a styled interior`} loading="lazy" />
          {product.tag && <span className="product-card__tag">{product.tag}</span>}
        </Link>
        {(onToggleWishlist || onQuickView) && (
          <div className="product-card__tools">
            {onToggleWishlist && (
              <button
                type="button"
                className={`product-card__tool${isWishlisted ? ' is-active' : ''}`}
                aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}
                aria-pressed={isWishlisted}
                onClick={() => onToggleWishlist(product.slug)}
              >
                <Heart size={17} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            )}
            {onQuickView && (
              <button
                type="button"
                className="product-card__tool"
                aria-label={`Quick view ${product.name}`}
                onClick={() => onQuickView(product)}
              >
                <Eye size={17} />
              </button>
            )}
          </div>
        )}
      </div>
      <div className="product-card__details">
        <p className="product-card__category">{product.categoryName}</p>
        <div className="product-card__name-row">
          <h3><Link to={`/product/${product.slug}`}>{product.name}</Link></h3>
        </div>
        <p className="product-card__description">{product.detail}</p>
        <p className="product-card__price">{product.price != null ? `₹${product.price.toLocaleString('en-IN')}` : product.priceLabel || 'Price on request'}</p>
        <div className="product-card__colours" aria-label="Available colours">
          <span>Colours</span>
          <div>
            {availableColours.slice(0, 4).map((colour) => <ColourSwatch colour={colour} compact key={colour.slug} />)}
            {availableColours.length > 4 && <span className="product-card__more-colours">+{availableColours.length - 4}</span>}
          </div>
        </div>
        <div className="product-card__actions">
          <Button href={`/product/${product.slug}`} variant="secondary">View Product</Button>
          <Button href="/request-quote">Get a Quote</Button>
        </div>
      </div>
    </motion.article>
  )
}
