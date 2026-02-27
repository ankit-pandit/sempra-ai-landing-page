export type PageContent = {
  nav: { product: string; about: string; cta: string }
  hero: {
    badge: string; titlePre: string; sub: string; subSmall: string
    btn1: string; btn2: string; mini: string[]
    card: { title: string; online: string; steps: { t: string; d: string }[]; stats: { n: string; l: string }[] }
  }
  cap: {
    label: string; title: string; sub: string
    items: { num: string; title: string; desc: string }[]
    footer: string
  }
  useCase: {
    label: string; title: string; text: string; highlight: string
    flow: string[]
  }
  process: {
    label: string; title: string
    steps: { num: string; title: string; subtitle: string; desc: string }[]
  }
  deliverables: {
    label: string; title: string; sub: string
    items: string[]
  }
  wa: { label: string; title: string; text: string; chat: { from: 'user' | 'bot'; msg: string }[] }
  about: {
    b1: { label: string; title: string; text: string }
    b2: { label: string; subtitle: string; text: string }
  }
  values: {
    label: string; title: string; sub: string
    items: { title: string; desc: string }[]
  }
  team: { label: string; title: string; sub: string }
  mission: { mLabel: string; mText: string; vLabel: string; vText: string }
  faq: { label: string; title: string; items: { q: string; a: string }[] }
  cta: { title: string; text: string; btn: string; btnSec: string; sub: string }
}

const DE: PageContent = {
  nav: { product: 'Unser Produkt', about: 'Über uns', cta: 'Strategiegespräch buchen' },
  hero: {
    badge: 'KI-Assistent für Immobilienmakler',
    titlePre: 'Willkommen bei',
    sub: 'Wir entwickeln einen personalisierten Assistenten, der Ihre Abläufe versteht und Routineaufgaben zuverlässig übernimmt — damit Ihr Team sich auf das Wichtige konzentrieren kann.',
    subSmall: 'Kein Bot, sondern eine hilfreiche Hand, ganz auf Ihr System angepasst. Wir passen Tonalität, Regeln, Prioritäten und Übergaben an Ihrer Vorgehensweise an. Der Assistent arbeitet so, wie Sie arbeiten — nur schneller, effektiver und rund um die Uhr.',
    btn1: 'Strategiegespräch buchen', btn2: 'Anwendungsfälle ansehen',
    mini: ['Individuell gebaut', 'In Ihren Prozess integriert', 'Vom Handy aus steuerbar'],
    card: {
      title: 'Sempra Assistent', online: 'Online',
      steps: [
        { t: 'Anfrage erkannt', d: 'Bewertungsanfrage — 3-Zi, München' },
        { t: 'Daten erfasst', d: 'Größe, Lage, Motivation, Zeitplan' },
        { t: 'Termin gebucht', d: 'Di. 10:00 — Bestätigung gesendet' },
      ],
      stats: [
        { n: '< 2 Min', l: 'Antwortzeit' },
        { n: '24/7', l: 'Verfügbar' },
        { n: '85%', l: 'Conversion' },
      ],
    },
  },
  cap: {
    label: 'Anwendungsfälle',
    title: 'Was kann der Sempra Assistent alles für Sie erledigen?',
    sub: 'Der Assistent passt sich flexibel in Ihre Systeme an und integriert sich in Ihr CRM. In unserem Strategiegespräch identifizieren wir gemeinsam, wie wir Ihnen am besten helfen können. Damit gewährleisten wir eine auf Ihre Bedürfnisse maßgeschneiderte Lösung.',
    items: [
      { num: '01', title: 'Anfragen managen', desc: 'Sofort reagieren, sauber erfassen — rund um die Uhr, ohne dass Ihr Team aktiv sein muss.' },
      { num: '02', title: 'Priorisieren & zusammenfassen', desc: 'Fokus auf das Wichtige: der Assistent filtert, sortiert und liefert Ihnen nur das, was zählt.' },
      { num: '03', title: 'Termine koordinieren', desc: 'Vorschläge, Buchung, Erinnerungen — der Assistent organisiert den kompletten Terminprozess.' },
      { num: '04', title: 'Nachrichten erstellen', desc: 'Antworten, Follow-ups, Bestätigungen — professionell formuliert, in Ihrer Tonalität.' },
      { num: '05', title: 'Übergabe an Menschen', desc: 'Wenn es entscheidend wird, übergibt der Assistent strukturiert — mit allen relevanten Informationen.' },
    ],
    footer: 'Ihr Assistent liefert Struktur: Anfragen sind erfasst, nächste Schritte geplant, Termine organisiert — und Ihr Team weiß immer, was als Nächstes zählt.',
  },
  useCase: {
    label: 'Stärkster Anwendungsfall',
    title: 'Anfragen, die schnell zu Terminen werden sollen.',
    text: 'Der Assistent kann Interessenten strukturiert durch den ersten Prozess führen, Informationen sammeln und den nächsten Schritt automatisch organisieren — ohne dass Ihr Team hinterherlaufen muss.',
    highlight: 'Ideal für Bewertungs- und Verkäuferanfragen, bei denen Geschwindigkeit entscheidet.',
    flow: ['Anfrage eingeht', 'Daten erfasst', 'Lead qualifiziert', 'Termin gebucht'],
  },
  process: {
    label: 'So entsteht der Assistent',
    title: 'Von 0 auf live — klar strukturiert.',
    steps: [
      { num: '01', title: 'Verstehen', subtitle: 'Ziele, Prozess, Ton, Regeln', desc: 'Im Gespräch klären wir Ihre Ziele, Schmerzpunkte, typische Anfragen und Ihren perfekten Ablauf. Das ist die Grundlage, damit der Assistent nützlich ist — nicht nur "nett".' },
      { num: '02', title: 'Konstruieren', subtitle: 'Workflow, Vorlagen, Übergaben', desc: 'Sie erhalten einen klaren, maßgeschneiderten Workflow: Fragenlogik, Vorlagen, Prioritäten, Übergaben und die wichtigsten Automationen — genau auf Ihren Alltag zugeschnitten.' },
      { num: '03', title: 'Optimieren', subtitle: 'Ständig verbessern anhand Ergebnisse', desc: 'Nach dem Go-Live betreuen wir aktiv weiter: wir verbessern Formulierungen, Abläufe und Übergabepunkte anhand realer Nutzung — bis der Assistent maximal effizient läuft.' },
    ],
  },
  deliverables: {
    label: 'Was Sie bekommen',
    title: 'Am Ende steht weniger Aufwand — und ein sauberer Prozess.',
    sub: 'Ihr Assistent liefert Struktur: Anfragen sind erfasst, nächste Schritte geplant, Termine organisiert — und Ihr Team weiß immer, was als Nächstes zählt.',
    items: [
      'Ein persönliches Workflow-Template nach dem Meeting (als Grundlage Ihres Assistenten)',
      'Einen KI-Assistenten in Ihrer Tonalität, mit Ihren Regeln und Prioritäten',
      'Automatisierte Abläufe für Anfragen, Priorisierung, Termine und Follow-ups',
      'Saubere Übergabe an Ihr Team, wenn es entscheidend wird',
      'Laufende Betreuung, damit der Assistent mit Ihrem Business besser wird',
    ],
  },
  wa: {
    label: 'WhatsApp Business API', title: 'Ein Kanal. Kein Tool-Chaos.',
    text: 'Weil alles über einen Kanal läuft, den Kunden ohnehin nutzen — <strong>WhatsApp</strong> — funktioniert es einfach. Kein App-Download, kein Reibungsverlust, keine neuen Gewohnheiten.',
    chat: [
      { from: 'user', msg: 'Hallo, ich möchte meine Wohnung bewerten lassen.' },
      { from: 'bot', msg: 'Gerne! Können Sie mir die Adresse und ungefähre Größe nennen?' },
      { from: 'user', msg: '3-Zimmer, 85m², München-Schwabing' },
      { from: 'bot', msg: 'Perfekt! Wie wäre Dienstag um 10:00 für die Bewertung?' },
      { from: 'user', msg: 'Ja, passt!' },
      { from: 'bot', msg: 'Termin bestätigt! Sie erhalten eine Bestätigung per WhatsApp. Vielen Dank!' },
    ],
  },
  about: {
    b1: { label: 'Warum Sempra', title: 'Keine Standard-Chatbots. Strukturierte Automatisierung.', text: 'Wir entwickeln keine Standard-Chatbots. Wir bauen strukturierte Automatisierungssysteme für Immobilienmakler, die ihre Prozesse skalieren wollen.' },
    b2: { label: 'Unser Ansatz', subtitle: 'Analyse vor Entwicklung.', text: 'Bevor wir etwas bauen, analysieren wir Ihren Ablauf. Wir verstehen, wie Anfragen entstehen, wie Termine koordiniert werden und wo Zeit verloren geht. Erst danach entwickeln wir einen Assistenten, der exakt in diesen Ablauf passt.' },
  },
  values: {
    label: 'Unsere Werte', title: 'Struktur statt Hype.',
    sub: 'Wir glauben an saubere Prozesse statt kurzfristiger Lösungen. Wir denken proaktiv, handeln lösungsorientiert und bauen Systeme, die langfristig funktionieren.',
    items: [
      { title: 'Struktur', desc: 'Saubere Prozesse statt kurzfristiger Lösungen.' },
      { title: 'Kommunikation', desc: 'Klare, offene und proaktive Kommunikation.' },
      { title: 'Technik', desc: 'Technisches Verständnis und moderne KI-Expertise.' },
      { title: 'Ergebnisse', desc: 'Messbare Resultate, die langfristig funktionieren.' },
    ],
  },
  team: { label: 'Das Team', title: 'Jung, hungrig, fokussiert.', sub: 'Ein Team aus ehemaligen Studenten, die eine Lücke in der Immobilienbranche sehen und aus ihrem Interesse an KI und Automatisierung dieses Projekt gestartet haben.' },
  mission: {
    mLabel: 'Mission', mText: 'Wir helfen Immobilienmaklern, ihre Bewertungsprozesse effizienter, schneller und planbarer zu gestalten.',
    vLabel: 'Vision', vText: 'Ein Markt, in dem Verkäufer-Anfragen strukturiert, datenbasiert und ohne Reibungsverlust verarbeitet werden.',
  },
  faq: {
    label: 'Häufige Fragen', title: 'Haben Sie Fragen?',
    items: [
      { q: 'Wie schnell ist der Assistent live?', a: 'Nach unserem ersten Gespräch und der Erstellung Ihres persönlichen Templates dauert das Setup in der Regel 1–2 Wochen. Danach ist Ihr Assistent sofort einsatzbereit — 24/7.' },
      { q: 'Brauche ich technisches Know-how?', a: 'Nein. Wir kümmern uns um alles Technische: Setup, Integration und laufende Betreuung. Sie müssen nichts installieren oder konfigurieren.' },
      { q: 'Kann der Assistent meinen persönlichen Stil übernehmen?', a: 'Ja — das ist unser Kernansatz. Wir passen Tonalität, Sprache, Regeln und Prioritäten exakt an Ihre Arbeitsweise an.' },
      { q: 'Was passiert bei komplexen Anfragen?', a: 'Der Assistent erkennt, wann eine menschliche Antwort notwendig ist, und übergibt strukturiert an Sie — mit allen gesammelten Informationen.' },
      { q: 'Ist WhatsApp DSGVO-konform?', a: 'Ja. Wir nutzen den offiziellen WhatsApp Business API, der vollständig DSGVO-konform ist. Datenschutz ist von Anfang an eingebaut.' },
      { q: 'Funktioniert das auch für andere Anfragen?', a: 'Wir starten mit dem Bewertungs-Flow, weil er den größten Mehrwert liefert. Anschließend erweitern wir schrittweise auf weitere Workflows.' },
    ],
  },
  cta: {
    title: 'Wir würden Sie gerne kennenlernen!',
    text: 'Buchen Sie Ihr kostenloses Strategiegespräch mit uns! Gerne analysieren wir gemeinsam Ihre Situation und leiten ab, inwiefern unser KI-System Ihnen dabei hilft, Ihre Prozesse zu optimieren und automatisieren.',
    btn: 'Strategiegespräch buchen', btnSec: 'info@sempra.ai', sub: 'Kostenlos · Unverbindlich · 15 Minuten',
  },
}

const EN: PageContent = {
  nav: { product: 'Our Product', about: 'About Us', cta: 'Book a Strategy Session' },
  hero: {
    badge: 'AI Assistant for Real Estate Agents',
    titlePre: 'Welcome to',
    sub: 'We develop a personalized assistant that understands your processes and reliably handles routine tasks — so your team can focus on what matters.',
    subSmall: 'Not a bot, but a helping hand, fully tailored to your system. We adapt tone, rules, priorities, and handoffs to your approach. The assistant works the way you work — only faster, more effectively, and around the clock.',
    btn1: 'Book a Strategy Session', btn2: 'View Use Cases',
    mini: ['Custom built', 'Integrated into your process', 'Controllable from your phone'],
    card: {
      title: 'Sempra Assistant', online: 'Online',
      steps: [
        { t: 'Request recognized', d: 'Valuation request — 3-room, Munich' },
        { t: 'Data collected', d: 'Size, location, motivation, timeline' },
        { t: 'Appointment booked', d: 'Tue. 10:00 — Confirmation sent' },
      ],
      stats: [
        { n: '< 2 min', l: 'Response' },
        { n: '24/7', l: 'Available' },
        { n: '85%', l: 'Conversion' },
      ],
    },
  },
  cap: {
    label: 'Use Cases',
    title: 'What can the Sempra Assistant do for you — across the board?',
    sub: 'The assistant adapts flexibly to your systems and integrates into your CRM. In our strategy session, we identify together how we can best help you. This ensures a solution tailored precisely to your needs.',
    items: [
      { num: '01', title: 'Manage inquiries', desc: 'Respond instantly, capture cleanly — around the clock, without your team needing to be active.' },
      { num: '02', title: 'Prioritize & summarize', desc: 'Focus on what matters: the assistant filters, sorts, and delivers only what counts.' },
      { num: '03', title: 'Coordinate appointments', desc: 'Suggestions, booking, reminders — the assistant organizes the complete scheduling process.' },
      { num: '04', title: 'Create messages', desc: 'Replies, follow-ups, confirmations — professionally formulated, in your tone of voice.' },
      { num: '05', title: 'Handover to you', desc: 'When it matters most, the assistant handover structured — with all relevant information.' },
    ],
    footer: 'Your assistant delivers structure: inquiries are captured, next steps planned, appointments organized — and your team always knows what counts next.',
  },
  useCase: {
    label: 'Strongest Use Case',
    title: 'Inquiries that need to become appointments fast.',
    text: 'The assistant guides prospects through the initial process in a structured way, collects information, and automatically organizes the next step — without your team having to chase.',
    highlight: 'Ideal for valuation and seller inquiries where speed decides.',
    flow: ['Inquiry received', 'Data captured', 'Lead qualified', 'Appointment booked'],
  },
  process: {
    label: 'How the Assistant is Built',
    title: 'From 0 to live — clearly structured.',
    steps: [
      { num: '01', title: 'Understand', subtitle: 'Goals, process, tone, rules', desc: 'In our conversation, we clarify your goals, pain points, typical inquiries, and your ideal workflow. This is the foundation for an assistant that\'s useful — not just "nice".' },
      { num: '02', title: 'Build', subtitle: 'Workflow, templates, handoffs', desc: 'You receive a clear, custom workflow: question logic, templates, priorities, handoffs, and the most important automations — tailored exactly to your daily routine.' },
      { num: '03', title: 'Optimize', subtitle: 'Continuously improve based on results', desc: 'After go-live, we actively continue support: we improve formulations, workflows, and handoff points based on real usage — until the assistant runs at maximum efficiency.' },
    ],
  },
  deliverables: {
    label: 'What You Get',
    title: 'Less effort at the end — and a clean process.',
    sub: 'Your assistant delivers structure: inquiries are captured, next steps planned, appointments organized — and your team always knows what counts next.',
    items: [
      'A personal workflow template after the meeting (as the foundation of your assistant)',
      'An AI assistant in your tone, with your rules and priorities',
      'Automated workflows for inquiries, prioritization, appointments, and follow-ups',
      'Clean handoff to your team when it matters most',
      'Ongoing support so the assistant improves with your business',
    ],
  },
  wa: {
    label: 'WhatsApp Business API', title: 'One channel. No tool chaos.',
    text: 'Because everything runs through one channel that customers already use — <strong>WhatsApp</strong> — it just works. No app download, no friction, no new habits.',
    chat: [
      { from: 'user', msg: 'Hi, I\'d like to get my apartment valued.' },
      { from: 'bot', msg: 'Of course! Can you tell me the address and approximate size?' },
      { from: 'user', msg: '3 rooms, 85m², Munich-Schwabing' },
      { from: 'bot', msg: 'Great! How about Tuesday at 10:00 for the valuation?' },
      { from: 'user', msg: 'Yes, works!' },
      { from: 'bot', msg: 'Appointment confirmed! You\'ll receive a confirmation via WhatsApp. Thank you!' },
    ],
  },
  about: {
    b1: { label: 'Why Sempra', title: 'No standard chatbots. Structured automation.', text: 'We don\'t build standard chatbots. We build structured automation systems for real estate agents who want to scale their processes.' },
    b2: { label: 'Our Approach', subtitle: 'Analysis before development.', text: 'Before we build anything, we analyze your workflow. We understand how inquiries arise, how appointments are coordinated, and where time is lost. Only then do we develop an assistant that fits exactly into this workflow.' },
  },
  values: {
    label: 'Our Values', title: 'Structure over hype.',
    sub: 'We believe in clean processes over short-term solutions. We think proactively, act solution-oriented, and build systems that work long-term.',
    items: [
      { title: 'Structure', desc: 'Clean processes over short-term solutions.' },
      { title: 'Communication', desc: 'Clear, open, and proactive communication.' },
      { title: 'Technology', desc: 'Technical understanding and modern AI expertise.' },
      { title: 'Results', desc: 'Measurable outcomes that work long-term.' },
    ],
  },
  team: { label: 'The Team', title: 'Young, hungry, focused.', sub: 'A team of former students who see a gap in the real estate industry and started this project from their interest in AI and automation.' },
  mission: {
    mLabel: 'Mission', mText: 'We help real estate agents make their valuation processes more efficient, faster, and more predictable.',
    vLabel: 'Vision', vText: 'A market where seller inquiries are processed in a structured, data-driven way without friction.',
  },
  faq: {
    label: 'FAQ', title: 'Have questions?',
    items: [
      { q: 'How quickly is the assistant live?', a: 'After our first meeting and creation of your personal template, setup typically takes 1-2 weeks. After that, your assistant is immediately ready — 24/7.' },
      { q: 'Do I need technical know-how?', a: 'No. We handle everything technical: setup, integration, and ongoing support. You don\'t need to install or configure anything.' },
      { q: 'Can the assistant adopt my personal style?', a: 'Yes — that\'s our core approach. We tailor tone, language, rules, and priorities exactly to your way of working.' },
      { q: 'What happens with complex inquiries?', a: 'The assistant recognizes when a human response is needed and hands off structured — with all collected information.' },
      { q: 'Is WhatsApp GDPR compliant?', a: 'Yes. We use the official WhatsApp Business API, which is fully GDPR compliant. Data protection is built in from the start.' },
      { q: 'Does it work for other inquiries too?', a: 'We start with the valuation flow because it delivers the most value. Afterwards, we gradually expand to other workflows.' },
    ],
  },
  cta: {
    title: 'We\'d love to get to know you!',
    text: 'Book your free strategy session with us! We\'ll analyze your situation together and determine how our AI system can help optimize and automate your processes.',
    btn: 'Book a Strategy Session', btnSec: 'info@sempra.ai', sub: 'Free · No obligation · 15 minutes',
  },
}

const TEAM = [
  { initials: 'MM', name: 'Marco Müller', role: { de: 'Gründer & Strategie', en: 'Founder & Strategy' }, desc: { de: 'Immobilienwirtschaft, Marktanalyse, strategische Planung.', en: 'Real estate, market analysis, strategic planning.' } },
  { initials: 'JS', name: 'Jonas Schmidt', role: { de: 'KI & Technik', en: 'AI & Technology' }, desc: { de: 'KI-Entwicklung, Automatisierung, Systemintegration.', en: 'AI development, automation, system integration.' } },
  { initials: 'TW', name: 'Timo Weber', role: { de: 'Immobilien & Kunden', en: 'Real Estate & Clients' }, desc: { de: 'Kundenbeziehungen, Branchenwissen, Projektmanagement.', en: 'Client relations, industry expertise, project management.' } },
]

export function getContent(locale: string) {
  const c = locale === 'en' ? EN : DE
  const l = locale === 'en' ? 'en' : 'de'
  const team = TEAM.map(m => ({ ...m, role: m.role[l], desc: m.desc[l] }))
  return { c, team }
}
