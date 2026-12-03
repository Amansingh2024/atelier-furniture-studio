'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, X, ArrowUpRight } from 'lucide-react';
import { useShortlist } from '@/components/shortlist-provider';
import { assetPath } from '@/lib/utils';

export function ShortlistDrawer() {
  const {
    shortlist,
    drawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeFromShortlist,
    totalCount,
  } = useShortlist();

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setDrawerOpen]);

  return (
    <AnimatePresence>
      {drawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-50 flex justify-end bg-zinc-950/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Studio shortlist"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[100dvh] w-full max-w-md flex-col justify-between border-l border-zinc-200 bg-[#faf9f6] p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-zinc-950 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
          >
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                    Project Selection ({totalCount})
                  </p>
                  <h2 className="mt-1 text-xl font-normal">Studio Shortlist</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close shortlist"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {shortlist.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
                  <p className="max-w-xs text-sm font-light leading-relaxed text-zinc-500">
                    Your project shortlist is empty. Select a finish on any piece in the
                    collection to add it for material samples and architectural specifications.
                  </p>
                </div>
              ) : (
                <ul className="mt-6 flex-1 space-y-5 overflow-y-auto overscroll-contain pr-1">
                  {shortlist.map((entry) => (
                    <li
                      key={`${entry.piece.id}-${entry.swatchName}`}
                      className="group flex gap-4 border-b border-zinc-200/80 pb-5 dark:border-zinc-800"
                    >
                      <div className="relative h-20 w-24 shrink-0 overflow-hidden border border-zinc-200 dark:border-zinc-800">
                        <img
                          src={assetPath(entry.swatchImage)}
                          alt={`${entry.piece.name} in ${entry.swatchName}`}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                        <div
                          aria-hidden="true"
                          className="group-hover-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-normal">{entry.piece.name}</h3>
                            <button
                              type="button"
                              aria-label={`Remove ${entry.piece.name}`}
                              onClick={() =>
                                removeFromShortlist(entry.piece.id, entry.swatchName)
                              }
                              className="text-zinc-400 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="mt-1 flex items-center gap-1.5">
                            <span
                              className="h-2.5 w-2.5 rounded-full border border-black/15"
                              style={{ backgroundColor: entry.swatchHex }}
                            />
                            <p className="text-xs font-light text-zinc-500">
                              {entry.swatchName}
                            </p>
                          </div>
                          <p className="mt-1 text-[11px] font-light text-zinc-400">
                            {entry.piece.leadTime}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center gap-3">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              updateQuantity(entry.piece.id, entry.swatchName, -1)
                            }
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs">{entry.quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              updateQuantity(entry.piece.id, entry.swatchName, 1)
                            }
                            className="flex h-6 w-6 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {shortlist.length > 0 && (
              <div className="border-t border-zinc-200 pt-5 dark:border-zinc-800">
                <p className="text-xs font-light leading-relaxed text-zinc-500">
                  Our atelier prepares custom specification dossiers, sample boxes, and
                  project lead-time schedules upon request.
                </p>
                <Link
                  href="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 py-3.5 text-center text-xs uppercase tracking-[0.18em] text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  <span>Request Dossier & Quote</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

