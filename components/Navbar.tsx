'use client'
import { useState, useEffect } from 'react'
import type { Locale } from '@/lib/i18n'
import LocaleSwitcher from './LocaleSwitcher'
import styles from './Navbar.module.css'

const NAV = {
  de: { product: 'Unser Produkt', pricing: 'Preise', about: 'Über uns', cta: 'Strategiegespräch buchen' },
  en: { product: 'Our Product', pricing: 'Pricing', about: 'About Us', cta: 'Book a Strategy Session' },
}

export default function Navbar({
  locale = 'de',
}: {
  data?: unknown
  locale?: Locale
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const t = locale === 'en' ? NAV.en : NAV.de

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a href={`/${locale}`} className={styles.logo}>
          <img src="/logo.svg" alt="Sempra" className={styles.logoIcon} />
          <span className={styles.logoText}>sempra</span>
          <span className={styles.logoDivider} />
          <span className={styles.logoSub}>AI Consulting</span>
        </a>

        <div className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          <a href={`/${locale}#produkt`} className={styles.link} onClick={() => setMenuOpen(false)}>
            {t.product}
          </a>
          <a href={`/${locale}/preise`} className={styles.link} onClick={() => setMenuOpen(false)}>
            {t.pricing}
          </a>
          <a href={`/${locale}/uber-uns`} className={styles.link} onClick={() => setMenuOpen(false)}>
            {t.about}
          </a>
          <a href={`/${locale}#cta`} className={styles.ctaMobile} onClick={() => setMenuOpen(false)}>
            {t.cta}
          </a>
        </div>

        <div className={styles.actions}>
          <LocaleSwitcher currentLocale={locale} />
          <a href={`/${locale}#cta`} className={styles.cta}>{t.cta}</a>
        </div>

        <button
          className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
