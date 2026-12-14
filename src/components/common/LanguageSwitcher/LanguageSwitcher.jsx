import { useLocale } from '../../../hooks/useLocale.js'
import './LanguageSwitcher.css'

export function LanguageSwitcher() {
  const { locale, localeOptions, setLocale, t } = useLocale()

  return (
    <label className="language-switcher">
      <span className="language-switcher__label">{t('language.select')}</span>
      <select value={locale} onChange={(event) => setLocale(event.target.value)}>
        {localeOptions.map((option) => (
          <option value={option.id} key={option.id}>{option.label}</option>
        ))}
      </select>
    </label>
  )
}
