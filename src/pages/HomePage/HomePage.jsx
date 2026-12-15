import { AboutSection } from '../../components/home/AboutSection/AboutSection.jsx'
import { CollectionSection } from '../../components/home/CollectionSection/CollectionSection.jsx'
import { ColourSection } from '../../components/home/ColourSection/ColourSection.jsx'
import { ConsultationBanner } from '../../components/home/ConsultationBanner/ConsultationBanner.jsx'
import { EnquiryCTA } from '../../components/home/EnquiryCTA/EnquiryCTA.jsx'
import { FAQSection } from '../../components/home/FAQSection/FAQSection.jsx'
import { FeaturedProductsSection } from '../../components/home/FeaturedProductsSection/FeaturedProductsSection.jsx'
import { HomeHero } from '../../components/home/HomeHero/HomeHero.jsx'
import { InstallationSection } from '../../components/home/InstallationSection/InstallationSection.jsx'
import { OutdoorShadingSection } from '../../components/home/OutdoorShadingSection/OutdoorShadingSection.jsx'
import { ProcessSection } from '../../components/home/ProcessSection/ProcessSection.jsx'
import { ProjectsSection } from '../../components/home/ProjectsSection/ProjectsSection.jsx'
import { ReviewsSection } from '../../components/home/ReviewsSection/ReviewsSection.jsx'
import { SpacesSection } from '../../components/home/SpacesSection/SpacesSection.jsx'
import './HomePage.css'
  
// Change the order of homepage sections by moving entries in this list.
const homeSections = [
  { key: 'hero', Component: HomeHero },
  { key: 'spaces', Component: SpacesSection },
  { key: 'collection', Component: CollectionSection },
  { key: 'outdoor-shading', Component: OutdoorShadingSection },
  { key: 'featured-products', Component: FeaturedProductsSection },
  { key: 'about', Component: AboutSection },
  { key: 'consultation', Component: ConsultationBanner },
  { key: 'process', Component: ProcessSection },
  { key: 'colour', Component: ColourSection },
  { key: 'installation', Component: InstallationSection },
  { key: 'projects', Component: ProjectsSection },
  { key: 'reviews', Component: ReviewsSection },
  { key: 'faq', Component: FAQSection },
  { key: 'enquiry', Component: EnquiryCTA },
]

export function HomePage() {
  return (
    <div className="home-page">
      {homeSections.map(({ key, Component }) => <Component key={key} />)}
    </div>
  )
}
