import { SectionHeading } from '../../common/SectionHeading/SectionHeading.jsx'
import { Reveal } from '../../common/Reveal/Reveal.jsx'
import { StaggerContainer } from '../../common/StaggerContainer/StaggerContainer.jsx'
import { StaggerItem } from '../../common/StaggerItem/StaggerItem.jsx'
import { CategoryCard } from '../../products/CategoryCard/CategoryCard.jsx'
import { categories } from '../../../data/demo/categories.js'
import './CollectionSection.css'

export function CollectionSection() {
  return (
    <section className="collection-section">
      <Reveal>
        <SectionHeading
          animated
          eyebrow="Find your finish"
          title="Shop by blind collection"
          description="Explore considered styles for light, privacy and the character of your home."
        />
      </Reveal>
      <StaggerContainer className="collection-section__grid" amount={0.08}>
        {categories.map((category) => (
          <StaggerItem key={category.slug}>
            <CategoryCard category={category} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  )
}
