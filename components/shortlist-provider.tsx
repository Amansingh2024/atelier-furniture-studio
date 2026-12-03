'use client';

import * as React from 'react';
import type { FurniturePiece } from '@/data/furniture';

export interface ShortlistEntry {
  piece: FurniturePiece;
  swatchName: string;
  swatchImage: string;
  swatchHex: string;
  quantity: number;
}

interface ShortlistContextValue {
  shortlist: ShortlistEntry[];
  drawerOpen: boolean;
  setDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  addToShortlist: (piece: FurniturePiece, swatchName: string) => void;
  updateQuantity: (pieceId: string, swatchName: string, delta: number) => void;
  removeFromShortlist: (pieceId: string, swatchName: string) => void;
  clearShortlist: () => void;
  totalCount: number;
}

const ShortlistContext = React.createContext<ShortlistContextValue | null>(null);

const STORAGE_KEY = 'formera-shortlist-v1';

export function ShortlistProvider({ children }: { children: React.ReactNode }) {
  const [shortlist, setShortlist] = React.useState<ShortlistEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [darkMode, setDarkMode] = React.useState(false);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ShortlistEntry[];
        if (Array.isArray(parsed)) setShortlist(parsed);
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(shortlist));
    } catch {
      // Ignore storage errors
    }
  }, [shortlist, hydrated]);

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const addToShortlist = React.useCallback(
    (piece: FurniturePiece, swatchName: string) => {
      const matchedSwatch =
        piece.swatches.find((s) => s.name === swatchName) ?? piece.swatches[0];
      setShortlist((prev) => {
        const idx = prev.findIndex(
          (entry) =>
            entry.piece.id === piece.id && entry.swatchName === matchedSwatch.name
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          return next;
        }
        return [
          ...prev,
          {
            piece,
            swatchName: matchedSwatch.name,
            swatchImage: matchedSwatch.image,
            swatchHex: matchedSwatch.hex,
            quantity: 1,
          },
        ];
      });
    },
    []
  );

  const updateQuantity = React.useCallback(
    (pieceId: string, swatchName: string, delta: number) => {
      setShortlist((prev) =>
        prev
          .map((entry) =>
            entry.piece.id === pieceId && entry.swatchName === swatchName
              ? { ...entry, quantity: entry.quantity + delta }
              : entry
          )
          .filter((entry) => entry.quantity > 0)
      );
    },
    []
  );

  const removeFromShortlist = React.useCallback(
    (pieceId: string, swatchName: string) => {
      setShortlist((prev) =>
        prev.filter(
          (entry) =>
            !(entry.piece.id === pieceId && entry.swatchName === swatchName)
        )
      );
    },
    []
  );

  const clearShortlist = React.useCallback(() => setShortlist([]), []);

  const totalCount = React.useMemo(
    () => shortlist.reduce((acc, item) => acc + item.quantity, 0),
    [shortlist]
  );

  const value = React.useMemo(
    () => ({
      shortlist,
      drawerOpen,
      setDrawerOpen,
      darkMode,
      setDarkMode,
      addToShortlist,
      updateQuantity,
      removeFromShortlist,
      clearShortlist,
      totalCount,
    }),
    [
      shortlist,
      drawerOpen,
      darkMode,
      addToShortlist,
      updateQuantity,
      removeFromShortlist,
      clearShortlist,
      totalCount,
    ]
  );

  return (
    <ShortlistContext.Provider value={value}>
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist() {
  const ctx = React.useContext(ShortlistContext);
  if (!ctx) {
    throw new Error('useShortlist must be used within a ShortlistProvider');
  }
  return ctx;
}

