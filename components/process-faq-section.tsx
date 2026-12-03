'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { CRAFT_PROCESS_STEPS, STUDIO_FAQS } from '@/data/furniture';
import { cn } from '@/lib/utils';

export function ProcessFaqSection() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <section
      id="process"
      className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20 md:px-10 md:py-32"
      aria-labelledby="process-heading"
    >
      {/* 4-Stage Craft Process */}
      <div className="border-b border-zinc-200 pb-10 dark:border-zinc-800">
        <p className="mb-3 text-xs uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
          04 · Workshop Discipline
        </p>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2
            id="process-heading"
            className="text-3xl font-normal uppercase tracking-[0.02em] text-zinc-950 dark:text-zinc-50 md:text-5xl"
          >
            From Maquette To Room
          </h2>
          <p className="max-w-md text-sm font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
            Every edition passes through four unhurried workshop stages before receiving its
            numbered studio brass mark.
          </p>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CRAFT_PROCESS_STEPS.map((item) => (
          <div
            key={item.step}
            className="flex flex-col justify-between border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div>
              <span className="font-serif text-3xl italic text-zinc-400 dark:text-zinc-600">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-normal text-zinc-950 dark:text-zinc-50">
                {item.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.detail}
              </p>
            </div>
            <div className="mt-8 h-px w-10 bg-zinc-300 dark:bg-zinc-700" />
          </div>
        ))}
      </div>

      {/* Editorial Quote + FAQ Split */}
      <div className="mt-24 grid grid-cols-1 gap-14 border-t border-zinc-200 pt-20 dark:border-zinc-800 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
            Architectural Perspective
          </p>
          <blockquote className="mt-5 font-serif text-2xl italic leading-snug text-zinc-900 dark:text-zinc-100 md:text-3xl">
            “Atelier’s joinery carries the rare stillness of Japanese woodwork and the
            architectural proportion of postwar Milanese modernism.”
          </blockquote>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-zinc-500">
            — Studio Nord Architects, Zurich · Trade Partner
          </p>

          <div className="mt-10 border border-zinc-200 bg-[#f3f1eb] p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
              Private Consultation & Samples
            </p>
            <p className="mt-2 text-sm font-light leading-relaxed text-zinc-700 dark:text-zinc-300">
              Ready to specify our editions for a residence or architectural project? Visit our
              dedicated Contact & Atelier page for swatch boxes, CAD files, and gallery
              appointments.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs uppercase tracking-[0.16em] text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>Open Contact & Atelier Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="mb-4 text-xs uppercase tracking-[0.22em] text-zinc-500">
            Studio Questions & Specifications
          </p>
          <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {STUDIO_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base font-normal text-zinc-950 dark:text-zinc-50">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-300',
                        isOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

