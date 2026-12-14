import { Breadcrumbs } from '../Breadcrumbs/Breadcrumbs.jsx'
import './PageIntro.css'

export function PageIntro({ eyebrow, title, description, breadcrumbs }) {
  return (
    <header className="page-intro">
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
      <div className="page-intro__copy">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="page-intro__description">{description}</p>}
      </div>
    </header>
  )
}
