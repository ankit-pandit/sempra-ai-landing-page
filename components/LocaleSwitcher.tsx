'use client'
import { usePathname, useRouter } from 'next/navigation'
import { locales, localeLabels, type Locale } from '@/lib/i18n'
import styles from './LocaleSwitcher.module.css'

export default function LocaleSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname()
  const router = useRouter()

  const switchLocale = (locale: Locale) => {
    const segments = pathname.split('/')
    segments[1] = locale
    router.push(segments.join('/') || '/')
  }

  return (
    <div className={styles.switcher}>
      {locales.map((locale, i) => (
        <span key={locale} className={styles.item}>
          {i > 0 && <span className={styles.sep}>|</span>}
          <button
            className={`${styles.btn} ${locale === currentLocale ? styles.active : ''}`}
            onClick={() => switchLocale(locale)}
            aria-label={`Switch to ${locale.toUpperCase()}`}
          >
            {localeLabels[locale]}
          </button>
        </span>
      ))}
    </div>
  )
}
