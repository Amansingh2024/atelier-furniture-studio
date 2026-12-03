'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Compass } from 'lucide-react';
import { MATERIAL_PILLARS } from '@/data/furniture';
import { cn, assetPath } from '@/lib/utils';

export function MaterialsSection() {
  const [activeId, setActiveId] = React.useState(MATERIAL_PILLARS[0].id);
  const activePillar =
    MATERIAL_PILLARS.find((p) => p.id === activeId) ?? MATERIAL_PILLARS[0];

  return (
    <section
      id="materials"
      className="scroll-mt-20 border-y border-zinc-200 bg-[#f3f1eb] py-20 dark:border-zinc-800 dark:bg-zinc-900/50 md:py-32"
      aria-labelledby="materials-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Material Selector & Narrative */}
          <div className="lg:col-span-6">
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              03 · Materiality & Joinery
            </p>
            <h2
              id="materials-heading"
              className="text-3xl font-normal uppercase tracking-[0.02em] text-zinc-950 dark:text-zinc-50 md:text-5xl"
            >
              Honest Matter,
              <br />
              Quietly Shaped
            </h2>

            <div className="mt-10 divide-y divide-zinc-300/80 border-y border-zinc-300/80 dark:divide-zinc-800 dark:border-zinc-800">
              {MATERIAL_PILLARS.map((pillar) => {
                const isActive = pillar.id === activeId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveId(pillar.id)}
                    aria-expanded={isActive}
                    className="group w-full py-5 text-left transition-colors"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                          {pillar.eyebrow}
                        </span>
                        <h3
                          className={cn(
                            'mt-1 text-xl font-normal transition-colors md:text-2xl',
                            isActive
                              ? 'text-zinc-950 dark:text-zinc-50'
                              : 'text-zinc-500 group-hover:text-zinc-800 dark:text-zinc-400 dark:group-hover:text-zinc-200'
                          )}
                        >
                          {pillar.title}
                        </h3>
                      </div>
                      <span
                        className={cn(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs transition-colors',
                          isActive
                            ? 'border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                            : 'border-zinc-300 text-zinc-500 dark:border-zinc-700'
                        )}
                      >
                        {isActive ? '—' : '+'}
                      </span>
                    </div>

                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-4 pr-6"
                      >
                        <p className="text-sm font-light leading-relaxed text-zinc-700 dark:text-zinc-300">
                          {pillar.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                          <span className="inline-flex items-center gap-1.5 font-normal text-zinc-900 dark:text-zinc-100">
                            <Compass className="h-3.5 w-3.5" />
                            {pillar.origin}
                          </span>
                          {pillar.specs.map((spec) => (
                            <span key={spec} className="inline-flex items-center gap-1.5">
                              <Check className="h-3 w-3 text-zinc-500" />
                              {spec}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Macro Material Plate */}
          <div className="lg:col-span-6">
            <div className="group relative aspect-square w-full overflow-hidden border border-zinc-300/80 bg-zinc-200 transition-shadow duration-500 hover:shadow-[0_28px_56px_-24px_rgba(20,20,19,0.28)] dark:border-zinc-800 dark:bg-zinc-900">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePillar.id}
                  src={assetPath(activePillar.image)}
                  alt={activePillar.title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
                />
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="group-hover-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-60"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between border border-white/25 bg-zinc-950/75 px-4 py-3 text-xs text-zinc-100 backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-0.5">
                <span className="uppercase tracking-[0.16em]">{activePillar.title}</span>
                <span className="font-light text-zinc-300">{activePillar.origin}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

