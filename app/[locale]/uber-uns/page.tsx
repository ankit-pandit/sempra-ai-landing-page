import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { isValidLocale, defaultLocale } from '@/lib/i18n'
import styles from './page.module.css'

const CONTENT = {
  de: {
    heroBadge: 'Über uns',
    heroTitle: 'Aus einer Idee',
    heroAccent: 'wurde Leidenschaft.',
    heroSub: 'Wir sind ein junges Team aus ehemaligen Studenten mit einer gemeinsamen Beobachtung: Immobilienmakler verlieren täglich wertvolle Leads — nicht wegen mangelnder Kompetenz, sondern wegen fehlender Systeme. Das wollten wir ändern.',
    storyLabel: 'Unser Antrieb',
    storyTitle: 'Wir haben die Lücke gesehen — und sie geschlossen.',
    storyTexts: [
      'Unsere Leidenschaft verbindet Immobilien, Automatisierung, KI und Marktforschung. Was uns eint: das Interesse daran, wie Technologie echte Arbeit erleichtern kann — nicht ersetzen.',
      'Als wir feststellten, dass Immobilienmakler täglich Bewertungsanfragen verlieren, weil der Erstkontakt zu langsam, zu chaotisch und zu manuell ist, war die Frage nicht ob — sondern wie schnell wir eine Lösung bauen können.',
      'Sempra ist das Ergebnis: ein WhatsApp-basierter KI-Assistent, der den ersten und kritischsten Schritt im Verkäufer-Prozess automatisiert — vollständig, professionell und in Ihrem Namen.',
    ],
    missionLabel: 'Mission',
    missionText: 'Die tägliche Arbeit von Immobilienmaklern vereinfachen — KI als Werkzeug, nicht als Ersatz. Klares Ziel: Zeit sparen, Termine gewinnen, Kunden begeistern.',
    visionLabel: 'Vision',
    visionText: 'International anerkanntes Unternehmen, das weltweit Immobilienmaklern und ihren Kunden den Prozess eines Immobilienkaufs und -verkaufs vereinfacht.',
    valuesLabel: 'Dafür stehen wir',
    valuesTitle: 'Unsere Werte',
    values: [
      { icon: '🎯', title: 'Kompetenz', desc: 'Wir liefern, was wir versprechen — mit technischer Tiefe und echtem Verständnis für Immobilienprozesse.' },
      { icon: '💡', title: 'Proaktives Denken', desc: 'Wir warten nicht darauf, dass Probleme entstehen. Wir antizipieren und gestalten aktiv die beste Lösung.' },
      { icon: '🤝', title: 'Offene Kommunikation', desc: 'Transparenz ist die Grundlage jeder guten Partnerschaft. Kein Fachjargon, keine versteckten Überraschungen.' },
      { icon: '🚀', title: 'Hunger nach Ergebnissen', desc: 'Wir sind erst zufrieden, wenn Sie es sind. Messbare Ergebnisse — nicht schöne Präsentationen — sind unser Maßstab.' },
    ],
    teamLabel: 'Das Team',
    teamTitle: 'Jung, hungry, fokussiert.',
    teamSub: 'Wir sind ehemalige Studenten, die eine Lücke in der Branche erkannt haben — und entschieden haben, sie zu schließen. Kein großes Büro, kein aufgeblähtes Team. Nur echte Arbeit und echte Ergebnisse.',
    team: [
      { name: 'Marco Müller', role: 'Gründer & Strategie', initials: 'MM', desc: 'Kombination aus Immobilienleidenschaft und technischem Know-how. Hat den Bedarf für Sempra aus erster Hand erlebt.' },
      { name: 'Jonas Schmidt', role: 'KI & Automatisierung', initials: 'JS', desc: 'Spezialisiert auf Conversational AI und Workflow-Automatisierung. Baut die Systeme, die wirklich funktionieren.' },
      { name: 'Timo Weber', role: 'Produkt & Prozesse', initials: 'TW', desc: 'Denkt in Prozessen und Systemen. Sorgt dafür, dass der Assistent nicht nur läuft, sondern wirklich nützlich ist.' },
    ],
    ctaLabel: 'Wollen Sie uns kennenlernen?',
    ctaTitle: 'Sprechen wir — ohne Pitch.',
    ctaText: 'Ein kurzes Gespräch reicht, um zu sehen, ob Sempra zu Ihrem Alltag passt. Kein Druck, keine Verpflichtung.',
    ctaBtn: 'Demo buchen →',
  },
  en: {
    heroBadge: 'About Us',
    heroTitle: 'From an idea',
    heroAccent: 'grew passion.',
    heroSub: 'We are a young team of former students with a shared observation: real estate agents lose valuable leads every day — not due to lack of competence, but due to missing systems. We wanted to change that.',
    storyLabel: 'Our Drive',
    storyTitle: 'We saw the gap — and closed it.',
    storyTexts: [
      'Our passion connects real estate, automation, AI, and market research. What unites us: the interest in how technology can make real work easier — not replace it.',
      'When we realized that real estate agents lose valuation requests daily because initial contact is too slow, too chaotic, and too manual, the question was not if — but how fast we could build a solution.',
      'Sempra is the result: a WhatsApp-based AI assistant that automates the first and most critical step in the seller process — completely, professionally, and in your name.',
    ],
    missionLabel: 'Mission',
    missionText: 'Simplify the daily work of real estate agents — AI as a tool, not a replacement. Clear goal: save time, win appointments, delight clients.',
    visionLabel: 'Vision',
    visionText: 'An internationally recognized company that simplifies the process of buying and selling real estate for agents and their clients worldwide.',
    valuesLabel: 'What We Stand For',
    valuesTitle: 'Our Values',
    values: [
      { icon: '🎯', title: 'Competence', desc: 'We deliver what we promise — with technical depth and genuine understanding of real estate processes.' },
      { icon: '💡', title: 'Proactive Thinking', desc: 'We don\'t wait for problems to arise. We anticipate and actively create the best solution.' },
      { icon: '🤝', title: 'Open Communication', desc: 'Transparency is the foundation of every good partnership. No jargon, no hidden surprises.' },
      { icon: '🚀', title: 'Hunger for Results', desc: 'We\'re not satisfied until you are. Measurable results — not pretty presentations — are our benchmark.' },
    ],
    teamLabel: 'The Team',
    teamTitle: 'Young, hungry, focused.',
    teamSub: 'We are former students who recognized a gap in the industry — and decided to close it. No big office, no bloated team. Just real work and real results.',
    team: [
      { name: 'Marco Müller', role: 'Founder & Strategy', initials: 'MM', desc: 'A combination of real estate passion and technical know-how. Experienced the need for Sempra firsthand.' },
      { name: 'Jonas Schmidt', role: 'AI & Automation', initials: 'JS', desc: 'Specialized in conversational AI and workflow automation. Builds the systems that actually work.' },
      { name: 'Timo Weber', role: 'Product & Processes', initials: 'TW', desc: 'Thinks in processes and systems. Ensures the assistant doesn\'t just run, but is truly useful.' },
    ],
    ctaLabel: 'Want to get to know us?',
    ctaTitle: 'Let\'s talk — no pitch.',
    ctaText: 'A short conversation is enough to see if Sempra fits your daily routine. No pressure, no obligation.',
    ctaBtn: 'Book a demo →',
  },
}

export default async function UberUnsPage({ params }: { params: Promise<{ locale: string }> }) {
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
              {t.heroTitle}<br /><span className="gold">{t.heroAccent}</span>
            </h1>
            <p className={styles.heroSub}>{t.heroSub}</p>
          </div>
        </section>

        {/* STORY */}
        <section className={`section ${styles.story}`}>
          <div className="container">
            <div className={styles.storyGrid}>
              <div>
                <div className="label">{t.storyLabel}</div>
                <h2 className={styles.storyTitle}>{t.storyTitle}</h2>
                <div className="divider" />
                {t.storyTexts.map((text, i) => (
                  <p key={i} className={styles.storyText}>{text}</p>
                ))}
              </div>
              <div className={styles.missionCard}>
                <div className={styles.missionSection}>
                  <div className={styles.missionLabel}>{t.missionLabel}</div>
                  <p className={styles.missionText}>{t.missionText}</p>
                </div>
                <div className={styles.missionDivider} />
                <div className={styles.missionSection}>
                  <div className={styles.missionLabel}>{t.visionLabel}</div>
                  <p className={styles.missionText}>{t.visionText}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className={`section ${styles.values}`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <div className="label">{t.valuesLabel}</div>
              <h2 className={styles.sectionTitle}>{t.valuesTitle}</h2>
              <div className="divider" />
            </div>
            <div className={styles.valuesGrid}>
              {t.values.map((v, i) => (
                <div key={i} className={styles.valueCard}>
                  <div className={styles.valueIcon}>{v.icon}</div>
                  <h3 className={styles.valueTitle}>{v.title}</h3>
                  <p className={styles.valueDesc}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section className={`section ${styles.team}`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <div className="label">{t.teamLabel}</div>
              <h2 className={styles.sectionTitle}>{t.teamTitle}</h2>
              <div className="divider" />
              <p className={styles.sectionSub}>{t.teamSub}</p>
            </div>
            <div className={styles.teamGrid}>
              {t.team.map((m, i) => (
                <div key={i} className={styles.teamCard}>
                  <div className={styles.teamAvatar}>{m.initials}</div>
                  <h3 className={styles.teamName}>{m.name}</h3>
                  <div className={styles.teamRole}>{m.role}</div>
                  <p className={styles.teamDesc}>{m.desc}</p>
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
            </div>
          </div>
        </section>

      </main>
      <Footer locale={locale} />
    </>
  )
}
