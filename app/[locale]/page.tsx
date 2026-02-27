import { isValidLocale, defaultLocale } from '@/lib/i18n'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppDemo from '@/components/WhatsAppDemo'
import { getContent } from './content'
import s from './page.module.css'

export const revalidate = 60

export default async function LocalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params
  const locale = isValidLocale(rawLocale) ? rawLocale : defaultLocale
  const { c, team } = getContent(locale)

  return (
    <>
      <Navbar locale={locale} />
      <main>
        {/* ===== HERO ===== */}
        <section id="hero" className={s.hero}>
          <div className={s.heroGlow} />
          <div className={s.heroInner}>
            <div className={s.heroContent}>
              <div className={s.heroBadge}>{c.hero.badge}</div>
              <h1 className={s.heroTitle}>
                {c.hero.titlePre} <span className={s.heroAccent}>Sempra</span>
              </h1>
              <p className={s.heroSub}>{c.hero.sub}</p>
              <p className={s.heroSubSmall}>{c.hero.subSmall}</p>
              <div className={s.heroActions}>
                <a href="#cta" className={s.btnPrimary}>{c.hero.btn1}</a>
                <a href="#produkt" className={s.btnSecondary}>{c.hero.btn2}</a>
              </div>
              <div className={s.heroMini}>
                {c.hero.mini.map((m, i) => (
                  <span key={i}>
                    {i > 0 && <span className={s.heroDot} />}
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Assistant preview card */}
            <div className={s.heroCard}>
              <div className={s.cardHeader}>
                <div className={s.cardDot} />
                <span className={s.cardTitle}>{c.hero.card.title}</span>
                <span className={s.cardOnline}>{c.hero.card.online}</span>
              </div>
              <div className={s.cardBody}>
                {c.hero.card.steps.map((step, i) => (
                  <div key={i} className={s.cardStep}>
                    <div className={`${s.cardIcon} ${i < 2 ? s.cardIconDone : s.cardIconActive}`}>
                      {i < 2 ? '\u2713' : '\u25CF'}
                    </div>
                    <div>
                      <div className={s.cardStepTitle}>{step.t}</div>
                      <div className={s.cardStepDesc}>{step.d}</div>
                    </div>
                  </div>
                ))}
                <div className={s.cardStats}>
                  {c.hero.card.stats.map((stat, i) => (
                    <div key={i} className={s.cardStat}>
                      <div className={s.cardStatNum}>{stat.n}</div>
                      <div className={s.cardStatLabel}>{stat.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CAPABILITIES ===== */}
        <section id="produkt" className={s.capabilities}>
          <div className="container">
            <div className={s.sectionHeader}>
              <div className="label">{c.cap.label}</div>
              <h2 className={s.sectionTitle}>{c.cap.title}</h2>
              <p className={s.sectionSub}>{c.cap.sub}</p>
            </div>

            <div className={s.capGrid}>
              {c.cap.items.map((item) => (
                <div key={item.num} className={s.capCard}>
                  <div className={s.capNum}>{item.num}</div>
                  <h3 className={s.capTitle}>{item.title}</h3>
                  <p className={s.capDesc}>{item.desc}</p>
                </div>
              ))}
            </div>

            <div className={s.capFooter}>
              <p>{c.cap.footer}</p>
            </div>
          </div>
        </section>

        {/* ===== USE CASE HIGHLIGHT ===== */}
        <section className={s.useCase}>
          <div className="container">
            <div className={s.useCaseInner}>
              <div className={s.useCaseContent}>
                <div className="label">{c.useCase.label}</div>
                <h2 className={s.sectionTitle}>{c.useCase.title}</h2>
                <p className={s.useCaseText}>{c.useCase.text}</p>
                <p className={s.useCaseHighlight}>{c.useCase.highlight}</p>
              </div>
              <div className={s.useCaseVisual}>
                {c.useCase.flow.map((step, i) => (
                  <div key={i}>
                    {i > 0 && <div className={s.flowArrow}>&darr;</div>}
                    <div className={s.flowStep}>
                      <div className={`${s.flowNum} ${i === c.useCase.flow.length - 1 ? s.flowNumActive : ''}`}>
                        {i + 1}
                      </div>
                      <span>{step}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== HOW IT WORKS ===== */}
        <section id="how" className={s.process}>
          <div className="container">
            <div className={s.sectionHeader}>
              <div className="label">{c.process.label}</div>
              <h2 className={s.sectionTitle}>{c.process.title}</h2>
            </div>

            <div className={s.stepsGrid}>
              {c.process.steps.map((step) => (
                <div key={step.num} className={s.stepCard}>
                  <div className={s.stepNum}>{step.num}</div>
                  <h3 className={s.stepTitle}>{step.title}</h3>
                  <div className={s.stepSubtitle}>{step.subtitle}</div>
                  <p className={s.stepDesc}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== DELIVERABLES ===== */}
        <section className={s.deliverables}>
          <div className="container">
            <div className={s.sectionHeaderCenter}>
              <div className="label">{c.deliverables.label}</div>
              <h2 className={s.sectionTitle}>{c.deliverables.title}</h2>
              <p className={s.sectionSub}>{c.deliverables.sub}</p>
            </div>
            <div className={s.delGrid}>
              {c.deliverables.items.map((item, i) => (
                <div key={i} className={s.delCard}>
                  <div className={s.delIcon}>&#10003;</div>
                  <p className={s.delText}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== WHATSAPP CHANNEL ===== */}
        <section className={s.whatsapp}>
          <div className="container">
            <div className={s.whatsappInner}>
              <div className={s.whatsappContent}>
                <div className={s.labelLight}>{c.wa.label}</div>
                <h2 className={s.whatsappTitle}>{c.wa.title}</h2>
                <p className={s.whatsappText} dangerouslySetInnerHTML={{ __html: c.wa.text }} />
              </div>

              {/* WhatsApp Phone Mockup */}
              <div className={s.phoneMockup}>
                <div className={s.phoneNotch} />
                <div className={s.phoneHeader}>
                  <div className={s.phoneAvatar}>S</div>
                  <div className={s.phoneHeaderText}>
                    <span className={s.phoneHeaderName}>Sempra Assistent</span>
                    <span className={s.phoneHeaderStatus}>online</span>
                  </div>
                </div>
                <div className={s.phoneChat}>
                  {c.wa.chat.map((msg, i) => (
                    <div
                      key={i}
                      className={msg.from === 'user' ? s.chatBubbleOut : s.chatBubbleIn}
                    >
                      {msg.msg}
                      <span className={s.chatTime}>
                        {`${9 + Math.floor(i / 2)}:${String(i * 3 + 10).padStart(2, '0')}`}
                      </span>
                    </div>
                  ))}
                </div>
                <div className={s.phoneInputBar}>
                  <div className={s.phoneInput}>{locale === 'en' ? 'Type a message...' : 'Nachricht schreiben...'}</div>
                  <div className={s.phoneSend}>&#9658;</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== ABOUT ===== */}
        <section id="about" className={s.about}>
          <div className="container">
            <div className={s.aboutGrid}>
              <div className={s.aboutBlock}>
                <div className="label">{c.about.b1.label}</div>
                <h2 className={s.aboutTitle}>{c.about.b1.title}</h2>
                <p className={s.aboutText}>{c.about.b1.text}</p>
              </div>
              <div className={s.aboutBlock}>
                <div className="label">{c.about.b2.label}</div>
                <h3 className={s.aboutSubtitle}>{c.about.b2.subtitle}</h3>
                <p className={s.aboutText}>{c.about.b2.text}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== VALUES ===== */}
        <section className={s.values}>
          <div className="container">
            <div className={s.sectionHeaderCenter}>
              <div className="label">{c.values.label}</div>
              <h2 className={s.sectionTitle}>{c.values.title}</h2>
              <p className={s.sectionSub}>{c.values.sub}</p>
            </div>
            <div className={s.valuesGrid}>
              {c.values.items.map((v) => (
                <div key={v.title} className={s.valueCard}>
                  <div className={s.valueLine} />
                  <h3 className={s.valueTitle}>{v.title}</h3>
                  <p className={s.valueDesc}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== TEAM ===== */}
        <section className={s.team}>
          <div className="container">
            <div className={s.sectionHeaderCenter}>
              <div className="label">{c.team.label}</div>
              <h2 className={s.sectionTitle}>{c.team.title}</h2>
              <p className={s.sectionSub}>{c.team.sub}</p>
            </div>
            <div className={s.teamGrid}>
              {team.map((m) => (
                <div key={m.initials} className={s.teamCard}>
                  <div className={s.teamAvatar}>{m.initials}</div>
                  <h3 className={s.teamName}>{m.name}</h3>
                  <div className={s.teamRole}>{m.role}</div>
                  <p className={s.teamDesc}>{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== MISSION ===== */}
        <section className={s.mission}>
          <div className="container">
            <div className={s.missionGrid}>
              <div className={s.missionBlock}>
                <div className={s.labelLight}>{c.mission.mLabel}</div>
                <p className={s.missionText}>{c.mission.mText}</p>
              </div>
              <div className={s.missionDivider} />
              <div className={s.missionBlock}>
                <div className={s.labelLight}>{c.mission.vLabel}</div>
                <p className={s.missionText}>{c.mission.vText}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className={s.faq}>
          <div className="container">
            <div className={s.sectionHeaderCenter}>
              <div className="label">{c.faq.label}</div>
              <h2 className={s.sectionTitle}>{c.faq.title}</h2>
            </div>
            <div className={s.faqList}>
              {c.faq.items.map((f, i) => (
                <details key={i} className={s.faqItem}>
                  <summary className={s.faqQ}>{f.q}</summary>
                  <p className={s.faqA}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section id="cta" className={s.cta}>
          <div className="container">
            <div className={s.ctaInner}>
              <div className={s.ctaGlow} />
              <h2 className={s.ctaTitle}>{c.cta.title}</h2>
              <p className={s.ctaText}>{c.cta.text}</p>
              <div className={s.ctaActions}>
                <a href="mailto:info@sempra.ai" className={s.ctaBtn}>{c.cta.btn}</a>
                <a href="mailto:info@sempra.ai" className={s.ctaBtnSecondary}>{c.cta.btnSec}</a>
              </div>
              <p className={s.ctaSub}>{c.cta.sub}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
      <WhatsAppDemo locale={locale} />
    </>
  )
}
