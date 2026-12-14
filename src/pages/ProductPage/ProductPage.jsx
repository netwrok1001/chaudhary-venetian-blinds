import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { ArrowDown, ArrowUpRight, ZoomIn } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { Accordion } from '../../components/common/Accordion/Accordion.jsx'
import { Breadcrumbs } from '../../components/common/Breadcrumbs/Breadcrumbs.jsx'
import { Button } from '../../components/common/Button/Button.jsx'
import { Modal } from '../../components/common/Modal/Modal.jsx'
import { SectionHeading } from '../../components/common/SectionHeading/SectionHeading.jsx'
import { WhatsAppLink } from '../../components/common/WhatsAppLink/WhatsAppLink.jsx'
import { ProductCard } from '../../components/products/ProductCard/ProductCard.jsx'
import { ColourSwatch } from '../../components/products/ColourSwatch/ColourSwatch.jsx'
import { colourOptions } from '../../data/demo/colourOptions.js'
import { productFaqs } from '../../data/demo/productFaqs.js'
import { products, productCatalogIsDemo } from '../../data/demo/products.js'
import { businessProfile } from '../../data/businessProfile.js'
import './ProductPage.css'

const operationLabels = { manual: 'Manual', motorized: 'Motorized' }
const lightControlLabels = { blackout: 'Blackout', 'light-filtering': 'Light-filtering' }
const spaceLabels = {
  bedroom: 'Bedroom',
  'living-room': 'Living room',
  office: 'Office',
  'dining-room': 'Dining room',
  hotel: 'Hotel',
  hospital: 'Hospital',
  commercial: 'Commercial',
  outdoor: 'Outdoor',
}

function ProductDetails({ product }) {
  const { pathname } = useLocation()
  const [activeImage, setActiveImage] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const productColours = colourOptions.filter((colour) => product.colors.includes(colour.slug))
  const images = product.gallery?.length ? product.gallery : [product.image]
  const materials = product.materialOptions?.length ? product.materialOptions : product.material ? [product.material] : []
  const operations = (product.options || []).filter((option) => operationLabels[option])
  const lightControl = (product.options || []).filter((option) => lightControlLabels[option])
  const spaces = (product.spaces || []).map((space) => spaceLabels[space] || space)
  const relatedProducts = products
    .filter((item) => item.slug !== product.slug && item.category === product.category)
    .concat(products.filter((item) => item.slug !== product.slug && item.category !== product.category && item.spaces?.some((space) => product.spaces?.includes(space))))
    .filter((item, index, list) => list.findIndex((candidate) => candidate.slug === item.slug) === index)
    .slice(0, 3)

  const [selectedColour, setSelectedColour] = useState(productColours[0]?.slug || '')
  const [selectedMaterial, setSelectedMaterial] = useState(materials[0] || '')
  const [selectedOperation, setSelectedOperation] = useState(operations[0] || '')
  const [selectedLightControl, setSelectedLightControl] = useState(lightControl[0] || '')
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [quantity, setQuantity] = useState('1')

  const selectedColourName = productColours.find((colour) => colour.slug === selectedColour)?.name || 'Not selected'
  const productUrl = `${window.location.origin}${pathname}`
  const enquiryMessage = [
    `Hello, I would like to enquire about ${product.name}.`,
    `Product: ${productUrl}`,
    `Colour: ${selectedColourName}`,
    selectedMaterial && `Material: ${selectedMaterial}`,
    selectedOperation && `Operation: ${operationLabels[selectedOperation] || selectedOperation}`,
    selectedLightControl && `Light control: ${lightControlLabels[selectedLightControl] || selectedLightControl}`,
    `Approximate width: ${Number(width) > 0 ? `${width} cm` : 'Not provided'}`,
    `Approximate height: ${Number(height) > 0 ? `${height} cm` : 'Not provided'}`,
    `Quantity: ${Number(quantity) > 0 ? quantity : 'Not specified'}`,
  ].filter(Boolean).join('\n')

  const quoteParams = new URLSearchParams({
    product: product.slug,
    color: selectedColour,
    material: selectedMaterial,
    operation: selectedOperation,
    lightControl: selectedLightControl,
    width,
    height,
    quantity,
  })

  return (
    <div className="product-page">
      <Helmet>
        <title>{`${product.name} | ${businessProfile.brandName}`}</title>
        <meta name="description" content={`${product.detail} Explore illustrative ${product.categoryName.toLowerCase()} options and request a tailored quote.`} />
        <meta property="og:type" content="product" />
        <meta property="og:site_name" content={businessProfile.brandName} />
        <meta property="og:title" content={`${product.name} | ${businessProfile.brandName}`} />
        <meta property="og:description" content={product.detail} />
        <meta property="og:image" content={product.image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${product.name} | ${businessProfile.brandName}`} />
        <meta name="twitter:description" content={product.detail} />
        <meta name="twitter:image" content={product.image} />
      </Helmet>
      <div className="product-page__top content-wrap">
        <Breadcrumbs items={[
          { label: 'Home', href: '/' },
          { label: 'Shop', href: '/shop' },
          { label: product.categoryName, href: `/shop/${product.category}` },
          { label: product.name },
        ]} />
      </div>

      <section className="product-detail content-wrap" aria-labelledby="product-title">
        <div className="product-gallery">
          <div className="product-gallery__main">
            <img src={images[activeImage]} alt={`Illustrative interior image ${activeImage + 1} of ${product.name}`} />
            <button type="button" className="product-gallery__zoom" onClick={() => setLightboxOpen(true)} aria-label="Enlarge product image">
              <ZoomIn size={18} />
            </button>
            <span className="product-gallery__counter">{String(activeImage + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
          </div>
          <div className="product-gallery__thumbnails" role="group" aria-label="Product images">
            {images.map((image, index) => (
              <button
                type="button"
                className={`product-gallery__thumbnail${index === activeImage ? ' is-active' : ''}`}
                key={`${product.slug}-image-${index}`}
                aria-label={`View image ${index + 1} of ${images.length}`}
                aria-pressed={index === activeImage}
                onClick={() => setActiveImage(index)}
              >
                <img src={image} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          <p className="product-gallery__note">Illustrative room photography; it may not show the exact product finish.</p>
        </div>

        <div className="product-detail__copy">
          <p className="product-detail__eyebrow">{product.categoryName} <span aria-hidden="true">·</span> {product.priceLabel || 'Price on request'}</p>
          <h1 id="product-title">{product.name}</h1>
          <p className="product-detail__description">{product.detail}</p>
          {productCatalogIsDemo && <p className="product-detail__demo-note">Demonstration product details. Confirm available materials, finishes and specifications before ordering.</p>}

          <div className="product-customization" aria-label="Product options">
            {productColours.length > 0 && (
              <label className="product-customization__field">
                Colour
                <span className="product-customization__colour-preview">
                  <ColourSwatch colour={productColours.find((colour) => colour.slug === selectedColour) || productColours[0]} />
                  <select value={selectedColour} onChange={(event) => setSelectedColour(event.target.value)}>
                    {productColours.map((colour) => <option value={colour.slug} key={colour.slug}>{colour.name}</option>)}
                  </select>
                </span>
              </label>
            )}
            {materials.length > 0 && (
              <label className="product-customization__field">
                Material
                <select value={selectedMaterial} onChange={(event) => setSelectedMaterial(event.target.value)}>
                  {materials.map((material) => <option value={material} key={material}>{material}</option>)}
                </select>
              </label>
            )}
            {operations.length > 0 && (
              <label className="product-customization__field">
                Operation
                <select value={selectedOperation} onChange={(event) => setSelectedOperation(event.target.value)}>
                  {operations.map((operation) => <option value={operation} key={operation}>{operationLabels[operation]}</option>)}
                </select>
              </label>
            )}
            {lightControl.length > 0 && (
              <label className="product-customization__field">
                Light control
                <select value={selectedLightControl} onChange={(event) => setSelectedLightControl(event.target.value)}>
                  {lightControl.map((option) => <option value={option} key={option}>{lightControlLabels[option]}</option>)}
                </select>
              </label>
            )}
            <fieldset className="product-customization__measurements">
              <legend>Approximate window measurements (cm)</legend>
              <label>
                <span>Width</span>
                <input type="number" min="1" step="1" inputMode="decimal" value={width} onChange={(event) => setWidth(event.target.value)} placeholder="e.g. 120" />
              </label>
              <label>
                <span>Height</span>
                <input type="number" min="1" step="1" inputMode="decimal" value={height} onChange={(event) => setHeight(event.target.value)} placeholder="e.g. 150" />
              </label>
            </fieldset>
            <label className="product-customization__field product-customization__quantity">
              Quantity
              <input type="number" min="1" step="1" value={quantity} onChange={(event) => setQuantity(event.target.value)} />
            </label>
          </div>

          <div className="product-detail__actions">
            <Button href={`/request-quote?${quoteParams.toString()}`}>Request a Free Quote <ArrowUpRight size={16} aria-hidden="true" /></Button>
            <WhatsAppLink message={enquiryMessage}>Enquire on WhatsApp</WhatsAppLink>
            <Link className="product-detail__contact-link" to="/contact">Contact Our Team <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <p className="product-detail__price-note">No online price is shown; a quote is prepared after the requirements are reviewed.</p>
        </div>
      </section>

      <section className="product-page__description content-wrap" aria-labelledby="product-description-title">
        <div className="product-page__description-copy">
          <p className="eyebrow">A considered finish</p>
          <h2 id="product-description-title">About this style</h2>
          <p>{product.detail} Use this illustrative style as a starting point for discussing window dimensions, the material and the finish that suit your space.</p>
        </div>
        {product.features?.length > 0 && (
          <div className="product-page__features">
            <h3>Key features</h3>
            <ul>{product.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </div>
        )}
      </section>

      <section className="product-page__specs content-wrap" aria-labelledby="product-specs-title">
        <div>
          <p className="eyebrow">Product information</p>
          <h2 id="product-specs-title">Options and specifications</h2>
        </div>
        <dl className="product-page__spec-list">
          {materials.length > 0 && <div><dt>Material options</dt><dd>{materials.join(', ')}</dd></div>}
          {productColours.length > 0 && <div><dt>Available colours</dt><dd>{productColours.map((colour) => colour.name).join(', ')}</dd></div>}
          {operations.length > 0 && <div><dt>Operation</dt><dd>{operations.map((operation) => operationLabels[operation]).join(', ')}</dd></div>}
          {lightControl.length > 0 && <div><dt>Light control</dt><dd>{lightControl.map((option) => lightControlLabels[option]).join(', ')}</dd></div>}
        </dl>
        <p className="product-page__spec-note">Options shown are illustrative and subject to confirmation.</p>
      </section>

      {spaces.length > 0 && (
        <section className="product-page__spaces content-wrap" aria-labelledby="product-spaces-title">
          <SectionHeading eyebrow="Where it may work" title="Suitable spaces" align="left" />
          <ul>{spaces.map((space) => <li key={space}>{space}</li>)}</ul>
        </section>
      )}

      <section className="product-page__measurement">
        <div className="content-wrap product-page__measurement-inner">
          <div>
            <p className="eyebrow">Before requesting a quote</p>
            <h2>A helpful starting point for measurements.</h2>
            <p>Enter approximate width and height in centimetres above, and note the room or window. These measurements are for discussion only; confirm final dimensions and fitting details with the team before ordering.</p>
          </div>
          <div className="product-page__measurement-steps">
            <p><span>01</span> Note the window opening width.</p>
            <p><span>02</span> Note the approximate height.</p>
            <p><span>03</span> Share any fitting questions with your enquiry.</p>
          </div>
          <ArrowDown className="product-page__measurement-icon" size={24} aria-hidden="true" />
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="product-page__related content-wrap" aria-labelledby="related-products-title">
          <SectionHeading eyebrow="Continue exploring" title="Related styles" align="left" />
          <div className="product-page__related-grid">
            {relatedProducts.map((relatedProduct) => <ProductCard product={relatedProduct} key={relatedProduct.slug} />)}
          </div>
        </section>
      )}

      <section className="product-page__faqs content-wrap" aria-label="Product FAQs">
        <SectionHeading eyebrow="A few helpful notes" title="Product FAQs" align="left" />
        <Accordion items={productFaqs} />
      </section>

      <Modal open={lightboxOpen} onClose={() => setLightboxOpen(false)} title={`${product.name} image ${activeImage + 1}`} className="product-gallery__lightbox">
        <img src={images[activeImage]} alt={`Enlarged illustrative interior image of ${product.name}`} />
      </Modal>
    </div>
  )
}

export function ProductPage() {
  const { slug } = useParams()
  const product = products.find((item) => item.slug === slug)

  if (!product) {
    return (
      <section className="product-page__empty">
        <Helmet>
          <title>Product not found | {businessProfile.brandName}</title>
          <meta name="description" content="This product could not be found. Browse the Chaudhary Vatican Blinds collection." />
          <meta name="robots" content="noindex,follow" />
          <meta property="og:title" content={`Product not found | ${businessProfile.brandName}`} />
          <meta property="og:description" content="Browse considered blind styles and window solutions." />
        </Helmet>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: 'Product' }]} />
        <h1>Style not found</h1>
        <p>The product may have moved. Browse our collection to find your preferred finish.</p>
        <Button href="/shop">Browse all styles <ArrowUpRight size={16} aria-hidden="true" /></Button>
      </section>
    )
  }

  return <ProductDetails key={product.slug} product={product} />
}
