# Atelier Studio — Architectural Furniture Website

A Next.js App Router, TypeScript, Tailwind CSS v4, and shadcn-structured showcase for bespoke architectural furniture featuring custom-generated studio imagery, live finish-variant switching, a persistent project shortlist, a dedicated `/contact` consultation portal, an interactive AI Concierge, and direct WhatsApp integration.

## Features

- **Editorial Column Showcase** (`components/ui/editorial-column-showcase.tsx`): Interactive 4-column architectural hero with clip-path transitions, custom geometric asterisk cursor, and circular preview bubble.
- **Curated Collection & Live Finish Switching** (`components/collection-section.tsx`): Category filtering (`All`, `Seating`, `Tables`, `Dining`), live finish-variant image switching across 16 swatches, and specification inspection modal.
- **Architecture In Situ & Materiality** (`components/spaces-section.tsx`, `components/materials-section.tsx`): Interactive room compositions, tactile material pillars, 4-stage craft process, and FAQ accordion.
- **Contact & Trade Portal** (`app/contact/page.tsx`): Showroom directory, inquiry type tabs, editable shortlist attachment, and sample-box request workflow.
- **AI Concierge & WhatsApp** (`components/floating-concierge.tsx`): Floating `AI` assistant and direct WhatsApp action pre-filled with shortlisted editions.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

