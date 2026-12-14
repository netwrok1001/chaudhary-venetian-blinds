import { useSearchParams } from 'react-router-dom'
import { PageIntro } from '../../components/common/PageIntro/PageIntro.jsx'
import { QuoteRequestForm } from '../../components/forms/QuoteRequestForm/QuoteRequestForm.jsx'
import { products } from '../../data/demo/products.js'
import './RequestQuotePage.css'

export function RequestQuotePage() {
  const [searchParams] = useSearchParams()
  const product = products.find((item) => item.slug === searchParams.get('product'))
  const initialValues = product ? {
    productName: product.name,
    productUrl: `${window.location.origin}/product/${product.slug}`,
    blindType: product.category,
    preferredColour: searchParams.get('color') || '',
    materialPreference: searchParams.get('material') || product.material || '',
    operation: searchParams.get('operation') || product.options.find((option) => ['manual', 'motorized'].includes(option)) || '',
    lightControl: searchParams.get('lightControl') || product.options.find((option) => ['blackout', 'light-filtering'].includes(option)) || '',
    windowCount: searchParams.get('quantity') || '',
    width: searchParams.get('width') || '',
    height: searchParams.get('height') || '',
    projectDescription: `I am interested in ${product.name}.`,
  } : {}

  return (
    <div className="quote-page">
      <PageIntro
        eyebrow="Made for your space"
        title="Request a free quote"
        description="Share your project details and preferences. Required fields help prepare a useful enquiry; pricing and availability are confirmed separately."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Request a quote' }]}
      />
      <section className="quote-page__content content-wrap">
        <div className="quote-page__intro">
          <p className="eyebrow">A helpful first step</p>
          <h2>Tell us about your windows.</h2>
          <p>Approximate measurements and product preferences help start the conversation. Confirm final specifications, service availability and pricing with the business before ordering.</p>
          <ol>
            <li><span>01</span>Share your contact and project details</li>
            <li><span>02</span>Choose an initial style and finish</li>
            <li><span>03</span>Review your draft before sending it via WhatsApp</li>
          </ol>
          <p className="quote-page__privacy-note">This preview validates your form in the browser. It does not submit or store your information.</p>
        </div>
        <div className="quote-page__form"><QuoteRequestForm initialValues={initialValues} /></div>
      </section>
    </div>
  )
}
