'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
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
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="border-b border-zinc-200 pb-10 dark:border-zinc-800"
      >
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
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CRAFT_PROCESS_STEPS.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group flex flex-col justify-between border border-zinc-200 bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-zinc-900 hover:shadow-[0_20px_40px_-22px_rgba(20,20,19,0.2)] dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-500"
          >
            <div>
              <span className="font-serif text-3xl italic text-zinc-400 transition-colors duration-300 group-hover:text-zinc-950 dark:text-zinc-600 dark:group-hover:text-zinc-100">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-normal text-zinc-950 dark:text-zinc-50">
                {item.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.detail}
              </p>
            </div>
            <div className="mt-8 h-px w-10 bg-zinc-300 transition-all duration-500 group-hover:w-full group-hover:bg-zinc-950 dark:bg-zinc-700 dark:group-hover:bg-zinc-200" />
          </motion.div>
        ))}
      </div>

      {/* Editorial Quote + FAQ Split */}
      <div className="mt-24 grid grid-cols-1 gap-14 border-t border-zinc-200 pt-20 dark:border-zinc-800 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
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

          <div className="group mt-10 border border-zinc-200 bg-[#f3f1eb] p-6 transition-colors duration-300 hover:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-500">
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
              className="group/link mt-5 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs uppercase tracking-[0.16em] text-white transition-all hover:bg-zinc-800 active:scale-[0.98] dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>Open Contact & Atelier Page</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </Link>
          </div>
        </motion.div>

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
                    className="group flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base font-normal text-zinc-950 transition-opacity group-hover:opacity-75 dark:text-zinc-50">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-300',
                        isOpen && 'rotate-180 text-zinc-950 dark:text-zinc-100'
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-sm font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
