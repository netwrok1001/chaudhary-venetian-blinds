import { Button } from '../../components/common/Button/Button.jsx'
import { PageIntro } from '../../components/common/PageIntro/PageIntro.jsx'
import './NotFoundPage.css'

export function NotFoundPage() {
  return (
    <section className="not-found-page">
      <PageIntro eyebrow="404" title="This page has moved" description="Let’s help you find your way back to the right room." />
      <Button href="/">Return to the homepage <span aria-hidden="true">↗</span></Button>
    </section>
  )
}
