import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { SiteLayout } from '../../components/layout/SiteLayout/SiteLayout.jsx'
import { LocaleProvider } from '../../components/common/LocaleProvider/LocaleProvider.jsx'
import './App.css'

const AboutPage = lazy(() => import('../../pages/AboutPage/AboutPage.jsx').then(({ AboutPage: page }) => ({ default: page })))
const CategoryPage = lazy(() => import('../../pages/CategoryPage/CategoryPage.jsx').then(({ CategoryPage: page }) => ({ default: page })))
const ContactPage = lazy(() => import('../../pages/ContactPage/ContactPage.jsx').then(({ ContactPage: page }) => ({ default: page })))
const FAQPage = lazy(() => import('../../pages/FAQPage/FAQPage.jsx').then(({ FAQPage: page }) => ({ default: page })))
const HomePage = lazy(() => import('../../pages/HomePage/HomePage.jsx').then(({ HomePage: page }) => ({ default: page })))
const NotFoundPage = lazy(() => import('../../pages/NotFoundPage/NotFoundPage.jsx').then(({ NotFoundPage: page }) => ({ default: page })))
const ProductPage = lazy(() => import('../../pages/ProductPage/ProductPage.jsx').then(({ ProductPage: page }) => ({ default: page })))
const ProjectsPage = lazy(() => import('../../pages/ProjectsPage/ProjectsPage.jsx').then(({ ProjectsPage: page }) => ({ default: page })))
const RequestQuotePage = lazy(() => import('../../pages/RequestQuotePage/RequestQuotePage.jsx').then(({ RequestQuotePage: page }) => ({ default: page })))
const ShopPage = lazy(() => import('../../pages/ShopPage/ShopPage.jsx').then(({ ShopPage: page }) => ({ default: page })))

function App() {
  return (
    <div className="app-root">
      <HelmetProvider>
        <LocaleProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<SiteLayout />}>
                <Route index element={<HomePage />} />
                <Route path="shop" element={<ShopPage />} />
                <Route path="shop/:category" element={<CategoryPage />} />
                <Route path="product/:slug" element={<ProductPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="projects" element={<ProjectsPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="request-quote" element={<RequestQuotePage />} />
                <Route path="faq" element={<FAQPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </LocaleProvider>
      </HelmetProvider>
    </div>
  )
}

export default App
