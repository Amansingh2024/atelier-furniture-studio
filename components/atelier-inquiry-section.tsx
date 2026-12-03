'use client';

import * as React from 'react';
import Link from 'next/link';
import { CheckCircle2, MapPin, ArrowUpRight } from 'lucide-react';
import { SHOWROOMS } from '@/data/furniture';
import { useShortlist } from '@/components/shortlist-provider';

export function AtelierInquirySection() {
  const { shortlist, clearShortlist } = useShortlist();
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [showroom, setShowroom] = React.useState(SHOWROOMS[0].city);
  const [notes, setNotes] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="atelier"
      className="scroll-mt-20 border-t border-zinc-200 bg-[#f7f5ef] py-20 dark:border-zinc-800 dark:bg-zinc-900/35 md:py-32"
      aria-labelledby="atelier-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left: Showrooms & Philosophy */}
          <div className="lg:col-span-5">
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              05 · Private Showrooms
            </p>
            <h2
              id="atelier-heading"
              className="text-3xl font-normal uppercase tracking-[0.02em] text-zinc-950 dark:text-zinc-50 md:text-5xl"
            >
              Visit The Atelier
            </h2>
            <p className="mt-4 text-base font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
              Experience full-scale editions, handle raw timber and textile sample boxes, or
              commission custom architectural dimensions with our studio directors.
            </p>

            <div className="mt-10 space-y-6 border-t border-zinc-300/70 pt-8 dark:border-zinc-800">
              {SHOWROOMS.map((room) => (
                <div
                  key={room.city}
                  className="group flex items-start justify-between gap-4 border-l-2 border-transparent pl-0 transition-all duration-300 hover:border-zinc-950 hover:pl-3 dark:hover:border-zinc-200"
                >
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-950 dark:group-hover:text-zinc-100" />
                    <div>
                      <h3 className="text-sm font-normal uppercase tracking-[0.14em] text-zinc-950 dark:text-zinc-50">
                        {room.city}
                      </h3>
                      <p className="mt-1 text-sm font-light text-zinc-600 dark:text-zinc-400">
                        {room.address}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-light text-zinc-500 dark:text-zinc-400">
                    {room.hours}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-zinc-900 underline underline-offset-4 transition-opacity hover:opacity-70 dark:text-zinc-100"
            >
              <span>Dedicated Contact & Trade Portal</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Right: Quick Consultation Form */}
          <div className="border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-950 md:p-10 lg:col-span-7">
            {submitted ? (
              <div className="flex min-h-[340px] flex-col items-start justify-center">
                <CheckCircle2 className="h-9 w-9 text-emerald-700 dark:text-emerald-400" />
                <h3 className="mt-5 text-2xl font-normal text-zinc-950 dark:text-zinc-50">
                  Atelier Request Received
                </h3>
                <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Thank you, {name}. Our {showroom} studio concierge will send material samples,
                  architectural CAD files, and appointment times to{' '}
                  <span className="font-normal text-zinc-900 dark:text-zinc-100">{email}</span>{' '}
                  within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setNotes('');
                    clearShortlist();
                  }}
                  className="mt-8 rounded-full border border-zinc-300 px-6 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors hover:border-zinc-950 dark:border-zinc-700"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
                  <h3 className="text-sm uppercase tracking-[0.18em] text-zinc-950 dark:text-zinc-50">
                    Request Dossier or Viewing
                  </h3>
                  <span className="text-xs font-light text-zinc-500">
                    Trade & Private Collectors
                  </span>
                </div>

                {shortlist.length > 0 && (
                  <div className="border border-zinc-200 bg-[#faf9f6] p-4 dark:border-zinc-800 dark:bg-zinc-900">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                      Attached Shortlist ({shortlist.reduce((acc, i) => acc + i.quantity, 0)} pieces)
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-zinc-800 dark:text-zinc-200">
                      {shortlist.map((entry) => (
                        <li
                          key={`${entry.piece.id}-${entry.swatchName}`}
                          className="flex items-center justify-between gap-4"
                        >
                          <span>
                            {entry.quantity}× {entry.piece.name} ·{' '}
                            <span className="text-zinc-500">{entry.swatchName}</span>
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                            {entry.piece.leadTime.split('·')[0].trim()}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-zinc-500"
                    >
                      Full Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="w-full rounded-none border-b border-zinc-300 bg-transparent py-2.5 text-base outline-none transition-colors focus:border-zinc-950 dark:border-zinc-700 dark:focus:border-zinc-100 md:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-zinc-500"
                    >
                      Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="studio@practice.com"
                      className="w-full rounded-none border-b border-zinc-300 bg-transparent py-2.5 text-base outline-none transition-colors focus:border-zinc-950 dark:border-zinc-700 dark:focus:border-zinc-100 md:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-showroom"
                    className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-zinc-500"
                  >
                    Preferred Gallery / Consultation
                  </label>
                  <select
                    id="inquiry-showroom"
                    value={showroom}
                    onChange={(e) => setShowroom(e.target.value)}
                    className="w-full rounded-none border-b border-zinc-300 bg-transparent py-2.5 text-base outline-none transition-colors focus:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:focus:border-zinc-100 md:text-sm"
                  >
                    {SHOWROOMS.map((r) => (
                      <option key={r.city} value={r.city}>
                        {r.city}
                      </option>
                    ))}
                    <option value="Virtual Studio Consultation">
                      Virtual Studio Consultation + Sample Box
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-notes"
                    className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-zinc-500"
                  >
                    Project Notes & Custom Dimensions
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share room dimensions, timeline, or material swatch preferences..."
                    className="w-full resize-none rounded-none border-b border-zinc-300 bg-transparent py-2.5 text-base outline-none transition-colors focus:border-zinc-950 dark:border-zinc-700 dark:focus:border-zinc-100 md:text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  <span>Submit Atelier Inquiry</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
