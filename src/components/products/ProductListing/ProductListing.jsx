import { useMemo, useState } from 'react'
import { ArrowUpRight, Search, SlidersHorizontal } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button } from '../../common/Button/Button.jsx'
import { Modal } from '../../common/Modal/Modal.jsx'
import { ProductCard } from '../ProductCard/ProductCard.jsx'
import { categories } from '../../../data/demo/categories.js'
import { colourOptions } from '../../../data/demo/colourOptions.js'
import { productCatalogIsDemo, products } from '../../../data/demo/products.js'
import './ProductListing.css'

const optionLabels = {
  manual: 'Manual',
  motorized: 'Motorized',
  blackout: 'Blackout',
  'light-filtering': 'Light-filtering',
}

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

function readList(value) {
  return value ? value.split(',').filter(Boolean) : []
}

function FilterOptions({ title, name, options, selected, onToggle, idPrefix }) {
  if (!options.length) return null

  return (
    <fieldset className="product-listing__fieldset">
      <legend>{title}</legend>
      {options.map((option) => (
        <label className="product-listing__check" key={option.value}>
          <input
            type="checkbox"
            name={name}
            value={option.value}
            checked={selected.includes(option.value)}
            onChange={() => onToggle(name, option.value)}
            id={`${idPrefix}-${name}-${option.value}`}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  )
}

function ProductFilters({ availableProducts, searchParams, toggleFilter, categoryFilterVisible = true, idPrefix }) {
  const selectedCategories = readList(searchParams.get('category'))
  const selectedColors = readList(searchParams.get('color'))
  const selectedMaterials = readList(searchParams.get('material'))
  const selectedOptions = readList(searchParams.get('option'))
  const selectedSpaces = readList(searchParams.get('space'))
  const materials = [...new Set(availableProducts.flatMap((product) => product.materialOptions || [product.material]).filter(Boolean))]
  const availableOptions = [...new Set(availableProducts.flatMap((product) => product.options || []))]
  const spaces = [...new Set(availableProducts.flatMap((product) => product.spaces || []))]
  const hasPrices = availableProducts.some((product) => typeof product.price === 'number')

  return (
    <div className="product-listing__filters">
      {categoryFilterVisible && (
        <FilterOptions
          title="Blind type"
          name="category"
          options={categories.map(({ slug, name }) => ({ value: slug, label: name }))}
          selected={selectedCategories}
          onToggle={toggleFilter}
          idPrefix={idPrefix}
        />
      )}
      <FilterOptions
        title="Colour"
        name="color"
        options={colourOptions.filter(({ slug }) => availableProducts.some((product) => product.colors.includes(slug))).map(({ slug, name }) => ({ value: slug, label: name }))}
        selected={selectedColors}
        onToggle={toggleFilter}
        idPrefix={idPrefix}
      />
      <FilterOptions
        title="Material"
        name="material"
        options={materials.map((material) => ({ value: material, label: material }))}
        selected={selectedMaterials}
        onToggle={toggleFilter}
        idPrefix={idPrefix}
      />
      <FilterOptions
        title="Features"
        name="option"
        options={availableOptions.map((option) => ({ value: option, label: optionLabels[option] || option }))}
        selected={selectedOptions}
        onToggle={toggleFilter}
        idPrefix={idPrefix}
      />
      <FilterOptions
        title="Suitable spaces"
        name="space"
        options={spaces.map((space) => ({ value: space, label: spaceLabels[space] || space }))}
        selected={selectedSpaces}
        onToggle={toggleFilter}
        idPrefix={idPrefix}
      />
      {hasPrices && (
        <fieldset className="product-listing__fieldset">
          <legend>Price range (₹)</legend>
          <div className="product-listing__price-range">
            <label>
              <span className="sr-only">Minimum price</span>
              <input type="number" min="0" placeholder="Min" value={searchParams.get('minPrice') || ''} onChange={(event) => toggleFilter('minPrice', event.target.value, true)} />
            </label>
            <span aria-hidden="true">–</span>
            <label>
              <span className="sr-only">Maximum price</span>
              <input type="number" min="0" placeholder="Max" value={searchParams.get('maxPrice') || ''} onChange={(event) => toggleFilter('maxPrice', event.target.value, true)} />
            </label>
          </div>
        </fieldset>
      )}
    </div>
  )
}

export function ProductListing({ categorySlug = '', categoryFilterVisible = true }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState(null)
  const [visibleCount, setVisibleCount] = useState(9)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem('cvb-wishlist') || '[]')
      return Array.isArray(saved) ? saved : []
    } catch (error) {
      console.error('Unable to read the saved wishlist.', error)
      return []
    }
  })

  const paramsKey = searchParams.toString()
  const selectedCategories = readList(searchParams.get('category'))
  const selectedColors = readList(searchParams.get('color'))
  const selectedMaterials = readList(searchParams.get('material'))
  const selectedOptions = readList(searchParams.get('option'))
  const selectedSpaces = readList(searchParams.get('space'))
  const query = (searchParams.get('q') || '').trim().toLowerCase()
  const minPrice = Number(searchParams.get('minPrice'))
  const maxPrice = Number(searchParams.get('maxPrice'))
  const sort = searchParams.get('sort') || 'featured'
  const availableProducts = useMemo(
    () => products.filter((product) => !categorySlug || product.category === categorySlug),
    [categorySlug],
  )

  const filteredProducts = availableProducts.filter((product) => (
      (!selectedCategories.length || selectedCategories.includes(product.category))
      && (!selectedColors.length || selectedColors.some((color) => product.colors.includes(color)))
      && (!selectedMaterials.length || selectedMaterials.some((material) => (product.materialOptions || [product.material]).includes(material)))
      && (!selectedOptions.length || selectedOptions.every((option) => product.options?.includes(option)))
      && (!selectedSpaces.length || selectedSpaces.some((space) => product.spaces.includes(space)))
      && (!query || `${product.name} ${product.categoryName} ${product.detail} ${product.material} ${(product.materialOptions || []).join(' ')}`.toLowerCase().includes(query))
      && (!searchParams.get('minPrice') || (typeof product.price === 'number' && product.price >= minPrice))
      && (!searchParams.get('maxPrice') || (typeof product.price === 'number' && product.price <= maxPrice))
    ))
    .sort((first, second) => {
      if (sort === 'newest') return second.demoOrder - first.demoOrder
      if (sort === 'name-asc') return first.name.localeCompare(second.name)
      if (sort === 'price-asc') return (first.price ?? Number.POSITIVE_INFINITY) - (second.price ?? Number.POSITIVE_INFINITY)
      if (sort === 'price-desc') return (second.price ?? Number.NEGATIVE_INFINITY) - (first.price ?? Number.NEGATIVE_INFINITY)
      return Number(second.featured) - Number(first.featured) || second.demoOrder - first.demoOrder
    })

  function updateParam(name, value, immediate = false) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (immediate) {
        if (value) next.set(name, value)
        else next.delete(name)
      } else {
        const values = readList(next.get(name))
        const updated = values.includes(value) ? values.filter((item) => item !== value) : [...values, value]
        if (updated.length) next.set(name, updated.join(','))
        else next.delete(name)
      }
      return next
    }, { replace: true })
    setVisibleCount(9)
  }

  function clearFilters() {
    setSearchParams({})
    setVisibleCount(9)
  }

  function toggleWishlist(slug) {
    setWishlist((current) => {
      const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]
      try {
        window.localStorage.setItem('cvb-wishlist', JSON.stringify(next))
      } catch (error) {
        console.error('Unable to save the wishlist.', error)
      }
      return next
    })
  }

  const hasFilters = Boolean(paramsKey)
  const hasPrices = availableProducts.some((product) => typeof product.price === 'number')

  function renderFilters(idPrefix, showCategoryFilter = categoryFilterVisible) {
    return (
      <ProductFilters
        availableProducts={availableProducts}
        searchParams={searchParams}
        toggleFilter={updateParam}
        categoryFilterVisible={showCategoryFilter}
        idPrefix={idPrefix}
      />
    )
  }

  return (
    <section className="product-listing content-wrap" aria-label="Product collection">
      {productCatalogIsDemo && <p className="product-listing__demo-note">Illustrative product catalogue — options and details shown are examples, not confirmed stock or specifications.</p>}
      <div className="product-listing__toolbar">
        <label className="product-listing__search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search blinds</span>
          <input type="search" placeholder="Search styles" value={searchParams.get('q') || ''} onChange={(event) => updateParam('q', event.target.value, true)} />
        </label>
        <p className="product-listing__count"><strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'style' : 'styles'}</p>
        <label className="product-listing__sort">
          <span>Sort by</span>
          <select aria-label="Sort products" value={sort} onChange={(event) => updateParam('sort', event.target.value, true)}>
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="name-asc">Name A–Z</option>
            {hasPrices && <option value="price-asc">Price low to high</option>}
            {hasPrices && <option value="price-desc">Price high to low</option>}
          </select>
        </label>
        <button className="product-listing__mobile-filter" type="button" onClick={() => setFilterDrawerOpen(true)}>
          <SlidersHorizontal size={17} /> Filters
        </button>
        {hasFilters && <button className="product-listing__clear" type="button" onClick={clearFilters}>Clear all filters</button>}
      </div>
      <div className="product-listing__layout">
        <aside className="product-listing__sidebar" aria-label="Product filters">
          <div className="product-listing__sidebar-heading"><h2>Filter by</h2>{hasFilters && <button type="button" onClick={clearFilters}>Clear all</button>}</div>
          {renderFilters('desktop')}
        </aside>
        <div className="product-listing__results">
          {filteredProducts.length ? (
            <div className="product-grid">
              {filteredProducts.slice(0, visibleCount).map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  isWishlisted={wishlist.includes(product.slug)}
                  onToggleWishlist={toggleWishlist}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          ) : (
            <div className="product-listing__empty">
              <h2>No styles match these filters</h2>
              <p>Try a different search or clear some filters to explore the collection.</p>
              <Button type="button" onClick={clearFilters}>Clear all filters</Button>
            </div>
          )}
          {filteredProducts.length > visibleCount && (
            <button className="product-listing__load-more" type="button" onClick={() => setVisibleCount((count) => count + 9)}>Load more styles</button>
          )}
        </div>
      </div>
      <Modal
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        title="Filter the collection"
        className="modal--filter-drawer"
        backdropClassName="modal-backdrop--filter-drawer"
      >
        {renderFilters('mobile')}
        <button className="product-listing__apply-filters" type="button" onClick={() => setFilterDrawerOpen(false)}>
          Show {filteredProducts.length} {filteredProducts.length === 1 ? 'style' : 'styles'}
        </button>
        <button className="product-listing__drawer-clear" type="button" onClick={clearFilters}>Clear all filters</button>
      </Modal>
      <Modal open={Boolean(quickViewProduct)} onClose={() => setQuickViewProduct(null)} title={quickViewProduct?.name || 'Quick view'} className="modal--quick-view">
        {quickViewProduct && (
          <div className="product-listing__quick-view">
            <img src={quickViewProduct.image} alt={`${quickViewProduct.name} shown in a styled interior`} />
            <p className="product-listing__quick-category">{quickViewProduct.categoryName} · {quickViewProduct.material}</p>
            <p>{quickViewProduct.detail}</p>
            <p className="product-listing__quick-price">{quickViewProduct.price != null ? `₹${quickViewProduct.price.toLocaleString('en-IN')}` : quickViewProduct.priceLabel}</p>
            <p className="product-listing__quick-note">Illustrative product details; confirm specifications and options when requesting a quote.</p>
            <div className="product-listing__quick-actions">
              <Button href={`/product/${quickViewProduct.slug}`} onClick={() => setQuickViewProduct(null)}>View product</Button>
              <Link to="/request-quote" className="product-listing__quote-link" onClick={() => setQuickViewProduct(null)}>Request a quote <ArrowUpRight size={14} /></Link>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
