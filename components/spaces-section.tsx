'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, SunMedium } from 'lucide-react';
import { ARCHITECTURAL_SPACES, FURNITURE_PIECES } from '@/data/furniture';
import { useShortlist } from '@/components/shortlist-provider';
import { cn, assetPath } from '@/lib/utils';

export function SpacesSection() {
  const { addToShortlist } = useShortlist();
  const [activeSpaceId, setActiveSpaceId] = React.useState(ARCHITECTURAL_SPACES[0].id);
  const [addedKey, setAddedKey] = React.useState<string | null>(null);

  const activeSpace =
    ARCHITECTURAL_SPACES.find((s) => s.id === activeSpaceId) ??
    ARCHITECTURAL_SPACES[0];

  const featuredPieces = React.useMemo(
    () =>
      activeSpace.featuredPieceIds
        .map((id) => FURNITURE_PIECES.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [activeSpace]
  );

  const handleShortlistPiece = (pieceId: string) => {
    const piece = FURNITURE_PIECES.find((p) => p.id === pieceId);
    if (!piece) return;
    addToShortlist(piece, piece.swatches[0].name);
    setAddedKey(pieceId);
    window.setTimeout(() => setAddedKey((k) => (k === pieceId ? null : k)), 1300);
  };

  return (
    <section
      id="spaces"
      className="scroll-mt-20 border-t border-zinc-200 py-20 dark:border-zinc-800 md:py-32"
      aria-labelledby="spaces-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              02 · Spatial Compositions
            </p>
            <h2
              id="spaces-heading"
              className="text-3xl font-normal uppercase tracking-[0.02em] text-zinc-950 dark:text-zinc-50 md:text-5xl"
            >
              Architecture In Situ
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Architectural spaces">
            {ARCHITECTURAL_SPACES.map((space, idx) => {
              const active = space.id === activeSpace.id;
              return (
                <button
                  key={space.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveSpaceId(space.id)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors',
                    active
                      ? 'border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                      : 'border-zinc-300 text-zinc-600 hover:border-zinc-950 dark:border-zinc-700 dark:text-zinc-400'
                  )}
                >
                  0{idx + 1} · {space.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lookbook Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <div className="group relative aspect-[16/10] w-full overflow-hidden border border-zinc-200 bg-zinc-100 transition-shadow duration-500 hover:shadow-[0_28px_56px_-26px_rgba(20,20,19,0.28)] dark:border-zinc-800 dark:bg-zinc-900">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSpace.id}
                  src={assetPath(activeSpace.image)}
                  alt={activeSpace.title}
                  initial={{ opacity: 0.25, scale: 1.04, clipPath: 'inset(0% 0% 6% 0%)' }}
                  animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="group-hover-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-60"
              />
              <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2 border border-white/20 bg-zinc-950/75 px-4 py-3 text-xs text-zinc-100 backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-0.5">
                <span className="uppercase tracking-[0.16em]">{activeSpace.title}</span>
                <span className="inline-flex items-center gap-1.5 font-light text-zinc-300">
                  <SunMedium className="h-3.5 w-3.5" />
                  {activeSpace.lightingNote}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-950 lg:col-span-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                {activeSpace.location}
              </p>
              <h3 className="mt-2 text-2xl font-normal text-zinc-950 dark:text-zinc-50">
                {activeSpace.title}
              </h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
                {activeSpace.narrative}
              </p>
            </div>

            <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                Pieces Featured Here
              </p>
              <div className="space-y-3">
                {featuredPieces.map((piece) => {
                  const isAdded = addedKey === piece.id;
                  return (
                    <div
                      key={piece.id}
                      className="group/item flex items-center justify-between gap-3 border border-zinc-200/80 p-2.5 transition-all duration-300 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-zinc-600 dark:hover:bg-zinc-900/60"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-14 shrink-0 overflow-hidden">
                          <img
                            src={assetPath(piece.swatches[0].image)}
                            alt={piece.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover/item:scale-110"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-normal">{piece.name}</p>
                          <p className="text-[11px] font-light text-zinc-500">
                            {piece.category}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleShortlistPiece(piece.id)}
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.14em] transition-colors',
                          isAdded
                            ? 'border-emerald-700 bg-emerald-700 text-white'
                            : 'border-zinc-300 hover:border-zinc-950 dark:border-zinc-700'
                        )}
                      >
                        {isAdded ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                        <span>{isAdded ? 'Added' : 'Add'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

