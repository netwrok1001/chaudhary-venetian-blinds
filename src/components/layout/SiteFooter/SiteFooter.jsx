import { Link } from 'react-router-dom'
import { categories } from '../../../data/demo/categories.js'
import { businessWhatsApp, contactPlaceholders, socialLinks } from '../../../data/contactPlaceholders.js'
import { footerNavigation } from '../../../data/navigation.js'
import { useLocale } from '../../../hooks/useLocale.js'
import { Button } from '../../common/Button/Button.jsx'
import { LanguageSwitcher } from '../../common/LanguageSwitcher/LanguageSwitcher.jsx'
import { WhatsAppLink } from '../../common/WhatsAppLink/WhatsAppLink.jsx'
import logo from '../../../assets/chaudhry-venetian-blinds-logo-90x90.png'
import './SiteFooter.css'

const currentYear = new Date().getFullYear()

export function SiteFooter() {
  const { t } = useLocale()

  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <Link className="brand brand--footer" to="/">
            <img className="brand__logo" src={logo} alt="Chaudhary Vatican Blinds logo" width="38" height="38" />
            <span className="brand__name">CHAUDHARY <span>VATICAN BLINDS</span></span>
          </Link>
          <p>Premium window blinds and considered solutions for homes and businesses.</p>
          <div className="site-footer__socials" aria-label="Social profiles">
            {socialLinks.map((social) => (
              <a href={social.href} target="_blank" rel="noreferrer" key={social.name} aria-label={`${social.name}; business profile to be confirmed`}>
                {social.name} <span>profile pending</span>
              </a>
            ))}
          </div>
        </div>
        <div className="site-footer__links">
          <h2>{t('footer.explore')}</h2>
          {footerNavigation.map((item) => <Link to={item.href} key={item.href}>{t(item.key)}</Link>)}
        </div>
        <div className="site-footer__links">
          <h2>Blind styles</h2>
          {categories.map((category) => <Link to={`/shop/${category.slug}`} key={category.slug}>{category.name}</Link>)}
        </div>
        <div className="site-footer__contact">
          <h2>{t('footer.contactHeading')}</h2>
          <p>{t('footer.contactCopy')}</p>
          <address>
            <span>{contactPlaceholders.location}</span>
            <a href={`tel:+${businessWhatsApp.number}`}>{contactPlaceholders.phone}</a>
            <span>{contactPlaceholders.email}</span>
          </address>
          <div className="site-footer__whatsapp-wrap">
            <WhatsAppLink>WhatsApp {contactPlaceholders.whatsapp}</WhatsAppLink>
          </div>
          <Button href="/request-quote" variant="light">
            {t('footer.consultation')} <span aria-hidden="true">↗</span>
          </Button>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {currentYear} Chaudhary Vatican Blinds</span>
        <LanguageSwitcher />
      </div>
    </footer>
  )
}
