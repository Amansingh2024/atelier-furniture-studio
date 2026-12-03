'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Sun, Moon, Menu, X } from 'lucide-react';
import { useShortlist } from '@/components/shortlist-provider';
import { cn } from '@/lib/utils';

export function SiteHeader({ onBrandClick }: { onBrandClick?: () => void }) {
  const pathname = usePathname();
  const { totalCount, setDrawerOpen, darkMode, setDarkMode } = useShortlist();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const isHome = pathname === '/';

  const navItems = [
    { label: 'Collection', href: isHome ? '#collection' : '/#collection' },
    { label: 'Spaces', href: isHome ? '#spaces' : '/#spaces' },
    { label: 'Materials', href: isHome ? '#materials' : '/#materials' },
    { label: 'Craft', href: isHome ? '#process' : '/#process' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#faf9f6]/92 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#0c0c0b]/92">
      <div className="mx-auto flex h-15 max-w-7xl items-center justify-between px-6 md:px-10">
        <div className="flex items-center gap-10">
          <Link
            href="/"
            onClick={() => {
              onBrandClick?.();
              setMobileMenuOpen(false);
            }}
            className="text-xs font-normal uppercase tracking-[0.26em] text-zinc-950 transition-opacity hover:opacity-75 dark:text-zinc-50"
          >
            Atelier Studio
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 md:flex"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    'transition-colors hover:text-zinc-950 dark:hover:text-zinc-50',
                    active && 'font-medium text-zinc-950 dark:text-zinc-50'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-100 dark:hover:text-zinc-50"
          >
            {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-900 bg-zinc-950 px-4 py-1.5 text-[11px] uppercase tracking-[0.15em] text-zinc-50 transition-colors hover:bg-zinc-800 dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Shortlist</span>
            <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px] leading-none dark:bg-black/15">
              {totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 md:hidden dark:border-zinc-700 dark:text-zinc-300"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-zinc-200 bg-[#faf9f6] px-6 py-4 dark:border-zinc-800 dark:bg-[#0c0c0b] md:hidden"
        >
          <div className="flex flex-col gap-3 text-xs uppercase tracking-[0.18em]">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

