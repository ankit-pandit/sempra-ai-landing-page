import styles from './Footer.module.css'

const FOOTER = {
  de: (locale: string) => ({
    tagline: 'Wir entwickeln strukturierte KI-Assistenten für Immobilienmakler — maßgeschneidert, persönlich betreut und auf messbare Ergebnisse ausgelegt.',
    nav: 'Navigation',
    navLinks: [
      { label: 'Home', href: `/${locale}` },
      { label: 'Preise', href: `/${locale}/preise` },
      { label: 'Über uns', href: `/${locale}/uber-uns` },
      { label: 'Kontakt', href: '#cta' },
    ],
    legal: 'Rechtliches',
    legalLinks: [
      { label: 'Impressum', href: '#' },
      { label: 'Datenschutz', href: '#' },
    ],
    contact: 'Kontakt',
    rights: 'Alle Rechte vorbehalten.',
  }),
  en: (locale: string) => ({
    tagline: 'We build structured AI assistants for real estate agents — custom-built, personally supported, and designed for measurable results.',
    nav: 'Navigation',
    navLinks: [
      { label: 'Home', href: `/${locale}` },
      { label: 'Pricing', href: `/${locale}/preise` },
      { label: 'About Us', href: `/${locale}/uber-uns` },
      { label: 'Contact', href: '#cta' },
    ],
    legal: 'Legal',
    legalLinks: [
      { label: 'Imprint', href: '#' },
      { label: 'Privacy Policy', href: '#' },
    ],
    contact: 'Contact',
    rights: 'All rights reserved.',
  }),
}

export default function Footer({ locale = 'de' }: { data?: unknown; locale?: string }) {
  const t = locale === 'en' ? FOOTER.en(locale) : FOOTER.de(locale)

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href={`/${locale}`} className={styles.logo}>
              <img src="/logo.svg" alt="Sempra" className={styles.logoIcon} />
              <div>
                <span className={styles.logoText}>Sempra</span>
                <span className={styles.logoSub}>AI Consulting</span>
              </div>
            </a>
            <p className={styles.tagline}>{t.tagline}</p>
          </div>

          <div className={styles.col}>
            <div className={styles.colTitle}>{t.nav}</div>
            {t.navLinks.map((link, i) => (
              <a key={i} href={link.href} className={styles.link}>{link.label}</a>
            ))}
          </div>

          <div className={styles.col}>
            <div className={styles.colTitle}>{t.legal}</div>
            {t.legalLinks.map((link, i) => (
              <a key={i} href={link.href} className={styles.link}>{link.label}</a>
            ))}
          </div>

          <div className={styles.col}>
            <div className={styles.colTitle}>{t.contact}</div>
            <a href="tel:+498912085373" className={styles.link}>+49 89 120 853 73</a>
            <a href="mailto:info@sempra.ai" className={styles.link}>info@sempra.ai</a>
            <div className={styles.social}>
              <a href="#" className={styles.socialLink} target="_blank" rel="noopener">LinkedIn</a>
              <a href="#" className={styles.socialLink} target="_blank" rel="noopener">Instagram</a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>&copy; {new Date().getFullYear()} Sempra AI Consulting. {t.rights}</span>
        </div>
      </div>
    </footer>
  )
}
