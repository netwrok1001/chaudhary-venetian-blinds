import { Button } from '../../components/common/Button/Button.jsx'
import { PageIntro } from '../../components/common/PageIntro/PageIntro.jsx'
import { ProjectsSection } from '../../components/home/ProjectsSection/ProjectsSection.jsx'
import './ProjectsPage.css'

export function ProjectsPage() {
  return (
    <div className="projects-page">
      <PageIntro eyebrow="Illustrative inspiration" title="Rooms with a softer point of view" description="Explore example settings, styles and ways to work with natural light. These images are not verified client projects." breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]} />
      <ProjectsSection />
      <section className="projects-page__cta">
        <h2>Have a room in mind?</h2>
        <Button href="/request-quote" variant="light">Tell us about it <span aria-hidden="true">↗</span></Button>
      </section>
    </div>
  )
}
