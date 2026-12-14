import './ColourSwatch.css'

export function ColourSwatch({ colour, compact = false }) {
  return (
    <span
      className={`colour-swatch colour-swatch--${colour.slug}${compact ? ' is-compact' : ''}`}
      title={colour.name}
      aria-label={colour.name}
      role="img"
    />
  )
}
