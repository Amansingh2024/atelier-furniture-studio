'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import {
  EditorialColumnShowcase,
  DEFAULT_SHOWCASE_SECTIONS,
} from '@/components/ui/editorial-column-showcase';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { CollectionSection } from '@/components/collection-section';
import { SpacesSection } from '@/components/spaces-section';
import { MaterialsSection } from '@/components/materials-section';
import { ProcessFaqSection } from '@/components/process-faq-section';
import { AtelierInquirySection } from '@/components/atelier-inquiry-section';
import { useShortlist } from '@/components/shortlist-provider';
import { cn } from '@/lib/utils';

const ATELIER_METRICS = [
  { value: '100% FSC', label: 'European & Oregon Hardwoods' },
  { value: '42 hrs', label: 'Hand-Joinery Per Chair' },
  { value: '03', label: 'Global Galleries · Milan · Kyoto · NY' },
  { value: '25 Yr', label: 'Structural Joinery Guarantee' },
];

export function FormeraExperience() {
  const [activeShowcaseId, setActiveShowcaseId] = React.useState<string | null>(null);
  const { darkMode } = useShortlist();

  return (
    <div className="min-h-screen bg-[#faf9f6] text-zinc-950 transition-colors duration-300 dark:bg-[#0c0c0b] dark:text-zinc-50">
      <SiteHeader onBrandClick={() => setActiveShowcaseId(null)} />

      <main>
        {/* Hero Stage: Integrated EditorialColumnShowcase */}
        <section id="showcase" className="mx-auto max-w-7xl px-4 pt-6 md:px-10 md:pt-8">
          <EditorialColumnShowcase
            brandName="Atelier"
            taglineTop="Where Form"
            taglineBottom="Meets Quiet Craft"
            headlineTop="SCULPTING COMFORT"
            headlineBottom="WITH EVERY CURVE"
            ctaLabel="EXPLORE COLLECTION"
            scrollHintLabel="Next chapter"
            activeId={activeShowcaseId}
            onActiveChange={setActiveShowcaseId}
            showCustomCursor={true}
            theme={darkMode ? 'dark' : 'light'}
            className="border border-zinc-200 shadow-[0_24px_60px_-28px_rgba(20,20,19,0.18)] dark:border-zinc-800"
          />

          {/* Chapter Index & Scroll Anchor Strip */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-5 text-xs dark:border-zinc-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                Chapters:
              </span>
              {DEFAULT_SHOWCASE_SECTIONS.map((sec, idx) => {
                const isSelected = activeShowcaseId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() =>
                      setActiveShowcaseId(isSelected ? null : sec.id)
                    }
                    className={cn(
                      'rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.13em] transition-colors',
                      isSelected
                        ? 'border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                        : 'border-zinc-300 text-zinc-600 hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-200'
                    )}
                  >
                    0{idx + 1} · {sec.labelBottom}
                  </button>
                );
              })}
              {activeShowcaseId && (
                <button
                  type="button"
                  onClick={() => setActiveShowcaseId(null)}
                  className="ml-1 text-[11px] uppercase tracking-[0.14em] text-zinc-500 underline underline-offset-4 hover:text-zinc-950 dark:hover:text-zinc-100"
                >
                  Overview
                </button>
              )}
            </div>

            <a
              href="#collection"
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50"
            >
              <span>Explore Editions & Finishes</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* Architectural Manifesto & Craft Metrics Band */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-7xl px-6 pt-20 pb-6 md:px-10 md:pt-28"
        >
          <div className="grid grid-cols-1 items-end gap-10 border-b border-zinc-200 pb-16 dark:border-zinc-800 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-3 text-xs uppercase tracking-[0.22em] text-zinc-500">
                Atelier Manifesto
              </p>
              <p className="font-serif text-3xl italic leading-snug text-zinc-900 dark:text-zinc-100 md:text-4xl">
                “True comfort is never loud. It lives in the quiet geometry of steam-bent
                oak, open-pore travertine, and linen woven to outlast a generation.”
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
              {ATELIER_METRICS.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="border-l border-zinc-300 pl-4 transition-colors duration-300 hover:border-zinc-950 dark:border-zinc-700 dark:hover:border-zinc-200"
                >
                  <p className="text-2xl font-normal tracking-tight text-zinc-950 dark:text-zinc-50">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs font-light text-zinc-500 dark:text-zinc-400">
                    {metric.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 01 · Curated Furniture Collection (Interactive Finish Swatches, Zero Prices) */}
        <CollectionSection />

        {/* 02 · Architectural Spaces Lookbook */}
        <SpacesSection />

        {/* 03 · Materiality & Joinery */}
        <MaterialsSection />

        {/* 04 · Craft Process & Specifications FAQ */}
        <ProcessFaqSection />

        {/* 05 · Showrooms & Consultation */}
        <AtelierInquirySection />
      </main>

      <SiteFooter />
    </div>
  );
}
