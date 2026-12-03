'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Plus, X, Ruler, Layers, Clock, Sparkles, Eye } from 'lucide-react';
import {
  FURNITURE_PIECES,
  type FurnitureCategory,
  type FurniturePiece,
} from '@/data/furniture';
import { useShortlist } from '@/components/shortlist-provider';
import { cn, assetPath } from '@/lib/utils';

const CATEGORIES: FurnitureCategory[] = ['All', 'Seating', 'Tables', 'Dining'];

export function CollectionSection() {
  const { shortlist, addToShortlist } = useShortlist();
  const [activeCategory, setActiveCategory] = React.useState<FurnitureCategory>('All');
  const [selectedSwatches, setSelectedSwatches] = React.useState<Record<string, string>>(() =>
    Object.fromEntries(FURNITURE_PIECES.map((p) => [p.id, p.swatches[0].name]))
  );
  const [inspectedPiece, setInspectedPiece] = React.useState<FurniturePiece | null>(null);
  const [justAddedId, setJustAddedId] = React.useState<string | null>(null);
  const [hoveredDetailId, setHoveredDetailId] = React.useState<string | null>(null);

  const filteredPieces = React.useMemo(() => {
    if (activeCategory === 'All') return FURNITURE_PIECES;
    return FURNITURE_PIECES.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedPiece(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const getActiveSwatch = (piece: FurniturePiece) => {
    const chosenName = selectedSwatches[piece.id] ?? piece.swatches[0].name;
    return piece.swatches.find((s) => s.name === chosenName) ?? piece.swatches[0];
  };

  const handleSelectSwatch = (pieceId: string, swatchName: string) => {
    setSelectedSwatches((prev) => ({
      ...prev,
      [pieceId]: swatchName,
    }));
  };

  const handleQuickAdd = (piece: FurniturePiece) => {
    const swatch = getActiveSwatch(piece);
    addToShortlist(piece, swatch.name);
    setJustAddedId(piece.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === piece.id ? null : curr));
    }, 1400);
  };

  return (
    <section
      id="collection"
      className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20 md:px-10 md:py-32"
      aria-labelledby="collection-heading"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-8 border-b border-zinc-200 pb-10 dark:border-zinc-800 md:flex-row md:items-end md:justify-between"
      >
        <div className="max-w-xl">
          <p className="mb-3 text-xs uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
            01 · Architectural Objects
          </p>
          <h2
            id="collection-heading"
            className="text-3xl font-normal uppercase tracking-[0.02em] text-zinc-950 dark:text-zinc-50 md:text-5xl"
          >
            Curated Collection
          </h2>
          <p className="mt-4 text-base font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
            Select any finish swatch below to preview timber, stone, and textile combinations
            live across our made-to-order editions.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter furniture by category"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            const count =
              category === 'All'
                ? FURNITURE_PIECES.length
                : FURNITURE_PIECES.filter((p) => p.category === category).length;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.14em] transition-all duration-300 active:scale-[0.97]',
                  isSelected
                    ? 'border-zinc-950 bg-zinc-950 text-zinc-50 shadow-sm dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-950'
                    : 'border-zinc-300 bg-transparent text-zinc-700 hover:-translate-y-0.5 hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-200 dark:hover:text-zinc-50'
                )}
              >
                <span>{category}</span>
                <span className="text-[10px] opacity-60">{count}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Product Grid */}
      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
        {filteredPieces.map((piece, idx) => {
          const activeSwatch = getActiveSwatch(piece);
          const isShortlisted = shortlist.some(
            (item) =>
              item.piece.id === piece.id && item.swatchName === activeSwatch.name
          );
          const isJustAdded = justAddedId === piece.id;
          const showDetailPeek = hoveredDetailId === piece.id;

          return (
            <motion.article
              key={piece.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: (idx % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col transition-transform duration-500 ease-out hover:-translate-y-1.5"
            >
              {/* Image Stage — dynamically swaps on swatch click + hover macro peek + gallery sheen */}
              <div
                onClick={() => setInspectedPiece(piece)}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border border-zinc-200/80 bg-zinc-100 transition-shadow duration-500 group-hover:border-zinc-400/80 group-hover:shadow-[0_24px_48px_-20px_rgba(20,20,19,0.22)] dark:border-zinc-800 dark:bg-zinc-900 dark:group-hover:border-zinc-600"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={showDetailPeek ? piece.detailImage : activeSwatch.image}
                    src={assetPath(showDetailPeek ? piece.detailImage : activeSwatch.image)}
                    alt={`${piece.name} — ${activeSwatch.name}`}
                    initial={{ opacity: 0.45, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.45 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.09]"
                  />
                </AnimatePresence>

                {/* Subtle Editorial Gradient Vignette on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                {/* Soft Light Sheen Sweep */}
                <div
                  aria-hidden="true"
                  className="group-hover-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-60"
                />

                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-white/92 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-zinc-800 backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-0.5 dark:bg-zinc-950/88 dark:text-zinc-200">
                    {piece.category}
                  </span>
                </div>

                {/* Macro Detail Peek Pill (top-right on hover) */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setHoveredDetailId((cur) => (cur === piece.id ? null : piece.id));
                  }}
                  onMouseEnter={() => setHoveredDetailId(piece.id)}
                  onMouseLeave={() => setHoveredDetailId(null)}
                  aria-label={`Preview ${piece.name} material detail`}
                  className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-zinc-950/75 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-white opacity-85 backdrop-blur-sm transition-all duration-300 hover:bg-zinc-950 md:opacity-0 md:group-hover:opacity-100"
                >
                  <Eye className="h-3 w-3" />
                  <span>{showDetailPeek ? 'Macro' : 'Detail'}</span>
                </button>

                {/* Live Finish Pill Indicator */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/92 px-2.5 py-1 text-[10px] tracking-[0.06em] text-zinc-800 backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-0.5 dark:bg-zinc-950/88 dark:text-zinc-200">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: activeSwatch.hex }}
                  />
                  <span className="max-w-[165px] truncate">{activeSwatch.name}</span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInspectedPiece(piece);
                  }}
                  aria-label={`Inspect ${piece.name} specifications`}
                  className="group/btn absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.12em] text-zinc-950 opacity-95 shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-zinc-950 hover:text-white md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
                >
                  <span>Inspect</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </button>
              </div>

              {/* Meta & Atelier Edition */}
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-zinc-500 dark:text-zinc-400">
                    {piece.collection}
                  </p>
                  <h3 className="mt-1 text-xl font-normal tracking-[-0.01em] text-zinc-950 dark:text-zinc-50">
                    <button
                      type="button"
                      onClick={() => setInspectedPiece(piece)}
                      className="text-left transition-opacity hover:opacity-70"
                    >
                      {piece.name}
                    </button>
                  </h3>
                </div>
                <span className="shrink-0 border border-zinc-300 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-zinc-600 transition-colors duration-300 group-hover:border-zinc-900 group-hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:group-hover:border-zinc-400 dark:group-hover:text-zinc-100">
                  Bespoke
                </span>
              </div>

              <p className="mt-2 line-clamp-2 text-sm font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
                {piece.description}
              </p>

              {/* Finish Swatches & Quick Shortlist */}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
                <div className="flex flex-wrap items-center gap-2">
                  {piece.swatches.map((swatch) => {
                    const active = activeSwatch.name === swatch.name;
                    return (
                      <button
                        key={swatch.name}
                        type="button"
                        title={swatch.name}
                        aria-label={`Switch ${piece.name} finish to ${swatch.name}`}
                        aria-pressed={active}
                        onClick={() => {
                          setHoveredDetailId(null);
                          handleSelectSwatch(piece.id, swatch.name);
                        }}
                        className={cn(
                          'h-7 w-7 rounded-full border transition-all duration-200 sm:h-5 sm:w-5',
                          active
                            ? 'scale-110 border-zinc-950 ring-1 ring-zinc-950 ring-offset-2 dark:border-zinc-100 dark:ring-zinc-100 dark:ring-offset-zinc-950'
                            : 'border-zinc-300 opacity-80 hover:scale-125 hover:opacity-100 dark:border-zinc-700'
                        )}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    );
                  })}
                  <span className="ml-1 text-[11px] font-light text-zinc-500 dark:text-zinc-400">
                    {piece.swatches.length} finishes
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleQuickAdd(piece)}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1 rounded-full border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.12em] transition-all duration-200 active:scale-95',
                    isJustAdded
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : isShortlisted
                      ? 'border-zinc-950 bg-zinc-950 text-white hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                      : 'border-zinc-300 text-zinc-800 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-200 dark:hover:bg-zinc-100 dark:hover:text-zinc-950'
                  )}
                >
                  {isJustAdded ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3 w-3" />
                      <span>{isShortlisted ? 'Add +1' : 'Shortlist'}</span>
                    </>
                  )}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Piece Detail Modal */}
      <AnimatePresence>
        {inspectedPiece && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 backdrop-blur-sm md:p-8"
            onClick={() => setInspectedPiece(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-piece-title"
          >
            {(() => {
              const modalSwatch = getActiveSwatch(inspectedPiece);
              return (
                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative grid max-h-[90dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto overscroll-contain border border-zinc-200 bg-[#faf9f6] text-zinc-950 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 md:grid-cols-12"
                >
                  <button
                    type="button"
                    onClick={() => setInspectedPiece(null)}
                    aria-label="Close piece details"
                    className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 bg-white/90 text-zinc-900 transition-all hover:rotate-90 hover:bg-zinc-950 hover:text-white dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  {/* Visual Column */}
                  <div className="flex flex-col gap-3 bg-zinc-100 p-4 dark:bg-zinc-900 md:col-span-6 md:p-6">
                    <div className="group/modal relative aspect-[4/3] w-full overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={modalSwatch.image}
                          src={assetPath(modalSwatch.image)}
                          alt={`${inspectedPiece.name} — ${modalSwatch.name}`}
                          initial={{ opacity: 0.4, scale: 1.02 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0.4 }}
                          transition={{ duration: 0.32 }}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover/modal:scale-[1.07]"
                        />
                      </AnimatePresence>
                      <div
                        aria-hidden="true"
                        className="group-hover-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="group/detail relative aspect-square overflow-hidden border border-zinc-200 dark:border-zinc-800">
                        <img
                          src={assetPath(inspectedPiece.detailImage)}
                          alt={`${inspectedPiece.name} craftsmanship detail`}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover/detail:scale-110"
                        />
                        <div
                          aria-hidden="true"
                          className="group-hover-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                        />
                      </div>
                      <div className="flex flex-col justify-between border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
                        <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                          Selected Finish
                        </span>
                        <div>
                          <p className="text-xs font-normal text-zinc-900 dark:text-zinc-100">
                            {modalSwatch.name}
                          </p>
                          <p className="mt-1 text-[11px] font-light leading-relaxed text-zinc-500">
                            {modalSwatch.materialNote}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Specification Column */}
                  <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-8">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                        {inspectedPiece.collection}
                      </p>
                      <div className="mt-2 flex items-baseline justify-between gap-4">
                        <h3 id="modal-piece-title" className="text-2xl font-normal md:text-3xl">
                          {inspectedPiece.name}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                          <Sparkles className="h-3.5 w-3.5" />
                          By Commission
                        </span>
                      </div>
                      <p className="mt-4 text-sm font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {inspectedPiece.description}
                      </p>

                      {/* Specifications */}
                      <dl className="mt-6 space-y-3 border-y border-zinc-200 py-5 text-sm dark:border-zinc-800">
                        <div className="flex items-start gap-3">
                          <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                          <div>
                            <dt className="text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                              Dimensions
                            </dt>
                            <dd className="mt-0.5 font-light">{inspectedPiece.dimensions}</dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Layers className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                          <div>
                            <dt className="text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                              Materials
                            </dt>
                            <dd className="mt-0.5 font-light">{inspectedPiece.materials}</dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                          <div>
                            <dt className="text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                              Lead Time & Studio
                            </dt>
                            <dd className="mt-0.5 font-light">
                              {inspectedPiece.leadTime} · {inspectedPiece.designer}
                            </dd>
                          </div>
                        </div>
                      </dl>

                      {/* Interactive Swatch Selector */}
                      <div className="mt-5">
                        <p className="mb-2.5 text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                          Color & Material Variant:{' '}
                          <span className="text-zinc-900 dark:text-zinc-100">
                            {modalSwatch.name}
                          </span>
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {inspectedPiece.swatches.map((swatch) => {
                            const active = modalSwatch.name === swatch.name;
                            return (
                              <button
                                key={swatch.name}
                                type="button"
                                onClick={() =>
                                  handleSelectSwatch(inspectedPiece.id, swatch.name)
                                }
                                className={cn(
                                  'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-all duration-200 hover:-translate-y-0.5',
                                  active
                                    ? 'border-zinc-950 bg-zinc-950 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                                    : 'border-zinc-300 hover:border-zinc-950 dark:border-zinc-700'
                                )}
                              >
                                <span
                                  className="h-3 w-3 rounded-full border border-black/15"
                                  style={{ backgroundColor: swatch.hex }}
                                />
                                <span>{swatch.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => {
                          handleQuickAdd(inspectedPiece);
                          setInspectedPiece(null);
                        }}
                        className="flex-1 rounded-full bg-zinc-950 px-6 py-3.5 text-xs uppercase tracking-[0.16em] text-white transition-all hover:bg-zinc-800 active:scale-[0.98] dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                      >
                        Add to Shortlist
                      </button>
                      <Link
                        href="/contact"
                        onClick={() => {
                          handleQuickAdd(inspectedPiece);
                          setInspectedPiece(null);
                        }}
                        className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-6 py-3.5 text-xs uppercase tracking-[0.16em] transition-colors hover:border-zinc-950 dark:border-zinc-700"
                      >
                        Request Dossier
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
