import { useId, useState } from 'react'
import './Accordion.css'

export function Accordion({ items }) {
  const accordionId = useId()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = index === openIndex
        const panelId = `${accordionId}-panel-${index}`
        return (
          <section className={`accordion__item${isOpen ? ' is-open' : ''}`} key={item.question}>
            <h3 className="accordion__heading">
              <button
                className="accordion__trigger"
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                {item.question}
                <span className="accordion__icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
            </h3>
            {isOpen && <div className="accordion__panel" id={panelId}><p>{item.answer}</p></div>}
          </section>
        )
      })}
    </div>
  )
}
