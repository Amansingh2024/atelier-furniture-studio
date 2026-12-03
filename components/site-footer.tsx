import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-[#f3f1eb] py-14 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-zinc-300/70 pb-10 dark:border-zinc-800 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.26em] text-zinc-950 dark:text-zinc-50">
              Atelier Studio
            </p>
            <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
              Architectural seating, monolithic stone tables, and steam-bent hardwood
              editions crafted to order in Milan and Kyoto.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-xs md:col-span-7 md:grid-cols-3">
            <div>
              <p className="mb-3 uppercase tracking-[0.18em] text-zinc-500">Explore</p>
              <ul className="space-y-2 text-zinc-700 dark:text-zinc-300">
                <li>
                  <Link href="/#showcase" className="hover:underline">
                    Editorial Showcase
                  </Link>
                </li>
                <li>
                  <Link href="/#collection" className="hover:underline">
                    Collection Editions
                  </Link>
                </li>
                <li>
                  <Link href="/#spaces" className="hover:underline">
                    Architectural Spaces
                  </Link>
                </li>
                <li>
                  <Link href="/#materials" className="hover:underline">
                    Materials & Joinery
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-3 uppercase tracking-[0.18em] text-zinc-500">Studio</p>
              <ul className="space-y-2 text-zinc-700 dark:text-zinc-300">
                <li>
                  <Link href="/#process" className="hover:underline">
                    Craft Process
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline">
                    Private Showrooms
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline">
                    Trade & CAD Dossier
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline">
                    Request Samples
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-3 uppercase tracking-[0.18em] text-zinc-500">Galleries</p>
              <ul className="space-y-2 font-light text-zinc-600 dark:text-zinc-400">
                <li>Milan · Via Solferino 18</li>
                <li>Kyoto · Nakagyo Ward</li>
                <li>New York · 88 Mercer St</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[11px] uppercase tracking-[0.16em] text-zinc-500 sm:flex-row sm:items-center">
          <span>FSC-certified hardwoods · Zero-VOC botanical oils · Made to order</span>
          <span>© 2026 Atelier Studio</span>
        </div>
      </div>
    </footer>
  );
}

