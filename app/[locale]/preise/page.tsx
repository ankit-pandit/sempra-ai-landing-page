import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { isValidLocale, defaultLocale } from '@/lib/i18n'
import styles from './page.module.css'

const CONTENT = {
  de: {
    heroBadge: 'Preise',
    heroTitle: 'Transparent & fair.',
    heroAccent: 'Auf Ihr Business zugeschnitten.',
    heroSub: 'Kein Einheitspaket. Kein versteckter Kleindruck. Wir besprechen gemeinsam, was für Ihren Alltag sinnvoll ist — und finden ein Modell, das passt.',
    plans: [
      {
        name: 'Pilot',
        tag: 'Einstieg',
        price: 'Auf Anfrage',
        period: 'individuell',
        description: 'Ideal für den Einstieg. Wir bauen Ihren ersten Assistenten gemeinsam — mit persönlicher Betreuung und messbarem Ergebnis.',
        features: [
          'Persönliches Onboarding-Gespräch',
          'Individuelles Workflow-Template',
          'KI-Assistent für Bewertungsanfragen',
          'WhatsApp Business API Integration',
          'Automatische Terminbuchung',
          'Strukturierter Lead-Brief für den Makler',
          '4 Wochen aktive Betreuung & Optimierung',
        ],
        cta: 'Pilot starten',
        popular: false,
      },
      {
        name: 'Growth',
        tag: 'Empfohlen',
        price: 'Auf Anfrage',
        period: 'monatlich',
        description: 'Für Makler, die Sempra vollständig in ihren Arbeitsalltag integrieren — mit laufender Optimierung und erweiterten Workflows.',
        features: [
          'Alles aus Pilot',
          'Erweiterte Workflow-Anpassungen',
          'Follow-up & Erinnerungsautomationen',
          'Mehrere Assistenten-Flows',
          'Monatliche Optimierungs-Sessions',
          'Priorisierter Support',
          'Erweiterbar auf weitere Use Cases',
        ],
        cta: 'Jetzt starten',
        popular: true,
      },
    ],
    popularBadge: 'Empfohlen',
    note: 'Genaue Preise besprechen wir im persönlichen Gespräch — abhängig von Ihrem Nachrichtenvolumen, Ihren Anforderungen und der Komplexität Ihres Setups.',
    includedLabel: 'Immer dabei',
    includedTitle: 'Was in jedem Paket enthalten ist.',
    included: [
      { icon: '🎯', title: 'Persönliches Onboarding', desc: 'Wir verstehen Ihre Prozesse, bevor wir bauen. Das Ergebnis: ein Assistent, der wirklich zu Ihnen passt.' },
      { icon: '💬', title: 'WhatsApp Business API', desc: 'Offiziell, DSGVO-konform und zuverlässig — die sicherste Lösung für geschäftliche WhatsApp-Kommunikation.' },
      { icon: '🤝', title: 'Persönliche Betreuung', desc: 'Wir sind kein anonymer SaaS-Anbieter. Sie haben immer einen direkten Ansprechpartner.' },
      { icon: '📈', title: 'Laufende Optimierung', desc: 'Der Assistent wird besser — mit Ihrem Business. Wir optimieren fortlaufend anhand realer Gespräche.' },
    ],
    faqLabel: 'FAQ Preise',
    faqTitle: 'Fragen zu den Preisen?',
    faqItems: [
      { q: 'Gibt es eine Mindestlaufzeit?', a: 'Beim Pilot-Paket nicht. Sie testen Sempra ohne langfristige Verpflichtung. Beim Growth-Paket gibt es eine monatliche Laufzeit mit flexibler Kündigung.' },
      { q: 'Wie lange dauert das Setup?', a: 'Nach dem ersten Gespräch dauert das Setup in der Regel 1–2 Wochen. Sie sind schnell live — ohne monatelange IT-Projekte.' },
      { q: 'Was kostet der WhatsApp Business API?', a: 'Die API-Kosten sind abhängig von Nachrichtenvolumen. Wir besprechen das transparent im Erstgespräch und finden die kosteneffizienteste Lösung für Ihren Fall.' },
      { q: 'Kann ich später weitere Workflows hinzufügen?', a: 'Ja. Sempra ist modular aufgebaut. Wir starten mit dem Bewertungs-Flow und erweitern schrittweise auf weitere Anwendungsfälle — ganz nach Ihrem Bedarf.' },
    ],
    ctaLabel: 'Nächster Schritt',
    ctaTitle: 'Sprechen wir über Ihr Setup.',
    ctaText: 'In 15 Minuten zeigen wir Ihnen, was für Sie möglich ist — und was es kostet. Ohne Druck, ohne Pitch.',
    ctaBtn: 'Demo buchen →',
    ctaSub: 'Kostenlos · Unverbindlich · 15 Minuten',
  },
  en: {
    heroBadge: 'Pricing',
    heroTitle: 'Transparent & fair.',
    heroAccent: 'Tailored to your business.',
    heroSub: 'No one-size-fits-all package. No hidden fine print. We discuss together what makes sense for your daily routine — and find a model that fits.',
    plans: [
      {
        name: 'Pilot',
        tag: 'Starter',
        price: 'On Request',
        period: 'individual',
        description: 'Ideal for getting started. We build your first assistant together — with personal support and measurable results.',
        features: [
          'Personal onboarding session',
          'Custom workflow template',
          'AI assistant for valuation requests',
          'WhatsApp Business API integration',
          'Automatic appointment booking',
          'Structured lead brief for the agent',
          '4 weeks active support & optimization',
        ],
        cta: 'Start Pilot',
        popular: false,
      },
      {
        name: 'Growth',
        tag: 'Recommended',
        price: 'On Request',
        period: 'monthly',
        description: 'For agents who want to fully integrate Sempra into their daily work — with ongoing optimization and expanded workflows.',
        features: [
          'Everything from Pilot',
          'Extended workflow customizations',
          'Follow-up & reminder automations',
          'Multiple assistant flows',
          'Monthly optimization sessions',
          'Priority support',
          'Expandable to additional use cases',
        ],
        cta: 'Get Started',
        popular: true,
      },
    ],
    popularBadge: 'Recommended',
    note: 'Exact pricing is discussed in a personal conversation — depending on your message volume, requirements, and setup complexity.',
    includedLabel: 'Always Included',
    includedTitle: 'What\'s included in every package.',
    included: [
      { icon: '🎯', title: 'Personal Onboarding', desc: 'We understand your processes before we build. The result: an assistant that truly fits you.' },
      { icon: '💬', title: 'WhatsApp Business API', desc: 'Official, GDPR-compliant, and reliable — the safest solution for business WhatsApp communication.' },
      { icon: '🤝', title: 'Personal Support', desc: 'We\'re not an anonymous SaaS provider. You always have a direct contact person.' },
      { icon: '📈', title: 'Ongoing Optimization', desc: 'The assistant gets better — with your business. We continuously optimize based on real conversations.' },
    ],
    faqLabel: 'Pricing FAQ',
    faqTitle: 'Questions about pricing?',
    faqItems: [
      { q: 'Is there a minimum contract term?', a: 'Not for the Pilot package. You test Sempra without long-term commitment. The Growth package has a monthly term with flexible cancellation.' },
      { q: 'How long does setup take?', a: 'After the first meeting, setup typically takes 1-2 weeks. You\'re live quickly — no months-long IT projects.' },
      { q: 'What does the WhatsApp Business API cost?', a: 'API costs depend on message volume. We discuss this transparently in the initial meeting and find the most cost-effective solution for your case.' },
      { q: 'Can I add more workflows later?', a: 'Yes. Sempra is modular. We start with the valuation flow and gradually expand to additional use cases — according to your needs.' },
    ],
    ctaLabel: 'Next Step',
    ctaTitle: 'Let\'s talk about your setup.',
    ctaText: 'In 15 minutes we\'ll show you what\'s possible — and what it costs. No pressure, no pitch.',
    ctaBtn: 'Book a demo →',
    ctaSub: 'Free · No obligation · 15 minutes',
  },
}

export default async function PreisePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params
  const locale = isValidLocale(rawLocale) ? rawLocale : defaultLocale
  const t = locale === 'en' ? CONTENT.en : CONTENT.de

  return (
    <>
      <Navbar locale={locale} />
      <main>

        {/* HERO */}
        <section className={styles.hero}>
          <div className={styles.glow} />
          <div className="container">
            <div className="badge"><span>★</span> {t.heroBadge}</div>
            <h1 className={styles.heroTitle}>
              {t.heroTitle}<br />
              <span className="gold">{t.heroAccent}</span>
            </h1>
            <p className={styles.heroSub}>{t.heroSub}</p>
          </div>
        </section>

        {/* PRICING CARDS */}
        <section className={`section ${styles.pricing}`}>
          <div className="container">
            <div className={styles.plansGrid}>
              {t.plans.map((plan, i) => (
                <div key={i} className={`${styles.planCard} ${plan.popular ? styles.planPopular : ''}`}>
                  {plan.popular && <div className={styles.popularBadge}>{t.popularBadge}</div>}
                  <div className={styles.planTag}>{plan.tag}</div>
                  <h2 className={styles.planName}>{plan.name}</h2>
                  <div className={styles.planPrice}>{plan.price}</div>
                  <div className={styles.planPeriod}>{plan.period}</div>
                  <p className={styles.planDesc}>{plan.description}</p>
                  <div className={styles.planDivider} />
                  <ul className={styles.planFeatures}>
                    {plan.features.map((f, j) => (
                      <li key={j} className={styles.planFeature}>
                        <span className={styles.featureCheck}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href="mailto:info@sempra.ai" className={`${styles.planCta} ${plan.popular ? styles.planCtaPrimary : styles.planCtaSecondary}`}>
                    {plan.cta}
                  </a>
                </div>
              ))}
            </div>

            <p className={styles.note}>{t.note}</p>
          </div>
        </section>

        {/* WHAT'S INCLUDED */}
        <section className={`section ${styles.included}`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <div className="label">{t.includedLabel}</div>
              <h2 className={styles.sectionTitle}>{t.includedTitle}</h2>
              <div className="divider" />
            </div>
            <div className={styles.includedGrid}>
              {t.included.map((item, i) => (
                <div key={i} className={styles.includedCard}>
                  <div className={styles.includedIcon}>{item.icon}</div>
                  <h3 className={styles.includedTitle}>{item.title}</h3>
                  <p className={styles.includedDesc}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className={`section ${styles.faqSection}`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <div className="label">{t.faqLabel}</div>
              <h2 className={styles.sectionTitle}>{t.faqTitle}</h2>
              <div className="divider" />
            </div>
            <div className={styles.faqList}>
              {t.faqItems.map((item, i) => (
                <div key={i} className={styles.faqItem}>
                  <h3 className={styles.faqQ}>{item.q}</h3>
                  <p className={styles.faqA}>{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={`section ${styles.ctaSection}`}>
          <div className="container">
            <div className={styles.ctaCard}>
              <div className="label">{t.ctaLabel}</div>
              <h2 className={styles.ctaTitle}>{t.ctaTitle}</h2>
              <p className={styles.ctaText}>{t.ctaText}</p>
              <a href="mailto:info@sempra.ai" className={styles.ctaBtn}>{t.ctaBtn}</a>
              <p className={styles.ctaSub}>{t.ctaSub}</p>
            </div>
          </div>
        </section>

      </main>
      <Footer locale={locale} />
    </>
  )
}
