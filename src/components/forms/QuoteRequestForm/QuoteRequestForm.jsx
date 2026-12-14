import { useState } from 'react'
import { ArrowUpRight, Upload } from 'lucide-react'
import { Button } from '../../common/Button/Button.jsx'
import { WhatsAppLink } from '../../common/WhatsAppLink/WhatsAppLink.jsx'
import { categories } from '../../../data/demo/categories.js'
import { colourOptions } from '../../../data/demo/colourOptions.js'
import { products } from '../../../data/demo/products.js'
import { customerTypes, productCategories } from '../../../data/leadOptions.js'
import { buildLeadMessage } from '../../../utils/whatsapp.js'
import './QuoteRequestForm.css'

const operationLabels = { manual: 'Manual', motorized: 'Motorized' }
const lightControlLabels = { blackout: 'Blackout', 'light-filtering': 'Light-filtering' }
const residentialSpaces = ['bedroom', 'living-room', 'dining-room']
const commercialSpaces = ['office', 'commercial', 'hospital', 'hotel']
const uploadLimitBytes = 5 * 1024 * 1024

function isInProductCategory(product, category) {
  if (category === 'residential') return product.spaces?.some((space) => residentialSpaces.includes(space))
  if (category === 'commercial') return product.spaces?.some((space) => commercialSpaces.includes(space))
  if (category === 'motorized') return product.options?.includes('motorized')
  return true
}

function getLocalDate() {
  const date = new Date()
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset())
  return date.toISOString().slice(0, 10)
}

export function QuoteRequestForm({ initialValues = {} }) {
  const [productCategory, setProductCategory] = useState(initialValues.productCategory || 'all')
  const [blindType, setBlindType] = useState(initialValues.blindType || '')
  const [preferredColour, setPreferredColour] = useState(initialValues.preferredColour || '')
  const [materialPreference, setMaterialPreference] = useState(initialValues.materialPreference || '')
  const [operation, setOperation] = useState(initialValues.operation || '')
  const [lightControl, setLightControl] = useState(initialValues.lightControl || '')
  const [referenceImageName, setReferenceImageName] = useState('')
  const [uploadError, setUploadError] = useState('')
  const [submissionMessage, setSubmissionMessage] = useState('')

  const productCategoryProducts = products.filter((product) => isInProductCategory(product, productCategory))
  const blindTypeOptions = categories.filter((category) => productCategoryProducts.some((product) => product.category === category.slug))
  const selectedProducts = productCategoryProducts.filter((product) => (
    !blindType || blindType === 'not-sure' || product.category === blindType
  ))
  const availableColours = colourOptions.filter((colour) => selectedProducts.some((product) => product.colors.includes(colour.slug)))
  const availableMaterials = [...new Set(selectedProducts.flatMap((product) => product.materialOptions || [product.material]).filter(Boolean))]
  const availableOperations = [...new Set(selectedProducts.flatMap((product) => (product.options || []).filter((option) => operationLabels[option])))]
  const availableLightControls = [...new Set(selectedProducts.flatMap((product) => (product.options || []).filter((option) => lightControlLabels[option])))]

  function handleProductCategoryChange(event) {
    setProductCategory(event.target.value)
    setBlindType('')
    setPreferredColour('')
    setMaterialPreference('')
    setOperation('')
    setLightControl('')
  }

  function handleBlindTypeChange(event) {
    setBlindType(event.target.value)
    setPreferredColour('')
    setMaterialPreference('')
    setOperation('')
    setLightControl('')
  }

  function handleReferenceImageChange(event) {
    const file = event.target.files?.[0]
    setUploadError('')

    if (!file) {
      setReferenceImageName('')
      return
    }

    if (!file.type.startsWith('image/')) {
      event.target.value = ''
      setReferenceImageName('')
      setUploadError('Choose an image file.')
      return
    }

    if (file.size > uploadLimitBytes) {
      event.target.value = ''
      setReferenceImageName('')
      setUploadError('The reference image must be 5 MB or smaller.')
      return
    }

    setReferenceImageName(file.name)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const formData = new FormData(form)
    const selectedCategory = productCategories.find((item) => item.value === productCategory)?.label
    const selectedBlindType = categories.find((item) => item.slug === blindType)?.name
      || (blindType === 'not-sure' ? 'Not sure yet' : '')
    const selectedCustomerType = customerTypes.find((item) => item.value === formData.get('customerType'))?.label
    const selectedColourName = colourOptions.find((item) => item.slug === preferredColour)?.name

    setSubmissionMessage(buildLeadMessage('Hello, I would like to request a free quote.', {
      'Full name': formData.get('fullName'),
      Phone: formData.get('phone'),
      Email: formData.get('email'),
      City: formData.get('city'),
      'Area / location': formData.get('area'),
      'Customer type': selectedCustomerType,
      'Product category': selectedCategory,
      'Blind type': selectedBlindType,
      'Preferred colour': selectedColourName,
      'Material preference': materialPreference,
      Operation: operationLabels[operation],
      'Light-control preference': lightControlLabels[lightControl],
      'Number of windows': formData.get('windowCount'),
      'Approximate width (cm)': formData.get('width'),
      'Approximate height (cm)': formData.get('height'),
      'Project description': formData.get('projectDescription'),
      'Rooms in scope': formData.get('residentialRooms'),
      'Organization / project name': formData.get('organization'),
      'Motorization requirements': formData.get('motorizationRequirements'),
      'Preferred consultation date': formData.get('consultationDate'),
      'Project setting': formData.get('projectSetting'),
      'Product enquiry': formData.get('sourceProductName'),
      'Product page': formData.get('sourceProductUrl'),
      'Reference image': referenceImageName
        ? `${referenceImageName} (not attached by this preview; attach it manually in WhatsApp if needed)`
        : '',
    }))
  }

  if (submissionMessage) {
    return (
      <div className="quote-request-success" role="status">
        <p className="eyebrow">Enquiry prepared</p>
        <h2>Your quote request is ready.</h2>
        <p>Your required details were validated in this browser, but they have not been transmitted or saved. Continue to WhatsApp to review and send the message yourself.</p>
        {referenceImageName && <p className="quote-request-success__file">The selected image is not attached. Add it manually in WhatsApp if you want to share it.</p>}
        <WhatsAppLink message={submissionMessage}>Review and send with WhatsApp</WhatsAppLink>
        <button className="quote-request-success__reset" type="button" onClick={() => setSubmissionMessage('')}>Start another request</button>
      </div>
    )
  }

  return (
    <form className="quote-request-form" onSubmit={handleSubmit}>
      {initialValues.productName && (
        <>
          <input type="hidden" name="sourceProductName" value={initialValues.productName} />
          <input type="hidden" name="sourceProductUrl" value={initialValues.productUrl || ''} />
        </>
      )}
      <section className="quote-request-form__section" aria-labelledby="quote-customer-heading">
        <div className="quote-request-form__section-heading">
          <span>01</span>
          <div><h2 id="quote-customer-heading">Your details</h2><p>How can the team get in touch with you?</p></div>
        </div>
        <div className="quote-request-form__grid">
          <label>Full name <span aria-hidden="true">*</span><input name="fullName" autoComplete="name" required /></label>
          <label>Phone number <span aria-hidden="true">*</span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[\d+\(\)\s\-]{8,20}" title="Enter a phone number with 8 to 20 digits or common phone separators." required /></label>
          <label>Email address <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" required /></label>
          <label>City <span aria-hidden="true">*</span><input name="city" autoComplete="address-level2" required /></label>
          <label>Area / location <span aria-hidden="true">*</span><input name="area" autoComplete="address-line1" required /></label>
          <label>Customer type <span aria-hidden="true">*</span>
            <select name="customerType" defaultValue="" required>
              <option value="" disabled>Select customer type</option>
              {customerTypes.map((type) => <option value={type.value} key={type.value}>{type.label}</option>)}
            </select>
          </label>
        </div>
      </section>

      <section className="quote-request-form__section" aria-labelledby="quote-requirements-heading">
        <div className="quote-request-form__section-heading">
          <span>02</span>
          <div><h2 id="quote-requirements-heading">Your requirements</h2><p>Choose what you know; options update to reflect the demonstration catalogue.</p></div>
        </div>
        <div className="quote-request-form__grid">
          <label>Product category <span aria-hidden="true">*</span>
            <select name="productCategory" value={productCategory} onChange={handleProductCategoryChange} required>
              <option value="" disabled>Select a product category</option>
              {productCategories.map((category) => <option value={category.value} key={category.value}>{category.label}</option>)}
            </select>
          </label>
          <label>Blind type <span aria-hidden="true">*</span>
            <select name="blindType" value={blindType} onChange={handleBlindTypeChange} required>
              <option value="" disabled>Select a blind type</option>
              {blindTypeOptions.map((category) => <option value={category.slug} key={category.slug}>{category.name}</option>)}
              <option value="not-sure">Not sure yet</option>
            </select>
          </label>
          {availableColours.length > 0 && (
            <label>Preferred colour
              <select name="preferredColour" value={preferredColour} onChange={(event) => setPreferredColour(event.target.value)}>
                <option value="">Open to suggestions</option>
                {availableColours.map((colour) => <option value={colour.slug} key={colour.slug}>{colour.name}</option>)}
              </select>
            </label>
          )}
          {availableMaterials.length > 0 && (
            <label>Material preference
              <select name="materialPreference" value={materialPreference} onChange={(event) => setMaterialPreference(event.target.value)}>
                <option value="">Open to suggestions</option>
                {availableMaterials.map((material) => <option value={material} key={material}>{material}</option>)}
              </select>
            </label>
          )}
          {availableOperations.length > 0 && (
            <label>Operation preference
              <select name="operation" value={operation} onChange={(event) => setOperation(event.target.value)}>
                <option value="">No preference</option>
                {availableOperations.map((item) => <option value={item} key={item}>{operationLabels[item]}</option>)}
              </select>
            </label>
          )}
          {availableLightControls.length > 0 && (
            <label>Light-control preference
              <select name="lightControl" value={lightControl} onChange={(event) => setLightControl(event.target.value)}>
                <option value="">No preference</option>
                {availableLightControls.map((item) => <option value={item} key={item}>{lightControlLabels[item]}</option>)}
              </select>
            </label>
          )}
          <label>Number of windows <span aria-hidden="true">*</span><input name="windowCount" type="number" min="1" step="1" inputMode="numeric" defaultValue={initialValues.windowCount || ''} required /></label>
          <label>Approximate width (cm)<input name="width" type="number" min="1" step="1" inputMode="decimal" defaultValue={initialValues.width || ''} /></label>
          <label>Approximate height (cm)<input name="height" type="number" min="1" step="1" inputMode="decimal" defaultValue={initialValues.height || ''} /></label>
          {productCategory === 'residential' && (
            <label className="quote-request-form__conditional">Rooms in scope (optional)<input name="residentialRooms" placeholder="For example, living room or bedroom" /></label>
          )}
          {productCategory === 'commercial' && (
            <label className="quote-request-form__conditional">Organization / project name (optional)<input name="organization" autoComplete="organization" /></label>
          )}
          {productCategory === 'motorized' && (
            <label className="quote-request-form__conditional">Motorization requirements (optional)<input name="motorizationRequirements" placeholder="Share any requirements you would like to discuss" /></label>
          )}
          {productCategory === 'all' && (
            <label className="quote-request-form__conditional">Project setting (optional)<input name="projectSetting" placeholder="Home, office, hospitality, or another space" /></label>
          )}
          <label className="quote-request-form__full">Project description <span aria-hidden="true">*</span>
            <textarea name="projectDescription" rows="4" placeholder="Describe the rooms, windows, preferences, or project scope." defaultValue={initialValues.projectDescription || ''} required />
          </label>
        </div>
      </section>

      <section className="quote-request-form__section" aria-labelledby="quote-additional-heading">
        <div className="quote-request-form__section-heading">
          <span>03</span>
          <div><h2 id="quote-additional-heading">Additional details</h2><p>These details are optional and help frame the conversation.</p></div>
        </div>
        <div className="quote-request-form__grid">
          <label>Preferred consultation date<input name="consultationDate" type="date" min={getLocalDate()} /></label>
          <label className="quote-request-form__upload">
            <span>Reference image (optional)</span>
            <span className="quote-request-form__upload-control"><Upload size={16} aria-hidden="true" />Choose an image<input name="referenceImage" type="file" accept="image/*" onChange={handleReferenceImageChange} /></span>
            {referenceImageName && <span className="quote-request-form__filename">{referenceImageName}</span>}
            <span className="quote-request-form__hint">Images up to 5 MB. This preview does not upload or save the file; you can attach it manually in WhatsApp.</span>
            {uploadError && <span className="quote-request-form__error" role="alert">{uploadError}</span>}
          </label>
        </div>
      </section>

      <div className="quote-request-form__submit">
        <Button type="submit">Prepare my quote request <ArrowUpRight size={16} aria-hidden="true" /></Button>
        <p>Required fields are marked with *. Submitting only prepares a local draft; it does not send your details.</p>
      </div>
    </form>
  )
}
