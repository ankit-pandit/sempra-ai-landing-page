import type { Metadata } from 'next'
import type { Locale } from '@/lib/i18n'

const meta: Record<Locale, { title: string; description: string }> = {
  de: {
    title: 'Sempra AI Consulting | KI-Assistent für Immobilienmakler',
    description: 'Sempra entwickelt personalisierte KI-Assistenten für Immobilienmakler — maßgeschneidert, in Ihren Prozess integriert und auf messbare Ergebnisse ausgelegt.',
  },
  en: {
    title: 'Sempra AI Consulting | AI Assistant for Real Estate Agents',
    description: 'Sempra builds personalized AI assistants for real estate agents — custom-built, integrated into your process, and designed for measurable results.',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return meta[locale as Locale] ?? meta.de
}

export default function LocaleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
