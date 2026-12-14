import { useEffect, useMemo, useState } from 'react'
import { localeOptions, translations } from '../../../data/locales/index.js'
import { LocaleContext } from './LocaleContext.js'
import './LocaleProvider.css'

const storageKey = 'cvb-locale'
const fallbackLocale = 'en'

function getInitialLocale() {
  const savedLocale = window.localStorage.getItem(storageKey)
  return translations[savedLocale] ? savedLocale : fallbackLocale
}

export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState(getInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    window.localStorage.setItem(storageKey, locale)
  }, [locale])

  function setLocale(nextLocale) {
    if (!translations[nextLocale]) {
      throw new RangeError(`Unsupported locale: ${nextLocale}`)
    }

    setLocaleState(nextLocale)
  }

  const value = useMemo(() => {
    function t(key) {
      const resolve = (dictionary) => key.split('.').reduce((result, part) => result?.[part], dictionary)
      return resolve(translations[locale]) ?? resolve(translations[fallbackLocale]) ?? key
    }

    return { locale, setLocale, t, localeOptions }
  }, [locale])

  return (
    <LocaleContext.Provider value={value}>
      <div className="locale-provider">{children}</div>
    </LocaleContext.Provider>
  )
}
