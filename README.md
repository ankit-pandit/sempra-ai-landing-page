# Sempra AI — Landing Page

A multilingual B2B SaaS landing page for **Sempra AI Consulting**, a company that builds custom AI assistants for real estate agents in German-speaking markets.

## Tech Stack

- **Framework:** Next.js 15 (App Router, ISR)
- **Language:** TypeScript 5 (strict mode)
- **Styling:** CSS Modules + Global CSS custom properties
- **i18n:** Custom implementation — German (`de`) and English (`en`)
- **Package Manager:** Yarn

## Project Structure

```
sempra-ai-landing-page/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Redirects to /de
│   └── [locale]/
│       ├── layout.tsx      # Locale layout
│       ├── page.tsx        # Main landing page
│       ├── content.ts      # All multilingual copy
│       ├── preise/         # Pricing page (/de/preise, /en/preise)
│       └── uber-uns/       # About Us page (/de/uber-uns, /en/uber-uns)
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── LocaleSwitcher.tsx
│   └── WhatsAppDemo.tsx    # Animated WhatsApp conversation demo
├── lib/
│   └── i18n.ts             # Locale types and validators
├── middleware.ts           # Locale detection and routing
└── public/
    └── logo.svg
```

## Getting Started

### Prerequisites

- Node.js 18+
- Yarn

### Install dependencies

```bash
yarn install
```

### Run development server

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/de` by default.

### Build for production

```bash
yarn build
yarn start
```

### Lint

```bash
yarn lint
```

## Localization

All page content lives in [app/[locale]/content.ts](app/[locale]/content.ts) as typed TypeScript objects keyed by locale (`de` | `en`).

Supported locales:
| Locale | Language | Base path |
|--------|----------|-----------|
| `de`   | German   | `/de`     |
| `en`   | English  | `/en`     |

The middleware in [middleware.ts](middleware.ts) handles locale detection and routing.

## Pages

| Route | Description |
|-------|-------------|
| `/de` or `/en` | Main landing page (hero, use cases, how it works, team, FAQ, CTA) |
| `/de/preise` or `/en/preise` | Pricing plans |
| `/de/uber-uns` or `/en/uber-uns` | About Us / Team |

## Contact

**Email:** info@sempra.ai
