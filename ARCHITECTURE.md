# Victorize — Component Architecture

Proposed refactor from a monolithic `App.tsx` (~2200 lines) into a modular, maintainable component tree.

## Directory Structure

```
src/
├── main.tsx
├── index.css
├── App.tsx                   # Routing shell, global state providers
│
├── constants/
│   ├── brands.ts             # BRANDS array
│   ├── services.ts           # SERVICES data
│   ├── portfolio.ts          # PORTFOLIO_PROJECTS
│   ├── process.ts            # PROCESS_STEPS
│   ├── testimonials.ts       # TESTIMONIALS
│   ├── pricing.ts            # PRICING_PLANS
│   └── faq.ts                # FAQ_ITEMS
│
├── hooks/
│   ├── useMousePosition.ts
│   ├── useCalcResults.ts     # Revenue calculator logic
│   ├── useBeforeAfter.ts     # Before/after slider drag logic
│   ├── useChatbot.ts         # AI chat assistant logic
│   ├── useLenis.ts           # Lenis smooth scroll init + ref
│   ├── useScrollReveal.ts    # GSAP ScrollTrigger reveal
│   └── useScrollSpy.ts       # Nav scroll-aware state
│
├── components/
│   ├── effects/
│   │   ├── ParticleBackground.tsx
│   │   ├── CursorTrail.tsx
│   │   └── GlowingBg.tsx      # Pink/purple radial blobs + grid
│   │
│   ├── ui/
│   │   ├── GlowingCard.tsx    # Hover-effect card wrapper
│   │   ├── Badge.tsx          # Section label badges
│   │   └── SectionHeading.tsx # Reusable heading + badge
│   │
│   ├── layout/
│   │   ├── Navbar.tsx         # Desktop nav + mobile menu + nav pill
│   │   ├── Footer.tsx         # Footer grid + newsletter form
│   │   └── PageTransition.tsx # motion.div + AnimatePresence wrapper
│   │
│   ├── home/
│   │   ├── HeroSection.tsx          # Hero + wave bg + CTAs
│   │   ├── BrandsMarquee.tsx        # Infinite AI tools marquee
│   │   ├── ServicesSection.tsx      # Services bento grid
│   │   ├── ShowreelSection.tsx      # Video player simulation
│   │   ├── PortfolioSection.tsx     # Filterable portfolio + before/after
│   │   ├── BeforeAfterSlider.tsx    # Drag-to-compare widget
│   │   ├── CalculatorSection.tsx    # Revenue calculator
│   │   ├── ProcessTimeline.tsx      # Timeline
│   │   ├── TestimonialsSection.tsx  # Testimonial cards
│   │   └── FooterCta.tsx            # Big gradient CTA
│   │
│   ├── services/
│   │   └── ServicesPage.tsx         # Full services tab page
│   │
│   ├── portfolio/
│   │   └── PortfolioPage.tsx        # Full portfolio tab page
│   │
│   ├── pricing/
│   │   ├── PricingPage.tsx          # Full pricing tab page
│   │   ├── PricingToggle.tsx        # Monthly/yearly toggle
│   │   ├── PricingCard.tsx          # Individual plan card
│   │   └── PricingFaq.tsx           # FAQ accordion
│   │
│   ├── ai-tools/
│   │   └── AiToolsPage.tsx          # AI scorer tab page
│   │
│   ├── contact/
│   │   └── ContactPage.tsx          # Contact info + Calendly CTA
│   │
│   └── chatbot/
│       ├── ChatbotWidget.tsx        # Floating trigger button
│       ├── ChatWindow.tsx           # Messages panel + input
│       └── ChatMessage.tsx          # Single message bubble
```

## Component Responsibilities

### App.tsx (Shell)

```
App
├── Global providers: lenisRef, activeTab, navigateTo
├── <CursorTrail />
├── <ParticleBackground />
├── <GlowingBg />
├── <Navbar>         → props: { activeTab, navigateTo, mobileMenuOpen, setMobileMenuOpen, scrolled }
├── <main>
│   ├── <AnimatePresence>
│   │   ├── <PageTransition key="home">      → <HeroSection /> <BrandsMarquee /> ...
│   │   ├── <PageTransition key="services">  → <ServicesPage />
│   │   ├── <PageTransition key="portfolio"> → <PortfolioPage />
│   │   ├── <PageTransition key="pricing">   → <PricingPage />
│   │   ├── <PageTransition key="ai-tools">  → <AiToolsPage />
│   │   └── <PageTransition key="contact">   → <ContactPage />
│   │   └── </AnimatePresence>
│   └── </main>
├── <Footer />      → props: { navigateTo }
├── <ChatbotWidget /> → self-contained state
└── </div>
```

### State Ownership

| State                 | Owner                | Passed To                              |
|-----------------------|----------------------|----------------------------------------|
| `activeTab`           | `App`                | `Navbar`, `Footer`, all pages          |
| `navigateTo`          | `App` (useCallback)  | `Navbar`, `Footer`, `FooterCta`        |
| `mobileMenuOpen`      | `App`                | `Navbar`                               |
| `scrolled`            | `App`                | `Navbar`                               |
| `activeCategory`      | `PortfolioSection`   | (local)                                |
| `calcFollowers` etc.  | `CalculatorSection`  | (local, via `useCalcResults`)          |
| `beforeAfterOffset`   | `BeforeAfterSlider`  | (local, via `useBeforeAfter`)          |
| `isPlaying` etc.      | `ShowreelSection`    | (local)                                |
| `isChatOpen` etc.     | `ChatbotWidget`      | (local, via `useChatbot`)              |
| `pricingCycle`        | `PricingPage`        | `PricingToggle`, `PricingCard`         |
| `openFaq`             | `PricingFaq`         | (local)                                |
| `newsletterSubmitted` | `Footer`             | (local)                                |
| `lenisRef`            | `App` (useLenis)     | `navigateTo` scroll-to-top             |

### Data Flow

```
Constants (*.ts) ————> Component props (static data)
                          │
Custom hooks ———————————> Component internal state (useState, useMemo, useCallback)
                          │
App shell state —————————> Child props (activeTab, navigateTo)
```

## Migration Strategy

1. **Extract constants** → `src/constants/*.ts` (pure data, no dependencies)
2. **Extract custom hooks** → `src/hooks/*.ts` (move useEffect/useMemo logic)
3. **Extract leaf components** → `components/ui/`, `components/effects/`
4. **Extract layout** → `Navbar.tsx`, `Footer.tsx`, `PageTransition.tsx`
5. **Extract page sections** → `home/*`, `services/*`, `pricing/*`, etc.
6. **Reduce App.tsx** → import and compose page components, keep only top-level state
